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
/*MIT License

Copyright (c) 2023 Arjun Barrett

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.*/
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
/*MIT License

Copyright (c) 2023 Arjun Barrett

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.*/
(()=>{var _t=(i,e,t)=>()=>{if(t)throw t[0];try{return i&&(e=i(i=0)),e}catch(n){throw t=[n],n}};var Ku=(i,e)=>()=>{try{return e||i((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};function dr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ct[i&255]+Ct[i>>8&255]+Ct[i>>16&255]+Ct[i>>24&255]+"-"+Ct[e&255]+Ct[e>>8&255]+"-"+Ct[e>>16&15|64]+Ct[e>>24&255]+"-"+Ct[t&63|128]+Ct[t>>8&255]+"-"+Ct[t>>16&255]+Ct[t>>24&255]+Ct[n&255]+Ct[n>>8&255]+Ct[n>>16&255]+Ct[n>>24&255]).toLowerCase()}function He(i,e,t){return Math.max(e,Math.min(t,i))}function dl(i,e){return(i%e+e)%e}function Qu(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function ju(i,e,t){return i!==e?(t-i)/(e-i):0}function Lr(i,e,t){return(1-t)*i+t*e}function e0(i,e,t,n){return Lr(i,e,1-Math.exp(-t*n))}function t0(i,e=1){return e-Math.abs(dl(i,e*2)-e)}function n0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function i0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function r0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function s0(i,e){return i+Math.random()*(e-i)}function o0(i){return i*(.5-Math.random())}function a0(i){i!==void 0&&(oc=i);let e=oc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function l0(i){return i*Dr}function c0(i){return i*tr}function h0(i){return(i&i-1)===0&&i!==0}function u0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function f0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function d0(i,e,t,n,r){let s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+n)/2),u=o((e+n)/2),h=s((e-n)/2),d=o((e-n)/2),p=s((n-e)/2),g=o((n-e)/2);switch(r){case"XYX":i.set(a*u,l*h,l*d,a*c);break;case"YZY":i.set(l*d,a*u,l*h,a*c);break;case"ZXZ":i.set(l*h,l*d,a*u,a*c);break;case"XZX":i.set(a*u,l*g,l*p,a*c);break;case"YXY":i.set(l*p,a*u,l*g,a*c);break;case"ZYZ":i.set(l*g,l*p,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Qi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Nt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}function pl(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function nr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function gh(){let i=nr("canvas");return i.style.display="block",i}function ir(i){i in lc||(lc[i]=!0,console.warn(i))}function vh(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function p0(){let i={enabled:!0,workingColorSpace:Si,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Ke&&(r.r=Pn(r.r),r.g=Pn(r.g),r.b=Pn(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ke&&(r.r=ji(r.r),r.g=ji(r.g),r.b=ji(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===zn?Nr:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return ir("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return ir("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Si]:{primaries:e,whitePoint:n,transfer:Nr,toXYZ:cc,fromXYZ:hc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Yt},outputColorSpaceConfig:{drawingBufferColorSpace:Yt}},[Yt]:{primaries:e,whitePoint:n,transfer:Ke,toXYZ:cc,fromXYZ:hc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Yt}}}),i}function Pn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ji(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function Ea(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ys.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function Ca(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){pi.fromArray(i,s);let a=r.x*Math.abs(pi.x)+r.y*Math.abs(pi.y)+r.z*Math.abs(pi.z),l=e.dot(pi),c=t.dot(pi),u=n.dot(pi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}function Va(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}function A0(i,e,t,n,r,s,o,a){let l;if(e.side===Tt?l=n.intersectTriangle(o,s,r,!0,a):l=n.intersectTriangle(r,s,o,e.side===Dn,a),l===null)return null;Us.copy(a),Us.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Us);return c<t.near||c>t.far?null:{distance:c,point:Us.clone(),object:i}}function Ns(i,e,t,n,r,s,o,a,l,c){i.getVertexPosition(a,Is),i.getVertexPosition(l,Ps),i.getVertexPosition(c,Ds);let u=A0(i,e,t,n,Is,Ps,Ds,Mc);if(u){let h=new O;gn.getBarycoord(Mc,Is,Ps,Ds,h),r&&(u.uv=gn.getInterpolatedAttribute(r,a,l,c,h,new Be)),s&&(u.uv1=gn.getInterpolatedAttribute(s,a,l,c,h,new Be)),o&&(u.normal=gn.getInterpolatedAttribute(o,a,l,c,h,new O),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new O,materialIndex:0};gn.getNormal(Is,Ps,Ds,d.normal),u.face=d,u.barycoord=h}return u}function Ci(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function Dt(i){let e={};for(let t=0;t<i.length;t++){let n=Ci(i[t]);for(let r in n)e[r]=n[r]}return e}function C0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function ml(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:qe.workingColorSpace}function Ac(i,e,t,n,r,s,o){let a=$a.distanceSqToPoint(i);if(a<t){let l=new O;$a.closestPointToPoint(i,l),l.applyMatrix4(n);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}function ks(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function F0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function _l(i,e,t,n){let r=X0(n);switch(t){case ll:return i*e;case Bn:return i*e/r.components*r.byteLength;case fr:return i*e/r.components*r.byteLength;case hl:return i*e*2/r.components*r.byteLength;case Eo:return i*e*2/r.components*r.byteLength;case cl:return i*e*3/r.components*r.byteLength;case en:return i*e*4/r.components*r.byteLength;case Ao:return i*e*4/r.components*r.byteLength;case is:case rs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ss:case os:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ro:case Po:return Math.max(i,16)*Math.max(e,8)/4;case Co:case Io:return Math.max(i,8)*Math.max(e,8)/2;case Do:case Lo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Uo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case No:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Fo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Oo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Bo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case zo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ko:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Vo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ho:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Go:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Wo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Xo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case qo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Yo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Zo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Jo:case $o:case Ko:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Qo:case jo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ea:case ta:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function X0(i){switch(i){case yn:case rl:return{byteLength:1,components:1};case ii:case sl:case cr:return{byteLength:2,components:1};case wo:case To:return{byteLength:2,components:4};case ri:case bo:case hn:return{byteLength:4,components:1};case ol:case al:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}var Cc,Qa,Rc,ja,Ic,xn,Dn,Tt,xt,Fn,xi,es,el,tl,Pc,Kn,Dc,Lc,Uc,Nc,Fc,Oc,Bc,zc,Gs,Ws,kc,Vc,Hc,Gc,Wc,Xc,qc,Yc,Zc,fo,po,mo,yi,go,vo,_o,xo,nl,Jc,$c,On,Kc,Qc,jc,eh,th,nh,ih,il,Ei,Ai,yo,Mo,ts,Mi,$n,Xs,Bt,rh,ns,Zt,So,ni,yn,rl,sl,ii,bo,ri,hn,cr,wo,To,hr,ol,al,ll,cl,en,er,ur,Bn,fr,hl,Eo,Ao,is,rs,ss,os,Co,Ro,Io,Po,Do,Lo,Uo,No,Fo,Oo,Bo,zo,ko,Vo,Ho,Go,Wo,Xo,qo,Yo,Zo,Jo,$o,Ko,Qo,jo,ea,ta,Ur,qs,Vs,Xa,qa,Ya,sh,oh,ah,lh,zn,Yt,Si,Nr,Ke,vi,Za,ch,hh,uh,ul,fh,dh,ph,mh,Ja,fl,ln,Fr,Ln,Ct,oc,Dr,tr,Mn,Be,Un,O,wa,ac,Fe,Ta,lc,cc,hc,qe,Bi,Ys,m0,rr,g0,Aa,Pt,lt,Zs,zt,Or,Js,kt,En,sn,ys,zi,ki,Vi,Wn,Xn,di,Er,Ms,Ss,pi,v0,Ar,Ra,Nn,An,Ia,bs,qn,Pa,ws,Da,Br,Qe,Hi,on,_0,x0,Yn,Ts,Xt,uc,fc,vn,zr,y0,dc,Gi,Cn,Es,Cr,M0,S0,pc,mc,gc,vc,b0,Wi,La,wt,an,Rn,Ua,In,Xi,qi,_c,Na,Fa,Oa,Ba,za,ka,gn,_h,Zn,As,Xe,Rt,w0,Qn,kr,gt,Cs,T0,Ze,Vr,Hr,st,E0,jt,Ha,Yi,qt,Rr,bt,ut,xc,mi,Rs,yc,Is,Ps,Ds,Ga,Ls,Mc,Us,ft,sr,xh,R0,I0,je,Gr,Jn,Sc,bc,It,Zi,Ji,$s,Wr,Ks,_i,P0,or,jn,Ft,Xr,$i,wc,Fs,Tc,D0,Ir,Pr,_n,Wa,L0,U0,mn,gi,N0,Os,qr,Qs,Ec,$a,Bs,zs,bi,Yr,wi,Zr,js,Jr,$r,cn,Kr,eo,to,Ti,no,io,ro,Jt,ei,so,oo,ao,Qr,ti,lo,Hs,co,yh,ar,Ki,ho,jr,lr,uo,gl,O0,vl,B0,z0,k0,V0,H0,G0,W0,Ka,rt,s2,xl=_t(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */Cc=0,Qa=1,Rc=2,ja=1,Ic=2,xn=3,Dn=0,Tt=1,xt=2,Fn=0,xi=1,es=2,el=3,tl=4,Pc=5,Kn=100,Dc=101,Lc=102,Uc=103,Nc=104,Fc=200,Oc=201,Bc=202,zc=203,Gs=204,Ws=205,kc=206,Vc=207,Hc=208,Gc=209,Wc=210,Xc=211,qc=212,Yc=213,Zc=214,fo=0,po=1,mo=2,yi=3,go=4,vo=5,_o=6,xo=7,nl=0,Jc=1,$c=2,On=0,Kc=1,Qc=2,jc=3,eh=4,th=5,nh=6,ih=7,il=300,Ei=301,Ai=302,yo=303,Mo=304,ts=306,Mi=1e3,$n=1001,Xs=1002,Bt=1003,rh=1004,ns=1005,Zt=1006,So=1007,ni=1008,yn=1009,rl=1010,sl=1011,ii=1012,bo=1013,ri=1014,hn=1015,cr=1016,wo=1017,To=1018,hr=1020,ol=35902,al=35899,ll=1021,cl=1022,en=1023,er=1026,ur=1027,Bn=1028,fr=1029,hl=1030,Eo=1031,Ao=1033,is=33776,rs=33777,ss=33778,os=33779,Co=35840,Ro=35841,Io=35842,Po=35843,Do=36196,Lo=37492,Uo=37496,No=37808,Fo=37809,Oo=37810,Bo=37811,zo=37812,ko=37813,Vo=37814,Ho=37815,Go=37816,Wo=37817,Xo=37818,qo=37819,Yo=37820,Zo=37821,Jo=36492,$o=36494,Ko=36495,Qo=36283,jo=36284,ea=36285,ta=36286,Ur=2300,qs=2301,Vs=2302,Xa=2400,qa=2401,Ya=2402,sh=3200,oh=3201,ah=0,lh=1,zn="",Yt="srgb",Si="srgb-linear",Nr="linear",Ke="srgb",vi=7680,Za=519,ch=512,hh=513,uh=514,ul=515,fh=516,dh=517,ph=518,mh=519,Ja=35044,fl="300 es",ln=2e3,Fr=2001,Ln=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},Ct=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],oc=1234567,Dr=Math.PI/180,tr=180/Math.PI;Mn={DEG2RAD:Dr,RAD2DEG:tr,generateUUID:dr,clamp:He,euclideanModulo:dl,mapLinear:Qu,inverseLerp:ju,lerp:Lr,damp:e0,pingpong:t0,smoothstep:n0,smootherstep:i0,randInt:r0,randFloat:s0,randFloatSpread:o0,seededRandom:a0,degToRad:l0,radToDeg:c0,isPowerOfTwo:h0,ceilPowerOfTwo:u0,floorPowerOfTwo:f0,setQuaternionFromProperEuler:d0,normalize:Nt,denormalize:Qi},Be=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(He(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(He(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Un=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let l=n[r+0],c=n[r+1],u=n[r+2],h=n[r+3],d=s[o+0],p=s[o+1],g=s[o+2],y=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=d,e[t+1]=p,e[t+2]=g,e[t+3]=y;return}if(h!==y||l!==d||c!==p||u!==g){let m=1-a,f=l*d+c*p+u*g+h*y,A=f>=0?1:-1,w=1-f*f;if(w>Number.EPSILON){let T=Math.sqrt(w),M=Math.atan2(T,f*A);m=Math.sin(m*M)/T,a=Math.sin(a*M)/T}let S=a*A;if(l=l*m+d*S,c=c*m+p*S,u=u*m+g*S,h=h*m+y*S,m===1-a){let T=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=T,c*=T,u*=T,h*=T}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,r,s,o){let a=n[r],l=n[r+1],c=n[r+2],u=n[r+3],h=s[o],d=s[o+1],p=s[o+2],g=s[o+3];return e[t]=a*g+u*h+l*p-c*d,e[t+1]=l*g+u*d+c*h-a*p,e[t+2]=c*g+u*p+a*d-l*h,e[t+3]=u*g-a*h-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(r/2),h=a(s/2),d=l(n/2),p=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=d*u*h+c*p*g,this._y=c*p*h-d*u*g,this._z=c*u*g+d*p*h,this._w=c*u*h-d*p*g;break;case"YXZ":this._x=d*u*h+c*p*g,this._y=c*p*h-d*u*g,this._z=c*u*g-d*p*h,this._w=c*u*h+d*p*g;break;case"ZXY":this._x=d*u*h-c*p*g,this._y=c*p*h+d*u*g,this._z=c*u*g+d*p*h,this._w=c*u*h-d*p*g;break;case"ZYX":this._x=d*u*h-c*p*g,this._y=c*p*h+d*u*g,this._z=c*u*g-d*p*h,this._w=c*u*h+d*p*g;break;case"YZX":this._x=d*u*h+c*p*g,this._y=c*p*h+d*u*g,this._z=c*u*g-d*p*h,this._w=c*u*h-d*p*g;break;case"XZY":this._x=d*u*h-c*p*g,this._y=c*p*h-d*u*g,this._z=c*u*g+d*p*h,this._w=c*u*h+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=n+a+h;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-l)*p,this._y=(s-c)*p,this._z=(o-r)*p}else if(n>a&&n>h){let p=2*Math.sqrt(1+n-a-h);this._w=(u-l)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+c)/p}else if(a>h){let p=2*Math.sqrt(1+a-n-h);this._w=(s-c)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+h-n-a);this._w=(o-r)/p,this._x=(s+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(He(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-n*c,this._z=s*u+o*c+n*l-r*a,this._w=o*u-n*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*n+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-t)*u)/c,d=Math.sin(t*u)/c;return this._w=o*h+this._w*d,this._x=n*h+this._x*d,this._y=r*h+this._y*d,this._z=s*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ac.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ac.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*n),u=2*(a*t-s*r),h=2*(s*n-o*t);return this.x=t+l*c+o*h-a*u,this.y=n+l*u+a*c-s*h,this.z=r+l*h+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this.z=He(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this.z=He(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(He(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-n*l,this.z=n*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return wa.copy(this).projectOnVector(e),this.sub(wa)}reflect(e){return this.sub(wa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(He(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},wa=new O,ac=new Un,Fe=class i{constructor(e,t,n,r,s,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c)}set(e,t,n,r,s,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],p=n[5],g=n[8],y=r[0],m=r[3],f=r[6],A=r[1],w=r[4],S=r[7],T=r[2],M=r[5],E=r[8];return s[0]=o*y+a*A+l*T,s[3]=o*m+a*w+l*M,s[6]=o*f+a*S+l*E,s[1]=c*y+u*A+h*T,s[4]=c*m+u*w+h*M,s[7]=c*f+u*S+h*E,s[2]=d*y+p*A+g*T,s[5]=d*m+p*w+g*M,s[8]=d*f+p*S+g*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*s*u+n*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,d=a*l-u*s,p=c*s-o*l,g=t*h+n*d+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=h*y,e[1]=(r*c-u*n)*y,e[2]=(a*n-r*o)*y,e[3]=d*y,e[4]=(u*t-r*l)*y,e[5]=(r*s-a*t)*y,e[6]=p*y,e[7]=(n*l-c*t)*y,e[8]=(o*t-n*s)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Ta.makeScale(e,t)),this}rotate(e){return this.premultiply(Ta.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ta.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ta=new Fe;lc={};cc=new Fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hc=new Fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);qe=p0();Ys=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Bi===void 0&&(Bi=nr("canvas")),Bi.width=e.width,Bi.height=e.height;let r=Bi.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=Bi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=nr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Pn(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Pn(t[n]/255)*255):t[n]=Pn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},m0=0,rr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:m0++}),this.uuid=dr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Ea(r[o].image)):s.push(Ea(r[o]))}else s=Ea(r);n.url=s}return t||(e.images[this.uuid]=n),n}};g0=0,Aa=new O,Pt=class i extends Ln{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=$n,r=$n,s=Zt,o=ni,a=en,l=yn,c=i.DEFAULT_ANISOTROPY,u=zn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:g0++}),this.uuid=dr(),this.name="",this.source=new rr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Be(0,0),this.repeat=new Be(1,1),this.center=new Be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Fe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Aa).x}get height(){return this.source.getSize(Aa).y}get depth(){return this.source.getSize(Aa).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==il)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Mi:e.x=e.x-Math.floor(e.x);break;case $n:e.x=e.x<0?0:1;break;case Xs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Mi:e.y=e.y-Math.floor(e.y);break;case $n:e.y=e.y<0?0:1;break;case Xs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Pt.DEFAULT_IMAGE=null;Pt.DEFAULT_MAPPING=il;Pt.DEFAULT_ANISOTROPY=1;lt=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],p=l[5],g=l[9],y=l[2],m=l[6],f=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+y)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(c+1)/2,S=(p+1)/2,T=(f+1)/2,M=(u+d)/4,E=(h+y)/4,R=(g+m)/4;return w>S&&w>T?w<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(w),r=M/n,s=E/n):S>T?S<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(S),n=M/r,s=R/r):T<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(T),n=E/s,r=R/s),this.set(n,r,s,t),this}let A=Math.sqrt((m-g)*(m-g)+(h-y)*(h-y)+(d-u)*(d-u));return Math.abs(A)<.001&&(A=1),this.x=(m-g)/A,this.y=(h-y)/A,this.z=(d-u)/A,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this.z=He(this.z,e.z,t.z),this.w=He(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this.z=He(this.z,e,t),this.w=He(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(He(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Zs=class extends Ln{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Zt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new lt(0,0,e,t),this.scissorTest=!1,this.viewport=new lt(0,0,e,t);let r={width:e,height:t,depth:n.depth},s=new Pt(r);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Zt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new rr(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},zt=class extends Zs{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Or=class extends Pt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Bt,this.minFilter=Bt,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Js=class extends Pt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Bt,this.minFilter=Bt,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},kt=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(sn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(sn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=sn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,sn):sn.fromBufferAttribute(s,o),sn.applyMatrix4(e.matrixWorld),this.expandByPoint(sn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ys.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ys.copy(n.boundingBox)),ys.applyMatrix4(e.matrixWorld),this.union(ys)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,sn),sn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Er),Ms.subVectors(this.max,Er),zi.subVectors(e.a,Er),ki.subVectors(e.b,Er),Vi.subVectors(e.c,Er),Wn.subVectors(ki,zi),Xn.subVectors(Vi,ki),di.subVectors(zi,Vi);let t=[0,-Wn.z,Wn.y,0,-Xn.z,Xn.y,0,-di.z,di.y,Wn.z,0,-Wn.x,Xn.z,0,-Xn.x,di.z,0,-di.x,-Wn.y,Wn.x,0,-Xn.y,Xn.x,0,-di.y,di.x,0];return!Ca(t,zi,ki,Vi,Ms)||(t=[1,0,0,0,1,0,0,0,1],!Ca(t,zi,ki,Vi,Ms))?!1:(Ss.crossVectors(Wn,Xn),t=[Ss.x,Ss.y,Ss.z],Ca(t,zi,ki,Vi,Ms))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,sn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(sn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(En[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),En[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),En[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),En[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),En[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),En[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),En[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),En[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(En),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},En=[new O,new O,new O,new O,new O,new O,new O,new O],sn=new O,ys=new kt,zi=new O,ki=new O,Vi=new O,Wn=new O,Xn=new O,di=new O,Er=new O,Ms=new O,Ss=new O,pi=new O;v0=new kt,Ar=new O,Ra=new O,Nn=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):v0.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ar.subVectors(e,this.center);let t=Ar.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Ar,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ra.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ar.copy(e.center).add(Ra)),this.expandByPoint(Ar.copy(e.center).sub(Ra))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},An=new O,Ia=new O,bs=new O,qn=new O,Pa=new O,ws=new O,Da=new O,Br=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,An)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=An.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(An.copy(this.origin).addScaledVector(this.direction,t),An.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Ia.copy(e).add(t).multiplyScalar(.5),bs.copy(t).sub(e).normalize(),qn.copy(this.origin).sub(Ia);let s=e.distanceTo(t)*.5,o=-this.direction.dot(bs),a=qn.dot(this.direction),l=-qn.dot(bs),c=qn.lengthSq(),u=Math.abs(1-o*o),h,d,p,g;if(u>0)if(h=o*l-a,d=o*a-l,g=s*u,h>=0)if(d>=-g)if(d<=g){let y=1/u;h*=y,d*=y,p=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=s,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*l)+c;else d=-s,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*l)+c;else d<=-g?(h=Math.max(0,-(-o*s+a)),d=h>0?-s:Math.min(Math.max(-s,-l),s),p=-h*h+d*(d+2*l)+c):d<=g?(h=0,d=Math.min(Math.max(-s,-l),s),p=d*(d+2*l)+c):(h=Math.max(0,-(o*s+a)),d=h>0?s:Math.min(Math.max(-s,-l),s),p=-h*h+d*(d+2*l)+c);else d=o>0?-s:s,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Ia).addScaledVector(bs,d),p}intersectSphere(e,t){An.subVectors(e.center,this.origin);let n=An.dot(this.direction),r=An.dot(An)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),u>=0?(s=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(s=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),n>l||a>r)||((a>n||n!==n)&&(n=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,An)!==null}intersectTriangle(e,t,n,r,s){Pa.subVectors(t,e),ws.subVectors(n,e),Da.crossVectors(Pa,ws);let o=this.direction.dot(Da),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;qn.subVectors(this.origin,e);let l=a*this.direction.dot(ws.crossVectors(qn,ws));if(l<0)return null;let c=a*this.direction.dot(Pa.cross(qn));if(c<0||l+c>o)return null;let u=-a*qn.dot(Da);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Qe=class i{constructor(e,t,n,r,s,o,a,l,c,u,h,d,p,g,y,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c,u,h,d,p,g,y,m)}set(e,t,n,r,s,o,a,l,c,u,h,d,p,g,y,m){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=r,f[1]=s,f[5]=o,f[9]=a,f[13]=l,f[2]=c,f[6]=u,f[10]=h,f[14]=d,f[3]=p,f[7]=g,f[11]=y,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/Hi.setFromMatrixColumn(e,0).length(),s=1/Hi.setFromMatrixColumn(e,1).length(),o=1/Hi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let d=o*u,p=o*h,g=a*u,y=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=p+g*c,t[5]=d-y*c,t[9]=-a*l,t[2]=y-d*c,t[6]=g+p*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*u,p=l*h,g=c*u,y=c*h;t[0]=d+y*a,t[4]=g*a-p,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=p*a-g,t[6]=y+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*u,p=l*h,g=c*u,y=c*h;t[0]=d-y*a,t[4]=-o*h,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*u,t[9]=y-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*u,p=o*h,g=a*u,y=a*h;t[0]=l*u,t[4]=g*c-p,t[8]=d*c+y,t[1]=l*h,t[5]=y*c+d,t[9]=p*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,p=o*c,g=a*l,y=a*c;t[0]=l*u,t[4]=y-d*h,t[8]=g*h+p,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=p*h+g,t[10]=d-y*h}else if(e.order==="XZY"){let d=o*l,p=o*c,g=a*l,y=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+y,t[5]=o*u,t[9]=p*h-g,t[2]=g*h-p,t[6]=a*u,t[10]=y*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(_0,e,x0)}lookAt(e,t,n){let r=this.elements;return Xt.subVectors(e,t),Xt.lengthSq()===0&&(Xt.z=1),Xt.normalize(),Yn.crossVectors(n,Xt),Yn.lengthSq()===0&&(Math.abs(n.z)===1?Xt.x+=1e-4:Xt.z+=1e-4,Xt.normalize(),Yn.crossVectors(n,Xt)),Yn.normalize(),Ts.crossVectors(Xt,Yn),r[0]=Yn.x,r[4]=Ts.x,r[8]=Xt.x,r[1]=Yn.y,r[5]=Ts.y,r[9]=Xt.y,r[2]=Yn.z,r[6]=Ts.z,r[10]=Xt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],p=n[13],g=n[2],y=n[6],m=n[10],f=n[14],A=n[3],w=n[7],S=n[11],T=n[15],M=r[0],E=r[4],R=r[8],x=r[12],v=r[1],I=r[5],L=r[9],N=r[13],V=r[2],W=r[6],X=r[10],Z=r[14],z=r[3],ee=r[7],ce=r[11],se=r[15];return s[0]=o*M+a*v+l*V+c*z,s[4]=o*E+a*I+l*W+c*ee,s[8]=o*R+a*L+l*X+c*ce,s[12]=o*x+a*N+l*Z+c*se,s[1]=u*M+h*v+d*V+p*z,s[5]=u*E+h*I+d*W+p*ee,s[9]=u*R+h*L+d*X+p*ce,s[13]=u*x+h*N+d*Z+p*se,s[2]=g*M+y*v+m*V+f*z,s[6]=g*E+y*I+m*W+f*ee,s[10]=g*R+y*L+m*X+f*ce,s[14]=g*x+y*N+m*Z+f*se,s[3]=A*M+w*v+S*V+T*z,s[7]=A*E+w*I+S*W+T*ee,s[11]=A*R+w*L+S*X+T*ce,s[15]=A*x+w*N+S*Z+T*se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],p=e[14],g=e[3],y=e[7],m=e[11],f=e[15];return g*(+s*l*h-r*c*h-s*a*d+n*c*d+r*a*p-n*l*p)+y*(+t*l*p-t*c*d+s*o*d-r*o*p+r*c*u-s*l*u)+m*(+t*c*h-t*a*p-s*o*h+n*o*p+s*a*u-n*c*u)+f*(-r*a*u-t*l*h+t*a*d+r*o*h-n*o*d+n*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],p=e[11],g=e[12],y=e[13],m=e[14],f=e[15],A=h*m*c-y*d*c+y*l*p-a*m*p-h*l*f+a*d*f,w=g*d*c-u*m*c-g*l*p+o*m*p+u*l*f-o*d*f,S=u*y*c-g*h*c+g*a*p-o*y*p-u*a*f+o*h*f,T=g*h*l-u*y*l-g*a*d+o*y*d+u*a*m-o*h*m,M=t*A+n*w+r*S+s*T;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/M;return e[0]=A*E,e[1]=(y*d*s-h*m*s-y*r*p+n*m*p+h*r*f-n*d*f)*E,e[2]=(a*m*s-y*l*s+y*r*c-n*m*c-a*r*f+n*l*f)*E,e[3]=(h*l*s-a*d*s-h*r*c+n*d*c+a*r*p-n*l*p)*E,e[4]=w*E,e[5]=(u*m*s-g*d*s+g*r*p-t*m*p-u*r*f+t*d*f)*E,e[6]=(g*l*s-o*m*s-g*r*c+t*m*c+o*r*f-t*l*f)*E,e[7]=(o*d*s-u*l*s+u*r*c-t*d*c-o*r*p+t*l*p)*E,e[8]=S*E,e[9]=(g*h*s-u*y*s-g*n*p+t*y*p+u*n*f-t*h*f)*E,e[10]=(o*y*s-g*a*s+g*n*c-t*y*c-o*n*f+t*a*f)*E,e[11]=(u*a*s-o*h*s-u*n*c+t*h*c+o*n*p-t*a*p)*E,e[12]=T*E,e[13]=(u*y*r-g*h*r+g*n*d-t*y*d-u*n*m+t*h*m)*E,e[14]=(g*a*r-o*y*r-g*n*l+t*y*l+o*n*m-t*a*m)*E,e[15]=(o*h*r-u*a*r+u*n*l-t*h*l-o*n*d+t*a*d)*E,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+n,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+n,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,h=a+a,d=s*c,p=s*u,g=s*h,y=o*u,m=o*h,f=a*h,A=l*c,w=l*u,S=l*h,T=n.x,M=n.y,E=n.z;return r[0]=(1-(y+f))*T,r[1]=(p+S)*T,r[2]=(g-w)*T,r[3]=0,r[4]=(p-S)*M,r[5]=(1-(d+f))*M,r[6]=(m+A)*M,r[7]=0,r[8]=(g+w)*E,r[9]=(m-A)*E,r[10]=(1-(d+y))*E,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=Hi.set(r[0],r[1],r[2]).length(),o=Hi.set(r[4],r[5],r[6]).length(),a=Hi.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],on.copy(this);let c=1/s,u=1/o,h=1/a;return on.elements[0]*=c,on.elements[1]*=c,on.elements[2]*=c,on.elements[4]*=u,on.elements[5]*=u,on.elements[6]*=u,on.elements[8]*=h,on.elements[9]*=h,on.elements[10]*=h,t.setFromRotationMatrix(on),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o,a=ln,l=!1){let c=this.elements,u=2*s/(t-e),h=2*s/(n-r),d=(t+e)/(t-e),p=(n+r)/(n-r),g,y;if(l)g=s/(o-s),y=o*s/(o-s);else if(a===ln)g=-(o+s)/(o-s),y=-2*o*s/(o-s);else if(a===Fr)g=-o/(o-s),y=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=ln,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-r),d=-(t+e)/(t-e),p=-(n+r)/(n-r),g,y;if(l)g=1/(o-s),y=o/(o-s);else if(a===ln)g=-2/(o-s),y=-(o+s)/(o-s);else if(a===Fr)g=-1/(o-s),y=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Hi=new O,on=new Qe,_0=new O(0,0,0),x0=new O(1,1,1),Yn=new O,Ts=new O,Xt=new O,uc=new Qe,fc=new Un,vn=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],h=r[2],d=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(He(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-He(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(He(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-He(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(He(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-He(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return uc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(uc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return fc.setFromEuler(this),this.setFromQuaternion(fc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vn.DEFAULT_ORDER="XYZ";zr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},y0=0,dc=new O,Gi=new Un,Cn=new Qe,Es=new O,Cr=new O,M0=new O,S0=new Un,pc=new O(1,0,0),mc=new O(0,1,0),gc=new O(0,0,1),vc={type:"added"},b0={type:"removed"},Wi={type:"childadded",child:null},La={type:"childremoved",child:null},wt=class i extends Ln{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:y0++}),this.uuid=dr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new O,t=new vn,n=new Un,r=new O(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Qe},normalMatrix:{value:new Fe}}),this.matrix=new Qe,this.matrixWorld=new Qe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new zr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Gi.setFromAxisAngle(e,t),this.quaternion.multiply(Gi),this}rotateOnWorldAxis(e,t){return Gi.setFromAxisAngle(e,t),this.quaternion.premultiply(Gi),this}rotateX(e){return this.rotateOnAxis(pc,e)}rotateY(e){return this.rotateOnAxis(mc,e)}rotateZ(e){return this.rotateOnAxis(gc,e)}translateOnAxis(e,t){return dc.copy(e).applyQuaternion(this.quaternion),this.position.add(dc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(pc,e)}translateY(e){return this.translateOnAxis(mc,e)}translateZ(e){return this.translateOnAxis(gc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Cn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Es.copy(e):Es.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Cr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Cn.lookAt(Cr,Es,this.up):Cn.lookAt(Es,Cr,this.up),this.quaternion.setFromRotationMatrix(Cn),r&&(Cn.extractRotation(r.matrixWorld),Gi.setFromRotationMatrix(Cn),this.quaternion.premultiply(Gi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(vc),Wi.child=e,this.dispatchEvent(Wi),Wi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(b0),La.child=e,this.dispatchEvent(La),La.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Cn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Cn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Cn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(vc),Wi.child=e,this.dispatchEvent(Wi),Wi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,e,M0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,S0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=r,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};wt.DEFAULT_UP=new O(0,1,0);wt.DEFAULT_MATRIX_AUTO_UPDATE=!0;wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;an=new O,Rn=new O,Ua=new O,In=new O,Xi=new O,qi=new O,_c=new O,Na=new O,Fa=new O,Oa=new O,Ba=new lt,za=new lt,ka=new lt,gn=class i{constructor(e=new O,t=new O,n=new O){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),an.subVectors(e,t),r.cross(an);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){an.subVectors(r,t),Rn.subVectors(n,t),Ua.subVectors(e,t);let o=an.dot(an),a=an.dot(Rn),l=an.dot(Ua),c=Rn.dot(Rn),u=Rn.dot(Ua),h=o*c-a*a;if(h===0)return s.set(0,0,0),null;let d=1/h,p=(c*l-a*u)*d,g=(o*u-a*l)*d;return s.set(1-p-g,g,p)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,In)===null?!1:In.x>=0&&In.y>=0&&In.x+In.y<=1}static getInterpolation(e,t,n,r,s,o,a,l){return this.getBarycoord(e,t,n,r,In)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,In.x),l.addScaledVector(o,In.y),l.addScaledVector(a,In.z),l)}static getInterpolatedAttribute(e,t,n,r,s,o){return Ba.setScalar(0),za.setScalar(0),ka.setScalar(0),Ba.fromBufferAttribute(e,t),za.fromBufferAttribute(e,n),ka.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Ba,s.x),o.addScaledVector(za,s.y),o.addScaledVector(ka,s.z),o}static isFrontFacing(e,t,n,r){return an.subVectors(n,t),Rn.subVectors(e,t),an.cross(Rn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return an.subVectors(this.c,this.b),Rn.subVectors(this.a,this.b),an.cross(Rn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,a;Xi.subVectors(r,n),qi.subVectors(s,n),Na.subVectors(e,n);let l=Xi.dot(Na),c=qi.dot(Na);if(l<=0&&c<=0)return t.copy(n);Fa.subVectors(e,r);let u=Xi.dot(Fa),h=qi.dot(Fa);if(u>=0&&h<=u)return t.copy(r);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector(Xi,o);Oa.subVectors(e,s);let p=Xi.dot(Oa),g=qi.dot(Oa);if(g>=0&&p<=g)return t.copy(s);let y=p*c-l*g;if(y<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(qi,a);let m=u*g-p*h;if(m<=0&&h-u>=0&&p-g>=0)return _c.subVectors(s,r),a=(h-u)/(h-u+(p-g)),t.copy(r).addScaledVector(_c,a);let f=1/(m+y+d);return o=y*f,a=d*f,t.copy(n).addScaledVector(Xi,o).addScaledVector(qi,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},_h={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zn={h:0,s:0,l:0},As={h:0,s:0,l:0};Xe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Yt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,qe.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=qe.workingColorSpace){return this.r=e,this.g=t,this.b=n,qe.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=qe.workingColorSpace){if(e=dl(e,1),t=He(t,0,1),n=He(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=Va(o,s,e+1/3),this.g=Va(o,s,e),this.b=Va(o,s,e-1/3)}return qe.colorSpaceToWorking(this,r),this}setStyle(e,t=Yt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Yt){let n=_h[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Pn(e.r),this.g=Pn(e.g),this.b=Pn(e.b),this}copyLinearToSRGB(e){return this.r=ji(e.r),this.g=ji(e.g),this.b=ji(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Yt){return qe.workingToColorSpace(Rt.copy(this),e),Math.round(He(Rt.r*255,0,255))*65536+Math.round(He(Rt.g*255,0,255))*256+Math.round(He(Rt.b*255,0,255))}getHexString(e=Yt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=qe.workingColorSpace){qe.workingToColorSpace(Rt.copy(this),t);let n=Rt.r,r=Rt.g,s=Rt.b,o=Math.max(n,r,s),a=Math.min(n,r,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-n)/h+2;break;case s:l=(n-r)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=qe.workingColorSpace){return qe.workingToColorSpace(Rt.copy(this),t),e.r=Rt.r,e.g=Rt.g,e.b=Rt.b,e}getStyle(e=Yt){qe.workingToColorSpace(Rt.copy(this),e);let t=Rt.r,n=Rt.g,r=Rt.b;return e!==Yt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Zn),this.setHSL(Zn.h+e,Zn.s+t,Zn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Zn),e.getHSL(As);let n=Lr(Zn.h,As.h,t),r=Lr(Zn.s,As.s,t),s=Lr(Zn.l,As.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Rt=new Xe;Xe.NAMES=_h;w0=0,Qn=class extends Ln{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:w0++}),this.uuid=dr(),this.name="",this.type="Material",this.blending=xi,this.side=Dn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Gs,this.blendDst=Ws,this.blendEquation=Kn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=yi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Za,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vi,this.stencilZFail=vi,this.stencilZPass=vi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==xi&&(n.blending=this.blending),this.side!==Dn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Gs&&(n.blendSrc=this.blendSrc),this.blendDst!==Ws&&(n.blendDst=this.blendDst),this.blendEquation!==Kn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==yi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Za&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==vi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==vi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==vi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},kr=class extends Qn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=nl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},gt=new O,Cs=new Be,T0=0,Ze=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:T0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ja,this.updateRanges=[],this.gpuType=hn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Cs.fromBufferAttribute(this,t),Cs.applyMatrix3(e),this.setXY(t,Cs.x,Cs.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)gt.fromBufferAttribute(this,t),gt.applyMatrix3(e),this.setXYZ(t,gt.x,gt.y,gt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)gt.fromBufferAttribute(this,t),gt.applyMatrix4(e),this.setXYZ(t,gt.x,gt.y,gt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)gt.fromBufferAttribute(this,t),gt.applyNormalMatrix(e),this.setXYZ(t,gt.x,gt.y,gt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)gt.fromBufferAttribute(this,t),gt.transformDirection(e),this.setXYZ(t,gt.x,gt.y,gt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Qi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Nt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Qi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Nt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Qi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Nt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Qi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Nt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Qi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Nt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Nt(t,this.array),n=Nt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Nt(t,this.array),n=Nt(n,this.array),r=Nt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=Nt(t,this.array),n=Nt(n,this.array),r=Nt(r,this.array),s=Nt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ja&&(e.usage=this.usage),e}},Vr=class extends Ze{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Hr=class extends Ze{constructor(e,t,n){super(new Uint32Array(e),t,n)}},st=class extends Ze{constructor(e,t,n){super(new Float32Array(e),t,n)}},E0=0,jt=new Qe,Ha=new wt,Yi=new O,qt=new kt,Rr=new kt,bt=new O,ut=class i extends Ln{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:E0++}),this.uuid=dr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(pl(e)?Hr:Vr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Fe().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return jt.makeRotationFromQuaternion(e),this.applyMatrix4(jt),this}rotateX(e){return jt.makeRotationX(e),this.applyMatrix4(jt),this}rotateY(e){return jt.makeRotationY(e),this.applyMatrix4(jt),this}rotateZ(e){return jt.makeRotationZ(e),this.applyMatrix4(jt),this}translate(e,t,n){return jt.makeTranslation(e,t,n),this.applyMatrix4(jt),this}scale(e,t,n){return jt.makeScale(e,t,n),this.applyMatrix4(jt),this}lookAt(e){return Ha.lookAt(e),Ha.updateMatrix(),this.applyMatrix4(Ha.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Yi).negate(),this.translate(Yi.x,Yi.y,Yi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new st(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new kt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];qt.setFromBufferAttribute(s),this.morphTargetsRelative?(bt.addVectors(this.boundingBox.min,qt.min),this.boundingBox.expandByPoint(bt),bt.addVectors(this.boundingBox.max,qt.max),this.boundingBox.expandByPoint(bt)):(this.boundingBox.expandByPoint(qt.min),this.boundingBox.expandByPoint(qt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Nn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let n=this.boundingSphere.center;if(qt.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];Rr.setFromBufferAttribute(a),this.morphTargetsRelative?(bt.addVectors(qt.min,Rr.min),qt.expandByPoint(bt),bt.addVectors(qt.max,Rr.max),qt.expandByPoint(bt)):(qt.expandByPoint(Rr.min),qt.expandByPoint(Rr.max))}qt.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)bt.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(bt));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)bt.fromBufferAttribute(a,c),l&&(Yi.fromBufferAttribute(e,c),bt.add(Yi)),r=Math.max(r,n.distanceToSquared(bt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ze(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let R=0;R<n.count;R++)a[R]=new O,l[R]=new O;let c=new O,u=new O,h=new O,d=new Be,p=new Be,g=new Be,y=new O,m=new O;function f(R,x,v){c.fromBufferAttribute(n,R),u.fromBufferAttribute(n,x),h.fromBufferAttribute(n,v),d.fromBufferAttribute(s,R),p.fromBufferAttribute(s,x),g.fromBufferAttribute(s,v),u.sub(c),h.sub(c),p.sub(d),g.sub(d);let I=1/(p.x*g.y-g.x*p.y);isFinite(I)&&(y.copy(u).multiplyScalar(g.y).addScaledVector(h,-p.y).multiplyScalar(I),m.copy(h).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(I),a[R].add(y),a[x].add(y),a[v].add(y),l[R].add(m),l[x].add(m),l[v].add(m))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let R=0,x=A.length;R<x;++R){let v=A[R],I=v.start,L=v.count;for(let N=I,V=I+L;N<V;N+=3)f(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let w=new O,S=new O,T=new O,M=new O;function E(R){T.fromBufferAttribute(r,R),M.copy(T);let x=a[R];w.copy(x),w.sub(T.multiplyScalar(T.dot(x))).normalize(),S.crossVectors(M,x);let I=S.dot(l[R])<0?-1:1;o.setXYZW(R,w.x,w.y,w.z,I)}for(let R=0,x=A.length;R<x;++R){let v=A[R],I=v.start,L=v.count;for(let N=I,V=I+L;N<V;N+=3)E(e.getX(N+0)),E(e.getX(N+1)),E(e.getX(N+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ze(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let r=new O,s=new O,o=new O,a=new O,l=new O,c=new O,u=new O,h=new O;if(e)for(let d=0,p=e.count;d<p;d+=3){let g=e.getX(d+0),y=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,y),o.fromBufferAttribute(t,m),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)bt.fromBufferAttribute(e,t),bt.normalize(),e.setXYZ(t,bt.x,bt.y,bt.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u),p=0,g=0;for(let y=0,m=l.length;y<m;y++){a.isInterleavedBufferAttribute?p=l[y]*a.data.stride+a.offset:p=l[y]*u;for(let f=0;f<u;f++)d[g++]=c[p++]}return new Ze(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,n);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,h=c.length;u<h;u++){let d=c[u],p=e(d,n);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let p=c[h];u.push(p.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],h=s[c];for(let d=0,p=h.length;d<p;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},xc=new Qe,mi=new Br,Rs=new Nn,yc=new O,Is=new O,Ps=new O,Ds=new O,Ga=new O,Ls=new O,Mc=new O,Us=new O,ft=class extends wt{constructor(e=new ut,t=new kr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){Ls.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=a[l],h=s[l];u!==0&&(Ga.fromBufferAttribute(h,e),o?Ls.addScaledVector(Ga,u):Ls.addScaledVector(Ga.sub(t),u))}t.add(Ls)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Rs.copy(n.boundingSphere),Rs.applyMatrix4(s),mi.copy(e.ray).recast(e.near),!(Rs.containsPoint(mi.origin)===!1&&(mi.intersectSphere(Rs,yc)===null||mi.origin.distanceToSquared(yc)>(e.far-e.near)**2))&&(xc.copy(s).invert(),mi.copy(e.ray).applyMatrix4(xc),!(n.boundingBox!==null&&mi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,mi)))}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,d=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,y=d.length;g<y;g++){let m=d[g],f=o[m.materialIndex],A=Math.max(m.start,p.start),w=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let S=A,T=w;S<T;S+=3){let M=a.getX(S),E=a.getX(S+1),R=a.getX(S+2);r=Ns(this,f,e,n,c,u,h,M,E,R),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,p.start),y=Math.min(a.count,p.start+p.count);for(let m=g,f=y;m<f;m+=3){let A=a.getX(m),w=a.getX(m+1),S=a.getX(m+2);r=Ns(this,o,e,n,c,u,h,A,w,S),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,y=d.length;g<y;g++){let m=d[g],f=o[m.materialIndex],A=Math.max(m.start,p.start),w=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let S=A,T=w;S<T;S+=3){let M=S,E=S+1,R=S+2;r=Ns(this,f,e,n,c,u,h,M,E,R),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let m=g,f=y;m<f;m+=3){let A=m,w=m+1,S=m+2;r=Ns(this,o,e,n,c,u,h,A,w,S),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};sr=class i extends ut{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],h=[],d=0,p=0;g("z","y","x",-1,-1,n,t,e,o,s,0),g("z","y","x",1,-1,n,t,-e,o,s,1),g("x","z","y",1,1,e,n,t,r,o,2),g("x","z","y",1,-1,e,n,-t,r,o,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new st(c,3)),this.setAttribute("normal",new st(u,3)),this.setAttribute("uv",new st(h,2));function g(y,m,f,A,w,S,T,M,E,R,x){let v=S/E,I=T/R,L=S/2,N=T/2,V=M/2,W=E+1,X=R+1,Z=0,z=0,ee=new O;for(let ce=0;ce<X;ce++){let se=ce*I-N;for(let me=0;me<W;me++){let Ue=me*v-L;ee[y]=Ue*A,ee[m]=se*w,ee[f]=V,c.push(ee.x,ee.y,ee.z),ee[y]=0,ee[m]=0,ee[f]=M>0?1:-1,u.push(ee.x,ee.y,ee.z),h.push(me/E),h.push(1-ce/R),Z+=1}}for(let ce=0;ce<R;ce++)for(let se=0;se<E;se++){let me=d+se+W*ce,Ue=d+se+W*(ce+1),Ge=d+(se+1)+W*(ce+1),Ee=d+(se+1)+W*ce;l.push(me,Ue,Ee),l.push(Ue,Ge,Ee),z+=6}a.addGroup(p,z,x),p+=z,d+=Z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};xh={clone:Ci,merge:Dt},R0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,I0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,je=class extends Qn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=R0,this.fragmentShader=I0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ci(e.uniforms),this.uniformsGroups=C0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Gr=class extends wt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qe,this.projectionMatrix=new Qe,this.projectionMatrixInverse=new Qe,this.coordinateSystem=ln,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Jn=new O,Sc=new Be,bc=new Be,It=class extends Gr{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=tr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Dr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return tr*2*Math.atan(Math.tan(Dr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Jn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Jn.x,Jn.y).multiplyScalar(-e/Jn.z),Jn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Jn.x,Jn.y).multiplyScalar(-e/Jn.z)}getViewSize(e,t){return this.getViewBounds(e,Sc,bc),t.subVectors(bc,Sc)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Dr*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*n/c,r*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Zi=-90,Ji=1,$s=class extends wt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new It(Zi,Ji,e,t);r.layers=this.layers,this.add(r);let s=new It(Zi,Ji,e,t);s.layers=this.layers,this.add(s);let o=new It(Zi,Ji,e,t);o.layers=this.layers,this.add(o);let a=new It(Zi,Ji,e,t);a.layers=this.layers,this.add(a);let l=new It(Zi,Ji,e,t);l.layers=this.layers,this.add(l);let c=new It(Zi,Ji,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===ln)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Fr)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,o),e.setRenderTarget(n,2,r),e.render(t,a),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,r),e.render(t,u),e.setRenderTarget(h,d,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Wr=class extends Pt{constructor(e=[],t=Ei,n,r,s,o,a,l,c,u){super(e,t,n,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ks=class extends zt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Wr(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new sr(5,5,5),s=new je({name:"CubemapFromEquirect",uniforms:Ci(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Tt,blending:Fn});s.uniforms.tEquirect.value=t;let o=new ft(r,s),a=t.minFilter;return t.minFilter===ni&&(t.minFilter=Zt),new $s(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}},_i=class extends wt{constructor(){super(),this.isGroup=!0,this.type="Group"}},P0={type:"move"},or=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _i,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _i,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _i,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,n),f=this._getHandJoint(c,y);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(P0)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new _i;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},jn=class extends wt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vn,this.environmentIntensity=1,this.environmentRotation=new vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ft=class extends Pt{constructor(e=null,t=1,n=1,r,s,o,a,l,c=Bt,u=Bt,h,d){super(null,o,a,l,c,u,r,s,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Xr=class extends Ze{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},$i=new Qe,wc=new Qe,Fs=[],Tc=new kt,D0=new Qe,Ir=new ft,Pr=new Nn,_n=class extends ft{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Xr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,D0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new kt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,$i),Tc.copy(e.boundingBox).applyMatrix4($i),this.boundingBox.union(Tc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Nn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,$i),Pr.copy(e.boundingSphere).applyMatrix4($i),this.boundingSphere.union(Pr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Ir.geometry=this.geometry,Ir.material=this.material,Ir.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Pr.copy(this.boundingSphere),Pr.applyMatrix4(n),e.ray.intersectsSphere(Pr)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,$i),wc.multiplyMatrices(n,$i),Ir.matrixWorld=wc,Ir.raycast(e,Fs);for(let o=0,a=Fs.length;o<a;o++){let l=Fs[o];l.instanceId=s,l.object=this,t.push(l)}Fs.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Xr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ft(new Float32Array(r*this.count),r,this.count,Bn,hn));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Wa=new O,L0=new O,U0=new Fe,mn=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Wa.subVectors(n,t).cross(L0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Wa),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||U0.getNormalMatrix(e),r=this.coplanarPoint(Wa).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},gi=new Nn,N0=new Be(.5,.5),Os=new O,qr=class{constructor(e=new mn,t=new mn,n=new mn,r=new mn,s=new mn,o=new mn){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ln,n=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],h=s[5],d=s[6],p=s[7],g=s[8],y=s[9],m=s[10],f=s[11],A=s[12],w=s[13],S=s[14],T=s[15];if(r[0].setComponents(c-o,p-u,f-g,T-A).normalize(),r[1].setComponents(c+o,p+u,f+g,T+A).normalize(),r[2].setComponents(c+a,p+h,f+y,T+w).normalize(),r[3].setComponents(c-a,p-h,f-y,T-w).normalize(),n)r[4].setComponents(l,d,m,S).normalize(),r[5].setComponents(c-l,p-d,f-m,T-S).normalize();else if(r[4].setComponents(c-l,p-d,f-m,T-S).normalize(),t===ln)r[5].setComponents(c+l,p+d,f+m,T+S).normalize();else if(t===Fr)r[5].setComponents(l,d,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),gi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),gi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(gi)}intersectsSprite(e){gi.center.set(0,0,0);let t=N0.distanceTo(e.center);return gi.radius=.7071067811865476+t,gi.applyMatrix4(e.matrixWorld),this.intersectsSphere(gi)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Os.x=r.normal.x>0?e.max.x:e.min.x,Os.y=r.normal.y>0?e.max.y:e.min.y,Os.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Os)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Qs=class extends Qn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Xe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ec=new Qe,$a=new Br,Bs=new Nn,zs=new O,bi=class extends wt{constructor(e=new ut,t=new Qs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Bs.copy(n.boundingSphere),Bs.applyMatrix4(r),Bs.radius+=s,e.ray.intersectsSphere(Bs)===!1)return;Ec.copy(r).invert(),$a.copy(e.ray).applyMatrix4(Ec);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let g=d,y=p;g<y;g++){let m=c.getX(g);zs.fromBufferAttribute(h,m),Ac(zs,m,l,r,e,t,this)}}else{let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let g=d,y=p;g<y;g++)zs.fromBufferAttribute(h,g),Ac(zs,g,l,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};Yr=class extends Pt{constructor(e,t,n,r,s,o,a,l,c){super(e,t,n,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},wi=class extends Pt{constructor(e,t,n=ri,r,s,o,a=Bt,l=Bt,c,u=er,h=1){if(u!==er&&u!==ur)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,r,s,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new rr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Zr=class extends Pt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},js=class i extends ut{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let u=[],h=[],d=[],p=[],g=0,y=[],m=n/2,f=0;A(),o===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(u),this.setAttribute("position",new st(h,3)),this.setAttribute("normal",new st(d,3)),this.setAttribute("uv",new st(p,2));function A(){let S=new O,T=new O,M=0,E=(t-e)/n;for(let R=0;R<=s;R++){let x=[],v=R/s,I=v*(t-e)+e;for(let L=0;L<=r;L++){let N=L/r,V=N*l+a,W=Math.sin(V),X=Math.cos(V);T.x=I*W,T.y=-v*n+m,T.z=I*X,h.push(T.x,T.y,T.z),S.set(W,E,X).normalize(),d.push(S.x,S.y,S.z),p.push(N,1-v),x.push(g++)}y.push(x)}for(let R=0;R<r;R++)for(let x=0;x<s;x++){let v=y[x][R],I=y[x+1][R],L=y[x+1][R+1],N=y[x][R+1];(e>0||x!==0)&&(u.push(v,I,N),M+=3),(t>0||x!==s-1)&&(u.push(I,L,N),M+=3)}c.addGroup(f,M,0),f+=M}function w(S){let T=g,M=new Be,E=new O,R=0,x=S===!0?e:t,v=S===!0?1:-1;for(let L=1;L<=r;L++)h.push(0,m*v,0),d.push(0,v,0),p.push(.5,.5),g++;let I=g;for(let L=0;L<=r;L++){let V=L/r*l+a,W=Math.cos(V),X=Math.sin(V);E.x=x*X,E.y=m*v,E.z=x*W,h.push(E.x,E.y,E.z),d.push(0,v,0),M.x=W*.5+.5,M.y=X*.5*v+.5,p.push(M.x,M.y),g++}for(let L=0;L<r;L++){let N=T+L,V=I+L;S===!0?u.push(V,V+1,N):u.push(V+1,V,N),R+=3}c.addGroup(f,R,S===!0?1:2),f+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Jr=class i extends js{constructor(e=1,t=1,n=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,n,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},$r=class i extends ut{constructor(e=[new Be(0,-.5),new Be(.5,0),new Be(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=He(r,0,Math.PI*2);let s=[],o=[],a=[],l=[],c=[],u=1/t,h=new O,d=new Be,p=new O,g=new O,y=new O,m=0,f=0;for(let A=0;A<=e.length-1;A++)switch(A){case 0:m=e[A+1].x-e[A].x,f=e[A+1].y-e[A].y,p.x=f*1,p.y=-m,p.z=f*0,y.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(y.x,y.y,y.z);break;default:m=e[A+1].x-e[A].x,f=e[A+1].y-e[A].y,p.x=f*1,p.y=-m,p.z=f*0,g.copy(p),p.x+=y.x,p.y+=y.y,p.z+=y.z,p.normalize(),l.push(p.x,p.y,p.z),y.copy(g)}for(let A=0;A<=t;A++){let w=n+A*u*r,S=Math.sin(w),T=Math.cos(w);for(let M=0;M<=e.length-1;M++){h.x=e[M].x*S,h.y=e[M].y,h.z=e[M].x*T,o.push(h.x,h.y,h.z),d.x=A/t,d.y=M/(e.length-1),a.push(d.x,d.y);let E=l[3*M+0]*S,R=l[3*M+1],x=l[3*M+0]*T;c.push(E,R,x)}}for(let A=0;A<t;A++)for(let w=0;w<e.length-1;w++){let S=w+A*e.length,T=S,M=S+e.length,E=S+e.length+1,R=S+1;s.push(T,M,R),s.push(E,R,M)}this.setIndex(s),this.setAttribute("position",new st(o,3)),this.setAttribute("uv",new st(a,2)),this.setAttribute("normal",new st(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},cn=class i extends ut{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(r),c=a+1,u=l+1,h=e/a,d=t/l,p=[],g=[],y=[],m=[];for(let f=0;f<u;f++){let A=f*d-o;for(let w=0;w<c;w++){let S=w*h-s;g.push(S,-A,0),y.push(0,0,1),m.push(w/a),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let A=0;A<a;A++){let w=A+c*f,S=A+c*(f+1),T=A+1+c*(f+1),M=A+1+c*f;p.push(w,S,M),p.push(S,T,M)}this.setIndex(p),this.setAttribute("position",new st(g,3)),this.setAttribute("normal",new st(y,3)),this.setAttribute("uv",new st(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Kr=class i extends ut{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new O,d=new O,p=[],g=[],y=[],m=[];for(let f=0;f<=n;f++){let A=[],w=f/n,S=0;f===0&&o===0?S=.5/t:f===n&&l===Math.PI&&(S=-.5/t);for(let T=0;T<=t;T++){let M=T/t;h.x=-e*Math.cos(r+M*s)*Math.sin(o+w*a),h.y=e*Math.cos(o+w*a),h.z=e*Math.sin(r+M*s)*Math.sin(o+w*a),g.push(h.x,h.y,h.z),d.copy(h).normalize(),y.push(d.x,d.y,d.z),m.push(M+S,1-w),A.push(c++)}u.push(A)}for(let f=0;f<n;f++)for(let A=0;A<t;A++){let w=u[f][A+1],S=u[f][A],T=u[f+1][A],M=u[f+1][A+1];(f!==0||o>0)&&p.push(w,S,M),(f!==n-1||l<Math.PI)&&p.push(S,T,M)}this.setIndex(p),this.setAttribute("position",new st(g,3)),this.setAttribute("normal",new st(y,3)),this.setAttribute("uv",new st(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},eo=class extends Qn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=sh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},to=class extends Qn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};Ti=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=t[++n],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},no=class extends Ti{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Xa,endingEnd:Xa}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case qa:s=e,a=2*t-n;break;case Ya:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case qa:o=e,l=2*n-t;break;case Ya:o=1,l=n+r[1]-r[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(n-t)/(r-t),y=g*g,m=y*g,f=-d*m+2*d*y-d*g,A=(1+d)*m+(-1.5-2*d)*y+(-.5+d)*g+1,w=(-1-p)*m+(1.5+p)*y+.5*g,S=p*m-p*y;for(let T=0;T!==a;++T)s[T]=f*o[u+T]+A*o[c+T]+w*o[l+T]+S*o[h+T];return s}},io=class extends Ti{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(r-t),h=1-u;for(let d=0;d!==a;++d)s[d]=o[c+d]*h+o[l+d]*u;return s}},ro=class extends Ti{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Jt=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ks(t,this.TimeBufferType),this.values=ks(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ks(e.times,Array),values:ks(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ro(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new io(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new no(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ur:t=this.InterpolantFactoryMethodDiscrete;break;case qs:t=this.InterpolantFactoryMethodLinear;break;case Vs:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ur;case this.InterpolantFactoryMethodLinear:return qs;case this.InterpolantFactoryMethodSmooth:return Vs}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&F0(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Vs,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(r)l=!0;else{let h=a*n,d=h-n,p=h+n;for(let g=0;g!==n;++g){let y=t[h+g];if(y!==t[d+g]||y!==t[p+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*n,d=o*n;for(let p=0;p!==n;++p)t[d+p]=t[h+p]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Jt.prototype.ValueTypeName="";Jt.prototype.TimeBufferType=Float32Array;Jt.prototype.ValueBufferType=Float32Array;Jt.prototype.DefaultInterpolation=qs;ei=class extends Jt{constructor(e,t,n){super(e,t,n)}};ei.prototype.ValueTypeName="bool";ei.prototype.ValueBufferType=Array;ei.prototype.DefaultInterpolation=Ur;ei.prototype.InterpolantFactoryMethodLinear=void 0;ei.prototype.InterpolantFactoryMethodSmooth=void 0;so=class extends Jt{constructor(e,t,n,r){super(e,t,n,r)}};so.prototype.ValueTypeName="color";oo=class extends Jt{constructor(e,t,n,r){super(e,t,n,r)}};oo.prototype.ValueTypeName="number";ao=class extends Ti{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(r-t),c=e*a;for(let u=c+a;c!==u;c+=4)Un.slerpFlat(s,0,o,c-a,o,c,l);return s}},Qr=class extends Jt{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new ao(this.times,this.values,this.getValueSize(),e)}};Qr.prototype.ValueTypeName="quaternion";Qr.prototype.InterpolantFactoryMethodSmooth=void 0;ti=class extends Jt{constructor(e,t,n){super(e,t,n)}};ti.prototype.ValueTypeName="string";ti.prototype.ValueBufferType=Array;ti.prototype.DefaultInterpolation=Ur;ti.prototype.InterpolantFactoryMethodLinear=void 0;ti.prototype.InterpolantFactoryMethodSmooth=void 0;lo=class extends Jt{constructor(e,t,n,r){super(e,t,n,r)}};lo.prototype.ValueTypeName="vector";Hs={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},co=class{constructor(e,t,n){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let p=c[h],g=c[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},yh=new co,ar=class{constructor(e){this.manager=e!==void 0?e:yh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};ar.DEFAULT_MATERIAL_NAME="__DEFAULT";Ki=new WeakMap,ho=class extends ar{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=Hs.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let h=Ki.get(o);h===void 0&&(h=[],Ki.set(o,h)),h.push({onLoad:t,onError:r})}return o}let a=nr("img");function l(){u(),t&&t(this);let h=Ki.get(this)||[];for(let d=0;d<h.length;d++){let p=h[d];p.onLoad&&p.onLoad(this)}Ki.delete(this),s.manager.itemEnd(e)}function c(h){u(),r&&r(h),Hs.remove(`image:${e}`);let d=Ki.get(this)||[];for(let p=0;p<d.length;p++){let g=d[p];g.onError&&g.onError(h)}Ki.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Hs.add(`image:${e}`,a),s.manager.itemStart(e),a.src=e,a}},jr=class extends ar{constructor(e){super(e)}load(e,t,n,r){let s=new Pt,o=new ho(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},lr=class extends Gr{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,o=n+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},uo=class extends It{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},gl="\\[\\]\\.:\\/",O0=new RegExp("["+gl+"]","g"),vl="[^"+gl+"]",B0="[^"+gl.replace("\\.","")+"]",z0=/((?:WC+[\/:])*)/.source.replace("WC",vl),k0=/(WCOD+)?/.source.replace("WCOD",B0),V0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",vl),H0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",vl),G0=new RegExp("^"+z0+k0+V0+H0+"$"),W0=["material","materials","bones","map"],Ka=class{constructor(e,t,n){let r=n||rt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},rt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(O0,"")}static parseTrackName(e){let t=G0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);W0.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};rt.Composite=Ka;rt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};rt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};rt.prototype.GetterByBindingType=[rt.prototype._getValue_direct,rt.prototype._getValue_array,rt.prototype._getValue_arrayElement,rt.prototype._getValue_toArray];rt.prototype.SetterByBindingTypeAndVersioning=[[rt.prototype._setValue_direct,rt.prototype._setValue_direct_setNeedsUpdate,rt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[rt.prototype._setValue_array,rt.prototype._setValue_array_setNeedsUpdate,rt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[rt.prototype._setValue_arrayElement,rt.prototype._setValue_arrayElement_setNeedsUpdate,rt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[rt.prototype._setValue_fromArray,rt.prototype._setValue_fromArray_setNeedsUpdate,rt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];s2=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180")});function Wh(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function Y0(i){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,h=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),a.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,a),h.length===0)i.bufferSubData(c,0,u);else{h.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<h.length;p++){let g=h[d],y=h[p];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++d,h[d]=y)}h.length=d+1;for(let p=0,g=h.length;p<g;p++){let y=h[p];i.bufferSubData(c,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}function Rd(i,e,t,n,r,s,o){let a=new Xe(0),l=s===!0?0:1,c,u,h=null,d=0,p=null;function g(w){let S=w.isScene===!0?w.background:null;return S&&S.isTexture&&(S=(w.backgroundBlurriness>0?t:e).get(S)),S}function y(w){let S=!1,T=g(w);T===null?f(a,l):T&&T.isColor&&(f(T,1),S=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,o):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(w,S){let T=g(S);T&&(T.isCubeTexture||T.mapping===ts)?(u===void 0&&(u=new ft(new sr(1,1,1),new je({name:"BackgroundCubeMaterial",uniforms:Ci(Sn.backgroundCube.uniforms),vertexShader:Sn.backgroundCube.vertexShader,fragmentShader:Sn.backgroundCube.fragmentShader,side:Tt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(M,E,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),Ri.copy(S.backgroundRotation),Ri.x*=-1,Ri.y*=-1,Ri.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Ri.y*=-1,Ri.z*=-1),u.material.uniforms.envMap.value=T,u.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Cd.makeRotationFromEuler(Ri)),u.material.toneMapped=qe.getTransfer(T.colorSpace)!==Ke,(h!==T||d!==T.version||p!==i.toneMapping)&&(u.material.needsUpdate=!0,h=T,d=T.version,p=i.toneMapping),u.layers.enableAll(),w.unshift(u,u.geometry,u.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new ft(new cn(2,2),new je({name:"BackgroundMaterial",uniforms:Ci(Sn.background.uniforms),vertexShader:Sn.background.vertexShader,fragmentShader:Sn.background.fragmentShader,side:Dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=qe.getTransfer(T.colorSpace)!==Ke,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(h!==T||d!==T.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,h=T,d=T.version,p=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function f(w,S){w.getRGB(na,ml(i)),n.buffers.color.setClear(na.r,na.g,na.b,S,o)}function A(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(w,S=1){a.set(w),l=S,f(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,f(a,l)},render:y,addToRenderList:m,dispose:A}}function Id(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=d(null),s=r,o=!1;function a(v,I,L,N,V){let W=!1,X=h(N,L,I);s!==X&&(s=X,c(s.object)),W=p(v,N,L,V),W&&g(v,N,L,V),V!==null&&e.update(V,i.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,S(v,I,L,N),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return i.createVertexArray()}function c(v){return i.bindVertexArray(v)}function u(v){return i.deleteVertexArray(v)}function h(v,I,L){let N=L.wireframe===!0,V=n[v.id];V===void 0&&(V={},n[v.id]=V);let W=V[I.id];W===void 0&&(W={},V[I.id]=W);let X=W[N];return X===void 0&&(X=d(l()),W[N]=X),X}function d(v){let I=[],L=[],N=[];for(let V=0;V<t;V++)I[V]=0,L[V]=0,N[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:L,attributeDivisors:N,object:v,attributes:{},index:null}}function p(v,I,L,N){let V=s.attributes,W=I.attributes,X=0,Z=L.getAttributes();for(let z in Z)if(Z[z].location>=0){let ce=V[z],se=W[z];if(se===void 0&&(z==="instanceMatrix"&&v.instanceMatrix&&(se=v.instanceMatrix),z==="instanceColor"&&v.instanceColor&&(se=v.instanceColor)),ce===void 0||ce.attribute!==se||se&&ce.data!==se.data)return!0;X++}return s.attributesNum!==X||s.index!==N}function g(v,I,L,N){let V={},W=I.attributes,X=0,Z=L.getAttributes();for(let z in Z)if(Z[z].location>=0){let ce=W[z];ce===void 0&&(z==="instanceMatrix"&&v.instanceMatrix&&(ce=v.instanceMatrix),z==="instanceColor"&&v.instanceColor&&(ce=v.instanceColor));let se={};se.attribute=ce,ce&&ce.data&&(se.data=ce.data),V[z]=se,X++}s.attributes=V,s.attributesNum=X,s.index=N}function y(){let v=s.newAttributes;for(let I=0,L=v.length;I<L;I++)v[I]=0}function m(v){f(v,0)}function f(v,I){let L=s.newAttributes,N=s.enabledAttributes,V=s.attributeDivisors;L[v]=1,N[v]===0&&(i.enableVertexAttribArray(v),N[v]=1),V[v]!==I&&(i.vertexAttribDivisor(v,I),V[v]=I)}function A(){let v=s.newAttributes,I=s.enabledAttributes;for(let L=0,N=I.length;L<N;L++)I[L]!==v[L]&&(i.disableVertexAttribArray(L),I[L]=0)}function w(v,I,L,N,V,W,X){X===!0?i.vertexAttribIPointer(v,I,L,V,W):i.vertexAttribPointer(v,I,L,N,V,W)}function S(v,I,L,N){y();let V=N.attributes,W=L.getAttributes(),X=I.defaultAttributeValues;for(let Z in W){let z=W[Z];if(z.location>=0){let ee=V[Z];if(ee===void 0&&(Z==="instanceMatrix"&&v.instanceMatrix&&(ee=v.instanceMatrix),Z==="instanceColor"&&v.instanceColor&&(ee=v.instanceColor)),ee!==void 0){let ce=ee.normalized,se=ee.itemSize,me=e.get(ee);if(me===void 0)continue;let Ue=me.buffer,Ge=me.type,Ee=me.bytesPerElement,k=Ge===i.INT||Ge===i.UNSIGNED_INT||ee.gpuType===bo;if(ee.isInterleavedBufferAttribute){let $=ee.data,ue=$.stride,Ce=ee.offset;if($.isInstancedInterleavedBuffer){for(let Me=0;Me<z.locationSize;Me++)f(z.location+Me,$.meshPerAttribute);v.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let Me=0;Me<z.locationSize;Me++)m(z.location+Me);i.bindBuffer(i.ARRAY_BUFFER,Ue);for(let Me=0;Me<z.locationSize;Me++)w(z.location+Me,se/z.locationSize,Ge,ce,ue*Ee,(Ce+se/z.locationSize*Me)*Ee,k)}else{if(ee.isInstancedBufferAttribute){for(let $=0;$<z.locationSize;$++)f(z.location+$,ee.meshPerAttribute);v.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let $=0;$<z.locationSize;$++)m(z.location+$);i.bindBuffer(i.ARRAY_BUFFER,Ue);for(let $=0;$<z.locationSize;$++)w(z.location+$,se/z.locationSize,Ge,ce,se*Ee,se/z.locationSize*$*Ee,k)}}else if(X!==void 0){let ce=X[Z];if(ce!==void 0)switch(ce.length){case 2:i.vertexAttrib2fv(z.location,ce);break;case 3:i.vertexAttrib3fv(z.location,ce);break;case 4:i.vertexAttrib4fv(z.location,ce);break;default:i.vertexAttrib1fv(z.location,ce)}}}}A()}function T(){R();for(let v in n){let I=n[v];for(let L in I){let N=I[L];for(let V in N)u(N[V].object),delete N[V];delete I[L]}delete n[v]}}function M(v){if(n[v.id]===void 0)return;let I=n[v.id];for(let L in I){let N=I[L];for(let V in N)u(N[V].object),delete N[V];delete I[L]}delete n[v.id]}function E(v){for(let I in n){let L=n[I];if(L[v.id]===void 0)continue;let N=L[v.id];for(let V in N)u(N[V].object),delete N[V];delete L[v.id]}}function R(){x(),o=!0,s!==r&&(s=r,c(s.object))}function x(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:R,resetDefaultState:x,dispose:T,releaseStatesOfGeometry:M,releaseStatesOfProgram:E,initAttributes:y,enableAttribute:m,disableUnusedAttributes:A}}function Pd(i,e,t){let n;function r(c){n=c}function s(c,u){i.drawArrays(n,c,u),t.update(u,n,1)}function o(c,u,h){h!==0&&(i.drawArraysInstanced(n,c,u,h),t.update(u,n,h))}function a(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let p=0;for(let g=0;g<h;g++)p+=u[g];t.update(p,n,1)}function l(c,u,h,d){if(h===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)o(c[g],u[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,u,0,d,0,h);let g=0;for(let y=0;y<h;y++)g+=u[y]*d[y];t.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Dd(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(E){return!(E!==en&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let R=E===cr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==yn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==hn&&!R)}function l(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),A=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,M=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:A,maxVaryings:w,maxFragmentUniforms:S,vertexTextures:T,maxSamples:M}}function Ld(i){let e=this,t=null,n=0,r=!1,s=!1,o=new mn,a=new Fe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let p=h.length!==0||d||n!==0||r;return r=d,n=h.length,p},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,p){let g=h.clippingPlanes,y=h.clipIntersection,m=h.clipShadows,f=i.get(h);if(!r||g===null||g.length===0||s&&!m)s?u(null):c();else{let A=s?0:n,w=A*4,S=f.clippingState||null;l.value=S,S=u(g,d,w,p);for(let T=0;T!==w;++T)S[T]=t[T];f.clippingState=S,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=A}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,p,g){let y=h!==null?h.length:0,m=null;if(y!==0){if(m=l.value,g!==!0||m===null){let f=p+y*4,A=d.matrixWorldInverse;a.getNormalMatrix(A),(m===null||m.length<f)&&(m=new Float32Array(f));for(let w=0,S=p;w!==y;++w,S+=4)o.copy(h[w]).applyMatrix4(A,a),o.normal.toArray(m,S),m[S+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}function Ud(i){let e=new WeakMap;function t(o,a){return a===yo?o.mapping=Ei:a===Mo&&(o.mapping=Ai),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===yo||a===Mo)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Ks(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}function Fd(i){let e=[],t=[],n=[],r=i,s=i-mr+1+Mh.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let l=1/a;o>i-mr?l=Mh[o-i+mr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],p=6,g=6,y=3,m=2,f=1,A=new Float32Array(y*g*p),w=new Float32Array(m*g*p),S=new Float32Array(f*g*p);for(let M=0;M<p;M++){let E=M%3*2/3-1,R=M>2?0:-1,x=[E,R,0,E+2/3,R,0,E+2/3,R+1,0,E,R,0,E+2/3,R+1,0,E,R+1,0];A.set(x,y*g*M),w.set(d,m*g*M);let v=[M,M,M,M,M,M];S.set(v,f*g*M)}let T=new ut;T.setAttribute("position",new Ze(A,y)),T.setAttribute("uv",new Ze(w,m)),T.setAttribute("faceIndex",new Ze(S,f)),e.push(T),r>mr&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function wh(i,e,t){let n=new zt(i,e,t);return n.texture.mapping=ts,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ia(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function Od(i,e,t){let n=new Float32Array(Di),r=new O(0,1,0);return new je({name:"SphericalGaussianBlur",defines:{n:Di,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Ul(),fragmentShader:`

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
		`,blending:Fn,depthTest:!1,depthWrite:!1})}function Th(){return new je({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ul(),fragmentShader:`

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
		`,blending:Fn,depthTest:!1,depthWrite:!1})}function Eh(){return new je({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ul(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Fn,depthTest:!1,depthWrite:!1})}function Ul(){return`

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
	`}function Bd(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===yo||l===Mo,u=l===Ei||l===Ai;if(c||u){let h=e.get(a),d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new sa(i)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let p=a.image;return c&&p&&p.height>0||u&&p&&r(p)?(t===null&&(t=new sa(i)),h=c?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",s),h.texture):null}}}return a}function r(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function zd(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&ir("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function kd(i,e,t,n){let r={},s=new WeakMap;function o(h){let d=h.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete r[d.id];let p=s.get(d);p&&(e.remove(p),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(h,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,t.memory.geometries++),d}function l(h){let d=h.attributes;for(let p in d)e.update(d[p],i.ARRAY_BUFFER)}function c(h){let d=[],p=h.index,g=h.attributes.position,y=0;if(p!==null){let A=p.array;y=p.version;for(let w=0,S=A.length;w<S;w+=3){let T=A[w+0],M=A[w+1],E=A[w+2];d.push(T,M,M,E,E,T)}}else if(g!==void 0){let A=g.array;y=g.version;for(let w=0,S=A.length/3-1;w<S;w+=3){let T=w+0,M=w+1,E=w+2;d.push(T,M,M,E,E,T)}}else return;let m=new(pl(d)?Hr:Vr)(d,1);m.version=y;let f=s.get(h);f&&e.remove(f),s.set(h,m)}function u(h){let d=s.get(h);if(d){let p=h.index;p!==null&&d.version<p.version&&c(h)}else c(h);return s.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function Vd(i,e,t){let n;function r(d){n=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,p){i.drawElements(n,p,s,d*o),t.update(p,n,1)}function c(d,p,g){g!==0&&(i.drawElementsInstanced(n,p,s,d*o,g),t.update(p,n,g))}function u(d,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,s,d,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];t.update(m,n,1)}function h(d,p,g,y){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)c(d[f]/o,p[f],y[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,s,d,0,y,0,g);let f=0;for(let A=0;A<g;A++)f+=p[A]*y[A];t.update(f,n,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Hd(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function Gd(i,e,t){let n=new WeakMap,r=new lt;function s(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(a);if(d===void 0||d.count!==h){let x=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",x)};d!==void 0&&d.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],A=a.morphAttributes.color||[],w=0;p===!0&&(w=1),g===!0&&(w=2),y===!0&&(w=3);let S=a.attributes.position.count*w,T=1;S>e.maxTextureSize&&(T=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let M=new Float32Array(S*T*4*h),E=new Or(M,S,T,h);E.type=hn,E.needsUpdate=!0;let R=w*4;for(let v=0;v<h;v++){let I=m[v],L=f[v],N=A[v],V=S*T*4*v;for(let W=0;W<I.count;W++){let X=W*R;p===!0&&(r.fromBufferAttribute(I,W),M[V+X+0]=r.x,M[V+X+1]=r.y,M[V+X+2]=r.z,M[V+X+3]=0),g===!0&&(r.fromBufferAttribute(L,W),M[V+X+4]=r.x,M[V+X+5]=r.y,M[V+X+6]=r.z,M[V+X+7]=0),y===!0&&(r.fromBufferAttribute(N,W),M[V+X+8]=r.x,M[V+X+9]=r.y,M[V+X+10]=r.z,M[V+X+11]=N.itemSize===4?r.w:1)}}d={count:h,texture:E,size:new Be(S,T)},n.set(a,d),a.addEventListener("dispose",x)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let p=0;for(let y=0;y<c.length;y++)p+=c[y];let g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:s}}function Wd(i,e,t,n){let r=new WeakMap;function s(l){let c=n.render.frame,u=l.geometry,h=e.get(l,u);if(r.get(h)!==c&&(e.update(h),r.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==c&&(d.update(),r.set(d,c))}return h}function o(){r=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}function vr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=Ch[r];if(s===void 0&&(s=new Float32Array(r),Ch[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function yt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Mt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function aa(i,e){let t=Rh[e];t===void 0&&(t=new Int32Array(e),Rh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Xd(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function qd(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yt(t,e))return;i.uniform2fv(this.addr,e),Mt(t,e)}}function Yd(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(yt(t,e))return;i.uniform3fv(this.addr,e),Mt(t,e)}}function Zd(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yt(t,e))return;i.uniform4fv(this.addr,e),Mt(t,e)}}function Jd(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(yt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Mt(t,e)}else{if(yt(t,n))return;Dh.set(n),i.uniformMatrix2fv(this.addr,!1,Dh),Mt(t,n)}}function $d(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(yt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Mt(t,e)}else{if(yt(t,n))return;Ph.set(n),i.uniformMatrix3fv(this.addr,!1,Ph),Mt(t,n)}}function Kd(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(yt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Mt(t,e)}else{if(yt(t,n))return;Ih.set(n),i.uniformMatrix4fv(this.addr,!1,Ih),Mt(t,n)}}function Qd(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function jd(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yt(t,e))return;i.uniform2iv(this.addr,e),Mt(t,e)}}function ep(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(yt(t,e))return;i.uniform3iv(this.addr,e),Mt(t,e)}}function tp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yt(t,e))return;i.uniform4iv(this.addr,e),Mt(t,e)}}function np(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function ip(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yt(t,e))return;i.uniform2uiv(this.addr,e),Mt(t,e)}}function rp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(yt(t,e))return;i.uniform3uiv(this.addr,e),Mt(t,e)}}function sp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yt(t,e))return;i.uniform4uiv(this.addr,e),Mt(t,e)}}function op(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(Ah.compareFunction=ul,s=Ah):s=Xh,t.setTexture2D(e||s,r)}function ap(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Yh,r)}function lp(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||Zh,r)}function cp(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||qh,r)}function hp(i){switch(i){case 5126:return Xd;case 35664:return qd;case 35665:return Yd;case 35666:return Zd;case 35674:return Jd;case 35675:return $d;case 35676:return Kd;case 5124:case 35670:return Qd;case 35667:case 35671:return jd;case 35668:case 35672:return ep;case 35669:case 35673:return tp;case 5125:return np;case 36294:return ip;case 36295:return rp;case 36296:return sp;case 35678:case 36198:case 36298:case 36306:case 35682:return op;case 35679:case 36299:case 36307:return ap;case 35680:case 36300:case 36308:case 36293:return lp;case 36289:case 36303:case 36311:case 36292:return cp}}function up(i,e){i.uniform1fv(this.addr,e)}function fp(i,e){let t=vr(e,this.size,2);i.uniform2fv(this.addr,t)}function dp(i,e){let t=vr(e,this.size,3);i.uniform3fv(this.addr,t)}function pp(i,e){let t=vr(e,this.size,4);i.uniform4fv(this.addr,t)}function mp(i,e){let t=vr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function gp(i,e){let t=vr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function vp(i,e){let t=vr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function _p(i,e){i.uniform1iv(this.addr,e)}function xp(i,e){i.uniform2iv(this.addr,e)}function yp(i,e){i.uniform3iv(this.addr,e)}function Mp(i,e){i.uniform4iv(this.addr,e)}function Sp(i,e){i.uniform1uiv(this.addr,e)}function bp(i,e){i.uniform2uiv(this.addr,e)}function wp(i,e){i.uniform3uiv(this.addr,e)}function Tp(i,e){i.uniform4uiv(this.addr,e)}function Ep(i,e,t){let n=this.cache,r=e.length,s=aa(t,r);yt(n,s)||(i.uniform1iv(this.addr,s),Mt(n,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||Xh,s[o])}function Ap(i,e,t){let n=this.cache,r=e.length,s=aa(t,r);yt(n,s)||(i.uniform1iv(this.addr,s),Mt(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Yh,s[o])}function Cp(i,e,t){let n=this.cache,r=e.length,s=aa(t,r);yt(n,s)||(i.uniform1iv(this.addr,s),Mt(n,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||Zh,s[o])}function Rp(i,e,t){let n=this.cache,r=e.length,s=aa(t,r);yt(n,s)||(i.uniform1iv(this.addr,s),Mt(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||qh,s[o])}function Ip(i){switch(i){case 5126:return up;case 35664:return fp;case 35665:return dp;case 35666:return pp;case 35674:return mp;case 35675:return gp;case 35676:return vp;case 5124:case 35670:return _p;case 35667:case 35671:return xp;case 35668:case 35672:return yp;case 35669:case 35673:return Mp;case 5125:return Sp;case 36294:return bp;case 36295:return wp;case 36296:return Tp;case 35678:case 36198:case 36298:case 36306:case 35682:return Ep;case 35679:case 36299:case 36307:return Ap;case 35680:case 36300:case 36308:case 36293:return Cp;case 36289:case 36303:case 36311:case 36292:return Rp}}function Lh(i,e){i.seq.push(e),i.map[e.id]=e}function Pp(i,e,t){let n=i.name,r=n.length;for(Tl.lastIndex=0;;){let s=Tl.exec(n),o=Tl.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){Lh(t,c===void 0?new El(a,i,e):new Al(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new Cl(a),Lh(t,h)),t=h}}}function Uh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}function Up(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function Np(i){qe._getMatrix(Nh,qe.workingColorSpace,i);let e=`mat3( ${Nh.elements.map(t=>t.toFixed(4))} )`;switch(qe.getTransfer(i)){case Nr:return[e,"LinearTransferOETF"];case Ke:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Fh(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+Up(i.getShaderSource(e),a)}else return s}function Fp(i,e){let t=Np(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Op(i,e){let t;switch(e){case Kc:t="Linear";break;case Qc:t="Reinhard";break;case jc:t="Cineon";break;case eh:t="ACESFilmic";break;case nh:t="AgX";break;case ih:t="Neutral";break;case th:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function Bp(){qe.getLuminanceCoefficients(ra);let i=ra.x.toFixed(4),e=ra.y.toFixed(4),t=ra.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function zp(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(as).join(`
`)}function kp(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Vp(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function as(i){return i!==""}function Oh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Bh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function Rl(i){return i.replace(Hp,Wp)}function Wp(i,e){let t=ke[e];if(t===void 0){let n=Gp.get(e);if(n!==void 0)t=ke[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Rl(t)}function zh(i){return i.replace(Xp,qp)}function qp(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function kh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Yp(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ja?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ic?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===xn&&(e="SHADOWMAP_TYPE_VSM"),e}function Zp(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ei:case Ai:e="ENVMAP_TYPE_CUBE";break;case ts:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Jp(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Ai&&(e="ENVMAP_MODE_REFRACTION"),e}function $p(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case nl:e="ENVMAP_BLENDING_MULTIPLY";break;case Jc:e="ENVMAP_BLENDING_MIX";break;case $c:e="ENVMAP_BLENDING_ADD";break}return e}function Kp(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Qp(i,e,t,n){let r=i.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Yp(t),c=Zp(t),u=Jp(t),h=$p(t),d=Kp(t),p=zp(t),g=kp(s),y=r.createProgram(),m,f,A=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(as).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(as).join(`
`),f.length>0&&(f+=`
`)):(m=[kh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(as).join(`
`),f=[kh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==On?"#define TONE_MAPPING":"",t.toneMapping!==On?ke.tonemapping_pars_fragment:"",t.toneMapping!==On?Op("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ke.colorspace_pars_fragment,Fp("linearToOutputTexel",t.outputColorSpace),Bp(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(as).join(`
`)),o=Rl(o),o=Oh(o,t),o=Bh(o,t),a=Rl(a),a=Oh(a,t),a=Bh(a,t),o=zh(o),a=zh(a),t.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===fl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===fl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let w=A+m+o,S=A+f+a,T=Uh(r,r.VERTEX_SHADER,w),M=Uh(r,r.FRAGMENT_SHADER,S);r.attachShader(y,T),r.attachShader(y,M),t.index0AttributeName!==void 0?r.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(y,0,"position"),r.linkProgram(y);function E(I){if(i.debug.checkShaderErrors){let L=r.getProgramInfoLog(y)||"",N=r.getShaderInfoLog(T)||"",V=r.getShaderInfoLog(M)||"",W=L.trim(),X=N.trim(),Z=V.trim(),z=!0,ee=!0;if(r.getProgramParameter(y,r.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,y,T,M);else{let ce=Fh(r,T,"vertex"),se=Fh(r,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(y,r.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+W+`
`+ce+`
`+se)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(X===""||Z==="")&&(ee=!1);ee&&(I.diagnostics={runnable:z,programLog:W,vertexShader:{log:X,prefix:m},fragmentShader:{log:Z,prefix:f}})}r.deleteShader(T),r.deleteShader(M),R=new gr(r,y),x=Vp(r,y)}let R;this.getUniforms=function(){return R===void 0&&E(this),R};let x;this.getAttributes=function(){return x===void 0&&E(this),x};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=r.getProgramParameter(y,Dp)),v},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Lp++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=T,this.fragmentShader=M,this}function e5(i,e,t,n,r,s,o){let a=new zr,l=new Il,c=new Set,u=[],h=r.logarithmicDepthBuffer,d=r.vertexTextures,p=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(x){return c.add(x),x===0?"uv":`uv${x}`}function m(x,v,I,L,N){let V=L.fog,W=N.geometry,X=x.isMeshStandardMaterial?L.environment:null,Z=(x.isMeshStandardMaterial?t:e).get(x.envMap||X),z=Z&&Z.mapping===ts?Z.image.height:null,ee=g[x.type];x.precision!==null&&(p=r.getMaxPrecision(x.precision),p!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",p,"instead."));let ce=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,se=ce!==void 0?ce.length:0,me=0;W.morphAttributes.position!==void 0&&(me=1),W.morphAttributes.normal!==void 0&&(me=2),W.morphAttributes.color!==void 0&&(me=3);let Ue,Ge,Ee,k;if(ee){let $e=Sn[ee];Ue=$e.vertexShader,Ge=$e.fragmentShader}else Ue=x.vertexShader,Ge=x.fragmentShader,l.update(x),Ee=l.getVertexShaderID(x),k=l.getFragmentShaderID(x);let $=i.getRenderTarget(),ue=i.state.buffers.depth.getReversed(),Ce=N.isInstancedMesh===!0,Me=N.isBatchedMesh===!0,Ve=!!x.map,vt=!!x.matcap,P=!!Z,ot=!!x.aoMap,Ne=!!x.lightMap,Pe=!!x.bumpMap,_e=!!x.normalMap,at=!!x.displacementMap,xe=!!x.emissiveMap,ze=!!x.metalnessMap,St=!!x.roughnessMap,pt=x.anisotropy>0,C=x.clearcoat>0,_=x.dispersion>0,B=x.iridescence>0,Y=x.sheen>0,K=x.transmission>0,q=pt&&!!x.anisotropyMap,we=C&&!!x.clearcoatMap,ie=C&&!!x.clearcoatNormalMap,ye=C&&!!x.clearcoatRoughnessMap,Se=B&&!!x.iridescenceMap,te=B&&!!x.iridescenceThicknessMap,fe=Y&&!!x.sheenColorMap,Ie=Y&&!!x.sheenRoughnessMap,be=!!x.specularMap,le=!!x.specularColorMap,Oe=!!x.specularIntensityMap,D=K&&!!x.transmissionMap,ne=K&&!!x.thicknessMap,re=!!x.gradientMap,pe=!!x.alphaMap,Q=x.alphaTest>0,J=!!x.alphaHash,ve=!!x.extensions,Le=On;x.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Le=i.toneMapping);let nt={shaderID:ee,shaderType:x.type,shaderName:x.name,vertexShader:Ue,fragmentShader:Ge,defines:x.defines,customVertexShaderID:Ee,customFragmentShaderID:k,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:p,batching:Me,batchingColor:Me&&N._colorsTexture!==null,instancing:Ce,instancingColor:Ce&&N.instanceColor!==null,instancingMorph:Ce&&N.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:$===null?i.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:Si,alphaToCoverage:!!x.alphaToCoverage,map:Ve,matcap:vt,envMap:P,envMapMode:P&&Z.mapping,envMapCubeUVHeight:z,aoMap:ot,lightMap:Ne,bumpMap:Pe,normalMap:_e,displacementMap:d&&at,emissiveMap:xe,normalMapObjectSpace:_e&&x.normalMapType===lh,normalMapTangentSpace:_e&&x.normalMapType===ah,metalnessMap:ze,roughnessMap:St,anisotropy:pt,anisotropyMap:q,clearcoat:C,clearcoatMap:we,clearcoatNormalMap:ie,clearcoatRoughnessMap:ye,dispersion:_,iridescence:B,iridescenceMap:Se,iridescenceThicknessMap:te,sheen:Y,sheenColorMap:fe,sheenRoughnessMap:Ie,specularMap:be,specularColorMap:le,specularIntensityMap:Oe,transmission:K,transmissionMap:D,thicknessMap:ne,gradientMap:re,opaque:x.transparent===!1&&x.blending===xi&&x.alphaToCoverage===!1,alphaMap:pe,alphaTest:Q,alphaHash:J,combine:x.combine,mapUv:Ve&&y(x.map.channel),aoMapUv:ot&&y(x.aoMap.channel),lightMapUv:Ne&&y(x.lightMap.channel),bumpMapUv:Pe&&y(x.bumpMap.channel),normalMapUv:_e&&y(x.normalMap.channel),displacementMapUv:at&&y(x.displacementMap.channel),emissiveMapUv:xe&&y(x.emissiveMap.channel),metalnessMapUv:ze&&y(x.metalnessMap.channel),roughnessMapUv:St&&y(x.roughnessMap.channel),anisotropyMapUv:q&&y(x.anisotropyMap.channel),clearcoatMapUv:we&&y(x.clearcoatMap.channel),clearcoatNormalMapUv:ie&&y(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ye&&y(x.clearcoatRoughnessMap.channel),iridescenceMapUv:Se&&y(x.iridescenceMap.channel),iridescenceThicknessMapUv:te&&y(x.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&y(x.sheenColorMap.channel),sheenRoughnessMapUv:Ie&&y(x.sheenRoughnessMap.channel),specularMapUv:be&&y(x.specularMap.channel),specularColorMapUv:le&&y(x.specularColorMap.channel),specularIntensityMapUv:Oe&&y(x.specularIntensityMap.channel),transmissionMapUv:D&&y(x.transmissionMap.channel),thicknessMapUv:ne&&y(x.thicknessMap.channel),alphaMapUv:pe&&y(x.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(_e||pt),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!W.attributes.uv&&(Ve||pe),fog:!!V,useFog:x.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:x.flatShading===!0&&x.wireframe===!1,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ue,skinning:N.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:se,morphTextureStride:me,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:Le,decodeVideoTexture:Ve&&x.map.isVideoTexture===!0&&qe.getTransfer(x.map.colorSpace)===Ke,decodeVideoTextureEmissive:xe&&x.emissiveMap.isVideoTexture===!0&&qe.getTransfer(x.emissiveMap.colorSpace)===Ke,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===xt,flipSided:x.side===Tt,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ve&&x.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ve&&x.extensions.multiDraw===!0||Me)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return nt.vertexUv1s=c.has(1),nt.vertexUv2s=c.has(2),nt.vertexUv3s=c.has(3),c.clear(),nt}function f(x){let v=[];if(x.shaderID?v.push(x.shaderID):(v.push(x.customVertexShaderID),v.push(x.customFragmentShaderID)),x.defines!==void 0)for(let I in x.defines)v.push(I),v.push(x.defines[I]);return x.isRawShaderMaterial===!1&&(A(v,x),w(v,x),v.push(i.outputColorSpace)),v.push(x.customProgramCacheKey),v.join()}function A(x,v){x.push(v.precision),x.push(v.outputColorSpace),x.push(v.envMapMode),x.push(v.envMapCubeUVHeight),x.push(v.mapUv),x.push(v.alphaMapUv),x.push(v.lightMapUv),x.push(v.aoMapUv),x.push(v.bumpMapUv),x.push(v.normalMapUv),x.push(v.displacementMapUv),x.push(v.emissiveMapUv),x.push(v.metalnessMapUv),x.push(v.roughnessMapUv),x.push(v.anisotropyMapUv),x.push(v.clearcoatMapUv),x.push(v.clearcoatNormalMapUv),x.push(v.clearcoatRoughnessMapUv),x.push(v.iridescenceMapUv),x.push(v.iridescenceThicknessMapUv),x.push(v.sheenColorMapUv),x.push(v.sheenRoughnessMapUv),x.push(v.specularMapUv),x.push(v.specularColorMapUv),x.push(v.specularIntensityMapUv),x.push(v.transmissionMapUv),x.push(v.thicknessMapUv),x.push(v.combine),x.push(v.fogExp2),x.push(v.sizeAttenuation),x.push(v.morphTargetsCount),x.push(v.morphAttributeCount),x.push(v.numDirLights),x.push(v.numPointLights),x.push(v.numSpotLights),x.push(v.numSpotLightMaps),x.push(v.numHemiLights),x.push(v.numRectAreaLights),x.push(v.numDirLightShadows),x.push(v.numPointLightShadows),x.push(v.numSpotLightShadows),x.push(v.numSpotLightShadowsWithMaps),x.push(v.numLightProbes),x.push(v.shadowMapType),x.push(v.toneMapping),x.push(v.numClippingPlanes),x.push(v.numClipIntersection),x.push(v.depthPacking)}function w(x,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),v.gradientMap&&a.enable(22),x.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),x.push(a.mask)}function S(x){let v=g[x.type],I;if(v){let L=Sn[v];I=xh.clone(L.uniforms)}else I=x.uniforms;return I}function T(x,v){let I;for(let L=0,N=u.length;L<N;L++){let V=u[L];if(V.cacheKey===v){I=V,++I.usedTimes;break}}return I===void 0&&(I=new Qp(i,v,x,s),u.push(I)),I}function M(x){if(--x.usedTimes===0){let v=u.indexOf(x);u[v]=u[u.length-1],u.pop(),x.destroy()}}function E(x){l.remove(x)}function R(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:S,acquireProgram:T,releaseProgram:M,releaseShaderCache:E,programs:u,dispose:R}}function t5(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,l){i.get(o)[a]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function n5(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Vh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Hh(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(h,d,p,g,y,m){let f=i[e];return f===void 0?(f={id:h.id,object:h,geometry:d,material:p,groupOrder:g,renderOrder:h.renderOrder,z:y,group:m},i[e]=f):(f.id=h.id,f.object=h,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=h.renderOrder,f.z=y,f.group=m),e++,f}function a(h,d,p,g,y,m){let f=o(h,d,p,g,y,m);p.transmission>0?n.push(f):p.transparent===!0?r.push(f):t.push(f)}function l(h,d,p,g,y,m){let f=o(h,d,p,g,y,m);p.transmission>0?n.unshift(f):p.transparent===!0?r.unshift(f):t.unshift(f)}function c(h,d){t.length>1&&t.sort(h||n5),n.length>1&&n.sort(d||Vh),r.length>1&&r.sort(d||Vh)}function u(){for(let h=e,d=i.length;h<d;h++){let p=i[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:a,unshift:l,finish:u,sort:c}}function i5(){let i=new WeakMap;function e(n,r){let s=i.get(n),o;return s===void 0?(o=new Hh,i.set(n,[o])):r>=s.length?(o=new Hh,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function r5(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new O,color:new Xe};break;case"SpotLight":t={position:new O,direction:new O,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":t={color:new Xe,position:new O,halfWidth:new O,halfHeight:new O};break}return i[e.id]=t,t}}}function s5(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}function a5(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function l5(i){let e=new r5,t=s5(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new O);let r=new O,s=new Qe,o=new Qe;function a(c){let u=0,h=0,d=0;for(let x=0;x<9;x++)n.probe[x].set(0,0,0);let p=0,g=0,y=0,m=0,f=0,A=0,w=0,S=0,T=0,M=0,E=0;c.sort(a5);for(let x=0,v=c.length;x<v;x++){let I=c[x],L=I.color,N=I.intensity,V=I.distance,W=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)u+=L.r*N,h+=L.g*N,d+=L.b*N;else if(I.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(I.sh.coefficients[X],N);E++}else if(I.isDirectionalLight){let X=e.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Z=I.shadow,z=t.get(I);z.shadowIntensity=Z.intensity,z.shadowBias=Z.bias,z.shadowNormalBias=Z.normalBias,z.shadowRadius=Z.radius,z.shadowMapSize=Z.mapSize,n.directionalShadow[p]=z,n.directionalShadowMap[p]=W,n.directionalShadowMatrix[p]=I.shadow.matrix,A++}n.directional[p]=X,p++}else if(I.isSpotLight){let X=e.get(I);X.position.setFromMatrixPosition(I.matrixWorld),X.color.copy(L).multiplyScalar(N),X.distance=V,X.coneCos=Math.cos(I.angle),X.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),X.decay=I.decay,n.spot[y]=X;let Z=I.shadow;if(I.map&&(n.spotLightMap[T]=I.map,T++,Z.updateMatrices(I),I.castShadow&&M++),n.spotLightMatrix[y]=Z.matrix,I.castShadow){let z=t.get(I);z.shadowIntensity=Z.intensity,z.shadowBias=Z.bias,z.shadowNormalBias=Z.normalBias,z.shadowRadius=Z.radius,z.shadowMapSize=Z.mapSize,n.spotShadow[y]=z,n.spotShadowMap[y]=W,S++}y++}else if(I.isRectAreaLight){let X=e.get(I);X.color.copy(L).multiplyScalar(N),X.halfWidth.set(I.width*.5,0,0),X.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=X,m++}else if(I.isPointLight){let X=e.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),X.distance=I.distance,X.decay=I.decay,I.castShadow){let Z=I.shadow,z=t.get(I);z.shadowIntensity=Z.intensity,z.shadowBias=Z.bias,z.shadowNormalBias=Z.normalBias,z.shadowRadius=Z.radius,z.shadowMapSize=Z.mapSize,z.shadowCameraNear=Z.camera.near,z.shadowCameraFar=Z.camera.far,n.pointShadow[g]=z,n.pointShadowMap[g]=W,n.pointShadowMatrix[g]=I.shadow.matrix,w++}n.point[g]=X,g++}else if(I.isHemisphereLight){let X=e.get(I);X.skyColor.copy(I.color).multiplyScalar(N),X.groundColor.copy(I.groundColor).multiplyScalar(N),n.hemi[f]=X,f++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=oe.LTC_FLOAT_1,n.rectAreaLTC2=oe.LTC_FLOAT_2):(n.rectAreaLTC1=oe.LTC_HALF_1,n.rectAreaLTC2=oe.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let R=n.hash;(R.directionalLength!==p||R.pointLength!==g||R.spotLength!==y||R.rectAreaLength!==m||R.hemiLength!==f||R.numDirectionalShadows!==A||R.numPointShadows!==w||R.numSpotShadows!==S||R.numSpotMaps!==T||R.numLightProbes!==E)&&(n.directional.length=p,n.spot.length=y,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=S,n.spotShadowMap.length=S,n.directionalShadowMatrix.length=A,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=S+T-M,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=M,n.numLightProbes=E,R.directionalLength=p,R.pointLength=g,R.spotLength=y,R.rectAreaLength=m,R.hemiLength=f,R.numDirectionalShadows=A,R.numPointShadows=w,R.numSpotShadows=S,R.numSpotMaps=T,R.numLightProbes=E,n.version=o5++)}function l(c,u){let h=0,d=0,p=0,g=0,y=0,m=u.matrixWorldInverse;for(let f=0,A=c.length;f<A;f++){let w=c[f];if(w.isDirectionalLight){let S=n.directional[h];S.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(m),h++}else if(w.isSpotLight){let S=n.spot[p];S.position.setFromMatrixPosition(w.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(m),p++}else if(w.isRectAreaLight){let S=n.rectArea[g];S.position.setFromMatrixPosition(w.matrixWorld),S.position.applyMatrix4(m),o.identity(),s.copy(w.matrixWorld),s.premultiply(m),o.extractRotation(s),S.halfWidth.set(w.width*.5,0,0),S.halfHeight.set(0,w.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),g++}else if(w.isPointLight){let S=n.point[d];S.position.setFromMatrixPosition(w.matrixWorld),S.position.applyMatrix4(m),d++}else if(w.isHemisphereLight){let S=n.hemi[y];S.direction.setFromMatrixPosition(w.matrixWorld),S.direction.transformDirection(m),y++}}}return{setup:a,setupView:l,state:n}}function Gh(i){let e=new l5(i),t=[],n=[];function r(u){c.camera=u,t.length=0,n.length=0}function s(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function c5(i){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new Gh(i),e.set(r,[a])):s>=o.length?(a=new Gh(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}function f5(i,e,t){let n=new qr,r=new Be,s=new Be,o=new lt,a=new eo({depthPacking:oh}),l=new to,c={},u=t.maxTextureSize,h={[Dn]:Tt,[Tt]:Dn,[xt]:xt},d=new je({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Be},radius:{value:4}},vertexShader:h5,fragmentShader:u5}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new ut;g.setAttribute("position",new Ze(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new ft(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ja;let f=this.type;this.render=function(M,E,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;let x=i.getRenderTarget(),v=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),L=i.state;L.setBlending(Fn),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let N=f!==xn&&this.type===xn,V=f===xn&&this.type!==xn;for(let W=0,X=M.length;W<X;W++){let Z=M[W],z=Z.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;r.copy(z.mapSize);let ee=z.getFrameExtents();if(r.multiply(ee),s.copy(z.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/ee.x),r.x=s.x*ee.x,z.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/ee.y),r.y=s.y*ee.y,z.mapSize.y=s.y)),z.map===null||N===!0||V===!0){let se=this.type!==xn?{minFilter:Bt,magFilter:Bt}:{};z.map!==null&&z.map.dispose(),z.map=new zt(r.x,r.y,se),z.map.texture.name=Z.name+".shadowMap",z.camera.updateProjectionMatrix()}i.setRenderTarget(z.map),i.clear();let ce=z.getViewportCount();for(let se=0;se<ce;se++){let me=z.getViewport(se);o.set(s.x*me.x,s.y*me.y,s.x*me.z,s.y*me.w),L.viewport(o),z.updateMatrices(Z,se),n=z.getFrustum(),S(E,R,z.camera,Z,this.type)}z.isPointLightShadow!==!0&&this.type===xn&&A(z,R),z.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(x,v,I)};function A(M,E){let R=e.update(y);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new zt(r.x,r.y)),d.uniforms.shadow_pass.value=M.map.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(E,null,R,d,y,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value=M.mapSize,p.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(E,null,R,p,y,null)}function w(M,E,R,x){let v=null,I=R.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(I!==void 0)v=I;else if(v=R.isPointLight===!0?l:a,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let L=v.uuid,N=E.uuid,V=c[L];V===void 0&&(V={},c[L]=V);let W=V[N];W===void 0&&(W=v.clone(),V[N]=W,E.addEventListener("dispose",T)),v=W}if(v.visible=E.visible,v.wireframe=E.wireframe,x===xn?v.side=E.shadowSide!==null?E.shadowSide:E.side:v.side=E.shadowSide!==null?E.shadowSide:h[E.side],v.alphaMap=E.alphaMap,v.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,v.map=E.map,v.clipShadows=E.clipShadows,v.clippingPlanes=E.clippingPlanes,v.clipIntersection=E.clipIntersection,v.displacementMap=E.displacementMap,v.displacementScale=E.displacementScale,v.displacementBias=E.displacementBias,v.wireframeLinewidth=E.wireframeLinewidth,v.linewidth=E.linewidth,R.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let L=i.properties.get(v);L.light=R}return v}function S(M,E,R,x,v){if(M.visible===!1)return;if(M.layers.test(E.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&v===xn)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,M.matrixWorld);let N=e.update(M),V=M.material;if(Array.isArray(V)){let W=N.groups;for(let X=0,Z=W.length;X<Z;X++){let z=W[X],ee=V[z.materialIndex];if(ee&&ee.visible){let ce=w(M,ee,x,v);M.onBeforeShadow(i,M,E,R,N,ce,z),i.renderBufferDirect(R,null,N,ce,M,z),M.onAfterShadow(i,M,E,R,N,ce,z)}}}else if(V.visible){let W=w(M,V,x,v);M.onBeforeShadow(i,M,E,R,N,W,null),i.renderBufferDirect(R,null,N,W,M,null),M.onAfterShadow(i,M,E,R,N,W,null)}}let L=M.children;for(let N=0,V=L.length;N<V;N++)S(L[N],E,R,x,v)}function T(M){M.target.removeEventListener("dispose",T);for(let R in c){let x=c[R],v=M.target.uuid;v in x&&(x[v].dispose(),delete x[v])}}}function p5(i,e){function t(){let D=!1,ne=new lt,re=null,pe=new lt(0,0,0,0);return{setMask:function(Q){re!==Q&&!D&&(i.colorMask(Q,Q,Q,Q),re=Q)},setLocked:function(Q){D=Q},setClear:function(Q,J,ve,Le,nt){nt===!0&&(Q*=Le,J*=Le,ve*=Le),ne.set(Q,J,ve,Le),pe.equals(ne)===!1&&(i.clearColor(Q,J,ve,Le),pe.copy(ne))},reset:function(){D=!1,re=null,pe.set(-1,0,0,0)}}}function n(){let D=!1,ne=!1,re=null,pe=null,Q=null;return{setReversed:function(J){if(ne!==J){let ve=e.get("EXT_clip_control");J?ve.clipControlEXT(ve.LOWER_LEFT_EXT,ve.ZERO_TO_ONE_EXT):ve.clipControlEXT(ve.LOWER_LEFT_EXT,ve.NEGATIVE_ONE_TO_ONE_EXT),ne=J;let Le=Q;Q=null,this.setClear(Le)}},getReversed:function(){return ne},setTest:function(J){J?$(i.DEPTH_TEST):ue(i.DEPTH_TEST)},setMask:function(J){re!==J&&!D&&(i.depthMask(J),re=J)},setFunc:function(J){if(ne&&(J=d5[J]),pe!==J){switch(J){case fo:i.depthFunc(i.NEVER);break;case po:i.depthFunc(i.ALWAYS);break;case mo:i.depthFunc(i.LESS);break;case yi:i.depthFunc(i.LEQUAL);break;case go:i.depthFunc(i.EQUAL);break;case vo:i.depthFunc(i.GEQUAL);break;case _o:i.depthFunc(i.GREATER);break;case xo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}pe=J}},setLocked:function(J){D=J},setClear:function(J){Q!==J&&(ne&&(J=1-J),i.clearDepth(J),Q=J)},reset:function(){D=!1,re=null,pe=null,Q=null,ne=!1}}}function r(){let D=!1,ne=null,re=null,pe=null,Q=null,J=null,ve=null,Le=null,nt=null;return{setTest:function($e){D||($e?$(i.STENCIL_TEST):ue(i.STENCIL_TEST))},setMask:function($e){ne!==$e&&!D&&(i.stencilMask($e),ne=$e)},setFunc:function($e,Tn,pn){(re!==$e||pe!==Tn||Q!==pn)&&(i.stencilFunc($e,Tn,pn),re=$e,pe=Tn,Q=pn)},setOp:function($e,Tn,pn){(J!==$e||ve!==Tn||Le!==pn)&&(i.stencilOp($e,Tn,pn),J=$e,ve=Tn,Le=pn)},setLocked:function($e){D=$e},setClear:function($e){nt!==$e&&(i.clearStencil($e),nt=$e)},reset:function(){D=!1,ne=null,re=null,pe=null,Q=null,J=null,ve=null,Le=null,nt=null}}}let s=new t,o=new n,a=new r,l=new WeakMap,c=new WeakMap,u={},h={},d=new WeakMap,p=[],g=null,y=!1,m=null,f=null,A=null,w=null,S=null,T=null,M=null,E=new Xe(0,0,0),R=0,x=!1,v=null,I=null,L=null,N=null,V=null,W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,Z=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(z)[1]),X=Z>=1):z.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),X=Z>=2);let ee=null,ce={},se=i.getParameter(i.SCISSOR_BOX),me=i.getParameter(i.VIEWPORT),Ue=new lt().fromArray(se),Ge=new lt().fromArray(me);function Ee(D,ne,re,pe){let Q=new Uint8Array(4),J=i.createTexture();i.bindTexture(D,J),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ve=0;ve<re;ve++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(ne,0,i.RGBA,1,1,pe,0,i.RGBA,i.UNSIGNED_BYTE,Q):i.texImage2D(ne+ve,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Q);return J}let k={};k[i.TEXTURE_2D]=Ee(i.TEXTURE_2D,i.TEXTURE_2D,1),k[i.TEXTURE_CUBE_MAP]=Ee(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),k[i.TEXTURE_2D_ARRAY]=Ee(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),k[i.TEXTURE_3D]=Ee(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),$(i.DEPTH_TEST),o.setFunc(yi),Pe(!1),_e(Qa),$(i.CULL_FACE),ot(Fn);function $(D){u[D]!==!0&&(i.enable(D),u[D]=!0)}function ue(D){u[D]!==!1&&(i.disable(D),u[D]=!1)}function Ce(D,ne){return h[D]!==ne?(i.bindFramebuffer(D,ne),h[D]=ne,D===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=ne),D===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=ne),!0):!1}function Me(D,ne){let re=p,pe=!1;if(D){re=d.get(ne),re===void 0&&(re=[],d.set(ne,re));let Q=D.textures;if(re.length!==Q.length||re[0]!==i.COLOR_ATTACHMENT0){for(let J=0,ve=Q.length;J<ve;J++)re[J]=i.COLOR_ATTACHMENT0+J;re.length=Q.length,pe=!0}}else re[0]!==i.BACK&&(re[0]=i.BACK,pe=!0);pe&&i.drawBuffers(re)}function Ve(D){return g!==D?(i.useProgram(D),g=D,!0):!1}let vt={[Kn]:i.FUNC_ADD,[Dc]:i.FUNC_SUBTRACT,[Lc]:i.FUNC_REVERSE_SUBTRACT};vt[Uc]=i.MIN,vt[Nc]=i.MAX;let P={[Fc]:i.ZERO,[Oc]:i.ONE,[Bc]:i.SRC_COLOR,[Gs]:i.SRC_ALPHA,[Wc]:i.SRC_ALPHA_SATURATE,[Hc]:i.DST_COLOR,[kc]:i.DST_ALPHA,[zc]:i.ONE_MINUS_SRC_COLOR,[Ws]:i.ONE_MINUS_SRC_ALPHA,[Gc]:i.ONE_MINUS_DST_COLOR,[Vc]:i.ONE_MINUS_DST_ALPHA,[Xc]:i.CONSTANT_COLOR,[qc]:i.ONE_MINUS_CONSTANT_COLOR,[Yc]:i.CONSTANT_ALPHA,[Zc]:i.ONE_MINUS_CONSTANT_ALPHA};function ot(D,ne,re,pe,Q,J,ve,Le,nt,$e){if(D===Fn){y===!0&&(ue(i.BLEND),y=!1);return}if(y===!1&&($(i.BLEND),y=!0),D!==Pc){if(D!==m||$e!==x){if((f!==Kn||S!==Kn)&&(i.blendEquation(i.FUNC_ADD),f=Kn,S=Kn),$e)switch(D){case xi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case es:i.blendFunc(i.ONE,i.ONE);break;case el:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case tl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case xi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case es:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case el:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case tl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}A=null,w=null,T=null,M=null,E.set(0,0,0),R=0,m=D,x=$e}return}Q=Q||ne,J=J||re,ve=ve||pe,(ne!==f||Q!==S)&&(i.blendEquationSeparate(vt[ne],vt[Q]),f=ne,S=Q),(re!==A||pe!==w||J!==T||ve!==M)&&(i.blendFuncSeparate(P[re],P[pe],P[J],P[ve]),A=re,w=pe,T=J,M=ve),(Le.equals(E)===!1||nt!==R)&&(i.blendColor(Le.r,Le.g,Le.b,nt),E.copy(Le),R=nt),m=D,x=!1}function Ne(D,ne){D.side===xt?ue(i.CULL_FACE):$(i.CULL_FACE);let re=D.side===Tt;ne&&(re=!re),Pe(re),D.blending===xi&&D.transparent===!1?ot(Fn):ot(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),s.setMask(D.colorWrite);let pe=D.stencilWrite;a.setTest(pe),pe&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),xe(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?$(i.SAMPLE_ALPHA_TO_COVERAGE):ue(i.SAMPLE_ALPHA_TO_COVERAGE)}function Pe(D){v!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),v=D)}function _e(D){D!==Cc?($(i.CULL_FACE),D!==I&&(D===Qa?i.cullFace(i.BACK):D===Rc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ue(i.CULL_FACE),I=D}function at(D){D!==L&&(X&&i.lineWidth(D),L=D)}function xe(D,ne,re){D?($(i.POLYGON_OFFSET_FILL),(N!==ne||V!==re)&&(i.polygonOffset(ne,re),N=ne,V=re)):ue(i.POLYGON_OFFSET_FILL)}function ze(D){D?$(i.SCISSOR_TEST):ue(i.SCISSOR_TEST)}function St(D){D===void 0&&(D=i.TEXTURE0+W-1),ee!==D&&(i.activeTexture(D),ee=D)}function pt(D,ne,re){re===void 0&&(ee===null?re=i.TEXTURE0+W-1:re=ee);let pe=ce[re];pe===void 0&&(pe={type:void 0,texture:void 0},ce[re]=pe),(pe.type!==D||pe.texture!==ne)&&(ee!==re&&(i.activeTexture(re),ee=re),i.bindTexture(D,ne||k[D]),pe.type=D,pe.texture=ne)}function C(){let D=ce[ee];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function _(){try{i.compressedTexImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function B(){try{i.compressedTexImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Y(){try{i.texSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function K(){try{i.texSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function q(){try{i.compressedTexSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function we(){try{i.compressedTexSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ie(){try{i.texStorage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ye(){try{i.texStorage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Se(){try{i.texImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function te(){try{i.texImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function fe(D){Ue.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),Ue.copy(D))}function Ie(D){Ge.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),Ge.copy(D))}function be(D,ne){let re=c.get(ne);re===void 0&&(re=new WeakMap,c.set(ne,re));let pe=re.get(D);pe===void 0&&(pe=i.getUniformBlockIndex(ne,D.name),re.set(D,pe))}function le(D,ne){let pe=c.get(ne).get(D);l.get(ne)!==pe&&(i.uniformBlockBinding(ne,pe,D.__bindingPointIndex),l.set(ne,pe))}function Oe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},ee=null,ce={},h={},d=new WeakMap,p=[],g=null,y=!1,m=null,f=null,A=null,w=null,S=null,T=null,M=null,E=new Xe(0,0,0),R=0,x=!1,v=null,I=null,L=null,N=null,V=null,Ue.set(0,0,i.canvas.width,i.canvas.height),Ge.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:$,disable:ue,bindFramebuffer:Ce,drawBuffers:Me,useProgram:Ve,setBlending:ot,setMaterial:Ne,setFlipSided:Pe,setCullFace:_e,setLineWidth:at,setPolygonOffset:xe,setScissorTest:ze,activeTexture:St,bindTexture:pt,unbindTexture:C,compressedTexImage2D:_,compressedTexImage3D:B,texImage2D:Se,texImage3D:te,updateUBOMapping:be,uniformBlockBinding:le,texStorage2D:ie,texStorage3D:ye,texSubImage2D:Y,texSubImage3D:K,compressedTexSubImage2D:q,compressedTexSubImage3D:we,scissor:fe,viewport:Ie,reset:Oe}}function m5(i,e,t,n,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Be,u=new WeakMap,h,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,_){return p?new OffscreenCanvas(C,_):nr("canvas")}function y(C,_,B){let Y=1,K=pt(C);if((K.width>B||K.height>B)&&(Y=B/Math.max(K.width,K.height)),Y<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let q=Math.floor(Y*K.width),we=Math.floor(Y*K.height);h===void 0&&(h=g(q,we));let ie=_?g(q,we):h;return ie.width=q,ie.height=we,ie.getContext("2d").drawImage(C,0,0,q,we),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+q+"x"+we+")."),ie}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),C;return C}function m(C){return C.generateMipmaps}function f(C){i.generateMipmap(C)}function A(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(C,_,B,Y,K=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let q=_;if(_===i.RED&&(B===i.FLOAT&&(q=i.R32F),B===i.HALF_FLOAT&&(q=i.R16F),B===i.UNSIGNED_BYTE&&(q=i.R8)),_===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(q=i.R8UI),B===i.UNSIGNED_SHORT&&(q=i.R16UI),B===i.UNSIGNED_INT&&(q=i.R32UI),B===i.BYTE&&(q=i.R8I),B===i.SHORT&&(q=i.R16I),B===i.INT&&(q=i.R32I)),_===i.RG&&(B===i.FLOAT&&(q=i.RG32F),B===i.HALF_FLOAT&&(q=i.RG16F),B===i.UNSIGNED_BYTE&&(q=i.RG8)),_===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(q=i.RG8UI),B===i.UNSIGNED_SHORT&&(q=i.RG16UI),B===i.UNSIGNED_INT&&(q=i.RG32UI),B===i.BYTE&&(q=i.RG8I),B===i.SHORT&&(q=i.RG16I),B===i.INT&&(q=i.RG32I)),_===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(q=i.RGB8UI),B===i.UNSIGNED_SHORT&&(q=i.RGB16UI),B===i.UNSIGNED_INT&&(q=i.RGB32UI),B===i.BYTE&&(q=i.RGB8I),B===i.SHORT&&(q=i.RGB16I),B===i.INT&&(q=i.RGB32I)),_===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),B===i.UNSIGNED_INT&&(q=i.RGBA32UI),B===i.BYTE&&(q=i.RGBA8I),B===i.SHORT&&(q=i.RGBA16I),B===i.INT&&(q=i.RGBA32I)),_===i.RGB&&(B===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),B===i.UNSIGNED_INT_10F_11F_11F_REV&&(q=i.R11F_G11F_B10F)),_===i.RGBA){let we=K?Nr:qe.getTransfer(Y);B===i.FLOAT&&(q=i.RGBA32F),B===i.HALF_FLOAT&&(q=i.RGBA16F),B===i.UNSIGNED_BYTE&&(q=we===Ke?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function S(C,_){let B;return C?_===null||_===ri||_===hr?B=i.DEPTH24_STENCIL8:_===hn?B=i.DEPTH32F_STENCIL8:_===ii&&(B=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===ri||_===hr?B=i.DEPTH_COMPONENT24:_===hn?B=i.DEPTH_COMPONENT32F:_===ii&&(B=i.DEPTH_COMPONENT16),B}function T(C,_){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==Bt&&C.minFilter!==Zt?Math.log2(Math.max(_.width,_.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?_.mipmaps.length:1}function M(C){let _=C.target;_.removeEventListener("dispose",M),R(_),_.isVideoTexture&&u.delete(_)}function E(C){let _=C.target;_.removeEventListener("dispose",E),v(_)}function R(C){let _=n.get(C);if(_.__webglInit===void 0)return;let B=C.source,Y=d.get(B);if(Y){let K=Y[_.__cacheKey];K.usedTimes--,K.usedTimes===0&&x(C),Object.keys(Y).length===0&&d.delete(B)}n.remove(C)}function x(C){let _=n.get(C);i.deleteTexture(_.__webglTexture);let B=C.source,Y=d.get(B);delete Y[_.__cacheKey],o.memory.textures--}function v(C){let _=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(_.__webglFramebuffer[Y]))for(let K=0;K<_.__webglFramebuffer[Y].length;K++)i.deleteFramebuffer(_.__webglFramebuffer[Y][K]);else i.deleteFramebuffer(_.__webglFramebuffer[Y]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[Y])}else{if(Array.isArray(_.__webglFramebuffer))for(let Y=0;Y<_.__webglFramebuffer.length;Y++)i.deleteFramebuffer(_.__webglFramebuffer[Y]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let Y=0;Y<_.__webglColorRenderbuffer.length;Y++)_.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[Y]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let B=C.textures;for(let Y=0,K=B.length;Y<K;Y++){let q=n.get(B[Y]);q.__webglTexture&&(i.deleteTexture(q.__webglTexture),o.memory.textures--),n.remove(B[Y])}n.remove(C)}let I=0;function L(){I=0}function N(){let C=I;return C>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+r.maxTextures),I+=1,C}function V(C){let _=[];return _.push(C.wrapS),_.push(C.wrapT),_.push(C.wrapR||0),_.push(C.magFilter),_.push(C.minFilter),_.push(C.anisotropy),_.push(C.internalFormat),_.push(C.format),_.push(C.type),_.push(C.generateMipmaps),_.push(C.premultiplyAlpha),_.push(C.flipY),_.push(C.unpackAlignment),_.push(C.colorSpace),_.join()}function W(C,_){let B=n.get(C);if(C.isVideoTexture&&ze(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&B.__version!==C.version){let Y=C.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{k(B,C,_);return}}else C.isExternalTexture&&(B.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+_)}function X(C,_){let B=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&B.__version!==C.version){k(B,C,_);return}t.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+_)}function Z(C,_){let B=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&B.__version!==C.version){k(B,C,_);return}t.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+_)}function z(C,_){let B=n.get(C);if(C.version>0&&B.__version!==C.version){$(B,C,_);return}t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+_)}let ee={[Mi]:i.REPEAT,[$n]:i.CLAMP_TO_EDGE,[Xs]:i.MIRRORED_REPEAT},ce={[Bt]:i.NEAREST,[rh]:i.NEAREST_MIPMAP_NEAREST,[ns]:i.NEAREST_MIPMAP_LINEAR,[Zt]:i.LINEAR,[So]:i.LINEAR_MIPMAP_NEAREST,[ni]:i.LINEAR_MIPMAP_LINEAR},se={[ch]:i.NEVER,[mh]:i.ALWAYS,[hh]:i.LESS,[ul]:i.LEQUAL,[uh]:i.EQUAL,[ph]:i.GEQUAL,[fh]:i.GREATER,[dh]:i.NOTEQUAL};function me(C,_){if(_.type===hn&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===Zt||_.magFilter===So||_.magFilter===ns||_.magFilter===ni||_.minFilter===Zt||_.minFilter===So||_.minFilter===ns||_.minFilter===ni)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,ee[_.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,ee[_.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,ee[_.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,ce[_.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,ce[_.minFilter]),_.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,se[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Bt||_.minFilter!==ns&&_.minFilter!==ni||_.type===hn&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let B=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,r.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function Ue(C,_){let B=!1;C.__webglInit===void 0&&(C.__webglInit=!0,_.addEventListener("dispose",M));let Y=_.source,K=d.get(Y);K===void 0&&(K={},d.set(Y,K));let q=V(_);if(q!==C.__cacheKey){K[q]===void 0&&(K[q]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,B=!0),K[q].usedTimes++;let we=K[C.__cacheKey];we!==void 0&&(K[C.__cacheKey].usedTimes--,we.usedTimes===0&&x(_)),C.__cacheKey=q,C.__webglTexture=K[q].texture}return B}function Ge(C,_,B){return Math.floor(Math.floor(C/B)/_)}function Ee(C,_,B,Y){let q=C.updateRanges;if(q.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,B,Y,_.data);else{q.sort((te,fe)=>te.start-fe.start);let we=0;for(let te=1;te<q.length;te++){let fe=q[we],Ie=q[te],be=fe.start+fe.count,le=Ge(Ie.start,_.width,4),Oe=Ge(fe.start,_.width,4);Ie.start<=be+1&&le===Oe&&Ge(Ie.start+Ie.count-1,_.width,4)===le?fe.count=Math.max(fe.count,Ie.start+Ie.count-fe.start):(++we,q[we]=Ie)}q.length=we+1;let ie=i.getParameter(i.UNPACK_ROW_LENGTH),ye=i.getParameter(i.UNPACK_SKIP_PIXELS),Se=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let te=0,fe=q.length;te<fe;te++){let Ie=q[te],be=Math.floor(Ie.start/4),le=Math.ceil(Ie.count/4),Oe=be%_.width,D=Math.floor(be/_.width),ne=le,re=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Oe),i.pixelStorei(i.UNPACK_SKIP_ROWS,D),t.texSubImage2D(i.TEXTURE_2D,0,Oe,D,ne,re,B,Y,_.data)}C.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ie),i.pixelStorei(i.UNPACK_SKIP_PIXELS,ye),i.pixelStorei(i.UNPACK_SKIP_ROWS,Se)}}function k(C,_,B){let Y=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(Y=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(Y=i.TEXTURE_3D);let K=Ue(C,_),q=_.source;t.bindTexture(Y,C.__webglTexture,i.TEXTURE0+B);let we=n.get(q);if(q.version!==we.__version||K===!0){t.activeTexture(i.TEXTURE0+B);let ie=qe.getPrimaries(qe.workingColorSpace),ye=_.colorSpace===zn?null:qe.getPrimaries(_.colorSpace),Se=_.colorSpace===zn||ie===ye?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se);let te=y(_.image,!1,r.maxTextureSize);te=St(_,te);let fe=s.convert(_.format,_.colorSpace),Ie=s.convert(_.type),be=w(_.internalFormat,fe,Ie,_.colorSpace,_.isVideoTexture);me(Y,_);let le,Oe=_.mipmaps,D=_.isVideoTexture!==!0,ne=we.__version===void 0||K===!0,re=q.dataReady,pe=T(_,te);if(_.isDepthTexture)be=S(_.format===ur,_.type),ne&&(D?t.texStorage2D(i.TEXTURE_2D,1,be,te.width,te.height):t.texImage2D(i.TEXTURE_2D,0,be,te.width,te.height,0,fe,Ie,null));else if(_.isDataTexture)if(Oe.length>0){D&&ne&&t.texStorage2D(i.TEXTURE_2D,pe,be,Oe[0].width,Oe[0].height);for(let Q=0,J=Oe.length;Q<J;Q++)le=Oe[Q],D?re&&t.texSubImage2D(i.TEXTURE_2D,Q,0,0,le.width,le.height,fe,Ie,le.data):t.texImage2D(i.TEXTURE_2D,Q,be,le.width,le.height,0,fe,Ie,le.data);_.generateMipmaps=!1}else D?(ne&&t.texStorage2D(i.TEXTURE_2D,pe,be,te.width,te.height),re&&Ee(_,te,fe,Ie)):t.texImage2D(i.TEXTURE_2D,0,be,te.width,te.height,0,fe,Ie,te.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){D&&ne&&t.texStorage3D(i.TEXTURE_2D_ARRAY,pe,be,Oe[0].width,Oe[0].height,te.depth);for(let Q=0,J=Oe.length;Q<J;Q++)if(le=Oe[Q],_.format!==en)if(fe!==null)if(D){if(re)if(_.layerUpdates.size>0){let ve=_l(le.width,le.height,_.format,_.type);for(let Le of _.layerUpdates){let nt=le.data.subarray(Le*ve/le.data.BYTES_PER_ELEMENT,(Le+1)*ve/le.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,Le,le.width,le.height,1,fe,nt)}_.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,le.width,le.height,te.depth,fe,le.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Q,be,le.width,le.height,te.depth,0,le.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else D?re&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,le.width,le.height,te.depth,fe,Ie,le.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Q,be,le.width,le.height,te.depth,0,fe,Ie,le.data)}else{D&&ne&&t.texStorage2D(i.TEXTURE_2D,pe,be,Oe[0].width,Oe[0].height);for(let Q=0,J=Oe.length;Q<J;Q++)le=Oe[Q],_.format!==en?fe!==null?D?re&&t.compressedTexSubImage2D(i.TEXTURE_2D,Q,0,0,le.width,le.height,fe,le.data):t.compressedTexImage2D(i.TEXTURE_2D,Q,be,le.width,le.height,0,le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):D?re&&t.texSubImage2D(i.TEXTURE_2D,Q,0,0,le.width,le.height,fe,Ie,le.data):t.texImage2D(i.TEXTURE_2D,Q,be,le.width,le.height,0,fe,Ie,le.data)}else if(_.isDataArrayTexture)if(D){if(ne&&t.texStorage3D(i.TEXTURE_2D_ARRAY,pe,be,te.width,te.height,te.depth),re)if(_.layerUpdates.size>0){let Q=_l(te.width,te.height,_.format,_.type);for(let J of _.layerUpdates){let ve=te.data.subarray(J*Q/te.data.BYTES_PER_ELEMENT,(J+1)*Q/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,J,te.width,te.height,1,fe,Ie,ve)}_.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,fe,Ie,te.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,be,te.width,te.height,te.depth,0,fe,Ie,te.data);else if(_.isData3DTexture)D?(ne&&t.texStorage3D(i.TEXTURE_3D,pe,be,te.width,te.height,te.depth),re&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,fe,Ie,te.data)):t.texImage3D(i.TEXTURE_3D,0,be,te.width,te.height,te.depth,0,fe,Ie,te.data);else if(_.isFramebufferTexture){if(ne)if(D)t.texStorage2D(i.TEXTURE_2D,pe,be,te.width,te.height);else{let Q=te.width,J=te.height;for(let ve=0;ve<pe;ve++)t.texImage2D(i.TEXTURE_2D,ve,be,Q,J,0,fe,Ie,null),Q>>=1,J>>=1}}else if(Oe.length>0){if(D&&ne){let Q=pt(Oe[0]);t.texStorage2D(i.TEXTURE_2D,pe,be,Q.width,Q.height)}for(let Q=0,J=Oe.length;Q<J;Q++)le=Oe[Q],D?re&&t.texSubImage2D(i.TEXTURE_2D,Q,0,0,fe,Ie,le):t.texImage2D(i.TEXTURE_2D,Q,be,fe,Ie,le);_.generateMipmaps=!1}else if(D){if(ne){let Q=pt(te);t.texStorage2D(i.TEXTURE_2D,pe,be,Q.width,Q.height)}re&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,fe,Ie,te)}else t.texImage2D(i.TEXTURE_2D,0,be,fe,Ie,te);m(_)&&f(Y),we.__version=q.version,_.onUpdate&&_.onUpdate(_)}C.__version=_.version}function $(C,_,B){if(_.image.length!==6)return;let Y=Ue(C,_),K=_.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+B);let q=n.get(K);if(K.version!==q.__version||Y===!0){t.activeTexture(i.TEXTURE0+B);let we=qe.getPrimaries(qe.workingColorSpace),ie=_.colorSpace===zn?null:qe.getPrimaries(_.colorSpace),ye=_.colorSpace===zn||we===ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye);let Se=_.isCompressedTexture||_.image[0].isCompressedTexture,te=_.image[0]&&_.image[0].isDataTexture,fe=[];for(let J=0;J<6;J++)!Se&&!te?fe[J]=y(_.image[J],!0,r.maxCubemapSize):fe[J]=te?_.image[J].image:_.image[J],fe[J]=St(_,fe[J]);let Ie=fe[0],be=s.convert(_.format,_.colorSpace),le=s.convert(_.type),Oe=w(_.internalFormat,be,le,_.colorSpace),D=_.isVideoTexture!==!0,ne=q.__version===void 0||Y===!0,re=K.dataReady,pe=T(_,Ie);me(i.TEXTURE_CUBE_MAP,_);let Q;if(Se){D&&ne&&t.texStorage2D(i.TEXTURE_CUBE_MAP,pe,Oe,Ie.width,Ie.height);for(let J=0;J<6;J++){Q=fe[J].mipmaps;for(let ve=0;ve<Q.length;ve++){let Le=Q[ve];_.format!==en?be!==null?D?re&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ve,0,0,Le.width,Le.height,be,Le.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ve,Oe,Le.width,Le.height,0,Le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ve,0,0,Le.width,Le.height,be,le,Le.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ve,Oe,Le.width,Le.height,0,be,le,Le.data)}}}else{if(Q=_.mipmaps,D&&ne){Q.length>0&&pe++;let J=pt(fe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,pe,Oe,J.width,J.height)}for(let J=0;J<6;J++)if(te){D?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,fe[J].width,fe[J].height,be,le,fe[J].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Oe,fe[J].width,fe[J].height,0,be,le,fe[J].data);for(let ve=0;ve<Q.length;ve++){let nt=Q[ve].image[J].image;D?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ve+1,0,0,nt.width,nt.height,be,le,nt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ve+1,Oe,nt.width,nt.height,0,be,le,nt.data)}}else{D?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,be,le,fe[J]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Oe,be,le,fe[J]);for(let ve=0;ve<Q.length;ve++){let Le=Q[ve];D?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ve+1,0,0,be,le,Le.image[J]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ve+1,Oe,be,le,Le.image[J])}}}m(_)&&f(i.TEXTURE_CUBE_MAP),q.__version=K.version,_.onUpdate&&_.onUpdate(_)}C.__version=_.version}function ue(C,_,B,Y,K,q){let we=s.convert(B.format,B.colorSpace),ie=s.convert(B.type),ye=w(B.internalFormat,we,ie,B.colorSpace),Se=n.get(_),te=n.get(B);if(te.__renderTarget=_,!Se.__hasExternalTextures){let fe=Math.max(1,_.width>>q),Ie=Math.max(1,_.height>>q);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?t.texImage3D(K,q,ye,fe,Ie,_.depth,0,we,ie,null):t.texImage2D(K,q,ye,fe,Ie,0,we,ie,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),xe(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,K,te.__webglTexture,0,at(_)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Y,K,te.__webglTexture,q),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ce(C,_,B){if(i.bindRenderbuffer(i.RENDERBUFFER,C),_.depthBuffer){let Y=_.depthTexture,K=Y&&Y.isDepthTexture?Y.type:null,q=S(_.stencilBuffer,K),we=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=at(_);xe(_)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ie,q,_.width,_.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,ie,q,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,q,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,we,i.RENDERBUFFER,C)}else{let Y=_.textures;for(let K=0;K<Y.length;K++){let q=Y[K],we=s.convert(q.format,q.colorSpace),ie=s.convert(q.type),ye=w(q.internalFormat,we,ie,q.colorSpace),Se=at(_);B&&xe(_)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Se,ye,_.width,_.height):xe(_)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Se,ye,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,ye,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Me(C,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Y=n.get(_.depthTexture);Y.__renderTarget=_,(!Y.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),W(_.depthTexture,0);let K=Y.__webglTexture,q=at(_);if(_.depthTexture.format===er)xe(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0);else if(_.depthTexture.format===ur)xe(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function Ve(C){let _=n.get(C),B=C.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==C.depthTexture){let Y=C.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),Y){let K=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,Y.removeEventListener("dispose",K)};Y.addEventListener("dispose",K),_.__depthDisposeCallback=K}_.__boundDepthTexture=Y}if(C.depthTexture&&!_.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");let Y=C.texture.mipmaps;Y&&Y.length>0?Me(_.__webglFramebuffer[0],C):Me(_.__webglFramebuffer,C)}else if(B){_.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[Y]),_.__webglDepthbuffer[Y]===void 0)_.__webglDepthbuffer[Y]=i.createRenderbuffer(),Ce(_.__webglDepthbuffer[Y],C,!1);else{let K=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=_.__webglDepthbuffer[Y];i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,q)}}else{let Y=C.texture.mipmaps;if(Y&&Y.length>0?t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),Ce(_.__webglDepthbuffer,C,!1);else{let K=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,q)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function vt(C,_,B){let Y=n.get(C);_!==void 0&&ue(Y.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&Ve(C)}function P(C){let _=C.texture,B=n.get(C),Y=n.get(_);C.addEventListener("dispose",E);let K=C.textures,q=C.isWebGLCubeRenderTarget===!0,we=K.length>1;if(we||(Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture()),Y.__version=_.version,o.memory.textures++),q){B.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(_.mipmaps&&_.mipmaps.length>0){B.__webglFramebuffer[ie]=[];for(let ye=0;ye<_.mipmaps.length;ye++)B.__webglFramebuffer[ie][ye]=i.createFramebuffer()}else B.__webglFramebuffer[ie]=i.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){B.__webglFramebuffer=[];for(let ie=0;ie<_.mipmaps.length;ie++)B.__webglFramebuffer[ie]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(we)for(let ie=0,ye=K.length;ie<ye;ie++){let Se=n.get(K[ie]);Se.__webglTexture===void 0&&(Se.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&xe(C)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let ie=0;ie<K.length;ie++){let ye=K[ie];B.__webglColorRenderbuffer[ie]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[ie]);let Se=s.convert(ye.format,ye.colorSpace),te=s.convert(ye.type),fe=w(ye.internalFormat,Se,te,ye.colorSpace,C.isXRRenderTarget===!0),Ie=at(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ie,fe,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ie,i.RENDERBUFFER,B.__webglColorRenderbuffer[ie])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),Ce(B.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(q){t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture),me(i.TEXTURE_CUBE_MAP,_);for(let ie=0;ie<6;ie++)if(_.mipmaps&&_.mipmaps.length>0)for(let ye=0;ye<_.mipmaps.length;ye++)ue(B.__webglFramebuffer[ie][ye],C,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ye);else ue(B.__webglFramebuffer[ie],C,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);m(_)&&f(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(we){for(let ie=0,ye=K.length;ie<ye;ie++){let Se=K[ie],te=n.get(Se),fe=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(fe=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(fe,te.__webglTexture),me(fe,Se),ue(B.__webglFramebuffer,C,Se,i.COLOR_ATTACHMENT0+ie,fe,0),m(Se)&&f(fe)}t.unbindTexture()}else{let ie=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ie=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ie,Y.__webglTexture),me(ie,_),_.mipmaps&&_.mipmaps.length>0)for(let ye=0;ye<_.mipmaps.length;ye++)ue(B.__webglFramebuffer[ye],C,_,i.COLOR_ATTACHMENT0,ie,ye);else ue(B.__webglFramebuffer,C,_,i.COLOR_ATTACHMENT0,ie,0);m(_)&&f(ie),t.unbindTexture()}C.depthBuffer&&Ve(C)}function ot(C){let _=C.textures;for(let B=0,Y=_.length;B<Y;B++){let K=_[B];if(m(K)){let q=A(C),we=n.get(K).__webglTexture;t.bindTexture(q,we),f(q),t.unbindTexture()}}}let Ne=[],Pe=[];function _e(C){if(C.samples>0){if(xe(C)===!1){let _=C.textures,B=C.width,Y=C.height,K=i.COLOR_BUFFER_BIT,q=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=n.get(C),ie=_.length>1;if(ie)for(let Se=0;Se<_.length;Se++)t.bindFramebuffer(i.FRAMEBUFFER,we.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,we.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,we.__webglMultisampledFramebuffer);let ye=C.texture.mipmaps;ye&&ye.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let Se=0;Se<_.length;Se++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),ie){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,we.__webglColorRenderbuffer[Se]);let te=n.get(_[Se]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,te,0)}i.blitFramebuffer(0,0,B,Y,0,0,B,Y,K,i.NEAREST),l===!0&&(Ne.length=0,Pe.length=0,Ne.push(i.COLOR_ATTACHMENT0+Se),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Ne.push(q),Pe.push(q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Pe)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ne))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ie)for(let Se=0;Se<_.length;Se++){t.bindFramebuffer(i.FRAMEBUFFER,we.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,we.__webglColorRenderbuffer[Se]);let te=n.get(_[Se]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,we.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,te,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){let _=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function at(C){return Math.min(r.maxSamples,C.samples)}function xe(C){let _=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function ze(C){let _=o.render.frame;u.get(C)!==_&&(u.set(C,_),C.update())}function St(C,_){let B=C.colorSpace,Y=C.format,K=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||B!==Si&&B!==zn&&(qe.getTransfer(B)===Ke?(Y!==en||K!==yn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),_}function pt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=L,this.setTexture2D=W,this.setTexture2DArray=X,this.setTexture3D=Z,this.setTextureCube=z,this.rebindTextures=vt,this.setupRenderTarget=P,this.updateRenderTargetMipmap=ot,this.updateMultisampleRenderTarget=_e,this.setupDepthRenderbuffer=Ve,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=xe}function g5(i,e){function t(n,r=zn){let s,o=qe.getTransfer(r);if(n===yn)return i.UNSIGNED_BYTE;if(n===wo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===To)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ol)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===al)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===rl)return i.BYTE;if(n===sl)return i.SHORT;if(n===ii)return i.UNSIGNED_SHORT;if(n===bo)return i.INT;if(n===ri)return i.UNSIGNED_INT;if(n===hn)return i.FLOAT;if(n===cr)return i.HALF_FLOAT;if(n===ll)return i.ALPHA;if(n===cl)return i.RGB;if(n===en)return i.RGBA;if(n===er)return i.DEPTH_COMPONENT;if(n===ur)return i.DEPTH_STENCIL;if(n===Bn)return i.RED;if(n===fr)return i.RED_INTEGER;if(n===hl)return i.RG;if(n===Eo)return i.RG_INTEGER;if(n===Ao)return i.RGBA_INTEGER;if(n===is||n===rs||n===ss||n===os)if(o===Ke)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===is)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===rs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ss)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===os)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===is)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===rs)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ss)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===os)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Co||n===Ro||n===Io||n===Po)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Co)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ro)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Io)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Po)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Do||n===Lo||n===Uo)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Do||n===Lo)return o===Ke?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Uo)return o===Ke?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===No||n===Fo||n===Oo||n===Bo||n===zo||n===ko||n===Vo||n===Ho||n===Go||n===Wo||n===Xo||n===qo||n===Yo||n===Zo)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===No)return o===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Fo)return o===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Oo)return o===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Bo)return o===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===zo)return o===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ko)return o===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Vo)return o===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ho)return o===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Go)return o===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Wo)return o===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Xo)return o===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===qo)return o===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Yo)return o===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Zo)return o===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Jo||n===$o||n===Ko)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Jo)return o===Ke?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===$o)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ko)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Qo||n===jo||n===ea||n===ta)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Qo)return s.COMPRESSED_RED_RGTC1_EXT;if(n===jo)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ea)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ta)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===hr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}function y5(i,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,ml(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function r(m,f,A,w,S){f.isMeshBasicMaterial||f.isMeshLambertMaterial?s(m,f):f.isMeshToonMaterial?(s(m,f),h(m,f)):f.isMeshPhongMaterial?(s(m,f),u(m,f)):f.isMeshStandardMaterial?(s(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,S)):f.isMeshMatcapMaterial?(s(m,f),g(m,f)):f.isMeshDepthMaterial?s(m,f):f.isMeshDistanceMaterial?(s(m,f),y(m,f)):f.isMeshNormalMaterial?s(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?l(m,f,A,w):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Tt&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Tt&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let A=e.get(f),w=A.envMap,S=A.envMapRotation;w&&(m.envMap.value=w,Ii.copy(S),Ii.x*=-1,Ii.y*=-1,Ii.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Ii.y*=-1,Ii.z*=-1),m.envMapRotation.value.setFromMatrix4(x5.makeRotationFromEuler(Ii)),m.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,A,w){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*A,m.scale.value=w*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function u(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function h(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,A){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Tt&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=A.texture,m.transmissionSamplerSize.value.set(A.width,A.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function y(m,f){let A=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(A.matrixWorld),m.nearDistance.value=A.shadow.camera.near,m.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function M5(i,e,t,n){let r={},s={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(A,w){let S=w.program;n.uniformBlockBinding(A,S)}function c(A,w){let S=r[A.id];S===void 0&&(g(A),S=u(A),r[A.id]=S,A.addEventListener("dispose",m));let T=w.program;n.updateUBOMapping(A,T);let M=e.render.frame;s[A.id]!==M&&(d(A),s[A.id]=M)}function u(A){let w=h();A.__bindingPointIndex=w;let S=i.createBuffer(),T=A.__size,M=A.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,T,M),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,w,S),S}function h(){for(let A=0;A<a;A++)if(o.indexOf(A)===-1)return o.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(A){let w=r[A.id],S=A.uniforms,T=A.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let M=0,E=S.length;M<E;M++){let R=Array.isArray(S[M])?S[M]:[S[M]];for(let x=0,v=R.length;x<v;x++){let I=R[x];if(p(I,M,x,T)===!0){let L=I.__offset,N=Array.isArray(I.value)?I.value:[I.value],V=0;for(let W=0;W<N.length;W++){let X=N[W],Z=y(X);typeof X=="number"||typeof X=="boolean"?(I.__data[0]=X,i.bufferSubData(i.UNIFORM_BUFFER,L+V,I.__data)):X.isMatrix3?(I.__data[0]=X.elements[0],I.__data[1]=X.elements[1],I.__data[2]=X.elements[2],I.__data[3]=0,I.__data[4]=X.elements[3],I.__data[5]=X.elements[4],I.__data[6]=X.elements[5],I.__data[7]=0,I.__data[8]=X.elements[6],I.__data[9]=X.elements[7],I.__data[10]=X.elements[8],I.__data[11]=0):(X.toArray(I.__data,V),V+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,L,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(A,w,S,T){let M=A.value,E=w+"_"+S;if(T[E]===void 0)return typeof M=="number"||typeof M=="boolean"?T[E]=M:T[E]=M.clone(),!0;{let R=T[E];if(typeof M=="number"||typeof M=="boolean"){if(R!==M)return T[E]=M,!0}else if(R.equals(M)===!1)return R.copy(M),!0}return!1}function g(A){let w=A.uniforms,S=0,T=16;for(let E=0,R=w.length;E<R;E++){let x=Array.isArray(w[E])?w[E]:[w[E]];for(let v=0,I=x.length;v<I;v++){let L=x[v],N=Array.isArray(L.value)?L.value:[L.value];for(let V=0,W=N.length;V<W;V++){let X=N[V],Z=y(X),z=S%T,ee=z%Z.boundary,ce=z+ee;S+=ee,ce!==0&&T-ce<Z.storage&&(S+=T-ce),L.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=S,S+=Z.storage}}}let M=S%T;return M>0&&(S+=T-M),A.__size=S,A.__cache={},this}function y(A){let w={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(w.boundary=4,w.storage=4):A.isVector2?(w.boundary=8,w.storage=8):A.isVector3||A.isColor?(w.boundary=16,w.storage=12):A.isVector4?(w.boundary=16,w.storage=16):A.isMatrix3?(w.boundary=48,w.storage=48):A.isMatrix4?(w.boundary=64,w.storage=64):A.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A),w}function m(A){let w=A.target;w.removeEventListener("dispose",m);let S=o.indexOf(w.__bindingPointIndex);o.splice(S,1),i.deleteBuffer(r[w.id]),delete r[w.id],delete s[w.id]}function f(){for(let A in r)i.deleteBuffer(r[A]);o=[],r={},s={}}return{bind:l,update:c,dispose:f}}var Z0,J0,$0,K0,Q0,j0,e1,t1,n1,i1,r1,s1,o1,a1,l1,c1,h1,u1,f1,d1,p1,m1,g1,v1,_1,x1,y1,M1,S1,b1,w1,T1,E1,A1,C1,R1,I1,P1,D1,L1,U1,N1,F1,O1,B1,z1,k1,V1,H1,G1,W1,X1,q1,Y1,Z1,J1,$1,K1,Q1,j1,ef,tf,nf,rf,sf,of,af,lf,cf,hf,uf,ff,df,pf,mf,gf,vf,_f,xf,yf,Mf,Sf,bf,wf,Tf,Ef,Af,Cf,Rf,If,Pf,Df,Lf,Uf,Nf,Ff,Of,Bf,zf,kf,Vf,Hf,Gf,Wf,Xf,qf,Yf,Zf,Jf,$f,Kf,Qf,jf,ed,td,nd,id,rd,sd,od,ad,ld,cd,hd,ud,fd,dd,pd,md,gd,vd,_d,xd,yd,Md,Sd,bd,wd,Td,Ed,Ad,ke,oe,Sn,na,Ri,Cd,mr,Mh,Di,yl,Sh,Ml,Sl,bl,wl,Pi,pr,bh,Nd,sa,Xh,Ah,qh,Yh,Zh,Ch,Rh,Ih,Ph,Dh,El,Al,Cl,Tl,gr,Dp,Lp,Nh,ra,Hp,Gp,Xp,jp,Il,Pl,o5,h5,u5,d5,v5,_5,Dl,Ll,Ii,x5,oa,bn=_t(()=>{xl();xl();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */Z0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,J0=`#ifdef USE_ALPHAHASH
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
#endif`,$0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,K0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Q0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,j0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,e1=`#ifdef USE_AOMAP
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
#endif`,t1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,n1=`#ifdef USE_BATCHING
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
#endif`,i1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,r1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,s1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,o1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,a1=`#ifdef USE_IRIDESCENCE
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
#endif`,l1=`#ifdef USE_BUMPMAP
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
#endif`,c1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,h1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,u1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,f1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,d1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,p1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,m1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,g1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,v1=`#define PI 3.141592653589793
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
} // validated`,_1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,x1=`vec3 transformedNormal = objectNormal;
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
#endif`,y1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,M1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,S1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,b1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,w1="gl_FragColor = linearToOutputTexel( gl_FragColor );",T1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,E1=`#ifdef USE_ENVMAP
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
#endif`,A1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,C1=`#ifdef USE_ENVMAP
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
#endif`,R1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,I1=`#ifdef USE_ENVMAP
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
#endif`,P1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,D1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,L1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,U1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,N1=`#ifdef USE_GRADIENTMAP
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
}`,F1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,O1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,B1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,z1=`uniform bool receiveShadow;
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
#endif`,k1=`#ifdef USE_ENVMAP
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
#endif`,V1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,H1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,G1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,W1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,X1=`PhysicalMaterial material;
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
#endif`,q1=`struct PhysicalMaterial {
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
}`,Y1=`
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
#endif`,Z1=`#if defined( RE_IndirectDiffuse )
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
#endif`,J1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,K1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Q1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,j1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ef=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,tf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,nf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,rf=`#if defined( USE_POINTS_UV )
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
#endif`,sf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,of=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,af=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,lf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,cf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hf=`#ifdef USE_MORPHTARGETS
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
#endif`,uf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ff=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,df=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,pf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,vf=`#ifdef USE_NORMALMAP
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
#endif`,_f=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,xf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,yf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Mf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Sf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,bf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,wf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Tf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ef=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Af=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Cf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Rf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,If=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Pf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Df=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Lf=`float getShadowMask() {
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
}`,Uf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Nf=`#ifdef USE_SKINNING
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
#endif`,Ff=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Of=`#ifdef USE_SKINNING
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
#endif`,Bf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,zf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,kf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Vf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Hf=`#ifdef USE_TRANSMISSION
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
#endif`,Gf=`#ifdef USE_TRANSMISSION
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
#endif`,Wf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Zf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Jf=`uniform sampler2D t2D;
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
}`,$f=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kf=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Qf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ed=`#include <common>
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
}`,td=`#if DEPTH_PACKING == 3200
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
}`,nd=`#define DISTANCE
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
}`,id=`#define DISTANCE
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
}`,rd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,sd=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,od=`uniform float scale;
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
}`,ad=`uniform vec3 diffuse;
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
}`,ld=`#include <common>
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
}`,cd=`uniform vec3 diffuse;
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
}`,hd=`#define LAMBERT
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
}`,ud=`#define LAMBERT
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
}`,fd=`#define MATCAP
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
}`,dd=`#define MATCAP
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
}`,pd=`#define NORMAL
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
}`,md=`#define NORMAL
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
}`,gd=`#define PHONG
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
}`,vd=`#define PHONG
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
}`,_d=`#define STANDARD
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
}`,xd=`#define STANDARD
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
}`,yd=`#define TOON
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
}`,Md=`#define TOON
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
}`,Sd=`uniform float size;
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
}`,bd=`uniform vec3 diffuse;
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
}`,wd=`#include <common>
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
}`,Td=`uniform vec3 color;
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
}`,Ed=`uniform float rotation;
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
}`,Ad=`uniform vec3 diffuse;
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
}`,ke={alphahash_fragment:Z0,alphahash_pars_fragment:J0,alphamap_fragment:$0,alphamap_pars_fragment:K0,alphatest_fragment:Q0,alphatest_pars_fragment:j0,aomap_fragment:e1,aomap_pars_fragment:t1,batching_pars_vertex:n1,batching_vertex:i1,begin_vertex:r1,beginnormal_vertex:s1,bsdfs:o1,iridescence_fragment:a1,bumpmap_pars_fragment:l1,clipping_planes_fragment:c1,clipping_planes_pars_fragment:h1,clipping_planes_pars_vertex:u1,clipping_planes_vertex:f1,color_fragment:d1,color_pars_fragment:p1,color_pars_vertex:m1,color_vertex:g1,common:v1,cube_uv_reflection_fragment:_1,defaultnormal_vertex:x1,displacementmap_pars_vertex:y1,displacementmap_vertex:M1,emissivemap_fragment:S1,emissivemap_pars_fragment:b1,colorspace_fragment:w1,colorspace_pars_fragment:T1,envmap_fragment:E1,envmap_common_pars_fragment:A1,envmap_pars_fragment:C1,envmap_pars_vertex:R1,envmap_physical_pars_fragment:k1,envmap_vertex:I1,fog_vertex:P1,fog_pars_vertex:D1,fog_fragment:L1,fog_pars_fragment:U1,gradientmap_pars_fragment:N1,lightmap_pars_fragment:F1,lights_lambert_fragment:O1,lights_lambert_pars_fragment:B1,lights_pars_begin:z1,lights_toon_fragment:V1,lights_toon_pars_fragment:H1,lights_phong_fragment:G1,lights_phong_pars_fragment:W1,lights_physical_fragment:X1,lights_physical_pars_fragment:q1,lights_fragment_begin:Y1,lights_fragment_maps:Z1,lights_fragment_end:J1,logdepthbuf_fragment:$1,logdepthbuf_pars_fragment:K1,logdepthbuf_pars_vertex:Q1,logdepthbuf_vertex:j1,map_fragment:ef,map_pars_fragment:tf,map_particle_fragment:nf,map_particle_pars_fragment:rf,metalnessmap_fragment:sf,metalnessmap_pars_fragment:of,morphinstance_vertex:af,morphcolor_vertex:lf,morphnormal_vertex:cf,morphtarget_pars_vertex:hf,morphtarget_vertex:uf,normal_fragment_begin:ff,normal_fragment_maps:df,normal_pars_fragment:pf,normal_pars_vertex:mf,normal_vertex:gf,normalmap_pars_fragment:vf,clearcoat_normal_fragment_begin:_f,clearcoat_normal_fragment_maps:xf,clearcoat_pars_fragment:yf,iridescence_pars_fragment:Mf,opaque_fragment:Sf,packing:bf,premultiplied_alpha_fragment:wf,project_vertex:Tf,dithering_fragment:Ef,dithering_pars_fragment:Af,roughnessmap_fragment:Cf,roughnessmap_pars_fragment:Rf,shadowmap_pars_fragment:If,shadowmap_pars_vertex:Pf,shadowmap_vertex:Df,shadowmask_pars_fragment:Lf,skinbase_vertex:Uf,skinning_pars_vertex:Nf,skinning_vertex:Ff,skinnormal_vertex:Of,specularmap_fragment:Bf,specularmap_pars_fragment:zf,tonemapping_fragment:kf,tonemapping_pars_fragment:Vf,transmission_fragment:Hf,transmission_pars_fragment:Gf,uv_pars_fragment:Wf,uv_pars_vertex:Xf,uv_vertex:qf,worldpos_vertex:Yf,background_vert:Zf,background_frag:Jf,backgroundCube_vert:$f,backgroundCube_frag:Kf,cube_vert:Qf,cube_frag:jf,depth_vert:ed,depth_frag:td,distanceRGBA_vert:nd,distanceRGBA_frag:id,equirect_vert:rd,equirect_frag:sd,linedashed_vert:od,linedashed_frag:ad,meshbasic_vert:ld,meshbasic_frag:cd,meshlambert_vert:hd,meshlambert_frag:ud,meshmatcap_vert:fd,meshmatcap_frag:dd,meshnormal_vert:pd,meshnormal_frag:md,meshphong_vert:gd,meshphong_frag:vd,meshphysical_vert:_d,meshphysical_frag:xd,meshtoon_vert:yd,meshtoon_frag:Md,points_vert:Sd,points_frag:bd,shadow_vert:wd,shadow_frag:Td,sprite_vert:Ed,sprite_frag:Ad},oe={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Fe}},envmap:{envMap:{value:null},envMapRotation:{value:new Fe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Fe},normalScale:{value:new Be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0},uvTransform:{value:new Fe}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new Be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}}},Sn={basic:{uniforms:Dt([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.fog]),vertexShader:ke.meshbasic_vert,fragmentShader:ke.meshbasic_frag},lambert:{uniforms:Dt([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,oe.lights,{emissive:{value:new Xe(0)}}]),vertexShader:ke.meshlambert_vert,fragmentShader:ke.meshlambert_frag},phong:{uniforms:Dt([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,oe.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30}}]),vertexShader:ke.meshphong_vert,fragmentShader:ke.meshphong_frag},standard:{uniforms:Dt([oe.common,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.roughnessmap,oe.metalnessmap,oe.fog,oe.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ke.meshphysical_vert,fragmentShader:ke.meshphysical_frag},toon:{uniforms:Dt([oe.common,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.gradientmap,oe.fog,oe.lights,{emissive:{value:new Xe(0)}}]),vertexShader:ke.meshtoon_vert,fragmentShader:ke.meshtoon_frag},matcap:{uniforms:Dt([oe.common,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,{matcap:{value:null}}]),vertexShader:ke.meshmatcap_vert,fragmentShader:ke.meshmatcap_frag},points:{uniforms:Dt([oe.points,oe.fog]),vertexShader:ke.points_vert,fragmentShader:ke.points_frag},dashed:{uniforms:Dt([oe.common,oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ke.linedashed_vert,fragmentShader:ke.linedashed_frag},depth:{uniforms:Dt([oe.common,oe.displacementmap]),vertexShader:ke.depth_vert,fragmentShader:ke.depth_frag},normal:{uniforms:Dt([oe.common,oe.bumpmap,oe.normalmap,oe.displacementmap,{opacity:{value:1}}]),vertexShader:ke.meshnormal_vert,fragmentShader:ke.meshnormal_frag},sprite:{uniforms:Dt([oe.sprite,oe.fog]),vertexShader:ke.sprite_vert,fragmentShader:ke.sprite_frag},background:{uniforms:{uvTransform:{value:new Fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ke.background_vert,fragmentShader:ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Fe}},vertexShader:ke.backgroundCube_vert,fragmentShader:ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ke.cube_vert,fragmentShader:ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ke.equirect_vert,fragmentShader:ke.equirect_frag},distanceRGBA:{uniforms:Dt([oe.common,oe.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ke.distanceRGBA_vert,fragmentShader:ke.distanceRGBA_frag},shadow:{uniforms:Dt([oe.lights,oe.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:ke.shadow_vert,fragmentShader:ke.shadow_frag}};Sn.physical={uniforms:Dt([Sn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Fe},clearcoatNormalScale:{value:new Be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Fe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Fe},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Fe},transmissionSamplerSize:{value:new Be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Fe},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Fe},anisotropyVector:{value:new Be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Fe}}]),vertexShader:ke.meshphysical_vert,fragmentShader:ke.meshphysical_frag};na={r:0,b:0,g:0},Ri=new vn,Cd=new Qe;mr=4,Mh=[.125,.215,.35,.446,.526,.582],Di=20,yl=new lr,Sh=new Xe,Ml=null,Sl=0,bl=0,wl=!1,Pi=(1+Math.sqrt(5))/2,pr=1/Pi,bh=[new O(-Pi,pr,0),new O(Pi,pr,0),new O(-pr,0,Pi),new O(pr,0,Pi),new O(0,Pi,-pr),new O(0,Pi,pr),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],Nd=new O,sa=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,s={}){let{size:o=256,position:a=Nd}=s;Ml=this._renderer.getRenderTarget(),Sl=this._renderer.getActiveCubeFace(),bl=this._renderer.getActiveMipmapLevel(),wl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,r,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Eh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Th(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ml,Sl,bl),this._renderer.xr.enabled=wl,e.scissorTest=!1,ia(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ei||e.mapping===Ai?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ml=this._renderer.getRenderTarget(),Sl=this._renderer.getActiveCubeFace(),bl=this._renderer.getActiveMipmapLevel(),wl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Zt,minFilter:Zt,generateMipmaps:!1,type:cr,format:en,colorSpace:Si,depthBuffer:!1},r=wh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=wh(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Fd(s)),this._blurMaterial=Od(s,e,t)}return r}_compileMaterial(e){let t=new ft(this._lodPlanes[0],e);this._renderer.compile(t,yl)}_sceneToCubeUV(e,t,n,r,s){let l=new It(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,p=h.toneMapping;h.getClearColor(Sh),h.toneMapping=On,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(r),h.clearDepth(),h.setRenderTarget(null));let y=new kr({name:"PMREM.Background",side:Tt,depthWrite:!1,depthTest:!1}),m=new ft(new sr,y),f=!1,A=e.background;A?A.isColor&&(y.color.copy(A),e.background=null,f=!0):(y.color.copy(Sh),f=!0);for(let w=0;w<6;w++){let S=w%3;S===0?(l.up.set(0,c[w],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+u[w],s.y,s.z)):S===1?(l.up.set(0,0,c[w]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+u[w],s.z)):(l.up.set(0,c[w],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+u[w]));let T=this._cubeSize;ia(r,S*T,w>2?T:0,T,T),h.setRenderTarget(r),f&&h.render(m,l),h.render(e,l)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=p,h.autoClear=d,e.background=A}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===Ei||e.mapping===Ai;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Eh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Th());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new ft(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let l=this._cubeSize;ia(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,yl)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=bh[(r-s-1)%bh.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new ft(this._lodPlanes[r],c),d=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*Di-1),y=s/g,m=isFinite(s)?1+Math.floor(u*y):Di;m>Di&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Di}`);let f=[],A=0;for(let E=0;E<Di;++E){let R=E/y,x=Math.exp(-R*R/2);f.push(x),E===0?A+=x:E<m&&(A+=2*x)}for(let E=0;E<f.length;E++)f[E]=f[E]/A;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:w}=this;d.dTheta.value=g,d.mipInt.value=w-n;let S=this._sizeLods[r],T=3*S*(r>w-mr?r-w+mr:0),M=4*(this._cubeSize-S);ia(t,T,M,3*S,2*S),l.setRenderTarget(t),l.render(h,yl)}};Xh=new Pt,Ah=new wi(1,1),qh=new Or,Yh=new Js,Zh=new Wr,Ch=[],Rh=[],Ih=new Float32Array(16),Ph=new Float32Array(9),Dh=new Float32Array(4);El=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=hp(t.type)}},Al=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ip(t.type)}},Cl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],n)}}},Tl=/(\w+)(\])?(\[|\.)?/g;gr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);Pp(s,o,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&n.push(o)}return n}};Dp=37297,Lp=0;Nh=new Fe;ra=new O;Hp=/^[ \t]*#include +<([\w\d./]+)>/gm;Gp=new Map;Xp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;jp=0,Il=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Pl(e),t.set(e,n)),n}},Pl=class{constructor(e){this.id=jp++,this.code=e,this.usedTimes=0}};o5=0;h5=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,u5=`uniform sampler2D shadow_pass;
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
}`;d5={[fo]:po,[mo]:_o,[go]:xo,[yi]:vo,[po]:fo,[_o]:mo,[xo]:go,[vo]:yi};v5=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_5=`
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

}`,Dl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Zr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new je({vertexShader:v5,fragmentShader:_5,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ft(new cn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ll=class extends Ln{constructor(e,t){super();let n=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,p=null,g=null,y=typeof XRWebGLBinding<"u",m=new Dl,f={},A=t.getContextAttributes(),w=null,S=null,T=[],M=[],E=new Be,R=null,x=new It;x.viewport=new lt;let v=new It;v.viewport=new lt;let I=[x,v],L=new uo,N=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let $=T[k];return $===void 0&&($=new or,T[k]=$),$.getTargetRaySpace()},this.getControllerGrip=function(k){let $=T[k];return $===void 0&&($=new or,T[k]=$),$.getGripSpace()},this.getHand=function(k){let $=T[k];return $===void 0&&($=new or,T[k]=$),$.getHandSpace()};function W(k){let $=M.indexOf(k.inputSource);if($===-1)return;let ue=T[$];ue!==void 0&&(ue.update(k.inputSource,k.frame,c||o),ue.dispatchEvent({type:k.type,data:k.inputSource}))}function X(){r.removeEventListener("select",W),r.removeEventListener("selectstart",W),r.removeEventListener("selectend",W),r.removeEventListener("squeeze",W),r.removeEventListener("squeezestart",W),r.removeEventListener("squeezeend",W),r.removeEventListener("end",X),r.removeEventListener("inputsourceschange",Z);for(let k=0;k<T.length;k++){let $=M[k];$!==null&&(M[k]=null,T[k].disconnect($))}N=null,V=null,m.reset();for(let k in f)delete f[k];e.setRenderTarget(w),p=null,d=null,h=null,r=null,S=null,Ee.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){s=k,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){a=k,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(k){c=k},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return h===null&&y&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(k){if(r=k,r!==null){if(w=e.getRenderTarget(),r.addEventListener("select",W),r.addEventListener("selectstart",W),r.addEventListener("selectend",W),r.addEventListener("squeeze",W),r.addEventListener("squeezestart",W),r.addEventListener("squeezeend",W),r.addEventListener("end",X),r.addEventListener("inputsourceschange",Z),A.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(E),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let ue=null,Ce=null,Me=null;A.depth&&(Me=A.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ue=A.stencil?ur:er,Ce=A.stencil?hr:ri);let Ve={colorFormat:t.RGBA8,depthFormat:Me,scaleFactor:s};h=this.getBinding(),d=h.createProjectionLayer(Ve),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),S=new zt(d.textureWidth,d.textureHeight,{format:en,type:yn,depthTexture:new wi(d.textureWidth,d.textureHeight,Ce,void 0,void 0,void 0,void 0,void 0,void 0,ue),stencilBuffer:A.stencil,colorSpace:e.outputColorSpace,samples:A.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let ue={antialias:A.antialias,alpha:!0,depth:A.depth,stencil:A.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,ue),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new zt(p.framebufferWidth,p.framebufferHeight,{format:en,type:yn,colorSpace:e.outputColorSpace,stencilBuffer:A.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),Ee.setContext(r),Ee.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Z(k){for(let $=0;$<k.removed.length;$++){let ue=k.removed[$],Ce=M.indexOf(ue);Ce>=0&&(M[Ce]=null,T[Ce].disconnect(ue))}for(let $=0;$<k.added.length;$++){let ue=k.added[$],Ce=M.indexOf(ue);if(Ce===-1){for(let Ve=0;Ve<T.length;Ve++)if(Ve>=M.length){M.push(ue),Ce=Ve;break}else if(M[Ve]===null){M[Ve]=ue,Ce=Ve;break}if(Ce===-1)break}let Me=T[Ce];Me&&Me.connect(ue)}}let z=new O,ee=new O;function ce(k,$,ue){z.setFromMatrixPosition($.matrixWorld),ee.setFromMatrixPosition(ue.matrixWorld);let Ce=z.distanceTo(ee),Me=$.projectionMatrix.elements,Ve=ue.projectionMatrix.elements,vt=Me[14]/(Me[10]-1),P=Me[14]/(Me[10]+1),ot=(Me[9]+1)/Me[5],Ne=(Me[9]-1)/Me[5],Pe=(Me[8]-1)/Me[0],_e=(Ve[8]+1)/Ve[0],at=vt*Pe,xe=vt*_e,ze=Ce/(-Pe+_e),St=ze*-Pe;if($.matrixWorld.decompose(k.position,k.quaternion,k.scale),k.translateX(St),k.translateZ(ze),k.matrixWorld.compose(k.position,k.quaternion,k.scale),k.matrixWorldInverse.copy(k.matrixWorld).invert(),Me[10]===-1)k.projectionMatrix.copy($.projectionMatrix),k.projectionMatrixInverse.copy($.projectionMatrixInverse);else{let pt=vt+ze,C=P+ze,_=at-St,B=xe+(Ce-St),Y=ot*P/C*pt,K=Ne*P/C*pt;k.projectionMatrix.makePerspective(_,B,Y,K,pt,C),k.projectionMatrixInverse.copy(k.projectionMatrix).invert()}}function se(k,$){$===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices($.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(r===null)return;let $=k.near,ue=k.far;m.texture!==null&&(m.depthNear>0&&($=m.depthNear),m.depthFar>0&&(ue=m.depthFar)),L.near=v.near=x.near=$,L.far=v.far=x.far=ue,(N!==L.near||V!==L.far)&&(r.updateRenderState({depthNear:L.near,depthFar:L.far}),N=L.near,V=L.far),L.layers.mask=k.layers.mask|6,x.layers.mask=L.layers.mask&3,v.layers.mask=L.layers.mask&5;let Ce=k.parent,Me=L.cameras;se(L,Ce);for(let Ve=0;Ve<Me.length;Ve++)se(Me[Ve],Ce);Me.length===2?ce(L,x,v):L.projectionMatrix.copy(x.projectionMatrix),me(k,L,Ce)};function me(k,$,ue){ue===null?k.matrix.copy($.matrixWorld):(k.matrix.copy(ue.matrixWorld),k.matrix.invert(),k.matrix.multiply($.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy($.projectionMatrix),k.projectionMatrixInverse.copy($.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=tr*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(k){l=k,d!==null&&(d.fixedFoveation=k),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=k)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(k){return f[k]};let Ue=null;function Ge(k,$){if(u=$.getViewerPose(c||o),g=$,u!==null){let ue=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let Ce=!1;ue.length!==L.cameras.length&&(L.cameras.length=0,Ce=!0);for(let P=0;P<ue.length;P++){let ot=ue[P],Ne=null;if(p!==null)Ne=p.getViewport(ot);else{let _e=h.getViewSubImage(d,ot);Ne=_e.viewport,P===0&&(e.setRenderTargetTextures(S,_e.colorTexture,_e.depthStencilTexture),e.setRenderTarget(S))}let Pe=I[P];Pe===void 0&&(Pe=new It,Pe.layers.enable(P),Pe.viewport=new lt,I[P]=Pe),Pe.matrix.fromArray(ot.transform.matrix),Pe.matrix.decompose(Pe.position,Pe.quaternion,Pe.scale),Pe.projectionMatrix.fromArray(ot.projectionMatrix),Pe.projectionMatrixInverse.copy(Pe.projectionMatrix).invert(),Pe.viewport.set(Ne.x,Ne.y,Ne.width,Ne.height),P===0&&(L.matrix.copy(Pe.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Ce===!0&&L.cameras.push(Pe)}let Me=r.enabledFeatures;if(Me&&Me.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&y){h=n.getBinding();let P=h.getDepthInformation(ue[0]);P&&P.isValid&&P.texture&&m.init(P,r.renderState)}if(Me&&Me.includes("camera-access")&&y){e.state.unbindTexture(),h=n.getBinding();for(let P=0;P<ue.length;P++){let ot=ue[P].camera;if(ot){let Ne=f[ot];Ne||(Ne=new Zr,f[ot]=Ne);let Pe=h.getCameraImage(ot);Ne.sourceTexture=Pe}}}}for(let ue=0;ue<T.length;ue++){let Ce=M[ue],Me=T[ue];Ce!==null&&Me!==void 0&&Me.update(Ce,$,c||o)}Ue&&Ue(k,$),$.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:$}),g=null}let Ee=new Wh;Ee.setAnimationLoop(Ge),this.setAnimationLoop=function(k){Ue=k},this.dispose=function(){}}},Ii=new vn,x5=new Qe;oa=class{constructor(e={}){let{canvas:t=gh(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),y=new Int32Array(4),m=null,f=null,A=[],w=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=On,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,T=!1;this._outputColorSpace=Yt;let M=0,E=0,R=null,x=-1,v=null,I=new lt,L=new lt,N=null,V=new Xe(0),W=0,X=t.width,Z=t.height,z=1,ee=null,ce=null,se=new lt(0,0,X,Z),me=new lt(0,0,X,Z),Ue=!1,Ge=new qr,Ee=!1,k=!1,$=new Qe,ue=new O,Ce=new lt,Me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ve=!1;function vt(){return R===null?z:1}let P=n;function ot(b,U){return t.getContext(b,U)}try{let b={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",re,!1),t.addEventListener("webglcontextrestored",pe,!1),t.addEventListener("webglcontextcreationerror",Q,!1),P===null){let U="webgl2";if(P=ot(U,b),P===null)throw ot(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let Ne,Pe,_e,at,xe,ze,St,pt,C,_,B,Y,K,q,we,ie,ye,Se,te,fe,Ie,be,le,Oe;function D(){Ne=new zd(P),Ne.init(),be=new g5(P,Ne),Pe=new Dd(P,Ne,e,be),_e=new p5(P,Ne),Pe.reversedDepthBuffer&&d&&_e.buffers.depth.setReversed(!0),at=new Hd(P),xe=new t5,ze=new m5(P,Ne,_e,xe,Pe,be,at),St=new Ud(S),pt=new Bd(S),C=new Y0(P),le=new Id(P,C),_=new kd(P,C,at,le),B=new Wd(P,_,C,at),te=new Gd(P,Pe,ze),ie=new Ld(xe),Y=new e5(S,St,pt,Ne,Pe,le,ie),K=new y5(S,xe),q=new i5,we=new c5(Ne),Se=new Rd(S,St,pt,_e,B,p,l),ye=new f5(S,B,Pe),Oe=new M5(P,at,Pe,_e),fe=new Pd(P,Ne,at),Ie=new Vd(P,Ne,at),at.programs=Y.programs,S.capabilities=Pe,S.extensions=Ne,S.properties=xe,S.renderLists=q,S.shadowMap=ye,S.state=_e,S.info=at}D();let ne=new Ll(S,P);this.xr=ne,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let b=Ne.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=Ne.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(b){b!==void 0&&(z=b,this.setSize(X,Z,!1))},this.getSize=function(b){return b.set(X,Z)},this.setSize=function(b,U,H=!0){if(ne.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=b,Z=U,t.width=Math.floor(b*z),t.height=Math.floor(U*z),H===!0&&(t.style.width=b+"px",t.style.height=U+"px"),this.setViewport(0,0,b,U)},this.getDrawingBufferSize=function(b){return b.set(X*z,Z*z).floor()},this.setDrawingBufferSize=function(b,U,H){X=b,Z=U,z=H,t.width=Math.floor(b*H),t.height=Math.floor(U*H),this.setViewport(0,0,b,U)},this.getCurrentViewport=function(b){return b.copy(I)},this.getViewport=function(b){return b.copy(se)},this.setViewport=function(b,U,H,G){b.isVector4?se.set(b.x,b.y,b.z,b.w):se.set(b,U,H,G),_e.viewport(I.copy(se).multiplyScalar(z).round())},this.getScissor=function(b){return b.copy(me)},this.setScissor=function(b,U,H,G){b.isVector4?me.set(b.x,b.y,b.z,b.w):me.set(b,U,H,G),_e.scissor(L.copy(me).multiplyScalar(z).round())},this.getScissorTest=function(){return Ue},this.setScissorTest=function(b){_e.setScissorTest(Ue=b)},this.setOpaqueSort=function(b){ee=b},this.setTransparentSort=function(b){ce=b},this.getClearColor=function(b){return b.copy(Se.getClearColor())},this.setClearColor=function(){Se.setClearColor(...arguments)},this.getClearAlpha=function(){return Se.getClearAlpha()},this.setClearAlpha=function(){Se.setClearAlpha(...arguments)},this.clear=function(b=!0,U=!0,H=!0){let G=0;if(b){let F=!1;if(R!==null){let j=R.texture.format;F=j===Ao||j===Eo||j===fr}if(F){let j=R.texture.type,he=j===yn||j===ri||j===ii||j===hr||j===wo||j===To,ge=Se.getClearColor(),de=Se.getClearAlpha(),Re=ge.r,De=ge.g,Te=ge.b;he?(g[0]=Re,g[1]=De,g[2]=Te,g[3]=de,P.clearBufferuiv(P.COLOR,0,g)):(y[0]=Re,y[1]=De,y[2]=Te,y[3]=de,P.clearBufferiv(P.COLOR,0,y))}else G|=P.COLOR_BUFFER_BIT}U&&(G|=P.DEPTH_BUFFER_BIT),H&&(G|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",re,!1),t.removeEventListener("webglcontextrestored",pe,!1),t.removeEventListener("webglcontextcreationerror",Q,!1),Se.dispose(),q.dispose(),we.dispose(),xe.dispose(),St.dispose(),pt.dispose(),B.dispose(),le.dispose(),Oe.dispose(),Y.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",pn),ne.removeEventListener("sessionend",ec),ui.stop()};function re(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function pe(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let b=at.autoReset,U=ye.enabled,H=ye.autoUpdate,G=ye.needsUpdate,F=ye.type;D(),at.autoReset=b,ye.enabled=U,ye.autoUpdate=H,ye.needsUpdate=G,ye.type=F}function Q(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function J(b){let U=b.target;U.removeEventListener("dispose",J),ve(U)}function ve(b){Le(b),xe.remove(b)}function Le(b){let U=xe.get(b).programs;U!==void 0&&(U.forEach(function(H){Y.releaseProgram(H)}),b.isShaderMaterial&&Y.releaseShaderCache(b))}this.renderBufferDirect=function(b,U,H,G,F,j){U===null&&(U=Me);let he=F.isMesh&&F.matrixWorld.determinant()<0,ge=Xu(b,U,H,G,F);_e.setMaterial(G,he);let de=H.index,Re=1;if(G.wireframe===!0){if(de=_.getWireframeAttribute(H),de===void 0)return;Re=2}let De=H.drawRange,Te=H.attributes.position,We=De.start*Re,et=(De.start+De.count)*Re;j!==null&&(We=Math.max(We,j.start*Re),et=Math.min(et,(j.start+j.count)*Re)),de!==null?(We=Math.max(We,0),et=Math.min(et,de.count)):Te!=null&&(We=Math.max(We,0),et=Math.min(et,Te.count));let dt=et-We;if(dt<0||dt===1/0)return;le.setup(F,G,ge,H,de);let it,tt=fe;if(de!==null&&(it=C.get(de),tt=Ie,tt.setIndex(it)),F.isMesh)G.wireframe===!0?(_e.setLineWidth(G.wireframeLinewidth*vt()),tt.setMode(P.LINES)):tt.setMode(P.TRIANGLES);else if(F.isLine){let Ae=G.linewidth;Ae===void 0&&(Ae=1),_e.setLineWidth(Ae*vt()),F.isLineSegments?tt.setMode(P.LINES):F.isLineLoop?tt.setMode(P.LINE_LOOP):tt.setMode(P.LINE_STRIP)}else F.isPoints?tt.setMode(P.POINTS):F.isSprite&&tt.setMode(P.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)ir("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),tt.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(Ne.get("WEBGL_multi_draw"))tt.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let Ae=F._multiDrawStarts,ct=F._multiDrawCounts,Ye=F._multiDrawCount,Gt=de?C.get(de).bytesPerElement:1,Oi=xe.get(G).currentProgram.getUniforms();for(let Wt=0;Wt<Ye;Wt++)Oi.setValue(P,"_gl_DrawID",Wt),tt.render(Ae[Wt]/Gt,ct[Wt])}else if(F.isInstancedMesh)tt.renderInstances(We,dt,F.count);else if(H.isInstancedBufferGeometry){let Ae=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,ct=Math.min(H.instanceCount,Ae);tt.renderInstances(We,dt,ct)}else tt.render(We,dt)};function nt(b,U,H){b.transparent===!0&&b.side===xt&&b.forceSinglePass===!1?(b.side=Tt,b.needsUpdate=!0,xs(b,U,H),b.side=Dn,b.needsUpdate=!0,xs(b,U,H),b.side=xt):xs(b,U,H)}this.compile=function(b,U,H=null){H===null&&(H=b),f=we.get(H),f.init(U),w.push(f),H.traverseVisible(function(F){F.isLight&&F.layers.test(U.layers)&&(f.pushLight(F),F.castShadow&&f.pushShadow(F))}),b!==H&&b.traverseVisible(function(F){F.isLight&&F.layers.test(U.layers)&&(f.pushLight(F),F.castShadow&&f.pushShadow(F))}),f.setupLights();let G=new Set;return b.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let j=F.material;if(j)if(Array.isArray(j))for(let he=0;he<j.length;he++){let ge=j[he];nt(ge,H,F),G.add(ge)}else nt(j,H,F),G.add(j)}),f=w.pop(),G},this.compileAsync=function(b,U,H=null){let G=this.compile(b,U,H);return new Promise(F=>{function j(){if(G.forEach(function(he){xe.get(he).currentProgram.isReady()&&G.delete(he)}),G.size===0){F(b);return}setTimeout(j,10)}Ne.get("KHR_parallel_shader_compile")!==null?j():setTimeout(j,10)})};let $e=null;function Tn(b){$e&&$e(b)}function pn(){ui.stop()}function ec(){ui.start()}let ui=new Wh;ui.setAnimationLoop(Tn),typeof self<"u"&&ui.setContext(self),this.setAnimationLoop=function(b){$e=b,ne.setAnimationLoop(b),b===null?ui.stop():ui.start()},ne.addEventListener("sessionstart",pn),ne.addEventListener("sessionend",ec),this.render=function(b,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(U),U=ne.getCamera()),b.isScene===!0&&b.onBeforeRender(S,b,U,R),f=we.get(b,w.length),f.init(U),w.push(f),$.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),Ge.setFromProjectionMatrix($,ln,U.reversedDepth),k=this.localClippingEnabled,Ee=ie.init(this.clippingPlanes,k),m=q.get(b,A.length),m.init(),A.push(m),ne.enabled===!0&&ne.isPresenting===!0){let j=S.xr.getDepthSensingMesh();j!==null&&Sa(j,U,-1/0,S.sortObjects)}Sa(b,U,0,S.sortObjects),m.finish(),S.sortObjects===!0&&m.sort(ee,ce),Ve=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,Ve&&Se.addToRenderList(m,b),this.info.render.frame++,Ee===!0&&ie.beginShadows();let H=f.state.shadowsArray;ye.render(H,b,U),Ee===!0&&ie.endShadows(),this.info.autoReset===!0&&this.info.reset();let G=m.opaque,F=m.transmissive;if(f.setupLights(),U.isArrayCamera){let j=U.cameras;if(F.length>0)for(let he=0,ge=j.length;he<ge;he++){let de=j[he];nc(G,F,b,de)}Ve&&Se.render(b);for(let he=0,ge=j.length;he<ge;he++){let de=j[he];tc(m,b,de,de.viewport)}}else F.length>0&&nc(G,F,b,U),Ve&&Se.render(b),tc(m,b,U);R!==null&&E===0&&(ze.updateMultisampleRenderTarget(R),ze.updateRenderTargetMipmap(R)),b.isScene===!0&&b.onAfterRender(S,b,U),le.resetDefaultState(),x=-1,v=null,w.pop(),w.length>0?(f=w[w.length-1],Ee===!0&&ie.setGlobalState(S.clippingPlanes,f.state.camera)):f=null,A.pop(),A.length>0?m=A[A.length-1]:m=null};function Sa(b,U,H,G){if(b.visible===!1)return;if(b.layers.test(U.layers)){if(b.isGroup)H=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(U);else if(b.isLight)f.pushLight(b),b.castShadow&&f.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||Ge.intersectsSprite(b)){G&&Ce.setFromMatrixPosition(b.matrixWorld).applyMatrix4($);let he=B.update(b),ge=b.material;ge.visible&&m.push(b,he,ge,H,Ce.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||Ge.intersectsObject(b))){let he=B.update(b),ge=b.material;if(G&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Ce.copy(b.boundingSphere.center)):(he.boundingSphere===null&&he.computeBoundingSphere(),Ce.copy(he.boundingSphere.center)),Ce.applyMatrix4(b.matrixWorld).applyMatrix4($)),Array.isArray(ge)){let de=he.groups;for(let Re=0,De=de.length;Re<De;Re++){let Te=de[Re],We=ge[Te.materialIndex];We&&We.visible&&m.push(b,he,We,H,Ce.z,Te)}}else ge.visible&&m.push(b,he,ge,H,Ce.z,null)}}let j=b.children;for(let he=0,ge=j.length;he<ge;he++)Sa(j[he],U,H,G)}function tc(b,U,H,G){let F=b.opaque,j=b.transmissive,he=b.transparent;f.setupLightsView(H),Ee===!0&&ie.setGlobalState(S.clippingPlanes,H),G&&_e.viewport(I.copy(G)),F.length>0&&_s(F,U,H),j.length>0&&_s(j,U,H),he.length>0&&_s(he,U,H),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function nc(b,U,H,G){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[G.id]===void 0&&(f.state.transmissionRenderTarget[G.id]=new zt(1,1,{generateMipmaps:!0,type:Ne.has("EXT_color_buffer_half_float")||Ne.has("EXT_color_buffer_float")?cr:yn,minFilter:ni,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:qe.workingColorSpace}));let j=f.state.transmissionRenderTarget[G.id],he=G.viewport||I;j.setSize(he.z*S.transmissionResolutionScale,he.w*S.transmissionResolutionScale);let ge=S.getRenderTarget(),de=S.getActiveCubeFace(),Re=S.getActiveMipmapLevel();S.setRenderTarget(j),S.getClearColor(V),W=S.getClearAlpha(),W<1&&S.setClearColor(16777215,.5),S.clear(),Ve&&Se.render(H);let De=S.toneMapping;S.toneMapping=On;let Te=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),f.setupLightsView(G),Ee===!0&&ie.setGlobalState(S.clippingPlanes,G),_s(b,H,G),ze.updateMultisampleRenderTarget(j),ze.updateRenderTargetMipmap(j),Ne.has("WEBGL_multisampled_render_to_texture")===!1){let We=!1;for(let et=0,dt=U.length;et<dt;et++){let it=U[et],tt=it.object,Ae=it.geometry,ct=it.material,Ye=it.group;if(ct.side===xt&&tt.layers.test(G.layers)){let Gt=ct.side;ct.side=Tt,ct.needsUpdate=!0,ic(tt,H,G,Ae,ct,Ye),ct.side=Gt,ct.needsUpdate=!0,We=!0}}We===!0&&(ze.updateMultisampleRenderTarget(j),ze.updateRenderTargetMipmap(j))}S.setRenderTarget(ge,de,Re),S.setClearColor(V,W),Te!==void 0&&(G.viewport=Te),S.toneMapping=De}function _s(b,U,H){let G=U.isScene===!0?U.overrideMaterial:null;for(let F=0,j=b.length;F<j;F++){let he=b[F],ge=he.object,de=he.geometry,Re=he.group,De=he.material;De.allowOverride===!0&&G!==null&&(De=G),ge.layers.test(H.layers)&&ic(ge,U,H,de,De,Re)}}function ic(b,U,H,G,F,j){b.onBeforeRender(S,U,H,G,F,j),b.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),F.onBeforeRender(S,U,H,G,b,j),F.transparent===!0&&F.side===xt&&F.forceSinglePass===!1?(F.side=Tt,F.needsUpdate=!0,S.renderBufferDirect(H,U,G,F,b,j),F.side=Dn,F.needsUpdate=!0,S.renderBufferDirect(H,U,G,F,b,j),F.side=xt):S.renderBufferDirect(H,U,G,F,b,j),b.onAfterRender(S,U,H,G,F,j)}function xs(b,U,H){U.isScene!==!0&&(U=Me);let G=xe.get(b),F=f.state.lights,j=f.state.shadowsArray,he=F.state.version,ge=Y.getParameters(b,F.state,j,U,H),de=Y.getProgramCacheKey(ge),Re=G.programs;G.environment=b.isMeshStandardMaterial?U.environment:null,G.fog=U.fog,G.envMap=(b.isMeshStandardMaterial?pt:St).get(b.envMap||G.environment),G.envMapRotation=G.environment!==null&&b.envMap===null?U.environmentRotation:b.envMapRotation,Re===void 0&&(b.addEventListener("dispose",J),Re=new Map,G.programs=Re);let De=Re.get(de);if(De!==void 0){if(G.currentProgram===De&&G.lightsStateVersion===he)return sc(b,ge),De}else ge.uniforms=Y.getUniforms(b),b.onBeforeCompile(ge,S),De=Y.acquireProgram(ge,de),Re.set(de,De),G.uniforms=ge.uniforms;let Te=G.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Te.clippingPlanes=ie.uniform),sc(b,ge),G.needsLights=Yu(b),G.lightsStateVersion=he,G.needsLights&&(Te.ambientLightColor.value=F.state.ambient,Te.lightProbe.value=F.state.probe,Te.directionalLights.value=F.state.directional,Te.directionalLightShadows.value=F.state.directionalShadow,Te.spotLights.value=F.state.spot,Te.spotLightShadows.value=F.state.spotShadow,Te.rectAreaLights.value=F.state.rectArea,Te.ltc_1.value=F.state.rectAreaLTC1,Te.ltc_2.value=F.state.rectAreaLTC2,Te.pointLights.value=F.state.point,Te.pointLightShadows.value=F.state.pointShadow,Te.hemisphereLights.value=F.state.hemi,Te.directionalShadowMap.value=F.state.directionalShadowMap,Te.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Te.spotShadowMap.value=F.state.spotShadowMap,Te.spotLightMatrix.value=F.state.spotLightMatrix,Te.spotLightMap.value=F.state.spotLightMap,Te.pointShadowMap.value=F.state.pointShadowMap,Te.pointShadowMatrix.value=F.state.pointShadowMatrix),G.currentProgram=De,G.uniformsList=null,De}function rc(b){if(b.uniformsList===null){let U=b.currentProgram.getUniforms();b.uniformsList=gr.seqWithValue(U.seq,b.uniforms)}return b.uniformsList}function sc(b,U){let H=xe.get(b);H.outputColorSpace=U.outputColorSpace,H.batching=U.batching,H.batchingColor=U.batchingColor,H.instancing=U.instancing,H.instancingColor=U.instancingColor,H.instancingMorph=U.instancingMorph,H.skinning=U.skinning,H.morphTargets=U.morphTargets,H.morphNormals=U.morphNormals,H.morphColors=U.morphColors,H.morphTargetsCount=U.morphTargetsCount,H.numClippingPlanes=U.numClippingPlanes,H.numIntersection=U.numClipIntersection,H.vertexAlphas=U.vertexAlphas,H.vertexTangents=U.vertexTangents,H.toneMapping=U.toneMapping}function Xu(b,U,H,G,F){U.isScene!==!0&&(U=Me),ze.resetTextureUnits();let j=U.fog,he=G.isMeshStandardMaterial?U.environment:null,ge=R===null?S.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Si,de=(G.isMeshStandardMaterial?pt:St).get(G.envMap||he),Re=G.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,De=!!H.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Te=!!H.morphAttributes.position,We=!!H.morphAttributes.normal,et=!!H.morphAttributes.color,dt=On;G.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(dt=S.toneMapping);let it=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,tt=it!==void 0?it.length:0,Ae=xe.get(G),ct=f.state.lights;if(Ee===!0&&(k===!0||b!==v)){let Ut=b===v&&G.id===x;ie.setState(G,b,Ut)}let Ye=!1;G.version===Ae.__version?(Ae.needsLights&&Ae.lightsStateVersion!==ct.state.version||Ae.outputColorSpace!==ge||F.isBatchedMesh&&Ae.batching===!1||!F.isBatchedMesh&&Ae.batching===!0||F.isBatchedMesh&&Ae.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Ae.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Ae.instancing===!1||!F.isInstancedMesh&&Ae.instancing===!0||F.isSkinnedMesh&&Ae.skinning===!1||!F.isSkinnedMesh&&Ae.skinning===!0||F.isInstancedMesh&&Ae.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Ae.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Ae.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Ae.instancingMorph===!1&&F.morphTexture!==null||Ae.envMap!==de||G.fog===!0&&Ae.fog!==j||Ae.numClippingPlanes!==void 0&&(Ae.numClippingPlanes!==ie.numPlanes||Ae.numIntersection!==ie.numIntersection)||Ae.vertexAlphas!==Re||Ae.vertexTangents!==De||Ae.morphTargets!==Te||Ae.morphNormals!==We||Ae.morphColors!==et||Ae.toneMapping!==dt||Ae.morphTargetsCount!==tt)&&(Ye=!0):(Ye=!0,Ae.__version=G.version);let Gt=Ae.currentProgram;Ye===!0&&(Gt=xs(G,U,F));let Oi=!1,Wt=!1,Tr=!1,ht=Gt.getUniforms(),Kt=Ae.uniforms;if(_e.useProgram(Gt.program)&&(Oi=!0,Wt=!0,Tr=!0),G.id!==x&&(x=G.id,Wt=!0),Oi||v!==b){_e.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),ht.setValue(P,"projectionMatrix",b.projectionMatrix),ht.setValue(P,"viewMatrix",b.matrixWorldInverse);let Ot=ht.map.cameraPosition;Ot!==void 0&&Ot.setValue(P,ue.setFromMatrixPosition(b.matrixWorld)),Pe.logarithmicDepthBuffer&&ht.setValue(P,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&ht.setValue(P,"isOrthographic",b.isOrthographicCamera===!0),v!==b&&(v=b,Wt=!0,Tr=!0)}if(F.isSkinnedMesh){ht.setOptional(P,F,"bindMatrix"),ht.setOptional(P,F,"bindMatrixInverse");let Ut=F.skeleton;Ut&&(Ut.boneTexture===null&&Ut.computeBoneTexture(),ht.setValue(P,"boneTexture",Ut.boneTexture,ze))}F.isBatchedMesh&&(ht.setOptional(P,F,"batchingTexture"),ht.setValue(P,"batchingTexture",F._matricesTexture,ze),ht.setOptional(P,F,"batchingIdTexture"),ht.setValue(P,"batchingIdTexture",F._indirectTexture,ze),ht.setOptional(P,F,"batchingColorTexture"),F._colorsTexture!==null&&ht.setValue(P,"batchingColorTexture",F._colorsTexture,ze));let Qt=H.morphAttributes;if((Qt.position!==void 0||Qt.normal!==void 0||Qt.color!==void 0)&&te.update(F,H,Gt),(Wt||Ae.receiveShadow!==F.receiveShadow)&&(Ae.receiveShadow=F.receiveShadow,ht.setValue(P,"receiveShadow",F.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(Kt.envMap.value=de,Kt.flipEnvMap.value=de.isCubeTexture&&de.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&U.environment!==null&&(Kt.envMapIntensity.value=U.environmentIntensity),Wt&&(ht.setValue(P,"toneMappingExposure",S.toneMappingExposure),Ae.needsLights&&qu(Kt,Tr),j&&G.fog===!0&&K.refreshFogUniforms(Kt,j),K.refreshMaterialUniforms(Kt,G,z,Z,f.state.transmissionRenderTarget[b.id]),gr.upload(P,rc(Ae),Kt,ze)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(gr.upload(P,rc(Ae),Kt,ze),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&ht.setValue(P,"center",F.center),ht.setValue(P,"modelViewMatrix",F.modelViewMatrix),ht.setValue(P,"normalMatrix",F.normalMatrix),ht.setValue(P,"modelMatrix",F.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){let Ut=G.uniformsGroups;for(let Ot=0,ba=Ut.length;Ot<ba;Ot++){let fi=Ut[Ot];Oe.update(fi,Gt),Oe.bind(fi,Gt)}}return Gt}function qu(b,U){b.ambientLightColor.needsUpdate=U,b.lightProbe.needsUpdate=U,b.directionalLights.needsUpdate=U,b.directionalLightShadows.needsUpdate=U,b.pointLights.needsUpdate=U,b.pointLightShadows.needsUpdate=U,b.spotLights.needsUpdate=U,b.spotLightShadows.needsUpdate=U,b.rectAreaLights.needsUpdate=U,b.hemisphereLights.needsUpdate=U}function Yu(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(b,U,H){let G=xe.get(b);G.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),xe.get(b.texture).__webglTexture=U,xe.get(b.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:H,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,U){let H=xe.get(b);H.__webglFramebuffer=U,H.__useDefaultFramebuffer=U===void 0};let Zu=P.createFramebuffer();this.setRenderTarget=function(b,U=0,H=0){R=b,M=U,E=H;let G=!0,F=null,j=!1,he=!1;if(b){let de=xe.get(b);if(de.__useDefaultFramebuffer!==void 0)_e.bindFramebuffer(P.FRAMEBUFFER,null),G=!1;else if(de.__webglFramebuffer===void 0)ze.setupRenderTarget(b);else if(de.__hasExternalTextures)ze.rebindTextures(b,xe.get(b.texture).__webglTexture,xe.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Te=b.depthTexture;if(de.__boundDepthTexture!==Te){if(Te!==null&&xe.has(Te)&&(b.width!==Te.image.width||b.height!==Te.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ze.setupDepthRenderbuffer(b)}}let Re=b.texture;(Re.isData3DTexture||Re.isDataArrayTexture||Re.isCompressedArrayTexture)&&(he=!0);let De=xe.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(De[U])?F=De[U][H]:F=De[U],j=!0):b.samples>0&&ze.useMultisampledRTT(b)===!1?F=xe.get(b).__webglMultisampledFramebuffer:Array.isArray(De)?F=De[H]:F=De,I.copy(b.viewport),L.copy(b.scissor),N=b.scissorTest}else I.copy(se).multiplyScalar(z).floor(),L.copy(me).multiplyScalar(z).floor(),N=Ue;if(H!==0&&(F=Zu),_e.bindFramebuffer(P.FRAMEBUFFER,F)&&G&&_e.drawBuffers(b,F),_e.viewport(I),_e.scissor(L),_e.setScissorTest(N),j){let de=xe.get(b.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+U,de.__webglTexture,H)}else if(he){let de=U;for(let Re=0;Re<b.textures.length;Re++){let De=xe.get(b.textures[Re]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Re,De.__webglTexture,H,de)}}else if(b!==null&&H!==0){let de=xe.get(b.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,de.__webglTexture,H)}x=-1},this.readRenderTargetPixels=function(b,U,H,G,F,j,he,ge=0){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let de=xe.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&he!==void 0&&(de=de[he]),de){_e.bindFramebuffer(P.FRAMEBUFFER,de);try{let Re=b.textures[ge],De=Re.format,Te=Re.type;if(!Pe.textureFormatReadable(De)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Pe.textureTypeReadable(Te)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=b.width-G&&H>=0&&H<=b.height-F&&(b.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+ge),P.readPixels(U,H,G,F,be.convert(De),be.convert(Te),j))}finally{let Re=R!==null?xe.get(R).__webglFramebuffer:null;_e.bindFramebuffer(P.FRAMEBUFFER,Re)}}},this.readRenderTargetPixelsAsync=async function(b,U,H,G,F,j,he,ge=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let de=xe.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&he!==void 0&&(de=de[he]),de)if(U>=0&&U<=b.width-G&&H>=0&&H<=b.height-F){_e.bindFramebuffer(P.FRAMEBUFFER,de);let Re=b.textures[ge],De=Re.format,Te=Re.type;if(!Pe.textureFormatReadable(De))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Pe.textureTypeReadable(Te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let We=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,We),P.bufferData(P.PIXEL_PACK_BUFFER,j.byteLength,P.STREAM_READ),b.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+ge),P.readPixels(U,H,G,F,be.convert(De),be.convert(Te),0);let et=R!==null?xe.get(R).__webglFramebuffer:null;_e.bindFramebuffer(P.FRAMEBUFFER,et);let dt=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await vh(P,dt,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,We),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,j),P.deleteBuffer(We),P.deleteSync(dt),j}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,U=null,H=0){let G=Math.pow(2,-H),F=Math.floor(b.image.width*G),j=Math.floor(b.image.height*G),he=U!==null?U.x:0,ge=U!==null?U.y:0;ze.setTexture2D(b,0),P.copyTexSubImage2D(P.TEXTURE_2D,H,0,0,he,ge,F,j),_e.unbindTexture()};let Ju=P.createFramebuffer(),$u=P.createFramebuffer();this.copyTextureToTexture=function(b,U,H=null,G=null,F=0,j=null){j===null&&(F!==0?(ir("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),j=F,F=0):j=0);let he,ge,de,Re,De,Te,We,et,dt,it=b.isCompressedTexture?b.mipmaps[j]:b.image;if(H!==null)he=H.max.x-H.min.x,ge=H.max.y-H.min.y,de=H.isBox3?H.max.z-H.min.z:1,Re=H.min.x,De=H.min.y,Te=H.isBox3?H.min.z:0;else{let Qt=Math.pow(2,-F);he=Math.floor(it.width*Qt),ge=Math.floor(it.height*Qt),b.isDataArrayTexture?de=it.depth:b.isData3DTexture?de=Math.floor(it.depth*Qt):de=1,Re=0,De=0,Te=0}G!==null?(We=G.x,et=G.y,dt=G.z):(We=0,et=0,dt=0);let tt=be.convert(U.format),Ae=be.convert(U.type),ct;U.isData3DTexture?(ze.setTexture3D(U,0),ct=P.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(ze.setTexture2DArray(U,0),ct=P.TEXTURE_2D_ARRAY):(ze.setTexture2D(U,0),ct=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,U.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,U.unpackAlignment);let Ye=P.getParameter(P.UNPACK_ROW_LENGTH),Gt=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Oi=P.getParameter(P.UNPACK_SKIP_PIXELS),Wt=P.getParameter(P.UNPACK_SKIP_ROWS),Tr=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,it.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,it.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Re),P.pixelStorei(P.UNPACK_SKIP_ROWS,De),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Te);let ht=b.isDataArrayTexture||b.isData3DTexture,Kt=U.isDataArrayTexture||U.isData3DTexture;if(b.isDepthTexture){let Qt=xe.get(b),Ut=xe.get(U),Ot=xe.get(Qt.__renderTarget),ba=xe.get(Ut.__renderTarget);_e.bindFramebuffer(P.READ_FRAMEBUFFER,Ot.__webglFramebuffer),_e.bindFramebuffer(P.DRAW_FRAMEBUFFER,ba.__webglFramebuffer);for(let fi=0;fi<de;fi++)ht&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,xe.get(b).__webglTexture,F,Te+fi),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,xe.get(U).__webglTexture,j,dt+fi)),P.blitFramebuffer(Re,De,he,ge,We,et,he,ge,P.DEPTH_BUFFER_BIT,P.NEAREST);_e.bindFramebuffer(P.READ_FRAMEBUFFER,null),_e.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(F!==0||b.isRenderTargetTexture||xe.has(b)){let Qt=xe.get(b),Ut=xe.get(U);_e.bindFramebuffer(P.READ_FRAMEBUFFER,Ju),_e.bindFramebuffer(P.DRAW_FRAMEBUFFER,$u);for(let Ot=0;Ot<de;Ot++)ht?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Qt.__webglTexture,F,Te+Ot):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Qt.__webglTexture,F),Kt?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ut.__webglTexture,j,dt+Ot):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Ut.__webglTexture,j),F!==0?P.blitFramebuffer(Re,De,he,ge,We,et,he,ge,P.COLOR_BUFFER_BIT,P.NEAREST):Kt?P.copyTexSubImage3D(ct,j,We,et,dt+Ot,Re,De,he,ge):P.copyTexSubImage2D(ct,j,We,et,Re,De,he,ge);_e.bindFramebuffer(P.READ_FRAMEBUFFER,null),_e.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Kt?b.isDataTexture||b.isData3DTexture?P.texSubImage3D(ct,j,We,et,dt,he,ge,de,tt,Ae,it.data):U.isCompressedArrayTexture?P.compressedTexSubImage3D(ct,j,We,et,dt,he,ge,de,tt,it.data):P.texSubImage3D(ct,j,We,et,dt,he,ge,de,tt,Ae,it):b.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,j,We,et,he,ge,tt,Ae,it.data):b.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,j,We,et,it.width,it.height,tt,it.data):P.texSubImage2D(P.TEXTURE_2D,j,We,et,he,ge,tt,Ae,it);P.pixelStorei(P.UNPACK_ROW_LENGTH,Ye),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Gt),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Oi),P.pixelStorei(P.UNPACK_SKIP_ROWS,Wt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Tr),j===0&&U.generateMipmaps&&P.generateMipmap(ct),_e.unbindTexture()},this.initRenderTarget=function(b){xe.get(b).__webglFramebuffer===void 0&&ze.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?ze.setTextureCube(b,0):b.isData3DTexture?ze.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?ze.setTexture2DArray(b,0):ze.setTexture2D(b,0),_e.unbindTexture()},this.resetState=function(){M=0,E=0,R=null,_e.reset(),le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=qe._getUnpackColorSpace()}}});var la,Jh=_t(()=>{la={shades:[[-73.5303,90.7136,57.6765],[-71.2093,89.3736,57.6765],[-69.369,88.3111,57.6765],[-67.0481,86.9711,57.6765],[-65.2078,85.9086,57.6765],[-62.8868,84.5686,57.6765],[-61.0465,83.5061,57.6765],[-58.7256,82.1661,57.6765],[-56.8853,81.1036,57.6765],[-54.5643,79.7636,57.6765],[-68.2193,94.5524,57.6765],[-70.5403,95.8924,57.6765],[-66.379,93.4899,57.6765],[-64.0581,92.1499,57.6765],[-59.8968,89.7474,57.6765],[-62.2178,91.0874,57.6765],[-58.0565,88.6849,57.6765],[-55.7356,87.3449,57.6765],[-51.5743,84.9424,57.6765],[-53.8953,86.2824,57.6765]],flames:[[82.21,-132.41,56.9197],[83.878,-132.41,56.9197],[85.546,-132.41,56.9197],[87.214,-132.41,56.9197],[88.882,-132.41,56.9197],[90.55,-132.41,56.9197],[92.218,-132.41,56.9197],[93.886,-132.41,56.9197],[95.554,-132.41,56.9197],[97.222,-132.41,56.9197],[98.89,-132.41,56.9197],[95.1653,-103.4151,62.6858],[95.0116,-80.6968,67.8867],[99.7015,-92.0984,63.5361],[91.4538,-101.2009,70.2256],[97.1715,-129.6402,70.6106],[98.6026,-116.924,67.9624],[85.2763,-104.3276,69.0892],[80.7288,-114.1694,67.5104],[94.2725,-88.1368,68.2777],[83.8578,-124.3725,65.0916],[79.5879,-120.059,67.0815],[81.9508,-82.2941,61.6347],[79.9034,-110.412,65.6203],[91.1279,-107.4872,67.519],[97.0403,-89.1387,65.1358],[88.1149,-80.0209,67.4989],[96.7479,-114.1223,69.4422],[79.8174,-117.5156,63.8425],[83.2963,-123.7538,65.2706],[93.6251,-121.499,62.4986],[80.6808,-80.1857,65.3897],[91.5367,-113.9108,64.1834],[98.6638,-85.1962,61.746],[82.2908,-103.2454,66.7452],[95.153,-109.9829,66.5721],[85.5711,-86.3629,67.8422],[99.0735,-80.5514,61.999],[84.5521,-85.3882,63.9208],[94.2006,-111.4429,65.0763],[84.9801,-91.7886,65.9861],[84.7499,-113.2895,68.9029],[99.7653,-114.5378,63.285],[84.0815,-113.9982,63.3352],[91.6502,-114.2387,69.8474],[81.3189,-102.3088,65.1197],[85.4976,-79.5967,65.4382],[94.879,-86.1172,70.1665],[83.419,-80.6651,66.1704],[97.1869,-123.4818,67.6322],[98.0749,-92.6338,62.5145],[95.3705,-102.0779,66.8652],[81.733,-118.0669,63.8546],[85.3599,-117.3661,63.614],[95.7793,-106.7181,66.7676],[84.4715,-104.0232,67.4714],[99.8309,-130.0448,61.8403],[86.0695,-105.1438,69.1567],[93.0609,-103.6624,64.738],[98.841,-78.5619,68.5363],[79.6932,-86.7127,66.5334],[87.0674,-100.9876,68.4422],[87.056,-116.2456,63.2396],[90.32,-93.5288,65.4871],[88.422,-129.6943,70.1517],[89.8511,-126.1552,64.4502],[86.6049,-98.0833,62.7281],[88.8499,-107.7759,68.5326],[91.658,-110.0273,68.547],[84.0728,-99.0817,62.015],[83.4371,-117.6631,68.2425],[99.9962,-88.6617,66.2221],[94.5223,-77.9505,64.0939],[81.7754,-118.7193,66.0234],[97.4266,-109.6021,62.5329],[88.8538,-92.9944,68.0444],[95.3396,-113.5949,63.363],[88.6711,-122.3639,63.4985],[87.5448,-129.7697,65.0772],[83.465,-109.4877,66.2057],[84.3721,-119.778,62.7072],[89.2233,-90.0338,62.0938],[94.6401,-109.322,67.876],[90.7999,-106.424,66.1584],[90.8575,-96.5437,63.2003],[84.9485,-87.3971,68.6361],[83.1237,-111.0282,62.6405],[95.0111,-100.161,62.3185],[87.4833,-94.1084,69.2743],[87.9859,-83.9979,67.1891],[82.775,-122.0257,68.1368],[97.1687,-91.7484,68.0877],[86.3358,-106.0381,64.8428],[94.8711,-114.0054,66.6645],[93.6299,-95.9761,66.4919],[98.8535,-113.0468,65.5151],[91.5166,-77.901,63.369],[100.1363,-123.4395,64.0211],[83.2202,-126.1379,64.1149],[89.5491,-82.6341,63.9101],[86.1918,-129.77,63.6836],[98.5982,-122.6033,63.7461],[96.6494,-122.4493,65.2504],[88.0073,-120.9194,69.0478],[80.7656,-77.6267,63.9207],[82.2915,-118.4331,62.4201],[97.4392,-115.8502,67.3077],[97.2895,-86.9926,67.8169],[96.5366,-120.3834,61.5916],[81.6281,-129.1891,66.4801],[95.2483,-92.2952,69.0252],[87.3665,-93.4935,69.583],[87.6728,-82.4889,63.8629],[96.7884,-102.435,63.3265],[96.369,-85.2905,68.8798],[100.0227,-117.4013,61.6441],[92.3413,-104.417,64.5825],[82.7696,-103.4479,68.5217],[94.7616,-78.4212,67.7623],[93.8182,-98.463,66.2081],[99.0005,-121.2993,64.6497],[82.5771,-96.3969,62.7541],[95.1855,-122.045,64.8171],[98.4466,-85.4673,66.0257],[90.0925,-82.5049,70.6855],[88.0311,-111.4385,63.8778],[80.5736,-125.0597,63.0915],[95.6722,-116.2295,68.3555],[90.4302,-77.4159,69.5123],[93.523,-95.9098,61.8951],[94.6696,-111.941,65.5175],[81.0579,-95.7681,66.6479],[85.0485,-87.8552,67.8005],[86.8316,-79.8731,65.2226],[93.6465,-93.8279,68.4741],[81.7,-114.0162,64.5985],[94.2922,-94.5679,67.1758],[95.2649,-117.0255,70.3762],[92.4098,-126.7192,61.6992],[97.1729,-91.9396,68.7771],[83.2407,-104.0957,63.9598],[89.8432,-86.3454,68.9028],[91.7346,-92.0925,66.9545],[93.3608,-86.9918,66.802],[99.94,-114.6727,67.6528],[89.367,-106.4952,62.5604],[98.71,-102.5425,66.0493],[92.2517,-98.3409,70.535],[84.6346,-124.0233,64.9187],[86.0608,-78.3597,65.7394],[82.531,-113.8533,67.1974],[80.7943,-99.3489,65.7764],[85.2577,-92.2039,66.5494],[96.6072,-104.9694,63.9154],[83.2343,-78.0303,61.7657],[93.6746,-83.4802,70.5206],[83.0369,-125.9215,65.6566],[87.6619,-124.7842,63.709],[95.6502,-83.8824,69.1658],[98.9232,-118.9466,66.9792],[93.5704,-126.2755,67.9337],[97.0941,-109.9027,64.4486],[95.1051,-95.6366,69.398],[86.8008,-85.3595,64.8858],[84.7271,-123.3581,70.5362],[80.3869,-122.2178,66.2969],[84.5675,-90.4184,65.8832],[82.3642,-110.1479,69.3471],[97.4661,-119.2263,70.4856],[81.8795,-111.8573,66.7538],[98.6906,-85.7353,62.8481],[86.1908,-125.5475,69.7027],[80.3584,-121.8461,67.8102],[98.0727,-103.791,63.6243],[95.6211,-92.2724,64.0966],[95.4029,-100.7841,68.6798],[94.627,-108.5023,67.1375],[98.5067,-119.0594,64.6304],[90.8679,-84.2596,65.3442],[92.6639,-86.0259,65.1536],[85.0374,-116.9146,64.4094],[90.2518,-77.7259,67.4626],[84.6243,-119.4048,68.3081],[86.4175,-83.3185,69.5608],[94.9891,-102.669,70.7812],[98.0082,-78.7817,66.4225],[91.7453,-93.6174,63.3507],[93.6053,-109.9658,68.1459],[96.1995,-93.172,66.0022],[95.4041,-89.8797,70.7897],[100.1974,-115.4788,63.8045],[85.7039,-79.2123,65.2788],[82.3121,-86.449,63.1947],[98.3574,-116.3921,65.0035],[88.4257,-122.3381,62.5268],[88.5244,-84.6018,62.4525],[80.1813,-95.4879,65.2378],[95.7575,-107.3761,66.4213],[82.2045,-90.0932,62.5166],[83.425,-117.2819,67.846],[91.0962,-80.4226,70.3816],[96.8399,-98.2145,67.0243],[84.5108,-102.8304,68.1605],[84.0089,-97.4821,62.7853],[85.2466,-107.1204,68.9337],[98.2156,-113.8487,63.731],[90.4821,-110.7735,63.632],[92.9255,-106.7358,62.1368],[80.0403,-109.1336,65.7957],[84.6215,-108.5237,69.8788],[86.5385,-110.6942,64.7318],[90.9887,-111.7877,69.7747],[88.5051,-108.4425,68.2778],[93.7674,-121.21,70.6063],[99.3701,-124.25,67.6845],[93.2055,-121.5326,64.0272],[90.2487,-119.4757,68.0067],[83.074,-94.5218,64.5288],[82.4287,-93.0532,69.7069],[94.6346,-92.1124,69.6272],[89.5086,-118.9019,62.8233],[94.4337,-129.2964,69.016],[99.6011,-123.7172,64.493],[82.4991,-89.8043,64.9671],[79.8824,-118.5262,66.9478],[92.0735,-115.3725,62.4548],[81.8542,-78.7366,63.8184],[92.6958,-119.0914,63.4402],[82.6149,-111.5742,66.8555],[96.8462,-102.8901,63.9551],[82.8574,-120.83,66.7792],[97.5786,-87.4646,67.0182],[92.1175,-110.2645,70.4843],[86.2112,-97.4777,63.9617],[95.5026,-116.632,62.5909],[95.0157,-82.0009,70.5547],[79.5984,-86.5874,64.7297],[83.7299,-101.5616,69.2338],[85.107,-125.0756,69.071],[99.3344,-84.8169,66.8497],[86.1776,-108.8728,63.7752],[93.7202,-89.4915,68.9716],[93.1334,-85.1519,69.0524],[91.406,-80.3921,69.8724],[88.8081,-108.1013,70.6083],[91.3124,-95.7103,63.6225],[81.5722,-84.6109,66.7113],[99.82,-123.2871,63.8312],[88.7063,-125.3387,61.5729],[85.0191,-91.3055,64.6542],[93.8711,-110.5701,70.3072],[89.8845,-118.7909,70.0627],[91.2689,-107.9647,61.6071],[83.992,-86.7731,63.241],[90.354,-78.364,61.9706],[81.0113,-85.73,63.1246],[84.9985,-116.1621,69.8985],[96.2324,-105.1148,68.395],[84.2562,-85.1148,70.2956],[87.3838,-94.3844,68.2978],[86.1981,-99.2961,69.1602],[94.5929,-117.3086,68.5534],[99.0537,-105.8932,65.2194],[94.2494,-105.9201,67.1687],[95.6107,-118.1844,67.2013],[88.572,-86.145,69.052],[84.8895,-107.5329,62.8773],[83.7508,-124.6891,65.5597],[93.815,-96.1197,61.7597],[86.3924,-124.6685,68.133],[99.9651,-126.1564,64.8471],[95.2249,-77.4822,64.5727],[83.984,-92.2384,62.029],[94.6462,-110.3919,63.2638],[82.2503,-119.0556,62.3833],[85.7117,-110.5375,67.4125],[85.6253,-117.527,65.9797],[89.045,-103.6888,63.4475],[83.3435,-121.8807,64.0675],[94.8457,-129.2753,62.8734],[84.2644,-89.2438,65.7993],[95.0442,-116.3546,68.6059],[99.0294,-114.9996,65.0322],[100.3282,-98.3808,65.3775],[88.8902,-88.0507,68.9202],[96.7129,-81.0051,62.9463],[83.9794,-123.1481,65.7687],[83.2521,-119.584,70.7375],[91.1232,-99.2343,61.6475],[80.3111,-106.3681,63.2677],[99.0771,-77.8569,65.4557],[97.8389,-118.7086,62.3227],[79.7208,-80.6194,66.6128],[86.425,-112.4495,68.6156],[93.1785,-84.5267,67.6332],[88.8271,-118.7957,63.8907],[88.4489,-110.7172,68.2143],[96.6946,-122.5239,65.8944],[92.4276,-118.6999,69.2599],[90.6315,-116.3553,64.2474],[97.4948,-82.2395,69.0109],[83.5108,-114.0575,62.188],[84.866,-118.2716,61.7164],[94.9776,-128.5706,62.5604],[97.3809,-113.359,65.7447],[79.8573,-123.251,62.7745],[82.493,-79.1877,67.4355],[92.4842,-119.088,62.0891],[96.6935,-88.8141,69.4117],[95.506,-120.7252,67.8221],[79.9859,-80.3227,65.3348],[88.5073,-115.6994,70.6482],[82.4548,-108.0528,63.5556],[89.2643,-107.9307,69.5982],[98.7291,-101.1185,66.7196],[96.557,-79.7256,66.6536],[97.7977,-81.5863,68.497],[80.5805,-107.5838,62.7726],[81.6978,-97.2987,62.4232],[82.2688,-117.2133,69.7211],[83.609,-100.2432,62.0337],[79.6357,-117.5464,64.9633],[96.6216,-115.7405,62.2921],[86.6195,-88.9694,69.1698],[92.2451,-118.2273,70.6733],[85.825,-114.5826,68.3274],[95.4339,-109.8514,69.4163],[81.1585,-82.583,66.1066],[99.3116,-121.4142,61.9181],[84.0436,-104.1168,65.318],[81.3215,-123.77,55.7387],[81.3215,-113.54,55.7387],[81.3215,-103.31,55.7387],[81.3215,-93.08,55.7387],[81.3215,-82.85,55.7387],[81.3217,-120.36,55.8427],[81.3217,-110.13,55.8427],[81.3217,-99.9,55.8427],[81.3217,-89.67,55.8427],[81.3217,-116.95,55.6695],[81.3217,-106.72,55.6695],[81.3217,-96.49,55.6695],[81.3217,-86.26,55.6695],[87.1115,-123.77,55.6302],[87.1115,-113.54,55.6302],[87.1115,-103.31,55.6302],[87.1115,-93.08,55.6302],[87.1115,-82.85,55.6302],[87.1116,-120.36,55.7838],[87.1116,-110.13,55.7838],[87.1116,-99.9,55.7838],[87.1116,-89.67,55.7838],[87.112,-116.95,55.6603],[87.112,-106.72,55.6603],[87.112,-96.49,55.6603],[87.112,-86.26,55.6603],[92.8917,-123.77,55.5503],[92.8917,-113.54,55.5503],[92.8917,-103.31,55.5503],[92.8917,-93.08,55.5503],[92.8917,-82.85,55.5503],[92.8918,-120.36,55.5497],[92.8918,-110.13,55.5497],[92.8918,-99.9,55.5497],[92.8918,-89.67,55.5497],[92.8924,-116.95,55.6493],[92.8924,-106.72,55.6493],[92.8924,-96.49,55.6493],[92.8924,-86.26,55.6493],[98.6822,-123.77,55.5933],[98.6822,-113.54,55.5933],[98.6822,-103.31,55.5933],[98.6822,-93.08,55.5933],[98.6822,-82.85,55.5933],[98.6818,-120.36,55.5957],[98.6818,-110.13,55.5957],[98.6818,-99.9,55.5957],[98.6818,-89.67,55.5957],[98.6824,-116.95,55.8365],[98.6824,-106.72,55.8365],[98.6824,-96.49,55.8365],[98.6824,-86.26,55.8365],[44.6121,-65.6641,59.8758],[44.6121,-65.8891,60.0258],[44.6121,-66.1141,59.8758],[39.8522,-58.8444,59.8758],[40.0113,-59.0035,60.0258],[40.1704,-59.1626,59.8758],[31.6641,-57.3879,59.8758],[31.8891,-57.3879,60.0258],[32.1141,-57.3879,59.8758],[24.8444,-62.1478,59.8758],[25.0035,-61.9887,60.0258],[25.1626,-61.8296,59.8758],[23.3879,-70.3359,59.8758],[23.3879,-70.1109,60.0258],[23.3879,-69.8859,59.8758],[28.1478,-77.1556,59.8758],[27.9887,-76.9965,60.0258],[27.8296,-76.8374,59.8758],[36.3359,-78.6121,59.8758],[36.1109,-78.6121,60.0258],[35.8859,-78.6121,59.8758],[43.1556,-73.8522,59.8758],[42.9965,-74.0113,60.0258],[42.8374,-74.1704,59.8758],[44.6121,-65.6641,66.1358],[44.6121,-65.8891,66.2857],[44.6121,-66.1141,66.1358],[39.8522,-58.8444,66.1358],[40.0113,-59.0035,66.2857],[40.1704,-59.1626,66.1358],[31.6641,-57.3879,66.1358],[31.8891,-57.3879,66.2857],[32.1141,-57.3879,66.1358],[24.8444,-62.1478,66.1358],[25.0035,-61.9887,66.2857],[25.1626,-61.8296,66.1358],[23.3879,-70.3359,66.1358],[23.3879,-70.1109,66.2857],[23.3879,-69.8859,66.1358],[28.1478,-77.1556,66.1358],[27.9887,-76.9965,66.2857],[27.8296,-76.8374,66.1358],[36.3359,-78.6121,66.1358],[36.1109,-78.6121,66.2857],[35.8859,-78.6121,66.1358],[43.1556,-73.8522,66.1358],[42.9965,-74.0113,66.2857],[42.8374,-74.1704,66.1358],[44.6121,-65.6641,72.3958],[44.6121,-65.8891,72.5457],[44.6121,-66.1141,72.3958],[39.8522,-58.8444,72.3958],[40.0113,-59.0035,72.5457],[40.1704,-59.1626,72.3958],[31.6641,-57.3879,72.3958],[31.8891,-57.3879,72.5457],[32.1141,-57.3879,72.3958],[24.8444,-62.1478,72.3958],[25.0035,-61.9887,72.5457],[25.1626,-61.8296,72.3958],[23.3879,-70.3359,72.3958],[23.3879,-70.1109,72.5457],[23.3879,-69.8859,72.3958],[28.1478,-77.1556,72.3958],[27.9887,-76.9965,72.5457],[27.8296,-76.8374,72.3958],[36.3359,-78.6121,72.3958],[36.1109,-78.6121,72.5457],[35.8859,-78.6121,72.3958],[43.1556,-73.8522,72.3958],[42.9965,-74.0113,72.5457],[42.8374,-74.1704,72.3958],[44.6121,-65.6641,78.6557],[44.6121,-65.8891,78.8057],[44.6121,-66.1141,78.6557],[39.8522,-58.8444,78.6557],[40.0113,-59.0035,78.8057],[40.1704,-59.1626,78.6557],[31.6641,-57.3879,78.6557],[31.8891,-57.3879,78.8057],[32.1141,-57.3879,78.6557],[24.8444,-62.1478,78.6557],[25.0035,-61.9887,78.8057],[25.1626,-61.8296,78.6557],[23.3879,-70.3359,78.6557],[23.3879,-70.1109,78.8057],[23.3879,-69.8859,78.6557],[28.1478,-77.1556,78.6557],[27.9887,-76.9965,78.8057],[27.8296,-76.8374,78.6557],[36.3359,-78.6121,78.6557],[36.1109,-78.6121,78.8057],[35.8859,-78.6121,78.6557],[43.1556,-73.8522,78.6557],[42.9965,-74.0113,78.8057],[42.8374,-74.1704,78.6557],[44.6121,-65.6641,84.9157],[44.6121,-65.8891,85.0658],[44.6121,-66.1141,84.9157],[39.8522,-58.8444,84.9157],[40.0113,-59.0035,85.0658],[40.1704,-59.1626,84.9157],[31.6641,-57.3879,84.9157],[31.8891,-57.3879,85.0658],[32.1141,-57.3879,84.9157],[24.8444,-62.1478,84.9157],[25.0035,-61.9887,85.0658],[25.1626,-61.8296,84.9157],[23.3879,-70.3359,84.9157],[23.3879,-70.1109,85.0658],[23.3879,-69.8859,84.9157],[28.1478,-77.1556,84.9157],[27.9887,-76.9965,85.0658],[27.8296,-76.8374,84.9157],[36.3359,-78.6121,84.9157],[36.1109,-78.6121,85.0658],[35.8859,-78.6121,84.9157],[43.1556,-73.8522,84.9157],[42.9965,-74.0113,85.0658],[42.8374,-74.1704,84.9157],[44.6121,-65.6641,91.1757],[44.6121,-65.8891,91.3258],[44.6121,-66.1141,91.1757],[39.8522,-58.8444,91.1757],[40.0113,-59.0035,91.3258],[40.1704,-59.1626,91.1757],[31.6641,-57.3879,91.1757],[31.8891,-57.3879,91.3258],[32.1141,-57.3879,91.1757],[24.8444,-62.1478,91.1757],[25.0035,-61.9887,91.3258],[25.1626,-61.8296,91.1757],[23.3879,-70.3359,91.1757],[23.3879,-70.1109,91.3258],[23.3879,-69.8859,91.1757],[28.1478,-77.1556,91.1757],[27.9887,-76.9965,91.3258],[27.8296,-76.8374,91.1757],[36.3359,-78.6121,91.1757],[36.1109,-78.6121,91.3258],[35.8859,-78.6121,91.1757],[43.1556,-73.8522,91.1757],[42.9965,-74.0113,91.3258],[42.8374,-74.1704,91.1757],[44.6121,-65.6641,97.4357],[44.6121,-65.8891,97.5857],[44.6121,-66.1141,97.4357],[39.8522,-58.8444,97.4357],[40.0113,-59.0035,97.5857],[40.1704,-59.1626,97.4357],[31.6641,-57.3879,97.4357],[31.8891,-57.3879,97.5857],[32.1141,-57.3879,97.4357],[24.8444,-62.1478,97.4357],[25.0035,-61.9887,97.5857],[25.1626,-61.8296,97.4357],[23.3879,-70.3359,97.4357],[23.3879,-70.1109,97.5857],[23.3879,-69.8859,97.4357],[28.1478,-77.1556,97.4357],[27.9887,-76.9965,97.5857],[27.8296,-76.8374,97.4357],[36.3359,-78.6121,97.4357],[36.1109,-78.6121,97.5857],[35.8859,-78.6121,97.4357],[43.1556,-73.8522,97.4357],[42.9965,-74.0113,97.5857],[42.8374,-74.1704,97.4357],[44.6121,-65.6641,103.6957],[44.6121,-65.8891,103.8458],[44.6121,-66.1141,103.6957],[39.8522,-58.8444,103.6957],[40.0113,-59.0035,103.8458],[40.1704,-59.1626,103.6957],[31.6641,-57.3879,103.6957],[31.8891,-57.3879,103.8458],[32.1141,-57.3879,103.6957],[24.8444,-62.1478,103.6957],[25.0035,-61.9887,103.8458],[25.1626,-61.8296,103.6957],[23.3879,-70.3359,103.6957],[23.3879,-70.1109,103.8458],[23.3879,-69.8859,103.6957],[28.1478,-77.1556,103.6957],[27.9887,-76.9965,103.8458],[27.8296,-76.8374,103.6957],[36.3359,-78.6121,103.6957],[36.1109,-78.6121,103.8458],[35.8859,-78.6121,103.6957],[43.1556,-73.8522,103.6957],[42.9965,-74.0113,103.8458],[42.8374,-74.1704,103.6957],[-70.6765,92.5185,64.3637],[-70.4707,93.1857,64.4137],[-70.5748,93.8762,64.4638],[-70.9681,94.4531,64.3637],[-71.5728,94.8023,64.4137],[-72.2691,94.8545,64.4638],[-72.9191,94.5994,64.3637],[-73.3941,94.0875,64.4137],[-73.5999,93.4202,64.4638],[-73.4958,92.7298,64.3637],[-73.1025,92.1528,64.4137],[-72.4977,91.8037,64.4638],[-71.8014,91.7515,64.3637],[-71.1514,92.0066,64.4137],[-71.3,92.8785,65.4207],[-71.1992,93.4504,65.4707],[-71.4896,93.9534,65.5208],[-72.0353,94.152,65.4207],[-72.581,93.9534,65.4707],[-72.8714,93.4504,65.5208],[-72.7705,92.8785,65.4207],[-72.3257,92.5052,65.4707],[-71.7449,92.5052,65.5208],[-61.1935,88.6125,64.3637],[-61.6685,89.1244,64.4137],[-62.3185,89.3795,64.4638],[-63.0148,89.3273,64.3637],[-63.6195,88.9781,64.4137],[-64.0129,88.4012,64.4638],[-64.1169,87.7107,64.3637],[-63.9111,87.0435,64.4137],[-63.4362,86.5316,64.4638],[-62.7862,86.2765,64.3637],[-62.0898,86.3287,64.4137],[-61.4851,86.6778,64.4638],[-61.0918,87.2548,64.3637],[-60.9877,87.9453,64.4137],[-61.8171,88.2525,65.4207],[-62.2619,88.6258,65.4707],[-62.8427,88.6258,65.5208],[-63.2876,88.2525,65.4207],[-63.3884,87.6806,65.4707],[-63.098,87.1776,65.5208],[-62.5523,86.979,65.4207],[-62.0066,87.1776,65.4707],[-61.7162,87.6806,65.5208],[-53.0693,83.922,64.3637],[-53.7501,83.7666,64.4137],[-54.296,83.3313,64.4638],[-54.599,82.7021,64.3637],[-54.599,82.0039,64.4137],[-54.296,81.3747,64.4638],[-53.7501,80.9394,64.3637],[-53.0693,80.784,64.4137],[-52.3886,80.9394,64.4638],[-51.8426,81.3747,64.3637],[-51.5397,82.0039,64.4137],[-51.5397,82.7021,64.4638],[-51.8426,83.3313,64.3637],[-52.3886,83.7666,64.4137],[-53.0693,83.202,65.4207],[-53.6151,83.0034,65.4707],[-53.9054,82.5004,65.5208],[-53.8046,81.9285,65.4207],[-53.3597,81.5552,65.4707],[-52.7789,81.5552,65.5208],[-52.3341,81.9285,65.4207],[-52.2332,82.5004,65.4707],[-52.5236,83.0034,65.5208]]}});function b5(){let i=document.createElement("canvas");i.width=512,i.height=1024;let e=i.getContext("2d"),t=753;function n(){return t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296}function r(a,l,c,u,h,d){e.strokeStyle="rgb("+d+","+d+","+d+")",e.lineWidth=h,e.beginPath(),e.moveTo(a,l),e.lineTo(c,u),e.stroke()}function s(a,l,c,u,h,d,p){if(r(a,l,a+c,l+u,h,p),!!d)for(let g=1;g<12;g++){let y=g/12,m=g%2?1:-1,f=(1-y*.66)*(.14+n()*.37);s(a+y*c,l+y*u,f*(c*.68+m*u),f*(u*.69-m*c)*.78-3,h*.56,d-1,Math.round(p*(.69+.48*n())))}}r(256,1024,256,155,13,60),r(256,230,256,10,5,90);for(let a=0;a<173;a++){let l=a/173,c=(222-203*l)*(.45+.55*n()),u=830-l*820;s(256,u,c*(a%2?1:-1),c*(.25+n()*.36-.46*l),6-3*l,2,Math.round(60+95*n()+l*47))}let o=new Yr(i);return o.anisotropy=4,o}function $h(i,e){let t=new _n(new cn(1,1),new je({side:xt,uniforms:{needles:{value:b5()},snowfall:e},vertexShader:`varying vec2 st;varying vec3 p;void main(){
   st=uv;p=(instanceMatrix*vec4(position,1.)).xyz;
   gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:`varying vec2 st;varying vec3 p;uniform sampler2D needles;uniform float snowfall;
  void main(){
   vec4 ink=texture2D(needles,st);if(ink.a<.34)discard;
   float h=st.y;
   vec3 c=vec3(.056,.129,.143)*(.33+ink.r*.95)*(.65+.56*h);
   float snow=smoothstep(.28,.64,ink.r+.095*sin(p.z*3.1))*(.18+.82*h);
   c=mix(c,vec3(.36,.48,.59),snow*min(.74,snowfall*.44));
   gl_FragColor=vec4(mix(c,vec3(.2,.34,.47),1.-exp(-length(p-cameraPosition)*.00088)),1.);
  }`}),2e4),n=new wt;return t.count=0,i.add(t),(r,s,o,a,l)=>{for(let c=0;c<4;c++)n.position.set(r,s,o+l*.425),n.rotation.set(Math.PI/2,0,r+c*Math.PI/4,"ZXY"),n.scale.set(a*.57,l*1.15,1),n.updateMatrix(),t.setMatrixAt(t.count++,n.matrix)}}function Kh(i,e){let t=[[.488,.109],[.51,.159],[.539,.178],[.566,.176],[.693,.155],[.738,.141],[.789,.107],[.829,.069],[.855,.042]],n=new $r(t.map(([a,l])=>new Be(l+.004,a-.6715)),48);n.rotateX(Math.PI/2);let r=new _n(n,new je({side:xt,vertexShader:"varying vec2 st; void main(){st=uv;gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 st;void main(){
   float seam=smoothstep(.009,.026,abs(fract(8.*st.x+.5)-.5));
   vec3 c=vec3(1.,.89,.66)*(.77+.28*sin(st.y*3.14));
   gl_FragColor=vec4(mix(vec3(.32,.18,.065),c,seam),1.);
  }`}),la.shades.length);la.shades.forEach((a,l)=>r.setMatrixAt(l,new Qe().makeTranslation(...a))),i.add(r);let s=new ut;s.setAttribute("position",new st(la.flames.flat(),3));let o=new bi(s,new je({transparent:!0,depthWrite:!1,blending:es,uniforms:e,vertexShader:`uniform float clock;uniform float pixels;varying float brightness;
   void main(){
    vec4 eye=viewMatrix*vec4(position,1.);float d=-eye.z;
    brightness=(.88+.12*sin(clock*3.7+position.y*43.+position.z*28.))*(1.-smoothstep(38.,69.,d));
    eye.z+=.048;gl_Position=projectionMatrix*eye;
    gl_PointSize=clamp(.88*pixels/max(1.,d),6.,146.);
   }`,fragmentShader:`varying float brightness;void main(){
    vec2 q=gl_PointCoord-.5;float r=length(q);
    float flame=exp(-length(q*vec2(1.5,.69))*32.);
    gl_FragColor=vec4(vec3(1.,.56,.18)*(.59*exp(-9.*r)+flame*1.6)*brightness,1.);
   }`}));i.add(o)}var Nl=_t(()=>{bn();Jh()});var jh,Qh=_t(()=>{jh=[[90,-130,63.13,511.697],[90,-130,65.84,221],[76.83,-130,66,245.395],[77.87,-130,58.41,103.68],[103.17,-130,66,245.395],[102.13,-130,58.41,103.68],[90,-119,63.13,489.026],[90,-119,65.84,221],[76.83,-119,66,245.395],[77.87,-119,58.41,103.68],[103.17,-119,66,245.395],[102.13,-119,58.41,103.68],[90,-108,63.13,500.272],[90,-108,65.84,221],[76.83,-108,66,245.395],[77.87,-108,58.41,103.68],[103.17,-108,66,245.395],[102.13,-108,58.41,103.68],[90,-97,63.13,505.036],[90,-97,65.84,221],[76.83,-97,66,245.395],[77.87,-97,58.41,103.68],[103.17,-97,66,245.395],[102.13,-97,58.41,103.68],[90,-86,63.13,513.102],[90,-86,65.84,221],[76.83,-86,66,245.395],[77.87,-86,58.41,103.68],[103.17,-86,66,245.395],[102.13,-86,58.41,103.68],[90,-78,63.13,505.339],[90,-78,65.84,221],[76.83,-78,66,245.395],[77.87,-78,58.41,103.68],[103.17,-78,66,245.395],[102.13,-78,58.41,103.68],[90,-124.86,61.86,685.72],[84.29,-44.34,56.98,423.774],[81.69,-36.11,63.84,314.71],[95.71,-44.34,56.98,423.774],[98.31,-36.11,63.84,314.71],[59.406,-6.538,59.18,124.304],[54.254,-13.722,59.18,124.304],[48.241,1.47,59.18,124.304],[43.089,-5.714,59.18,124.304],[37.076,9.478,59.18,124.304],[31.923,2.294,59.18,124.304],[25.91,17.486,59.18,124.304],[20.758,10.303,59.18,124.304],[14.745,25.494,59.18,124.304],[9.593,18.311,59.18,124.304],[3.58,33.502,59.18,124.304],[-1.572,26.319,59.18,124.304],[43.671,-66.076,59.99,187.285],[32.076,-58.329,59.99,187.285],[24.329,-69.924,59.99,187.285],[35.924,-77.671,59.99,187.285],[34,-68,61.79,382.454],[39.478,-59.802,66.25,187.285],[25.802,-62.522,66.25,187.285],[28.522,-76.198,66.25,187.285],[42.198,-73.478,66.25,187.285],[34,-68,68.05,382.454],[43.671,-66.076,72.51,187.285],[32.076,-58.329,72.51,187.285],[24.329,-69.924,72.51,187.285],[35.924,-77.671,72.51,187.285],[34,-68,74.31,382.454],[39.478,-59.802,78.77,187.285],[25.802,-62.522,78.77,187.285],[28.522,-76.198,78.77,187.285],[42.198,-73.478,78.77,187.285],[34,-68,80.57,382.454],[43.671,-66.076,85.03,187.285],[32.076,-58.329,85.03,187.285],[24.329,-69.924,85.03,187.285],[35.924,-77.671,85.03,187.285],[34,-68,86.83,382.454],[39.478,-59.802,91.29,187.285],[25.802,-62.522,91.29,187.285],[28.522,-76.198,91.29,187.285],[42.198,-73.478,91.29,187.285],[34,-68,93.09,382.454],[43.671,-66.076,97.55,187.285],[32.076,-58.329,97.55,187.285],[24.329,-69.924,97.55,187.285],[35.924,-77.671,97.55,187.285],[34,-68,99.35,382.454],[39.478,-59.802,103.81,187.285],[25.802,-62.522,103.81,187.285],[28.522,-76.198,103.81,187.285],[42.198,-73.478,103.81,187.285],[34,-68,105.61,382.454],[34,-68,109.41,828.267],[-72.498,-181.399,57.31,65.85],[-72.707,-182.6,55.787,65.85],[-73.064,-183.716,54.021,65.85],[-74.353,-184.293,53.538,65.85],[-75.536,-184.932,54.181,65.85],[-75.729,-186.142,54.914,65.85],[-75.887,-187.373,56.541,65.85],[-124.498,-271.465,58.54,169.02],[-82.323,50.284,62.39,927.331],[-73.816,40.718,66.92,417.269],[-75.056,44.737,55.31,87.384],[-78.122,47.22,55.31,87.384],[-80.605,44.153,55.31,87.384],[-77.539,41.67,55.31,87.384],[-85.697,43.721,57.21,130.313],[-81.137,51.619,57.21,130.313],[-74.525,37.271,57.21,130.313],[-69.965,45.169,57.21,130.313],[-73.53,90.714,57.679,13.145],[-71.209,89.374,57.679,13.145],[-69.369,88.311,57.679,13.145],[-67.048,86.971,57.679,13.145],[-65.208,85.909,57.679,13.145],[-62.887,84.569,57.679,13.145],[-61.047,83.506,57.679,13.145],[-58.726,82.166,57.679,13.145],[-56.885,81.104,57.679,13.145],[-54.564,79.764,57.679,13.145],[-70.54,95.892,57.679,13.145],[-68.219,94.552,57.679,13.145],[-66.379,93.49,57.679,13.145],[-64.058,92.15,57.679,13.145],[-62.218,91.087,57.679,13.145],[-59.897,89.747,57.679,13.145],[-58.057,88.685,57.679,13.145],[-55.736,87.345,57.679,13.145],[-53.895,86.282,57.679,13.145],[-51.574,84.942,57.679,13.145],[-72.035,93.303,64.55,780.888],[-62.552,87.828,64.55,780.888],[-53.069,82.353,64.55,780.888],[-80.611,92.55,66.83,193.494],[-81.181,91.563,59.27,75.327],[-81.181,91.563,63.69,75.327],[-75.671,101.106,66.83,193.494],[-75.101,102.093,59.27,75.327],[-75.101,102.093,63.69,75.327],[-78.141,96.828,67.43,375],[-72.817,88.05,66.83,193.494],[-73.387,87.063,59.27,75.327],[-73.387,87.063,63.69,75.327],[-67.877,96.606,66.83,193.494],[-67.307,97.593,59.27,75.327],[-67.307,97.593,63.69,75.327],[-70.347,92.328,67.43,375],[-65.022,83.55,66.83,193.494],[-65.592,82.563,59.27,75.327],[-65.592,82.563,63.69,75.327],[-60.082,92.106,66.83,193.494],[-59.512,93.093,59.27,75.327],[-59.512,93.093,63.69,75.327],[-62.552,87.828,67.43,375],[-57.228,79.05,66.83,193.494],[-57.798,78.063,59.27,75.327],[-57.798,78.063,63.69,75.327],[-52.288,87.606,66.83,193.494],[-51.718,88.593,59.27,75.327],[-51.718,88.593,63.69,75.327],[-54.758,83.328,67.43,375],[-49.434,74.55,66.83,193.494],[-50.004,73.563,59.27,75.327],[-50.004,73.563,63.69,75.327],[-44.494,83.106,66.83,193.494],[-43.924,84.093,59.27,75.327],[-43.924,84.093,63.69,75.327],[-46.964,78.828,67.43,375],[-80.618,98.258,64.49,463.69],[-77.509,96.463,59.56,224.208],[-44.487,77.398,64.49,463.69],[-47.596,79.193,59.56,224.208],[10.335,130.213,52.55,240.416],[8.103,129.615,64.17,396.614],[1.97,135.042,52.55,240.416],[2.567,132.811,64.17,396.614],[-2.86,126.677,52.55,240.416],[-.629,127.275,64.17,396.614],[5.505,121.848,52.55,240.416],[4.907,124.079,64.17,396.614],[-.263,121.517,56.67,395.434],[-30.791,148.38,54.84,247.625],[-25.201,145.152,54.84,247.625],[-19.611,141.925,54.84,247.625],[-14.021,138.697,54.84,247.625],[-8.43,135.47,54.84,247.625],[-28.271,146.925,59.56,210.401],[-19.611,141.925,59.56,210.401],[-10.951,136.925,59.56,210.401],[15.905,121.42,54.84,247.625],[21.495,118.192,54.84,247.625],[27.085,114.965,54.84,247.625],[32.675,111.737,54.84,247.625],[38.266,108.51,54.84,247.625],[18.425,119.965,59.56,210.401],[27.085,114.965,59.56,210.401],[35.746,109.965,59.56,210.401],[-5.068,113.194,56.84,278.412],[12.842,144.215,56.84,278.412],[90.67,32.51,51.96,110.16],[115.23,32.51,41.64,110.16],[115.23,49.57,34.87,110.16],[135.71,49.57,26.43,110.16],[145.14,35.28,20.38,110.16],[162.54,35.28,13.18,110.16],[162.54,60,4.61,110.16],[193.67,60,5.41,227.39],[183.22,60,5.41,227.39],[174.83,60,5.41,227.39],[200.01,54.69,3.81,90.057],[200.01,65.31,3.81,90.057],[194.72,60,5.498,147.845],[184.4,60,6.296,147.669],[174.08,60,5.498,144.082],[188.01,52.208,5.719,225.395],[173.819,56.544,4.237,103.453],[188.01,67.792,5.719,218.471],[173.819,63.456,4.237,106.004],[147.64,-22.09,3.42,154.362],[147.64,-15.13,3.42,154.362],[136.98,-22.09,3.42,154.362],[136.98,-15.13,3.42,154.362],[126.32,-22.09,3.42,154.362],[126.32,-15.13,3.42,154.362],[125.74,-16.64,6.83,294.329],[124.859,-21.344,4.859,54.606],[124.859,-15.876,4.859,54.354],[130.754,-18.61,4.119,225.788],[-246.561,-139.724,99.66,147.647],[-242.81,-143.587,102.03,257.95],[-235.526,-141.372,100.9,231],[-185.137,-276.315,55.21,109.542],[-187.069,-269.542,55.11,68.278],[-179.387,-275.757,55.045,27.173],[-175.775,-269.503,55.045,26.974],[-185.641,-272.146,55.045,27.297],[-189.194,-265.294,54.865,18.918],[-218.143,61.748,69.87,242.053],[90,-69.937,64.33,763.139],[90,-69.937,64.64,308],[90,-64.013,64.503,763.139],[90,-64.013,64.813,308],[90,-57.987,64.33,763.139],[90,-57.987,64.64,308],[90,-52.739,64.503,763.139],[90,-52.739,64.813,308],[75.31,-67.11,64.04,391.196],[83.63,-67.11,57.62,160.296],[75.31,-61,64.04,391.196],[83.63,-61,57.62,160.296],[75.31,-54.89,64.04,391.196],[83.63,-54.89,57.62,160.296],[104.69,-67.11,64.04,391.196],[96.37,-67.11,57.62,160.296],[104.69,-61,64.04,391.196],[96.37,-61,57.62,160.296],[104.69,-54.89,64.04,391.196],[96.37,-54.89,57.62,160.296],[90,-50.68,66.22,323.221],[90,-69,58.69,409.921],[-122.606,-268.246,56.157,139],[-116.941,-258.208,54.681,139],[-111.275,-247.346,53.794,139],[-103.429,-233.384,53.106,139],[-92.954,-217.407,52.63,139],[-84.352,-203.293,53.863,139],[-76.996,-189.52,55.603,139],[-124.345,-271.129,58.008,258],[-117.618,-259.466,56.193,205],[-108.443,-242.032,54.892,205],[-99.978,-227.956,54.182,205],[-89.315,-211.734,54.292,205],[-79.811,-194.843,56.338,205],[-60.821,-147.934,89.28,257],[-49.355,-154.554,89.28,157],[-58.812,-154.094,102.3,286],[-100.056,-14.291,144.67,153],[-88.45,-13.831,147.12,123],[-179.46,-276.04,55.024,52],[-182.25,-276.38,55.34,27],[-178.03,-283.68,63.12,486],[-201.674,238.347,76.78,104],[-202.942,238.892,74.22,97],[-193.74,265.598,76.78,115.646],[-195.105,265.8,74.22,97],[-193.986,289.772,76.78,109.617],[-195.338,289.496,74.22,97],[-201.981,306.993,76.78,95.063],[-203.016,306.08,74.22,97],[-216.129,315.162,79.48,94.073],[-216.403,313.809,76.92,97],[-235.041,313.475,79.48,108.15],[-234.604,312.166,76.92,97],[-256.099,301.602,79.48,115.928],[-255.242,300.52,76.92,97],[-275.732,281.104,79.48,105.603],[-274.626,280.279,76.92,97],[-290.704,255.172,77.58,92.845],[-289.437,254.626,75.02,97],[-298.639,227.92,77.58,97.017],[-297.274,227.718,75.02,97],[-298.393,203.746,77.58,111.788],[-297.041,204.022,75.02,97],[-290.398,186.525,77.58,114.738],[-289.363,187.438,75.02,97],[-276.249,178.357,75.28,101.391],[-275.976,179.71,72.72,97],[-257.338,180.043,75.28,92.004],[-257.775,181.352,72.72,97],[-236.279,191.917,75.28,100.823],[-237.137,192.998,72.72,97],[-216.646,212.415,75.28,114.464],[-217.753,213.24,72.72,97],[-92.855,77.711,58.94,102],[-87.779,74.78,58.94,102],[-82.704,71.85,58.94,102],[-77.628,68.919,58.94,102],[-87.412,87.139,58.94,66],[-82.336,84.208,58.94,66],[-77.261,81.278,58.94,66],[-72.185,78.347,58.94,66],[-67.109,75.417,58.94,66],[-62.033,72.486,58.94,66],[-95.633,83.51,58.83,121],[-73.012,69.355,58.683,22.028],[-70.688,73.38,58.683,22.028],[-71.915,65.922,58.48,23.001],[-67.827,63.562,58.48,22.655],[-69.834,70.705,59.811,169.307],[-69.834,70.705,59.035,23.52],[-64.759,67.774,59.973,144.247],[-64.759,67.774,59.197,20.02],[-69.569,65.956,60.063,51],[-70.103,71.01,60.56,47],[-82.801,74.072,60.336,41],[-81.478,73.542,59.202,26],[-80.151,73.728,57.375,7.7],[-75.511,77.571,57.541,7.7],[-76.523,71.634,57.685,7.7],[-75.004,69.232,58.592,16.152],[-82.355,76.575,58.501,14.731],[-71.059,76.065,58.592,16.152],[-80.239,80.24,58.501,14.731],[-77.364,75.236,59.951,180.516],[-77.364,75.236,59.175,25.62],[-81.528,73.983,60.75,37],[-78.234,79.688,60.75,37],[-76.419,71.033,60.75,37],[-73.125,76.739,60.75,37],[-87.243,80.29,60.388,67],[-86.829,84.385,57.612,8.34],[-84.035,82.772,57.612,8.34],[-92.224,82.444,59.028,22.68],[-89.976,86.338,59.028,22.68],[-87.634,81.224,60.082,123.411],[-87.634,81.224,59.306,17.36],[-85.336,77.967,60.446,76],[-86.367,84.279,60.562,58],[-96.235,84.9,58.599,24.123],[-94.572,87.78,58.846,24.123],[-92.299,91.717,58.629,24.123],[-91,88.162,58.703,18.045],[-91.167,90.227,60.743,63],[-93.706,85.432,60.386,42],[-92.501,88.277,56.598,13],[-84.165,104.043,57.678,8.25],[-81.832,102.696,57.678,8.25],[-86.156,99.073,60.367,142.235],[-86.156,99.073,59.591,20.02],[-88.653,95.002,60.812,79.6],[-83.808,103.394,60.812,79.6],[-83.789,97.594,58.395,21.165],[-81.603,101.379,58.395,21.165],[-83.086,99.638,60.225,54],[-89.191,95.368,61.051,48],[-84.3,102.038,59.235,62],[-87.057,97.871,60.029,57],[-78.632,91.496,66.351,189],[-73.769,99.919,66.351,189],[49.68,-68,59.12,45],[48.48643106977698,-61.99952378051539,59.12,45],[45.08743432900506,-56.91256567099494,59.12,45],[40.00047621948461,-53.51356893022302,59.12,45],[34,-52.32,59.12,45],[27.999523780515393,-53.51356893022302,59.12,45],[22.912565670994937,-56.91256567099494,59.12,45],[19.513568930223023,-61.99952378051539,59.12,45],[18.32,-68,59.12,45],[19.513568930223023,-74.00047621948461,59.12,45],[22.912565670994933,-79.08743432900506,59.12,45],[27.999523780515382,-82.48643106977697,59.12,45],[34,-83.68,59.12,45],[40.00047621948461,-82.48643106977697,59.12,45],[45.08743432900506,-79.08743432900506,59.12,45],[48.48643106977697,-74.00047621948461,59.12,45],[49.68,-68,65.38,45],[48.48643106977698,-61.99952378051539,65.38,45],[45.08743432900506,-56.91256567099494,65.38,45],[40.00047621948461,-53.51356893022302,65.38,45],[34,-52.32,65.38,45],[27.999523780515393,-53.51356893022302,65.38,45],[22.912565670994937,-56.91256567099494,65.38,45],[19.513568930223023,-61.99952378051539,65.38,45],[18.32,-68,65.38,45],[19.513568930223023,-74.00047621948461,65.38,45],[22.912565670994933,-79.08743432900506,65.38,45],[27.999523780515382,-82.48643106977697,65.38,45],[34,-83.68,65.38,45],[40.00047621948461,-82.48643106977697,65.38,45],[45.08743432900506,-79.08743432900506,65.38,45],[48.48643106977697,-74.00047621948461,65.38,45],[49.68,-68,71.64,45],[48.48643106977698,-61.99952378051539,71.64,45],[45.08743432900506,-56.91256567099494,71.64,45],[40.00047621948461,-53.51356893022302,71.64,45],[34,-52.32,71.64,45],[27.999523780515393,-53.51356893022302,71.64,45],[22.912565670994937,-56.91256567099494,71.64,45],[19.513568930223023,-61.99952378051539,71.64,45],[18.32,-68,71.64,45],[19.513568930223023,-74.00047621948461,71.64,45],[22.912565670994933,-79.08743432900506,71.64,45],[27.999523780515382,-82.48643106977697,71.64,45],[34,-83.68,71.64,45],[40.00047621948461,-82.48643106977697,71.64,45],[45.08743432900506,-79.08743432900506,71.64,45],[48.48643106977697,-74.00047621948461,71.64,45],[49.68,-68,77.9,45],[48.48643106977698,-61.99952378051539,77.9,45],[45.08743432900506,-56.91256567099494,77.9,45],[40.00047621948461,-53.51356893022302,77.9,45],[34,-52.32,77.9,45],[27.999523780515393,-53.51356893022302,77.9,45],[22.912565670994937,-56.91256567099494,77.9,45],[19.513568930223023,-61.99952378051539,77.9,45],[18.32,-68,77.9,45],[19.513568930223023,-74.00047621948461,77.9,45],[22.912565670994933,-79.08743432900506,77.9,45],[27.999523780515382,-82.48643106977697,77.9,45],[34,-83.68,77.9,45],[40.00047621948461,-82.48643106977697,77.9,45],[45.08743432900506,-79.08743432900506,77.9,45],[48.48643106977697,-74.00047621948461,77.9,45],[49.68,-68,84.16,45],[48.48643106977698,-61.99952378051539,84.16,45],[45.08743432900506,-56.91256567099494,84.16,45],[40.00047621948461,-53.51356893022302,84.16,45],[34,-52.32,84.16,45],[27.999523780515393,-53.51356893022302,84.16,45],[22.912565670994937,-56.91256567099494,84.16,45],[19.513568930223023,-61.99952378051539,84.16,45],[18.32,-68,84.16,45],[19.513568930223023,-74.00047621948461,84.16,45],[22.912565670994933,-79.08743432900506,84.16,45],[27.999523780515382,-82.48643106977697,84.16,45],[34,-83.68,84.16,45],[40.00047621948461,-82.48643106977697,84.16,45],[45.08743432900506,-79.08743432900506,84.16,45],[48.48643106977697,-74.00047621948461,84.16,45],[49.68,-68,90.42,45],[48.48643106977698,-61.99952378051539,90.42,45],[45.08743432900506,-56.91256567099494,90.42,45],[40.00047621948461,-53.51356893022302,90.42,45],[34,-52.32,90.42,45],[27.999523780515393,-53.51356893022302,90.42,45],[22.912565670994937,-56.91256567099494,90.42,45],[19.513568930223023,-61.99952378051539,90.42,45],[18.32,-68,90.42,45],[19.513568930223023,-74.00047621948461,90.42,45],[22.912565670994933,-79.08743432900506,90.42,45],[27.999523780515382,-82.48643106977697,90.42,45],[34,-83.68,90.42,45],[40.00047621948461,-82.48643106977697,90.42,45],[45.08743432900506,-79.08743432900506,90.42,45],[48.48643106977697,-74.00047621948461,90.42,45],[49.68,-68,96.68,45],[48.48643106977698,-61.99952378051539,96.68,45],[45.08743432900506,-56.91256567099494,96.68,45],[40.00047621948461,-53.51356893022302,96.68,45],[34,-52.32,96.68,45],[27.999523780515393,-53.51356893022302,96.68,45],[22.912565670994937,-56.91256567099494,96.68,45],[19.513568930223023,-61.99952378051539,96.68,45],[18.32,-68,96.68,45],[19.513568930223023,-74.00047621948461,96.68,45],[22.912565670994933,-79.08743432900506,96.68,45],[27.999523780515382,-82.48643106977697,96.68,45],[34,-83.68,96.68,45],[40.00047621948461,-82.48643106977697,96.68,45],[45.08743432900506,-79.08743432900506,96.68,45],[48.48643106977697,-74.00047621948461,96.68,45],[49.68,-68,102.94,45],[48.48643106977698,-61.99952378051539,102.94,45],[45.08743432900506,-56.91256567099494,102.94,45],[40.00047621948461,-53.51356893022302,102.94,45],[34,-52.32,102.94,45],[27.999523780515393,-53.51356893022302,102.94,45],[22.912565670994937,-56.91256567099494,102.94,45],[19.513568930223023,-61.99952378051539,102.94,45],[18.32,-68,102.94,45],[19.513568930223023,-74.00047621948461,102.94,45],[22.912565670994933,-79.08743432900506,102.94,45],[27.999523780515382,-82.48643106977697,102.94,45],[34,-83.68,102.94,45],[40.00047621948461,-82.48643106977697,102.94,45],[45.08743432900506,-79.08743432900506,102.94,45],[48.48643106977697,-74.00047621948461,102.94,45]]});var Et,_r,T5,eu,tu,E5,nu,iu,ru,A5,su,C5,Pm,zl,Vn,Je,ls,cs,Je,Je,Je,Je,ou,Je,R5,I5,Fl,un,Ol,au,ca,P5,tn,D5,L5,U5,Bl,lu,N5,F5,cu=_t(()=>{Et=Uint8Array,_r=Uint16Array,T5=Int32Array,eu=new Et([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),tu=new Et([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),E5=new Et([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),nu=function(i,e){for(var t=new _r(31),n=0;n<31;++n)t[n]=e+=1<<i[n-1];for(var r=new T5(t[30]),n=1;n<30;++n)for(var s=t[n];s<t[n+1];++s)r[s]=s-t[n]<<5|n;return{b:t,r}},iu=nu(eu,2),ru=iu.b,A5=iu.r;ru[28]=258,A5[258]=28;su=nu(tu,0),C5=su.b,Pm=su.r,zl=new _r(32768);for(Je=0;Je<32768;++Je)Vn=(Je&43690)>>1|(Je&21845)<<1,Vn=(Vn&52428)>>2|(Vn&13107)<<2,Vn=(Vn&61680)>>4|(Vn&3855)<<4,zl[Je]=((Vn&65280)>>8|(Vn&255)<<8)>>1;ls=(function(i,e,t){for(var n=i.length,r=0,s=new _r(e);r<n;++r)i[r]&&++s[i[r]-1];var o=new _r(e);for(r=1;r<e;++r)o[r]=o[r-1]+s[r-1]<<1;var a;if(t){a=new _r(1<<e);var l=15-e;for(r=0;r<n;++r)if(i[r])for(var c=r<<4|i[r],u=e-i[r],h=o[i[r]-1]++<<u,d=h|(1<<u)-1;h<=d;++h)a[zl[h]>>l]=c}else for(a=new _r(n),r=0;r<n;++r)i[r]&&(a[r]=zl[o[i[r]-1]++]>>15-i[r]);return a}),cs=new Et(288);for(Je=0;Je<144;++Je)cs[Je]=8;for(Je=144;Je<256;++Je)cs[Je]=9;for(Je=256;Je<280;++Je)cs[Je]=7;for(Je=280;Je<288;++Je)cs[Je]=8;ou=new Et(32);for(Je=0;Je<32;++Je)ou[Je]=5;R5=ls(cs,9,1),I5=ls(ou,5,1),Fl=function(i){for(var e=i[0],t=1;t<i.length;++t)i[t]>e&&(e=i[t]);return e},un=function(i,e,t){var n=e/8|0;return(i[n]|i[n+1]<<8)>>(e&7)&t},Ol=function(i,e){var t=e/8|0;return(i[t]|i[t+1]<<8|i[t+2]<<16)>>(e&7)},au=function(i){return(i+7)/8|0},ca=function(i,e,t){return(e==null||e<0)&&(e=0),(t==null||t>i.length)&&(t=i.length),new Et(i.subarray(e,t))},P5=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],tn=function(i,e,t){var n=new Error(e||P5[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,tn),!t)throw n;return n},D5=function(i,e,t,n){var r=i.length,s=n?n.length:0;if(!r||e.f&&!e.l)return t||new Et(0);var o=!t,a=o||e.i!=2,l=e.i;o&&(t=new Et(r*3));var c=function(Ve){var vt=t.length;if(Ve>vt){var P=new Et(Math.max(vt*2,Ve));P.set(t),t=P}},u=e.f||0,h=e.p||0,d=e.b||0,p=e.l,g=e.d,y=e.m,m=e.n,f=r*8;do{if(!p){u=un(i,h,1);var A=un(i,h+1,3);if(h+=3,A)if(A==1)p=R5,g=I5,y=9,m=5;else if(A==2){var M=un(i,h,31)+257,E=un(i,h+10,15)+4,R=M+un(i,h+5,31)+1;h+=14;for(var x=new Et(R),v=new Et(19),I=0;I<E;++I)v[E5[I]]=un(i,h+I*3,7);h+=E*3;for(var L=Fl(v),N=(1<<L)-1,V=ls(v,L,1),I=0;I<R;){var W=V[un(i,h,N)];h+=W&15;var w=W>>4;if(w<16)x[I++]=w;else{var X=0,Z=0;for(w==16?(Z=3+un(i,h,3),h+=2,X=x[I-1]):w==17?(Z=3+un(i,h,7),h+=3):w==18&&(Z=11+un(i,h,127),h+=7);Z--;)x[I++]=X}}var z=x.subarray(0,M),ee=x.subarray(M);y=Fl(z),m=Fl(ee),p=ls(z,y,1),g=ls(ee,m,1)}else tn(1);else{var w=au(h)+4,S=i[w-4]|i[w-3]<<8,T=w+S;if(T>r){l&&tn(0);break}a&&c(d+S),t.set(i.subarray(w,T),d),e.b=d+=S,e.p=h=T*8,e.f=u;continue}if(h>f){l&&tn(0);break}}a&&c(d+131072);for(var ce=(1<<y)-1,se=(1<<m)-1,me=h;;me=h){var X=p[Ol(i,h)&ce],Ue=X>>4;if(h+=X&15,h>f){l&&tn(0);break}if(X||tn(2),Ue<256)t[d++]=Ue;else if(Ue==256){me=h,p=null;break}else{var Ge=Ue-254;if(Ue>264){var I=Ue-257,Ee=eu[I];Ge=un(i,h,(1<<Ee)-1)+ru[I],h+=Ee}var k=g[Ol(i,h)&se],$=k>>4;k||tn(3),h+=k&15;var ee=C5[$];if($>3){var Ee=tu[$];ee+=Ol(i,h)&(1<<Ee)-1,h+=Ee}if(h>f){l&&tn(0);break}a&&c(d+131072);var ue=d+Ge;if(d<ee){var Ce=s-ee,Me=Math.min(ee,ue);for(Ce+d<0&&tn(3);d<Me;++d)t[d]=n[Ce+d]}for(;d<ue;++d)t[d]=t[d-ee]}}e.l=p,e.p=me,e.b=d,e.f=u,p&&(u=1,e.m=y,e.d=g,e.n=m)}while(!u);return d!=t.length&&o?ca(t,0,d):t.subarray(0,d)},L5=new Et(0),U5=function(i){(i[0]!=31||i[1]!=139||i[2]!=8)&&tn(6,"invalid gzip data");var e=i[3],t=10;e&4&&(t+=(i[10]|i[11]<<8)+2);for(var n=(e>>3&1)+(e>>4&1);n>0;n-=!i[t++]);return t+(e&2)},Bl=(function(){function i(e,t){typeof e=="function"&&(t=e,e={}),this.ondata=t;var n=e&&e.dictionary&&e.dictionary.subarray(-32768);this.s={i:0,b:n?n.length:0},this.o=new Et(32768),this.p=new Et(0),n&&this.o.set(n)}return i.prototype.e=function(e){if(this.ondata||tn(5),this.d&&tn(4),!this.p.length)this.p=e;else if(e.length){var t=new Et(this.p.length+e.length);t.set(this.p),t.set(e,this.p.length),this.p=t}},i.prototype.c=function(e){this.s.i=+(this.d=e||!1);var t=this.s.b,n=D5(this.p,this.s,this.o);this.ondata(ca(n,t,this.s.b),this.d),this.o=ca(n,this.s.b-32768),this.s.b=this.o.length,this.p=ca(this.p,this.s.p/8|0),this.s.p&=7},i.prototype.push=function(e,t){this.e(e),this.c(t)},i})(),lu=(function(){function i(e,t){this.v=1,this.r=0,Bl.call(this,e,t)}return i.prototype.push=function(e,t){if(Bl.prototype.e.call(this,e),this.r+=e.length,this.v){var n=this.p.subarray(this.v-1),r=n.length>3?U5(n):4;if(r>n.length){if(!t)return}else this.v>1&&this.onmember&&this.onmember(this.r-n.length);this.p=n.subarray(r),this.v=0}Bl.prototype.c.call(this,t),this.s.f&&!this.s.l&&!t&&(this.v=au(this.s.p)+9,this.s={i:0},this.o=new Et(0),this.push(new Et(0),t))},i})(),N5=typeof TextDecoder<"u"&&new TextDecoder,F5=0;try{N5.decode(L5,{stream:!0}),F5=1}catch{}});var uu,hu=_t(()=>{uu=[[.73,.56,.36],[.55,.44,.3],[.37,.32,.24],[.22,.18,.14],[.08,.13,.18],[.15,.18,.23],[.64,.57,.44],[.34,.28,.22],[.59,.44,.28],[.85,.7,.47],[.94,.79,.57],[.49,.39,.27],[.19,.16,.15],[.13,.16,.18],[.17,.35,.32],[.19,.06,.03],[.11,.06,.04],[.42,.23,.12],[.85,.56,.16],[1,.62,.18],[.06,.06,.05],[.05,.04,.04],[.02,.02,.04],[.02,.05,.07],[.06,.12,.18],[.49,.18,.06],[.93,.42,.09],[.11,.08,.09],[1,.87,.3],[1,1,.68],[.95,.83,.61],[.17,.38,.38],[.07,.16,.33],[.03,.2,.14],[.57,.07,.07],[.92,.54,.09],[1,.65,.14],[1,1,.51],[.1,.35,.46],[.39,.07,.06],[.03,.11,.24],[1,.95,.61],[.12,.42,.27],[.02,.04,.09],[.23,.46,.42],[.22,.27,.11],[.44,.32,.2],[.14,.07,.04],[.04,.06,.03],[.05,.09,.05],[.09,.14,.05],[.17,.21,.05],[.25,.17,.04],[.23,.08,.03],[.37,.16,.04],[.4,.28,.07],[.04,.05,.02],[.1,.13,.04],[.24,.22,.11],[.18,.15,.13],[.03,.18,.25],[.32,.43,.51],[.19,.31,.08],[.18,.14,.1],[.08,.16,.14],[.29,.04,.04],[.07,.03,.04],[.37,.11,.05],[.02,.03,.05],[.13,.07,.04],[.1,.2,.15],[.35,.18,.07],[.26,.13,.08],[.26,.23,.27],[.08,.07,.04],[.04,.08,.08],[.54,.35,.14],[.82,.61,.34],[.07,.14,.09],[.13,.05,.03],[.27,.11,.05],[.93,.56,.26],[.2,.35,.43],[.77,.67,.51],[.05,.11,.12],[.37,.21,.12],[.56,.21,.12],[.21,.35,.09],[.09,.23,.08],[1,.59,.04],[.22,.27,.56],[1,.19,.13],[.19,.13,.09],[.15,.38,.37],[.63,.87,.97],[.8,.8,.8],[.16,.25,.27],[.01,.01,.01],[.18,.13,.07],[.08,.15,.03],[.61,.34,.11],[.06,.04,.02],[.61,.34,.11],[.01,.04,.02],[.12,.17,.05],[.2,.24,.04],[.74,.27,.18],[.24,.16,.11],[.24,.16,.11],[.24,.16,.11],[.42,.23,.12],[.19,.06,.03],[.24,.16,.11],[.8,.8,.8],[.33,.32,.07],[.03,.05,.04],[.37,.09,.03],[.24,.1,.03],[.28,.22,.09],[.54,.29,.1],[1,.52,.06],[.45,.08,.01],[.36,.14,.03],[.06,.09,.03],[.22,.17,.04],[.33,.33,.3],[.84,.43,.15],[.17,.13,.04],[.47,.34,.12],[.75,.93,.93],[.91,.98,.99],[.49,.39,.27],[.08,.13,.18],[.08,.14,.03],[.12,.17,.06],[.05,.08,.05],[.33,.2,.06],[.19,.21,.04],[.12,.11,.03],[.29,.1,.17],[.46,.33,.12],[.24,.28,.06],[.01,.01,0],[.05,.01,.01],[.03,.01,.01],[.74,.65,.47],[.74,.65,.47],[.15,.01,.01],[0,.01,.01],[.45,.23,.05],[.07,.01,.01],[.17,.14,.09],[.04,.02,.01],[.04,.01,.01],[.02,.03,.01],[.01,.01,.01],[.15,.05,.02],[1,.53,.15],[.02,.01,.01],[.07,.03,.02],[.01,.02,.01],[.22,.13,.07],[.22,.13,.07],[.22,.13,.07],[.22,.13,.07],[.22,.13,.07],[.22,.13,.07],[.22,.13,.07],[.22,.13,.07],[.22,.13,.07],[.6,.38,.21],[.09,.02,0],[.51,.33,.12],[.01,0,0],[1,.61,.16],[1,.61,.16],[1,.61,.16],[1,.61,.16],[1,.61,.16],[1,.61,.16],[.12,.04,.01],[.31,.17,.07],[.08,.02,.02],[.08,.02,.02],[.08,.02,.02],[.01,.01,.02],[.41,.34,.23],[.22,.08,.02],[.05,.02,.01],[.02,.04,.03],[0,.01,.01],[.3,.08,.02],[.12,.06,.04],[.26,.16,.07],[.55,.38,.22],[.47,.23,.07],[.16,.13,.02],[.02,0,.01],[.8,.8,.8],[.01,.03,.02],[.02,.03,.02],[.02,.04,.02],[.02,.03,.02],[.04,.06,.02],[.02,.02,.02],[.67,.61,.49],[.02,.03,.08],[.01,.04,.03],[.24,.02,.02],[.5,.22,.02],[.67,.61,.46],[.8,.8,.8],[.8,.8,.8],[.8,.8,.8],[.8,.8,.8],[.8,.8,.8],[.8,.8,.8],[.8,.8,.8],[.8,.8,.8],[.8,.8,.8],[.8,.8,.8]]});async function fu(i,e){let t;if(window[i]){let s=window[i];if(window[i]=null,Uint8Array.fromBase64)t=new Response(Uint8Array.fromBase64(s));else{let o=atob(s),a=new Uint8Array(o.length);for(let l=0;l<o.length;l++)a[l]=o.charCodeAt(l);t=new Response(a)}}else t=await fetch("assets/"+i.toLowerCase()+".gz");if(!t.ok)throw new Error(i+" "+t.status);let n=t.body;if(e){let s=Number(t.headers.get("Content-Length")),o=0,a=-1;n=n.pipeThrough(new TransformStream({transform(l,c){o+=l.byteLength;let u=Math.floor(o/65536);(u!==a||o===s)&&(a=u,e(o,s)),c.enqueue(l)}}))}if(typeof DecompressionStream=="function")return n.pipeThrough(new DecompressionStream("gzip"));let r;return n.pipeThrough(new TransformStream({start(s){r=new lu(o=>{o.length&&s.enqueue(o)})},transform(s){r.push(s)},flush(){r.push(new Uint8Array,!0)}}))}async function hs(i,e){return new Uint8Array(await new Response(await fu(i,e)).arrayBuffer())}async function ua(i,e,t,{key:n="WORLD",detail:r=!1}={}){let s=(await fu(n,t)).getReader(),o=new Uint8Array;async function a(M){if(!o.length){let x=await s.read();if(x.done)throw new Error("Incomplete WORLD file");o=x.value}if(M<=o.length){let x=o.subarray(0,M);return o=o.subarray(M),x}let E=new Uint8Array(M),R=0;for(;R<M;){let x=Math.min(M-R,o.length);if(E.set(o.subarray(0,x),R),R+=x,o=o.subarray(x),R<M){let v=await s.read();if(v.done)throw new Error("Incomplete WORLD file");o=v.value}}return E}let l=M=>new DataView(M.buffer,M.byteOffset,M.byteLength),c=[];function u(M,E){M.computeBoundingBox(),M.computeBoundingSphere();let R=new ft(M,e);R.level=E,R.matrixAutoUpdate=!1,i.add(R),c.push(R)}function h(M,E,R,x){let v=new ut;return v.setAttribute("position",new Ze(M,3)),v.setAttribute("kind",new Ze(E,1)),v.setAttribute("heat",new Ze(R,1,!0)),x&&(v.setAttribute("visibility",new Ze(new Uint8Array(E.length).fill(160),1,!0)),v.setAttribute("outdoors",new Ze(new Uint8Array(E.length),1,!0))),x&&v.setAttribute("uv",new Ze(x,2)),v}for(;;){let M=l(await a(4)).getUint32(0,!0);if(M===10)break;let E=l(await a(32)),R=E.getUint32(0,!0),x=E.getUint32(4,!0),v=[8,12,16].map(Z=>E.getFloat32(Z,!0)),I=[20,24,28].map(Z=>E.getFloat32(Z,!0)),L=await a(R*10+x*2),N=0,V=new Float32Array(R*3);for(let Z=0;Z<3;Z++,N+=R*2)for(let z=0;z<R;z++)V[z*3+Z]=v[Z]+(L[N+z]+256*L[N+R+z])*I[Z];let W=h(V,L.slice(N,N+R),L.slice(N+R,N+2*R));N+=2*R,W.setAttribute("visibility",new Ze(L.slice(N,N+R),1,!0)),W.setAttribute("outdoors",new Ze(L.slice(N+R,N+2*R),1,!0)),N+=2*R;let X=new Uint16Array(x);for(let Z=0,z=0;Z<x;Z++)X[Z]=z=z+L[N+Z]+256*L[N+x+Z]&65535;W.setIndex(new Ze(X,1)),u(W,M)}let d=l(await a(4)).getUint32(0,!0);for(let M=0;M<d;M+=12e3){let E=Math.min(12e3,d-M),R=new Float32Array(E*3),x=new Float32Array(E*2),v=new Uint8Array(E),I=new Uint8Array(E),L=l(await a(E*28)),N=0,V=()=>{let W=L.getFloat32(N,!0);return N+=4,W};for(let W=0;W<E;W++)R[3*W]=V(),R[3*W+1]=V(),R[3*W+2]=V(),x[W*2]=V(),x[W*2+1]=V(),v[W]=V(),I[W]=V()*255;u(h(R,v,I,x),1)}if(r){if(o.length||!(await s.read()).done)throw new Error("Unexpected data in "+n);return c}let p=e?.uniforms?.snowfall||{value:0},g=typeof document>"u"?()=>{}:$h(i,p),y=new _n(new Jr(1,1,7,1),new je({uniforms:{snowfall:p},vertexShader:`varying vec3 p;varying float h; void main(){
   h=position.y+.5; p=(instanceMatrix*vec4(position,1.)).xyz;
   gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:`varying vec3 p;varying float h;uniform float snowfall;void main(){
    vec3 n=normalize(cross(dFdx(p),dFdy(p)));
    float bark=fract(sin(dot(floor(p*5.),vec3(.48,15.3,3.2)))*1524.);
    if(h<.07+bark*.09) discard;
    vec3 c=vec3(.045,.103,.118)*(.87+.28*bark)*(.55+max(dot(n,vec3(-.6,-.4,.6)),0.)+.45*h);
    c+=vec3(.112,.157,.205)*smoothstep(.23,.92,h)*(.41+.59*bark)*min(1.55,snowfall);
    gl_FragColor=vec4(mix(c,vec3(.2,.32,.46),1.-exp(-length(p-cameraPosition)*.00094)),1.);
  }`}),4e4),m=0,f=new wt,A=new Uint8Array(await new Response(new ReadableStream({async pull(M){if(o.length){M.enqueue(o),o=new Uint8Array;return}let E=await s.read();E.done?M.close():M.enqueue(E.value)},cancel:M=>s.cancel(M)})).arrayBuffer()),w=0,S=l(A),T=()=>{let M=S.getFloat32(w,!0);return w+=4,M};for(;w<A.length;){let M=T(),E=T(),R=T(),x=T(),v=T(),I=T(),L=T();L===1&&g(M,E,R,x,I);for(let N=0;N<(L===1?1:2);N++)f.position.set(M,E,R+I*(L===1?.47:.39+.2*N)),f.scale.set(x*(L===1?.108:.48-.14*N),I*(L===1?.72:.87),v*(L===1?.108:.48-.14*N)),f.rotation.set(Math.PI/2,M+N,.086*Math.sin(M+N*8)),f.updateMatrix(),y.setMatrixAt(m++,f.matrix)}return y.count=m,i.add(y),c}function du(){let i=new Uint8Array(1024);for(let[t,n]of uu.entries()){let r=n.map(o=>Math.pow(o,.55));[0,1,9,10,11].includes(t)&&(r[2]*=1.12),[4,5,13].includes(t)&&r.splice(0,3,.21,.32,.44),(t===58||t===59)&&r.splice(0,3,.27,.32,.34);let s=0;[28,81,100,102,122,126,149,157,170,174,175,176,177,178,179].includes(t)&&(s=255),t===25&&(s=180),t===26&&(s=239),t===27&&(s=75),t===24&&(s=36),(t===31||t===44)&&(s=95),i.set([...r.map(o=>Math.min(255,255*o)),s],t*4)}let e=new Ft(i,256,1);return e.needsUpdate=!0,e}function pu(i){let e=new gn,t=new ha,n=new ha(999,999,999),r=new kt,s=new ha,o=new ha,a=[],l=0;function c(u){if(!(l===i.length&&n.distanceToSquared(u)<2.25)){l=i.length,n.copy(u),r.min.copy(u),r.max.copy(u),r.expandByScalar(2.2),a=[];for(let h of i){let d=h.geometry;if(!d.index||!r.intersectsBox(d.boundingBox))continue;let p=d.attributes.position,g=d.solid||d.index.array;for(let y=0;y<g.length;y+=3)e.a.fromBufferAttribute(p,g[y]),e.b.fromBufferAttribute(p,g[y+1]),e.c.fromBufferAttribute(p,g[y+2]),r.intersectsTriangle(e)&&a.push(e.clone())}}}return(u,h,d)=>{let p=d?1:Math.max(1,Math.ceil(h.length()/.105));o.copy(h).divideScalar(p);for(let g=0;g<p;g++){if(u.add(o),!d){c(u);for(let y of a){y.closestPointToPoint(u,t),s.subVectors(u,t);let m=s.lengthSq();m<.04&&m>1e-11&&u.addScaledVector(s,.2/Math.sqrt(m)-1)}}u.x=Mn.clamp(u.x,-595,760),u.y=Mn.clamp(u.y,-595,595)}}}var ha,xr=_t(()=>{Nl();cu();bn();hu();ha=O});function mu(i,e=!1){let t=jh.map(m=>new lt(...m)),n={lamps:{value:t.slice(0,24)},clock:{value:0},palette:{value:du()},reflecting:{value:!1},waterTex:{value:null}},r=["wall","rock","roof","wood","floor","sky"],s=["medieval_blocks_02","monastery_stone_floor","dark_wood","rock_surface","roof_slates_03"],o=new Ft(new Uint8Array([128,128,255,255]),1,1);o.needsUpdate=!0;for(let m of["atlas",...s])n[m+"Map"]={value:o};async function a(m){if(n[m+"Map"]&&n[m+"Map"].value!==o)return;let f=await new jr().loadAsync(window.PICS?.[m]||"assets/"+m+".jpg");f.wrapS=Mi,m!=="sky"&&(f.wrapT=Mi),f.anisotropy=4,n[m+"Map"]={value:f}}let l=()=>Promise.all(s.map(a)),c=()=>a("atlas"),u=Promise.all((e?r:[...r,...s,"atlas"]).map(a)),h=new je({uniforms:n,side:xt,vertexShader:`attribute float kind,heat,visibility,outdoors;
 varying float warm,access,daylight;varying vec2 st;varying vec3 p;flat varying float id;
 void main(){p=position;st=uv;id=kind;warm=heat;access=visibility;daylight=outdoors;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:kl+`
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
 }`}),d=new ft(new Kr(6100,48,26),new je({uniforms:n,side:Tt,depthWrite:!1,vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*p,1.);gl_Position.z=gl_Position.w;}",fragmentShader:kl+`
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
 }`}));d.frustumCulled=!1,d.renderOrder=100,i.add(d);let p=new ft(new cn(11e3,11e3),new je({uniforms:n,vertexShader:"varying vec3 p;varying vec4 screen;void main(){p=position;screen=gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:kl+`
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
 }`}));i.add(p);let g=new O(1e3,1e3,1e3);function y(m){if(!(g.distanceToSquared(m)<.16)){g.copy(m);for(let f of t)f.priority=m.distanceToSquared(f)/(1+Math.sqrt(f.w)*.052);t.sort((f,A)=>f.priority-A.priority);for(let f=0;f<24;f++)n.lamps.value[f]=t[f]}}return{shader:h,water:p,u:n,updateLights:y,loadDetails:l,loadArt:c,texturesReady:u}}var kl,gu=_t(()=>{Qh();bn();xr();kl=`
uniform float clock;
varying vec3 p;
const vec3 moon=vec3(-.612,-.758,.226);
const vec3 haze=vec3(.193,.351,.525);
float rand(vec2 a){vec3 q=fract(vec3(a.xyx)*vec3(.1031,.103,.0973));q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
`});var fa,Vl=_t(()=>{fa=[[13.431,118.545,52.221,.777],[15.245,117.497,52.455,1.11],[17.059,116.45,52.253,.824],[18.873,115.403,52.384,1.009],[20.687,114.355,52.371,.99],[22.501,113.308,52.246,.813],[24.315,112.261,52.343,.951],[26.129,111.213,52.471,1.133],[27.943,110.166,52.533,1.221],[29.757,109.119,52.544,1.237],[31.571,108.072,52.575,1.281],[33.385,107.024,52.37,.989],[35.199,105.977,52.177,.715],[37.013,104.93,52.206,.756],[17.158,125,52.18,.719],[18.972,123.953,52.237,.8],[20.786,122.905,52.324,.924],[22.6,121.858,52.449,1.101],[24.414,120.811,52.495,1.167],[26.228,119.764,52.3,.89],[28.042,118.716,52.509,1.186],[29.856,117.669,52.258,.83],[31.67,116.622,52.203,.752],[33.484,115.574,52.426,1.069],[35.298,114.527,52.551,1.247],[37.112,113.48,52.413,1.05],[38.926,112.432,52.382,1.007],[40.74,111.385,52.364,.981],[-33.265,145.505,52.413,1.05],[-31.451,144.457,52.399,1.03],[-29.637,143.41,52.276,.856],[-27.823,142.363,52.264,.84],[-26.009,141.315,52.422,1.063],[-24.195,140.268,52.363,.98],[-22.381,139.221,52.335,.94],[-20.567,138.173,52.191,.736],[-18.753,137.126,52.289,.875],[-16.939,136.079,52.511,1.19],[-15.125,135.031,52.426,1.069],[-13.311,133.984,52.385,1.011],[-11.497,132.937,52.168,.703],[-9.683,131.89,52.479,1.144],[-29.538,151.96,52.529,1.215],[-27.724,150.913,52.42,1.06],[-25.91,149.865,52.218,.774],[-24.096,148.818,52.219,.775],[-22.282,147.771,52.556,1.254],[-20.468,146.724,52.531,1.218],[-18.654,145.676,52.279,.86],[-16.84,144.629,52.158,.688],[-15.026,143.582,52.37,.989],[-13.212,142.534,52.338,.945],[-11.398,141.487,52.556,1.254],[-9.584,140.44,52.16,.691],[-7.77,139.392,52.192,.737],[-5.956,138.345,52.468,1.129],[13.387,137.631,52.462,1.12],[14.327,139.259,52.294,.882],[15.267,140.887,52.413,1.051],[16.207,142.515,52.268,.845],[17.147,144.143,52.396,1.026],[18.087,145.771,52.253,.824],[19.027,147.4,52.368,.986],[19.967,149.028,52.368,.986],[6.868,141.395,52.407,1.042],[7.808,143.023,52.283,.866],[8.748,144.651,52.335,.94],[9.688,146.279,52.467,1.127],[10.628,147.907,52.283,.866],[11.568,149.535,52.522,1.206],[12.508,151.163,52.357,.972],[13.448,152.791,52.337,.943],[-4.585,107.673,52.348,.958],[-3.635,109.319,52.339,.945],[-2.685,110.964,52.217,.773],[-1.735,112.61,52.283,.866],[-.785,114.255,52.225,.784],[.165,115.901,52.514,1.193],[-10.09,110.851,52.348,.958],[-9.14,112.497,52.321,.92],[-8.19,114.142,52.178,.717],[-7.24,115.788,52.528,1.214],[-6.29,117.433,52.198,.745],[-5.34,119.079,52.281,.864],[-19.638,158.408,52.558,1.257],[-17.785,157.339,52.446,1.098],[-15.933,156.269,52.542,1.234],[-14.08,155.2,52.238,.802],[-12.228,154.13,52.262,.837],[-10.375,153.061,52.542,1.234],[-8.523,151.991,52.333,.937],[-6.671,150.922,52.301,.892],[-4.818,149.852,52.583,1.292],[-2.966,148.783,52.267,.843],[-1.113,147.713,52.17,.705],[-16.819,163.29,52.466,1.125],[-14.967,162.22,52.26,.833],[-13.115,161.151,52.509,1.186],[-11.262,160.081,52.196,.743],[-9.41,159.012,52.469,1.13],[-7.557,157.942,52.324,.924],[-5.705,156.873,52.415,1.053],[-3.852,155.803,52.224,.783],[-2,154.734,52.325,.925],[-.148,153.664,52.558,1.257],[1.705,152.595,52.426,1.069],[22.85,133.878,52.229,.79],[24.702,132.809,52.3,.89],[26.554,131.739,52.185,.727],[28.407,130.67,52.211,.763],[30.259,129.6,52.476,1.14],[32.112,128.531,52.448,1.1],[33.964,127.461,52.315,.911],[35.817,126.392,52.426,1.069],[37.669,125.322,52.524,1.208],[39.521,124.253,52.437,1.084],[41.374,123.183,52.439,1.087],[25.668,138.76,52.535,1.223],[27.52,137.69,52.357,.97],[29.373,136.621,52.406,1.041],[31.225,135.551,52.329,.932],[33.078,134.482,52.312,.908],[34.93,133.412,52.433,1.079],[36.782,132.343,52.268,.845],[38.635,131.273,52.413,1.05],[40.487,130.204,52.569,1.272],[42.34,129.134,52.271,.849],[44.192,128.065,52.514,1.193]]});function V5(i){let e=[],t=[],n=[],r=[],s=[],o=O,a=Math.PI,l=4603+i;function c(){return l=1664525*l+1013904223>>>0,l/4294967296}function u(A,w,S,T,M,E){e.push(...A.toArray()),t.push(w,S),n.push(T[0]*M,T[1]*M,T[2]*M),r.push(E)}function h(A,w,S,T){s.push(A,w,S,S,T,A)}function d(A,w,S,T){let M=r.length;for(let E=0;E<6;E++){let R=E/5,x=A.clone().lerp(w,R).addScaledVector(S,-.083*Math.sin(R*a));for(let v=0;v<7;v++){let I=v*a/3,L=T*(1-.55*R);u(x.clone().add(new o(L*Math.cos(I),L*Math.sin(I),0)),v/6,R,[.38,.48,.17],.71+.29*R,105);let N=M+7*E+v;E&&v&&h(N-8,N-7,N,N-1)}}}let p=i%4,g=[17,14,12,25][p],y=[99,107,108,99][p],m=[[.31,.55,.22],[.115,.37,.24],[.095,.36,.245],[.32,.6,.175]][p];for(let A=0;A<g;A++){let w=(A+.4)/g,S=2.399963*A+c()*.43,T=new o(Math.cos(S),Math.sin(S),0),M=new o(-T.y,T.x,0),E=T.clone().multiplyScalar(.05+.12*c());E.z=-.038;let R=T.clone().multiplyScalar(.12+.31*(1-w));R.z=(.31+.98*w+.16*c())*[1.03,.61,1.13,.36][p],d(E,R,T,p===3?.014:.024);let x=r.length,v=(.06+w*.93)*(.84+.3*c()),I=(1-.68*w)*(.62+.29*c()),L=[.16,.206,.235,.096][p]*(.81+.34*c()),N=(1-w)*(.36+c()*.23),V=c()*.95-.475,W=m.map(Z=>Z*(.85+.28*c())),X=p===2?.36:.75;for(let Z=0;Z<=16;Z++){let z=Z/16,ee=L*(.01+.99*Math.pow(Math.sin(z*a),X))*(p===2?1.34-.81*z:1),ce=.24*Math.sin(a*z)-N*z*z;for(let se=0;se<=8;se++){let me=(se-4)/4,Ue=Math.abs(me),Ge=R.clone().addScaledVector(T,z*I).addScaledVector(M,ee*me+V*.21*Math.sin(z*a));p===2&&Ge.addScaledVector(T,-.72*ee*Ue*(1-z)),Ge.z+=v*z+ce+ee*(.37*Ue-.24*me*me+V*me*z+.089*Math.sin(39*z+A)*me*me),u(Ge,se/8,z,W,(.61+.39*w)*(.78+.36*z),y);let Ee=x+Z*9+se;Z&&se&&h(Ee-10,Ee-1,Ee,Ee-9)}}}let f=new ut;for(let[A,w,S]of[["position",e,3],["uv",t,2],["pigment",n,3],["tissue",r,1]])f.setAttribute(A,new st(w,S));return f.setIndex(s),f.computeVertexNormals(),f}function H5(i,e,[t,n,r,s,o]){let a=new ut,l=new Float32Array(n*3);for(let u=0;u<3;u++,e+=2*n)for(let h=0;h<n;h++)l[3*h+u]=s[u]+o[u]*(i[e+h]+256*i[e+n+h]);a.setAttribute("position",new Ze(l,3));for(let[u,h]of[["normal",3],["uv",2],["pigment",3],["tissue",1]]){let d=u==="normal"?new Int8Array(n*h):new Uint8Array(n*h);for(let p=0;p<h;p++,e+=n)for(let g=0;g<n;g++)d[h*g+p]=i[e+g];a.setAttribute(u,new Ze(d,h,h!==1))}let c=new Uint16Array(r);for(let u=0,h=0;u<r;u++)c[u]=h=h+i[e+u]+256*i[e+r+u]&65535;return a.setIndex(new Ze(c,1)),a.name=t,[a,e+r*2]}async function da(i,e,t=!0,n){let r=0,s=0,[o,a]=await Promise.all([hs("BOTANY",n&&(w=>n((r=w)+s))),t?hs("CANOPY",n&&(w=>n(r+(s=w)))):null]),l=new DataView(o.buffer).getUint32(0,!0),c=JSON.parse(new TextDecoder().decode(o.subarray(4,4+l))),u=l+4,h=new je({side:xt,uniforms:e,vertexShader:z5,fragmentShader:k5}),d=[],p=0;function g(w,S,T){if(!S.length)return;let M=new _n(w,h,S.length);S.forEach((E,R)=>{M.setMatrixAt(R,E),M.setColorAt(R,new Xe(p,0,0)),p+=w.attributes.position.count}),M.computeBoundingSphere(),M.range=T,d.push(M),i.add(M)}let y=[];for(let w of c){let[S,T]=H5(o,u,w);u=T;let M=w[0].includes("\u53F6\u75D5"),E=new Map,R=w[1]>=5e3&&w[0].startsWith("E6f")&&!w[0].includes("\u8150\u6B96");R&&y.push(S);for(let x of w[5]){let v=Math.floor(x[3]/12)*100+Math.floor(x[7]/12);E.has(v)||E.set(v,[]),E.get(v).push(new Qe().set(...x,0,0,0,1))}for(let x of E.values())g(S,x,M?115:R?19:32)}let m=y.map(()=>[]),f=Array.from({length:8},()=>[]);for(let[w,[S,T,M,E]]of fa.entries()){let R=.46+E*.56,x=w*2.399,v=new Qe().makeRotationZ(x).scale(new O(R,R,R*(1+.1*Math.sin(w))));if(v.setPosition(S,T,M),f[(w*3+Math.floor(w/4))%8].push(v),w%3!==1&&y.length){let I=.47+.22*E,L=new Qe().makeRotationZ(4*x).scale(new O(I,I,I));L.setPosition(S+.2*E*Math.cos(x),T+.2*E*Math.sin(x),M-.015),m[(w*5+2)%y.length].push(L)}}function A(w,S,T){let M=new Map;for(let E of S){let R=Math.floor(E.elements[12]/16)*50+Math.floor(E.elements[13]/15);M.has(R)||M.set(R,[]),M.get(R).push(E)}for(let E of M.values())g(w,E,T)}if(f.forEach((w,S)=>A(V5(S),w,63)),m.forEach((w,S)=>A(y[S],w,13)),t){if(new DataView(a.buffer).getUint32(0,!0)!==p)throw Error("Botanical lightmap is out of date");let w=Math.ceil(p/2048),S=new Uint8Array(w*2048);S.set(a.subarray(4,p+4));let T=new Ft(S,2048,w,Bn);T.needsUpdate=!0,e.tissueLight={value:T};let M=new Ft(a.subarray(4+p),1536,1536,Bn);M.minFilter=M.magFilter=Zt,M.needsUpdate=!0,e.plantShade={value:M}}return(w,S)=>{for(let T of d)T.visible=!S&&T.boundingSphere.distanceToPoint(w)<T.range}}var z5,k5,Hl=_t(()=>{bn();Vl();xr();z5=`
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
`,k5=`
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
`});function vu(i,e,t,n){let r=new Float32Array(e*3),s=n?45613:1582;for(let c=0;c<r.length;c++)s=Math.imul(s,1664525)+1013904223>>>0,r[c]=s/4294967296;let o=new ut;o.setAttribute("position",new Ze(r,3));let a=new je({uniforms:i,transparent:!0,depthWrite:!1,defines:{SPAN:t+".0",DISTANT:n?"1":"0"},vertexShader:us+`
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
  }`}),l=new bi(o,a);return l.frustumCulled=!1,l.renderOrder=1,{points:l,g:o,count:e}}async function Gl(i,e="SHELTER"){let t=await hs(e),n=t.length/2,r=Math.sqrt(n);if(r!==3456&&r!==864)throw new Error("Invalid snow map");let s=new Uint16Array(n);for(let a=0,l=0;a<n;a++)s[a]=l=l+t[a]+(t[a+n]<<8)&65535;let o=new Ft(s,r,r,fr,ii);o.internalFormat="R16UI",o.needsUpdate=!0,i.coverMap?.value.dispose(),i.coverMap={value:o}}async function _u(i,e,t){await Gl(e,t);let n=[vu(e,6300,26,!1),vu(e,24e3,104,!0)];for(let r of n)i.add(r.points);return(r,s)=>{e.snowfall.value=r;for(let o of n)o.points.visible=r>0&&!s,o.g.setDrawRange(0,Math.min(o.count,Math.round(o.count*r*.52)))}}var us,fs=_t(()=>{bn();xr();us=`
uniform highp usampler2D coverMap;
uniform float snowfall;
float coverHeight(vec2 p){
 vec2 st=(p+vec2(432.,416.))/864.;
 if(any(lessThan(st,vec2(0.)))||any(greaterThanEqual(st,vec2(1.))))return 0.;
 return float(texture(coverMap,st).r)*.03125;
}
`});function G5(i,e,t,n){if(n<51||n>71||e<-40||e>51||t<99||t>170)return!1;if(i===98||i===99||i===104||i===105||i===106)return!0;if(i===50||i===51||i===52||i===87||i===88){let r=e*.8660254-t*.5,s=e*.5+t*.8660254;if(Math.abs(s-113.1)<5.7&&Math.abs(r+34)<15.5||Math.abs(s-113.1)<5.7&&Math.abs(r+88)<15.5)return!0}if(n>55.1||!(i===47||i===50||i===51||i===52||i===56||i===57))return!1;for(let[r,s,o]of fa)if(n>o-.12&&Math.abs(e-r)<1.55&&(e-r)**2+(t-s)**2<2.36)return!0;return!1}function pa(i,e,t){let n=[];for(let a of e){let l=a.geometry;if(!l.index)continue;let{min:c,max:u}=l.boundingBox;if(c.z>80||u.z<51||c.x>54||u.x<-42||c.y>174||u.y<94)continue;let{position:h,kind:d}=l.attributes,p=l.index.array,g=[],y=[];for(let m=0;m<p.length;m+=3){let f=p[m],A=p[m+1],w=p[m+2],S=d.getX(f);if(S===44)for(let T of[f,A,w])n.push(h.getX(T),h.getY(T),h.getZ(T));else{if(G5(S,h.getX(f),h.getY(f),h.getZ(f)))continue;g.push(f,A,w)}y.push(f,A,w)}g.length!==p.length&&(l.setIndex(new Ze(new Uint16Array(g),1)),l.solid=new Uint16Array(y))}if(!n.length)return;let r=new ut;r.setAttribute("position",new st(n,3));let s=new je({side:xt,forceSinglePass:!0,transparent:!0,depthWrite:!1,uniforms:t,vertexShader:`varying vec3 p;
  void main(){p=position;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:us+`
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
   }`}),o=new ft(r,s);o.renderOrder=2,i.add(o)}var Wl=_t(()=>{bn();fs();Vl()});function xu(i){i.fragmentShader=us+i.fragmentShader.replace("uniform bool reflecting;","uniform bool reflecting; uniform sampler2D plantShade;").replace("if(stone){",`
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
    col=mix(col,fogColor,min(.94,fog));`)}var yu=_t(()=>{fs()});var Li,Xl=_t(()=>{Li={main:{key:"regions/overview-66107dd9ae7e",bytes:6495915},snow:{key:"regions/snow-2dcb7d9b7f41",bytes:296008},zones:[{key:"regions/zone--6-3-523ea05ddd77",bytes:2303,bounds:[[-301,182,53,-296,190,81]],art:!1},{key:"regions/zone--6-4-853cae0e4f06",bytes:78467,bounds:[[-307,188,53,-296,208,92],[-307,206,53,-296,226,81],[-307,224,53,-296,240,92],[-303,192,60,-301,194,63],[-306,193,53,-301,203,79],[-307,202,53,-301,212,79],[-307,211,53,-301,221,63],[-307,220,53,-301,230,92],[-306,229,53,-301,238,79],[-304,238,53,-301,246,63],[-302,202,53,-295,212,93],[-302,220,53,-295,230,92],[-302,229,53,-293,238,91],[-302,238,53,-292,247,63]],art:!1},{key:"regions/zone--6-5-38dd83ef22a5",bytes:4028,bounds:[[-302,245,53,-296,259,81]],art:!1},{key:"regions/zone--5-3-c67fb36c4fd4",bytes:130760,bounds:[[-298,171,53,-278,190,93],[-277,170,53,-273,172,78],[-280,170,53,-260,190,90],[-262,171,53,-244,188,90],[-298,178,53,-292,185,85],[-302,184,53,-292,192,93],[-288,173,60,-283,176,63],[-293,175,53,-283,185,85],[-293,184,53,-284,194,93],[-284,171,53,-274,176,90],[-284,175,53,-274,185,90],[-275,170,53,-265,176,77],[-275,175,53,-265,181,89],[-266,171,53,-256,176,77],[-266,175,53,-256,184,90],[-257,173,53,-250,176,77],[-257,175,53,-247,185,90],[-254,184,53,-247,188,57]],art:!1},{key:"regions/zone--5-4-165432386c61",bytes:43043,bounds:[[-298,188,53,-279,208,81],[-298,206,53,-278,223,57],[-298,227,53,-293,239,80],[-277,188,53,-260,208,76],[-279,206,53,-263,213,54],[-262,193,53,-259,204,54],[-257,236,53,-243,244,54],[-302,194,53,-292,203,79],[-298,211,53,-296,220,57],[-293,193,55,-283,203,72],[-284,197,54,-274,203,76],[-284,202,68,-283,203,69],[-268,192,54,-265,194,71],[-275,193,54,-267,198,76]],art:!1},{key:"regions/zone--5-5-9842381852ee",bytes:101620,bounds:[[-298,244,53,-287,262,93],[-297,260,53,-278,280,82],[-285,278,53,-278,289,86],[-280,272,53,-274,280,83],[-280,278,53,-262,298,94],[-257,242,53,-242,258,54],[-260,295,53,-258,297,57],[-301,247,53,-292,257,93],[-298,256,53,-292,265,85],[-294,265,60,-292,267,63],[-293,242,53,-290,248,57],[-293,247,53,-287,257,79],[-293,256,53,-283,264,79],[-293,267,60,-288,275,63],[-288,274,53,-283,283,81],[-284,263,57,-282,266,59],[-283,265,53,-277,274,59],[-284,274,53,-274,284,95],[-283,283,53,-274,293,93],[-275,292,61,-274,293,63],[-275,278,53,-270,284,81],[-275,283,53,-265,293,81],[-266,289,53,-262,293,57],[-247,246,53,-245,248,54]],art:!1},{key:"regions/zone--5-6-f4b96d489d8a",bytes:56721,bounds:[[-269,296,53,-260,308,84],[-262,296,53,-245,316,94],[-249,314,61,-247,316,63],[-275,292,58,-265,302,63],[-266,301,61,-265,303,63],[-266,292,53,-256,302,81],[-266,301,53,-256,310,94],[-257,297,53,-252,302,81],[-257,301,53,-247,311,93],[-256,310,59,-247,316,63]],art:!1},{key:"regions/zone--5--3-35988cbdb35b",bytes:21768,bounds:[[-255,-150,79,-241,-134,108],[-255,-138,79,-253,-137,83]],art:!1},{key:"regions/zone--5--2-067466be1992",bytes:1510,bounds:[[-244,-136,80,-242,-134,83],[-252,-114,75,-250,-111,80],[-252,-113,78,-251,-112,80],[-252,-113,78,-251,-112,80]],art:!1},{key:"regions/zone--5-0-66beb92440a8",bytes:1309,bounds:[[-257,-23,55,-255,-20,59],[-257,-22,55,-256,-20,60]],art:!1},{key:"regions/zone--4--5-b35ee7c7e65c",bytes:53415,bounds:[[-241,-253,61,-239,-250,65],[-194,-281,52,-190,-279,54],[-206,-279,52,-188,-263,58],[-241,-252,64,-239,-251,66],[-205,-279,52,-203,-277,57],[-198,-278,52,-193,-274,54],[-198,-275,52,-193,-267,54]],art:!1},{key:"regions/zone--4--3-74579411c2ad",bytes:155115,bounds:[[-230,-175,75,-228,-172,80],[-245,-151,79,-231,-134,118],[-244,-151,86,-239,-148,105],[-248,-149,82,-238,-139,118],[-247,-140,79,-238,-133,108],[-239,-151,87,-235,-148,91],[-239,-149,82,-231,-139,108],[-239,-140,79,-232,-133,108],[-229,-174,75,-228,-173,80]],art:!1},{key:"regions/zone--4--2-c616a7a7df39",bytes:4005,bounds:[[-244,-136,79,-235,-133,98]],art:!1},{key:"regions/zone--4-1-a6841ce1ecfc",bytes:382149,bounds:[[-232,51,52,-230,54,56],[-217,45,55,-206,63,79],[-212,63,55,-206,70,76],[-207,41,55,-191,46,76],[-208,44,55,-188,64,78],[-208,62,55,-190,71,78],[-232,52,52,-230,54,57],[-212,49,56,-211,50,57],[-215,49,55,-211,59,78],[-215,58,55,-211,61,70],[-212,43,55,-202,50,73],[-212,49,56,-202,59,75],[-212,58,55,-202,68,75],[-204,69,73,-202,71,75],[-203,42,55,-193,50,75],[-203,49,56,-193,59,75],[-203,58,55,-193,68,74],[-195,68,75,-194,69,76],[-194,47,55,-191,50,75],[-194,49,55,-189,59,76],[-194,58,55,-187,65,78]],art:!1},{key:"regions/zone--4-3-2cf9545a043c",bytes:27536,bounds:[[-243,181,53,-228,190,82],[-211,142,53,-209,145,57],[-206,135,53,-188,150,62],[-194,155,53,-189,159,62],[-248,177,58,-238,184,63],[-239,182,53,-234,185,77],[-239,184,53,-229,194,91],[-205,135,54,-202,137,62],[-211,143,56,-209,144,58],[-202,136,59,-201,137,61],[-191,145,53,-188,149,60],[-193,148,54,-190,158,62],[-191,157,59,-189,159,61]],art:!1},{key:"regions/zone--4-4-cba8bb8e9a1e",bytes:117532,bounds:[[-243,188,53,-224,207,90],[-244,236,53,-236,244,54],[-226,193,53,-211,208,79],[-222,206,53,-206,225,90],[-211,224,53,-206,233,59],[-201,199,52,-198,202,57],[-208,215,53,-202,225,63],[-207,227,53,-193,244,91],[-248,185,53,-238,194,77],[-239,193,53,-229,202,77],[-230,188,53,-224,194,77],[-230,193,53,-220,203,63],[-229,202,53,-220,212,77],[-221,211,55,-220,212,56],[-221,197,60,-216,203,63],[-221,202,53,-211,212,90],[-221,211,53,-211,221,77],[-215,220,53,-211,226,59],[-212,208,53,-208,212,77],[-212,211,53,-203,221,77],[-212,220,57,-202,230,63],[-209,229,53,-202,239,79],[-205,238,53,-202,244,57],[-200,200,52,-199,201,57],[-203,222,60,-198,230,63],[-203,229,53,-194,239,92],[-203,238,53,-193,248,90]],art:!1},{key:"regions/zone--4-5-bedc3762197b",bytes:90708,bounds:[[-244,242,53,-235,257,54],[-233,283,53,-224,298,54],[-226,281,53,-207,298,76],[-203,242,53,-188,262,79],[-197,260,53,-188,279,91],[-208,281,53,-188,298,92],[-220,292,54,-211,298,76],[-212,290,54,-208,293,73],[-212,292,67,-211,293,73],[-202,247,53,-193,257,59],[-199,257,53,-193,266,79],[-197,265,53,-193,275,79],[-196,274,53,-195,284,57],[-198,283,53,-193,293,79],[-202,292,53,-193,302,79],[-194,239,60,-191,248,79],[-192,247,53,-188,256,63],[-194,256,53,-186,266,92],[-194,265,53,-185,275,84],[-194,283,53,-186,293,92],[-194,292,53,-187,302,79]],art:!1},{key:"regions/zone--4-6-fb73ddcca52c",bytes:172480,bounds:[[-243,296,53,-224,316,86],[-243,314,53,-227,323,94],[-226,296,53,-206,316,84],[-224,314,53,-208,324,94],[-208,296,53,-190,316,91],[-207,314,53,-201,319,63],[-248,304,53,-238,311,59],[-248,310,53,-238,320,81],[-239,309,53,-236,311,57],[-239,310,53,-229,320,95],[-238,319,53,-229,322,81],[-227,299,54,-223,302,71],[-230,312,53,-220,318,81],[-230,321,53,-220,323,63],[-221,310,53,-211,320,95],[-221,319,53,-211,324,81],[-211,303,53,-202,311,79],[-212,310,53,-202,320,81],[-212,319,53,-207,322,81],[-203,301,53,-193,311,92],[-203,310,53,-196,317,79],[-194,301,60,-190,307,63]],art:!1},{key:"regions/zone--3--5-41ae4d6296e1",bytes:531304,bounds:[[-184,-285,52,-174,-278,56],[-191,-280,52,-170,-261,64],[-172,-277,52,-167,-268,55],[-147,-298,52,-136,-278,60],[-143,-280,52,-136,-275,60],[-194,-281,52,-184,-274,58],[-194,-275,52,-184,-265,61],[-193,-266,52,-184,-257,61],[-180,-285,52,-175,-283,54],[-185,-284,52,-175,-274,59],[-185,-275,52,-175,-265,64],[-185,-266,52,-177,-258,59],[-176,-284,52,-167,-274,54],[-176,-275,52,-166,-266,58],[-175,-266,52,-172,-263,54],[-166,-273,52,-164,-269,54],[-143,-295,53,-141,-293,55],[-147,-287,53,-145,-283,59]],art:!1},{key:"regions/zone--3-1-473a61cfd676",bytes:27516,bounds:[[-190,56,69,-186,64,76],[-189,62,68,-185,65,75],[-143,27,47,-134,41,93],[-140,50,56,-134,61,124],[-145,78,53,-136,82,59],[-141,29,49,-139,32,51],[-140,52,109,-139,55,113],[-140,49,58,-131,59,126]],art:!1},{key:"regions/zone--3-2-64826079b0a7",bytes:35402,bounds:[[-189,97,53,-187,100,57],[-189,98,53,-171,117,57],[-188,121,53,-182,126,56],[-166,85,53,-152,100,59],[-172,98,53,-152,116,59],[-168,131,53,-165,134,57],[-153,80,53,-136,97,59],[-153,99,53,-145,106,62],[-150,122,53,-134,136,63],[-189,98,53,-187,100,58],[-188,123,54,-184,126,56],[-185,122,54,-182,124,56],[-172,113,54,-167,117,56],[-167,132,53,-166,133,58],[-166,89,54,-157,94,60],[-161,99,53,-157,103,60],[-167,132,56,-166,133,58],[-150,83,54,-148,84,60],[-158,86,54,-151,91,60],[-158,95,54,-148,104,62],[-150,103,54,-148,105,62],[-149,80,54,-141,85,60],[-145,92,54,-141,95,60],[-149,95,57,-146,97,59],[-149,104,59,-146,106,62],[-149,122,53,-144,124,62],[-138,78,55,-133,86,59],[-139,89,54,-136,91,60],[-138,124,54,-134,127,62]],art:!1},{key:"regions/zone--3-3-260ac21936e7",bytes:18803,bounds:[[-190,146,53,-177,154,63],[-181,153,53,-176,164,62],[-170,139,53,-155,151,65],[-166,158,53,-161,161,62],[-150,134,53,-135,152,63],[-179,150,53,-177,155,63],[-181,161,54,-177,164,62],[-170,146,53,-168,149,63],[-169,148,53,-168,151,63],[-158,139,61,-157,140,64],[-165,158,54,-161,161,62],[-151,134,53,-148,136,63],[-158,139,53,-155,143,65],[-150,149,54,-148,151,62],[-149,134,53,-146,137,63],[-148,150,59,-146,152,61],[-139,137,54,-135,140,62],[-136,139,59,-135,140,61]],art:!1},{key:"regions/zone--3-5-7005c42a9649",bytes:16170,bounds:[[-190,260,53,-187,262,80],[-190,260,53,-186,280,91],[-190,278,53,-186,297,91],[-191,274,53,-186,284,63]],art:!1},{key:"regions/zone--3--6-23c04e261e51",bytes:1067,bounds:[[-140,-299,52,-136,-296,60],[-140,-300,53,-132,-296,55]],art:!1},{key:"regions/zone--3-0-f5d7bb1a6895",bytes:8186,bounds:[[-142,20,47,-134,28,93]],art:!1},{key:"regions/zone--2--6-fb971015ddaf",bytes:2752,bounds:[[-136,-300,52,-126,-296,60],[-130,-299,53,-127,-297,55]],art:!1},{key:"regions/zone--2--5-764ef630ce3b",bytes:84714,bounds:[[-133,-298,52,-120,-279,60],[-135,-277,50,-116,-260,62],[-122,-262,38,-116,-252,60],[-118,-264,51,-115,-260,59],[-118,-261,37,-105,-242,60],[-135,-275,53,-133,-274,54],[-134,-275,53,-133,-274,55],[-124,-292,53,-121,-286,55],[-125,-277,55,-122,-274,56],[-130,-274,53,-121,-265,62],[-125,-266,52,-121,-259,60],[-122,-288,54,-121,-287,55],[-122,-273,52,-117,-265,61],[-122,-266,51,-112,-256,61],[-120,-257,51,-112,-248,59],[-115,-248,50,-112,-243,57],[-113,-257,50,-107,-247,59],[-113,-248,50,-103,-238,59]],art:!1},{key:"regions/zone--2-0-d5c6fdf9b93c",bytes:759329,bounds:[[-122,5,55,-116,10,81],[-136,8,47,-116,28,108],[-114,-26,55,-98,-8,152],[-114,-10,55,-98,10,175],[-118,-5,47,-98,10,157],[-118,8,47,-98,27,95],[-100,-26,55,-80,-8,161],[-99,-25,128,-84,-15,151],[-100,-10,47,-80,10,192],[-100,8,53,-80,28,131],[-136,14,49,-130,22,92],[-129,8,54,-121,13,83],[-131,13,49,-121,23,96],[-131,22,54,-121,32,109],[-114,3,56,-112,5,76],[-122,5,49,-112,14,92],[-122,13,56,-112,23,95],[-122,22,54,-112,32,95],[-105,-25,149,-103,-23,154],[-108,-23,57,-103,-13,142],[-111,-14,64,-105,-4,150],[-113,-5,49,-103,5,158],[-113,4,49,-103,13,139],[-112,14,56,-103,21,86],[-104,-25,140,-96,-22,147],[-104,-23,57,-94,-16,147],[-98,-8,184,-95,-4,193],[-104,-5,49,-94,5,158],[-104,4,49,-94,14,150],[-104,13,54,-95,23,95],[-94,-25,131,-87,-22,151],[-95,-23,64,-85,-13,159],[-91,-14,129,-85,-9,145],[-95,-4,49,-85,5,150],[-95,4,56,-86,12,150],[-95,14,93,-85,20,104],[-86,-18,98,-78,-13,154],[-86,-5,56,-76,4,162],[-86,22,53,-76,32,86]],art:!1},{key:"regions/zone--2-1-54c8b1571922",bytes:1039093,bounds:[[-136,26,47,-116,46,124],[-136,44,47,-116,64,142],[-134,62,47,-116,82,124],[-118,27,53,-98,46,98],[-118,44,53,-98,64,124],[-118,62,47,-98,82,124],[-116,65,54,-111,74,60],[-100,26,53,-80,46,86],[-100,44,53,-80,64,61],[-100,62,49,-72,90,88],[-95,74,56,-86,82,60],[-140,22,49,-130,32,103],[-137,31,49,-131,41,92],[-133,40,49,-130,50,91],[-136,58,58,-130,68,122],[-132,68,109,-130,70,113],[-130,31,57,-121,40,97],[-131,40,56,-121,50,126],[-130,49,49,-121,58,143],[-131,61,58,-121,67,122],[-130,67,68,-123,77,126],[-125,76,68,-121,85,113],[-121,31,54,-112,41,95],[-122,40,54,-112,50,115],[-122,50,56,-112,59,125],[-122,58,49,-112,68,126],[-122,68,49,-112,77,67],[-122,76,49,-112,86,126],[-112,25,93,-104,32,98],[-113,31,54,-103,41,97],[-113,40,53,-103,50,81],[-113,49,54,-103,59,113],[-113,58,54,-103,68,113],[-111,67,58,-103,77,126],[-113,76,49,-108,86,143],[-104,22,54,-94,32,95],[-104,31,53,-94,41,86],[-104,40,53,-94,50,58],[-104,49,53,-95,59,75],[-104,58,53,-94,65,64],[-104,68,54,-94,76,114],[-95,25,54,-85,32,86],[-95,31,53,-85,41,64],[-95,40,53,-85,50,59],[-93,51,53,-85,59,56],[-95,58,53,-85,68,58],[-95,67,53,-85,77,79],[-95,78,56,-88,83,60],[-92,78,57,-88,81,60],[-92,78,57,-88,81,60],[-86,31,53,-76,41,56],[-86,58,53,-76,68,73],[-86,76,56,-83,86,58],[-82,74,57,-81,76,58]],art:!0},{key:"regions/zone--2-2-016dab92a6dc",bytes:1025433,bounds:[[-134,80,55,-116,92,124],[-136,125,59,-133,127,61],[-118,80,47,-98,100,142],[-114,98,49,-99,118,113],[-102,116,53,-98,122,85],[-100,81,47,-78,100,114],[-100,73,49,-65,109,124],[-98,77,56,-80,100,63],[-95,80,56,-83,107,61],[-100,90,47,-76,118,100],[-92,93,56,-79,108,63],[-100,116,55,-80,134,102],[-120,86,58,-113,95,122],[-115,94,58,-112,100,114],[-112,85,49,-103,95,143],[-113,94,54,-103,104,126],[-109,103,54,-103,113,85],[-104,112,54,-103,114,57],[-104,76,55,-94,86,122],[-104,85,56,-94,95,126],[-104,94,49,-94,104,96],[-104,104,77,-94,113,93],[-104,112,54,-95,122,85],[-99,121,56,-94,131,85],[-95,76,55,-85,86,87],[-95,85,49,-85,95,113],[-95,85,56,-85,95,61],[-95,94,49,-85,104,100],[-95,103,56,-85,112,102],[-95,112,56,-85,122,96],[-95,121,56,-86,131,103],[-95,130,57,-86,134,83],[-86,94,56,-79,104,63],[-86,103,54,-76,113,100],[-86,112,56,-76,122,96],[-86,130,57,-81,133,83],[-97,77,56,-80,104,60]],art:!0},{key:"regions/zone--2-3-8ffb82d5368f",bytes:1201,bounds:[[-134,173,53,-132,176,58],[-134,174,56,-132,175,58]],art:!1},{key:"regions/zone--2--4-737960cbbba1",bytes:94015,bounds:[[-113,-244,36,-98,-224,59],[-102,-226,49,-98,-221,56],[-100,-232,36,-94,-224,57],[-100,-226,36,-83,-206,58],[-90,-208,38,-80,-191,59],[-110,-239,50,-103,-229,58],[-105,-230,54,-103,-228,56],[-104,-240,55,-103,-239,56],[-104,-239,49,-97,-229,58],[-104,-230,49,-94,-220,58],[-99,-221,49,-94,-214,58],[-95,-225,49,-91,-220,56],[-95,-221,49,-85,-211,58],[-94,-212,50,-85,-202,59],[-88,-203,51,-85,-198,57],[-86,-212,50,-80,-202,59],[-86,-203,51,-76,-193,60]],art:!1},{key:"regions/zone--2--3-2b32307c2689",bytes:97730,bounds:[[-97,-178,47,-80,-170,69],[-99,-172,47,-80,-152,69],[-89,-154,47,-80,-139,61],[-98,-172,53,-94,-166,63],[-98,-167,49,-94,-163,63],[-95,-175,49,-85,-166,64],[-95,-167,49,-85,-157,64],[-91,-158,49,-85,-148,58],[-86,-176,53,-76,-167,64],[-86,-166,53,-77,-157,58],[-86,-158,53,-77,-148,64]],art:!1},{key:"regions/zone--1--4-9bdde57c3fa1",bytes:61642,bounds:[[-82,-204,38,-73,-188,61],[-62,-198,47,-44,-188,69],[-46,-191,50,-44,-188,53],[-77,-195,56,-75,-193,58],[-77,-194,52,-70,-184,61],[-54,-197,49,-50,-193,63],[-59,-194,49,-49,-184,64],[-49,-197,53,-45,-193,63],[-50,-194,49,-41,-184,64]],art:!1},{key:"regions/zone--1--3-7e4d965e9dd9",bytes:583526,bounds:[[-82,-190,39,-62,-170,73],[-82,-172,53,-62,-152,58],[-82,-154,47,-62,-134,124],[-64,-190,49,-44,-170,69],[-64,-172,53,-44,-152,58],[-64,-154,47,-44,-134,136],[-61,-153,68,-45,-142,104],[-46,-190,47,-33,-170,61],[-46,-172,47,-26,-152,115],[-46,-154,47,-26,-134,136],[-83,-194,52,-76,-184,61],[-81,-185,49,-76,-175,65],[-84,-149,49,-76,-141,64],[-77,-185,49,-67,-175,72],[-76,-176,53,-68,-168,65],[-74,-166,53,-67,-159,58],[-75,-155,53,-67,-149,55],[-76,-149,53,-70,-139,58],[-77,-140,49,-67,-130,86],[-67,-191,49,-58,-184,64],[-68,-185,53,-61,-176,72],[-67,-176,53,-58,-166,58],[-68,-167,53,-59,-157,55],[-67,-158,53,-58,-150,58],[-65,-148,49,-58,-139,113],[-68,-140,49,-58,-130,124],[-59,-185,53,-50,-180,58],[-59,-176,53,-49,-166,55],[-59,-167,53,-53,-159,58],[-58,-158,53,-49,-148,103],[-59,-149,49,-49,-140,113],[-49,-185,49,-40,-175,64],[-48,-176,53,-40,-167,58],[-50,-165,53,-41,-157,55],[-50,-156,49,-40,-148,124],[-50,-149,49,-40,-139,137],[-41,-179,49,-37,-176,58],[-41,-174,49,-33,-166,64],[-40,-167,53,-32,-157,64],[-41,-158,49,-31,-148,123],[-41,-149,56,-33,-139,103],[-40,-140,53,-31,-130,124],[-32,-140,54,-22,-130,106]],art:!1},{key:"regions/zone--1--2-ac6a86282196",bytes:563942,bounds:[[-80,-136,47,-62,-116,98],[-67,-118,55,-62,-108,76],[-67,-94,57,-62,-80,109],[-64,-136,53,-44,-116,136],[-64,-118,53,-44,-98,81],[-64,-100,53,-44,-80,131],[-46,-136,53,-26,-116,115],[-46,-118,53,-26,-98,90],[-46,-100,53,-26,-80,104],[-80,-139,49,-76,-130,84],[-80,-131,57,-76,-125,86],[-77,-131,56,-67,-121,98],[-69,-121,56,-67,-119,74],[-68,-131,56,-58,-121,86],[-68,-122,54,-58,-112,81],[-65,-113,56,-58,-106,81],[-62,-99,57,-58,-94,114],[-67,-95,57,-58,-85,113],[-65,-86,56,-58,-76,103],[-59,-139,53,-49,-130,137],[-59,-131,56,-49,-121,124],[-59,-122,54,-50,-112,105],[-59,-113,56,-49,-103,75],[-59,-104,54,-49,-94,114],[-59,-95,56,-49,-85,127],[-59,-86,56,-49,-77,131],[-50,-140,53,-41,-130,122],[-50,-131,53,-40,-121,113],[-45,-122,71,-40,-115,82],[-49,-109,56,-45,-103,71],[-50,-104,54,-40,-94,108],[-50,-95,56,-40,-85,107],[-41,-131,71,-31,-121,106],[-41,-122,71,-31,-112,95],[-39,-113,56,-31,-103,89],[-41,-104,56,-31,-94,90],[-41,-95,54,-31,-85,90],[-41,-86,54,-34,-76,79],[-31,-120,71,-26,-112,82],[-32,-113,56,-22,-103,88]],art:!1},{key:"regions/zone--1--1-a510fd27057a",bytes:255267,bounds:[[-65,-82,57,-62,-79,99],[-64,-82,53,-44,-63,109],[-51,-63,54,-44,-52,80],[-46,-82,52,-26,-62,99],[-46,-64,54,-26,-44,88],[-40,-46,53,-26,-26,109],[-61,-77,63,-58,-75,95],[-59,-77,54,-49,-68,103],[-52,-67,56,-49,-63,79],[-50,-86,54,-40,-76,103],[-50,-77,72,-40,-67,95],[-50,-67,56,-40,-58,88],[-47,-58,54,-40,-49,79],[-42,-50,56,-40,-48,73],[-41,-77,54,-32,-67,79],[-41,-68,54,-31,-58,88],[-39,-59,86,-33,-50,88],[-40,-50,56,-31,-40,88],[-37,-41,54,-31,-31,111],[-40,-32,57,-31,-22,111],[-32,-70,53,-25,-67,58],[-32,-66,53,-24,-58,64],[-32,-49,54,-22,-40,108],[-32,-41,56,-22,-31,131],[-32,-32,56,-22,-22,130]],art:!1},{key:"regions/zone--1-0-db8be36976e0",bytes:536100,bounds:[[-82,-21,47,-62,-8,151],[-82,-10,49,-62,10,148],[-82,8,53,-62,28,95],[-64,-22,47,-44,-8,122],[-64,-10,47,-44,10,122],[-64,8,53,-44,28,100],[-46,-28,54,-26,-16,109],[-46,2,47,-41,10,53],[-46,8,47,-26,28,91],[-86,-14,49,-76,-4,142],[-84,9,93,-76,14,95],[-85,13,54,-76,23,95],[-71,-17,49,-67,-13,100],[-77,-14,49,-68,-4,113],[-77,-5,54,-67,5,100],[-77,4,54,-67,11,98],[-76,13,54,-67,23,86],[-77,22,53,-67,32,62],[-68,-21,49,-58,-13,113],[-67,-13,54,-58,-4,123],[-68,-4,85,-58,5,113],[-68,4,54,-58,14,106],[-68,13,53,-58,23,89],[-68,22,53,-58,32,58],[-58,-20,49,-49,-13,113],[-59,-14,49,-49,-4,113],[-59,-5,54,-49,5,113],[-59,4,56,-49,14,100],[-59,13,54,-49,23,97],[-59,22,54,-52,32,89],[-43,-24,67,-40,-22,71],[-50,-23,67,-40,-13,79],[-50,-14,49,-47,-4,113],[-50,-5,49,-44,4,51],[-50,6,49,-41,13,89],[-50,14,54,-40,23,97],[-49,22,79,-40,32,97],[-41,-23,67,-34,-19,73],[-41,15,49,-32,23,84],[-41,22,49,-31,32,89]],art:!1},{key:"regions/zone--1-1-821bb1c74369",bytes:2250805,bounds:[[-82,26,53,-62,46,63],[-82,44,53,-62,67,79],[-97,49,49,-38,90,89],[-85,62,56,-62,83,62],[-83,62,54,-63,83,62],[-64,26,53,-44,46,108],[-96,44,49,-38,79,94],[-65,63,47,-44,82,103],[-63,69,56,-47,81,65],[-95,49,49,-29,95,104],[-46,26,47,-26,46,107],[-46,44,47,-26,64,112],[-48,62,47,-26,87,124],[-43,72,55,-41,74,57],[-86,40,53,-76,50,63],[-86,49,53,-76,59,59],[-86,67,54,-76,77,85],[-86,70,56,-76,77,60],[-86,76,55,-76,86,62],[-77,31,53,-67,41,59],[-77,40,53,-67,49,59],[-77,49,53,-67,58,58],[-77,58,53,-67,68,79],[-77,67,56,-67,75,85],[-77,67,55,-67,77,62],[-77,73,56,-72,77,58],[-77,76,56,-67,83,62],[-68,31,53,-58,41,56],[-68,40,53,-58,50,58],[-68,49,53,-58,59,73],[-68,58,54,-59,68,85],[-68,67,56,-58,77,88],[-65,71,56,-63,73,58],[-68,76,49,-58,86,88],[-68,76,56,-58,86,65],[-59,31,53,-49,41,89],[-59,40,53,-49,50,90],[-59,49,53,-49,59,94],[-59,58,56,-50,68,88],[-59,67,49,-49,77,88],[-58,72,56,-49,77,65],[-59,76,56,-49,86,74],[-50,32,54,-40,41,100],[-50,40,54,-40,50,110],[-50,49,54,-40,59,112],[-49,58,49,-40,68,100],[-50,67,49,-40,77,100],[-49,76,54,-40,82,104],[-41,31,54,-31,41,100],[-41,40,54,-31,50,100],[-41,49,65,-33,58,107],[-41,58,49,-31,68,107],[-41,68,56,-32,77,102],[-32,22,49,-22,32,93],[-32,32,49,-22,40,94],[-32,67,106,-26,76,126],[-32,76,56,-22,85,112],[-82,64,56,-42,82,60]],art:!0},{key:"regions/zone--1-2-1610d8d4da8e",bytes:3601467,bounds:[[-82,80,47,-62,100,106],[-77,80,56,-63,100,65],[-86,69,55,-39,107,66],[-95,63,55,-29,114,103],[-82,98,55,-62,114,103],[-88,81,53,-29,118,103],[-82,101,56,-79,105,62],[-82,116,53,-63,131,89],[-64,80,54,-44,100,112],[-64,80,56,-44,97,66],[-84,63,54,-29,114,103],[-64,98,48,-44,118,89],[-63,116,44,-44,136,57],[-47,80,55,-26,100,99],[-45,81,53,-26,100,109],[-46,98,44,-26,118,95],[-46,116,48,-26,136,54],[-85,76,56,-76,86,88],[-86,85,49,-76,95,88],[-86,85,54,-76,95,76],[-86,94,56,-76,104,103],[-81,121,57,-78,130,83],[-77,76,49,-67,86,88],[-77,85,49,-67,95,74],[-77,85,56,-67,95,100],[-77,94,56,-67,104,88],[-77,94,56,-67,104,100],[-77,103,56,-67,113,88],[-77,112,54,-67,122,81],[-76,121,54,-67,127,55],[-68,85,56,-58,95,114],[-68,85,56,-58,94,100],[-68,94,54,-58,103,88],[-68,94,56,-58,104,74],[-68,103,56,-58,113,81],[-68,112,54,-58,122,74],[-68,121,54,-67,122,55],[-58,81,62,-50,86,100],[-59,85,56,-49,95,88],[-59,85,56,-49,95,100],[-59,94,54,-49,104,88],[-59,103,54,-49,113,74],[-59,112,46,-49,122,55],[-54,121,46,-49,129,57],[-50,76,55,-40,86,103],[-50,85,54,-41,95,88],[-50,94,56,-40,104,84],[-50,103,54,-40,112,69],[-50,115,46,-40,121,52],[-50,121,51,-40,131,54],[-41,78,56,-31,86,99],[-41,85,54,-31,95,95],[-40,94,54,-31,104,95],[-41,103,46,-31,113,55],[-41,112,46,-31,122,54],[-41,121,51,-31,131,54],[-38,130,51,-31,138,54],[-32,88,54,-22,95,105],[-32,94,54,-22,104,110],[-32,112,51,-22,122,54],[-32,121,51,-22,131,54],[-83,75,56,-42,100,58]],art:!0},{key:"regions/zone--1-3-c02777733e35",bytes:96430,bounds:[[-47,134,46,-44,138,53],[-46,134,44,-26,154,63],[-37,152,44,-26,169,62],[-49,130,46,-42,140,52],[-44,139,46,-40,144,52],[-41,142,46,-31,149,62],[-38,148,46,-31,158,63],[-33,157,46,-31,161,52],[-32,130,51,-22,140,58],[-32,148,51,-22,156,61],[-32,157,46,-22,167,57]],art:!1},{key:"regions/zone-0--3-6c9e653329f2",bytes:101500,bounds:[[-28,-162,55,-20,-152,98],[-28,-154,53,-14,-134,89],[-32,-164,49,-22,-157,86],[-32,-158,49,-22,-149,98],[-29,-149,56,-22,-139,85],[-23,-159,57,-22,-157,80],[-23,-158,57,-20,-149,86],[-23,-148,56,-15,-139,79]],art:!1},{key:"regions/zone-0--2-6f3338b7d4d6",bytes:573117,bounds:[[-28,-136,54,-8,-116,97],[-28,-118,53,-8,-98,94],[-28,-100,52,-8,-80,84],[-10,-130,53,10,-116,123],[-10,-118,53,10,-98,123],[-10,-100,52,10,-80,87],[8,-126,55,13,-116,102],[8,-118,53,23,-98,102],[8,-100,54,28,-80,145],[-25,-129,56,-22,-126,71],[-31,-104,54,-22,-94,90],[-32,-95,54,-22,-85,83],[-23,-139,54,-14,-130,81],[-22,-131,56,-13,-121,85],[-23,-122,54,-13,-112,93],[-23,-113,56,-14,-103,90],[-23,-101,54,-13,-94,83],[-23,-95,53,-15,-85,64],[-14,-129,54,-4,-121,100],[-14,-122,54,-4,-112,102],[-13,-113,54,-4,-103,102],[-14,-104,54,-4,-96,83],[-5,-129,56,5,-121,115],[-4,-121,83,4,-113,124],[-5,-112,54,5,-104,102],[-5,-104,54,5,-94,87],[0,-95,54,5,-88,77],[-3,-85,53,5,-77,55],[4,-129,57,11,-121,101],[8,-122,54,14,-112,102],[4,-113,56,10,-103,102],[4,-103,54,14,-94,104],[4,-95,54,12,-85,87],[5,-86,53,14,-78,87],[13,-114,56,15,-112,82],[14,-111,56,20,-103,87],[13,-104,56,23,-95,94],[14,-95,93,23,-85,121],[22,-99,56,25,-94,82],[22,-86,56,32,-76,155]],art:!1},{key:"regions/zone-0--1-ec4c538e7c31",bytes:663587,bounds:[[-28,-82,52,-8,-62,61],[-28,-64,52,-8,-44,91],[-28,-46,53,-9,-26,130],[-10,-82,52,10,-62,61],[-10,-64,53,10,-44,111],[-9,-46,55,10,-30,108],[15,-82,55,30,-56,140],[8,-82,53,28,-61,119],[22,-77,75,28,-66,105],[8,-68,53,30,-44,140],[25,-62,101,28,-59,103],[8,-46,55,16,-41,91],[-31,-59,54,-22,-50,79],[-20,-86,53,-13,-76,55],[-22,-76,53,-13,-69,58],[-23,-56,54,-14,-49,58],[-23,-50,54,-13,-40,97],[-23,-41,56,-13,-31,130],[-23,-32,56,-13,-22,116],[-14,-80,54,-8,-76,59],[-14,-77,53,-6,-68,61],[-7,-67,53,-5,-61,55],[-11,-56,54,-4,-49,85],[-14,-50,54,-5,-40,100],[-14,-41,56,-4,-31,108],[-14,-32,54,-9,-26,97],[-5,-66,53,5,-59,58],[-5,-58,54,4,-50,91],[-5,-48,99,4,-42,112],[-5,-41,56,5,-33,91],[11,-76,54,13,-74,58],[8,-67,54,14,-58,91],[4,-59,54,14,-49,100],[5,-50,56,12,-41,100],[4,-41,56,7,-38,90],[13,-86,54,23,-76,121],[13,-77,54,23,-67,127],[13,-68,54,23,-58,127],[14,-59,86,23,-51,114],[13,-50,54,23,-44,91],[22,-77,57,32,-67,139],[22,-68,57,32,-58,139],[22,-78,57,28,-58,106]],art:!0},{key:"regions/zone-0-0-0266c6886241",bytes:175145,bounds:[[-28,-28,55,-12,-17,116],[-12,8,49,-10,10,52],[-28,8,47,-8,28,83],[-10,9,-2,10,28,108],[19,4,-1,28,10,56],[8,8,-2,28,28,61],[-31,-23,57,-22,-18,117],[-28,17,49,-25,19,51],[-22,-23,57,-15,-19,97],[-15,10,49,-13,11,51],[-21,13,49,-19,15,51],[-14,9,49,-7,13,51],[-14,22,53,-4,31,109],[-5,18,49,5,23,56],[4,15,54,14,23,61],[16,8,54,23,14,61],[13,13,52,23,23,56],[13,22,54,19,27,61],[22,4,52,30,11,56],[22,13,54,32,21,61]],art:!1},{key:"regions/zone-0-1-209a68715b6f",bytes:459813,bounds:[[-28,26,47,-8,46,108],[-28,44,47,-8,64,108],[-28,62,47,-8,82,107],[-10,26,-2,10,46,108],[-10,44,47,10,64,84],[-10,62,47,10,82,124],[8,26,-2,17,46,56],[8,44,47,15,54,53],[8,65,44,28,82,109],[-32,40,49,-22,50,91],[-30,49,54,-22,58,94],[-28,58,49,-22,63,93],[-23,25,54,-13,32,83],[-22,31,54,-14,40,109],[-23,40,49,-13,50,91],[-21,49,49,-13,58,94],[-23,58,49,-13,68,94],[-20,67,56,-13,75,94],[-13,33,53,-4,38,108],[-14,41,54,-5,49,109],[-14,49,56,-5,59,91],[-14,58,49,-4,68,93],[-11,70,54,-7,77,79],[-5,22,49,5,32,85],[-4,31,49,5,41,109],[-5,40,58,2,49,109],[-4,50,49,5,59,79],[-5,58,49,5,68,105],[-4,68,56,4,77,105],[-5,76,54,5,86,105],[4,23,52,14,32,56],[4,31,49,9,41,56],[11,45,49,13,47,51],[4,51,49,12,56,51],[4,64,54,12,68,105],[4,67,56,14,75,124],[13,71,57,16,76,101],[26,76,52,27,77,57],[22,76,46,32,85,57]],art:!1},{key:"regions/zone-0-2-294b229712ae",bytes:2167557,bounds:[[-28,80,44,-8,100,112],[-28,98,44,-8,118,94],[-28,116,50,-8,136,63],[-10,80,44,10,100,109],[-10,98,50,10,118,64],[-10,116,50,10,136,81],[-9,116,50,10,136,64],[8,80,44,28,100,54],[8,98,50,40,121,63],[8,109,50,43,136,71],[-32,103,46,-22,113,58],[-23,82,57,-13,86,107],[-21,86,54,-13,95,110],[-23,94,46,-15,104,96],[-23,103,51,-15,113,55],[-23,112,51,-16,122,54],[-23,121,51,-14,131,54],[-14,77,54,-4,86,110],[-14,85,54,-4,95,95],[-11,94,46,-4,98,59],[-14,104,51,-4,113,61],[-12,112,51,-4,122,61],[-14,121,51,-4,131,61],[-5,85,46,5,95,92],[-4,95,51,5,103,55],[-5,104,51,1,113,57],[-5,112,51,5,122,61],[-5,121,51,5,131,81],[-5,121,51,5,131,57],[-5,130,51,5,140,75],[5,76,46,14,86,105],[4,85,46,14,95,54],[4,94,51,14,104,54],[6,103,51,14,113,54],[5,115,51,14,121,62],[4,121,51,14,131,75],[4,123,51,10,127,53],[4,130,51,14,140,75],[13,79,46,23,86,52],[13,85,51,23,95,54],[13,94,51,23,104,54],[13,103,51,23,113,58],[13,112,51,23,122,63],[13,121,51,23,131,62],[22,87,51,28,95,54],[22,94,51,31,104,54],[22,112,51,32,122,63],[22,121,52,32,131,58]],art:!1},{key:"regions/zone-0-3-00d879a986fc",bytes:374396,bounds:[[-35,130,50,-4,154,63],[-28,152,44,-8,172,60],[-26,170,44,-8,179,57],[-10,134,50,10,154,70],[-10,152,44,10,172,60],[-10,170,46,-7,173,50],[8,134,46,28,154,68],[8,152,44,25,162,63],[-32,139,51,-22,149,63],[-28,166,46,-22,176,52],[-24,175,46,-22,176,47],[-23,131,51,-13,140,62],[-23,139,51,-13,149,63],[-23,148,51,-13,158,58],[-23,157,51,-13,167,60],[-23,172,51,-13,176,52],[-23,175,46,-16,179,57],[-14,130,51,-4,140,63],[-14,139,51,-4,149,58],[-14,149,51,-4,158,60],[-14,157,51,-4,163,56],[-14,167,46,-4,174,52],[-5,139,51,5,149,61],[-5,148,51,5,158,60],[-3,162,46,5,167,52],[-5,166,46,-2,170,52],[4,139,51,14,149,63],[4,148,51,14,157,60],[4,157,46,14,163,52],[13,131,51,23,140,61],[13,139,51,23,149,63],[13,148,46,23,158,63],[15,157,46,17,158,48],[22,148,46,31,154,60]],art:!1},{key:"regions/zone-1--2-d74894d4e465",bytes:972053,bounds:[[38,-104,52,45,-98,69],[26,-100,52,46,-80,154],[44,-104,50,64,-101,69],[44,-98,50,64,-80,117],[72,-136,44,84,-112,85],[74,-136,59,76,-128,76],[62,-129,44,82,-75,85],[74,-118,59,76,-105,76],[62,-129,44,82,-75,85],[74,-100,59,76,-82,76],[22,-95,54,32,-85,148],[39,-104,65,40,-103,66],[38,-104,53,40,-94,89],[31,-95,53,41,-85,142],[31,-86,56,41,-76,139],[45,-104,51,47,-103,65],[40,-104,51,50,-94,93],[40,-95,51,50,-87,112],[54,-104,51,58,-103,58],[49,-104,51,58,-94,89],[49,-95,53,56,-85,93],[49,-86,56,54,-80,92],[59,-104,51,60,-103,54],[58,-104,51,68,-94,76],[58,-92,53,68,-91,69],[72,-139,52,77,-130,90],[73,-131,51,77,-121,83],[73,-122,54,77,-112,83],[67,-113,51,77,-103,83],[67,-104,51,77,-94,83],[67,-95,51,77,-85,83],[73,-86,51,77,-76,83],[76,-130,54,84,-123,89],[76,-122,54,86,-112,89],[76,-113,54,86,-103,89],[76,-104,54,83,-94,89],[76,-95,54,86,-85,89],[76,-86,54,83,-76,76]],art:!1},{key:"regions/zone-1--1-53b30ae9d2f0",bytes:1730739,bounds:[[24,-82,56,46,-56,170],[25,-80,56,46,-59,112],[25,-77,68,43,-59,98],[25,-82,56,46,-59,106],[26,-80,57,46,-61,108],[26,-80,57,46,-66,105],[24,-70,55,46,-49,153],[26,-67,57,45,-48,119],[26,-64,57,44,-56,105],[43,-82,53,63,-61,140],[44,-64,47,64,-44,129],[54,-46,47,64,-26,78],[63,-82,44,82,-47,89],[73,-75,53,82,-62,75],[62,-75,47,82,-44,94],[74,-64,54,82,-50,75],[62,-46,53,82,-26,80],[22,-77,56,32,-67,106],[22,-68,56,32,-58,106],[22,-59,56,32,-50,139],[31,-77,57,41,-67,171],[31,-77,57,41,-67,103],[31,-77,78,41,-67,103],[31,-68,57,41,-58,139],[31,-68,57,41,-58,104],[31,-68,63,41,-58,103],[31,-59,57,41,-49,139],[40,-85,56,50,-76,127],[40,-77,56,49,-67,139],[40,-68,56,50,-58,139],[40,-59,56,50,-51,127],[49,-76,54,57,-67,127],[49,-68,79,54,-58,130],[49,-59,54,59,-51,116],[54,-48,49,59,-40,63],[54,-41,49,59,-31,63],[59,-70,56,68,-68,78],[58,-58,54,68,-49,95],[58,-50,49,68,-40,82],[59,-41,53,68,-31,63],[59,-32,53,68,-22,63],[67,-77,52,77,-67,90],[68,-68,53,77,-58,90],[67,-59,53,77,-49,82],[67,-50,49,77,-40,91],[67,-40,53,76,-31,55],[67,-32,53,74,-22,55],[76,-68,54,84,-58,75],[76,-59,54,84,-49,75],[78,-41,53,84,-31,55],[26,-80,57,46,-56,106]],art:!0},{key:"regions/zone-1-0-a7293c375ac4",bytes:404105,bounds:[[26,-9,-2,46,10,61],[26,8,-2,40,20,61],[46,-28,-1,64,-8,63],[44,-10,-2,64,10,63],[49,8,46,64,24,72],[62,-28,53,82,-8,59],[62,-10,53,82,10,59],[62,8,47,82,20,63],[29,1,54,32,5,56],[31,-4,52,40,5,61],[31,5,54,41,14,61],[31,13,52,32,15,54],[41,-11,52,50,-4,61],[40,-5,54,50,5,61],[40,4,52,44,8,56],[54,-32,49,59,-22,63],[52,-23,49,58,-13,63],[49,-14,49,59,-4,61],[49,-5,49,59,5,63],[53,4,47,59,14,63],[49,13,47,59,23,73],[52,22,47,58,24,59],[59,-23,53,67,-15,63],[58,-12,53,68,-4,61],[58,-5,53,68,5,63],[58,4,53,68,14,63],[58,13,47,68,23,63],[69,-22,53,76,-15,55],[69,-14,53,75,-10,55],[67,-5,53,77,5,55],[67,4,53,77,14,63],[67,14,49,77,20,63],[76,4,53,86,14,63],[76,13,49,86,20,73]],art:!1},{key:"regions/zone-1-1-63516abb5563",bytes:3388,bounds:[[26,76,44,31,82,57]],art:!1},{key:"regions/zone-1-2-8890c4b198ac",bytes:216052,bounds:[[26,80,44,41,100,53],[12,98,44,46,127,63],[26,116,50,46,136,62],[44,106,44,52,118,53],[44,116,44,60,136,60],[22,103,51,32,113,58],[22,130,51,32,140,60],[31,84,51,33,86,52],[32,85,46,38,95,52],[35,94,51,41,104,61],[31,103,51,41,113,63],[31,112,51,41,119,58],[31,122,51,41,131,60],[31,130,51,41,138,60],[40,99,46,43,104,52],[40,103,46,48,113,63],[40,112,46,50,122,58],[40,121,51,48,131,60],[40,130,46,50,140,56],[49,114,46,54,122,52],[52,121,46,59,131,52],[49,130,46,59,139,57],[58,131,52,60,133,57]],art:!1},{key:"regions/zone-1-3-a4e4aa2d0958",bytes:17641,bounds:[[26,134,44,46,152,60],[44,134,44,56,142,53],[23,139,51,32,149,59],[31,142,46,40,148,52],[40,139,46,45,143,52]],art:!1},{key:"regions/zone-1--3-2d07fcf3fc8f",bytes:18682,bounds:[[72,-139,44,82,-134,89]],art:!1},{key:"regions/zone-2--3-09835347361d",bytes:77973,bounds:[[76,-138,54,104,-134,106],[98,-141,44,118,-134,89],[116,-141,52,118,-135,57],[87,-137,57,95,-135,76],[116,-140,51,117,-139,53],[116,-140,51,118,-131,57]],art:!1},{key:"regions/zone-2--2-6c7c5be86b65",bytes:1930217,bounds:[[76,-136,54,104,-115,100],[80,-129,54,100,-74,114],[80,-129,54,100,-74,97],[96,-136,44,118,-112,85],[104,-131,53,118,-116,76],[98,-129,44,118,-75,85],[116,-103,53,118,-102,57],[98,-129,44,118,-75,85],[116,-90,53,118,-81,57],[116,-131,52,118,-120,57],[116,-117,52,118,-100,57],[116,-97,52,118,-81,57],[76,-139,52,86,-131,92],[77,-130,54,86,-121,77],[79,-122,54,86,-112,71],[81,-112,54,82,-105,56],[80,-104,54,85,-94,70],[76,-86,54,86,-77,89],[85,-138,54,95,-130,106],[85,-131,63,95,-122,97],[85,-131,54,95,-121,97],[85,-122,54,95,-112,97],[85,-122,54,94,-112,97],[85,-113,54,95,-103,115],[85,-113,54,95,-103,97],[85,-104,54,95,-94,102],[86,-104,54,95,-94,97],[85,-95,54,95,-85,97],[85,-95,54,95,-85,97],[85,-86,54,95,-76,97],[94,-139,52,104,-131,92],[94,-130,54,104,-123,89],[94,-131,54,103,-121,77],[94,-122,54,104,-112,89],[94,-122,54,101,-112,71],[94,-113,54,104,-103,89],[98,-110,54,99,-105,56],[97,-104,54,104,-94,89],[94,-104,54,101,-94,71],[94,-95,54,104,-85,89],[94,-86,54,104,-77,89],[96,-86,54,104,-76,76],[103,-139,52,108,-130,90],[103,-131,51,107,-121,83],[103,-122,54,107,-112,83],[103,-113,51,107,-103,83],[103,-104,51,107,-94,83],[103,-95,54,107,-85,83],[103,-86,51,107,-76,83],[116,-131,51,118,-121,57],[116,-122,51,118,-112,57],[116,-113,51,118,-103,57],[116,-104,51,118,-94,57],[116,-95,51,118,-85,57],[116,-86,51,118,-77,57],[88,-129,54,92,-74,55]],art:!0},{key:"regions/zone-2--1-5f3d31a3d05c",bytes:1060368,bounds:[[73,-82,53,107,-47,106],[80,-79,54,100,-62,75],[82,-75,53,98,-48,63],[73,-75,47,107,-44,91],[80,-64,54,100,-49,75],[80,-75,53,100,-48,75],[80,-46,53,100,-26,68],[98,-82,44,118,-47,89],[98,-75,53,107,-62,75],[98,-75,47,118,-44,93],[101,-64,54,106,-50,75],[98,-46,53,118,-26,68],[116,-77,46,124,-62,81],[116,-64,46,124,-44,84],[116,-46,47,124,-26,63],[76,-77,52,86,-67,92],[76,-49,49,86,-41,84],[86,-79,54,94,-76,62],[85,-77,54,95,-67,106],[86,-75,53,94,-67,65],[85,-67,53,95,-58,91],[85,-59,53,95,-50,91],[85,-50,49,95,-42,92],[89,-40,53,94,-32,55],[94,-77,52,104,-67,92],[96,-68,54,104,-58,75],[96,-59,54,104,-49,75],[94,-49,49,104,-40,84],[94,-41,53,103,-31,55],[103,-77,51,111,-67,90],[103,-68,53,112,-58,81],[103,-59,53,112,-49,81],[103,-50,49,111,-42,91],[103,-40,53,111,-31,59],[103,-32,53,113,-23,59],[114,-77,51,122,-69,57],[112,-66,54,121,-58,94],[112,-59,54,121,-52,91],[112,-48,49,122,-40,63],[112,-41,49,120,-31,63],[121,-70,38,124,-67,55],[122,-68,38,124,-58,55],[122,-59,38,124,-49,55],[121,-50,38,124,-44,55],[88,-80,54,92,-74,55]],art:!0},{key:"regions/zone-2-0-a17888e1c29f",bytes:352425,bounds:[[80,-28,53,100,-8,55],[80,-10,53,100,10,55],[80,9,47,100,27,73],[98,-28,53,118,-8,63],[98,-10,53,118,10,63],[98,8,46,118,24,65],[116,-28,-3,136,-8,63],[116,-10,47,120,10,63],[116,8,46,125,24,72],[77,-27,53,86,-22,55],[78,-23,53,85,-14,55],[77,-14,53,85,-4,55],[80,-5,53,86,5,55],[85,-32,53,95,-22,55],[90,-21,53,94,-14,55],[87,-10,53,95,-4,55],[85,-5,53,94,5,55],[85,6,53,95,14,58],[85,14,49,95,23,66],[87,22,47,95,31,54],[100,-30,53,102,-23,55],[94,-23,53,100,-14,55],[95,-14,53,103,-4,55],[95,-5,53,104,4,55],[94,4,53,103,14,63],[94,13,49,104,20,73],[105,-23,53,112,-13,55],[106,-14,53,113,-4,59],[103,-5,53,113,5,59],[103,4,53,113,14,63],[103,13,49,113,20,63],[112,-32,49,120,-22,63],[112,-23,49,120,-13,63],[112,-14,49,120,-5,63],[112,-5,49,120,5,63],[112,4,47,121,14,63],[112,13,47,122,23,73],[114,22,39,122,30,59],[125,-24,0,131,-22,5],[123,-23,-1,131,-13,6],[121,13,47,125,23,59]],art:!1},{key:"regions/zone-2-1-41cfe15878a8",bytes:27121,bounds:[[86,26,44,99,37,53],[98,28,32,118,46,47],[110,45,30,118,54,36],[116,30,36,119,42,42],[116,45,22,136,54,34],[86,32,47,95,36,53],[94,30,42,104,31,49],[94,34,42,104,35,49],[103,30,38,113,31,44],[103,34,35,113,41,44],[111,40,31,113,50,37],[111,49,32,112,50,36],[116,32,35,119,41,42],[116,40,29,122,48,37],[114,51,29,122,54,36],[121,47,24,131,48,31],[121,51,24,131,52,31],[130,49,22,139,54,27]],art:!1},{key:"regions/zone-3-0-5b951c4f6c29",bytes:263750,bounds:[[134,-25,-3,149,-12,12],[130,-24,0,140,-22,5],[130,-23,-1,140,-13,5],[139,-26,0,149,-22,18],[139,-23,-1,149,-13,18],[148,-14,12,149,-11,18],[148,-26,7,150,-22,18],[148,-23,9,150,-13,18],[148,-14,8,150,-11,18]],art:!1},{key:"regions/zone-3-1-4fcdee8e8662",bytes:188912,bounds:[[135,31,12,154,46,24],[134,44,20,141,54,27],[152,31,6,166,46,16],[158,44,0,172,64,24],[159,59,1,172,70,24],[170,49,-2,198,69,35],[170,59,-2,198,71,23],[138,38,18,140,41,20],[130,40,19,140,50,27],[139,31,16,149,41,21],[139,40,17,144,48,23],[148,32,10,158,38,18],[157,31,8,166,41,14],[159,40,4,165,50,10],[159,49,1,167,58,6],[158,59,1,167,64,5],[166,50,-2,176,59,17],[166,59,-2,176,65,26],[170,67,0,176,70,11],[175,51,-2,185,59,15],[175,58,-2,185,67,36],[175,68,1,185,69,15],[184,58,-2,194,65,36],[184,67,2,194,69,15]],art:!1},{key:"regions/zone-4-1-272d615bfc7f",bytes:223046,bounds:[[188,49,-9,208,69,24],[188,59,-3,203,71,24],[206,51,-9,225,57,1],[212,64,-9,220,67,2],[225,50,-9,244,63,3],[242,61,-1,244,63,1],[184,51,-2,194,59,15],[193,50,-3,203,59,17],[193,58,-3,203,68,26],[193,67,-1,203,70,11],[204,54,-1,211,57,2],[212,64,-1,220,67,2],[223,50,-1,230,53,3],[229,50,-1,232,53,1],[235,61,-1,239,63,3],[238,60,-1,244,63,1]],art:!1}],art:991080,plants:5667495}});function Su(i,e,t,n,r,s){let o=()=>{},a=0,l=0,c=new Ft(new Uint8Array([255]),1,1,Bn);c.needsUpdate=!0,t.plantShade={value:c};function u(T,M){return{bytes:T,install:M,loaded:0,ready:!1,pending:null,retryAt:0,failures:0}}function h(T){return T.ready?Promise.resolve():(T.pending||(l++,T.loaded=0,T.pending=Promise.resolve().then(()=>T.install(M=>T.loaded=M)).then(()=>{T.ready=!0,T.loaded=T.bytes}).catch(M=>{throw T.retryAt=performance.now()+Math.min(6e4,3e3*2**T.failures++),M}).finally(()=>{T.pending=null,l--})),T.pending)}let d=u(Li.art,s),p=u(0,r),g=u(0,()=>Gl(t)),y=u(Li.plants,async T=>{let M=new jn;o=await da(M,t,!0,T),i.add(...M.children),c.dispose()}),m=Li.zones.map(T=>{let M=T.bounds.map(Mu);return{job:u(T.bytes,async R=>{let x=new jn,v=await ua(x,e,R,{key:T.key,detail:!0});T.art&&await h(d),pa(x,v,t),i.add(...x.children),n.push(...v)}),boxes:M,art:T.art}});function f(T){let M=new Set;for(let x of T){for(let v of m)v.job.ready||M.has(v.job)||v.boxes.some(I=>I.distanceToPoint(x)<21)&&(M.add(v.job),v.art&&!d.ready&&M.add(d));!y.ready&&ql.distanceToPoint(x)<14&&M.add(y)}if(!M.size)return null;let E=[...M],R=E.reduce((x,v)=>x+v.bytes,0);return{done:Promise.all(E.map(h)),percent:()=>Math.min(99,Math.floor(100*E.reduce((x,v)=>x+v.loaded,0)/R))}}function A(T){!T.ready&&!T.pending&&performance.now()>=T.retryAt&&h(T).catch(M=>console.warn("Area download deferred",M))}function w(T,M){if(M<a||l>=2)return;a=M+.35;let E=[],R=!1;for(let{job:v,boxes:I}of m){let L=1/0;for(let N of I)L=Math.min(L,N.distanceToPoint(T));L<31&&(R=!0),!v.ready&&L<55&&E.push({job:v,distance:L})}let x=ql.distanceToPoint(T);x<30&&E.push({job:y,distance:x-8}),R&&E.push({job:p,distance:21},{job:g,distance:26}),E.sort((v,I)=>v.distance-I.distance);for(let{job:v}of E){if(l>=2)break;A(v)}}function S(T){let M=!0;for(let{job:E,boxes:R}of m)E.ready||!R.some(x=>x.distanceToPoint(T)<3)||(A(E),M=!1);return!y.ready&&ql.distanceToPoint(T)<3&&(A(y),M=!1),M}return{prepare:f,prefetch:w,canMove:S,flora:(T,M)=>o(T,M)}}var Mu,ql,bu=_t(()=>{bn();Xl();xr();Wl();Hl();fs();Mu=([i,e,t,n,r,s])=>new kt(new O(i,e,t),new O(n,r,s)),ql=Mu([-41,98,48,50,171,77])});async function wu(i,{appleMobile:e=!1,progressive:t=!1,onProgress:n,onRender:r}={}){let s=new oa({canvas:i,powerPreference:"high-performance",preserveDrawingBuffer:!e}),o=new It(50,1,.085,7200),a=new jn,l=o.clone();o.up.set(0,0,1),l.up.set(0,0,-1);let{shader:c,water:u,u:h,updateLights:d,loadDetails:p,loadArt:g,texturesReady:y}=mu(a,t);h.pixels={value:1e3},h.snowfall={value:1};let[m,f,A]=await Promise.all([ua(a,c,n,t?Li.main:void 0),_u(a,h,t?Li.snow.key:void 0),t?null:da(a,h),y]),w=t?Su(a,c,h,m,p,g):null,S=w?.flora||A;r?.(),pa(a,m,h),xu(c),Kh(a,h);let T=new zt(1,1,{samples:e?0:4,depthTexture:new wi(1,1)}),M=new zt(1,1),E=new zt(1,1,{depthBuffer:!1}),R=E.clone();h.waterTex.value=M.texture;let x=new lr(-1,1,1,-1,0,1),v={image:{value:T.texture},depth:{value:T.depthTexture},glow:{value:R.texture},source:{value:null},stepSize:{value:new Be},size:{value:new Be},cut:{value:!1},exposure:{value:1}},I=new ft(new cn(2,2)),L=se=>new je({uniforms:v,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 q;void main(){q=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"varying vec2 q;uniform sampler2D image,depth,glow,source;uniform bool cut;uniform float exposure;uniform vec2 stepSize,size;"+se}),N=L(`
 void main(){
 vec3 sum=vec3(0.);
 for(int i=-6;i<=6;i++){
  vec3 p=texture2D(source,q+float(i)*stepSize).rgb;
  if(cut)p*=smoothstep(.69,.99,max(p.r,p.g));
  sum+=p*exp(-float(i*i)*.06);
 }
 gl_FragColor=vec4(sum*.144,1.);
 }`),V=L(`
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
 }`);function W(se=1){let me=e?115e4:32e5,Ue=e?Math.min(1.5,devicePixelRatio):Math.max(1.26,devicePixelRatio),Ge=Math.min(Ue,Math.sqrt(me/(innerWidth*innerHeight)))*se,Ee=Math.floor(innerWidth*Ge),k=Math.floor(innerHeight*Ge);h.pixels.value=k,s.setSize(Ee,k,!1),T.setSize(Ee,k),M.setSize(Math.floor(Ee*.55),Math.floor(k*.55)),E.setSize(Math.ceil(Ee/4),Math.ceil(k/4)),R.setSize(E.width,E.height),v.size.value.set(Ee,k),o.aspect=Ee/k,o.updateProjectionMatrix()}function X(se,me){I.material=se,s.setRenderTarget(me),s.render(I,x)}function Z(se,me,Ue,Ge,Ee=1){h.clock.value=se;let k=o.position;d(k),w?.prefetch(k,se);let $=k.z>48&&k.z<108&&(k.x>73&&k.x<107&&k.y<-50&&k.y>-150||k.x>-105&&k.x<-26&&k.y>56&&k.y<118||Math.hypot(k.x-34,k.y+68)<17);if(v.exposure.value=Ge*($?1.03:1),Ue&&(!$||Math.hypot(k.x-34,k.y+68)>11)&&me.z<.65){l.copy(o),l.position.z*=-1,l.up.set(0,0,-1),l.lookAt(l.position.clone().add(new O(me.x,me.y,-me.z)));for(let ue of m)ue.visible=ue.level>=2;u.visible=!1,h.reflecting.value=!0,f(Ee,!0),S(k,!0),s.setRenderTarget(M),s.render(a,l),u.visible=!0,h.reflecting.value=!1}f(Ee,!1),S(k,!1);for(let ue of m){let Ce=ue.geometry.boundingBox;ue.visible=Ce.distanceToPoint(k)<($?[20,55,180,6800]:[17,73,690,6800])[ue.level]}s.setRenderTarget(T),s.render(a,o),v.source.value=T.texture,v.cut.value=!0,v.stepSize.value.set(.77/E.width,0),X(N,E),v.source.value=E.texture,v.cut.value=!1,v.stepSize.value.set(0,.77/E.height),X(N,R),X(V,null)}W();let z=pu(m),ee=new O;function ce(se,me,Ue){return w&&!w.canMove(ee.copy(se).add(me))?!1:(z(se,me,Ue),!0)}return{camera:o,draw:Z,resize:W,move:ce,prepare:w?.prepare}}var Tu=_t(()=>{Nl();bn();gu();xr();Hl();fs();Wl();yu();bu();Xl()});var nn,Eu=_t(()=>{nn=[["\u9ED1\u6E56","The Black Lake",379,192,73,240,-1,46],["\u5927\u793C\u5802","The Great Hall",90,-81.85,56.57,180,11,68],["\u56FE\u4E66\u9986","The Library",-74.28,94.6,57.71,120,10,66],["\u5927\u9636\u68AF","Grand Staircase",34,-78.32,65.08,0,24,73],["\u5929\u6587\u5854","Astronomy Tower",-102.17,-10.495,143.53,121,7,60],["\u9B41\u5730\u5947\u7403\u573A","Quidditch Pitch",-287.85,459.6,156,169,-17,54],["\u9AD8\u67B6\u6865\u5EAD\u9662","Viaduct Courtyard",90,9,56.91,180,10,64],["\u9B54\u6CD5\u53F2\u524D\u5385","History Vestibule",-63.89,66.19,57.56,312,6,61],["\u897F\u7FFC\u77F3\u5ECA","West Wing",-89.64,93.95,57.8,30,5,61],["\u9B54\u6CD5\u53F2\u8BB2\u5802","History Classroom",-80.59,76.47,57.75,118,2,61],["\u8349\u836F\u6E29\u5BA4","Greenhouses",37.59,109.28,52.75,299,3,66],["\u68D5\u6988\u5385","Palm House",6.47,117.95,52.95,345,14,69],["\u53D8\u5F62\u5EAD\u9662","Transfiguration",-98.4,55.3,57.91,117,6,61],["\u949F\u697C\u5ECA\u6865","Clock Tower",-251,-406,125,35.52,-5.35,43],["\u6797\u8FB9\u5C0F\u5C4B","Forest Hut",-180.55,-290.55,55.92,357,3,59],["\u732B\u5934\u9E70\u68DA","The Owlery",-242.604,-145.61,100.07,57.59,-3,64],["\u6E56\u7554\u8239\u5C4B","Boathouse",276,141,36,230.56,0,51],["\u5730\u4E0B\u6E2F\u53E3","Underground Harbour",179,-15.36,2.38,265.72,6,53],["\u5854\u5185\u73AF\u5ECA","Tower Gallery",42,-68,71.1,90,0,62],["\u53CC\u949F\u697C\u95E8\u5385","Bell Tower Passage",-125,75.64,55.8,120,0,65]]});var Cu,Au=_t(()=>{Cu=[[[90,8.5995,56.82,180,13.0718,47.5197],[90,8.3812,56.8162,180,13.0541,47.4934],[90,8.1614,56.8125,180,13.0354,47.4667],[90,7.9416,56.8087,180,13.0167,47.4401],[90,7.7219,56.8049,180,12.998,47.4134],[90,7.5007,56.8011,180,12.9784,47.3864],[90,7.2796,56.7972,180,12.9587,47.3594],[90,7.0585,56.7934,180,12.9391,47.3324],[90,6.8361,56.7895,180,12.9186,47.3051],[90,6.6137,56.7857,180,12.898,47.2778],[90,6.3913,56.7818,180,12.8774,47.2505],[90,6.1677,56.7779,180,12.856,47.2229],[90,5.9442,56.774,180,12.8345,47.1953],[90,5.7206,56.7701,180,12.8131,47.1678],[90,5.4959,56.7662,180,12.7907,47.14],[90,5.2713,56.7623,180,12.7684,47.1122],[90,5.0466,56.7584,180,12.746,47.0845],[90,4.8209,56.7544,180,12.7228,47.0565],[90,4.5952,56.7504,180,12.6996,47.0285],[90,4.3696,56.7465,180,12.6764,47.0006],[90,4.143,56.7425,180,12.6524,46.9725],[90,3.9164,56.7385,180,12.6283,46.9444],[90,3.6898,56.7346,180,12.6043,46.9164],[90,3.4624,56.7306,180,12.5794,46.8882],[90,3.235,56.7266,180,12.5546,46.86],[90,3.0076,56.7226,180,12.5298,46.8319],[90,2.7795,56.7186,180,12.5042,46.8037],[90,2.5514,56.7146,180,12.4786,46.7755],[90,2.3233,56.7106,180,12.453,46.7473],[90,2.0945,56.7065,180,12.4266,46.719],[90,1.8658,56.7025,180,12.4003,46.6908],[90,1.637,56.6985,180,12.3739,46.6627],[90,1.4077,56.6945,180,12.3469,46.6345],[90,1.1784,56.6904,180,12.3199,46.6063],[90,.9492,56.6864,180,12.2928,46.5782],[90,.7194,56.6824,180,12.2651,46.5501],[90,.4897,56.6783,180,12.2374,46.522],[90,.26,56.6743,180,12.2097,46.494],[90,.03,56.6703,180,12.1814,46.466],[90,-.2001,56.6662,180,12.1531,46.438],[90,-.4301,56.6622,180,12.1248,46.4101],[90,-.6604,56.6582,180,12.096,46.3823],[90,-.8907,56.6541,180,12.0671,46.3546],[90,-1.1209,56.6501,180,12.0382,46.3268],[90,-1.3514,56.6461,180,12.0088,46.2992],[90,-1.5818,56.642,180,11.9794,46.2717],[90,-1.8122,56.638,180,11.9501,46.2441],[90,-2.0426,56.634,180,11.9202,46.2168],[90,-2.273,56.63,180,11.8904,46.1895],[90,-2.5035,56.626,180,11.8605,46.1623],[90,-2.7338,56.622,180,11.8303,46.1352],[90,-2.9642,56.618,180,11.8,46.1082],[90,-3.1945,56.6139,180,11.7698,46.0813],[90,-3.4247,56.61,180,11.7392,46.0546],[90,-3.6548,56.606,180,11.7086,46.0279],[90,-3.885,56.602,180,11.678,46.0013],[90,-4.1149,56.598,180,11.6472,45.975],[90,-4.3448,56.5941,180,11.6163,45.9488],[90,-4.5746,56.5901,180,11.5855,45.9225],[90,-4.8041,56.5862,180,11.5545,45.8967],[90,-5.0336,56.5822,180,11.5234,45.8709],[90,-5.263,56.5783,180,11.4924,45.8451],[90,-5.492,56.5744,180,11.4612,45.8197],[90,-5.721,56.5705,180,11.43,45.7943],[90,-5.9499,56.5666,180,11.3989,45.769],[90,-6.1783,56.5627,180,11.3677,45.7441],[90,-6.4066,56.5589,180,11.3365,45.7193],[90,-6.635,56.555,180,11.3053,45.6945],[90,-6.8626,56.5512,180,11.2742,45.6702],[90,-7.0902,56.5473,180,11.243,45.6459],[90,-7.3178,56.5435,180,11.2119,45.6217],[90,-7.5445,56.5397,180,11.181,45.598],[90,-7.7713,56.5359,180,11.15,45.5743],[90,-7.9981,56.5322,180,11.119,45.5507],[90,-8.2239,56.5284,180,11.0883,45.5276],[90,-8.4497,56.5247,180,11.0576,45.5046],[90,-8.6755,56.5209,180,11.0269,45.4816],[90,-8.9002,56.5173,180,10.9965,45.4592],[90,-9.1249,56.5136,180,10.9662,45.4369],[90,-9.3497,56.5099,180,10.9359,45.4146],[90,-9.5732,56.5063,180,10.906,45.393],[90,-9.7967,56.5026,180,10.8762,45.3714],[90,-10.0203,56.499,180,10.8464,45.3498],[90,-10.2425,56.4954,180,10.8171,45.3289],[90,-10.4648,56.4919,180,10.7879,45.3081],[90,-10.687,56.4883,180,10.7587,45.2873],[90,-10.9078,56.4848,180,10.7303,45.2673],[90,-11.1287,56.4813,180,10.7018,45.2472],[90,-11.3495,56.4778,180,10.6734,45.2272],[90,-11.5694,56.4743,180,10.6457,45.2077],[90,-11.7892,56.4709,180,10.618,45.1882],[90,-12.0091,56.4674,180,10.5903,45.1687],[90,-12.2283,56.464,180,10.5632,45.1496],[90,-12.4475,56.4606,180,10.5361,45.1305],[90,-12.6666,56.4572,180,10.5091,45.1114],[90,-12.8851,56.4538,180,10.4825,45.0926],[90,-13.1036,56.4504,180,10.456,45.0738],[90,-13.322,56.447,180,10.4295,45.0551],[90,-13.5398,56.4437,180,10.4035,45.0367],[90,-13.7575,56.4403,180,10.3775,45.0184],[90,-13.9753,56.437,180,10.3514,45],[90,-14.1924,56.4336,180,10.3258,44.982],[90,-14.4094,56.4303,180,10.3002,44.9641],[90,-14.6265,56.427,180,10.2746,44.9461],[90,-14.8428,56.4237,180,10.2494,44.9286],[90,-15.0592,56.4204,180,10.2241,44.911],[90,-15.2756,56.4172,180,10.1989,44.8934],[90,-15.4913,56.4139,180,10.1739,44.8763],[90,-15.7069,56.4107,180,10.1489,44.8591],[90,-15.9226,56.4074,180,10.1239,44.842],[90,-16.1376,56.4042,180,10.0991,44.8252],[90,-16.3526,56.401,180,10.0743,44.8085],[90,-16.5676,56.3978,180,10.0495,44.7918],[90,-16.7819,56.3946,180,10.0248,44.7755],[90,-16.9962,56.3914,180,10.0002,44.7591],[90,-17.2105,56.3883,180,9.9755,44.7428],[90,-17.4242,56.3851,180,9.9508,44.727],[90,-17.6378,56.382,180,9.9262,44.7111],[90,-17.8515,56.3788,180,9.9016,44.6952],[90,-18.0644,56.3757,180,9.8769,44.6798],[90,-18.2774,56.3726,180,9.8522,44.6643],[90,-18.4904,56.3695,180,9.8275,44.6489],[90,-18.7027,56.3664,180,9.8027,44.6339],[90,-18.915,56.3634,180,9.7779,44.6189],[90,-19.1273,56.3603,180,9.7532,44.6039],[90,-19.339,56.3572,180,9.7281,44.5894],[90,-19.5506,56.3542,180,9.7031,44.5748],[90,-19.7623,56.3512,180,9.6781,44.5603],[90,-19.9733,56.3481,180,9.6528,44.5462],[90,-20.1843,56.3451,180,9.6275,44.5321],[90,-20.3953,56.3421,180,9.6022,44.5181],[90,-20.6057,56.3392,180,9.5765,44.5045],[90,-20.8161,56.3362,180,9.5508,44.4909],[90,-21.0264,56.3332,180,9.5251,44.4773],[90,-21.2362,56.3303,180,9.4989,44.4641],[90,-21.4459,56.3273,180,9.4727,44.451],[90,-21.6556,56.3244,180,9.4466,44.4379],[90,-21.8647,56.3215,180,9.4198,44.4252],[90,-22.0738,56.3186,180,9.3931,44.4126],[90,-22.2829,56.3157,180,9.3663,44.3999],[90,-22.4914,56.3128,180,9.3389,44.3878],[90,-22.6999,56.3099,180,9.3115,44.3756],[90,-22.9084,56.307,180,9.2841,44.3635],[90,-23.1162,56.3042,180,9.256,44.3518],[90,-23.3241,56.3013,180,9.2278,44.3402],[90,-23.532,56.2985,180,9.1996,44.3285],[90,-23.7392,56.2957,180,9.1706,44.3174],[90,-23.9465,56.2929,180,9.1416,44.3062],[90,-24.1538,56.2901,180,9.1126,44.2951],[90,-24.3604,56.2873,180,9.0827,44.2845],[90,-24.5671,56.2845,180,9.0527,44.2738],[90,-24.7738,56.2817,180,9.0228,44.2632],[90,-24.9798,56.279,180,8.9918,44.2531],[90,-25.1859,56.2762,180,8.9609,44.243],[90,-25.392,56.2735,180,8.9299,44.2329],[90,-25.5975,56.2707,180,8.8979,44.2233],[90,-25.803,56.268,180,8.8658,44.2137],[90,-26.0085,56.2653,180,8.8338,44.2041],[90,-26.2134,56.2626,180,8.8006,44.1951],[90,-26.4184,56.2599,180,8.7674,44.1861],[90,-26.6233,56.2572,180,8.7342,44.177],[90,-26.8276,56.2546,180,8.6998,44.1685],[90,-27.032,56.2519,180,8.6655,44.16],[90,-27.2364,56.2493,180,8.6311,44.1515],[90,-27.4402,56.2466,180,8.5955,44.1436],[90,-27.644,56.244,180,8.5598,44.1357],[90,-27.8478,56.2414,180,8.5242,44.1277],[90,-28.0511,56.2388,180,8.4874,44.1203],[90,-28.2544,56.2362,180,8.4506,44.113],[90,-28.4576,56.2336,180,8.4137,44.1056],[90,-28.6602,56.231,180,8.3757,44.0988],[90,-28.8628,56.2284,180,8.3376,44.0921],[90,-29.0653,56.2258,180,8.2996,44.0853],[90,-29.2664,56.2232,180,8.2604,44.0795],[90,-29.4675,56.2206,180,8.2212,44.0737],[90,-29.6686,56.218,180,8.1821,44.0679],[90,-29.8681,56.2153,180,8.142,44.063],[90,-30.0677,56.2127,180,8.102,44.0581],[90,-30.2672,56.21,180,8.062,44.0532],[90,-30.4653,56.2073,180,8.0213,44.0491],[90,-30.6635,56.2046,180,7.9806,44.0451],[90,-30.8616,56.2019,180,7.94,44.041],[90,-31.0584,56.1992,180,7.8989,44.0378],[90,-31.2552,56.1965,180,7.8579,44.0346],[90,-31.452,56.1938,180,7.8169,44.0313],[90,-31.6475,56.191,180,7.7757,44.0289],[90,-31.8431,56.1883,180,7.7346,44.0264],[90,-32.0387,56.1856,180,7.6934,44.0239],[90,-32.2331,56.1829,180,7.6524,44.0221],[90,-32.4276,56.1801,180,7.6114,44.0204],[90,-32.622,56.1774,180,7.5704,44.0186],[90,-32.8155,56.1747,180,7.5298,44.0174],[90,-33.0089,56.172,180,7.4892,44.0163],[90,-33.2023,56.1693,180,7.4485,44.0152],[90,-33.3948,56.1666,180,7.4085,44.0146],[90,-33.5873,56.1639,180,7.3686,44.0141],[90,-33.7798,56.1612,180,7.3286,44.0136],[90,-33.9715,56.1585,180,7.2894,44.0135],[90,-34.1632,56.1558,180,7.2503,44.0135],[90,-34.3549,56.1532,180,7.2111,44.0135],[90,-34.5458,56.1505,180,7.173,44.014],[90,-34.7368,56.1479,180,7.1349,44.0145],[90,-34.9277,56.1453,180,7.0969,44.0149],[90,-35.1181,56.1427,180,7.06,44.0158],[90,-35.3085,56.1401,180,7.0232,44.0167],[90,-35.4988,56.1375,180,6.9864,44.0176],[90,-35.6886,56.135,180,6.951,44.0189],[90,-35.8785,56.1325,180,6.9156,44.0201],[90,-36.0683,56.13,180,6.8802,44.0214],[90,-36.2578,56.1275,180,6.8464,44.023],[90,-36.4472,56.1251,180,6.8127,44.0245],[90,-36.6367,56.1226,180,6.7789,44.0261],[90,-36.8258,56.1203,180,6.7468,44.028],[90,-37.0149,56.1179,180,6.7147,44.0298],[90,-37.2041,56.1155,180,6.6827,44.0316],[90,-37.393,56.1133,180,6.6525,44.0336],[90,-37.582,56.111,180,6.6223,44.0357],[90,-37.7709,56.1087,180,6.5921,44.0377],[90,-37.9598,56.1066,180,6.5638,44.0399],[90,-38.1486,56.1044,180,6.5356,44.0421],[90,-38.3375,56.1022,180,6.5073,44.0442],[90,-38.5263,56.1001,180,6.4812,44.0465],[90,-38.7152,56.0981,180,6.455,44.0488],[90,-38.9041,56.096,180,6.4288,44.051],[90,-39.0931,56.0941,180,6.4047,44.0533],[90,-39.2821,56.0921,180,6.3807,44.0556],[90,-39.471,56.0902,180,6.3566,44.0579],[90,-39.6603,56.0884,180,6.3348,44.0602],[90,-39.8495,56.0866,180,6.3129,44.0624],[90,-40.0387,56.0848,180,6.291,44.0647],[90,-40.2283,56.0831,180,6.2714,44.0669],[90,-40.4178,56.0815,180,6.2518,44.0691],[90,-40.6074,56.0798,180,6.2322,44.0713],[90,-40.7973,56.0783,180,6.2148,44.0733],[90,-40.9873,56.0768,180,6.1975,44.0753],[90,-41.1773,56.0753,180,6.1802,44.0774],[90,-41.3679,56.0739,180,6.1652,44.0792],[90,-41.5584,56.0726,180,6.1502,44.0811],[90,-41.7489,56.0712,180,6.1352,44.0829],[90,-41.9401,56.0701,180,6.1225,44.0845],[90,-42.1313,56.0689,180,6.1099,44.0861],[90,-42.3225,56.0677,180,6.0973,44.0877],[90,-42.5145,56.0667,180,6.087,44.089],[90,-42.7064,56.0658,180,6.0768,44.0903],[90,-42.8983,56.0648,180,6.0666,44.0915],[90,-43.0912,56.064,180,6.0588,44.0924],[90,-43.284,56.0632,180,6.051,44.0934],[90,-43.4768,56.0624,180,6.0432,44.0943],[90,-43.6706,56.0618,180,6.0379,44.0947],[90,-43.8643,56.0612,180,6.0326,44.0952],[90,-44.0581,56.0606,180,6.0273,44.0957],[90,-44.2529,56.0603,180,6.0251,44.0958],[90,-44.4478,56.0599,180,6.0228,44.0958],[90,-44.6426,56.0595,180,6.0206,44.0959],[90,-44.8382,56.0594,180,6.0242,44.0959],[90,-45.0339,56.0593,180,6.0278,44.0959],[90,-45.2295,56.0591,180,6.0314,44.0959],[90,-45.4258,56.0592,180,6.0411,44.0959],[90,-45.6221,56.0593,180,6.0508,44.0959],[90,-45.8185,56.0594,180,6.0605,44.0959],[90,-46.0154,56.0597,180,6.0758,44.0959],[90,-46.2124,56.06,180,6.0912,44.0959],[90,-46.4093,56.0603,180,6.1066,44.0959],[90,-46.6068,56.0608,180,6.1273,44.0959],[90,-46.8042,56.0613,180,6.1481,44.0959],[90,-47.0017,56.0618,180,6.1688,44.0959],[90,-47.1996,56.0625,180,6.1947,44.0959],[90,-47.3975,56.0632,180,6.2205,44.0959],[90,-47.5955,56.0639,180,6.2462,44.0959],[90,-47.7937,56.0647,180,6.2768,44.0959],[90,-47.992,56.0656,180,6.3073,44.0959],[90,-48.1903,56.0664,180,6.3378,44.0959],[90,-48.3888,56.0675,180,6.3727,44.0959],[90,-48.5874,56.0685,180,6.4075,44.0959],[90,-48.786,56.0695,180,6.4424,44.0959],[90,-48.9847,56.0707,180,6.4812,44.0959],[90,-49.1834,56.0718,180,6.52,44.0959],[90,-49.3822,56.073,180,6.5589,44.0959],[90,-49.5811,56.0743,180,6.6013,44.0959],[90,-49.7799,56.0756,180,6.6436,44.0959],[90,-49.9788,56.0769,180,6.686,44.0959],[90,-50.1776,56.0783,180,6.7315,44.0959],[90,-50.3765,56.0797,180,6.777,44.0959],[90,-50.5754,56.0811,180,6.8225,44.0959],[90,-50.7742,56.0827,180,6.8706,44.0959],[90,-50.973,56.0842,180,6.9186,44.0959],[90,-51.1719,56.0857,180,6.9667,44.0959],[90,-51.3705,56.0874,180,7.0169,44.0959],[90,-51.5692,56.089,180,7.0671,44.0959],[90,-51.7679,56.0906,180,7.1172,44.0959],[90,-51.9664,56.0923,180,7.1688,44.0959],[90,-52.1648,56.094,180,7.2204,44.0959],[90,-52.3633,56.0957,180,7.2721,44.0959],[90,-52.5614,56.0975,180,7.3245,44.0959],[90,-52.7596,56.0993,180,7.377,44.0959],[90,-52.9577,56.1011,180,7.4294,44.0959],[90,-53.1555,56.1029,180,7.482,44.0959],[90,-53.3532,56.1047,180,7.5346,44.0959],[90,-53.551,56.1066,180,7.5872,44.0959],[90,-53.7483,56.1084,180,7.6391,44.0959],[90,-53.9455,56.1103,180,7.6911,44.0959],[90,-54.1428,56.1122,180,7.7431,44.0959],[90,-54.3395,56.1141,180,7.7937,44.0959],[90,-54.5363,56.116,180,7.8442,44.0959],[90,-54.733,56.1179,180,7.8948,44.0959],[90,-54.9291,56.1199,180,7.9431,44.0959],[90,-55.1252,56.1218,180,7.9914,44.0959],[90,-55.3213,56.1237,180,8.0397,44.0959],[90,-55.5166,56.1257,180,8.085,44.0959],[90,-55.712,56.1276,180,8.1303,44.0959],[90,-55.9074,56.1295,180,8.1755,44.0959],[90,-56.1019,56.1315,180,8.2168,44.0959],[90,-56.2965,56.1334,180,8.2582,44.0959],[90,-56.4911,56.1353,180,8.2995,44.0959],[90,-56.6847,56.1372,180,8.336,44.0959],[90,-56.8784,56.1391,180,8.3726,44.0959],[90,-57.0721,56.141,180,8.4091,44.0959],[90,-57.2648,56.1429,180,8.44,44.0959],[90,-57.4575,56.1448,180,8.4709,44.0959],[90,-57.6503,56.1467,180,8.5019,44.0959],[90,-57.8419,56.1485,180,8.5264,44.0959],[90,-58.0336,56.1503,180,8.5509,44.0959],[90,-58.2253,56.1522,180,8.5755,44.0959],[90,-58.4159,56.1539,180,8.5929,44.0959],[90,-58.6064,56.1557,180,8.6104,44.0959],[90,-58.797,56.1575,180,8.6278,44.0959],[90,-58.9863,56.1592,180,8.6375,44.0959],[90,-59.1757,56.1609,180,8.6473,44.0959],[90,-59.365,56.1626,180,8.657,44.0959],[90,-59.5531,56.1642,180,8.6585,44.0959],[90,-59.7412,56.1659,180,8.66,44.0959],[90,-59.9292,56.1675,180,8.6615,44.0959],[90,-60.1159,56.169,180,8.6537,44.0959],[90,-60.3026,56.1705,180,8.6458,44.0959],[90,-60.4893,56.1721,180,8.638,44.0959],[90,-60.6745,56.1734,180,8.6163,44.0959],[90,-60.8596,56.1748,180,8.5947,44.0959],[90,-61.0448,56.1761,180,8.573,44.0959],[90,-61.2285,56.1773,180,8.5387,44.0959],[90,-61.4122,56.1785,180,8.5045,44.0959],[90,-61.5959,56.1796,180,8.4702,44.0959],[90,-61.7783,56.1807,180,8.4256,44.0959],[90,-61.9606,56.1817,180,8.381,44.0959],[90,-62.143,56.1827,180,8.3364,44.0959],[90,-62.324,56.1836,180,8.2838,44.0959],[90,-62.5051,56.1846,180,8.2311,44.0959],[90,-62.6862,56.1855,180,8.1785,44.0959],[90,-62.8661,56.1863,180,8.12,44.0959],[90,-63.0459,56.1871,180,8.0614,44.0959],[90,-63.2258,56.1879,180,8.0029,44.0959],[90,-63.4046,56.1887,180,7.9404,44.0959],[90,-63.5834,56.1894,180,7.8779,44.0959],[90,-63.7622,56.1902,180,7.8154,44.0959],[90,-63.94,56.1909,180,7.7508,44.0959],[90,-64.1178,56.1915,180,7.6861,44.0959],[90,-64.2956,56.1922,180,7.6215,44.0959],[90,-64.4725,56.1929,180,7.5562,44.0959],[90,-64.6495,56.1936,180,7.491,44.0959],[90,-64.8264,56.1942,180,7.4257,44.0959],[90,-65.0025,56.1949,180,7.3612,44.0959],[90,-65.1785,56.1956,180,7.2966,44.0959],[90,-65.3546,56.1962,180,7.2321,44.0959],[90,-65.53,56.1969,180,7.1694,44.0959],[90,-65.7054,56.1976,180,7.1067,44.0959],[90,-65.8808,56.1983,180,7.044,44.0959],[90,-66.0555,56.199,180,6.984,44.0959],[90,-66.2302,56.1998,180,6.9241,44.0959],[90,-66.405,56.2005,180,6.8642,44.0959],[90,-66.5792,56.2013,180,6.8079,44.0959],[90,-66.7534,56.2021,180,6.7515,44.0959],[90,-66.9276,56.2029,180,6.6952,44.0959],[90,-67.1013,56.2038,180,6.643,44.0959],[90,-67.2751,56.2047,180,6.5909,44.0959],[90,-67.4488,56.2055,180,6.5387,44.0959],[90,-67.6222,56.2065,180,6.4913,44.0959],[90,-67.7956,56.2075,180,6.4439,44.0959],[90,-67.969,56.2085,180,6.3964,44.0959],[90,-68.1421,56.2097,180,6.3541,44.0959],[90,-68.3152,56.2108,180,6.3119,44.0959],[90,-68.4883,56.2119,180,6.2696,44.0959],[90,-68.6612,56.2132,180,6.2328,44.0959],[90,-68.8341,56.2145,180,6.1959,44.0959],[90,-69.0071,56.2158,180,6.1592,44.0959],[90,-69.1799,56.2172,180,6.1281,44.0959],[90,-69.3527,56.2187,180,6.0971,44.0959],[90,-69.5255,56.2201,180,6.0661,44.0959],[90,-69.6983,56.2218,180,6.0412,44.0959],[90,-69.8711,56.2235,180,6.0162,44.0959],[90,-70.0439,56.2251,180,5.9912,44.0959],[90,-70.2168,56.227,180,5.9726,44.0959],[90,-70.3896,56.2289,180,5.9539,44.0959],[90,-70.5625,56.2308,180,5.9352,44.0959],[90,-70.7355,56.2329,180,5.923,44.0959],[90,-70.9085,56.235,180,5.9108,44.0959],[90,-71.0816,56.2371,180,5.8986,44.0959],[90,-71.2548,56.2395,180,5.8932,44.0959],[90,-71.4281,56.2419,180,5.8877,44.0959],[90,-71.6013,56.2443,180,5.8822,44.0959],[90,-71.7749,56.2469,180,5.8837,44.0959],[90,-71.9484,56.2496,180,5.8853,44.0959],[90,-72.122,56.2523,180,5.8868,44.0959],[90,-72.296,56.2552,180,5.8956,44.0959],[90,-72.4699,56.2582,180,5.9043,44.0959],[90,-72.6439,56.2612,180,5.9131,44.0959],[90,-72.8183,56.2645,180,5.9294,44.0959],[90,-72.9928,56.2677,180,5.9457,44.0959],[90,-73.1672,56.271,180,5.9621,44.0959],[90,-73.3422,56.2747,180,5.9863,44.0959],[90,-73.5172,56.2783,180,6.0105,44.0959],[90,-73.6922,56.2819,180,6.0348,44.0959],[90,-73.8678,56.2859,180,6.0674,44.0959],[90,-74.0434,56.2899,180,6.1,44.0959],[90,-74.219,56.2939,180,6.1325,44.0959],[90,-74.3954,56.2983,180,6.1739,44.0959],[90,-74.5717,56.3027,180,6.2154,44.0959],[90,-74.7481,56.3071,180,6.2568,44.0959],[90,-74.925,56.3119,180,6.3072,44.0959],[90,-75.102,56.3166,180,6.3575,44.0959],[90,-75.2789,56.3214,180,6.4079,44.0959],[90,-75.4561,56.3266,180,6.4664,44.0959],[90,-75.6333,56.3318,180,6.5248,44.0959],[90,-75.8106,56.337,180,6.5832,44.0959],[90,-75.988,56.3425,180,6.6493,44.0959],[90,-76.1654,56.3481,180,6.7153,44.0959],[90,-76.3428,56.3536,180,6.7813,44.0959],[90,-76.5204,56.3595,180,6.8546,44.0959],[90,-76.698,56.3654,180,6.9279,44.0959],[90,-76.8756,56.3713,180,7.0012,44.0959],[90,-77.0533,56.3776,180,7.0814,44.0959],[90,-77.231,56.3838,180,7.1616,44.0959],[90,-77.4087,56.39,180,7.2418,44.0959],[90,-77.5866,56.3965,180,7.3286,44.0959],[90,-77.7644,56.4031,180,7.4154,44.0959],[90,-77.9422,56.4096,180,7.5022,44.0959],[90,-78.12,56.4164,180,7.5953,44.0959],[90,-78.2979,56.4232,180,7.6885,44.0959],[90,-78.4758,56.43,180,7.7816,44.0959],[90,-78.6536,56.4371,180,7.8808,44.0959],[90,-78.8315,56.4441,180,7.98,44.0959],[90,-79.0094,56.4512,180,8.0791,44.0959],[90,-79.1872,56.4585,180,8.1841,44.0959],[90,-79.3651,56.4657,180,8.2891,44.0959],[90,-79.5429,56.473,180,8.394,44.0959],[90,-79.7207,56.4805,180,8.5045,44.0959],[90,-79.8985,56.488,180,8.615,44.0959],[90,-80.0763,56.4955,180,8.7254,44.0959],[90,-80.254,56.5032,180,8.8411,44.0959],[90,-80.4316,56.5109,180,8.9568,44.0959],[90,-80.6093,56.5185,180,9.0725,44.0959],[90,-80.7869,56.5264,180,9.1931,44.0959],[90,-80.9644,56.5342,180,9.3137,44.0959],[90,-81.142,56.542,180,9.4343,44.0959],[90,-81.3193,56.55,180,9.5596,44.0959],[90,-81.4967,56.558,180,9.6848,44.0959],[90,-81.6741,56.5659,180,9.81,44.0959],[90,-81.8512,56.574,180,9.9395,44.0959],[90,-82.0284,56.5821,180,10.069,44.0959],[90,-82.2056,56.5902,180,10.1986,44.0959],[90,-82.3825,56.5984,180,10.332,44.0959],[90,-82.5594,56.6066,180,10.4654,44.0959],[90,-82.7363,56.6147,180,10.5989,44.0959],[90,-82.9129,56.623,180,10.7359,44.0959],[90,-83.0895,56.6313,180,10.8728,44.0959],[90,-83.2662,56.6395,180,11.0098,44.0959],[90,-83.4425,56.6478,180,11.1499,44.0959],[90,-83.6188,56.6561,180,11.2899,44.0959],[90,-83.7951,56.6644,180,11.43,44.0959],[90,-83.971,56.6727,180,11.5727,44.0959],[90,-84.147,56.6811,180,11.7155,44.0959],[90,-84.323,56.6894,180,11.8582,44.0959],[90,-84.4985,56.6977,180,12.0031,44.0959],[90,-84.6741,56.7061,180,12.1479,44.0959],[90,-84.8497,56.7144,180,12.2928,44.0959],[90,-85.0248,56.7228,180,12.4393,44.0959],[90,-85.1999,56.7311,180,12.5857,44.0959],[90,-85.3751,56.7394,180,12.7322,44.0959],[90,-85.5498,56.7477,180,12.8797,44.0959],[90,-85.7245,56.756,180,13.0272,44.0959],[90,-85.8991,56.7643,180,13.1747,44.0959],[90,-86.0733,56.7725,180,13.3226,44.0959],[90,-86.2475,56.7808,180,13.4705,44.0959],[90,-86.4217,56.789,180,13.6183,44.0959],[90,-86.5954,56.7972,180,13.7659,44.0959],[90,-86.7691,56.8053,180,13.9135,44.0959],[90,-86.9428,56.8135,180,14.0611,44.0959],[90,-87.1159,56.8216,180,14.2077,44.0959],[90,-87.289,56.8297,180,14.3544,44.0959],[90,-87.4621,56.8377,180,14.501,44.0959],[90,-87.6347,56.8457,180,14.6458,44.0959],[90,-87.8072,56.8537,180,14.7907,44.0959],[90,-87.9797,56.8616,180,14.9356,44.0959],[90,-88.1516,56.8695,180,15.0779,44.0959],[90,-88.3235,56.8773,180,15.2202,44.0959],[90,-88.4955,56.8852,180,15.3626,44.0959],[90,-88.6667,56.8928,180,15.5016,44.0959],[90,-88.838,56.9005,180,15.6406,44.0959],[90,-89.0092,56.9082,180,15.7796,44.0959],[90,-89.1798,56.9157,180,15.9144,44.0959],[90,-89.3504,56.9233,180,16.0492,44.0959],[90,-89.521,56.9308,180,16.184,44.0959],[90,-89.6909,56.9381,180,16.3138,44.0959],[90,-89.8607,56.9455,180,16.4435,44.0959],[90,-90.0306,56.9528,180,16.5733,44.0959],[90,-90.1997,56.9599,180,16.6972,44.0959]],[[-63.8915,66.1884,57.56,312,7.3,46.4411],[-63.9558,66.2404,57.5632,311.8805,7.2364,46.4612],[-64.0196,66.2922,57.5664,311.762,7.1715,46.4812],[-64.083,66.3438,57.5697,311.6443,7.1054,46.5012],[-64.146,66.3952,57.573,311.5274,7.0381,46.5211],[-64.2086,66.4464,57.5764,311.4112,6.9699,46.541],[-64.2709,66.4975,57.5797,311.2956,6.9009,46.5609],[-64.333,66.5485,57.5832,311.1805,6.8312,46.5807],[-64.3948,66.5994,57.5866,311.0658,6.7608,46.6005],[-64.4565,66.6502,57.5901,310.9514,6.69,46.6203],[-64.518,66.7009,57.5936,310.8373,6.6189,46.6401],[-64.5795,66.7516,57.597,310.7234,6.5475,46.6599],[-64.6409,66.8023,57.6005,310.6095,6.4761,46.6797],[-64.7023,66.853,57.604,310.4955,6.4047,46.6996],[-64.7638,66.9037,57.6075,310.3815,6.3335,46.7194],[-64.8255,66.9545,57.611,310.2672,6.2625,46.7393],[-64.8872,67.0053,57.6144,310.1526,6.192,46.7593],[-64.9492,67.0562,57.6178,310.0377,6.1221,46.7792],[-65.0114,67.1073,57.6213,309.9222,6.0528,46.7993],[-65.0739,67.1585,57.6246,309.8062,5.9843,46.8194],[-65.1368,67.2098,57.628,309.6896,5.9167,46.8395],[-65.2,67.2613,57.6312,309.5722,5.8502,46.8598],[-65.2637,67.313,57.6345,309.454,5.7848,46.8801],[-65.3278,67.365,57.6377,309.3348,5.7208,46.9005],[-65.3925,67.4172,57.6408,309.2146,5.6582,46.921],[-65.4578,67.4696,57.6439,309.0933,5.5972,46.9416],[-65.5236,67.5223,57.6469,308.9708,5.5378,46.9623],[-65.5902,67.5753,57.6498,308.8471,5.4802,46.9832],[-65.6574,67.6287,57.6527,308.7219,5.4246,47.0041],[-65.7254,67.6824,57.6554,308.5953,5.371,47.0252],[-65.7942,67.7365,57.6581,308.4672,5.3197,47.0465],[-65.8639,67.7909,57.6607,308.3374,5.2706,47.0679],[-65.9345,67.8458,57.6632,308.2059,5.224,47.0894],[-66.006,67.9011,57.6656,308.0725,5.1799,47.1111],[-66.0785,67.9569,57.6678,307.9373,5.1386,47.133],[-66.152,68.0131,57.67,307.8,5.1,47.1551],[-66.2265,68.0701,57.6721,307.6592,5.0628,47.1772],[-66.3019,68.1278,57.6741,307.5136,5.0254,47.1994],[-66.3782,68.1863,57.6761,307.3635,4.9879,47.2215],[-66.4553,68.2455,57.678,307.2092,4.9503,47.2437],[-66.5332,68.3055,57.6799,307.051,4.9127,47.2659],[-66.612,68.366,57.6818,306.8892,4.8752,47.2881],[-66.6915,68.4272,57.6836,306.7241,4.8379,47.3104],[-66.7718,68.4889,57.6854,306.556,4.8007,47.3327],[-66.8528,68.5512,57.6872,306.3852,4.7638,47.3551],[-66.9345,68.6139,57.6889,306.212,4.7273,47.3776],[-67.0169,68.6771,57.6906,306.0367,4.6911,47.4002],[-67.1,68.7406,57.6922,305.8596,4.6554,47.4228],[-67.1838,68.8045,57.6939,305.6809,4.6202,47.4456],[-67.2681,68.8687,57.6955,305.5011,4.5856,47.4685],[-67.3531,68.9331,57.697,305.3203,4.5517,47.4915],[-67.4386,68.9978,57.6986,305.1389,4.5185,47.5146],[-67.5247,69.0626,57.7001,304.9573,4.486,47.5379],[-67.6114,69.1275,57.7016,304.7756,4.4545,47.5613],[-67.6985,69.1926,57.7031,304.5942,4.4238,47.5849],[-67.7862,69.2577,57.7046,304.4133,4.3941,47.6086],[-67.8743,69.3227,57.706,304.2334,4.3654,47.6325],[-67.9629,69.3878,57.7075,304.0547,4.3379,47.6567],[-68.0519,69.4527,57.7089,303.8774,4.3115,47.681],[-68.1413,69.5175,57.7103,303.7019,4.2863,47.7055],[-68.2311,69.5822,57.7118,303.5285,4.2625,47.7303],[-68.3212,69.6466,57.7132,303.3575,4.24,47.7553],[-68.4117,69.7107,57.7146,303.1892,4.2189,47.7805],[-68.5025,69.7746,57.7159,303.0238,4.1994,47.806],[-68.5936,69.8381,57.7173,302.8617,4.1814,47.8318],[-68.685,69.9012,57.7187,302.7032,4.165,47.8578],[-68.7767,69.9639,57.7201,302.5486,4.1503,47.8841],[-68.8685,70.0261,57.7215,302.3982,4.1373,47.9107],[-68.9606,70.0878,57.7229,302.2522,4.1262,47.9376],[-69.0529,70.1489,57.7243,302.111,4.1169,47.9649],[-69.1453,70.2094,57.7257,301.9749,4.1096,47.9924],[-69.2379,70.2693,57.7271,301.8442,4.1043,48.0203],[-69.3306,70.3284,57.7286,301.7191,4.1011,48.0485],[-69.4234,70.3869,57.73,301.6,4.1,48.0771],[-69.5166,70.4451,57.7314,301.4861,4.1005,48.1065],[-69.6103,70.5036,57.7328,301.3764,4.1019,48.137],[-69.7046,70.5623,57.7341,301.2704,4.1042,48.1686],[-69.7994,70.6213,57.7354,301.168,4.1073,48.2011],[-69.8947,70.6804,57.7367,301.069,4.1111,48.2346],[-69.9905,70.7398,57.738,300.973,4.1156,48.2689],[-70.0866,70.7992,57.7392,300.8797,4.1207,48.304],[-70.1832,70.8589,57.7404,300.789,4.1263,48.3397],[-70.2801,70.9186,57.7416,300.7006,4.1324,48.3761],[-70.3773,70.9783,57.7428,300.6141,4.1389,48.4129],[-70.4748,71.0381,57.7439,300.5294,4.1457,48.4502],[-70.5725,71.098,57.7451,300.4462,4.1528,48.4879],[-70.6704,71.1578,57.7463,300.3641,4.1601,48.5258],[-70.7685,71.2176,57.7474,300.283,4.1675,48.5639],[-70.8668,71.2773,57.7486,300.2026,4.175,48.6021],[-70.9651,71.3369,57.7498,300.1226,4.1825,48.6403],[-71.0635,71.3964,57.751,300.0428,4.1899,48.6785],[-71.1619,71.4558,57.7522,299.9629,4.1972,48.7166],[-71.2604,71.515,57.7535,299.8826,4.2043,48.7544],[-71.3588,71.574,57.7548,299.8017,4.2111,48.7919],[-71.4571,71.6328,57.7561,299.7198,4.2176,48.8291],[-71.5553,71.6913,57.7574,299.6369,4.2237,48.8657],[-71.6534,71.7496,57.7588,299.5525,4.2293,48.9018],[-71.7513,71.8076,57.7602,299.4664,4.2344,48.9372],[-71.8489,71.8652,57.7617,299.3784,4.2389,48.9719],[-71.9464,71.9225,57.7633,299.2882,4.2427,49.0058],[-72.0435,71.9794,57.7649,299.1955,4.2458,49.0388],[-72.1403,72.0359,57.7665,299.1001,4.2481,49.0707],[-72.2368,72.0919,57.7682,299.0017,4.2495,49.1016],[-72.3329,72.1475,57.77,298.9,4.25,49.1313],[-72.4289,72.2028,57.7719,298.7912,4.2453,49.1609],[-72.5249,72.2579,57.7741,298.6722,4.2315,49.1915],[-72.6211,72.3128,57.7765,298.544,4.2092,49.2229],[-72.7173,72.3675,57.779,298.4078,4.179,49.255],[-72.8136,72.4221,57.7818,298.2647,4.1414,49.2875],[-72.9099,72.4765,57.7846,298.1156,4.0969,49.3205],[-73.0061,72.5308,57.7877,297.9617,4.0462,49.3537],[-73.1023,72.5849,57.7908,297.804,3.9897,49.3869],[-73.1985,72.6388,57.794,297.6436,3.928,49.4201],[-73.2945,72.6926,57.7974,297.4815,3.8618,49.453],[-73.3904,72.7462,57.8007,297.3189,3.7914,49.4855],[-73.4861,72.7997,57.8041,297.1567,3.7175,49.5175],[-73.5816,72.853,57.8076,296.9961,3.6407,49.5488],[-73.6769,72.9062,57.811,296.8382,3.5615,49.5792],[-73.772,72.9592,57.8145,296.6839,3.4804,49.6085],[-73.8668,73.0121,57.8179,296.5344,3.398,49.6367],[-73.9613,73.0648,57.8213,296.3907,3.3149,49.6636],[-74.0554,73.1174,57.8246,296.2539,3.2316,49.6889],[-74.1492,73.1699,57.8278,296.1251,3.1486,49.7126],[-74.2425,73.2223,57.8309,296.0053,3.0666,49.7345],[-74.3355,73.2745,57.8339,295.8956,2.986,49.7544],[-74.428,73.3266,57.8368,295.797,2.9075,49.7722],[-74.52,73.3785,57.8395,295.7107,2.8316,49.7877],[-74.6115,73.4304,57.842,295.6377,2.7588,49.8007],[-74.7025,73.4821,57.8443,295.5791,2.6896,49.8111],[-74.7929,73.5337,57.8465,295.5359,2.6248,49.8187],[-74.8828,73.5852,57.8484,295.5091,2.5647,49.8234],[-74.972,73.6365,57.85,295.5,2.51,49.825],[-75.0603,73.6876,57.8515,295.51,2.4572,49.825],[-75.1478,73.7384,57.853,295.5394,2.4025,49.825],[-75.2343,73.7889,57.8546,295.5874,2.3464,49.825],[-75.3201,73.8391,57.8561,295.653,2.289,49.825],[-75.4051,73.889,57.8576,295.7353,2.2306,49.825],[-75.4894,73.9388,57.8591,295.8334,2.1715,49.825],[-75.5731,73.9883,57.8605,295.9465,2.1119,49.825],[-75.6563,74.0377,57.862,296.0737,2.0521,49.825],[-75.7389,74.0871,57.8634,296.2139,1.9924,49.825],[-75.8212,74.1363,57.8648,296.3665,1.933,49.825],[-75.9031,74.1855,57.8661,296.5304,1.8743,49.825],[-75.9847,74.2347,57.8674,296.7047,1.8163,49.825],[-76.0661,74.2839,57.8687,296.8886,1.7595,49.825],[-76.1474,74.3332,57.8699,297.0812,1.7041,49.825],[-76.2286,74.3826,57.8711,297.2815,1.6504,49.825],[-76.3097,74.4321,57.8722,297.4887,1.5986,49.825],[-76.3909,74.4818,57.8733,297.7019,1.5489,49.825],[-76.4722,74.5317,57.8743,297.9202,1.5017,49.825],[-76.5537,74.5818,57.8752,298.1426,1.4572,49.825],[-76.6354,74.6322,57.8761,298.3684,1.4157,49.825],[-76.7174,74.6829,57.8768,298.5965,1.3775,49.825],[-76.7999,74.7339,57.8775,298.8261,1.3427,49.825],[-76.8827,74.7853,57.8782,299.0563,1.3118,49.825],[-76.9661,74.8371,57.8787,299.2862,1.2848,49.825],[-77.05,74.8894,57.8792,299.515,1.2622,49.825],[-77.1346,74.9421,57.8795,299.7416,1.2441,49.825],[-77.2199,74.9953,57.8798,299.9652,1.2309,49.825],[-77.3059,75.0491,57.8799,300.185,1.2228,49.825],[-77.3928,75.1035,57.88,300.4,1.22,49.825],[-77.4801,75.159,57.8796,300.6268,1.2241,49.8253],[-77.5672,75.2163,57.8784,300.8808,1.236,49.8263],[-77.6541,75.2752,57.8764,301.1594,1.2553,49.828],[-77.7409,75.3357,57.8738,301.4602,1.2818,49.8303],[-77.8276,75.3977,57.8705,301.7805,1.3149,49.8332],[-77.9142,75.461,57.8666,302.1179,1.3543,49.8366],[-78.0006,75.5256,57.8621,302.4696,1.3997,49.8406],[-78.087,75.5913,57.8572,302.8333,1.4505,49.8452],[-78.1732,75.6582,57.8517,303.2062,1.5065,49.8503],[-78.2594,75.7261,57.8459,303.5859,1.5671,49.8559],[-78.3455,75.795,57.8397,303.9698,1.6322,49.8619],[-78.4316,75.8646,57.8332,304.3554,1.7011,49.8684],[-78.5176,75.9351,57.8264,304.74,1.7737,49.8753],[-78.6035,76.0061,57.8194,305.1211,1.8494,49.8827],[-78.6895,76.0778,57.8122,305.4962,1.9279,49.8904],[-78.7754,76.1499,57.8049,305.8627,2.0088,49.8984],[-78.8613,76.2224,57.7975,306.218,2.0917,49.9069],[-78.9472,76.2952,57.7901,306.5597,2.1761,49.9156],[-79.0331,76.3682,57.7827,306.885,2.2618,49.9246],[-79.119,76.4414,57.7753,307.1915,2.3484,49.934],[-79.2049,76.5146,57.7681,307.4766,2.4353,49.9435],[-79.2909,76.5877,57.761,307.7377,2.5224,49.9533],[-79.3769,76.6607,57.7542,307.9724,2.609,49.9633],[-79.463,76.7334,57.7476,308.1779,2.695,49.9735],[-79.5491,76.8059,57.7412,308.3518,2.7798,49.9839],[-79.6353,76.8779,57.7353,308.4916,2.8631,49.9944],[-79.7216,76.9494,57.7297,308.5946,2.9445,50.005],[-79.808,77.0203,57.7246,308.6582,3.0236,50.0157],[-79.8944,77.0905,57.72,308.68,3.1,50.0266],[-79.9805,77.161,57.7156,308.6684,3.1786,50.0384],[-80.0658,77.2328,57.711,308.6345,3.2641,50.0521],[-80.1504,77.3057,57.7063,308.5792,3.3556,50.0676],[-80.2345,77.3794,57.7015,308.5037,3.4525,50.0848],[-80.318,77.454,57.6967,308.4091,3.5538,50.1036],[-80.4012,77.5292,57.6918,308.2965,3.6588,50.1238],[-80.4842,77.6048,57.687,308.167,3.7668,50.1454],[-80.567,77.6808,57.6821,308.0217,3.8769,50.1682],[-80.6498,77.7569,57.6773,307.8617,3.9884,50.1922],[-80.7327,77.8331,57.6726,307.6881,4.1005,50.2172],[-80.8158,77.9091,57.668,307.502,4.2124,50.2431],[-80.8992,77.9848,57.6636,307.3045,4.3233,50.2698],[-80.983,78.0601,57.6593,307.0967,4.4324,50.2973],[-81.0674,78.1348,57.6551,306.8797,4.539,50.3253],[-81.1524,78.2088,57.6512,306.6546,4.6423,50.3538],[-81.2382,78.2818,57.6476,306.4225,4.7415,50.3827],[-81.3249,78.3538,57.6442,306.1845,4.8358,50.4118],[-81.4126,78.4246,57.6411,305.9417,4.9244,50.4411],[-81.5014,78.4941,57.6383,305.6952,5.0065,50.4704],[-81.5913,78.562,57.6359,305.4461,5.0814,50.4996],[-81.6826,78.6283,57.6338,305.1954,5.1483,50.5286],[-81.7754,78.6928,57.6322,304.9444,5.2064,50.5574],[-81.8697,78.7553,57.631,304.6941,5.2549,50.5857],[-81.9656,78.8157,57.6303,304.4456,5.293,50.6134],[-82.0633,78.8739,57.63,304.2,5.32,50.6406],[-82.1625,78.9309,57.6301,303.943,5.3409,50.6679],[-82.2628,78.988,57.6304,303.6607,5.3612,50.6965],[-82.364,79.0451,57.631,303.3552,5.381,50.7261],[-82.4661,79.1023,57.6317,303.0283,5.4003,50.7567],[-82.569,79.1595,57.6327,302.6821,5.4189,50.788],[-82.6726,79.2166,57.6338,302.3184,5.4368,50.82],[-82.7767,79.2737,57.6351,301.9391,5.4541,50.8525],[-82.8814,79.3306,57.6366,301.5463,5.4707,50.8854],[-82.9865,79.3874,57.6383,301.1419,5.4866,50.9186],[-83.0919,79.4441,57.6401,300.7277,5.5017,50.9519],[-83.1976,79.5005,57.642,300.3058,5.5161,50.9853],[-83.3034,79.5568,57.6441,299.8781,5.5296,51.0184],[-83.4092,79.6127,57.6463,299.4465,5.5423,51.0513],[-83.515,79.6684,57.6487,299.013,5.5542,51.0838],[-83.6207,79.7237,57.6511,298.5794,5.5652,51.1158],[-83.7262,79.7787,57.6537,298.1478,5.5752,51.147],[-83.8314,79.8333,57.6563,297.72,5.5843,51.1775],[-83.9362,79.8875,57.6591,297.2981,5.5924,51.207],[-84.0404,79.9412,57.6619,296.8839,5.5996,51.2354],[-84.1441,79.9945,57.6648,296.4794,5.6057,51.2625],[-84.2472,80.0472,57.6677,296.0865,5.6108,51.2883],[-84.3494,80.0994,57.6707,295.7072,5.6148,51.3126],[-84.4509,80.151,57.6738,295.3434,5.6177,51.3352],[-84.5513,80.2019,57.6769,294.997,5.6194,51.356],[-84.6508,80.2523,57.68,294.67,5.62,51.3749],[-84.7499,80.3012,57.6837,294.3465,5.6108,51.3921],[-84.8495,80.3481,57.6886,294.0109,5.584,51.4081],[-84.9493,80.393,57.6944,293.6653,5.5413,51.423],[-85.0495,80.4363,57.7012,293.3118,5.4842,51.4368],[-85.1498,80.4781,57.7087,292.9526,5.4141,51.4498],[-85.2503,80.5185,57.717,292.5899,5.3326,51.462],[-85.3508,80.5578,57.7258,292.2259,5.2412,51.4735],[-85.4513,80.5961,57.7351,291.8626,5.1415,51.4845],[-85.5517,80.6337,57.7447,291.5022,5.0349,51.495],[-85.6519,80.6706,57.7546,291.147,4.923,51.5052],[-85.7518,80.7071,57.7647,290.7991,4.8073,51.5152],[-85.8515,80.7434,57.7748,290.4605,4.6894,51.525],[-85.9507,80.7796,57.7848,290.1336,4.5706,51.5349],[-86.0495,80.816,57.7946,289.8204,4.4527,51.5449],[-86.1478,80.8526,57.8042,289.5231,4.337,51.5551],[-86.2454,80.8898,57.8133,289.2438,4.2251,51.5657],[-86.3424,80.9276,57.8219,288.9848,4.1185,51.5768],[-86.4386,80.9663,57.83,288.7482,4.0188,51.5884],[-86.534,81.006,57.8373,288.5361,3.9274,51.6007],[-86.6285,81.047,57.8438,288.3508,3.8459,51.6139],[-86.722,81.0894,57.8493,288.1942,3.7758,51.6279],[-86.8144,81.1333,57.8538,288.0688,3.7187,51.643],[-86.9058,81.179,57.8572,287.9764,3.676,51.6593],[-86.9959,81.2267,57.8593,287.9195,3.6492,51.6768],[-87.0848,81.2765,57.86,287.9,3.64,51.6957],[-87.1727,81.3273,57.8597,287.9272,3.642,51.7171],[-87.2599,81.3779,57.8588,288.0067,3.6479,51.7418],[-87.3465,81.4283,57.8574,288.1354,3.6574,51.7695],[-87.4325,81.4786,57.8555,288.3101,3.6701,51.8002],[-87.5181,81.5287,57.8532,288.5279,3.6859,51.8336],[-87.6033,81.5788,57.8504,288.7856,3.7045,51.8695],[-87.6881,81.6287,57.8473,289.08,3.7255,51.9076],[-87.7726,81.6787,57.8438,289.4081,3.7487,51.9479],[-87.8569,81.7286,57.84,289.7668,3.7739,51.99],[-87.941,81.7786,57.8359,290.153,3.8007,52.0339],[-88.025,81.8287,57.8316,290.5635,3.8288,52.0792],[-88.1089,81.8788,57.8271,290.9953,3.8581,52.1257],[-88.1928,81.9291,57.8224,291.4453,3.8882,52.1733],[-88.2768,81.9795,57.8177,291.9103,3.9188,52.2218],[-88.3608,82.0302,57.8128,292.3873,3.9497,52.2709],[-88.4451,82.081,57.808,292.8731,3.9806,52.3204],[-88.5296,82.1321,57.8031,293.3647,4.0111,52.3701],[-88.6144,82.1835,57.7982,293.8589,4.0411,52.4198],[-88.6995,82.2352,57.7935,294.3526,4.0703,52.4693],[-88.7851,82.2872,57.7888,294.8428,4.0984,52.5183],[-88.8711,82.3396,57.7843,295.3263,4.125,52.5667],[-88.9577,82.3925,57.78,295.8,4.15,52.6142],[-89.0444,82.4467,57.7757,296.2838,4.1741,52.6612],[-89.1308,82.5031,57.7711,296.7983,4.1983,52.7086],[-89.2168,82.5615,57.7664,297.3416,4.2226,52.7562],[-89.3025,82.6218,57.7615,297.9118,4.247,52.8042],[-89.3879,82.6839,57.7565,298.5068,4.2715,52.8526],[-89.4729,82.7474,57.7513,299.1248,4.296,52.9015],[-89.5575,82.8123,57.7461,299.7639,4.3207,52.9509],[-89.6418,82.8785,57.7407,300.4221,4.3455,53.0009],[-89.7257,82.9456,57.7353,301.0974,4.3703,53.0516],[-89.8092,83.0136,57.7299,301.788,4.3952,53.1029],[-89.8924,83.0824,57.7244,302.4919,4.4202,53.155],[-89.9751,83.1516,57.719,303.2072,4.4453,53.2079],[-90.0575,83.2213,57.7136,303.9319,4.4704,53.2616],[-90.1394,83.2911,57.7082,304.6641,4.4956,53.3163],[-90.2209,83.361,57.7029,305.4019,4.5209,53.372],[-90.3021,83.4307,57.6978,306.1434,4.5463,53.4287],[-90.3827,83.5001,57.6927,306.8865,4.5718,53.4865],[-90.463,83.5691,57.6878,307.6294,4.5973,53.5455],[-90.5428,83.6374,57.683,308.3701,4.6229,53.6056],[-90.6222,83.7049,57.6785,309.1068,4.6485,53.6671],[-90.7011,83.7715,57.6741,309.8374,4.6742,53.7299],[-90.7796,83.8369,57.67,310.56,4.7,53.7941],[-90.8579,83.9017,57.6661,311.272,4.7268,53.8629],[-90.9363,83.9664,57.6624,311.9742,4.7555,53.9388],[-91.0147,84.031,57.6588,312.6697,4.7856,54.0208],[-91.0929,84.0955,57.6554,313.3617,4.8168,54.1079],[-91.1708,84.16,57.6521,314.0533,4.8488,54.199],[-91.2484,84.2244,57.6489,314.7478,4.8813,54.2932],[-91.3255,84.2888,57.6458,315.4484,4.9139,54.3893],[-91.402,84.3532,57.6427,316.1581,4.9462,54.4864],[-91.4777,84.4175,57.6397,316.8802,4.9779,54.5833],[-91.5527,84.4818,57.6367,317.6179,5.0087,54.679],[-91.6266,84.5461,57.6336,318.3743,5.0382,54.7724],[-91.6995,84.6104,57.6305,319.1525,5.0661,54.8624],[-91.7712,84.6747,57.6274,319.9559,5.092,54.9478],[-91.8416,84.739,57.6242,320.7875,5.1156,55.0275],[-91.9106,84.8033,57.6208,321.6506,5.1365,55.1003],[-91.978,84.8676,57.6174,322.5482,5.1545,55.1652],[-92.0438,84.932,57.6138,323.4836,5.1691,55.221],[-92.1078,84.9964,57.61,324.46,5.18,55.2665],[-92.1702,85.0611,57.6057,325.5089,5.1881,55.3063],[-92.2311,85.1264,57.6006,326.6535,5.1948,55.3455],[-92.2904,85.1922,57.595,327.884,5.2003,55.3837],[-92.3481,85.2588,57.589,329.1907,5.2048,55.4204],[-92.4041,85.326,57.5829,330.5641,5.2087,55.4552],[-92.4583,85.3939,57.5767,331.9944,5.2123,55.4876],[-92.5105,85.4626,57.5708,333.4721,5.2157,55.5171],[-92.5608,85.532,57.5652,334.9874,5.2194,55.5434],[-92.6091,85.6023,57.5602,336.5306,5.2235,55.5659],[-92.6552,85.6735,57.556,338.0921,5.2283,55.5842],[-92.699,85.7455,57.5528,339.6623,5.2341,55.5978],[-92.7406,85.8185,57.5507,341.2315,5.2413,55.6063],[-92.7798,85.8924,57.55,342.79,5.25,55.6093],[-92.8171,85.9694,57.5501,344.3922,5.2639,55.6076],[-92.8527,86.051,57.5502,346.0867,5.2857,55.6026],[-92.8865,86.1367,57.5505,347.855,5.3147,55.5946],[-92.9182,86.2258,57.5509,349.6785,5.3499,55.5838],[-92.9474,86.3178,57.5515,351.5387,5.3906,55.5702],[-92.9739,86.4119,57.5521,353.4172,5.4359,55.5543],[-92.9975,86.5077,57.5528,355.2953,5.4848,55.5361],[-93.0179,86.6045,57.5536,357.1547,5.5367,55.516],[-93.0347,86.7017,57.5545,358.9768,5.5905,55.494],[-93.0478,86.7987,57.5554,.7431,5.6455,55.4704],[-93.0568,86.8949,57.5565,2.435,5.7008,55.4454],[-93.0615,86.9897,57.5576,4.0342,5.7555,55.4192],[-93.0616,87.0824,57.5588,5.522,5.8089,55.392],[-93.0569,87.1725,57.56,6.88,5.86,55.364],[-93.0489,87.2621,57.5618,8.1687,5.9136,55.3318],[-93.0394,87.3538,57.5647,9.4572,5.9742,55.292],[-93.0283,87.4473,57.5685,10.7398,6.0405,55.2452],[-93.0155,87.5424,57.5731,12.0108,6.1115,55.1919],[-93.0009,87.6388,57.5784,13.2644,6.1857,55.1326],[-92.9846,87.7363,57.5844,14.495,6.2621,55.0678],[-92.9664,87.8346,57.5908,15.6968,6.3394,54.9981],[-92.9462,87.9336,57.5975,16.864,6.4164,54.924],[-92.924,88.033,57.6045,17.9911,6.4918,54.8459],[-92.8997,88.1326,57.6117,19.0721,6.5644,54.7644],[-92.8732,88.2321,57.6188,20.1015,6.6331,54.6801],[-92.8445,88.3313,57.6259,21.0735,6.6966,54.5933],[-92.8135,88.4299,57.6327,21.9824,6.7537,54.5047],[-92.7801,88.5278,57.6393,22.8225,6.8031,54.4146],[-92.7443,88.6247,57.6454,23.588,6.8437,54.3236],[-92.7059,88.7204,57.651,24.2732,6.8742,54.2322],[-92.6649,88.8146,57.6559,24.8725,6.8933,54.1409],[-92.6213,88.907,57.66,25.38,6.9,54.05],[-92.5758,88.9992,57.6636,25.8357,6.8953,53.955],[-92.5294,89.0924,57.667,26.2819,6.8817,53.8515],[-92.4822,89.1867,57.6702,26.717,6.8601,53.7408],[-92.4341,89.2818,57.6732,27.1392,6.8315,53.6238],[-92.3853,89.3777,57.6761,27.5468,6.7967,53.5016],[-92.3357,89.4742,57.6789,27.9379,6.7568,53.3754],[-92.2855,89.5712,57.6816,28.3109,6.7125,53.2462],[-92.2346,89.6687,57.6841,28.6639,6.6648,53.115],[-92.1832,89.7664,57.6867,28.9952,6.6145,52.9829],[-92.1312,89.8643,57.6891,29.303,6.5627,52.8509],[-92.0788,89.9623,57.6916,29.5856,6.5102,52.7199],[-92.0259,90.0601,57.6941,29.8412,6.458,52.5909],[-91.9726,90.1578,57.6965,30.0681,6.4068,52.4649],[-91.9189,90.2552,57.6991,30.2645,6.3578,52.3428],[-91.865,90.3522,57.7017,30.4287,6.3116,52.2255],[-91.8108,90.4486,57.7043,30.5588,6.2693,52.114],[-91.7564,90.5444,57.7071,30.6532,6.2318,52.0091],[-91.7019,90.6394,57.71,30.71,6.2,51.9117],[-91.647,90.734,57.713,30.7468,6.1708,51.8164],[-91.5915,90.8285,57.7162,30.7822,6.1409,51.7177],[-91.5355,90.9229,57.7195,30.8162,6.1105,51.6164],[-91.479,91.0173,57.7229,30.8487,6.0796,51.5134],[-91.4221,91.1115,57.7264,30.8797,6.0486,51.4095],[-91.3648,91.2057,57.73,30.9092,6.0177,51.3054],[-91.3072,91.2997,57.7336,30.9372,5.987,51.202],[-91.2493,91.3936,57.7372,30.9636,5.9568,51.1],[-91.1912,91.4874,57.7409,30.9884,5.9273,51.0002],[-91.1329,91.5811,57.7445,31.0116,5.8986,50.9032],[-91.0744,91.6747,57.7481,31.033,5.8711,50.81],[-91.0159,91.768,57.7517,31.0528,5.8449,50.7211],[-90.9573,91.8613,57.7551,31.0709,5.8202,50.6373],[-90.8988,91.9543,57.7585,31.0871,5.7972,50.5593],[-90.8402,92.0472,57.7618,31.1016,5.7761,50.4879],[-90.7818,92.1399,57.7649,31.1143,5.7571,50.4237],[-90.7236,92.2324,57.7679,31.125,5.7405,50.3674],[-90.6655,92.3246,57.7707,31.1339,5.7265,50.3197],[-90.6077,92.4167,57.7734,31.1409,5.7152,50.2814],[-90.5502,92.5086,57.7758,31.1459,5.7069,50.2532],[-90.493,92.6002,57.778,31.149,5.7018,50.2357],[-90.4363,92.6916,57.78,31.15,5.7,50.2297],[-90.3796,92.7827,57.7818,31.1442,5.7037,50.2313],[-90.3228,92.8736,57.7836,31.1273,5.7147,50.2362],[-90.2659,92.9644,57.7853,31.1001,5.7325,50.2441],[-90.2089,93.0549,57.787,31.0633,5.7567,50.2551],[-90.1518,93.1453,57.7886,31.0177,5.787,50.2689],[-90.0947,93.2355,57.7902,30.964,5.8229,50.2855],[-90.0375,93.3255,57.7918,30.9031,5.864,50.3047],[-89.9803,93.4154,57.7933,30.8357,5.91,50.3265],[-89.9231,93.5051,57.7948,30.7626,5.9604,50.3507],[-89.866,93.5947,57.7962,30.6844,6.015,50.3772],[-89.8089,93.6841,57.7976,30.6021,6.0732,50.4059],[-89.7518,93.7734,57.799,30.5163,6.1346,50.4367],[-89.6949,93.8626,57.8003,30.4278,6.199,50.4695],[-89.6381,93.9518,57.8016,30.3375,6.2658,50.5041],[-89.5814,94.0408,57.8029,30.246,6.3347,50.5405],[-89.5248,94.1297,57.8042,30.1541,6.4053,50.5785],[-89.4685,94.2186,57.8054,30.0625,6.4772,50.6181],[-89.4124,94.3074,57.8066,29.9722,6.5501,50.6591],[-89.3564,94.3961,57.8077,29.8837,6.6234,50.7014],[-89.3008,94.4848,57.8089,29.7979,6.6969,50.7449],[-89.2454,94.5735,57.81,29.7156,6.77,50.7894],[-89.1903,94.6621,57.8111,29.6374,6.8426,50.8349],[-89.1355,94.7507,57.8121,29.5643,6.914,50.8813],[-89.081,94.8393,57.8132,29.4969,6.984,50.9284],[-89.0269,94.9279,57.8142,29.436,7.0522,50.9762],[-88.9732,95.0165,57.8152,29.3823,7.1181,51.0244],[-88.9199,95.1051,57.8162,29.3367,7.1813,51.073],[-88.867,95.1937,57.8172,29.2999,7.2415,51.1218],[-88.8145,95.2823,57.8181,29.2727,7.2983,51.1708],[-88.7625,95.3711,57.8191,29.2558,7.3513,51.2199],[-88.711,95.4598,57.82,29.25,7.4,51.2688],[-88.6597,95.5486,57.8209,29.2769,7.4475,51.3213],[-88.6085,95.6373,57.8217,29.3563,7.4967,51.3809],[-88.5573,95.726,57.8225,29.486,7.5473,51.447],[-88.5062,95.8146,57.8232,29.6639,7.5992,51.5193],[-88.4551,95.9031,57.8238,29.8879,7.6521,51.5973],[-88.404,95.9915,57.8244,30.1559,7.7057,51.6804],[-88.353,96.0798,57.825,30.4659,7.7596,51.7681],[-88.3021,96.168,57.8256,30.8157,7.8138,51.8601],[-88.2513,96.2561,57.8261,31.2031,7.8679,51.9557],[-88.2005,96.344,57.8266,31.6262,7.9216,52.0546],[-88.1498,96.4318,57.8271,32.0828,7.9747,52.1561],[-88.0993,96.5193,57.8276,32.5707,8.0269,52.2599],[-88.0488,96.6067,57.8281,33.088,8.078,52.3653],[-87.9985,96.6939,57.8286,33.6324,8.1277,52.4719],[-87.9483,96.7808,57.8291,34.2019,8.1758,52.579],[-87.8983,96.8675,57.8297,34.7944,8.2219,52.6863],[-87.8483,96.954,57.8302,35.4077,8.2658,52.793],[-87.7986,97.0402,57.8308,36.0398,8.3073,52.8987],[-87.749,97.1261,57.8315,36.6886,8.3461,53.0029],[-87.6995,97.2117,57.8321,37.3519,8.3819,53.1048],[-87.6503,97.2971,57.8329,38.0277,8.4145,53.204],[-87.6012,97.3821,57.8337,38.7138,8.4435,53.2998],[-87.5523,97.4667,57.8345,39.4082,8.4689,53.3917],[-87.5036,97.5511,57.8355,40.1087,8.4902,53.4791],[-87.4551,97.6351,57.8365,40.8132,8.5072,53.5613],[-87.4069,97.7187,57.8376,41.5197,8.5197,53.6378],[-87.3588,97.8019,57.8387,42.226,8.5274,53.7079],[-87.311,97.8847,57.84,42.93,8.53,53.771],[-87.2622,97.9668,57.8423,43.6847,8.5226,53.8311],[-87.2115,98.0479,57.8462,44.5392,8.501,53.8921],[-87.1589,98.1281,57.8518,45.486,8.4664,53.9535],[-87.1047,98.2071,57.8587,46.5173,8.4196,54.0147],[-87.0491,98.285,57.8668,47.6256,8.3618,54.0751],[-86.9923,98.3618,57.876,48.8032,8.294,54.1341],[-86.9346,98.4373,57.8859,50.0423,8.2172,54.1912],[-86.876,98.5117,57.8965,51.3355,8.1323,54.2457],[-86.8168,98.5847,57.9075,52.6749,8.0406,54.2971],[-86.7572,98.6563,57.9188,54.0531,7.9429,54.3446],[-86.6973,98.7266,57.9302,55.4622,7.8404,54.3878],[-86.6375,98.7955,57.9415,56.8947,7.734,54.426],[-86.5779,98.8629,57.9525,58.3429,7.6247,54.4587],[-86.5187,98.9288,57.963,59.7992,7.5137,54.4851],[-86.4601,98.9932,57.9729,61.256,7.4019,54.5047],[-86.4023,99.0559,57.982,62.7054,7.2903,54.5169],[-86.3455,99.117,57.99,64.14,7.18,54.5211],[-86.2881,99.1768,57.9974,65.6071,7.0551,54.5197],[-86.2287,99.2356,58.0047,67.152,6.9018,54.5155],[-86.1674,99.2931,58.0119,68.764,6.7246,54.5088],[-86.1045,99.3494,58.0189,70.4324,6.528,54.4997],[-86.0402,99.4042,58.0259,72.1464,6.3162,54.4885],[-85.9748,99.4573,58.0327,73.8953,6.0937,54.4754],[-85.9086,99.5087,58.0394,75.6682,5.8649,54.4605],[-85.8417,99.5582,58.046,77.4545,5.6343,54.4441],[-85.7744,99.6056,58.0525,79.2435,5.4061,54.4264],[-85.707,99.6508,58.0589,81.0243,5.1849,54.4076],[-85.6396,99.6937,58.0651,82.7863,4.975,54.3878],[-85.5725,99.7341,58.0712,84.5186,4.7808,54.3673],[-85.506,99.7718,58.0772,86.2106,4.6068,54.3463],[-85.4404,99.8068,58.0831,87.8515,4.4573,54.325],[-85.3757,99.8388,58.0889,89.4305,4.3367,54.3035],[-85.3123,99.8678,58.0945,90.9369,4.2495,54.2822],[-85.2505,99.8936,58.1,92.36,4.2,54.2611],[-85.1887,99.9174,58.1056,93.757,4.1715,54.2391],[-85.1254,99.9406,58.1113,95.1846,4.1443,54.215],[-85.0607,99.9628,58.1171,96.6311,4.1185,54.1889],[-84.995,99.9838,58.1231,98.085,4.0941,54.1609],[-84.9283,100.0034,58.129,99.5347,4.0711,54.1313],[-84.8608,100.0212,58.1348,100.9686,4.0497,54.1002],[-84.7928,100.037,58.1406,102.3751,4.0298,54.0678],[-84.7244,100.0506,58.1462,103.7426,4.0116,54.0341],[-84.6557,100.0616,58.1516,105.0594,3.9951,53.9994],[-84.5871,100.0699,58.1567,106.3141,3.9803,53.9637],[-84.5187,100.0751,58.1615,107.4949,3.9673,53.9273],[-84.4507,100.0769,58.1659,108.5903,3.9561,53.8903],[-84.3831,100.0753,58.1698,109.5886,3.9469,53.8529],[-84.3164,100.0697,58.1733,110.4784,3.9396,53.8152],[-84.2505,100.0601,58.1761,111.248,3.9343,53.7773],[-84.1858,100.0461,58.1784,111.8857,3.9311,53.7394],[-84.1224,100.0275,58.18,112.38,3.93,53.7016],[-84.0589,100.0057,58.1812,112.7936,3.9342,53.6633],[-83.9937,99.9825,58.1823,113.1969,3.9465,53.6238],[-83.9271,99.9579,58.1832,113.5898,3.9665,53.5831],[-83.8589,99.932,58.1841,113.9719,3.9937,53.5414],[-83.7895,99.9049,58.1849,114.3432,4.0277,53.4987],[-83.7188,99.8765,58.1856,114.7036,4.0682,53.4552],[-83.6469,99.847,58.1863,115.0527,4.1145,53.4109],[-83.5739,99.8164,58.1869,115.3906,4.1664,53.366],[-83.4999,99.7848,58.1874,115.7169,4.2234,53.3206],[-83.425,99.7523,58.1879,116.0316,4.285,53.2747],[-83.3493,99.7188,58.1884,116.3344,4.3509,53.2284],[-83.2728,99.6845,58.1888,116.6253,4.4206,53.1819],[-83.1957,99.6494,58.1893,116.904,4.4936,53.1353],[-83.1181,99.6135,58.1897,117.1703,4.5696,53.0886],[-83.0399,99.577,58.1901,117.4241,4.6481,53.0419],[-82.9614,99.5399,58.1906,117.6653,4.7286,52.9954],[-82.8826,99.5022,58.1911,117.8936,4.8108,52.9491],[-82.8035,99.4641,58.1915,118.1089,4.8942,52.9031],[-82.7243,99.4254,58.1921,118.3111,4.9784,52.8575],[-82.6451,99.3865,58.1927,118.4999,5.0629,52.8125],[-82.566,99.3471,58.1933,118.6752,5.1474,52.768],[-82.4869,99.3076,58.194,118.8368,5.2313,52.7242],[-82.4081,99.2678,58.1948,118.9846,5.3143,52.6813],[-82.3297,99.2279,58.1956,119.1184,5.3959,52.6391],[-82.2516,99.1879,58.1965,119.238,5.4757,52.598],[-82.174,99.1479,58.1976,119.3432,5.5533,52.5578],[-82.0969,99.1079,58.1987,119.4339,5.6282,52.5189],[-82.0206,99.068,58.2,119.51,5.7,52.4811],[-81.9442,99.0278,58.202,119.577,5.7711,52.4445],[-81.8671,98.987,58.2052,119.6409,5.844,52.4089],[-81.7894,98.9456,58.2096,119.7018,5.9185,52.3741],[-81.7111,98.9036,58.2151,119.7598,5.9947,52.3402],[-81.6323,98.8612,58.2216,119.8151,6.0722,52.307],[-81.553,98.8182,58.229,119.8678,6.151,52.2744],[-81.4733,98.7749,58.2373,119.918,6.231,52.2425],[-81.3932,98.7313,58.2464,119.9659,6.312,52.2111],[-81.3128,98.6873,58.2561,120.0116,6.3938,52.1802],[-81.2321,98.643,58.2665,120.0553,6.4764,52.1497],[-81.1513,98.5986,58.2773,120.097,6.5595,52.1195],[-81.0703,98.5539,58.2886,120.137,6.6432,52.0895],[-80.9892,98.5092,58.3003,120.1753,6.7271,52.0598],[-80.9081,98.4644,58.3122,120.2121,6.8113,52.0302],[-80.8271,98.4196,58.3244,120.2476,6.8955,52.0006],[-80.7461,98.3748,58.3367,120.2818,6.9797,51.971],[-80.6652,98.33,58.349,120.3149,7.0636,51.9414],[-80.5845,98.2854,58.3613,120.3471,7.1472,51.9116],[-80.5041,98.241,58.3734,120.3784,7.2302,51.8816],[-80.4239,98.1968,58.3853,120.4091,7.3127,51.8513],[-80.3442,98.1528,58.397,120.4392,7.3944,51.8207],[-80.2648,98.1092,58.4083,120.4689,7.4752,51.7897],[-80.1859,98.0659,58.4191,120.4983,7.555,51.7581],[-80.1075,98.0231,58.4294,120.5276,7.6336,51.7261],[-80.0297,97.9807,58.4391,120.5568,7.711,51.6935],[-79.9525,97.9388,58.4481,120.5862,7.7868,51.6602],[-79.876,97.8975,58.4564,120.6159,7.8612,51.6261],[-79.8003,97.8567,58.4638,120.646,7.9338,51.5913],[-79.7253,97.8166,58.4702,120.6766,8.0045,51.5556],[-79.6512,97.7773,58.4757,120.7079,8.0733,51.519],[-79.578,97.7386,58.48,120.74,8.14,51.4814],[-79.5054,97.7009,58.4837,120.7734,8.2039,51.4418],[-79.4332,97.6643,58.4874,120.8081,8.2648,51.3995],[-79.3613,97.6286,58.4911,120.8439,8.3229,51.3546],[-79.2898,97.5938,58.4946,120.8805,8.3787,51.3077],[-79.2186,97.5597,58.4981,120.9175,8.4325,51.259],[-79.1478,97.5264,58.5014,120.9547,8.4848,51.2089],[-79.0774,97.4936,58.5047,120.9917,8.5357,51.1576],[-79.0074,97.4614,58.5078,121.0282,8.5858,51.1054],[-78.9379,97.4296,58.5108,121.064,8.6353,51.0528],[-78.8688,97.3981,58.5136,121.0987,8.6847,51],[-78.8001,97.3668,58.5162,121.1319,8.7342,50.9474],[-78.7319,97.3357,58.5186,121.1635,8.7843,50.8952],[-78.6641,97.3047,58.5209,121.1931,8.8354,50.8438],[-78.5969,97.2736,58.5229,121.2203,8.8877,50.7934],[-78.5301,97.2424,58.5247,121.2449,8.9416,50.7444],[-78.4639,97.211,58.5263,121.2666,8.9976,50.697],[-78.3982,97.1793,58.5276,121.285,9.0559,50.6517],[-78.3331,97.1471,58.5286,121.2998,9.1169,50.6086],[-78.2685,97.1145,58.5294,121.3108,9.181,50.5681],[-78.2045,97.0814,58.5298,121.3177,9.2486,50.5305],[-78.141,97.0475,58.53,121.32,9.32,50.496],[-78.0777,97.0132,58.5284,121.3173,9.3967,50.4634],[-78.0139,96.9786,58.5238,121.3096,9.4794,50.4313],[-77.95,96.9438,58.5165,121.2973,9.5679,50.3997],[-77.8861,96.9089,58.5066,121.2809,9.6615,50.3687],[-77.8223,96.874,58.4945,121.2608,9.7597,50.3385],[-77.7589,96.8391,58.4803,121.2376,9.8621,50.3091],[-77.6958,96.8045,58.4644,121.2117,9.9681,50.2806],[-77.6334,96.77,58.4469,121.1837,10.0773,50.2531],[-77.5718,96.7359,58.4281,121.1539,10.1891,50.2267],[-77.5111,96.7023,58.4082,121.1228,10.3032,50.2016],[-77.4516,96.6691,58.3875,121.091,10.4188,50.1777],[-77.3933,96.6364,58.3663,121.0588,10.5357,50.1553],[-77.3364,96.6045,58.3447,121.0268,10.6532,50.1343],[-77.2811,96.5732,58.3231,120.9955,10.7709,50.1149],[-77.2276,96.5428,58.3016,120.9652,10.8882,50.0971],[-77.176,96.5134,58.2805,120.9366,11.0048,50.0812],[-77.1264,96.4849,58.26,120.91,11.12,50.0671],[-77.0786,96.4571,58.2388,120.8838,11.2378,50.054],[-77.0319,96.4297,58.2155,120.856,11.3621,50.0411],[-76.9862,96.4027,58.1902,120.8268,11.4919,50.0283],[-76.9416,96.376,58.1632,120.7964,11.6266,50.0158],[-76.8979,96.3496,58.1347,120.7651,11.7654,50.0036],[-76.855,96.3236,58.1049,120.733,11.9076,49.9915],[-76.813,96.2978,58.074,120.7004,12.0523,49.9798],[-76.7717,96.2723,58.0423,120.6673,12.1989,49.9684],[-76.7311,96.247,58.0099,120.6341,12.3465,49.9573],[-76.6911,96.2219,57.9771,120.6009,12.4944,49.9466],[-76.6517,96.1971,57.9441,120.5679,12.6418,49.9362],[-76.6127,96.1724,57.9111,120.5353,12.788,49.9263],[-76.5742,96.1478,57.8783,120.5034,12.9322,49.9168],[-76.536,96.1234,57.8459,120.4722,13.0736,49.9077],[-76.4981,96.0991,57.8142,120.4421,13.2116,49.8992],[-76.4604,96.0749,57.7834,120.4132,13.3452,49.8911],[-76.4228,96.0508,57.7536,120.3856,13.4738,49.8835],[-76.3854,96.0267,57.7251,120.3597,13.5966,49.8765],[-76.348,96.0026,57.6981,120.3356,13.7129,49.8701],[-76.3105,95.9786,57.6729,120.3135,13.8218,49.8643],[-76.2729,95.9545,57.6496,120.2936,13.9227,49.8591],[-76.2352,95.9304,57.6284,120.2761,14.0147,49.8546],[-76.1972,95.9063,57.6096,120.2612,14.0971,49.8507],[-76.1589,95.882,57.5934,120.2491,14.1691,49.8475],[-76.1202,95.8577,57.58,120.24,14.23,49.8451],[-76.0811,95.8332,57.5679,120.2326,14.2856,49.843],[-76.0418,95.8085,57.5558,120.2257,14.3419,49.8411],[-76.0023,95.7836,57.5436,120.2191,14.3982,49.8392],[-75.9626,95.7586,57.5315,120.2129,14.4539,49.8374],[-75.923,95.7336,57.5197,120.207,14.5084,49.8357],[-75.8834,95.7086,57.5084,120.2016,14.5609,49.8341],[-75.8441,95.6837,57.4976,120.1965,14.611,49.8326],[-75.805,95.659,57.4874,120.1917,14.6578,49.8312],[-75.7663,95.6345,57.4781,120.1874,14.7009,49.83],[-75.728,95.6103,57.4698,120.1834,14.7395,49.8289],[-75.6903,95.5864,57.4626,120.1797,14.773,49.8279],[-75.6533,95.563,57.4566,120.1765,14.8007,49.827],[-75.617,95.54,57.452,120.1735,14.8221,49.8263],[-75.5816,95.5176,57.4489,120.171,14.8365,49.8257],[-75.5471,95.4958,57.4474,120.1687,14.8433,49.8253],[-75.5137,95.4746,57.4477,120.1668,14.8417,49.8251],[-75.4809,95.4539,57.45,120.1653,14.8312,49.825],[-75.4441,95.431,57.4533,120.164,14.8161,49.825],[-75.406,95.4072,57.4567,120.162,14.7994,49.825],[-75.3678,95.3833,57.46,120.16,14.7828,49.825],[-75.3296,95.3595,57.4634,120.158,14.7661,49.825],[-75.2901,95.3348,57.4669,120.1554,14.7479,49.825],[-75.2506,95.3101,57.4703,120.1528,14.7298,49.825],[-75.2111,95.2854,57.4738,120.1502,14.7116,49.825],[-75.1703,95.2598,57.4773,120.1469,14.6919,49.825],[-75.1295,95.2342,57.4809,120.1437,14.6723,49.825],[-75.0886,95.2087,57.4844,120.1404,14.6526,49.825],[-75.0466,95.1823,57.488,120.1366,14.6315,49.825],[-75.0046,95.156,57.4916,120.1328,14.6103,49.825],[-74.9625,95.1296,57.4953,120.1289,14.5891,49.825],[-74.9193,95.1025,57.499,120.1245,14.5666,49.825],[-74.8761,95.0754,57.5027,120.1201,14.544,49.825],[-74.8329,95.0482,57.5064,120.1156,14.5214,49.825],[-74.7886,95.0204,57.5102,120.1107,14.4974,49.825],[-74.7442,94.9925,57.5139,120.1057,14.4734,49.825],[-74.6999,94.9647,57.5177,120.1007,14.4495,49.825],[-74.6545,94.9361,57.5216,120.0953,14.4242,49.825],[-74.6091,94.9076,57.5254,120.0899,14.3989,49.825],[-74.5637,94.8791,57.5293,120.0845,14.3737,49.825],[-74.5173,94.8499,57.5332,120.0787,14.3472,49.825],[-74.4709,94.8207,57.5372,120.0728,14.3207,49.825],[-74.4245,94.7915,57.5411,120.067,14.2943,49.825],[-74.3772,94.7618,57.5451,120.0609,14.2668,49.825],[-74.3298,94.732,57.5491,120.0548,14.2393,49.825],[-74.2825,94.7022,57.5531,120.0487,14.2117,49.825],[-74.2342,94.6719,57.5572,120.0425,14.1833,49.825],[-74.186,94.6415,57.5613,120.0362,14.1549,49.825],[-74.1377,94.6112,57.5654,120.0299,14.1265,49.825],[-74.0886,94.5803,57.5696,120.0236,14.0973,49.825],[-74.0395,94.5494,57.5737,120.0173,14.0681,49.825],[-73.9904,94.5185,57.5779,120.011,14.039,49.825],[-73.9405,94.4872,57.5821,120.0048,14.0093,49.825],[-73.8906,94.4558,57.5864,119.9986,13.9796,49.825],[-73.8407,94.4245,57.5906,119.9924,13.9499,49.825],[-73.7901,94.3927,57.595,119.9865,13.9199,49.825],[-73.7394,94.3609,57.5993,119.9806,13.8899,49.825],[-73.6888,94.3291,57.6037,119.9747,13.8599,49.825],[-73.6374,94.2969,57.6081,119.9692,13.8298,49.825],[-73.5861,94.2647,57.6125,119.9638,13.7997,49.825],[-73.5347,94.2325,57.617,119.9583,13.7696,49.825],[-73.4827,94.1999,57.6215,119.9535,13.7397,49.825],[-73.4307,94.1674,57.626,119.9487,13.7098,49.825],[-73.3786,94.1348,57.6305,119.9439,13.6799,49.825],[-73.326,94.1019,57.6352,119.94,13.6505,49.825],[-73.2734,94.069,57.6398,119.936,13.6211,49.825],[-73.2208,94.0362,57.6444,119.9321,13.5917,49.825],[-73.1676,94.003,57.6492,119.9292,13.563,49.825],[-73.1144,93.9698,57.6539,119.9264,13.5344,49.825],[-73.0612,93.9367,57.6586,119.9236,13.5057,49.825],[-73.0075,93.9033,57.6635,119.9221,13.4782,49.825],[-72.9537,93.8699,57.6683,119.9206,13.4506,49.825],[-72.9,93.8365,57.6732,119.919,13.4231,49.825],[-72.8458,93.8029,57.6781,119.9191,13.397,49.825],[-72.7917,93.7693,57.6831,119.9192,13.3709,49.825],[-72.7375,93.7357,57.6881,119.9192,13.3448,49.825],[-72.6828,93.7019,57.6932,119.9212,13.3204,49.825],[-72.6282,93.6681,57.6983,119.9231,13.2961,49.825],[-72.5736,93.6344,57.7034,119.925,13.2717,49.825],[-72.5186,93.6005,57.7086,119.929,13.2496,49.825],[-72.4636,93.5666,57.7138,119.933,13.2274,49.825],[-72.4086,93.5328,57.719,119.937,13.2052,49.825],[-72.3533,93.4988,57.7244,119.9434,13.1855,49.825],[-72.2979,93.4649,57.7297,119.9497,13.1659,49.825],[-72.2426,93.4309,57.7351,119.9561,13.1462,49.825],[-72.187,93.3969,57.7406,119.9652,13.1294,49.825],[-72.1313,93.3629,57.7461,119.9742,13.1127,49.825],[-72.0757,93.329,57.7516,119.9832,13.0959,49.825],[-72.0198,93.295,57.7572,119.9952,13.0824,49.825],[-71.964,93.261,57.7629,120.0071,13.0689,49.825],[-71.9081,93.227,57.7685,120.0191,13.0554,49.825],[-71.852,93.1931,57.7743,120.034,13.0452,49.825],[-71.796,93.1592,57.7801,120.0489,13.0351,49.825],[-71.7399,93.1252,57.7859,120.0638,13.0249,49.825],[-71.6838,93.0914,57.7918,120.0816,13.018,49.825],[-71.6276,93.0575,57.7977,120.0994,13.0111,49.825],[-71.5715,93.0237,57.8036,120.1171,13.0042,49.825],[-71.5153,92.99,57.8096,120.1376,13.0003,49.825],[-71.4591,92.9562,57.8156,120.158,12.9964,49.825],[-71.403,92.9225,57.8216,120.1785,12.9925,49.825],[-71.3469,92.8889,57.8277,120.2015,12.9914,49.825],[-71.2908,92.8553,57.8338,120.2244,12.9903,49.825],[-71.2346,92.8217,57.8399,120.2474,12.9892,49.825],[-71.1787,92.7884,57.846,120.2727,12.9908,49.825],[-71.1227,92.755,57.8522,120.298,12.9923,49.825],[-71.0668,92.7216,57.8584,120.3233,12.9938,49.825],[-71.011,92.6884,57.8646,120.3507,12.9976,49.825],[-70.9553,92.6553,57.8708,120.3782,13.0015,49.825],[-70.8996,92.6221,57.877,120.4056,13.0054,49.825],[-70.8441,92.5892,57.8832,120.4349,13.0114,49.825],[-70.7887,92.5563,57.8895,120.4642,13.0173,49.825],[-70.7333,92.5234,57.8957,120.4936,13.0233,49.825],[-70.6782,92.4908,57.9019,120.5246,13.0311,49.825],[-70.6232,92.4583,57.9082,120.5557,13.039,49.825],[-70.5681,92.4257,57.9144,120.5867,13.0468,49.825],[-70.5136,92.3934,57.9207,120.6192,13.0562,49.825],[-70.459,92.3611,57.9269,120.6517,13.0656,49.825],[-70.4044,92.3289,57.9332,120.6842,13.075,49.825],[-70.3504,92.297,57.9394,120.7179,13.0858,49.825],[-70.2964,92.2651,57.9456,120.7517,13.0965,49.825],[-70.2424,92.2332,57.9518,120.7854,13.1073,49.825],[-70.189,92.2018,57.958,120.8202,13.119,49.825],[-70.1356,92.1703,57.9641,120.8549,13.1308,49.825],[-70.0823,92.1388,57.9703,120.8896,13.1426,49.825],[-70.0296,92.1078,57.9764,120.9251,13.1552,49.825],[-69.9769,92.0768,57.9825,120.9607,13.1678,49.825],[-69.9242,92.0458,57.9886,120.9962,13.1804,49.825],[-69.8724,92.0152,57.9947,121.0322,13.1935,49.825],[-69.8205,91.9847,58.0007,121.0682,13.2067,49.825],[-69.7686,91.9542,58.0067,121.1043,13.2198,49.825],[-69.7176,91.9242,58.0127,121.1406,13.2332,49.825],[-69.6666,91.8941,58.0186,121.1769,13.2466,49.825],[-69.6156,91.8641,58.0245,121.2133,13.2601,49.825],[-69.5655,91.8347,58.0304,121.2497,13.2735,49.825],[-69.5155,91.8052,58.0362,121.2861,13.287,49.825],[-69.4654,91.7758,58.042,121.3225,13.3004,49.825],[-69.4164,91.7469,58.0477,121.3587,13.3137,49.825],[-69.3673,91.718,58.0535,121.395,13.327,49.825],[-69.3183,91.6892,58.0592,121.4312,13.3403,49.825],[-69.2703,91.6609,58.0647,121.4671,13.3532,49.825],[-69.2224,91.6327,58.0703,121.503,13.3661,49.825],[-69.1745,91.6045,58.0759,121.5389,13.379,49.825],[-69.1277,91.5769,58.0813,121.5742,13.3913,49.825],[-69.0809,91.5494,58.0867,121.6095,13.4037,49.825],[-69.0341,91.5218,58.0921,121.6448,13.416,49.825],[-68.9886,91.495,58.0974,121.6793,13.4276,49.825],[-68.9431,91.4681,58.1027,121.7139,13.4392,49.825],[-68.8975,91.4413,58.1079,121.7485,13.4508,49.825],[-68.8533,91.4152,58.113,121.7821,13.4615,49.825],[-68.8091,91.3891,58.1181,121.8157,13.4722,49.825],[-68.7649,91.363,58.1232,121.8493,13.4829,49.825],[-68.722,91.3377,58.1281,121.8818,13.4925,49.825],[-68.6792,91.3124,58.133,121.9144,13.5022,49.825],[-68.6364,91.2871,58.1379,121.9469,13.5119,49.825],[-68.595,91.2626,58.1426,121.9782,13.5205,49.825],[-68.5536,91.2381,58.1474,122.0095,13.5291,49.825],[-68.5122,91.2136,58.1521,122.0408,13.5377,49.825],[-68.4723,91.19,58.1566,122.0707,13.5451,49.825],[-68.4324,91.1664,58.1611,122.1006,13.5525,49.825],[-68.3925,91.1427,58.1656,122.1305,13.5599,49.825],[-68.3542,91.12,58.1699,122.159,13.5661,49.825]]]});var i2=Ku(()=>{bn();Tu();Eu();Au();var ae=i=>document.getElementById(i),q5={music:'<path d="M9 18V5l12-3v13M9 9l12-3"/><ellipse cx="5.5" cy="18.5" rx="3.5" ry="2.5"/><ellipse cx="17.5" cy="15.5" rx="3.5" ry="2.5"/>',eye:'<path d="M1.5 12Q12 -4 22.5 12Q12 28 1.5 12Z"/><circle cx="12" cy="12" r="3.7"/>',full:'<path d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6"/>',help:'<circle cx="12" cy="12" r="9.7"/><path d="M9 9a3.1 3.1 0 1 1 5 2.4c-1.3 1-2 1.3-2 2.9m0 3v.1"/>',mouse:'<rect x="5" y="1.5" width="14" height="21" rx="7"/><path d="M12 6v4"/>',book:'<path d="M12 6C9 3 5 3 1.5 4v15q6-2 10.5 1.5Q17 17 22.5 19V4Q16 2 12 6v14.5M4.6 8l4.1.6M4.6 11l4.1.6m6.6-3 4.1-.6m-4.1 3.6 4.1-.6"/>',play:'<path d="M6 3v18l14-9Z"/>',pause:'<path d="M8 3v18M16 3v18" stroke-width="3"/>',close:'<path d="M4 4l16 16M4 20 20 4"/>'};function Ql(i){return'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round">'+q5[i]+"</svg>"}document.querySelectorAll("[data-icon]").forEach(i=>{i.innerHTML=Ql(i.dataset.icon),i.title&&i.setAttribute("aria-label",i.title)});var si=ae("audio"),ms=ae("music"),Yl;function jl(){ae("player").replaceChildren(),si.pause(),si.hidden=!0,ms.classList.remove("active")}ae("spotify").onclick=()=>{jl();let i=document.createElement("iframe");i.title="Hedwig\u2019s Theme \xB7 Spotify",i.height=85,i.allow="autoplay; encrypted-media; fullscreen; picture-in-picture",i.src="https://open.spotify.com/embed/track/1n8NKQRg8LVHy7oUhUgbFF?theme=0",ae("player").append(i),ms.classList.add("active")};function Lu(i){jl(),si.hidden=!1,si.src=i,si.volume=.5,si.play().catch(()=>{ae("file").textContent="\u65E0\u6CD5\u64AD\u653E\uFF0C\u8BF7\u9009\u62E9\u5176\u4ED6\u97F3\u4E50"})}si.onplay=()=>ms.classList.add("active");si.onpause=()=>{ae("player").children.length||ms.classList.remove("active")};ae("score").onclick=()=>Lu(window.MUSIC||"assets/night.mp3");ae("quiet").onclick=jl;ae("file").onclick=()=>ae("upload").click();ae("upload").onchange=i=>{let e=i.target.files[0];e&&(Yl&&URL.revokeObjectURL(Yl),Lu(Yl=URL.createObjectURL(e)),i.target.value="")};var Ru,Mr=null;function Fi(i,e=!1){ae("toast").textContent=i,ae("toast").style.opacity=1,clearTimeout(Ru),e||(Ru=setTimeout(()=>ae("toast").style.opacity=0,2200))}function $l(){Mr&&(clearInterval(Mr.timer),Mr=null,ae("toast").style.opacity=0)}var li=ae("world"),fn=Math.PI/180,va=Mn.clamp,hi=O,br=new Set,Ni=new Be,ma=new hi,Zl=new hi,Iu=new hi,Jl=new hi,oi=new Set;try{JSON.parse(localStorage.getItem("night.visit")||"[]").forEach(i=>oi.add(i))}catch{}var ci=!0,ai=0,Ht,$t,wn,rn,At,Hn=-1,_a=!1,Kl=!0,mt=!0,Ui=null,Lt=null,yr=!1,Uu=matchMedia("(pointer: coarse)").matches&&innerWidth<1150;document.body.classList.toggle("tactile",Uu);function gs(){br.clear(),Ni.set(0,0),ma.setScalar(0),Ui=null,ae("pad").firstChild.style.transform=""}function ps(i,e=!0){if(!(i===Hn&&(!e||oi.has(i)))&&(Hn=i,ae("current").textContent=nn[i][0],ae("english").textContent=nn[i][1],e&&!oi.has(i))){oi.add(i);try{localStorage.setItem("night.visit",JSON.stringify([...oi]))}catch{}}}function Y5(i){if(i.x>73&&i.x<108&&i.y<-52&&i.y>-150&&i.z>53&&i.z<90)return 1;if(Math.hypot(i.x-34,i.y+68)<17&&i.z>50&&i.z<110)return Math.hypot(i.x-34,i.y+68)>11.28?18:3;let e=0,t=1/0;return nn.forEach(([,n,r,s,o],a)=>{let l=Math.hypot(i.x-r,i.y-s,(i.z-o)*1.35);l<t&&(t=l,e=a)}),i.x>274&&i.z<130&&t>80||i.z<1.2?0:e}function Ma(){document.querySelectorAll("dialog[open]").forEach(i=>i.close())}function vs(i){if(gs(),ae(i).open){ae(i).close();return}Ma(),i==="gallery"&&(ae("visited").textContent="\u5DF2\u5230\u8BBF "+oi.size+" / "+nn.length,Array.from(ae("tiles").children).forEach((e,t)=>{e.classList.toggle("here",Hn===t),e.querySelector("b").hidden=!oi.has(t)})),ae(i).showModal()}document.querySelectorAll(".close").forEach(i=>i.onclick=Ma);document.querySelectorAll("dialog").forEach(i=>i.onclick=e=>{if(e.target!==i)return;let t=i.getBoundingClientRect();(e.clientX<t.left||e.clientX>t.right||e.clientY<t.top||e.clientY>t.bottom)&&i.close()});ae("guide").onclick=()=>vs("gallery");ae("help").onclick=()=>vs("settings");ms.onclick=()=>vs("sound");ae("hide").onclick=ae("restore").onclick=()=>{document.body.classList.toggle("hidden"),document.body.classList.contains("hidden")&&Fi(Uu?"\u8F7B\u89E6\u53F3\u4E0A\u65B9\u773C\u775B\u56FE\u6807\u6062\u590D\u754C\u9762":"\u6309 H \u6062\u590D\u754C\u9762")};ae("full").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{Fi("\u5F53\u524D\u6D4F\u89C8\u5668\u672A\u5141\u8BB8\u5168\u5C4F")}};ae("ghost").onclick=()=>{ae("ghost").textContent=(_a=!_a)?"\u5F00\u542F":"\u5173\u95ED"};ae("pins").onclick=()=>{ae("pins").textContent=(Kl=!Kl)?"\u5F00\u542F":"\u5173\u95ED",mt=!0};ae("quality").onchange=()=>{rn.resize(+ae("quality").value),mt=!0};ae("brightness").oninput=()=>mt=!0;ae("snow").onchange=()=>mt=!0;function dn(){$l(),Lt&&(Lt=null,ae("tour").hidden=!0,mt=!0)}function Nu(i,e,t){ai=0,dn(),gs(),Ma();let n=rn.prepare?.(e);if(!n){t();return}Mr=n;let r=-1;function s(){let o=n.percent();o!==r&&Fi("\u6B63\u5728\u52A0\u8F7D"+i+" \xB7 "+o+"%",!0),r=o}s(),n.timer=setInterval(s,150),n.done.then(()=>{Mr===n&&($l(),t())},()=>{Mr===n&&($l(),Fi(i+"\u52A0\u8F7D\u5931\u8D25\uFF0C\u8BF7\u91CD\u65B0\u9009\u62E9\u5730\u70B9\u6216\u8DEF\u7EBF"))})}function xa(i){let[e,,t,n,r,s,o,a]=nn[i];Nu(e,[new hi(t,n,r)],()=>{At.position.set(t,n,r),Ht=s,$t=o,wn=a,ps(i),mt=!0,li.animate([{opacity:.23},{opacity:1}],{duration:490,easing:"ease-out"})})}function Z5(i){let e=Cu[i],t=i?"\u897F\u7FFC\u81F3\u56FE\u4E66\u9986":"\u5EAD\u9662\u81F3\u793C\u5802",n=e.filter((r,s)=>s%12===0||s===e.length-1).map(([r,s,o])=>new hi(r,s,o));Nu(t,n,()=>{Lt={k:i,t:0,points:e},yr=!1,ae("route").textContent=t,ae("tour").hidden=!1,ae("pause").innerHTML=Ql("pause"),ae("pause").title="\u6682\u505C",mt=!0})}ae("stop").onclick=dn;ae("pause").onclick=()=>{yr=!yr,ae("pause").innerHTML=Ql(yr?"play":"pause"),ae("pause").title=yr?"\u7EE7\u7EED":"\u6682\u505C"};document.querySelectorAll("[data-tour]").forEach(i=>i.onclick=()=>Z5(+i.dataset.tour));var Fu=i=>Mn.euclideanModulo(i+180,360)-180;function J5(i){yr||(Lt.t=Math.min(Lt.points.length-1,Lt.t+i*24));let e=Math.floor(Lt.t),t=Lt.points[e],n=Lt.points[e+1]||t,r=Lt.t-e,[s,o,a,l,c,u]=t.map((h,d)=>h+(d===3?Fu(n[d]-h):n[d]-h)*r);At.position.set(s,o,a),Ht=l,$t=c,wn=u+5,ae("progress").style.width=100*Lt.t/(Lt.points.length-1)+"%",Lt.k?ps(e<104?7:e<315?9:e<552?8:2):ps(o<-75?1:6),Lt.points[e+1]||dn()}ae("tiles").style.setProperty("--views",'url("'+(window.PICS?.views||"assets/views.jpg")+'")');nn.forEach(([i],e)=>{let t=document.createElement("button");t.innerHTML="<span>"+i+"</span><b>\u2726</b>",t.style.setProperty("--x",e%4*100/3+"%"),t.style.setProperty("--y",Math.floor(e/4)*25+"%"),t.onclick=()=>xa(e),ae("tiles").append(t)});var $5=[[1,90,-106,96],[4,-102,-10,175],[10,19,109,81],[3,34,-68,154],[2,-62,88,114],[5,-266,268,99],[6,90,-10,59],[14,-181,-266,64],[16,222,101,22],[13,-77,-148,117],[15,-242,-146,115]].map(([i,...e])=>{let t=document.createElement("button");return t.title="\u524D\u5F80"+nn[i][0],t.innerHTML="<b>"+nn[i][0]+'</b><svg viewBox="0 0 32 36" fill="none"><path d="M16 1 30 18 16 35 2 18Z" fill="#101b2bd9" stroke="#edcb80"/><path d="M16 6 26 18 16 30 6 18Z" stroke="#ffe2a2" stroke-width=".8"/><path d="M16 8 18 16 24 18 18 20 16 28 14 20 8 18 14 16Z" fill="#ffda7f"/></svg>',t.onclick=()=>xa(i),ae("points").append(t),{button:t,id:i,p:new hi(...e)}}),K5=Array.from({length:72},(i,e)=>{let t=document.createElement("span");return e%9===0&&(t.className="major",t.textContent=["N","NE","E","SE","S","SW","W","NW"][e/9]),ae("scale").append(t),t});function Q5(){ae("needle").style.transform="rotate("+-Ht+"deg)",K5.forEach((e,t)=>{e.style.transform="translateX("+Fu(t*5-Ht)*3.2+"px)"});let i=[];for(let{button:e,id:t,p:n}of $5){let r=At.position.distanceTo(n),s=n.clone().project(At),o=(s.x+1)*innerWidth/2,a=(1-s.y)*innerHeight/2;e.hidden=!0,!(!Kl||Lt||Hn===t||r<70||r>640||i.length===3||s.z>=1||s.z<=0||o<60||a<132||o>innerWidth-60||a>innerHeight*.78)&&(At.position.z<100&&Math.abs(At.position.x)<163&&Math.abs(At.position.y)<162||i.some(([l,c])=>Math.abs(o-l)<134&&Math.abs(a-c)<135)||a<166&&(o<235||o>innerWidth-235||Math.abs(o-innerWidth*.5)<170)||(e.hidden=!1,i.push([o,a]),e.style.left=o+"px",e.style.top=a+"px"))}}function Ou(i,e){ai=0,dn(),Ht+=i,$t=va($t+e,-89,89),mt=!0}li.onpointerdown=i=>{li.setPointerCapture(i.pointerId),Ui=[i.pointerId,i.clientX,i.clientY]};li.onpointermove=i=>{if(Ui?.[0]!==i.pointerId)return;let e=wn/innerHeight*1.5;Ou((Ui[1]-i.clientX)*e,(i.clientY-Ui[2])*e),Ui=[i.pointerId,i.clientX,i.clientY]};li.onlostpointercapture=()=>Ui=null;li.onwheel=i=>{rn&&(ai=0,dn(),wn=va(wn+Math.sign(i.deltaY)*3,21,88),mt=!0)};var Gn=ae("pad");Gn.onpointerdown=i=>{dn(),Gn.setPointerCapture(i.pointerId),Gn.onpointermove(i)};Gn.onpointermove=i=>{if(!Gn.hasPointerCapture(i.pointerId))return;let e=Gn.getBoundingClientRect();Ni.set((i.clientX-e.left-52)/34,(i.clientY-e.top-52)/34).clampLength(0,1),Gn.firstChild.style.transform="translate("+Ni.x*34+"px,"+Ni.y*34+"px)"};Gn.onlostpointercapture=()=>{Ni.set(0,0),Gn.firstChild.style.transform=""};for(let[i,e]of[["up","KeyE"],["down","KeyQ"]])ae(i).onpointerdown=t=>{dn(),ae(i).setPointerCapture(t.pointerId),br.add(e)},ae(i).onlostpointercapture=()=>br.delete(e);var j5=["KeyW","KeyA","KeyS","KeyD","KeyE","KeyQ","Space","KeyC","ShiftLeft","ShiftRight","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"];onkeydown=i=>{if(ci){i.code==="Enter"&&!document.querySelector("dialog[open]")&&document.activeElement!==ae("openingMusic")&&(i.preventDefault(),ae("enter").click());return}if(!rn||i.altKey||i.metaKey||i.ctrlKey)return;let e=i.code;if(e==="KeyM"&&!i.repeat){vs("gallery");return}if(!document.querySelector("dialog[open]")){if(j5.includes(e)){i.preventDefault(),ai=0,dn(),br.add(e);return}if(!i.repeat){if(e==="KeyG"&&(ae("ghost").click(),Fi(_a?"\u5DF2\u5F00\u542F\u7A7F\u5899\u6F2B\u6E38":"\u5DF2\u6062\u590D\u78B0\u649E\u68C0\u6D4B")),e==="KeyX"&&(dn(),$t=0,mt=!0),e==="KeyH"&&ae("hide").click(),e==="KeyN"){let t=ae("snow");t.selectedIndex=(t.selectedIndex+1)%t.options.length,mt=!0,Fi(t.selectedOptions[0].textContent)}e==="KeyF"&&ae("full").click(),e==="KeyR"&&xa(0),e==="Escape"&&(dn(),document.body.classList.remove("hidden")),e==="Slash"&&ae("help").click(),e.startsWith("Digit")&&+e[5]&&xa(+e[5]-1)}}};onkeyup=i=>br.delete(i.code);onblur=gs;onresize=()=>{rn&&(ci&&zu(),rn.resize(+ae("quality").value),mt=!0)};var Vt=i=>+br.has(i);function e2(i){let e=Vt("ArrowRight")-Vt("ArrowLeft"),t=Vt("ArrowUp")-Vt("ArrowDown");(e||t)&&Ou(e*i*92,t*i*79);let n=Vt("KeyW")-Vt("KeyS")-Ni.y,r=Vt("KeyD")-Vt("KeyA")+Ni.x,s=Math.max(Vt("KeyE"),Vt("Space"))-Vt("KeyQ"),o=At.position,a=o.z<120&&o.z>42&&o.x>-162&&o.x<156&&o.y>-184&&o.y<165||Math.hypot(o.x+184,o.y+272,o.z-55)<18||o.x>114&&o.x<165&&Math.abs(o.y+17)<14&&o.z<18||(Hn===4||Hn===15||Hn===17)&&o.distanceTo(new hi(...nn[Hn].slice(2,5)))<16,l=(a?3.9:23)*(Vt("KeyC")?.18:Vt("ShiftLeft")||Vt("ShiftRight")?3.1:1);Iu.set(Math.cos(Ht*fn),-Math.sin(Ht*fn),0);let c=n*Math.cos($t*fn);if(Jl.set(Math.sin(Ht*fn)*c,Math.cos(Ht*fn)*c,s+n*Math.sin($t*fn)).addScaledVector(Iu,r).clampLength(0,1).multiplyScalar(l),ma.lerp(Jl,1-Math.exp(-i*(a?16:10))),ma.lengthSq()>1e-4){if(!rn.move(o,Jl.copy(ma).multiplyScalar(i),_a)){Fi("\u6B63\u5728\u52A0\u8F7D\u524D\u65B9\u533A\u57DF\u2026");return}mt=!0;let u=Y5(o),[,,h,d,p]=nn[u],g=u===0||Math.hypot(h-o.x,d-o.y,p-o.z)<([1,2,3,4,7,8,9,10,11,15].includes(u)?13:45);(u!==Hn||g&&!oi.has(u))&&ps(u,g)}}var Pu=0,Du=0;function Bu(i){if(!rn)return;let e=va((i-Pu)/1e3,0,.07);if(Pu=i,!document.querySelector("dialog[open]")&&!ci)if(ai){let t=va((i-ai)/1240,0,1),n=t*t*(3-2*t);Ht=Mn.lerp(ga[0],240,n),$t=Mn.lerp(ga[1],-1,n),wn=Mn.lerp(ga[2],46,n),mt=!0,t===1&&(ai=0)}else Lt?(J5(e),mt=!0):e2(e);(mt||i-Du>(+ae("snow").value?31:48))&&(Zl.set(Math.sin(Ht*fn)*Math.cos($t*fn),Math.cos(Ht*fn)*Math.cos($t*fn),Math.sin($t*fn)),At.fov=Math.max(wn,Math.min(95,wn/Math.sqrt(At.aspect))),At.updateProjectionMatrix(),At.lookAt(At.position.clone().add(Zl)),At.updateMatrixWorld(),rn.draw(i/1e3,Zl,mt,ae("brightness").value/100,+ae("snow").value),mt&&!ci&&Q5(),mt=!1,Du=i),requestAnimationFrame(Bu)}var ga=[];function zu(){let i=innerWidth/innerHeight,e=i<.94;Ht=e?240:240-Math.min(23,9.3*i),$t=e?7.3:.7,wn=e?58:Math.max(41,Math.min(56,62/i+10)),ga.splice(0,3,Ht,$t,wn),mt=!0}for(let i=0;i<54;i++){let e=document.createElement("i");e.style.cssText="left:"+Math.random()*100+"%;bottom:"+Math.random()*52+"%;animation-delay:-"+Math.random()*15+"s;animation-duration:"+(7+Math.random()*9)+"s",ae("welcome").firstElementChild.append(e)}ae("openingMusic").onclick=()=>vs("sound");var ds=ae("welcome"),wr=ae("enter"),ku=wr.querySelector("span"),ya=ae("status"),Vu=!1,Sr=!1;function Hu(){gs(),ci=!1,ai=performance.now(),ps(0),ds.setAttribute("inert",""),ae("hud").removeAttribute("inert"),document.body.classList.remove("arrival"),mt=!0,setTimeout(()=>{ci||ds.remove()},1100)}wr.disabled=!1;wr.onclick=()=>{if(Sr){location.reload();return}if(ci){if(rn){Hu();return}Vu=!0,ku.textContent="\u52A0\u8F7D\u5B8C\u6210\u540E\u8FDB\u5165",wr.disabled=!0}};function Gu(i){Sr=!0,ci=!0,rn=null,At=null,gs(),dn(),Ma(),ds.isConnected||document.body.append(ds),ds.removeAttribute("inert"),ae("hud").setAttribute("inert",""),document.body.classList.remove("ready","hidden"),document.body.classList.add("arrival"),ya.textContent=i,ku.textContent="\u91CD\u65B0\u52A0\u8F7D",wr.disabled=!1}var t2=/iPad|iPhone|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1;li.addEventListener("webglcontextlost",()=>Gu("\u4E09\u7EF4\u753B\u9762\u5DF2\u4E2D\u65AD\uFF0C\u8BF7\u91CD\u65B0\u52A0\u8F7D\u6E38\u620F\u3002"));var Wu=!window.WORLD,n2=(i,e)=>{if(Sr)return;let t=Wu?"\u6B63\u5728\u4E0B\u8F7D\u57CE\u5821\u5916\u666F ":"\u6B63\u5728\u8BFB\u53D6\u57CE\u5821\u6A21\u578B ";ya.textContent=t+(i/1e6).toFixed(1)+(e>0?" / "+(e/1e6).toFixed(1):"")+" MB"};wu(li,{appleMobile:t2,progressive:Wu,onProgress:n2,onRender:()=>{Sr||(ya.textContent="\u6B63\u5728\u7ED8\u5236\u57CE\u5821\u591C\u666F\u2026")}}).then(i=>{Sr||(rn=i,At=i.camera,At.position.set(...nn[0].slice(2,5)),zu(),Bu(performance.now()),!Sr&&(wr.disabled=!1,ya.textContent="",document.body.classList.add("ready"),Vu&&Hu()))}).catch(i=>{console.error(i),Gu(/WebGL/i.test(i.message)?"\u65E0\u6CD5\u542F\u52A8 WebGL 2\uFF0C\u8BF7\u66F4\u65B0\u7CFB\u7EDF\u6216\u91CD\u65B0\u52A0\u8F7D\u3002":"\u573A\u666F\u52A0\u8F7D\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u7F51\u7EDC\u540E\u91CD\u8BD5\u3002")})});i2();})();
}