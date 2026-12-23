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
(()=>{var bt=(i,e,t)=>()=>{if(t)throw t[0];try{return i&&(e=i(i=0)),e}catch(n){throw t=[n],n}};var ku=(i,e)=>()=>{try{return e||i((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};function cr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ct[i&255]+Ct[i>>8&255]+Ct[i>>16&255]+Ct[i>>24&255]+"-"+Ct[e&255]+Ct[e>>8&255]+"-"+Ct[e>>16&15|64]+Ct[e>>24&255]+"-"+Ct[t&63|128]+Ct[t>>8&255]+"-"+Ct[t>>16&255]+Ct[t>>24&255]+Ct[n&255]+Ct[n>>8&255]+Ct[n>>16&255]+Ct[n>>24&255]).toLowerCase()}function Ve(i,e,t){return Math.max(e,Math.min(t,i))}function ll(i,e){return(i%e+e)%e}function Vu(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function Hu(i,e,t){return i!==e?(t-i)/(e-i):0}function Rr(i,e,t){return(1-t)*i+t*e}function Gu(i,e,t,n){return Rr(i,e,1-Math.exp(-t*n))}function Wu(i,e=1){return e-Math.abs(ll(i,e*2)-e)}function Xu(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function qu(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Yu(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Zu(i,e){return i+Math.random()*(e-i)}function Ju(i){return i*(.5-Math.random())}function $u(i){i!==void 0&&(Jl=i);let e=Jl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Ku(i){return i*Cr}function Qu(i){return i*Ki}function ju(i){return(i&i-1)===0&&i!==0}function ef(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function tf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function nf(i,e,t,n,r){let s=Math.cos,o=Math.sin,a=s(t/2),c=o(t/2),l=s((e+n)/2),u=o((e+n)/2),h=s((e-n)/2),d=o((e-n)/2),p=s((n-e)/2),g=o((n-e)/2);switch(r){case"XYX":i.set(a*u,c*h,c*d,a*l);break;case"YZY":i.set(c*d,a*u,c*h,a*l);break;case"ZXZ":i.set(c*h,c*d,a*u,a*l);break;case"XZX":i.set(a*u,c*g,c*p,a*l);break;case"YXY":i.set(c*p,a*u,c*g,a*l);break;case"ZYZ":i.set(c*g,c*p,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Zi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Nt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}function cl(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Qi(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function sh(){let i=Qi("canvas");return i.style.display="block",i}function ji(i){i in Kl||(Kl[i]=!0,console.warn(i))}function oh(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function rf(){let i={enabled:!0,workingColorSpace:xi,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Ke&&(r.r=In(r.r),r.g=In(r.g),r.b=In(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ke&&(r.r=Ji(r.r),r.g=Ji(r.g),r.b=Ji(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===On?Pr:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return ji("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return ji("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[xi]:{primaries:e,whitePoint:n,transfer:Pr,toXYZ:Ql,fromXYZ:jl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Xt},outputColorSpaceConfig:{drawingBufferColorSpace:Xt}},[Xt]:{primaries:e,whitePoint:n,transfer:Ke,toXYZ:Ql,fromXYZ:jl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Xt}}}),i}function In(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ji(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function Ma(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ws.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function ba(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){ui.fromArray(i,s);let a=r.x*Math.abs(ui.x)+r.y*Math.abs(ui.y)+r.z*Math.abs(ui.z),c=e.dot(ui),l=t.dot(ui),u=n.dot(ui);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}function Fa(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}function vf(i,e,t,n,r,s,o,a){let c;if(e.side===Tt?c=n.intersectTriangle(o,s,r,!0,a):c=n.intersectTriangle(r,s,o,e.side===Pn,a),c===null)return null;Ps.copy(a),Ps.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Ps);return l<t.near||l>t.far?null:{distance:l,point:Ps.clone(),object:i}}function Ds(i,e,t,n,r,s,o,a,c,l){i.getVertexPosition(a,As),i.getVertexPosition(c,Cs),i.getVertexPosition(l,Rs);let u=vf(i,e,t,n,As,Cs,Rs,hc);if(u){let h=new O;gn.getBarycoord(hc,As,Cs,Rs,h),r&&(u.uv=gn.getInterpolatedAttribute(r,a,c,l,h,new Oe)),s&&(u.uv1=gn.getInterpolatedAttribute(s,a,c,l,h,new Oe)),o&&(u.normal=gn.getInterpolatedAttribute(o,a,c,l,h,new O),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new O,materialIndex:0};gn.getNormal(As,Cs,Rs,d.normal),u.face=d,u.barycoord=h}return u}function Ei(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function Dt(i){let e={};for(let t=0;t<i.length;t++){let n=Ei(i[t]);for(let r in n)e[r]=n[r]}return e}function _f(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function hl(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Xe.workingColorSpace}function gc(i,e,t,n,r,s,o){let a=Xa.distanceSqToPoint(i);if(a<t){let c=new O;Xa.closestPointToPoint(i,c),c.applyMatrix4(n);let l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}function Os(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ef(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function dl(i,e,t,n){let r=Nf(n);switch(t){case il:return i*e;case Ti:return i*e/r.components*r.byteLength;case lr:return i*e/r.components*r.byteLength;case sl:return i*e*2/r.components*r.byteLength;case bo:return i*e*2/r.components*r.byteLength;case rl:return i*e*3/r.components*r.byteLength;case jt:return i*e*4/r.components*r.byteLength;case wo:return i*e*4/r.components*r.byteLength;case es:case ts:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ns:case is:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Eo:case Co:return Math.max(i,16)*Math.max(e,8)/4;case To:case Ao:return Math.max(i,8)*Math.max(e,8)/2;case Ro:case Io:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Po:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Do:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Lo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Uo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case No:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Fo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Oo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Bo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case zo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ko:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Vo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ho:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Go:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Wo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Xo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case qo:case Yo:case Zo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Jo:case $o:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ko:case Qo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Nf(i){switch(i){case yn:case ja:return{byteLength:1,components:1};case ti:case el:case sr:return{byteLength:2,components:1};case Mo:case So:return{byteLength:2,components:4};case ni:case yo:case cn:return{byteLength:4,components:1};case tl:case nl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}var vc,Ya,_c,Za,xc,xn,Pn,Tt,_t,Nn,gi,Kr,Ja,$a,yc,$n,Mc,Sc,bc,wc,Tc,Ec,Ac,Cc,ks,Vs,Rc,Ic,Pc,Dc,Lc,Uc,Nc,Fc,Oc,co,ho,uo,vi,fo,po,mo,go,Ka,Bc,zc,Fn,kc,Vc,Hc,Gc,Wc,Xc,qc,Qa,bi,wi,vo,_o,Qr,_i,Jn,Hs,Ot,Yc,jr,qt,xo,ei,yn,ja,el,ti,yo,ni,cn,sr,Mo,So,or,tl,nl,il,rl,jt,$i,ar,Ti,lr,sl,bo,wo,es,ts,ns,is,To,Eo,Ao,Co,Ro,Io,Po,Do,Lo,Uo,No,Fo,Oo,Bo,zo,ko,Vo,Ho,Go,Wo,Xo,qo,Yo,Zo,Jo,$o,Ko,Qo,Ir,Gs,Bs,ka,Va,Ha,Zc,Jc,$c,Kc,On,Xt,xi,Pr,Ke,pi,Ga,Qc,jc,eh,ol,th,nh,ih,rh,Wa,al,on,Dr,Dn,Ct,Jl,Cr,Ki,Mn,Oe,Ln,O,xa,$l,Ue,ya,Kl,Ql,jl,Xe,Ui,Ws,sf,er,of,Sa,Pt,lt,Xs,Bt,Lr,qs,Qt,Tn,nn,vs,Ni,Fi,Oi,Gn,Wn,hi,Sr,_s,xs,ui,af,br,wa,Un,En,Ta,ys,Xn,Ea,Ms,Aa,Ur,Qe,Bi,rn,lf,cf,qn,Ss,Gt,ec,tc,vn,Nr,hf,nc,zi,An,bs,wr,uf,ff,ic,rc,sc,oc,df,ki,Ca,wt,sn,Cn,Ra,Rn,Vi,Hi,ac,Ia,Pa,Da,La,Ua,Na,gn,ah,Yn,ws,We,Rt,pf,Kn,Fr,gt,Ts,mf,Ye,Or,Br,st,gf,Kt,Oa,Gi,Wt,Tr,St,ut,lc,fi,Es,cc,As,Cs,Rs,Ba,Is,hc,Ps,ft,tr,lh,xf,yf,je,zr,Zn,uc,fc,It,Wi,Xi,Ys,kr,Zs,mi,Mf,nr,Vr,an,Hr,qi,dc,Ls,pc,Sf,Er,Ar,_n,za,bf,wf,mn,di,Tf,Us,Gr,Js,mc,Xa,Ns,Fs,yi,Wr,Mi,Xr,$s,qr,Yr,ln,Zr,Ks,Qs,Si,js,eo,to,Yt,Qn,no,io,ro,Jr,jn,so,zs,oo,ch,ir,Yi,ao,$r,rr,lo,ul,Af,fl,Cf,Rf,If,Pf,Df,Lf,Uf,qa,rt,Y5,pl=bt(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */vc=0,Ya=1,_c=2,Za=1,xc=2,xn=3,Pn=0,Tt=1,_t=2,Nn=0,gi=1,Kr=2,Ja=3,$a=4,yc=5,$n=100,Mc=101,Sc=102,bc=103,wc=104,Tc=200,Ec=201,Ac=202,Cc=203,ks=204,Vs=205,Rc=206,Ic=207,Pc=208,Dc=209,Lc=210,Uc=211,Nc=212,Fc=213,Oc=214,co=0,ho=1,uo=2,vi=3,fo=4,po=5,mo=6,go=7,Ka=0,Bc=1,zc=2,Fn=0,kc=1,Vc=2,Hc=3,Gc=4,Wc=5,Xc=6,qc=7,Qa=300,bi=301,wi=302,vo=303,_o=304,Qr=306,_i=1e3,Jn=1001,Hs=1002,Ot=1003,Yc=1004,jr=1005,qt=1006,xo=1007,ei=1008,yn=1009,ja=1010,el=1011,ti=1012,yo=1013,ni=1014,cn=1015,sr=1016,Mo=1017,So=1018,or=1020,tl=35902,nl=35899,il=1021,rl=1022,jt=1023,$i=1026,ar=1027,Ti=1028,lr=1029,sl=1030,bo=1031,wo=1033,es=33776,ts=33777,ns=33778,is=33779,To=35840,Eo=35841,Ao=35842,Co=35843,Ro=36196,Io=37492,Po=37496,Do=37808,Lo=37809,Uo=37810,No=37811,Fo=37812,Oo=37813,Bo=37814,zo=37815,ko=37816,Vo=37817,Ho=37818,Go=37819,Wo=37820,Xo=37821,qo=36492,Yo=36494,Zo=36495,Jo=36283,$o=36284,Ko=36285,Qo=36286,Ir=2300,Gs=2301,Bs=2302,ka=2400,Va=2401,Ha=2402,Zc=3200,Jc=3201,$c=0,Kc=1,On="",Xt="srgb",xi="srgb-linear",Pr="linear",Ke="srgb",pi=7680,Ga=519,Qc=512,jc=513,eh=514,ol=515,th=516,nh=517,ih=518,rh=519,Wa=35044,al="300 es",on=2e3,Dr=2001,Dn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},Ct=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Jl=1234567,Cr=Math.PI/180,Ki=180/Math.PI;Mn={DEG2RAD:Cr,RAD2DEG:Ki,generateUUID:cr,clamp:Ve,euclideanModulo:ll,mapLinear:Vu,inverseLerp:Hu,lerp:Rr,damp:Gu,pingpong:Wu,smoothstep:Xu,smootherstep:qu,randInt:Yu,randFloat:Zu,randFloatSpread:Ju,seededRandom:$u,degToRad:Ku,radToDeg:Qu,isPowerOfTwo:ju,ceilPowerOfTwo:ef,floorPowerOfTwo:tf,setQuaternionFromProperEuler:nf,normalize:Nt,denormalize:Zi},Oe=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ve(this.x,e.x,t.x),this.y=Ve(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ve(this.x,e,t),this.y=Ve(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ve(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ve(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ln=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let c=n[r+0],l=n[r+1],u=n[r+2],h=n[r+3],d=s[o+0],p=s[o+1],g=s[o+2],v=s[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=d,e[t+1]=p,e[t+2]=g,e[t+3]=v;return}if(h!==v||c!==d||l!==p||u!==g){let m=1-a,f=c*d+l*p+u*g+h*v,w=f>=0?1:-1,b=1-f*f;if(b>Number.EPSILON){let E=Math.sqrt(b),T=Math.atan2(E,f*w);m=Math.sin(m*T)/E,a=Math.sin(a*T)/E}let _=a*w;if(c=c*m+d*_,l=l*m+p*_,u=u*m+g*_,h=h*m+v*_,m===1-a){let E=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=E,l*=E,u*=E,h*=E}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,r,s,o){let a=n[r],c=n[r+1],l=n[r+2],u=n[r+3],h=s[o],d=s[o+1],p=s[o+2],g=s[o+3];return e[t]=a*g+u*h+c*p-l*d,e[t+1]=c*g+u*d+l*h-a*p,e[t+2]=l*g+u*p+a*d-c*h,e[t+3]=u*g-a*h-c*d-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(r/2),h=a(s/2),d=c(n/2),p=c(r/2),g=c(s/2);switch(o){case"XYZ":this._x=d*u*h+l*p*g,this._y=l*p*h-d*u*g,this._z=l*u*g+d*p*h,this._w=l*u*h-d*p*g;break;case"YXZ":this._x=d*u*h+l*p*g,this._y=l*p*h-d*u*g,this._z=l*u*g-d*p*h,this._w=l*u*h+d*p*g;break;case"ZXY":this._x=d*u*h-l*p*g,this._y=l*p*h+d*u*g,this._z=l*u*g+d*p*h,this._w=l*u*h-d*p*g;break;case"ZYX":this._x=d*u*h-l*p*g,this._y=l*p*h+d*u*g,this._z=l*u*g-d*p*h,this._w=l*u*h+d*p*g;break;case"YZX":this._x=d*u*h+l*p*g,this._y=l*p*h+d*u*g,this._z=l*u*g-d*p*h,this._w=l*u*h-d*p*g;break;case"XZY":this._x=d*u*h-l*p*g,this._y=l*p*h-d*u*g,this._z=l*u*g+d*p*h,this._w=l*u*h+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],d=n+a+h;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-c)*p,this._y=(s-l)*p,this._z=(o-r)*p}else if(n>a&&n>h){let p=2*Math.sqrt(1+n-a-h);this._w=(u-c)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+l)/p}else if(a>h){let p=2*Math.sqrt(1+a-n-h);this._w=(s-l)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(c+u)/p}else{let p=2*Math.sqrt(1+h-n-a);this._w=(o-r)/p,this._x=(s+l)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ve(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+r*l-s*c,this._y=r*u+o*c+s*a-n*l,this._z=s*u+o*l+n*c-r*a,this._w=o*u-n*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;let c=1-a*a;if(c<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*n+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-t)*u)/l,d=Math.sin(t*u)/l;return this._w=o*h+this._w*d,this._x=n*h+this._x*d,this._y=r*h+this._y*d,this._z=s*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion($l.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion($l.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*n),u=2*(a*t-s*r),h=2*(s*n-o*t);return this.x=t+c*l+o*h-a*u,this.y=n+c*u+a*l-s*h,this.z=r+c*h+s*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ve(this.x,e.x,t.x),this.y=Ve(this.y,e.y,t.y),this.z=Ve(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ve(this.x,e,t),this.y=Ve(this.y,e,t),this.z=Ve(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ve(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-n*c,this.z=n*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return xa.copy(this).projectOnVector(e),this.sub(xa)}reflect(e){return this.sub(xa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ve(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},xa=new O,$l=new Ln,Ue=class i{constructor(e,t,n,r,s,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,c,l)}set(e,t,n,r,s,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],d=n[2],p=n[5],g=n[8],v=r[0],m=r[3],f=r[6],w=r[1],b=r[4],_=r[7],E=r[2],T=r[5],C=r[8];return s[0]=o*v+a*w+c*E,s[3]=o*m+a*b+c*T,s[6]=o*f+a*_+c*C,s[1]=l*v+u*w+h*E,s[4]=l*m+u*b+h*T,s[7]=l*f+u*_+h*C,s[2]=d*v+p*w+g*E,s[5]=d*m+p*b+g*T,s[8]=d*f+p*_+g*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*s*u+n*a*c+r*s*l-r*o*c}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,d=a*c-u*s,p=l*s-o*c,g=t*h+n*d+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=h*v,e[1]=(r*l-u*n)*v,e[2]=(a*n-r*o)*v,e[3]=d*v,e[4]=(u*t-r*c)*v,e[5]=(r*s-a*t)*v,e[6]=p*v,e[7]=(n*c-l*t)*v,e[8]=(o*t-n*s)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(ya.makeScale(e,t)),this}rotate(e){return this.premultiply(ya.makeRotation(-e)),this}translate(e,t){return this.premultiply(ya.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ya=new Ue;Kl={};Ql=new Ue().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),jl=new Ue().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Xe=rf();Ws=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ui===void 0&&(Ui=Qi("canvas")),Ui.width=e.width,Ui.height=e.height;let r=Ui.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=Ui}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Qi("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=In(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(In(t[n]/255)*255):t[n]=In(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},sf=0,er=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:sf++}),this.uuid=cr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Ma(r[o].image)):s.push(Ma(r[o]))}else s=Ma(r);n.url=s}return t||(e.images[this.uuid]=n),n}};of=0,Sa=new O,Pt=class i extends Dn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Jn,r=Jn,s=qt,o=ei,a=jt,c=yn,l=i.DEFAULT_ANISOTROPY,u=On){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:of++}),this.uuid=cr(),this.name="",this.source=new er(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Oe(0,0),this.repeat=new Oe(1,1),this.center=new Oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ue,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Sa).x}get height(){return this.source.getSize(Sa).y}get depth(){return this.source.getSize(Sa).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Qa)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case _i:e.x=e.x-Math.floor(e.x);break;case Jn:e.x=e.x<0?0:1;break;case Hs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case _i:e.y=e.y-Math.floor(e.y);break;case Jn:e.y=e.y<0?0:1;break;case Hs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Pt.DEFAULT_IMAGE=null;Pt.DEFAULT_MAPPING=Qa;Pt.DEFAULT_ANISOTROPY=1;lt=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,c=e.elements,l=c[0],u=c[4],h=c[8],d=c[1],p=c[5],g=c[9],v=c[2],m=c[6],f=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(l+1)/2,_=(p+1)/2,E=(f+1)/2,T=(u+d)/4,C=(h+v)/4,P=(g+m)/4;return b>_&&b>E?b<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(b),r=T/n,s=C/n):_>E?_<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(_),n=T/r,s=P/r):E<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(E),n=C/s,r=P/s),this.set(n,r,s,t),this}let w=Math.sqrt((m-g)*(m-g)+(h-v)*(h-v)+(d-u)*(d-u));return Math.abs(w)<.001&&(w=1),this.x=(m-g)/w,this.y=(h-v)/w,this.z=(d-u)/w,this.w=Math.acos((l+p+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ve(this.x,e.x,t.x),this.y=Ve(this.y,e.y,t.y),this.z=Ve(this.z,e.z,t.z),this.w=Ve(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ve(this.x,e,t),this.y=Ve(this.y,e,t),this.z=Ve(this.z,e,t),this.w=Ve(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ve(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Xs=class extends Dn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new lt(0,0,e,t),this.scissorTest=!1,this.viewport=new lt(0,0,e,t);let r={width:e,height:t,depth:n.depth},s=new Pt(r);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:qt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new er(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bt=class extends Xs{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Lr=class extends Pt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Ot,this.minFilter=Ot,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},qs=class extends Pt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Ot,this.minFilter=Ot,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Qt=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(nn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(nn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=nn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,nn):nn.fromBufferAttribute(s,o),nn.applyMatrix4(e.matrixWorld),this.expandByPoint(nn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),vs.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),vs.copy(n.boundingBox)),vs.applyMatrix4(e.matrixWorld),this.union(vs)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,nn),nn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Sr),_s.subVectors(this.max,Sr),Ni.subVectors(e.a,Sr),Fi.subVectors(e.b,Sr),Oi.subVectors(e.c,Sr),Gn.subVectors(Fi,Ni),Wn.subVectors(Oi,Fi),hi.subVectors(Ni,Oi);let t=[0,-Gn.z,Gn.y,0,-Wn.z,Wn.y,0,-hi.z,hi.y,Gn.z,0,-Gn.x,Wn.z,0,-Wn.x,hi.z,0,-hi.x,-Gn.y,Gn.x,0,-Wn.y,Wn.x,0,-hi.y,hi.x,0];return!ba(t,Ni,Fi,Oi,_s)||(t=[1,0,0,0,1,0,0,0,1],!ba(t,Ni,Fi,Oi,_s))?!1:(xs.crossVectors(Gn,Wn),t=[xs.x,xs.y,xs.z],ba(t,Ni,Fi,Oi,_s))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,nn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(nn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Tn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Tn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Tn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Tn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Tn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Tn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Tn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Tn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Tn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Tn=[new O,new O,new O,new O,new O,new O,new O,new O],nn=new O,vs=new Qt,Ni=new O,Fi=new O,Oi=new O,Gn=new O,Wn=new O,hi=new O,Sr=new O,_s=new O,xs=new O,ui=new O;af=new Qt,br=new O,wa=new O,Un=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):af.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;br.subVectors(e,this.center);let t=br.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(br,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(wa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(br.copy(e.center).add(wa)),this.expandByPoint(br.copy(e.center).sub(wa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},En=new O,Ta=new O,ys=new O,Xn=new O,Ea=new O,Ms=new O,Aa=new O,Ur=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,En)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=En.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(En.copy(this.origin).addScaledVector(this.direction,t),En.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Ta.copy(e).add(t).multiplyScalar(.5),ys.copy(t).sub(e).normalize(),Xn.copy(this.origin).sub(Ta);let s=e.distanceTo(t)*.5,o=-this.direction.dot(ys),a=Xn.dot(this.direction),c=-Xn.dot(ys),l=Xn.lengthSq(),u=Math.abs(1-o*o),h,d,p,g;if(u>0)if(h=o*c-a,d=o*a-c,g=s*u,h>=0)if(d>=-g)if(d<=g){let v=1/u;h*=v,d*=v,p=h*(h+o*d+2*a)+d*(o*h+d+2*c)+l}else d=s,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*c)+l;else d=-s,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*c)+l;else d<=-g?(h=Math.max(0,-(-o*s+a)),d=h>0?-s:Math.min(Math.max(-s,-c),s),p=-h*h+d*(d+2*c)+l):d<=g?(h=0,d=Math.min(Math.max(-s,-c),s),p=d*(d+2*c)+l):(h=Math.max(0,-(o*s+a)),d=h>0?s:Math.min(Math.max(-s,-c),s),p=-h*h+d*(d+2*c)+l);else d=o>0?-s:s,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Ta).addScaledVector(ys,d),p}intersectSphere(e,t){En.subVectors(e.center,this.origin);let n=En.dot(this.direction),r=En.dot(En)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,r=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,r=(e.min.x-d.x)*l),u>=0?(s=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(s=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-d.z)*h,c=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,c=(e.min.z-d.z)*h),n>c||a>r)||((a>n||n!==n)&&(n=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,En)!==null}intersectTriangle(e,t,n,r,s){Ea.subVectors(t,e),Ms.subVectors(n,e),Aa.crossVectors(Ea,Ms);let o=this.direction.dot(Aa),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Xn.subVectors(this.origin,e);let c=a*this.direction.dot(Ms.crossVectors(Xn,Ms));if(c<0)return null;let l=a*this.direction.dot(Ea.cross(Xn));if(l<0||c+l>o)return null;let u=-a*Xn.dot(Aa);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Qe=class i{constructor(e,t,n,r,s,o,a,c,l,u,h,d,p,g,v,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,c,l,u,h,d,p,g,v,m)}set(e,t,n,r,s,o,a,c,l,u,h,d,p,g,v,m){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=r,f[1]=s,f[5]=o,f[9]=a,f[13]=c,f[2]=l,f[6]=u,f[10]=h,f[14]=d,f[3]=p,f[7]=g,f[11]=v,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/Bi.setFromMatrixColumn(e,0).length(),s=1/Bi.setFromMatrixColumn(e,1).length(),o=1/Bi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let d=o*u,p=o*h,g=a*u,v=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=p+g*l,t[5]=d-v*l,t[9]=-a*c,t[2]=v-d*l,t[6]=g+p*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*u,p=c*h,g=l*u,v=l*h;t[0]=d+v*a,t[4]=g*a-p,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=p*a-g,t[6]=v+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*u,p=c*h,g=l*u,v=l*h;t[0]=d-v*a,t[4]=-o*h,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*u,t[9]=v-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*u,p=o*h,g=a*u,v=a*h;t[0]=c*u,t[4]=g*l-p,t[8]=d*l+v,t[1]=c*h,t[5]=v*l+d,t[9]=p*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,p=o*l,g=a*c,v=a*l;t[0]=c*u,t[4]=v-d*h,t[8]=g*h+p,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=p*h+g,t[10]=d-v*h}else if(e.order==="XZY"){let d=o*c,p=o*l,g=a*c,v=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=d*h+v,t[5]=o*u,t[9]=p*h-g,t[2]=g*h-p,t[6]=a*u,t[10]=v*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(lf,e,cf)}lookAt(e,t,n){let r=this.elements;return Gt.subVectors(e,t),Gt.lengthSq()===0&&(Gt.z=1),Gt.normalize(),qn.crossVectors(n,Gt),qn.lengthSq()===0&&(Math.abs(n.z)===1?Gt.x+=1e-4:Gt.z+=1e-4,Gt.normalize(),qn.crossVectors(n,Gt)),qn.normalize(),Ss.crossVectors(Gt,qn),r[0]=qn.x,r[4]=Ss.x,r[8]=Gt.x,r[1]=qn.y,r[5]=Ss.y,r[9]=Gt.y,r[2]=qn.z,r[6]=Ss.z,r[10]=Gt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],d=n[9],p=n[13],g=n[2],v=n[6],m=n[10],f=n[14],w=n[3],b=n[7],_=n[11],E=n[15],T=r[0],C=r[4],P=r[8],S=r[12],y=r[1],R=r[5],L=r[9],F=r[13],W=r[2],G=r[6],z=r[10],X=r[14],k=r[3],Q=r[7],le=r[11],de=r[15];return s[0]=o*T+a*y+c*W+l*k,s[4]=o*C+a*R+c*G+l*Q,s[8]=o*P+a*L+c*z+l*le,s[12]=o*S+a*F+c*X+l*de,s[1]=u*T+h*y+d*W+p*k,s[5]=u*C+h*R+d*G+p*Q,s[9]=u*P+h*L+d*z+p*le,s[13]=u*S+h*F+d*X+p*de,s[2]=g*T+v*y+m*W+f*k,s[6]=g*C+v*R+m*G+f*Q,s[10]=g*P+v*L+m*z+f*le,s[14]=g*S+v*F+m*X+f*de,s[3]=w*T+b*y+_*W+E*k,s[7]=w*C+b*R+_*G+E*Q,s[11]=w*P+b*L+_*z+E*le,s[15]=w*S+b*F+_*X+E*de,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],d=e[10],p=e[14],g=e[3],v=e[7],m=e[11],f=e[15];return g*(+s*c*h-r*l*h-s*a*d+n*l*d+r*a*p-n*c*p)+v*(+t*c*p-t*l*d+s*o*d-r*o*p+r*l*u-s*c*u)+m*(+t*l*h-t*a*p-s*o*h+n*o*p+s*a*u-n*l*u)+f*(-r*a*u-t*c*h+t*a*d+r*o*h-n*o*d+n*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],d=e[10],p=e[11],g=e[12],v=e[13],m=e[14],f=e[15],w=h*m*l-v*d*l+v*c*p-a*m*p-h*c*f+a*d*f,b=g*d*l-u*m*l-g*c*p+o*m*p+u*c*f-o*d*f,_=u*v*l-g*h*l+g*a*p-o*v*p-u*a*f+o*h*f,E=g*h*c-u*v*c-g*a*d+o*v*d+u*a*m-o*h*m,T=t*w+n*b+r*_+s*E;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/T;return e[0]=w*C,e[1]=(v*d*s-h*m*s-v*r*p+n*m*p+h*r*f-n*d*f)*C,e[2]=(a*m*s-v*c*s+v*r*l-n*m*l-a*r*f+n*c*f)*C,e[3]=(h*c*s-a*d*s-h*r*l+n*d*l+a*r*p-n*c*p)*C,e[4]=b*C,e[5]=(u*m*s-g*d*s+g*r*p-t*m*p-u*r*f+t*d*f)*C,e[6]=(g*c*s-o*m*s-g*r*l+t*m*l+o*r*f-t*c*f)*C,e[7]=(o*d*s-u*c*s+u*r*l-t*d*l-o*r*p+t*c*p)*C,e[8]=_*C,e[9]=(g*h*s-u*v*s-g*n*p+t*v*p+u*n*f-t*h*f)*C,e[10]=(o*v*s-g*a*s+g*n*l-t*v*l-o*n*f+t*a*f)*C,e[11]=(u*a*s-o*h*s-u*n*l+t*h*l+o*n*p-t*a*p)*C,e[12]=E*C,e[13]=(u*v*r-g*h*r+g*n*d-t*v*d-u*n*m+t*h*m)*C,e[14]=(g*a*r-o*v*r-g*n*c+t*v*c+o*n*m-t*a*m)*C,e[15]=(o*h*r-u*a*r+u*n*c-t*h*c-o*n*d+t*a*d)*C,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,c=e.z,l=s*o,u=s*a;return this.set(l*o+n,l*a-r*c,l*c+r*a,0,l*a+r*c,u*a+n,u*c-r*o,0,l*c-r*a,u*c+r*o,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,u=o+o,h=a+a,d=s*l,p=s*u,g=s*h,v=o*u,m=o*h,f=a*h,w=c*l,b=c*u,_=c*h,E=n.x,T=n.y,C=n.z;return r[0]=(1-(v+f))*E,r[1]=(p+_)*E,r[2]=(g-b)*E,r[3]=0,r[4]=(p-_)*T,r[5]=(1-(d+f))*T,r[6]=(m+w)*T,r[7]=0,r[8]=(g+b)*C,r[9]=(m-w)*C,r[10]=(1-(d+v))*C,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=Bi.set(r[0],r[1],r[2]).length(),o=Bi.set(r[4],r[5],r[6]).length(),a=Bi.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],rn.copy(this);let l=1/s,u=1/o,h=1/a;return rn.elements[0]*=l,rn.elements[1]*=l,rn.elements[2]*=l,rn.elements[4]*=u,rn.elements[5]*=u,rn.elements[6]*=u,rn.elements[8]*=h,rn.elements[9]*=h,rn.elements[10]*=h,t.setFromRotationMatrix(rn),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o,a=on,c=!1){let l=this.elements,u=2*s/(t-e),h=2*s/(n-r),d=(t+e)/(t-e),p=(n+r)/(n-r),g,v;if(c)g=s/(o-s),v=o*s/(o-s);else if(a===on)g=-(o+s)/(o-s),v=-2*o*s/(o-s);else if(a===Dr)g=-o/(o-s),v=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=on,c=!1){let l=this.elements,u=2/(t-e),h=2/(n-r),d=-(t+e)/(t-e),p=-(n+r)/(n-r),g,v;if(c)g=1/(o-s),v=o/(o-s);else if(a===on)g=-2/(o-s),v=-(o+s)/(o-s);else if(a===Dr)g=-1/(o-s),v=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Bi=new O,rn=new Qe,lf=new O(0,0,0),cf=new O(1,1,1),qn=new O,Ss=new O,Gt=new O,ec=new Qe,tc=new Ln,vn=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],u=r[9],h=r[2],d=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(Ve(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ve(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ve(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Ve(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ve(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Ve(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ec.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ec,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return tc.setFromEuler(this),this.setFromQuaternion(tc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vn.DEFAULT_ORDER="XYZ";Nr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},hf=0,nc=new O,zi=new Ln,An=new Qe,bs=new O,wr=new O,uf=new O,ff=new Ln,ic=new O(1,0,0),rc=new O(0,1,0),sc=new O(0,0,1),oc={type:"added"},df={type:"removed"},ki={type:"childadded",child:null},Ca={type:"childremoved",child:null},wt=class i extends Dn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hf++}),this.uuid=cr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new O,t=new vn,n=new Ln,r=new O(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Qe},normalMatrix:{value:new Ue}}),this.matrix=new Qe,this.matrixWorld=new Qe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Nr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return zi.setFromAxisAngle(e,t),this.quaternion.multiply(zi),this}rotateOnWorldAxis(e,t){return zi.setFromAxisAngle(e,t),this.quaternion.premultiply(zi),this}rotateX(e){return this.rotateOnAxis(ic,e)}rotateY(e){return this.rotateOnAxis(rc,e)}rotateZ(e){return this.rotateOnAxis(sc,e)}translateOnAxis(e,t){return nc.copy(e).applyQuaternion(this.quaternion),this.position.add(nc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ic,e)}translateY(e){return this.translateOnAxis(rc,e)}translateZ(e){return this.translateOnAxis(sc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(An.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?bs.copy(e):bs.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),wr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?An.lookAt(wr,bs,this.up):An.lookAt(bs,wr,this.up),this.quaternion.setFromRotationMatrix(An),r&&(An.extractRotation(r.matrixWorld),zi.setFromRotationMatrix(An),this.quaternion.premultiply(zi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(oc),ki.child=e,this.dispatchEvent(ki),ki.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(df),Ca.child=e,this.dispatchEvent(Ca),Ca.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),An.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),An.multiply(e.parent.matrixWorld)),e.applyMatrix4(An),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(oc),ki.child=e,this.dispatchEvent(ki),ki.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wr,e,uf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wr,ff,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];s(e.shapes,h)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=r,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};wt.DEFAULT_UP=new O(0,1,0);wt.DEFAULT_MATRIX_AUTO_UPDATE=!0;wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;sn=new O,Cn=new O,Ra=new O,Rn=new O,Vi=new O,Hi=new O,ac=new O,Ia=new O,Pa=new O,Da=new O,La=new lt,Ua=new lt,Na=new lt,gn=class i{constructor(e=new O,t=new O,n=new O){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),sn.subVectors(e,t),r.cross(sn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){sn.subVectors(r,t),Cn.subVectors(n,t),Ra.subVectors(e,t);let o=sn.dot(sn),a=sn.dot(Cn),c=sn.dot(Ra),l=Cn.dot(Cn),u=Cn.dot(Ra),h=o*l-a*a;if(h===0)return s.set(0,0,0),null;let d=1/h,p=(l*c-a*u)*d,g=(o*u-a*c)*d;return s.set(1-p-g,g,p)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Rn)===null?!1:Rn.x>=0&&Rn.y>=0&&Rn.x+Rn.y<=1}static getInterpolation(e,t,n,r,s,o,a,c){return this.getBarycoord(e,t,n,r,Rn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Rn.x),c.addScaledVector(o,Rn.y),c.addScaledVector(a,Rn.z),c)}static getInterpolatedAttribute(e,t,n,r,s,o){return La.setScalar(0),Ua.setScalar(0),Na.setScalar(0),La.fromBufferAttribute(e,t),Ua.fromBufferAttribute(e,n),Na.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(La,s.x),o.addScaledVector(Ua,s.y),o.addScaledVector(Na,s.z),o}static isFrontFacing(e,t,n,r){return sn.subVectors(n,t),Cn.subVectors(e,t),sn.cross(Cn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return sn.subVectors(this.c,this.b),Cn.subVectors(this.a,this.b),sn.cross(Cn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,a;Vi.subVectors(r,n),Hi.subVectors(s,n),Ia.subVectors(e,n);let c=Vi.dot(Ia),l=Hi.dot(Ia);if(c<=0&&l<=0)return t.copy(n);Pa.subVectors(e,r);let u=Vi.dot(Pa),h=Hi.dot(Pa);if(u>=0&&h<=u)return t.copy(r);let d=c*h-u*l;if(d<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(Vi,o);Da.subVectors(e,s);let p=Vi.dot(Da),g=Hi.dot(Da);if(g>=0&&p<=g)return t.copy(s);let v=p*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(Hi,a);let m=u*g-p*h;if(m<=0&&h-u>=0&&p-g>=0)return ac.subVectors(s,r),a=(h-u)/(h-u+(p-g)),t.copy(r).addScaledVector(ac,a);let f=1/(m+v+d);return o=v*f,a=d*f,t.copy(n).addScaledVector(Vi,o).addScaledVector(Hi,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ah={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yn={h:0,s:0,l:0},ws={h:0,s:0,l:0};We=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Xt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Xe.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Xe.workingColorSpace){return this.r=e,this.g=t,this.b=n,Xe.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Xe.workingColorSpace){if(e=ll(e,1),t=Ve(t,0,1),n=Ve(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=Fa(o,s,e+1/3),this.g=Fa(o,s,e),this.b=Fa(o,s,e-1/3)}return Xe.colorSpaceToWorking(this,r),this}setStyle(e,t=Xt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Xt){let n=ah[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=In(e.r),this.g=In(e.g),this.b=In(e.b),this}copyLinearToSRGB(e){return this.r=Ji(e.r),this.g=Ji(e.g),this.b=Ji(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Xt){return Xe.workingToColorSpace(Rt.copy(this),e),Math.round(Ve(Rt.r*255,0,255))*65536+Math.round(Ve(Rt.g*255,0,255))*256+Math.round(Ve(Rt.b*255,0,255))}getHexString(e=Xt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Xe.workingColorSpace){Xe.workingToColorSpace(Rt.copy(this),t);let n=Rt.r,r=Rt.g,s=Rt.b,o=Math.max(n,r,s),a=Math.min(n,r,s),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(r-s)/h+(r<s?6:0);break;case r:c=(s-n)/h+2;break;case s:c=(n-r)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=Xe.workingColorSpace){return Xe.workingToColorSpace(Rt.copy(this),t),e.r=Rt.r,e.g=Rt.g,e.b=Rt.b,e}getStyle(e=Xt){Xe.workingToColorSpace(Rt.copy(this),e);let t=Rt.r,n=Rt.g,r=Rt.b;return e!==Xt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Yn),this.setHSL(Yn.h+e,Yn.s+t,Yn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Yn),e.getHSL(ws);let n=Rr(Yn.h,ws.h,t),r=Rr(Yn.s,ws.s,t),s=Rr(Yn.l,ws.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Rt=new We;We.NAMES=ah;pf=0,Kn=class extends Dn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:pf++}),this.uuid=cr(),this.name="",this.type="Material",this.blending=gi,this.side=Pn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ks,this.blendDst=Vs,this.blendEquation=$n,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new We(0,0,0),this.blendAlpha=0,this.depthFunc=vi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ga,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=pi,this.stencilZFail=pi,this.stencilZPass=pi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==gi&&(n.blending=this.blending),this.side!==Pn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ks&&(n.blendSrc=this.blendSrc),this.blendDst!==Vs&&(n.blendDst=this.blendDst),this.blendEquation!==$n&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==vi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ga&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==pi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==pi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==pi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Fr=class extends Kn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=Ka,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},gt=new O,Ts=new Oe,mf=0,Ye=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:mf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Wa,this.updateRanges=[],this.gpuType=cn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ts.fromBufferAttribute(this,t),Ts.applyMatrix3(e),this.setXY(t,Ts.x,Ts.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)gt.fromBufferAttribute(this,t),gt.applyMatrix3(e),this.setXYZ(t,gt.x,gt.y,gt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)gt.fromBufferAttribute(this,t),gt.applyMatrix4(e),this.setXYZ(t,gt.x,gt.y,gt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)gt.fromBufferAttribute(this,t),gt.applyNormalMatrix(e),this.setXYZ(t,gt.x,gt.y,gt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)gt.fromBufferAttribute(this,t),gt.transformDirection(e),this.setXYZ(t,gt.x,gt.y,gt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Zi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Nt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Zi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Nt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Zi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Nt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Zi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Nt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Zi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Nt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Nt(t,this.array),n=Nt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Nt(t,this.array),n=Nt(n,this.array),r=Nt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=Nt(t,this.array),n=Nt(n,this.array),r=Nt(r,this.array),s=Nt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Wa&&(e.usage=this.usage),e}},Or=class extends Ye{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Br=class extends Ye{constructor(e,t,n){super(new Uint32Array(e),t,n)}},st=class extends Ye{constructor(e,t,n){super(new Float32Array(e),t,n)}},gf=0,Kt=new Qe,Oa=new wt,Gi=new O,Wt=new Qt,Tr=new Qt,St=new O,ut=class i extends Dn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gf++}),this.uuid=cr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(cl(e)?Br:Or)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Ue().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Kt.makeRotationFromQuaternion(e),this.applyMatrix4(Kt),this}rotateX(e){return Kt.makeRotationX(e),this.applyMatrix4(Kt),this}rotateY(e){return Kt.makeRotationY(e),this.applyMatrix4(Kt),this}rotateZ(e){return Kt.makeRotationZ(e),this.applyMatrix4(Kt),this}translate(e,t,n){return Kt.makeTranslation(e,t,n),this.applyMatrix4(Kt),this}scale(e,t,n){return Kt.makeScale(e,t,n),this.applyMatrix4(Kt),this}lookAt(e){return Oa.lookAt(e),Oa.updateMatrix(),this.applyMatrix4(Oa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gi).negate(),this.translate(Gi.x,Gi.y,Gi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new st(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];Wt.setFromBufferAttribute(s),this.morphTargetsRelative?(St.addVectors(this.boundingBox.min,Wt.min),this.boundingBox.expandByPoint(St),St.addVectors(this.boundingBox.max,Wt.max),this.boundingBox.expandByPoint(St)):(this.boundingBox.expandByPoint(Wt.min),this.boundingBox.expandByPoint(Wt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Un);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let n=this.boundingSphere.center;if(Wt.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];Tr.setFromBufferAttribute(a),this.morphTargetsRelative?(St.addVectors(Wt.min,Tr.min),Wt.expandByPoint(St),St.addVectors(Wt.max,Tr.max),Wt.expandByPoint(St)):(Wt.expandByPoint(Tr.min),Wt.expandByPoint(Tr.max))}Wt.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)St.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(St));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)St.fromBufferAttribute(a,l),c&&(Gi.fromBufferAttribute(e,l),St.add(Gi)),r=Math.max(r,n.distanceToSquared(St))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ye(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let P=0;P<n.count;P++)a[P]=new O,c[P]=new O;let l=new O,u=new O,h=new O,d=new Oe,p=new Oe,g=new Oe,v=new O,m=new O;function f(P,S,y){l.fromBufferAttribute(n,P),u.fromBufferAttribute(n,S),h.fromBufferAttribute(n,y),d.fromBufferAttribute(s,P),p.fromBufferAttribute(s,S),g.fromBufferAttribute(s,y),u.sub(l),h.sub(l),p.sub(d),g.sub(d);let R=1/(p.x*g.y-g.x*p.y);isFinite(R)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(h,-p.y).multiplyScalar(R),m.copy(h).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(R),a[P].add(v),a[S].add(v),a[y].add(v),c[P].add(m),c[S].add(m),c[y].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let P=0,S=w.length;P<S;++P){let y=w[P],R=y.start,L=y.count;for(let F=R,W=R+L;F<W;F+=3)f(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let b=new O,_=new O,E=new O,T=new O;function C(P){E.fromBufferAttribute(r,P),T.copy(E);let S=a[P];b.copy(S),b.sub(E.multiplyScalar(E.dot(S))).normalize(),_.crossVectors(T,S);let R=_.dot(c[P])<0?-1:1;o.setXYZW(P,b.x,b.y,b.z,R)}for(let P=0,S=w.length;P<S;++P){let y=w[P],R=y.start,L=y.count;for(let F=R,W=R+L;F<W;F+=3)C(e.getX(F+0)),C(e.getX(F+1)),C(e.getX(F+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ye(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let r=new O,s=new O,o=new O,a=new O,c=new O,l=new O,u=new O,h=new O;if(e)for(let d=0,p=e.count;d<p;d+=3){let g=e.getX(d+0),v=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,p=t.count;d<p;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)St.fromBufferAttribute(e,t),St.normalize(),e.setXYZ(t,St.x,St.y,St.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,h=a.normalized,d=new l.constructor(c.length*u),p=0,g=0;for(let v=0,m=c.length;v<m;v++){a.isInterleavedBufferAttribute?p=c[v]*a.data.stride+a.offset:p=c[v]*u;for(let f=0;f<u;f++)d[g++]=l[p++]}return new Ye(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let a in r){let c=r[a],l=e(c,n);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let u=0,h=l.length;u<h;u++){let d=l[u],p=e(d,n);c.push(p)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,d=l.length;h<d;h++){let p=l[h];u.push(p.toJSON(e.data))}u.length>0&&(r[c]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let l in r){let u=r[l];this.setAttribute(l,u.clone(t))}let s=e.morphAttributes;for(let l in s){let u=[],h=s[l];for(let d=0,p=h.length;d<p;d++)u.push(h[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},lc=new Qe,fi=new Ur,Es=new Un,cc=new O,As=new O,Cs=new O,Rs=new O,Ba=new O,Is=new O,hc=new O,Ps=new O,ft=class extends wt{constructor(e=new ut,t=new Fr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){Is.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let u=a[c],h=s[c];u!==0&&(Ba.fromBufferAttribute(h,e),o?Is.addScaledVector(Ba,u):Is.addScaledVector(Ba.sub(t),u))}t.add(Is)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Es.copy(n.boundingSphere),Es.applyMatrix4(s),fi.copy(e.ray).recast(e.near),!(Es.containsPoint(fi.origin)===!1&&(fi.intersectSphere(Es,cc)===null||fi.origin.distanceToSquared(cc)>(e.far-e.near)**2))&&(lc.copy(s).invert(),fi.copy(e.ray).applyMatrix4(lc),!(n.boundingBox!==null&&fi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,fi)))}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,d=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){let m=d[g],f=o[m.materialIndex],w=Math.max(m.start,p.start),b=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let _=w,E=b;_<E;_+=3){let T=a.getX(_),C=a.getX(_+1),P=a.getX(_+2);r=Ds(this,f,e,n,l,u,h,T,C,P),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,p.start),v=Math.min(a.count,p.start+p.count);for(let m=g,f=v;m<f;m+=3){let w=a.getX(m),b=a.getX(m+1),_=a.getX(m+2);r=Ds(this,o,e,n,l,u,h,w,b,_),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){let m=d[g],f=o[m.materialIndex],w=Math.max(m.start,p.start),b=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let _=w,E=b;_<E;_+=3){let T=_,C=_+1,P=_+2;r=Ds(this,f,e,n,l,u,h,T,C,P),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,p.start),v=Math.min(c.count,p.start+p.count);for(let m=g,f=v;m<f;m+=3){let w=m,b=m+1,_=m+2;r=Ds(this,o,e,n,l,u,h,w,b,_),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};tr=class i extends ut{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],u=[],h=[],d=0,p=0;g("z","y","x",-1,-1,n,t,e,o,s,0),g("z","y","x",1,-1,n,t,-e,o,s,1),g("x","z","y",1,1,e,n,t,r,o,2),g("x","z","y",1,-1,e,n,-t,r,o,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new st(l,3)),this.setAttribute("normal",new st(u,3)),this.setAttribute("uv",new st(h,2));function g(v,m,f,w,b,_,E,T,C,P,S){let y=_/C,R=E/P,L=_/2,F=E/2,W=T/2,G=C+1,z=P+1,X=0,k=0,Q=new O;for(let le=0;le<z;le++){let de=le*R-F;for(let Ee=0;Ee<G;Ee++){let He=Ee*y-L;Q[v]=He*w,Q[m]=de*b,Q[f]=W,l.push(Q.x,Q.y,Q.z),Q[v]=0,Q[m]=0,Q[f]=T>0?1:-1,u.push(Q.x,Q.y,Q.z),h.push(Ee/C),h.push(1-le/P),X+=1}}for(let le=0;le<P;le++)for(let de=0;de<C;de++){let Ee=d+de+G*le,He=d+de+G*(le+1),Ze=d+(de+1)+G*(le+1),Ne=d+(de+1)+G*le;c.push(Ee,He,Ne),c.push(He,Ze,Ne),k+=6}a.addGroup(p,k,S),p+=k,d+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};lh={clone:Ei,merge:Dt},xf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,yf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,je=class extends Kn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xf,this.fragmentShader=yf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ei(e.uniforms),this.uniformsGroups=_f(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},zr=class extends wt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qe,this.projectionMatrix=new Qe,this.projectionMatrixInverse=new Qe,this.coordinateSystem=on,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Zn=new O,uc=new Oe,fc=new Oe,It=class extends zr{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ki*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Cr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ki*2*Math.atan(Math.tan(Cr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Zn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Zn.x,Zn.y).multiplyScalar(-e/Zn.z),Zn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Zn.x,Zn.y).multiplyScalar(-e/Zn.z)}getViewSize(e,t){return this.getViewBounds(e,uc,fc),t.subVectors(fc,uc)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Cr*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*n/l,r*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Wi=-90,Xi=1,Ys=class extends wt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new It(Wi,Xi,e,t);r.layers=this.layers,this.add(r);let s=new It(Wi,Xi,e,t);s.layers=this.layers,this.add(s);let o=new It(Wi,Xi,e,t);o.layers=this.layers,this.add(o);let a=new It(Wi,Xi,e,t);a.layers=this.layers,this.add(a);let c=new It(Wi,Xi,e,t);c.layers=this.layers,this.add(c);let l=new It(Wi,Xi,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,c]=t;for(let l of t)this.remove(l);if(e===on)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Dr)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,o),e.setRenderTarget(n,2,r),e.render(t,a),e.setRenderTarget(n,3,r),e.render(t,c),e.setRenderTarget(n,4,r),e.render(t,l),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,r),e.render(t,u),e.setRenderTarget(h,d,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},kr=class extends Pt{constructor(e=[],t=bi,n,r,s,o,a,c,l,u){super(e,t,n,r,s,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Zs=class extends Bt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new kr(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new tr(5,5,5),s=new je({name:"CubemapFromEquirect",uniforms:Ei(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Tt,blending:Nn});s.uniforms.tEquirect.value=t;let o=new ft(r,s),a=t.minFilter;return t.minFilter===ei&&(t.minFilter=qt),new Ys(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}},mi=class extends wt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Mf={type:"move"},nr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new mi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new mi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new mi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,n),f=this._getHandJoint(l,v);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),p=.02,g=.005;l.inputState.pinching&&d>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Mf)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new mi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Vr=class extends wt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vn,this.environmentIntensity=1,this.environmentRotation=new vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},an=class extends Pt{constructor(e=null,t=1,n=1,r,s,o,a,c,l=Ot,u=Ot,h,d){super(null,o,a,c,l,u,r,s,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Hr=class extends Ye{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},qi=new Qe,dc=new Qe,Ls=[],pc=new Qt,Sf=new Qe,Er=new ft,Ar=new Un,_n=class extends ft{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Hr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Sf)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Qt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,qi),pc.copy(e.boundingBox).applyMatrix4(qi),this.boundingBox.union(pc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Un),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,qi),Ar.copy(e.boundingSphere).applyMatrix4(qi),this.boundingSphere.union(Ar)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Er.geometry=this.geometry,Er.material=this.material,Er.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ar.copy(this.boundingSphere),Ar.applyMatrix4(n),e.ray.intersectsSphere(Ar)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,qi),dc.multiplyMatrices(n,qi),Er.matrixWorld=dc,Er.raycast(e,Ls);for(let o=0,a=Ls.length;o<a;o++){let c=Ls[o];c.instanceId=s,c.object=this,t.push(c)}Ls.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Hr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new an(new Float32Array(r*this.count),r,this.count,Ti,cn));let s=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=r*e;s[c]=a,s.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},za=new O,bf=new O,wf=new Ue,mn=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=za.subVectors(n,t).cross(bf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(za),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||wf.getNormalMatrix(e),r=this.coplanarPoint(za).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},di=new Un,Tf=new Oe(.5,.5),Us=new O,Gr=class{constructor(e=new mn,t=new mn,n=new mn,r=new mn,s=new mn,o=new mn){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=on,n=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],c=s[2],l=s[3],u=s[4],h=s[5],d=s[6],p=s[7],g=s[8],v=s[9],m=s[10],f=s[11],w=s[12],b=s[13],_=s[14],E=s[15];if(r[0].setComponents(l-o,p-u,f-g,E-w).normalize(),r[1].setComponents(l+o,p+u,f+g,E+w).normalize(),r[2].setComponents(l+a,p+h,f+v,E+b).normalize(),r[3].setComponents(l-a,p-h,f-v,E-b).normalize(),n)r[4].setComponents(c,d,m,_).normalize(),r[5].setComponents(l-c,p-d,f-m,E-_).normalize();else if(r[4].setComponents(l-c,p-d,f-m,E-_).normalize(),t===on)r[5].setComponents(l+c,p+d,f+m,E+_).normalize();else if(t===Dr)r[5].setComponents(c,d,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),di.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),di.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(di)}intersectsSprite(e){di.center.set(0,0,0);let t=Tf.distanceTo(e.center);return di.radius=.7071067811865476+t,di.applyMatrix4(e.matrixWorld),this.intersectsSphere(di)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Us.x=r.normal.x>0?e.max.x:e.min.x,Us.y=r.normal.y>0?e.max.y:e.min.y,Us.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Us)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Js=class extends Kn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new We(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},mc=new Qe,Xa=new Ur,Ns=new Un,Fs=new O,yi=class extends wt{constructor(e=new ut,t=new Js){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ns.copy(n.boundingSphere),Ns.applyMatrix4(r),Ns.radius+=s,e.ray.intersectsSphere(Ns)===!1)return;mc.copy(r).invert(),Xa.copy(e.ray).applyMatrix4(mc);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),p=Math.min(l.count,o.start+o.count);for(let g=d,v=p;g<v;g++){let m=l.getX(g);Fs.fromBufferAttribute(h,m),gc(Fs,m,c,r,e,t,this)}}else{let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let g=d,v=p;g<v;g++)Fs.fromBufferAttribute(h,g),gc(Fs,g,c,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};Wr=class extends Pt{constructor(e,t,n,r,s,o,a,c,l){super(e,t,n,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Mi=class extends Pt{constructor(e,t,n=ni,r,s,o,a=Ot,c=Ot,l,u=$i,h=1){if(u!==$i&&u!==ar)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,r,s,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new er(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Xr=class extends Pt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},$s=class i extends ut{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};let l=this;r=Math.floor(r),s=Math.floor(s);let u=[],h=[],d=[],p=[],g=0,v=[],m=n/2,f=0;w(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new st(h,3)),this.setAttribute("normal",new st(d,3)),this.setAttribute("uv",new st(p,2));function w(){let _=new O,E=new O,T=0,C=(t-e)/n;for(let P=0;P<=s;P++){let S=[],y=P/s,R=y*(t-e)+e;for(let L=0;L<=r;L++){let F=L/r,W=F*c+a,G=Math.sin(W),z=Math.cos(W);E.x=R*G,E.y=-y*n+m,E.z=R*z,h.push(E.x,E.y,E.z),_.set(G,C,z).normalize(),d.push(_.x,_.y,_.z),p.push(F,1-y),S.push(g++)}v.push(S)}for(let P=0;P<r;P++)for(let S=0;S<s;S++){let y=v[S][P],R=v[S+1][P],L=v[S+1][P+1],F=v[S][P+1];(e>0||S!==0)&&(u.push(y,R,F),T+=3),(t>0||S!==s-1)&&(u.push(R,L,F),T+=3)}l.addGroup(f,T,0),f+=T}function b(_){let E=g,T=new Oe,C=new O,P=0,S=_===!0?e:t,y=_===!0?1:-1;for(let L=1;L<=r;L++)h.push(0,m*y,0),d.push(0,y,0),p.push(.5,.5),g++;let R=g;for(let L=0;L<=r;L++){let W=L/r*c+a,G=Math.cos(W),z=Math.sin(W);C.x=S*z,C.y=m*y,C.z=S*G,h.push(C.x,C.y,C.z),d.push(0,y,0),T.x=G*.5+.5,T.y=z*.5*y+.5,p.push(T.x,T.y),g++}for(let L=0;L<r;L++){let F=E+L,W=R+L;_===!0?u.push(W,W+1,F):u.push(W+1,W,F),P+=3}l.addGroup(f,P,_===!0?1:2),f+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},qr=class i extends $s{constructor(e=1,t=1,n=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,n,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Yr=class i extends ut{constructor(e=[new Oe(0,-.5),new Oe(.5,0),new Oe(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=Ve(r,0,Math.PI*2);let s=[],o=[],a=[],c=[],l=[],u=1/t,h=new O,d=new Oe,p=new O,g=new O,v=new O,m=0,f=0;for(let w=0;w<=e.length-1;w++)switch(w){case 0:m=e[w+1].x-e[w].x,f=e[w+1].y-e[w].y,p.x=f*1,p.y=-m,p.z=f*0,v.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case e.length-1:c.push(v.x,v.y,v.z);break;default:m=e[w+1].x-e[w].x,f=e[w+1].y-e[w].y,p.x=f*1,p.y=-m,p.z=f*0,g.copy(p),p.x+=v.x,p.y+=v.y,p.z+=v.z,p.normalize(),c.push(p.x,p.y,p.z),v.copy(g)}for(let w=0;w<=t;w++){let b=n+w*u*r,_=Math.sin(b),E=Math.cos(b);for(let T=0;T<=e.length-1;T++){h.x=e[T].x*_,h.y=e[T].y,h.z=e[T].x*E,o.push(h.x,h.y,h.z),d.x=w/t,d.y=T/(e.length-1),a.push(d.x,d.y);let C=c[3*T+0]*_,P=c[3*T+1],S=c[3*T+0]*E;l.push(C,P,S)}}for(let w=0;w<t;w++)for(let b=0;b<e.length-1;b++){let _=b+w*e.length,E=_,T=_+e.length,C=_+e.length+1,P=_+1;s.push(E,T,P),s.push(C,P,T)}this.setIndex(s),this.setAttribute("position",new st(o,3)),this.setAttribute("uv",new st(a,2)),this.setAttribute("normal",new st(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},ln=class i extends ut{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(n),c=Math.floor(r),l=a+1,u=c+1,h=e/a,d=t/c,p=[],g=[],v=[],m=[];for(let f=0;f<u;f++){let w=f*d-o;for(let b=0;b<l;b++){let _=b*h-s;g.push(_,-w,0),v.push(0,0,1),m.push(b/a),m.push(1-f/c)}}for(let f=0;f<c;f++)for(let w=0;w<a;w++){let b=w+l*f,_=w+l*(f+1),E=w+1+l*(f+1),T=w+1+l*f;p.push(b,_,T),p.push(_,E,T)}this.setIndex(p),this.setAttribute("position",new st(g,3)),this.setAttribute("normal",new st(v,3)),this.setAttribute("uv",new st(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Zr=class i extends ut{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],h=new O,d=new O,p=[],g=[],v=[],m=[];for(let f=0;f<=n;f++){let w=[],b=f/n,_=0;f===0&&o===0?_=.5/t:f===n&&c===Math.PI&&(_=-.5/t);for(let E=0;E<=t;E++){let T=E/t;h.x=-e*Math.cos(r+T*s)*Math.sin(o+b*a),h.y=e*Math.cos(o+b*a),h.z=e*Math.sin(r+T*s)*Math.sin(o+b*a),g.push(h.x,h.y,h.z),d.copy(h).normalize(),v.push(d.x,d.y,d.z),m.push(T+_,1-b),w.push(l++)}u.push(w)}for(let f=0;f<n;f++)for(let w=0;w<t;w++){let b=u[f][w+1],_=u[f][w],E=u[f+1][w],T=u[f+1][w+1];(f!==0||o>0)&&p.push(b,_,T),(f!==n-1||c<Math.PI)&&p.push(_,E,T)}this.setIndex(p),this.setAttribute("position",new st(g,3)),this.setAttribute("normal",new st(v,3)),this.setAttribute("uv",new st(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Ks=class extends Kn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Zc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Qs=class extends Kn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};Si=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=t[++n],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(r=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},js=class extends Si{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ka,endingEnd:ka}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Va:s=e,a=2*t-n;break;case Ha:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Va:o=e,c=2*n-t;break;case Ha:o=1,c=n+r[1]-r[0];break;default:o=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(n-t)/(r-t),v=g*g,m=v*g,f=-d*m+2*d*v-d*g,w=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*g+1,b=(-1-p)*m+(1.5+p)*v+.5*g,_=p*m-p*v;for(let E=0;E!==a;++E)s[E]=f*o[u+E]+w*o[l+E]+b*o[c+E]+_*o[h+E];return s}},eo=class extends Si{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(r-t),h=1-u;for(let d=0;d!==a;++d)s[d]=o[l+d]*h+o[c+d]*u;return s}},to=class extends Si{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Yt=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Os(t,this.TimeBufferType),this.values=Os(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Os(e.times,Array),values:Os(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new to(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new eo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new js(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ir:t=this.InterpolantFactoryMethodDiscrete;break;case Gs:t=this.InterpolantFactoryMethodLinear;break;case Bs:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ir;case this.InterpolantFactoryMethodLinear:return Gs;case this.InterpolantFactoryMethodSmooth:return Bs}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(r!==void 0&&Ef(r))for(let a=0,c=r.length;a!==c;++a){let l=r[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Bs,s=e.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(r)c=!0;else{let h=a*n,d=h-n,p=h+n;for(let g=0;g!==n;++g){let v=t[h+g];if(v!==t[d+g]||v!==t[p+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*n,d=o*n;for(let p=0;p!==n;++p)t[d+p]=t[h+p]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Yt.prototype.ValueTypeName="";Yt.prototype.TimeBufferType=Float32Array;Yt.prototype.ValueBufferType=Float32Array;Yt.prototype.DefaultInterpolation=Gs;Qn=class extends Yt{constructor(e,t,n){super(e,t,n)}};Qn.prototype.ValueTypeName="bool";Qn.prototype.ValueBufferType=Array;Qn.prototype.DefaultInterpolation=Ir;Qn.prototype.InterpolantFactoryMethodLinear=void 0;Qn.prototype.InterpolantFactoryMethodSmooth=void 0;no=class extends Yt{constructor(e,t,n,r){super(e,t,n,r)}};no.prototype.ValueTypeName="color";io=class extends Yt{constructor(e,t,n,r){super(e,t,n,r)}};io.prototype.ValueTypeName="number";ro=class extends Si{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(r-t),l=e*a;for(let u=l+a;l!==u;l+=4)Ln.slerpFlat(s,0,o,l-a,o,l,c);return s}},Jr=class extends Yt{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new ro(this.times,this.values,this.getValueSize(),e)}};Jr.prototype.ValueTypeName="quaternion";Jr.prototype.InterpolantFactoryMethodSmooth=void 0;jn=class extends Yt{constructor(e,t,n){super(e,t,n)}};jn.prototype.ValueTypeName="string";jn.prototype.ValueBufferType=Array;jn.prototype.DefaultInterpolation=Ir;jn.prototype.InterpolantFactoryMethodLinear=void 0;jn.prototype.InterpolantFactoryMethodSmooth=void 0;so=class extends Yt{constructor(e,t,n,r){super(e,t,n,r)}};so.prototype.ValueTypeName="vector";zs={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},oo=class{constructor(e,t,n){let r=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=l.length;h<d;h+=2){let p=l[h],g=l[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},ch=new oo,ir=class{constructor(e){this.manager=e!==void 0?e:ch,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};ir.DEFAULT_MATERIAL_NAME="__DEFAULT";Yi=new WeakMap,ao=class extends ir{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=zs.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let h=Yi.get(o);h===void 0&&(h=[],Yi.set(o,h)),h.push({onLoad:t,onError:r})}return o}let a=Qi("img");function c(){u(),t&&t(this);let h=Yi.get(this)||[];for(let d=0;d<h.length;d++){let p=h[d];p.onLoad&&p.onLoad(this)}Yi.delete(this),s.manager.itemEnd(e)}function l(h){u(),r&&r(h),zs.remove(`image:${e}`);let d=Yi.get(this)||[];for(let p=0;p<d.length;p++){let g=d[p];g.onError&&g.onError(h)}Yi.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),zs.add(`image:${e}`,a),s.manager.itemStart(e),a.src=e,a}},$r=class extends ir{constructor(e){super(e)}load(e,t,n,r){let s=new Pt,o=new ao(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},rr=class extends zr{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,o=n+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},lo=class extends It{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},ul="\\[\\]\\.:\\/",Af=new RegExp("["+ul+"]","g"),fl="[^"+ul+"]",Cf="[^"+ul.replace("\\.","")+"]",Rf=/((?:WC+[\/:])*)/.source.replace("WC",fl),If=/(WCOD+)?/.source.replace("WCOD",Cf),Pf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",fl),Df=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",fl),Lf=new RegExp("^"+Rf+If+Pf+Df+"$"),Uf=["material","materials","bones","map"],qa=class{constructor(e,t,n){let r=n||rt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},rt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Af,"")}static parseTrackName(e){let t=Lf.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);Uf.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[r];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};rt.Composite=qa;rt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};rt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};rt.prototype.GetterByBindingType=[rt.prototype._getValue_direct,rt.prototype._getValue_array,rt.prototype._getValue_arrayElement,rt.prototype._getValue_toArray];rt.prototype.SetterByBindingTypeAndVersioning=[[rt.prototype._setValue_direct,rt.prototype._setValue_direct_setNeedsUpdate,rt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[rt.prototype._setValue_array,rt.prototype._setValue_array_setNeedsUpdate,rt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[rt.prototype._setValue_arrayElement,rt.prototype._setValue_arrayElement_setNeedsUpdate,rt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[rt.prototype._setValue_fromArray,rt.prototype._setValue_fromArray_setNeedsUpdate,rt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];Y5=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180")});function Lh(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function Of(i){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,h=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,u),a.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){let u=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,u);else{h.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<h.length;p++){let g=h[d],v=h[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,h[d]=v)}h.length=d+1;for(let p=0,g=h.length;p<g;p++){let v=h[p];i.bufferSubData(l,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}function _p(i,e,t,n,r,s,o){let a=new We(0),c=s===!0?0:1,l,u,h=null,d=0,p=null;function g(b){let _=b.isScene===!0?b.background:null;return _&&_.isTexture&&(_=(b.backgroundBlurriness>0?t:e).get(_)),_}function v(b){let _=!1,E=g(b);E===null?f(a,c):E&&E.isColor&&(f(E,1),_=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(b,_){let E=g(_);E&&(E.isCubeTexture||E.mapping===Qr)?(u===void 0&&(u=new ft(new tr(1,1,1),new je({name:"BackgroundCubeMaterial",uniforms:Ei(Sn.backgroundCube.uniforms),vertexShader:Sn.backgroundCube.vertexShader,fragmentShader:Sn.backgroundCube.fragmentShader,side:Tt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,C,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),Ai.copy(_.backgroundRotation),Ai.x*=-1,Ai.y*=-1,Ai.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Ai.y*=-1,Ai.z*=-1),u.material.uniforms.envMap.value=E,u.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(vp.makeRotationFromEuler(Ai)),u.material.toneMapped=Xe.getTransfer(E.colorSpace)!==Ke,(h!==E||d!==E.version||p!==i.toneMapping)&&(u.material.needsUpdate=!0,h=E,d=E.version,p=i.toneMapping),u.layers.enableAll(),b.unshift(u,u.geometry,u.material,0,0,null)):E&&E.isTexture&&(l===void 0&&(l=new ft(new ln(2,2),new je({name:"BackgroundMaterial",uniforms:Ei(Sn.background.uniforms),vertexShader:Sn.background.vertexShader,fragmentShader:Sn.background.fragmentShader,side:Pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=E,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=Xe.getTransfer(E.colorSpace)!==Ke,E.matrixAutoUpdate===!0&&E.updateMatrix(),l.material.uniforms.uvTransform.value.copy(E.matrix),(h!==E||d!==E.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,h=E,d=E.version,p=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function f(b,_){b.getRGB(jo,hl(i)),n.buffers.color.setClear(jo.r,jo.g,jo.b,_,o)}function w(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,_=1){a.set(b),c=_,f(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,f(a,c)},render:v,addToRenderList:m,dispose:w}}function xp(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=d(null),s=r,o=!1;function a(y,R,L,F,W){let G=!1,z=h(F,L,R);s!==z&&(s=z,l(s.object)),G=p(y,F,L,W),G&&g(y,F,L,W),W!==null&&e.update(W,i.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,_(y,R,L,F),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function c(){return i.createVertexArray()}function l(y){return i.bindVertexArray(y)}function u(y){return i.deleteVertexArray(y)}function h(y,R,L){let F=L.wireframe===!0,W=n[y.id];W===void 0&&(W={},n[y.id]=W);let G=W[R.id];G===void 0&&(G={},W[R.id]=G);let z=G[F];return z===void 0&&(z=d(c()),G[F]=z),z}function d(y){let R=[],L=[],F=[];for(let W=0;W<t;W++)R[W]=0,L[W]=0,F[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:L,attributeDivisors:F,object:y,attributes:{},index:null}}function p(y,R,L,F){let W=s.attributes,G=R.attributes,z=0,X=L.getAttributes();for(let k in X)if(X[k].location>=0){let le=W[k],de=G[k];if(de===void 0&&(k==="instanceMatrix"&&y.instanceMatrix&&(de=y.instanceMatrix),k==="instanceColor"&&y.instanceColor&&(de=y.instanceColor)),le===void 0||le.attribute!==de||de&&le.data!==de.data)return!0;z++}return s.attributesNum!==z||s.index!==F}function g(y,R,L,F){let W={},G=R.attributes,z=0,X=L.getAttributes();for(let k in X)if(X[k].location>=0){let le=G[k];le===void 0&&(k==="instanceMatrix"&&y.instanceMatrix&&(le=y.instanceMatrix),k==="instanceColor"&&y.instanceColor&&(le=y.instanceColor));let de={};de.attribute=le,le&&le.data&&(de.data=le.data),W[k]=de,z++}s.attributes=W,s.attributesNum=z,s.index=F}function v(){let y=s.newAttributes;for(let R=0,L=y.length;R<L;R++)y[R]=0}function m(y){f(y,0)}function f(y,R){let L=s.newAttributes,F=s.enabledAttributes,W=s.attributeDivisors;L[y]=1,F[y]===0&&(i.enableVertexAttribArray(y),F[y]=1),W[y]!==R&&(i.vertexAttribDivisor(y,R),W[y]=R)}function w(){let y=s.newAttributes,R=s.enabledAttributes;for(let L=0,F=R.length;L<F;L++)R[L]!==y[L]&&(i.disableVertexAttribArray(L),R[L]=0)}function b(y,R,L,F,W,G,z){z===!0?i.vertexAttribIPointer(y,R,L,W,G):i.vertexAttribPointer(y,R,L,F,W,G)}function _(y,R,L,F){v();let W=F.attributes,G=L.getAttributes(),z=R.defaultAttributeValues;for(let X in G){let k=G[X];if(k.location>=0){let Q=W[X];if(Q===void 0&&(X==="instanceMatrix"&&y.instanceMatrix&&(Q=y.instanceMatrix),X==="instanceColor"&&y.instanceColor&&(Q=y.instanceColor)),Q!==void 0){let le=Q.normalized,de=Q.itemSize,Ee=e.get(Q);if(Ee===void 0)continue;let He=Ee.buffer,Ze=Ee.type,Ne=Ee.bytesPerElement,Z=Ze===i.INT||Ze===i.UNSIGNED_INT||Q.gpuType===yo;if(Q.isInterleavedBufferAttribute){let $=Q.data,fe=$.stride,Ce=Q.offset;if($.isInstancedInterleavedBuffer){for(let ye=0;ye<k.locationSize;ye++)f(k.location+ye,$.meshPerAttribute);y.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let ye=0;ye<k.locationSize;ye++)m(k.location+ye);i.bindBuffer(i.ARRAY_BUFFER,He);for(let ye=0;ye<k.locationSize;ye++)b(k.location+ye,de/k.locationSize,Ze,le,fe*Ne,(Ce+de/k.locationSize*ye)*Ne,Z)}else{if(Q.isInstancedBufferAttribute){for(let $=0;$<k.locationSize;$++)f(k.location+$,Q.meshPerAttribute);y.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let $=0;$<k.locationSize;$++)m(k.location+$);i.bindBuffer(i.ARRAY_BUFFER,He);for(let $=0;$<k.locationSize;$++)b(k.location+$,de/k.locationSize,Ze,le,de*Ne,de/k.locationSize*$*Ne,Z)}}else if(z!==void 0){let le=z[X];if(le!==void 0)switch(le.length){case 2:i.vertexAttrib2fv(k.location,le);break;case 3:i.vertexAttrib3fv(k.location,le);break;case 4:i.vertexAttrib4fv(k.location,le);break;default:i.vertexAttrib1fv(k.location,le)}}}}w()}function E(){P();for(let y in n){let R=n[y];for(let L in R){let F=R[L];for(let W in F)u(F[W].object),delete F[W];delete R[L]}delete n[y]}}function T(y){if(n[y.id]===void 0)return;let R=n[y.id];for(let L in R){let F=R[L];for(let W in F)u(F[W].object),delete F[W];delete R[L]}delete n[y.id]}function C(y){for(let R in n){let L=n[R];if(L[y.id]===void 0)continue;let F=L[y.id];for(let W in F)u(F[W].object),delete F[W];delete L[y.id]}}function P(){S(),o=!0,s!==r&&(s=r,l(s.object))}function S(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:P,resetDefaultState:S,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfProgram:C,initAttributes:v,enableAttribute:m,disableUnusedAttributes:w}}function yp(i,e,t){let n;function r(l){n=l}function s(l,u){i.drawArrays(n,l,u),t.update(u,n,1)}function o(l,u,h){h!==0&&(i.drawArraysInstanced(n,l,u,h),t.update(u,n,h))}function a(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let p=0;for(let g=0;g<h;g++)p+=u[g];t.update(p,n,1)}function c(l,u,h,d){if(h===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)o(l[g],u[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,u,0,d,0,h);let g=0;for(let v=0;v<h;v++)g+=u[v]*d[v];t.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Mp(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(C){return!(C!==jt&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let P=C===sr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==yn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==cn&&!P)}function c(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:w,maxVaryings:b,maxFragmentUniforms:_,vertexTextures:E,maxSamples:T}}function Sp(i){let e=this,t=null,n=0,r=!1,s=!1,o=new mn,a=new Ue,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let p=h.length!==0||d||n!==0||r;return r=d,n=h.length,p},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,p){let g=h.clippingPlanes,v=h.clipIntersection,m=h.clipShadows,f=i.get(h);if(!r||g===null||g.length===0||s&&!m)s?u(null):l();else{let w=s?0:n,b=w*4,_=f.clippingState||null;c.value=_,_=u(g,d,b,p);for(let E=0;E!==b;++E)_[E]=t[E];f.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=w}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,p,g){let v=h!==null?h.length:0,m=null;if(v!==0){if(m=c.value,g!==!0||m===null){let f=p+v*4,w=d.matrixWorldInverse;a.getNormalMatrix(w),(m===null||m.length<f)&&(m=new Float32Array(f));for(let b=0,_=p;b!==v;++b,_+=4)o.copy(h[b]).applyMatrix4(w,a),o.normal.toArray(m,_),m[_+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function bp(i){let e=new WeakMap;function t(o,a){return a===vo?o.mapping=bi:a===_o&&(o.mapping=wi),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===vo||a===_o)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Zs(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",r),t(l.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}function Tp(i){let e=[],t=[],n=[],r=i,s=i-ur+1+hh.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let c=1/a;o>i-ur?c=hh[o-i+ur-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),u=-l,h=1+l,d=[u,u,h,u,h,h,u,u,h,h,u,h],p=6,g=6,v=3,m=2,f=1,w=new Float32Array(v*g*p),b=new Float32Array(m*g*p),_=new Float32Array(f*g*p);for(let T=0;T<p;T++){let C=T%3*2/3-1,P=T>2?0:-1,S=[C,P,0,C+2/3,P,0,C+2/3,P+1,0,C,P,0,C+2/3,P+1,0,C,P+1,0];w.set(S,v*g*T),b.set(d,m*g*T);let y=[T,T,T,T,T,T];_.set(y,f*g*T)}let E=new ut;E.setAttribute("position",new Ye(w,v)),E.setAttribute("uv",new Ye(b,m)),E.setAttribute("faceIndex",new Ye(_,f)),e.push(E),r>ur&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function dh(i,e,t){let n=new Bt(i,e,t);return n.texture.mapping=Qr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ea(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function Ep(i,e,t){let n=new Float32Array(Ii),r=new O(0,1,0);return new je({name:"SphericalGaussianBlur",defines:{n:Ii,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Rl(),fragmentShader:`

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
		`,blending:Nn,depthTest:!1,depthWrite:!1})}function ph(){return new je({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Rl(),fragmentShader:`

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
		`,blending:Nn,depthTest:!1,depthWrite:!1})}function mh(){return new je({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Rl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Nn,depthTest:!1,depthWrite:!1})}function Rl(){return`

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
	`}function Ap(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===vo||c===_o,u=c===bi||c===wi;if(l||u){let h=e.get(a),d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new na(i)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let p=a.image;return l&&p&&p.height>0||u&&p&&r(p)?(t===null&&(t=new na(i)),h=l?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",s),h.texture):null}}}return a}function r(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function s(a){let c=a.target;c.removeEventListener("dispose",s);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Cp(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&ji("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function Rp(i,e,t,n){let r={},s=new WeakMap;function o(h){let d=h.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete r[d.id];let p=s.get(d);p&&(e.remove(p),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(h,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,t.memory.geometries++),d}function c(h){let d=h.attributes;for(let p in d)e.update(d[p],i.ARRAY_BUFFER)}function l(h){let d=[],p=h.index,g=h.attributes.position,v=0;if(p!==null){let w=p.array;v=p.version;for(let b=0,_=w.length;b<_;b+=3){let E=w[b+0],T=w[b+1],C=w[b+2];d.push(E,T,T,C,C,E)}}else if(g!==void 0){let w=g.array;v=g.version;for(let b=0,_=w.length/3-1;b<_;b+=3){let E=b+0,T=b+1,C=b+2;d.push(E,T,T,C,C,E)}}else return;let m=new(cl(d)?Br:Or)(d,1);m.version=v;let f=s.get(h);f&&e.remove(f),s.set(h,m)}function u(h){let d=s.get(h);if(d){let p=h.index;p!==null&&d.version<p.version&&l(h)}else l(h);return s.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function Ip(i,e,t){let n;function r(d){n=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function c(d,p){i.drawElements(n,p,s,d*o),t.update(p,n,1)}function l(d,p,g){g!==0&&(i.drawElementsInstanced(n,p,s,d*o,g),t.update(p,n,g))}function u(d,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,s,d,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];t.update(m,n,1)}function h(d,p,g,v){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)l(d[f]/o,p[f],v[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,s,d,0,v,0,g);let f=0;for(let w=0;w<g;w++)f+=p[w]*v[w];t.update(f,n,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Pp(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function Dp(i,e,t){let n=new WeakMap,r=new lt;function s(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(a);if(d===void 0||d.count!==h){let S=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],w=a.morphAttributes.color||[],b=0;p===!0&&(b=1),g===!0&&(b=2),v===!0&&(b=3);let _=a.attributes.position.count*b,E=1;_>e.maxTextureSize&&(E=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let T=new Float32Array(_*E*4*h),C=new Lr(T,_,E,h);C.type=cn,C.needsUpdate=!0;let P=b*4;for(let y=0;y<h;y++){let R=m[y],L=f[y],F=w[y],W=_*E*4*y;for(let G=0;G<R.count;G++){let z=G*P;p===!0&&(r.fromBufferAttribute(R,G),T[W+z+0]=r.x,T[W+z+1]=r.y,T[W+z+2]=r.z,T[W+z+3]=0),g===!0&&(r.fromBufferAttribute(L,G),T[W+z+4]=r.x,T[W+z+5]=r.y,T[W+z+6]=r.z,T[W+z+7]=0),v===!0&&(r.fromBufferAttribute(F,G),T[W+z+8]=r.x,T[W+z+9]=r.y,T[W+z+10]=r.z,T[W+z+11]=F.itemSize===4?r.w:1)}}d={count:h,texture:C,size:new Oe(_,E)},n.set(a,d),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let p=0;for(let v=0;v<l.length;v++)p+=l[v];let g=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:s}}function Lp(i,e,t,n){let r=new WeakMap;function s(c){let l=n.render.frame,u=c.geometry,h=e.get(c,u);if(r.get(h)!==l&&(e.update(h),r.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==l&&(d.update(),r.set(d,l))}return h}function o(){r=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:o}}function dr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=vh[r];if(s===void 0&&(s=new Float32Array(r),vh[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function xt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function yt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ra(i,e){let t=_h[e];t===void 0&&(t=new Int32Array(e),_h[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Up(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Np(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xt(t,e))return;i.uniform2fv(this.addr,e),yt(t,e)}}function Fp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(xt(t,e))return;i.uniform3fv(this.addr,e),yt(t,e)}}function Op(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xt(t,e))return;i.uniform4fv(this.addr,e),yt(t,e)}}function Bp(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(xt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),yt(t,e)}else{if(xt(t,n))return;Mh.set(n),i.uniformMatrix2fv(this.addr,!1,Mh),yt(t,n)}}function zp(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(xt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),yt(t,e)}else{if(xt(t,n))return;yh.set(n),i.uniformMatrix3fv(this.addr,!1,yh),yt(t,n)}}function kp(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(xt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),yt(t,e)}else{if(xt(t,n))return;xh.set(n),i.uniformMatrix4fv(this.addr,!1,xh),yt(t,n)}}function Vp(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Hp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xt(t,e))return;i.uniform2iv(this.addr,e),yt(t,e)}}function Gp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xt(t,e))return;i.uniform3iv(this.addr,e),yt(t,e)}}function Wp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xt(t,e))return;i.uniform4iv(this.addr,e),yt(t,e)}}function Xp(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function qp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xt(t,e))return;i.uniform2uiv(this.addr,e),yt(t,e)}}function Yp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xt(t,e))return;i.uniform3uiv(this.addr,e),yt(t,e)}}function Zp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xt(t,e))return;i.uniform4uiv(this.addr,e),yt(t,e)}}function Jp(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(gh.compareFunction=ol,s=gh):s=Uh,t.setTexture2D(e||s,r)}function $p(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Fh,r)}function Kp(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||Oh,r)}function Qp(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Nh,r)}function jp(i){switch(i){case 5126:return Up;case 35664:return Np;case 35665:return Fp;case 35666:return Op;case 35674:return Bp;case 35675:return zp;case 35676:return kp;case 5124:case 35670:return Vp;case 35667:case 35671:return Hp;case 35668:case 35672:return Gp;case 35669:case 35673:return Wp;case 5125:return Xp;case 36294:return qp;case 36295:return Yp;case 36296:return Zp;case 35678:case 36198:case 36298:case 36306:case 35682:return Jp;case 35679:case 36299:case 36307:return $p;case 35680:case 36300:case 36308:case 36293:return Kp;case 36289:case 36303:case 36311:case 36292:return Qp}}function e1(i,e){i.uniform1fv(this.addr,e)}function t1(i,e){let t=dr(e,this.size,2);i.uniform2fv(this.addr,t)}function n1(i,e){let t=dr(e,this.size,3);i.uniform3fv(this.addr,t)}function i1(i,e){let t=dr(e,this.size,4);i.uniform4fv(this.addr,t)}function r1(i,e){let t=dr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function s1(i,e){let t=dr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function o1(i,e){let t=dr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function a1(i,e){i.uniform1iv(this.addr,e)}function l1(i,e){i.uniform2iv(this.addr,e)}function c1(i,e){i.uniform3iv(this.addr,e)}function h1(i,e){i.uniform4iv(this.addr,e)}function u1(i,e){i.uniform1uiv(this.addr,e)}function f1(i,e){i.uniform2uiv(this.addr,e)}function d1(i,e){i.uniform3uiv(this.addr,e)}function p1(i,e){i.uniform4uiv(this.addr,e)}function m1(i,e,t){let n=this.cache,r=e.length,s=ra(t,r);xt(n,s)||(i.uniform1iv(this.addr,s),yt(n,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||Uh,s[o])}function g1(i,e,t){let n=this.cache,r=e.length,s=ra(t,r);xt(n,s)||(i.uniform1iv(this.addr,s),yt(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Fh,s[o])}function v1(i,e,t){let n=this.cache,r=e.length,s=ra(t,r);xt(n,s)||(i.uniform1iv(this.addr,s),yt(n,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||Oh,s[o])}function _1(i,e,t){let n=this.cache,r=e.length,s=ra(t,r);xt(n,s)||(i.uniform1iv(this.addr,s),yt(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Nh,s[o])}function x1(i){switch(i){case 5126:return e1;case 35664:return t1;case 35665:return n1;case 35666:return i1;case 35674:return r1;case 35675:return s1;case 35676:return o1;case 5124:case 35670:return a1;case 35667:case 35671:return l1;case 35668:case 35672:return c1;case 35669:case 35673:return h1;case 5125:return u1;case 36294:return f1;case 36295:return d1;case 36296:return p1;case 35678:case 36198:case 36298:case 36306:case 35682:return m1;case 35679:case 36299:case 36307:return g1;case 35680:case 36300:case 36308:case 36293:return v1;case 36289:case 36303:case 36311:case 36292:return _1}}function Sh(i,e){i.seq.push(e),i.map[e.id]=e}function y1(i,e,t){let n=i.name,r=n.length;for(yl.lastIndex=0;;){let s=yl.exec(n),o=yl.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){Sh(t,l===void 0?new Ml(a,i,e):new Sl(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new bl(a),Sh(t,h)),t=h}}}function bh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}function b1(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function w1(i){Xe._getMatrix(wh,Xe.workingColorSpace,i);let e=`mat3( ${wh.elements.map(t=>t.toFixed(4))} )`;switch(Xe.getTransfer(i)){case Pr:return[e,"LinearTransferOETF"];case Ke:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Th(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+b1(i.getShaderSource(e),a)}else return s}function T1(i,e){let t=w1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function E1(i,e){let t;switch(e){case kc:t="Linear";break;case Vc:t="Reinhard";break;case Hc:t="Cineon";break;case Gc:t="ACESFilmic";break;case Xc:t="AgX";break;case qc:t="Neutral";break;case Wc:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function A1(){Xe.getLuminanceCoefficients(ta);let i=ta.x.toFixed(4),e=ta.y.toFixed(4),t=ta.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function C1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(rs).join(`
`)}function R1(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function I1(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function rs(i){return i!==""}function Eh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ah(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function wl(i){return i.replace(P1,L1)}function L1(i,e){let t=ze[e];if(t===void 0){let n=D1.get(e);if(n!==void 0)t=ze[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return wl(t)}function Ch(i){return i.replace(U1,N1)}function N1(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Rh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function F1(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Za?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===xc?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===xn&&(e="SHADOWMAP_TYPE_VSM"),e}function O1(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case bi:case wi:e="ENVMAP_TYPE_CUBE";break;case Qr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function B1(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===wi&&(e="ENVMAP_MODE_REFRACTION"),e}function z1(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ka:e="ENVMAP_BLENDING_MULTIPLY";break;case Bc:e="ENVMAP_BLENDING_MIX";break;case zc:e="ENVMAP_BLENDING_ADD";break}return e}function k1(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function V1(i,e,t,n){let r=i.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,c=F1(t),l=O1(t),u=B1(t),h=z1(t),d=k1(t),p=C1(t),g=R1(s),v=r.createProgram(),m,f,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(rs).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(rs).join(`
`),f.length>0&&(f+=`
`)):(m=[Rh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(rs).join(`
`),f=[Rh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Fn?"#define TONE_MAPPING":"",t.toneMapping!==Fn?ze.tonemapping_pars_fragment:"",t.toneMapping!==Fn?E1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ze.colorspace_pars_fragment,T1("linearToOutputTexel",t.outputColorSpace),A1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(rs).join(`
`)),o=wl(o),o=Eh(o,t),o=Ah(o,t),a=wl(a),a=Eh(a,t),a=Ah(a,t),o=Ch(o),a=Ch(a),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===al?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===al?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let b=w+m+o,_=w+f+a,E=bh(r,r.VERTEX_SHADER,b),T=bh(r,r.FRAGMENT_SHADER,_);r.attachShader(v,E),r.attachShader(v,T),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function C(R){if(i.debug.checkShaderErrors){let L=r.getProgramInfoLog(v)||"",F=r.getShaderInfoLog(E)||"",W=r.getShaderInfoLog(T)||"",G=L.trim(),z=F.trim(),X=W.trim(),k=!0,Q=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,v,E,T);else{let le=Th(r,E,"vertex"),de=Th(r,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+G+`
`+le+`
`+de)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(z===""||X==="")&&(Q=!1);Q&&(R.diagnostics={runnable:k,programLog:G,vertexShader:{log:z,prefix:m},fragmentShader:{log:X,prefix:f}})}r.deleteShader(E),r.deleteShader(T),P=new fr(r,v),S=I1(r,v)}let P;this.getUniforms=function(){return P===void 0&&C(this),P};let S;this.getAttributes=function(){return S===void 0&&C(this),S};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=r.getProgramParameter(v,M1)),y},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=S1++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=E,this.fragmentShader=T,this}function G1(i,e,t,n,r,s,o){let a=new Nr,c=new Tl,l=new Set,u=[],h=r.logarithmicDepthBuffer,d=r.vertexTextures,p=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,y,R,L,F){let W=L.fog,G=F.geometry,z=S.isMeshStandardMaterial?L.environment:null,X=(S.isMeshStandardMaterial?t:e).get(S.envMap||z),k=X&&X.mapping===Qr?X.image.height:null,Q=g[S.type];S.precision!==null&&(p=r.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));let le=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,de=le!==void 0?le.length:0,Ee=0;G.morphAttributes.position!==void 0&&(Ee=1),G.morphAttributes.normal!==void 0&&(Ee=2),G.morphAttributes.color!==void 0&&(Ee=3);let He,Ze,Ne,Z;if(Q){let $e=Sn[Q];He=$e.vertexShader,Ze=$e.fragmentShader}else He=S.vertexShader,Ze=S.fragmentShader,c.update(S),Ne=c.getVertexShaderID(S),Z=c.getFragmentShaderID(S);let $=i.getRenderTarget(),fe=i.state.buffers.depth.getReversed(),Ce=F.isInstancedMesh===!0,ye=F.isBatchedMesh===!0,ke=!!S.map,vt=!!S.matcap,I=!!X,ot=!!S.aoMap,Le=!!S.lightMap,Ie=!!S.bumpMap,ve=!!S.normalMap,at=!!S.displacementMap,_e=!!S.emissiveMap,Be=!!S.metalnessMap,Mt=!!S.roughnessMap,pt=S.anisotropy>0,A=S.clearcoat>0,x=S.dispersion>0,B=S.iridescence>0,Y=S.sheen>0,K=S.transmission>0,q=pt&&!!S.anisotropyMap,be=A&&!!S.clearcoatMap,ie=A&&!!S.clearcoatNormalMap,xe=A&&!!S.clearcoatRoughnessMap,Me=B&&!!S.iridescenceMap,te=B&&!!S.iridescenceThicknessMap,he=Y&&!!S.sheenColorMap,Re=Y&&!!S.sheenRoughnessMap,Se=!!S.specularMap,ae=!!S.specularColorMap,Fe=!!S.specularIntensityMap,D=K&&!!S.transmissionMap,ne=K&&!!S.thicknessMap,re=!!S.gradientMap,pe=!!S.alphaMap,j=S.alphaTest>0,J=!!S.alphaHash,ge=!!S.extensions,De=Fn;S.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(De=i.toneMapping);let nt={shaderID:Q,shaderType:S.type,shaderName:S.name,vertexShader:He,fragmentShader:Ze,defines:S.defines,customVertexShaderID:Ne,customFragmentShaderID:Z,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:ye,batchingColor:ye&&F._colorsTexture!==null,instancing:Ce,instancingColor:Ce&&F.instanceColor!==null,instancingMorph:Ce&&F.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:$===null?i.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:xi,alphaToCoverage:!!S.alphaToCoverage,map:ke,matcap:vt,envMap:I,envMapMode:I&&X.mapping,envMapCubeUVHeight:k,aoMap:ot,lightMap:Le,bumpMap:Ie,normalMap:ve,displacementMap:d&&at,emissiveMap:_e,normalMapObjectSpace:ve&&S.normalMapType===Kc,normalMapTangentSpace:ve&&S.normalMapType===$c,metalnessMap:Be,roughnessMap:Mt,anisotropy:pt,anisotropyMap:q,clearcoat:A,clearcoatMap:be,clearcoatNormalMap:ie,clearcoatRoughnessMap:xe,dispersion:x,iridescence:B,iridescenceMap:Me,iridescenceThicknessMap:te,sheen:Y,sheenColorMap:he,sheenRoughnessMap:Re,specularMap:Se,specularColorMap:ae,specularIntensityMap:Fe,transmission:K,transmissionMap:D,thicknessMap:ne,gradientMap:re,opaque:S.transparent===!1&&S.blending===gi&&S.alphaToCoverage===!1,alphaMap:pe,alphaTest:j,alphaHash:J,combine:S.combine,mapUv:ke&&v(S.map.channel),aoMapUv:ot&&v(S.aoMap.channel),lightMapUv:Le&&v(S.lightMap.channel),bumpMapUv:Ie&&v(S.bumpMap.channel),normalMapUv:ve&&v(S.normalMap.channel),displacementMapUv:at&&v(S.displacementMap.channel),emissiveMapUv:_e&&v(S.emissiveMap.channel),metalnessMapUv:Be&&v(S.metalnessMap.channel),roughnessMapUv:Mt&&v(S.roughnessMap.channel),anisotropyMapUv:q&&v(S.anisotropyMap.channel),clearcoatMapUv:be&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:ie&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xe&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Me&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:te&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:he&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:Re&&v(S.sheenRoughnessMap.channel),specularMapUv:Se&&v(S.specularMap.channel),specularColorMapUv:ae&&v(S.specularColorMap.channel),specularIntensityMapUv:Fe&&v(S.specularIntensityMap.channel),transmissionMapUv:D&&v(S.transmissionMap.channel),thicknessMapUv:ne&&v(S.thicknessMap.channel),alphaMapUv:pe&&v(S.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(ve||pt),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!G.attributes.uv&&(ke||pe),fog:!!W,useFog:S.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:fe,skinning:F.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:de,morphTextureStride:Ee,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:De,decodeVideoTexture:ke&&S.map.isVideoTexture===!0&&Xe.getTransfer(S.map.colorSpace)===Ke,decodeVideoTextureEmissive:_e&&S.emissiveMap.isVideoTexture===!0&&Xe.getTransfer(S.emissiveMap.colorSpace)===Ke,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===_t,flipSided:S.side===Tt,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:ge&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ge&&S.extensions.multiDraw===!0||ye)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return nt.vertexUv1s=l.has(1),nt.vertexUv2s=l.has(2),nt.vertexUv3s=l.has(3),l.clear(),nt}function f(S){let y=[];if(S.shaderID?y.push(S.shaderID):(y.push(S.customVertexShaderID),y.push(S.customFragmentShaderID)),S.defines!==void 0)for(let R in S.defines)y.push(R),y.push(S.defines[R]);return S.isRawShaderMaterial===!1&&(w(y,S),b(y,S),y.push(i.outputColorSpace)),y.push(S.customProgramCacheKey),y.join()}function w(S,y){S.push(y.precision),S.push(y.outputColorSpace),S.push(y.envMapMode),S.push(y.envMapCubeUVHeight),S.push(y.mapUv),S.push(y.alphaMapUv),S.push(y.lightMapUv),S.push(y.aoMapUv),S.push(y.bumpMapUv),S.push(y.normalMapUv),S.push(y.displacementMapUv),S.push(y.emissiveMapUv),S.push(y.metalnessMapUv),S.push(y.roughnessMapUv),S.push(y.anisotropyMapUv),S.push(y.clearcoatMapUv),S.push(y.clearcoatNormalMapUv),S.push(y.clearcoatRoughnessMapUv),S.push(y.iridescenceMapUv),S.push(y.iridescenceThicknessMapUv),S.push(y.sheenColorMapUv),S.push(y.sheenRoughnessMapUv),S.push(y.specularMapUv),S.push(y.specularColorMapUv),S.push(y.specularIntensityMapUv),S.push(y.transmissionMapUv),S.push(y.thicknessMapUv),S.push(y.combine),S.push(y.fogExp2),S.push(y.sizeAttenuation),S.push(y.morphTargetsCount),S.push(y.morphAttributeCount),S.push(y.numDirLights),S.push(y.numPointLights),S.push(y.numSpotLights),S.push(y.numSpotLightMaps),S.push(y.numHemiLights),S.push(y.numRectAreaLights),S.push(y.numDirLightShadows),S.push(y.numPointLightShadows),S.push(y.numSpotLightShadows),S.push(y.numSpotLightShadowsWithMaps),S.push(y.numLightProbes),S.push(y.shadowMapType),S.push(y.toneMapping),S.push(y.numClippingPlanes),S.push(y.numClipIntersection),S.push(y.depthPacking)}function b(S,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),y.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),S.push(a.mask)}function _(S){let y=g[S.type],R;if(y){let L=Sn[y];R=lh.clone(L.uniforms)}else R=S.uniforms;return R}function E(S,y){let R;for(let L=0,F=u.length;L<F;L++){let W=u[L];if(W.cacheKey===y){R=W,++R.usedTimes;break}}return R===void 0&&(R=new V1(i,y,S,s),u.push(R)),R}function T(S){if(--S.usedTimes===0){let y=u.indexOf(S);u[y]=u[u.length-1],u.pop(),S.destroy()}}function C(S){c.remove(S)}function P(){c.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:_,acquireProgram:E,releaseProgram:T,releaseShaderCache:C,programs:u,dispose:P}}function W1(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,c){i.get(o)[a]=c}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function X1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Ih(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Ph(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(h,d,p,g,v,m){let f=i[e];return f===void 0?(f={id:h.id,object:h,geometry:d,material:p,groupOrder:g,renderOrder:h.renderOrder,z:v,group:m},i[e]=f):(f.id=h.id,f.object=h,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=h.renderOrder,f.z=v,f.group=m),e++,f}function a(h,d,p,g,v,m){let f=o(h,d,p,g,v,m);p.transmission>0?n.push(f):p.transparent===!0?r.push(f):t.push(f)}function c(h,d,p,g,v,m){let f=o(h,d,p,g,v,m);p.transmission>0?n.unshift(f):p.transparent===!0?r.unshift(f):t.unshift(f)}function l(h,d){t.length>1&&t.sort(h||X1),n.length>1&&n.sort(d||Ih),r.length>1&&r.sort(d||Ih)}function u(){for(let h=e,d=i.length;h<d;h++){let p=i[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:a,unshift:c,finish:u,sort:l}}function q1(){let i=new WeakMap;function e(n,r){let s=i.get(n),o;return s===void 0?(o=new Ph,i.set(n,[o])):r>=s.length?(o=new Ph,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Y1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new O,color:new We};break;case"SpotLight":t={position:new O,direction:new O,color:new We,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new We,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new We,groundColor:new We};break;case"RectAreaLight":t={color:new We,position:new O,halfWidth:new O,halfHeight:new O};break}return i[e.id]=t,t}}}function Z1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}function $1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function K1(i){let e=new Y1,t=Z1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new O);let r=new O,s=new Qe,o=new Qe;function a(l){let u=0,h=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let p=0,g=0,v=0,m=0,f=0,w=0,b=0,_=0,E=0,T=0,C=0;l.sort($1);for(let S=0,y=l.length;S<y;S++){let R=l[S],L=R.color,F=R.intensity,W=R.distance,G=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)u+=L.r*F,h+=L.g*F,d+=L.b*F;else if(R.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(R.sh.coefficients[z],F);C++}else if(R.isDirectionalLight){let z=e.get(R);if(z.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let X=R.shadow,k=t.get(R);k.shadowIntensity=X.intensity,k.shadowBias=X.bias,k.shadowNormalBias=X.normalBias,k.shadowRadius=X.radius,k.shadowMapSize=X.mapSize,n.directionalShadow[p]=k,n.directionalShadowMap[p]=G,n.directionalShadowMatrix[p]=R.shadow.matrix,w++}n.directional[p]=z,p++}else if(R.isSpotLight){let z=e.get(R);z.position.setFromMatrixPosition(R.matrixWorld),z.color.copy(L).multiplyScalar(F),z.distance=W,z.coneCos=Math.cos(R.angle),z.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),z.decay=R.decay,n.spot[v]=z;let X=R.shadow;if(R.map&&(n.spotLightMap[E]=R.map,E++,X.updateMatrices(R),R.castShadow&&T++),n.spotLightMatrix[v]=X.matrix,R.castShadow){let k=t.get(R);k.shadowIntensity=X.intensity,k.shadowBias=X.bias,k.shadowNormalBias=X.normalBias,k.shadowRadius=X.radius,k.shadowMapSize=X.mapSize,n.spotShadow[v]=k,n.spotShadowMap[v]=G,_++}v++}else if(R.isRectAreaLight){let z=e.get(R);z.color.copy(L).multiplyScalar(F),z.halfWidth.set(R.width*.5,0,0),z.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=z,m++}else if(R.isPointLight){let z=e.get(R);if(z.color.copy(R.color).multiplyScalar(R.intensity),z.distance=R.distance,z.decay=R.decay,R.castShadow){let X=R.shadow,k=t.get(R);k.shadowIntensity=X.intensity,k.shadowBias=X.bias,k.shadowNormalBias=X.normalBias,k.shadowRadius=X.radius,k.shadowMapSize=X.mapSize,k.shadowCameraNear=X.camera.near,k.shadowCameraFar=X.camera.far,n.pointShadow[g]=k,n.pointShadowMap[g]=G,n.pointShadowMatrix[g]=R.shadow.matrix,b++}n.point[g]=z,g++}else if(R.isHemisphereLight){let z=e.get(R);z.skyColor.copy(R.color).multiplyScalar(F),z.groundColor.copy(R.groundColor).multiplyScalar(F),n.hemi[f]=z,f++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=se.LTC_FLOAT_1,n.rectAreaLTC2=se.LTC_FLOAT_2):(n.rectAreaLTC1=se.LTC_HALF_1,n.rectAreaLTC2=se.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let P=n.hash;(P.directionalLength!==p||P.pointLength!==g||P.spotLength!==v||P.rectAreaLength!==m||P.hemiLength!==f||P.numDirectionalShadows!==w||P.numPointShadows!==b||P.numSpotShadows!==_||P.numSpotMaps!==E||P.numLightProbes!==C)&&(n.directional.length=p,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=_+E-T,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=C,P.directionalLength=p,P.pointLength=g,P.spotLength=v,P.rectAreaLength=m,P.hemiLength=f,P.numDirectionalShadows=w,P.numPointShadows=b,P.numSpotShadows=_,P.numSpotMaps=E,P.numLightProbes=C,n.version=J1++)}function c(l,u){let h=0,d=0,p=0,g=0,v=0,m=u.matrixWorldInverse;for(let f=0,w=l.length;f<w;f++){let b=l[f];if(b.isDirectionalLight){let _=n.directional[h];_.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(m),h++}else if(b.isSpotLight){let _=n.spot[p];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(m),p++}else if(b.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(m),o.identity(),s.copy(b.matrixWorld),s.premultiply(m),o.extractRotation(s),_.halfWidth.set(b.width*.5,0,0),_.halfHeight.set(0,b.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(b.isPointLight){let _=n.point[d];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(m),d++}else if(b.isHemisphereLight){let _=n.hemi[v];_.direction.setFromMatrixPosition(b.matrixWorld),_.direction.transformDirection(m),v++}}}return{setup:a,setupView:c,state:n}}function Dh(i){let e=new K1(i),t=[],n=[];function r(u){l.camera=u,t.length=0,n.length=0}function s(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function Q1(i){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new Dh(i),e.set(r,[a])):s>=o.length?(a=new Dh(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}function t5(i,e,t){let n=new Gr,r=new Oe,s=new Oe,o=new lt,a=new Ks({depthPacking:Jc}),c=new Qs,l={},u=t.maxTextureSize,h={[Pn]:Tt,[Tt]:Pn,[_t]:_t},d=new je({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Oe},radius:{value:4}},vertexShader:j1,fragmentShader:e5}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new ut;g.setAttribute("position",new Ye(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new ft(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Za;let f=this.type;this.render=function(T,C,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let S=i.getRenderTarget(),y=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),L=i.state;L.setBlending(Nn),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let F=f!==xn&&this.type===xn,W=f===xn&&this.type!==xn;for(let G=0,z=T.length;G<z;G++){let X=T[G],k=X.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;r.copy(k.mapSize);let Q=k.getFrameExtents();if(r.multiply(Q),s.copy(k.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/Q.x),r.x=s.x*Q.x,k.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/Q.y),r.y=s.y*Q.y,k.mapSize.y=s.y)),k.map===null||F===!0||W===!0){let de=this.type!==xn?{minFilter:Ot,magFilter:Ot}:{};k.map!==null&&k.map.dispose(),k.map=new Bt(r.x,r.y,de),k.map.texture.name=X.name+".shadowMap",k.camera.updateProjectionMatrix()}i.setRenderTarget(k.map),i.clear();let le=k.getViewportCount();for(let de=0;de<le;de++){let Ee=k.getViewport(de);o.set(s.x*Ee.x,s.y*Ee.y,s.x*Ee.z,s.y*Ee.w),L.viewport(o),k.updateMatrices(X,de),n=k.getFrustum(),_(C,P,k.camera,X,this.type)}k.isPointLightShadow!==!0&&this.type===xn&&w(k,P),k.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(S,y,R)};function w(T,C){let P=e.update(v);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Bt(r.x,r.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(C,null,P,d,v,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(C,null,P,p,v,null)}function b(T,C,P,S){let y=null,R=P.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(R!==void 0)y=R;else if(y=P.isPointLight===!0?c:a,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let L=y.uuid,F=C.uuid,W=l[L];W===void 0&&(W={},l[L]=W);let G=W[F];G===void 0&&(G=y.clone(),W[F]=G,C.addEventListener("dispose",E)),y=G}if(y.visible=C.visible,y.wireframe=C.wireframe,S===xn?y.side=C.shadowSide!==null?C.shadowSide:C.side:y.side=C.shadowSide!==null?C.shadowSide:h[C.side],y.alphaMap=C.alphaMap,y.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,y.map=C.map,y.clipShadows=C.clipShadows,y.clippingPlanes=C.clippingPlanes,y.clipIntersection=C.clipIntersection,y.displacementMap=C.displacementMap,y.displacementScale=C.displacementScale,y.displacementBias=C.displacementBias,y.wireframeLinewidth=C.wireframeLinewidth,y.linewidth=C.linewidth,P.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let L=i.properties.get(y);L.light=P}return y}function _(T,C,P,S,y){if(T.visible===!1)return;if(T.layers.test(C.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&y===xn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,T.matrixWorld);let F=e.update(T),W=T.material;if(Array.isArray(W)){let G=F.groups;for(let z=0,X=G.length;z<X;z++){let k=G[z],Q=W[k.materialIndex];if(Q&&Q.visible){let le=b(T,Q,S,y);T.onBeforeShadow(i,T,C,P,F,le,k),i.renderBufferDirect(P,null,F,le,T,k),T.onAfterShadow(i,T,C,P,F,le,k)}}}else if(W.visible){let G=b(T,W,S,y);T.onBeforeShadow(i,T,C,P,F,G,null),i.renderBufferDirect(P,null,F,G,T,null),T.onAfterShadow(i,T,C,P,F,G,null)}}let L=T.children;for(let F=0,W=L.length;F<W;F++)_(L[F],C,P,S,y)}function E(T){T.target.removeEventListener("dispose",E);for(let P in l){let S=l[P],y=T.target.uuid;y in S&&(S[y].dispose(),delete S[y])}}}function i5(i,e){function t(){let D=!1,ne=new lt,re=null,pe=new lt(0,0,0,0);return{setMask:function(j){re!==j&&!D&&(i.colorMask(j,j,j,j),re=j)},setLocked:function(j){D=j},setClear:function(j,J,ge,De,nt){nt===!0&&(j*=De,J*=De,ge*=De),ne.set(j,J,ge,De),pe.equals(ne)===!1&&(i.clearColor(j,J,ge,De),pe.copy(ne))},reset:function(){D=!1,re=null,pe.set(-1,0,0,0)}}}function n(){let D=!1,ne=!1,re=null,pe=null,j=null;return{setReversed:function(J){if(ne!==J){let ge=e.get("EXT_clip_control");J?ge.clipControlEXT(ge.LOWER_LEFT_EXT,ge.ZERO_TO_ONE_EXT):ge.clipControlEXT(ge.LOWER_LEFT_EXT,ge.NEGATIVE_ONE_TO_ONE_EXT),ne=J;let De=j;j=null,this.setClear(De)}},getReversed:function(){return ne},setTest:function(J){J?$(i.DEPTH_TEST):fe(i.DEPTH_TEST)},setMask:function(J){re!==J&&!D&&(i.depthMask(J),re=J)},setFunc:function(J){if(ne&&(J=n5[J]),pe!==J){switch(J){case co:i.depthFunc(i.NEVER);break;case ho:i.depthFunc(i.ALWAYS);break;case uo:i.depthFunc(i.LESS);break;case vi:i.depthFunc(i.LEQUAL);break;case fo:i.depthFunc(i.EQUAL);break;case po:i.depthFunc(i.GEQUAL);break;case mo:i.depthFunc(i.GREATER);break;case go:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}pe=J}},setLocked:function(J){D=J},setClear:function(J){j!==J&&(ne&&(J=1-J),i.clearDepth(J),j=J)},reset:function(){D=!1,re=null,pe=null,j=null,ne=!1}}}function r(){let D=!1,ne=null,re=null,pe=null,j=null,J=null,ge=null,De=null,nt=null;return{setTest:function($e){D||($e?$(i.STENCIL_TEST):fe(i.STENCIL_TEST))},setMask:function($e){ne!==$e&&!D&&(i.stencilMask($e),ne=$e)},setFunc:function($e,wn,pn){(re!==$e||pe!==wn||j!==pn)&&(i.stencilFunc($e,wn,pn),re=$e,pe=wn,j=pn)},setOp:function($e,wn,pn){(J!==$e||ge!==wn||De!==pn)&&(i.stencilOp($e,wn,pn),J=$e,ge=wn,De=pn)},setLocked:function($e){D=$e},setClear:function($e){nt!==$e&&(i.clearStencil($e),nt=$e)},reset:function(){D=!1,ne=null,re=null,pe=null,j=null,J=null,ge=null,De=null,nt=null}}}let s=new t,o=new n,a=new r,c=new WeakMap,l=new WeakMap,u={},h={},d=new WeakMap,p=[],g=null,v=!1,m=null,f=null,w=null,b=null,_=null,E=null,T=null,C=new We(0,0,0),P=0,S=!1,y=null,R=null,L=null,F=null,W=null,G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,X=0,k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(k)[1]),z=X>=1):k.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),z=X>=2);let Q=null,le={},de=i.getParameter(i.SCISSOR_BOX),Ee=i.getParameter(i.VIEWPORT),He=new lt().fromArray(de),Ze=new lt().fromArray(Ee);function Ne(D,ne,re,pe){let j=new Uint8Array(4),J=i.createTexture();i.bindTexture(D,J),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ge=0;ge<re;ge++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(ne,0,i.RGBA,1,1,pe,0,i.RGBA,i.UNSIGNED_BYTE,j):i.texImage2D(ne+ge,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,j);return J}let Z={};Z[i.TEXTURE_2D]=Ne(i.TEXTURE_2D,i.TEXTURE_2D,1),Z[i.TEXTURE_CUBE_MAP]=Ne(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[i.TEXTURE_2D_ARRAY]=Ne(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Z[i.TEXTURE_3D]=Ne(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),$(i.DEPTH_TEST),o.setFunc(vi),Ie(!1),ve(Ya),$(i.CULL_FACE),ot(Nn);function $(D){u[D]!==!0&&(i.enable(D),u[D]=!0)}function fe(D){u[D]!==!1&&(i.disable(D),u[D]=!1)}function Ce(D,ne){return h[D]!==ne?(i.bindFramebuffer(D,ne),h[D]=ne,D===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=ne),D===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=ne),!0):!1}function ye(D,ne){let re=p,pe=!1;if(D){re=d.get(ne),re===void 0&&(re=[],d.set(ne,re));let j=D.textures;if(re.length!==j.length||re[0]!==i.COLOR_ATTACHMENT0){for(let J=0,ge=j.length;J<ge;J++)re[J]=i.COLOR_ATTACHMENT0+J;re.length=j.length,pe=!0}}else re[0]!==i.BACK&&(re[0]=i.BACK,pe=!0);pe&&i.drawBuffers(re)}function ke(D){return g!==D?(i.useProgram(D),g=D,!0):!1}let vt={[$n]:i.FUNC_ADD,[Mc]:i.FUNC_SUBTRACT,[Sc]:i.FUNC_REVERSE_SUBTRACT};vt[bc]=i.MIN,vt[wc]=i.MAX;let I={[Tc]:i.ZERO,[Ec]:i.ONE,[Ac]:i.SRC_COLOR,[ks]:i.SRC_ALPHA,[Lc]:i.SRC_ALPHA_SATURATE,[Pc]:i.DST_COLOR,[Rc]:i.DST_ALPHA,[Cc]:i.ONE_MINUS_SRC_COLOR,[Vs]:i.ONE_MINUS_SRC_ALPHA,[Dc]:i.ONE_MINUS_DST_COLOR,[Ic]:i.ONE_MINUS_DST_ALPHA,[Uc]:i.CONSTANT_COLOR,[Nc]:i.ONE_MINUS_CONSTANT_COLOR,[Fc]:i.CONSTANT_ALPHA,[Oc]:i.ONE_MINUS_CONSTANT_ALPHA};function ot(D,ne,re,pe,j,J,ge,De,nt,$e){if(D===Nn){v===!0&&(fe(i.BLEND),v=!1);return}if(v===!1&&($(i.BLEND),v=!0),D!==yc){if(D!==m||$e!==S){if((f!==$n||_!==$n)&&(i.blendEquation(i.FUNC_ADD),f=$n,_=$n),$e)switch(D){case gi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Kr:i.blendFunc(i.ONE,i.ONE);break;case Ja:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case $a:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case gi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Kr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ja:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case $a:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}w=null,b=null,E=null,T=null,C.set(0,0,0),P=0,m=D,S=$e}return}j=j||ne,J=J||re,ge=ge||pe,(ne!==f||j!==_)&&(i.blendEquationSeparate(vt[ne],vt[j]),f=ne,_=j),(re!==w||pe!==b||J!==E||ge!==T)&&(i.blendFuncSeparate(I[re],I[pe],I[J],I[ge]),w=re,b=pe,E=J,T=ge),(De.equals(C)===!1||nt!==P)&&(i.blendColor(De.r,De.g,De.b,nt),C.copy(De),P=nt),m=D,S=!1}function Le(D,ne){D.side===_t?fe(i.CULL_FACE):$(i.CULL_FACE);let re=D.side===Tt;ne&&(re=!re),Ie(re),D.blending===gi&&D.transparent===!1?ot(Nn):ot(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),s.setMask(D.colorWrite);let pe=D.stencilWrite;a.setTest(pe),pe&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),_e(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?$(i.SAMPLE_ALPHA_TO_COVERAGE):fe(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ie(D){y!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),y=D)}function ve(D){D!==vc?($(i.CULL_FACE),D!==R&&(D===Ya?i.cullFace(i.BACK):D===_c?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):fe(i.CULL_FACE),R=D}function at(D){D!==L&&(z&&i.lineWidth(D),L=D)}function _e(D,ne,re){D?($(i.POLYGON_OFFSET_FILL),(F!==ne||W!==re)&&(i.polygonOffset(ne,re),F=ne,W=re)):fe(i.POLYGON_OFFSET_FILL)}function Be(D){D?$(i.SCISSOR_TEST):fe(i.SCISSOR_TEST)}function Mt(D){D===void 0&&(D=i.TEXTURE0+G-1),Q!==D&&(i.activeTexture(D),Q=D)}function pt(D,ne,re){re===void 0&&(Q===null?re=i.TEXTURE0+G-1:re=Q);let pe=le[re];pe===void 0&&(pe={type:void 0,texture:void 0},le[re]=pe),(pe.type!==D||pe.texture!==ne)&&(Q!==re&&(i.activeTexture(re),Q=re),i.bindTexture(D,ne||Z[D]),pe.type=D,pe.texture=ne)}function A(){let D=le[Q];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function x(){try{i.compressedTexImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function B(){try{i.compressedTexImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Y(){try{i.texSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function K(){try{i.texSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function q(){try{i.compressedTexSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function be(){try{i.compressedTexSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ie(){try{i.texStorage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function xe(){try{i.texStorage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Me(){try{i.texImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function te(){try{i.texImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function he(D){He.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),He.copy(D))}function Re(D){Ze.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),Ze.copy(D))}function Se(D,ne){let re=l.get(ne);re===void 0&&(re=new WeakMap,l.set(ne,re));let pe=re.get(D);pe===void 0&&(pe=i.getUniformBlockIndex(ne,D.name),re.set(D,pe))}function ae(D,ne){let pe=l.get(ne).get(D);c.get(ne)!==pe&&(i.uniformBlockBinding(ne,pe,D.__bindingPointIndex),c.set(ne,pe))}function Fe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},Q=null,le={},h={},d=new WeakMap,p=[],g=null,v=!1,m=null,f=null,w=null,b=null,_=null,E=null,T=null,C=new We(0,0,0),P=0,S=!1,y=null,R=null,L=null,F=null,W=null,He.set(0,0,i.canvas.width,i.canvas.height),Ze.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:$,disable:fe,bindFramebuffer:Ce,drawBuffers:ye,useProgram:ke,setBlending:ot,setMaterial:Le,setFlipSided:Ie,setCullFace:ve,setLineWidth:at,setPolygonOffset:_e,setScissorTest:Be,activeTexture:Mt,bindTexture:pt,unbindTexture:A,compressedTexImage2D:x,compressedTexImage3D:B,texImage2D:Me,texImage3D:te,updateUBOMapping:Se,uniformBlockBinding:ae,texStorage2D:ie,texStorage3D:xe,texSubImage2D:Y,texSubImage3D:K,compressedTexSubImage2D:q,compressedTexSubImage3D:be,scissor:he,viewport:Re,reset:Fe}}function r5(i,e,t,n,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Oe,u=new WeakMap,h,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,x){return p?new OffscreenCanvas(A,x):Qi("canvas")}function v(A,x,B){let Y=1,K=pt(A);if((K.width>B||K.height>B)&&(Y=B/Math.max(K.width,K.height)),Y<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let q=Math.floor(Y*K.width),be=Math.floor(Y*K.height);h===void 0&&(h=g(q,be));let ie=x?g(q,be):h;return ie.width=q,ie.height=be,ie.getContext("2d").drawImage(A,0,0,q,be),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+q+"x"+be+")."),ie}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),A;return A}function m(A){return A.generateMipmaps}function f(A){i.generateMipmap(A)}function w(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(A,x,B,Y,K=!1){if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let q=x;if(x===i.RED&&(B===i.FLOAT&&(q=i.R32F),B===i.HALF_FLOAT&&(q=i.R16F),B===i.UNSIGNED_BYTE&&(q=i.R8)),x===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(q=i.R8UI),B===i.UNSIGNED_SHORT&&(q=i.R16UI),B===i.UNSIGNED_INT&&(q=i.R32UI),B===i.BYTE&&(q=i.R8I),B===i.SHORT&&(q=i.R16I),B===i.INT&&(q=i.R32I)),x===i.RG&&(B===i.FLOAT&&(q=i.RG32F),B===i.HALF_FLOAT&&(q=i.RG16F),B===i.UNSIGNED_BYTE&&(q=i.RG8)),x===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(q=i.RG8UI),B===i.UNSIGNED_SHORT&&(q=i.RG16UI),B===i.UNSIGNED_INT&&(q=i.RG32UI),B===i.BYTE&&(q=i.RG8I),B===i.SHORT&&(q=i.RG16I),B===i.INT&&(q=i.RG32I)),x===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(q=i.RGB8UI),B===i.UNSIGNED_SHORT&&(q=i.RGB16UI),B===i.UNSIGNED_INT&&(q=i.RGB32UI),B===i.BYTE&&(q=i.RGB8I),B===i.SHORT&&(q=i.RGB16I),B===i.INT&&(q=i.RGB32I)),x===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),B===i.UNSIGNED_INT&&(q=i.RGBA32UI),B===i.BYTE&&(q=i.RGBA8I),B===i.SHORT&&(q=i.RGBA16I),B===i.INT&&(q=i.RGBA32I)),x===i.RGB&&(B===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),B===i.UNSIGNED_INT_10F_11F_11F_REV&&(q=i.R11F_G11F_B10F)),x===i.RGBA){let be=K?Pr:Xe.getTransfer(Y);B===i.FLOAT&&(q=i.RGBA32F),B===i.HALF_FLOAT&&(q=i.RGBA16F),B===i.UNSIGNED_BYTE&&(q=be===Ke?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function _(A,x){let B;return A?x===null||x===ni||x===or?B=i.DEPTH24_STENCIL8:x===cn?B=i.DEPTH32F_STENCIL8:x===ti&&(B=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===ni||x===or?B=i.DEPTH_COMPONENT24:x===cn?B=i.DEPTH_COMPONENT32F:x===ti&&(B=i.DEPTH_COMPONENT16),B}function E(A,x){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==Ot&&A.minFilter!==qt?Math.log2(Math.max(x.width,x.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?x.mipmaps.length:1}function T(A){let x=A.target;x.removeEventListener("dispose",T),P(x),x.isVideoTexture&&u.delete(x)}function C(A){let x=A.target;x.removeEventListener("dispose",C),y(x)}function P(A){let x=n.get(A);if(x.__webglInit===void 0)return;let B=A.source,Y=d.get(B);if(Y){let K=Y[x.__cacheKey];K.usedTimes--,K.usedTimes===0&&S(A),Object.keys(Y).length===0&&d.delete(B)}n.remove(A)}function S(A){let x=n.get(A);i.deleteTexture(x.__webglTexture);let B=A.source,Y=d.get(B);delete Y[x.__cacheKey],o.memory.textures--}function y(A){let x=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(x.__webglFramebuffer[Y]))for(let K=0;K<x.__webglFramebuffer[Y].length;K++)i.deleteFramebuffer(x.__webglFramebuffer[Y][K]);else i.deleteFramebuffer(x.__webglFramebuffer[Y]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[Y])}else{if(Array.isArray(x.__webglFramebuffer))for(let Y=0;Y<x.__webglFramebuffer.length;Y++)i.deleteFramebuffer(x.__webglFramebuffer[Y]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let Y=0;Y<x.__webglColorRenderbuffer.length;Y++)x.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[Y]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let B=A.textures;for(let Y=0,K=B.length;Y<K;Y++){let q=n.get(B[Y]);q.__webglTexture&&(i.deleteTexture(q.__webglTexture),o.memory.textures--),n.remove(B[Y])}n.remove(A)}let R=0;function L(){R=0}function F(){let A=R;return A>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+r.maxTextures),R+=1,A}function W(A){let x=[];return x.push(A.wrapS),x.push(A.wrapT),x.push(A.wrapR||0),x.push(A.magFilter),x.push(A.minFilter),x.push(A.anisotropy),x.push(A.internalFormat),x.push(A.format),x.push(A.type),x.push(A.generateMipmaps),x.push(A.premultiplyAlpha),x.push(A.flipY),x.push(A.unpackAlignment),x.push(A.colorSpace),x.join()}function G(A,x){let B=n.get(A);if(A.isVideoTexture&&Be(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&B.__version!==A.version){let Y=A.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(B,A,x);return}}else A.isExternalTexture&&(B.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+x)}function z(A,x){let B=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&B.__version!==A.version){Z(B,A,x);return}t.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+x)}function X(A,x){let B=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&B.__version!==A.version){Z(B,A,x);return}t.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+x)}function k(A,x){let B=n.get(A);if(A.version>0&&B.__version!==A.version){$(B,A,x);return}t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+x)}let Q={[_i]:i.REPEAT,[Jn]:i.CLAMP_TO_EDGE,[Hs]:i.MIRRORED_REPEAT},le={[Ot]:i.NEAREST,[Yc]:i.NEAREST_MIPMAP_NEAREST,[jr]:i.NEAREST_MIPMAP_LINEAR,[qt]:i.LINEAR,[xo]:i.LINEAR_MIPMAP_NEAREST,[ei]:i.LINEAR_MIPMAP_LINEAR},de={[Qc]:i.NEVER,[rh]:i.ALWAYS,[jc]:i.LESS,[ol]:i.LEQUAL,[eh]:i.EQUAL,[ih]:i.GEQUAL,[th]:i.GREATER,[nh]:i.NOTEQUAL};function Ee(A,x){if(x.type===cn&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===qt||x.magFilter===xo||x.magFilter===jr||x.magFilter===ei||x.minFilter===qt||x.minFilter===xo||x.minFilter===jr||x.minFilter===ei)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,Q[x.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,Q[x.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,Q[x.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,le[x.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,le[x.minFilter]),x.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,de[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Ot||x.minFilter!==jr&&x.minFilter!==ei||x.type===cn&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let B=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,r.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function He(A,x){let B=!1;A.__webglInit===void 0&&(A.__webglInit=!0,x.addEventListener("dispose",T));let Y=x.source,K=d.get(Y);K===void 0&&(K={},d.set(Y,K));let q=W(x);if(q!==A.__cacheKey){K[q]===void 0&&(K[q]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,B=!0),K[q].usedTimes++;let be=K[A.__cacheKey];be!==void 0&&(K[A.__cacheKey].usedTimes--,be.usedTimes===0&&S(x)),A.__cacheKey=q,A.__webglTexture=K[q].texture}return B}function Ze(A,x,B){return Math.floor(Math.floor(A/B)/x)}function Ne(A,x,B,Y){let q=A.updateRanges;if(q.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,B,Y,x.data);else{q.sort((te,he)=>te.start-he.start);let be=0;for(let te=1;te<q.length;te++){let he=q[be],Re=q[te],Se=he.start+he.count,ae=Ze(Re.start,x.width,4),Fe=Ze(he.start,x.width,4);Re.start<=Se+1&&ae===Fe&&Ze(Re.start+Re.count-1,x.width,4)===ae?he.count=Math.max(he.count,Re.start+Re.count-he.start):(++be,q[be]=Re)}q.length=be+1;let ie=i.getParameter(i.UNPACK_ROW_LENGTH),xe=i.getParameter(i.UNPACK_SKIP_PIXELS),Me=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let te=0,he=q.length;te<he;te++){let Re=q[te],Se=Math.floor(Re.start/4),ae=Math.ceil(Re.count/4),Fe=Se%x.width,D=Math.floor(Se/x.width),ne=ae,re=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Fe),i.pixelStorei(i.UNPACK_SKIP_ROWS,D),t.texSubImage2D(i.TEXTURE_2D,0,Fe,D,ne,re,B,Y,x.data)}A.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ie),i.pixelStorei(i.UNPACK_SKIP_PIXELS,xe),i.pixelStorei(i.UNPACK_SKIP_ROWS,Me)}}function Z(A,x,B){let Y=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(Y=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(Y=i.TEXTURE_3D);let K=He(A,x),q=x.source;t.bindTexture(Y,A.__webglTexture,i.TEXTURE0+B);let be=n.get(q);if(q.version!==be.__version||K===!0){t.activeTexture(i.TEXTURE0+B);let ie=Xe.getPrimaries(Xe.workingColorSpace),xe=x.colorSpace===On?null:Xe.getPrimaries(x.colorSpace),Me=x.colorSpace===On||ie===xe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me);let te=v(x.image,!1,r.maxTextureSize);te=Mt(x,te);let he=s.convert(x.format,x.colorSpace),Re=s.convert(x.type),Se=b(x.internalFormat,he,Re,x.colorSpace,x.isVideoTexture);Ee(Y,x);let ae,Fe=x.mipmaps,D=x.isVideoTexture!==!0,ne=be.__version===void 0||K===!0,re=q.dataReady,pe=E(x,te);if(x.isDepthTexture)Se=_(x.format===ar,x.type),ne&&(D?t.texStorage2D(i.TEXTURE_2D,1,Se,te.width,te.height):t.texImage2D(i.TEXTURE_2D,0,Se,te.width,te.height,0,he,Re,null));else if(x.isDataTexture)if(Fe.length>0){D&&ne&&t.texStorage2D(i.TEXTURE_2D,pe,Se,Fe[0].width,Fe[0].height);for(let j=0,J=Fe.length;j<J;j++)ae=Fe[j],D?re&&t.texSubImage2D(i.TEXTURE_2D,j,0,0,ae.width,ae.height,he,Re,ae.data):t.texImage2D(i.TEXTURE_2D,j,Se,ae.width,ae.height,0,he,Re,ae.data);x.generateMipmaps=!1}else D?(ne&&t.texStorage2D(i.TEXTURE_2D,pe,Se,te.width,te.height),re&&Ne(x,te,he,Re)):t.texImage2D(i.TEXTURE_2D,0,Se,te.width,te.height,0,he,Re,te.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){D&&ne&&t.texStorage3D(i.TEXTURE_2D_ARRAY,pe,Se,Fe[0].width,Fe[0].height,te.depth);for(let j=0,J=Fe.length;j<J;j++)if(ae=Fe[j],x.format!==jt)if(he!==null)if(D){if(re)if(x.layerUpdates.size>0){let ge=dl(ae.width,ae.height,x.format,x.type);for(let De of x.layerUpdates){let nt=ae.data.subarray(De*ge/ae.data.BYTES_PER_ELEMENT,(De+1)*ge/ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,De,ae.width,ae.height,1,he,nt)}x.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,ae.width,ae.height,te.depth,he,ae.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,j,Se,ae.width,ae.height,te.depth,0,ae.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else D?re&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,ae.width,ae.height,te.depth,he,Re,ae.data):t.texImage3D(i.TEXTURE_2D_ARRAY,j,Se,ae.width,ae.height,te.depth,0,he,Re,ae.data)}else{D&&ne&&t.texStorage2D(i.TEXTURE_2D,pe,Se,Fe[0].width,Fe[0].height);for(let j=0,J=Fe.length;j<J;j++)ae=Fe[j],x.format!==jt?he!==null?D?re&&t.compressedTexSubImage2D(i.TEXTURE_2D,j,0,0,ae.width,ae.height,he,ae.data):t.compressedTexImage2D(i.TEXTURE_2D,j,Se,ae.width,ae.height,0,ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):D?re&&t.texSubImage2D(i.TEXTURE_2D,j,0,0,ae.width,ae.height,he,Re,ae.data):t.texImage2D(i.TEXTURE_2D,j,Se,ae.width,ae.height,0,he,Re,ae.data)}else if(x.isDataArrayTexture)if(D){if(ne&&t.texStorage3D(i.TEXTURE_2D_ARRAY,pe,Se,te.width,te.height,te.depth),re)if(x.layerUpdates.size>0){let j=dl(te.width,te.height,x.format,x.type);for(let J of x.layerUpdates){let ge=te.data.subarray(J*j/te.data.BYTES_PER_ELEMENT,(J+1)*j/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,J,te.width,te.height,1,he,Re,ge)}x.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,he,Re,te.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Se,te.width,te.height,te.depth,0,he,Re,te.data);else if(x.isData3DTexture)D?(ne&&t.texStorage3D(i.TEXTURE_3D,pe,Se,te.width,te.height,te.depth),re&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,he,Re,te.data)):t.texImage3D(i.TEXTURE_3D,0,Se,te.width,te.height,te.depth,0,he,Re,te.data);else if(x.isFramebufferTexture){if(ne)if(D)t.texStorage2D(i.TEXTURE_2D,pe,Se,te.width,te.height);else{let j=te.width,J=te.height;for(let ge=0;ge<pe;ge++)t.texImage2D(i.TEXTURE_2D,ge,Se,j,J,0,he,Re,null),j>>=1,J>>=1}}else if(Fe.length>0){if(D&&ne){let j=pt(Fe[0]);t.texStorage2D(i.TEXTURE_2D,pe,Se,j.width,j.height)}for(let j=0,J=Fe.length;j<J;j++)ae=Fe[j],D?re&&t.texSubImage2D(i.TEXTURE_2D,j,0,0,he,Re,ae):t.texImage2D(i.TEXTURE_2D,j,Se,he,Re,ae);x.generateMipmaps=!1}else if(D){if(ne){let j=pt(te);t.texStorage2D(i.TEXTURE_2D,pe,Se,j.width,j.height)}re&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,he,Re,te)}else t.texImage2D(i.TEXTURE_2D,0,Se,he,Re,te);m(x)&&f(Y),be.__version=q.version,x.onUpdate&&x.onUpdate(x)}A.__version=x.version}function $(A,x,B){if(x.image.length!==6)return;let Y=He(A,x),K=x.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+B);let q=n.get(K);if(K.version!==q.__version||Y===!0){t.activeTexture(i.TEXTURE0+B);let be=Xe.getPrimaries(Xe.workingColorSpace),ie=x.colorSpace===On?null:Xe.getPrimaries(x.colorSpace),xe=x.colorSpace===On||be===ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,xe);let Me=x.isCompressedTexture||x.image[0].isCompressedTexture,te=x.image[0]&&x.image[0].isDataTexture,he=[];for(let J=0;J<6;J++)!Me&&!te?he[J]=v(x.image[J],!0,r.maxCubemapSize):he[J]=te?x.image[J].image:x.image[J],he[J]=Mt(x,he[J]);let Re=he[0],Se=s.convert(x.format,x.colorSpace),ae=s.convert(x.type),Fe=b(x.internalFormat,Se,ae,x.colorSpace),D=x.isVideoTexture!==!0,ne=q.__version===void 0||Y===!0,re=K.dataReady,pe=E(x,Re);Ee(i.TEXTURE_CUBE_MAP,x);let j;if(Me){D&&ne&&t.texStorage2D(i.TEXTURE_CUBE_MAP,pe,Fe,Re.width,Re.height);for(let J=0;J<6;J++){j=he[J].mipmaps;for(let ge=0;ge<j.length;ge++){let De=j[ge];x.format!==jt?Se!==null?D?re&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ge,0,0,De.width,De.height,Se,De.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ge,Fe,De.width,De.height,0,De.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ge,0,0,De.width,De.height,Se,ae,De.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ge,Fe,De.width,De.height,0,Se,ae,De.data)}}}else{if(j=x.mipmaps,D&&ne){j.length>0&&pe++;let J=pt(he[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,pe,Fe,J.width,J.height)}for(let J=0;J<6;J++)if(te){D?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,he[J].width,he[J].height,Se,ae,he[J].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Fe,he[J].width,he[J].height,0,Se,ae,he[J].data);for(let ge=0;ge<j.length;ge++){let nt=j[ge].image[J].image;D?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ge+1,0,0,nt.width,nt.height,Se,ae,nt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ge+1,Fe,nt.width,nt.height,0,Se,ae,nt.data)}}else{D?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Se,ae,he[J]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Fe,Se,ae,he[J]);for(let ge=0;ge<j.length;ge++){let De=j[ge];D?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ge+1,0,0,Se,ae,De.image[J]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ge+1,Fe,Se,ae,De.image[J])}}}m(x)&&f(i.TEXTURE_CUBE_MAP),q.__version=K.version,x.onUpdate&&x.onUpdate(x)}A.__version=x.version}function fe(A,x,B,Y,K,q){let be=s.convert(B.format,B.colorSpace),ie=s.convert(B.type),xe=b(B.internalFormat,be,ie,B.colorSpace),Me=n.get(x),te=n.get(B);if(te.__renderTarget=x,!Me.__hasExternalTextures){let he=Math.max(1,x.width>>q),Re=Math.max(1,x.height>>q);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?t.texImage3D(K,q,xe,he,Re,x.depth,0,be,ie,null):t.texImage2D(K,q,xe,he,Re,0,be,ie,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),_e(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,K,te.__webglTexture,0,at(x)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Y,K,te.__webglTexture,q),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ce(A,x,B){if(i.bindRenderbuffer(i.RENDERBUFFER,A),x.depthBuffer){let Y=x.depthTexture,K=Y&&Y.isDepthTexture?Y.type:null,q=_(x.stencilBuffer,K),be=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=at(x);_e(x)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ie,q,x.width,x.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,ie,q,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,q,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,be,i.RENDERBUFFER,A)}else{let Y=x.textures;for(let K=0;K<Y.length;K++){let q=Y[K],be=s.convert(q.format,q.colorSpace),ie=s.convert(q.type),xe=b(q.internalFormat,be,ie,q.colorSpace),Me=at(x);B&&_e(x)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Me,xe,x.width,x.height):_e(x)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Me,xe,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,xe,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ye(A,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Y=n.get(x.depthTexture);Y.__renderTarget=x,(!Y.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),G(x.depthTexture,0);let K=Y.__webglTexture,q=at(x);if(x.depthTexture.format===$i)_e(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0);else if(x.depthTexture.format===ar)_e(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function ke(A){let x=n.get(A),B=A.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==A.depthTexture){let Y=A.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),Y){let K=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,Y.removeEventListener("dispose",K)};Y.addEventListener("dispose",K),x.__depthDisposeCallback=K}x.__boundDepthTexture=Y}if(A.depthTexture&&!x.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");let Y=A.texture.mipmaps;Y&&Y.length>0?ye(x.__webglFramebuffer[0],A):ye(x.__webglFramebuffer,A)}else if(B){x.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[Y]),x.__webglDepthbuffer[Y]===void 0)x.__webglDepthbuffer[Y]=i.createRenderbuffer(),Ce(x.__webglDepthbuffer[Y],A,!1);else{let K=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=x.__webglDepthbuffer[Y];i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,q)}}else{let Y=A.texture.mipmaps;if(Y&&Y.length>0?t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),Ce(x.__webglDepthbuffer,A,!1);else{let K=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,q)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function vt(A,x,B){let Y=n.get(A);x!==void 0&&fe(Y.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&ke(A)}function I(A){let x=A.texture,B=n.get(A),Y=n.get(x);A.addEventListener("dispose",C);let K=A.textures,q=A.isWebGLCubeRenderTarget===!0,be=K.length>1;if(be||(Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture()),Y.__version=x.version,o.memory.textures++),q){B.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(x.mipmaps&&x.mipmaps.length>0){B.__webglFramebuffer[ie]=[];for(let xe=0;xe<x.mipmaps.length;xe++)B.__webglFramebuffer[ie][xe]=i.createFramebuffer()}else B.__webglFramebuffer[ie]=i.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){B.__webglFramebuffer=[];for(let ie=0;ie<x.mipmaps.length;ie++)B.__webglFramebuffer[ie]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(be)for(let ie=0,xe=K.length;ie<xe;ie++){let Me=n.get(K[ie]);Me.__webglTexture===void 0&&(Me.__webglTexture=i.createTexture(),o.memory.textures++)}if(A.samples>0&&_e(A)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let ie=0;ie<K.length;ie++){let xe=K[ie];B.__webglColorRenderbuffer[ie]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[ie]);let Me=s.convert(xe.format,xe.colorSpace),te=s.convert(xe.type),he=b(xe.internalFormat,Me,te,xe.colorSpace,A.isXRRenderTarget===!0),Re=at(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Re,he,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ie,i.RENDERBUFFER,B.__webglColorRenderbuffer[ie])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),Ce(B.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(q){t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture),Ee(i.TEXTURE_CUBE_MAP,x);for(let ie=0;ie<6;ie++)if(x.mipmaps&&x.mipmaps.length>0)for(let xe=0;xe<x.mipmaps.length;xe++)fe(B.__webglFramebuffer[ie][xe],A,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,xe);else fe(B.__webglFramebuffer[ie],A,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);m(x)&&f(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(be){for(let ie=0,xe=K.length;ie<xe;ie++){let Me=K[ie],te=n.get(Me),he=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(he=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(he,te.__webglTexture),Ee(he,Me),fe(B.__webglFramebuffer,A,Me,i.COLOR_ATTACHMENT0+ie,he,0),m(Me)&&f(he)}t.unbindTexture()}else{let ie=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ie=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ie,Y.__webglTexture),Ee(ie,x),x.mipmaps&&x.mipmaps.length>0)for(let xe=0;xe<x.mipmaps.length;xe++)fe(B.__webglFramebuffer[xe],A,x,i.COLOR_ATTACHMENT0,ie,xe);else fe(B.__webglFramebuffer,A,x,i.COLOR_ATTACHMENT0,ie,0);m(x)&&f(ie),t.unbindTexture()}A.depthBuffer&&ke(A)}function ot(A){let x=A.textures;for(let B=0,Y=x.length;B<Y;B++){let K=x[B];if(m(K)){let q=w(A),be=n.get(K).__webglTexture;t.bindTexture(q,be),f(q),t.unbindTexture()}}}let Le=[],Ie=[];function ve(A){if(A.samples>0){if(_e(A)===!1){let x=A.textures,B=A.width,Y=A.height,K=i.COLOR_BUFFER_BIT,q=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=n.get(A),ie=x.length>1;if(ie)for(let Me=0;Me<x.length;Me++)t.bindFramebuffer(i.FRAMEBUFFER,be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,be.__webglMultisampledFramebuffer);let xe=A.texture.mipmaps;xe&&xe.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let Me=0;Me<x.length;Me++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),ie){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,be.__webglColorRenderbuffer[Me]);let te=n.get(x[Me]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,te,0)}i.blitFramebuffer(0,0,B,Y,0,0,B,Y,K,i.NEAREST),c===!0&&(Le.length=0,Ie.length=0,Le.push(i.COLOR_ATTACHMENT0+Me),A.depthBuffer&&A.resolveDepthBuffer===!1&&(Le.push(q),Ie.push(q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Ie)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Le))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ie)for(let Me=0;Me<x.length;Me++){t.bindFramebuffer(i.FRAMEBUFFER,be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,be.__webglColorRenderbuffer[Me]);let te=n.get(x[Me]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.TEXTURE_2D,te,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&c){let x=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function at(A){return Math.min(r.maxSamples,A.samples)}function _e(A){let x=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Be(A){let x=o.render.frame;u.get(A)!==x&&(u.set(A,x),A.update())}function Mt(A,x){let B=A.colorSpace,Y=A.format,K=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||B!==xi&&B!==On&&(Xe.getTransfer(B)===Ke?(Y!==jt||K!==yn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),x}function pt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=F,this.resetTextureUnits=L,this.setTexture2D=G,this.setTexture2DArray=z,this.setTexture3D=X,this.setTextureCube=k,this.rebindTextures=vt,this.setupRenderTarget=I,this.updateRenderTargetMipmap=ot,this.updateMultisampleRenderTarget=ve,this.setupDepthRenderbuffer=ke,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=_e}function s5(i,e){function t(n,r=On){let s,o=Xe.getTransfer(r);if(n===yn)return i.UNSIGNED_BYTE;if(n===Mo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===So)return i.UNSIGNED_SHORT_5_5_5_1;if(n===tl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===nl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ja)return i.BYTE;if(n===el)return i.SHORT;if(n===ti)return i.UNSIGNED_SHORT;if(n===yo)return i.INT;if(n===ni)return i.UNSIGNED_INT;if(n===cn)return i.FLOAT;if(n===sr)return i.HALF_FLOAT;if(n===il)return i.ALPHA;if(n===rl)return i.RGB;if(n===jt)return i.RGBA;if(n===$i)return i.DEPTH_COMPONENT;if(n===ar)return i.DEPTH_STENCIL;if(n===Ti)return i.RED;if(n===lr)return i.RED_INTEGER;if(n===sl)return i.RG;if(n===bo)return i.RG_INTEGER;if(n===wo)return i.RGBA_INTEGER;if(n===es||n===ts||n===ns||n===is)if(o===Ke)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===es)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ts)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ns)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===is)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===es)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ts)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ns)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===is)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===To||n===Eo||n===Ao||n===Co)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===To)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Eo)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ao)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Co)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ro||n===Io||n===Po)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Ro||n===Io)return o===Ke?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Po)return o===Ke?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Do||n===Lo||n===Uo||n===No||n===Fo||n===Oo||n===Bo||n===zo||n===ko||n===Vo||n===Ho||n===Go||n===Wo||n===Xo)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Do)return o===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Lo)return o===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Uo)return o===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===No)return o===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Fo)return o===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Oo)return o===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Bo)return o===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===zo)return o===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ko)return o===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Vo)return o===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ho)return o===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Go)return o===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Wo)return o===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Xo)return o===Ke?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===qo||n===Yo||n===Zo)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===qo)return o===Ke?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Yo)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Zo)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Jo||n===$o||n===Ko||n===Qo)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Jo)return s.COMPRESSED_RED_RGTC1_EXT;if(n===$o)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ko)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Qo)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===or?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}function c5(i,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,hl(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function r(m,f,w,b,_){f.isMeshBasicMaterial||f.isMeshLambertMaterial?s(m,f):f.isMeshToonMaterial?(s(m,f),h(m,f)):f.isMeshPhongMaterial?(s(m,f),u(m,f)):f.isMeshStandardMaterial?(s(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,_)):f.isMeshMatcapMaterial?(s(m,f),g(m,f)):f.isMeshDepthMaterial?s(m,f):f.isMeshDistanceMaterial?(s(m,f),v(m,f)):f.isMeshNormalMaterial?s(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?c(m,f,w,b):f.isSpriteMaterial?l(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Tt&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Tt&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let w=e.get(f),b=w.envMap,_=w.envMapRotation;b&&(m.envMap.value=b,Ci.copy(_),Ci.x*=-1,Ci.y*=-1,Ci.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Ci.y*=-1,Ci.z*=-1),m.envMapRotation.value.setFromMatrix4(l5.makeRotationFromEuler(Ci)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function c(m,f,w,b){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*w,m.scale.value=b*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function l(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function u(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function h(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,w){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Tt&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function v(m,f){let w=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function h5(i,e,t,n){let r={},s={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(w,b){let _=b.program;n.uniformBlockBinding(w,_)}function l(w,b){let _=r[w.id];_===void 0&&(g(w),_=u(w),r[w.id]=_,w.addEventListener("dispose",m));let E=b.program;n.updateUBOMapping(w,E);let T=e.render.frame;s[w.id]!==T&&(d(w),s[w.id]=T)}function u(w){let b=h();w.__bindingPointIndex=b;let _=i.createBuffer(),E=w.__size,T=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,E,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,_),_}function h(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(w){let b=r[w.id],_=w.uniforms,E=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let T=0,C=_.length;T<C;T++){let P=Array.isArray(_[T])?_[T]:[_[T]];for(let S=0,y=P.length;S<y;S++){let R=P[S];if(p(R,T,S,E)===!0){let L=R.__offset,F=Array.isArray(R.value)?R.value:[R.value],W=0;for(let G=0;G<F.length;G++){let z=F[G],X=v(z);typeof z=="number"||typeof z=="boolean"?(R.__data[0]=z,i.bufferSubData(i.UNIFORM_BUFFER,L+W,R.__data)):z.isMatrix3?(R.__data[0]=z.elements[0],R.__data[1]=z.elements[1],R.__data[2]=z.elements[2],R.__data[3]=0,R.__data[4]=z.elements[3],R.__data[5]=z.elements[4],R.__data[6]=z.elements[5],R.__data[7]=0,R.__data[8]=z.elements[6],R.__data[9]=z.elements[7],R.__data[10]=z.elements[8],R.__data[11]=0):(z.toArray(R.__data,W),W+=X.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,L,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(w,b,_,E){let T=w.value,C=b+"_"+_;if(E[C]===void 0)return typeof T=="number"||typeof T=="boolean"?E[C]=T:E[C]=T.clone(),!0;{let P=E[C];if(typeof T=="number"||typeof T=="boolean"){if(P!==T)return E[C]=T,!0}else if(P.equals(T)===!1)return P.copy(T),!0}return!1}function g(w){let b=w.uniforms,_=0,E=16;for(let C=0,P=b.length;C<P;C++){let S=Array.isArray(b[C])?b[C]:[b[C]];for(let y=0,R=S.length;y<R;y++){let L=S[y],F=Array.isArray(L.value)?L.value:[L.value];for(let W=0,G=F.length;W<G;W++){let z=F[W],X=v(z),k=_%E,Q=k%X.boundary,le=k+Q;_+=Q,le!==0&&E-le<X.storage&&(_+=E-le),L.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=_,_+=X.storage}}}let T=_%E;return T>0&&(_+=E-T),w.__size=_,w.__cache={},this}function v(w){let b={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(b.boundary=4,b.storage=4):w.isVector2?(b.boundary=8,b.storage=8):w.isVector3||w.isColor?(b.boundary=16,b.storage=12):w.isVector4?(b.boundary=16,b.storage=16):w.isMatrix3?(b.boundary=48,b.storage=48):w.isMatrix4?(b.boundary=64,b.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),b}function m(w){let b=w.target;b.removeEventListener("dispose",m);let _=o.indexOf(b.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(r[b.id]),delete r[b.id],delete s[b.id]}function f(){for(let w in r)i.deleteBuffer(r[w]);o=[],r={},s={}}return{bind:c,update:l,dispose:f}}var Bf,zf,kf,Vf,Hf,Gf,Wf,Xf,qf,Yf,Zf,Jf,$f,Kf,Qf,jf,e0,t0,n0,i0,r0,s0,o0,a0,l0,c0,h0,u0,f0,d0,p0,m0,g0,v0,_0,x0,y0,M0,S0,b0,w0,T0,E0,A0,C0,R0,I0,P0,D0,L0,U0,N0,F0,O0,B0,z0,k0,V0,H0,G0,W0,X0,q0,Y0,Z0,J0,$0,K0,Q0,j0,ed,td,nd,id,rd,sd,od,ad,ld,cd,hd,ud,fd,dd,pd,md,gd,vd,_d,xd,yd,Md,Sd,bd,wd,Td,Ed,Ad,Cd,Rd,Id,Pd,Dd,Ld,Ud,Nd,Fd,Od,Bd,zd,kd,Vd,Hd,Gd,Wd,Xd,qd,Yd,Zd,Jd,$d,Kd,Qd,jd,ep,tp,np,ip,rp,sp,op,ap,lp,cp,hp,up,fp,dp,pp,mp,gp,ze,se,Sn,jo,Ai,vp,ur,hh,Ii,ml,uh,gl,vl,_l,xl,Ri,hr,fh,wp,na,Uh,gh,Nh,Fh,Oh,vh,_h,xh,yh,Mh,Ml,Sl,bl,yl,fr,M1,S1,wh,ta,P1,D1,U1,H1,Tl,El,J1,j1,e5,n5,o5,a5,Al,Cl,Ci,l5,ia,Bn=bt(()=>{pl();pl();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */Bf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,zf=`#ifdef USE_ALPHAHASH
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
#endif`,kf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Vf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Hf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Gf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Wf=`#ifdef USE_AOMAP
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
#endif`,Xf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,qf=`#ifdef USE_BATCHING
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
#endif`,Yf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Zf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Jf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$f=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Kf=`#ifdef USE_IRIDESCENCE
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
#endif`,Qf=`#ifdef USE_BUMPMAP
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
#endif`,jf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,e0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,t0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,n0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,i0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,r0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,s0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,o0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,a0=`#define PI 3.141592653589793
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
} // validated`,l0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,c0=`vec3 transformedNormal = objectNormal;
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
#endif`,h0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,u0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,f0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,d0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,p0="gl_FragColor = linearToOutputTexel( gl_FragColor );",m0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,g0=`#ifdef USE_ENVMAP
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
#endif`,v0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,_0=`#ifdef USE_ENVMAP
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
#endif`,x0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,y0=`#ifdef USE_ENVMAP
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
#endif`,M0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,S0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,b0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,w0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,T0=`#ifdef USE_GRADIENTMAP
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
}`,E0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,A0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,C0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,R0=`uniform bool receiveShadow;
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
#endif`,I0=`#ifdef USE_ENVMAP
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
#endif`,P0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,D0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,L0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,U0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,N0=`PhysicalMaterial material;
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
#endif`,F0=`struct PhysicalMaterial {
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
}`,O0=`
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
#endif`,B0=`#if defined( RE_IndirectDiffuse )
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
#endif`,z0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,k0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,V0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,H0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,G0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,W0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,X0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,q0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Y0=`#if defined( USE_POINTS_UV )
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
#endif`,Z0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,J0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,K0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Q0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,j0=`#ifdef USE_MORPHTARGETS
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
#endif`,ed=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,td=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,nd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,id=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,od=`#ifdef USE_NORMALMAP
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
#endif`,ad=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ld=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,cd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,hd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ud=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,fd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,dd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,pd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,md=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,gd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,vd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_d=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,xd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Md=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Sd=`float getShadowMask() {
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
}`,bd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,wd=`#ifdef USE_SKINNING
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
#endif`,Td=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ed=`#ifdef USE_SKINNING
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
#endif`,Ad=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Cd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Rd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Id=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Pd=`#ifdef USE_TRANSMISSION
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
#endif`,Dd=`#ifdef USE_TRANSMISSION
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
#endif`,Ld=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ud=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fd=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Od=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Bd=`uniform sampler2D t2D;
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
}`,zd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kd=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Vd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hd=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gd=`#include <common>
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
}`,Wd=`#if DEPTH_PACKING == 3200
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
}`,Xd=`#define DISTANCE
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
}`,qd=`#define DISTANCE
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
}`,Yd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Zd=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jd=`uniform float scale;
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
}`,$d=`uniform vec3 diffuse;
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
}`,Kd=`#include <common>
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
}`,Qd=`uniform vec3 diffuse;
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
}`,jd=`#define LAMBERT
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
}`,ep=`#define LAMBERT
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
}`,tp=`#define MATCAP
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
}`,np=`#define MATCAP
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
}`,ip=`#define NORMAL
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
}`,rp=`#define NORMAL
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
}`,sp=`#define PHONG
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
}`,op=`#define PHONG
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
}`,ap=`#define STANDARD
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
}`,lp=`#define STANDARD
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
}`,cp=`#define TOON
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
}`,hp=`#define TOON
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
}`,up=`uniform float size;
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
}`,fp=`uniform vec3 diffuse;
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
}`,dp=`#include <common>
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
}`,pp=`uniform vec3 color;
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
}`,mp=`uniform float rotation;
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
}`,gp=`uniform vec3 diffuse;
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
}`,ze={alphahash_fragment:Bf,alphahash_pars_fragment:zf,alphamap_fragment:kf,alphamap_pars_fragment:Vf,alphatest_fragment:Hf,alphatest_pars_fragment:Gf,aomap_fragment:Wf,aomap_pars_fragment:Xf,batching_pars_vertex:qf,batching_vertex:Yf,begin_vertex:Zf,beginnormal_vertex:Jf,bsdfs:$f,iridescence_fragment:Kf,bumpmap_pars_fragment:Qf,clipping_planes_fragment:jf,clipping_planes_pars_fragment:e0,clipping_planes_pars_vertex:t0,clipping_planes_vertex:n0,color_fragment:i0,color_pars_fragment:r0,color_pars_vertex:s0,color_vertex:o0,common:a0,cube_uv_reflection_fragment:l0,defaultnormal_vertex:c0,displacementmap_pars_vertex:h0,displacementmap_vertex:u0,emissivemap_fragment:f0,emissivemap_pars_fragment:d0,colorspace_fragment:p0,colorspace_pars_fragment:m0,envmap_fragment:g0,envmap_common_pars_fragment:v0,envmap_pars_fragment:_0,envmap_pars_vertex:x0,envmap_physical_pars_fragment:I0,envmap_vertex:y0,fog_vertex:M0,fog_pars_vertex:S0,fog_fragment:b0,fog_pars_fragment:w0,gradientmap_pars_fragment:T0,lightmap_pars_fragment:E0,lights_lambert_fragment:A0,lights_lambert_pars_fragment:C0,lights_pars_begin:R0,lights_toon_fragment:P0,lights_toon_pars_fragment:D0,lights_phong_fragment:L0,lights_phong_pars_fragment:U0,lights_physical_fragment:N0,lights_physical_pars_fragment:F0,lights_fragment_begin:O0,lights_fragment_maps:B0,lights_fragment_end:z0,logdepthbuf_fragment:k0,logdepthbuf_pars_fragment:V0,logdepthbuf_pars_vertex:H0,logdepthbuf_vertex:G0,map_fragment:W0,map_pars_fragment:X0,map_particle_fragment:q0,map_particle_pars_fragment:Y0,metalnessmap_fragment:Z0,metalnessmap_pars_fragment:J0,morphinstance_vertex:$0,morphcolor_vertex:K0,morphnormal_vertex:Q0,morphtarget_pars_vertex:j0,morphtarget_vertex:ed,normal_fragment_begin:td,normal_fragment_maps:nd,normal_pars_fragment:id,normal_pars_vertex:rd,normal_vertex:sd,normalmap_pars_fragment:od,clearcoat_normal_fragment_begin:ad,clearcoat_normal_fragment_maps:ld,clearcoat_pars_fragment:cd,iridescence_pars_fragment:hd,opaque_fragment:ud,packing:fd,premultiplied_alpha_fragment:dd,project_vertex:pd,dithering_fragment:md,dithering_pars_fragment:gd,roughnessmap_fragment:vd,roughnessmap_pars_fragment:_d,shadowmap_pars_fragment:xd,shadowmap_pars_vertex:yd,shadowmap_vertex:Md,shadowmask_pars_fragment:Sd,skinbase_vertex:bd,skinning_pars_vertex:wd,skinning_vertex:Td,skinnormal_vertex:Ed,specularmap_fragment:Ad,specularmap_pars_fragment:Cd,tonemapping_fragment:Rd,tonemapping_pars_fragment:Id,transmission_fragment:Pd,transmission_pars_fragment:Dd,uv_pars_fragment:Ld,uv_pars_vertex:Ud,uv_vertex:Nd,worldpos_vertex:Fd,background_vert:Od,background_frag:Bd,backgroundCube_vert:zd,backgroundCube_frag:kd,cube_vert:Vd,cube_frag:Hd,depth_vert:Gd,depth_frag:Wd,distanceRGBA_vert:Xd,distanceRGBA_frag:qd,equirect_vert:Yd,equirect_frag:Zd,linedashed_vert:Jd,linedashed_frag:$d,meshbasic_vert:Kd,meshbasic_frag:Qd,meshlambert_vert:jd,meshlambert_frag:ep,meshmatcap_vert:tp,meshmatcap_frag:np,meshnormal_vert:ip,meshnormal_frag:rp,meshphong_vert:sp,meshphong_frag:op,meshphysical_vert:ap,meshphysical_frag:lp,meshtoon_vert:cp,meshtoon_frag:hp,points_vert:up,points_frag:fp,shadow_vert:dp,shadow_frag:pp,sprite_vert:mp,sprite_frag:gp},se={common:{diffuse:{value:new We(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ue}},envmap:{envMap:{value:null},envMapRotation:{value:new Ue},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ue},normalScale:{value:new Oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new We(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new We(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0},uvTransform:{value:new Ue}},sprite:{diffuse:{value:new We(16777215)},opacity:{value:1},center:{value:new Oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}}},Sn={basic:{uniforms:Dt([se.common,se.specularmap,se.envmap,se.aomap,se.lightmap,se.fog]),vertexShader:ze.meshbasic_vert,fragmentShader:ze.meshbasic_frag},lambert:{uniforms:Dt([se.common,se.specularmap,se.envmap,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.fog,se.lights,{emissive:{value:new We(0)}}]),vertexShader:ze.meshlambert_vert,fragmentShader:ze.meshlambert_frag},phong:{uniforms:Dt([se.common,se.specularmap,se.envmap,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.fog,se.lights,{emissive:{value:new We(0)},specular:{value:new We(1118481)},shininess:{value:30}}]),vertexShader:ze.meshphong_vert,fragmentShader:ze.meshphong_frag},standard:{uniforms:Dt([se.common,se.envmap,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.roughnessmap,se.metalnessmap,se.fog,se.lights,{emissive:{value:new We(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag},toon:{uniforms:Dt([se.common,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.gradientmap,se.fog,se.lights,{emissive:{value:new We(0)}}]),vertexShader:ze.meshtoon_vert,fragmentShader:ze.meshtoon_frag},matcap:{uniforms:Dt([se.common,se.bumpmap,se.normalmap,se.displacementmap,se.fog,{matcap:{value:null}}]),vertexShader:ze.meshmatcap_vert,fragmentShader:ze.meshmatcap_frag},points:{uniforms:Dt([se.points,se.fog]),vertexShader:ze.points_vert,fragmentShader:ze.points_frag},dashed:{uniforms:Dt([se.common,se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ze.linedashed_vert,fragmentShader:ze.linedashed_frag},depth:{uniforms:Dt([se.common,se.displacementmap]),vertexShader:ze.depth_vert,fragmentShader:ze.depth_frag},normal:{uniforms:Dt([se.common,se.bumpmap,se.normalmap,se.displacementmap,{opacity:{value:1}}]),vertexShader:ze.meshnormal_vert,fragmentShader:ze.meshnormal_frag},sprite:{uniforms:Dt([se.sprite,se.fog]),vertexShader:ze.sprite_vert,fragmentShader:ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ze.background_vert,fragmentShader:ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ue}},vertexShader:ze.backgroundCube_vert,fragmentShader:ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ze.cube_vert,fragmentShader:ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ze.equirect_vert,fragmentShader:ze.equirect_frag},distanceRGBA:{uniforms:Dt([se.common,se.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ze.distanceRGBA_vert,fragmentShader:ze.distanceRGBA_frag},shadow:{uniforms:Dt([se.lights,se.fog,{color:{value:new We(0)},opacity:{value:1}}]),vertexShader:ze.shadow_vert,fragmentShader:ze.shadow_frag}};Sn.physical={uniforms:Dt([Sn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ue},clearcoatNormalScale:{value:new Oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ue},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ue},sheen:{value:0},sheenColor:{value:new We(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ue},transmissionSamplerSize:{value:new Oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ue},attenuationDistance:{value:0},attenuationColor:{value:new We(0)},specularColor:{value:new We(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ue},anisotropyVector:{value:new Oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ue}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag};jo={r:0,b:0,g:0},Ai=new vn,vp=new Qe;ur=4,hh=[.125,.215,.35,.446,.526,.582],Ii=20,ml=new rr,uh=new We,gl=null,vl=0,_l=0,xl=!1,Ri=(1+Math.sqrt(5))/2,hr=1/Ri,fh=[new O(-Ri,hr,0),new O(Ri,hr,0),new O(-hr,0,Ri),new O(hr,0,Ri),new O(0,Ri,-hr),new O(0,Ri,hr),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],wp=new O,na=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,s={}){let{size:o=256,position:a=wp}=s;gl=this._renderer.getRenderTarget(),vl=this._renderer.getActiveCubeFace(),_l=this._renderer.getActiveMipmapLevel(),xl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,r,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ph(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(gl,vl,_l),this._renderer.xr.enabled=xl,e.scissorTest=!1,ea(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===bi||e.mapping===wi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),gl=this._renderer.getRenderTarget(),vl=this._renderer.getActiveCubeFace(),_l=this._renderer.getActiveMipmapLevel(),xl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:qt,minFilter:qt,generateMipmaps:!1,type:sr,format:jt,colorSpace:xi,depthBuffer:!1},r=dh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=dh(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Tp(s)),this._blurMaterial=Ep(s,e,t)}return r}_compileMaterial(e){let t=new ft(this._lodPlanes[0],e);this._renderer.compile(t,ml)}_sceneToCubeUV(e,t,n,r,s){let c=new It(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,p=h.toneMapping;h.getClearColor(uh),h.toneMapping=Fn,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(r),h.clearDepth(),h.setRenderTarget(null));let v=new Fr({name:"PMREM.Background",side:Tt,depthWrite:!1,depthTest:!1}),m=new ft(new tr,v),f=!1,w=e.background;w?w.isColor&&(v.color.copy(w),e.background=null,f=!0):(v.color.copy(uh),f=!0);for(let b=0;b<6;b++){let _=b%3;_===0?(c.up.set(0,l[b],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+u[b],s.y,s.z)):_===1?(c.up.set(0,0,l[b]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+u[b],s.z)):(c.up.set(0,l[b],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+u[b]));let E=this._cubeSize;ea(r,_*E,b>2?E:0,E,E),h.setRenderTarget(r),f&&h.render(m,c),h.render(e,c)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=p,h.autoClear=d,e.background=w}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===bi||e.mapping===wi;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=mh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ph());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new ft(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let c=this._cubeSize;ea(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,ml)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=fh[(r-s-1)%fh.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new ft(this._lodPlanes[r],l),d=l.uniforms,p=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*Ii-1),v=s/g,m=isFinite(s)?1+Math.floor(u*v):Ii;m>Ii&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ii}`);let f=[],w=0;for(let C=0;C<Ii;++C){let P=C/v,S=Math.exp(-P*P/2);f.push(S),C===0?w+=S:C<m&&(w+=2*S)}for(let C=0;C<f.length;C++)f[C]=f[C]/w;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:b}=this;d.dTheta.value=g,d.mipInt.value=b-n;let _=this._sizeLods[r],E=3*_*(r>b-ur?r-b+ur:0),T=4*(this._cubeSize-_);ea(t,E,T,3*_,2*_),c.setRenderTarget(t),c.render(h,ml)}};Uh=new Pt,gh=new Mi(1,1),Nh=new Lr,Fh=new qs,Oh=new kr,vh=[],_h=[],xh=new Float32Array(16),yh=new Float32Array(9),Mh=new Float32Array(4);Ml=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=jp(t.type)}},Sl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=x1(t.type)}},bl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],n)}}},yl=/(\w+)(\])?(\[|\.)?/g;fr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);y1(s,o,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&n.push(o)}return n}};M1=37297,S1=0;wh=new Ue;ta=new O;P1=/^[ \t]*#include +<([\w\d./]+)>/gm;D1=new Map;U1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;H1=0,Tl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new El(e),t.set(e,n)),n}},El=class{constructor(e){this.id=H1++,this.code=e,this.usedTimes=0}};J1=0;j1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,e5=`uniform sampler2D shadow_pass;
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
}`;n5={[co]:ho,[uo]:mo,[fo]:go,[vi]:po,[ho]:co,[mo]:uo,[go]:fo,[po]:vi};o5=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,a5=`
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

}`,Al=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Xr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new je({vertexShader:o5,fragmentShader:a5,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ft(new ln(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Cl=class extends Dn{constructor(e,t){super();let n=this,r=null,s=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,d=null,p=null,g=null,v=typeof XRWebGLBinding<"u",m=new Al,f={},w=t.getContextAttributes(),b=null,_=null,E=[],T=[],C=new Oe,P=null,S=new It;S.viewport=new lt;let y=new It;y.viewport=new lt;let R=[S,y],L=new lo,F=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let $=E[Z];return $===void 0&&($=new nr,E[Z]=$),$.getTargetRaySpace()},this.getControllerGrip=function(Z){let $=E[Z];return $===void 0&&($=new nr,E[Z]=$),$.getGripSpace()},this.getHand=function(Z){let $=E[Z];return $===void 0&&($=new nr,E[Z]=$),$.getHandSpace()};function G(Z){let $=T.indexOf(Z.inputSource);if($===-1)return;let fe=E[$];fe!==void 0&&(fe.update(Z.inputSource,Z.frame,l||o),fe.dispatchEvent({type:Z.type,data:Z.inputSource}))}function z(){r.removeEventListener("select",G),r.removeEventListener("selectstart",G),r.removeEventListener("selectend",G),r.removeEventListener("squeeze",G),r.removeEventListener("squeezestart",G),r.removeEventListener("squeezeend",G),r.removeEventListener("end",z),r.removeEventListener("inputsourceschange",X);for(let Z=0;Z<E.length;Z++){let $=T[Z];$!==null&&(T[Z]=null,E[Z].disconnect($))}F=null,W=null,m.reset();for(let Z in f)delete f[Z];e.setRenderTarget(b),p=null,d=null,h=null,r=null,_=null,Ne.stop(),n.isPresenting=!1,e.setPixelRatio(P),e.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){s=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(Z){if(r=Z,r!==null){if(b=e.getRenderTarget(),r.addEventListener("select",G),r.addEventListener("selectstart",G),r.addEventListener("selectend",G),r.addEventListener("squeeze",G),r.addEventListener("squeezestart",G),r.addEventListener("squeezeend",G),r.addEventListener("end",z),r.addEventListener("inputsourceschange",X),w.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(C),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let fe=null,Ce=null,ye=null;w.depth&&(ye=w.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,fe=w.stencil?ar:$i,Ce=w.stencil?or:ni);let ke={colorFormat:t.RGBA8,depthFormat:ye,scaleFactor:s};h=this.getBinding(),d=h.createProjectionLayer(ke),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new Bt(d.textureWidth,d.textureHeight,{format:jt,type:yn,depthTexture:new Mi(d.textureWidth,d.textureHeight,Ce,void 0,void 0,void 0,void 0,void 0,void 0,fe),stencilBuffer:w.stencil,colorSpace:e.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let fe={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,fe),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new Bt(p.framebufferWidth,p.framebufferHeight,{format:jt,type:yn,colorSpace:e.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),Ne.setContext(r),Ne.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function X(Z){for(let $=0;$<Z.removed.length;$++){let fe=Z.removed[$],Ce=T.indexOf(fe);Ce>=0&&(T[Ce]=null,E[Ce].disconnect(fe))}for(let $=0;$<Z.added.length;$++){let fe=Z.added[$],Ce=T.indexOf(fe);if(Ce===-1){for(let ke=0;ke<E.length;ke++)if(ke>=T.length){T.push(fe),Ce=ke;break}else if(T[ke]===null){T[ke]=fe,Ce=ke;break}if(Ce===-1)break}let ye=E[Ce];ye&&ye.connect(fe)}}let k=new O,Q=new O;function le(Z,$,fe){k.setFromMatrixPosition($.matrixWorld),Q.setFromMatrixPosition(fe.matrixWorld);let Ce=k.distanceTo(Q),ye=$.projectionMatrix.elements,ke=fe.projectionMatrix.elements,vt=ye[14]/(ye[10]-1),I=ye[14]/(ye[10]+1),ot=(ye[9]+1)/ye[5],Le=(ye[9]-1)/ye[5],Ie=(ye[8]-1)/ye[0],ve=(ke[8]+1)/ke[0],at=vt*Ie,_e=vt*ve,Be=Ce/(-Ie+ve),Mt=Be*-Ie;if($.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(Mt),Z.translateZ(Be),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),ye[10]===-1)Z.projectionMatrix.copy($.projectionMatrix),Z.projectionMatrixInverse.copy($.projectionMatrixInverse);else{let pt=vt+Be,A=I+Be,x=at-Mt,B=_e+(Ce-Mt),Y=ot*I/A*pt,K=Le*I/A*pt;Z.projectionMatrix.makePerspective(x,B,Y,K,pt,A),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function de(Z,$){$===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices($.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(r===null)return;let $=Z.near,fe=Z.far;m.texture!==null&&(m.depthNear>0&&($=m.depthNear),m.depthFar>0&&(fe=m.depthFar)),L.near=y.near=S.near=$,L.far=y.far=S.far=fe,(F!==L.near||W!==L.far)&&(r.updateRenderState({depthNear:L.near,depthFar:L.far}),F=L.near,W=L.far),L.layers.mask=Z.layers.mask|6,S.layers.mask=L.layers.mask&3,y.layers.mask=L.layers.mask&5;let Ce=Z.parent,ye=L.cameras;de(L,Ce);for(let ke=0;ke<ye.length;ke++)de(ye[ke],Ce);ye.length===2?le(L,S,y):L.projectionMatrix.copy(S.projectionMatrix),Ee(Z,L,Ce)};function Ee(Z,$,fe){fe===null?Z.matrix.copy($.matrixWorld):(Z.matrix.copy(fe.matrixWorld),Z.matrix.invert(),Z.matrix.multiply($.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy($.projectionMatrix),Z.projectionMatrixInverse.copy($.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Ki*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(Z){c=Z,d!==null&&(d.fixedFoveation=Z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(Z){return f[Z]};let He=null;function Ze(Z,$){if(u=$.getViewerPose(l||o),g=$,u!==null){let fe=u.views;p!==null&&(e.setRenderTargetFramebuffer(_,p.framebuffer),e.setRenderTarget(_));let Ce=!1;fe.length!==L.cameras.length&&(L.cameras.length=0,Ce=!0);for(let I=0;I<fe.length;I++){let ot=fe[I],Le=null;if(p!==null)Le=p.getViewport(ot);else{let ve=h.getViewSubImage(d,ot);Le=ve.viewport,I===0&&(e.setRenderTargetTextures(_,ve.colorTexture,ve.depthStencilTexture),e.setRenderTarget(_))}let Ie=R[I];Ie===void 0&&(Ie=new It,Ie.layers.enable(I),Ie.viewport=new lt,R[I]=Ie),Ie.matrix.fromArray(ot.transform.matrix),Ie.matrix.decompose(Ie.position,Ie.quaternion,Ie.scale),Ie.projectionMatrix.fromArray(ot.projectionMatrix),Ie.projectionMatrixInverse.copy(Ie.projectionMatrix).invert(),Ie.viewport.set(Le.x,Le.y,Le.width,Le.height),I===0&&(L.matrix.copy(Ie.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Ce===!0&&L.cameras.push(Ie)}let ye=r.enabledFeatures;if(ye&&ye.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){h=n.getBinding();let I=h.getDepthInformation(fe[0]);I&&I.isValid&&I.texture&&m.init(I,r.renderState)}if(ye&&ye.includes("camera-access")&&v){e.state.unbindTexture(),h=n.getBinding();for(let I=0;I<fe.length;I++){let ot=fe[I].camera;if(ot){let Le=f[ot];Le||(Le=new Xr,f[ot]=Le);let Ie=h.getCameraImage(ot);Le.sourceTexture=Ie}}}}for(let fe=0;fe<E.length;fe++){let Ce=T[fe],ye=E[fe];Ce!==null&&ye!==void 0&&ye.update(Ce,$,l||o)}He&&He(Z,$),$.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:$}),g=null}let Ne=new Lh;Ne.setAnimationLoop(Ze),this.setAnimationLoop=function(Z){He=Z},this.dispose=function(){}}},Ci=new vn,l5=new Qe;ia=class{constructor(e={}){let{canvas:t=sh(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),v=new Int32Array(4),m=null,f=null,w=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Fn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,E=!1;this._outputColorSpace=Xt;let T=0,C=0,P=null,S=-1,y=null,R=new lt,L=new lt,F=null,W=new We(0),G=0,z=t.width,X=t.height,k=1,Q=null,le=null,de=new lt(0,0,z,X),Ee=new lt(0,0,z,X),He=!1,Ze=new Gr,Ne=!1,Z=!1,$=new Qe,fe=new O,Ce=new lt,ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ke=!1;function vt(){return P===null?k:1}let I=n;function ot(M,U){return t.getContext(M,U)}try{let M={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",re,!1),t.addEventListener("webglcontextrestored",pe,!1),t.addEventListener("webglcontextcreationerror",j,!1),I===null){let U="webgl2";if(I=ot(U,M),I===null)throw ot(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let Le,Ie,ve,at,_e,Be,Mt,pt,A,x,B,Y,K,q,be,ie,xe,Me,te,he,Re,Se,ae,Fe;function D(){Le=new Cp(I),Le.init(),Se=new s5(I,Le),Ie=new Mp(I,Le,e,Se),ve=new i5(I,Le),Ie.reversedDepthBuffer&&d&&ve.buffers.depth.setReversed(!0),at=new Pp(I),_e=new W1,Be=new r5(I,Le,ve,_e,Ie,Se,at),Mt=new bp(_),pt=new Ap(_),A=new Of(I),ae=new xp(I,A),x=new Rp(I,A,at,ae),B=new Lp(I,x,A,at),te=new Dp(I,Ie,Be),ie=new Sp(_e),Y=new G1(_,Mt,pt,Le,Ie,ae,ie),K=new c5(_,_e),q=new q1,be=new Q1(Le),Me=new _p(_,Mt,pt,ve,B,p,c),xe=new t5(_,B,Ie),Fe=new h5(I,at,Ie,ve),he=new yp(I,Le,at),Re=new Ip(I,Le,at),at.programs=Y.programs,_.capabilities=Ie,_.extensions=Le,_.properties=_e,_.renderLists=q,_.shadowMap=xe,_.state=ve,_.info=at}D();let ne=new Cl(_,I);this.xr=ne,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let M=Le.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=Le.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(M){M!==void 0&&(k=M,this.setSize(z,X,!1))},this.getSize=function(M){return M.set(z,X)},this.setSize=function(M,U,V=!0){if(ne.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=M,X=U,t.width=Math.floor(M*k),t.height=Math.floor(U*k),V===!0&&(t.style.width=M+"px",t.style.height=U+"px"),this.setViewport(0,0,M,U)},this.getDrawingBufferSize=function(M){return M.set(z*k,X*k).floor()},this.setDrawingBufferSize=function(M,U,V){z=M,X=U,k=V,t.width=Math.floor(M*V),t.height=Math.floor(U*V),this.setViewport(0,0,M,U)},this.getCurrentViewport=function(M){return M.copy(R)},this.getViewport=function(M){return M.copy(de)},this.setViewport=function(M,U,V,H){M.isVector4?de.set(M.x,M.y,M.z,M.w):de.set(M,U,V,H),ve.viewport(R.copy(de).multiplyScalar(k).round())},this.getScissor=function(M){return M.copy(Ee)},this.setScissor=function(M,U,V,H){M.isVector4?Ee.set(M.x,M.y,M.z,M.w):Ee.set(M,U,V,H),ve.scissor(L.copy(Ee).multiplyScalar(k).round())},this.getScissorTest=function(){return He},this.setScissorTest=function(M){ve.setScissorTest(He=M)},this.setOpaqueSort=function(M){Q=M},this.setTransparentSort=function(M){le=M},this.getClearColor=function(M){return M.copy(Me.getClearColor())},this.setClearColor=function(){Me.setClearColor(...arguments)},this.getClearAlpha=function(){return Me.getClearAlpha()},this.setClearAlpha=function(){Me.setClearAlpha(...arguments)},this.clear=function(M=!0,U=!0,V=!0){let H=0;if(M){let N=!1;if(P!==null){let ee=P.texture.format;N=ee===wo||ee===bo||ee===lr}if(N){let ee=P.texture.type,ce=ee===yn||ee===ni||ee===ti||ee===or||ee===Mo||ee===So,me=Me.getClearColor(),ue=Me.getClearAlpha(),Ae=me.r,Pe=me.g,we=me.b;ce?(g[0]=Ae,g[1]=Pe,g[2]=we,g[3]=ue,I.clearBufferuiv(I.COLOR,0,g)):(v[0]=Ae,v[1]=Pe,v[2]=we,v[3]=ue,I.clearBufferiv(I.COLOR,0,v))}else H|=I.COLOR_BUFFER_BIT}U&&(H|=I.DEPTH_BUFFER_BIT),V&&(H|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",re,!1),t.removeEventListener("webglcontextrestored",pe,!1),t.removeEventListener("webglcontextcreationerror",j,!1),Me.dispose(),q.dispose(),be.dispose(),_e.dispose(),Mt.dispose(),pt.dispose(),B.dispose(),ae.dispose(),Fe.dispose(),Y.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",pn),ne.removeEventListener("sessionend",Gl),li.stop()};function re(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function pe(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let M=at.autoReset,U=xe.enabled,V=xe.autoUpdate,H=xe.needsUpdate,N=xe.type;D(),at.autoReset=M,xe.enabled=U,xe.autoUpdate=V,xe.needsUpdate=H,xe.type=N}function j(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function J(M){let U=M.target;U.removeEventListener("dispose",J),ge(U)}function ge(M){De(M),_e.remove(M)}function De(M){let U=_e.get(M).programs;U!==void 0&&(U.forEach(function(V){Y.releaseProgram(V)}),M.isShaderMaterial&&Y.releaseShaderCache(M))}this.renderBufferDirect=function(M,U,V,H,N,ee){U===null&&(U=ye);let ce=N.isMesh&&N.matrixWorld.determinant()<0,me=Uu(M,U,V,H,N);ve.setMaterial(H,ce);let ue=V.index,Ae=1;if(H.wireframe===!0){if(ue=x.getWireframeAttribute(V),ue===void 0)return;Ae=2}let Pe=V.drawRange,we=V.attributes.position,Ge=Pe.start*Ae,et=(Pe.start+Pe.count)*Ae;ee!==null&&(Ge=Math.max(Ge,ee.start*Ae),et=Math.min(et,(ee.start+ee.count)*Ae)),ue!==null?(Ge=Math.max(Ge,0),et=Math.min(et,ue.count)):we!=null&&(Ge=Math.max(Ge,0),et=Math.min(et,we.count));let dt=et-Ge;if(dt<0||dt===1/0)return;ae.setup(N,H,me,V,ue);let it,tt=he;if(ue!==null&&(it=A.get(ue),tt=Re,tt.setIndex(it)),N.isMesh)H.wireframe===!0?(ve.setLineWidth(H.wireframeLinewidth*vt()),tt.setMode(I.LINES)):tt.setMode(I.TRIANGLES);else if(N.isLine){let Te=H.linewidth;Te===void 0&&(Te=1),ve.setLineWidth(Te*vt()),N.isLineSegments?tt.setMode(I.LINES):N.isLineLoop?tt.setMode(I.LINE_LOOP):tt.setMode(I.LINE_STRIP)}else N.isPoints?tt.setMode(I.POINTS):N.isSprite&&tt.setMode(I.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)ji("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),tt.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(Le.get("WEBGL_multi_draw"))tt.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{let Te=N._multiDrawStarts,ct=N._multiDrawCounts,qe=N._multiDrawCount,Vt=ue?A.get(ue).bytesPerElement:1,Li=_e.get(H).currentProgram.getUniforms();for(let Ht=0;Ht<qe;Ht++)Li.setValue(I,"_gl_DrawID",Ht),tt.render(Te[Ht]/Vt,ct[Ht])}else if(N.isInstancedMesh)tt.renderInstances(Ge,dt,N.count);else if(V.isInstancedBufferGeometry){let Te=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,ct=Math.min(V.instanceCount,Te);tt.renderInstances(Ge,dt,ct)}else tt.render(Ge,dt)};function nt(M,U,V){M.transparent===!0&&M.side===_t&&M.forceSinglePass===!1?(M.side=Tt,M.needsUpdate=!0,gs(M,U,V),M.side=Pn,M.needsUpdate=!0,gs(M,U,V),M.side=_t):gs(M,U,V)}this.compile=function(M,U,V=null){V===null&&(V=M),f=be.get(V),f.init(U),b.push(f),V.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(f.pushLight(N),N.castShadow&&f.pushShadow(N))}),M!==V&&M.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(f.pushLight(N),N.castShadow&&f.pushShadow(N))}),f.setupLights();let H=new Set;return M.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;let ee=N.material;if(ee)if(Array.isArray(ee))for(let ce=0;ce<ee.length;ce++){let me=ee[ce];nt(me,V,N),H.add(me)}else nt(ee,V,N),H.add(ee)}),f=b.pop(),H},this.compileAsync=function(M,U,V=null){let H=this.compile(M,U,V);return new Promise(N=>{function ee(){if(H.forEach(function(ce){_e.get(ce).currentProgram.isReady()&&H.delete(ce)}),H.size===0){N(M);return}setTimeout(ee,10)}Le.get("KHR_parallel_shader_compile")!==null?ee():setTimeout(ee,10)})};let $e=null;function wn(M){$e&&$e(M)}function pn(){li.stop()}function Gl(){li.start()}let li=new Lh;li.setAnimationLoop(wn),typeof self<"u"&&li.setContext(self),this.setAnimationLoop=function(M){$e=M,ne.setAnimationLoop(M),M===null?li.stop():li.start()},ne.addEventListener("sessionstart",pn),ne.addEventListener("sessionend",Gl),this.render=function(M,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(U),U=ne.getCamera()),M.isScene===!0&&M.onBeforeRender(_,M,U,P),f=be.get(M,b.length),f.init(U),b.push(f),$.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),Ze.setFromProjectionMatrix($,on,U.reversedDepth),Z=this.localClippingEnabled,Ne=ie.init(this.clippingPlanes,Z),m=q.get(M,w.length),m.init(),w.push(m),ne.enabled===!0&&ne.isPresenting===!0){let ee=_.xr.getDepthSensingMesh();ee!==null&&va(ee,U,-1/0,_.sortObjects)}va(M,U,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(Q,le),ke=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,ke&&Me.addToRenderList(m,M),this.info.render.frame++,Ne===!0&&ie.beginShadows();let V=f.state.shadowsArray;xe.render(V,M,U),Ne===!0&&ie.endShadows(),this.info.autoReset===!0&&this.info.reset();let H=m.opaque,N=m.transmissive;if(f.setupLights(),U.isArrayCamera){let ee=U.cameras;if(N.length>0)for(let ce=0,me=ee.length;ce<me;ce++){let ue=ee[ce];Xl(H,N,M,ue)}ke&&Me.render(M);for(let ce=0,me=ee.length;ce<me;ce++){let ue=ee[ce];Wl(m,M,ue,ue.viewport)}}else N.length>0&&Xl(H,N,M,U),ke&&Me.render(M),Wl(m,M,U);P!==null&&C===0&&(Be.updateMultisampleRenderTarget(P),Be.updateRenderTargetMipmap(P)),M.isScene===!0&&M.onAfterRender(_,M,U),ae.resetDefaultState(),S=-1,y=null,b.pop(),b.length>0?(f=b[b.length-1],Ne===!0&&ie.setGlobalState(_.clippingPlanes,f.state.camera)):f=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function va(M,U,V,H){if(M.visible===!1)return;if(M.layers.test(U.layers)){if(M.isGroup)V=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(U);else if(M.isLight)f.pushLight(M),M.castShadow&&f.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||Ze.intersectsSprite(M)){H&&Ce.setFromMatrixPosition(M.matrixWorld).applyMatrix4($);let ce=B.update(M),me=M.material;me.visible&&m.push(M,ce,me,V,Ce.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||Ze.intersectsObject(M))){let ce=B.update(M),me=M.material;if(H&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Ce.copy(M.boundingSphere.center)):(ce.boundingSphere===null&&ce.computeBoundingSphere(),Ce.copy(ce.boundingSphere.center)),Ce.applyMatrix4(M.matrixWorld).applyMatrix4($)),Array.isArray(me)){let ue=ce.groups;for(let Ae=0,Pe=ue.length;Ae<Pe;Ae++){let we=ue[Ae],Ge=me[we.materialIndex];Ge&&Ge.visible&&m.push(M,ce,Ge,V,Ce.z,we)}}else me.visible&&m.push(M,ce,me,V,Ce.z,null)}}let ee=M.children;for(let ce=0,me=ee.length;ce<me;ce++)va(ee[ce],U,V,H)}function Wl(M,U,V,H){let N=M.opaque,ee=M.transmissive,ce=M.transparent;f.setupLightsView(V),Ne===!0&&ie.setGlobalState(_.clippingPlanes,V),H&&ve.viewport(R.copy(H)),N.length>0&&ms(N,U,V),ee.length>0&&ms(ee,U,V),ce.length>0&&ms(ce,U,V),ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function Xl(M,U,V,H){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[H.id]===void 0&&(f.state.transmissionRenderTarget[H.id]=new Bt(1,1,{generateMipmaps:!0,type:Le.has("EXT_color_buffer_half_float")||Le.has("EXT_color_buffer_float")?sr:yn,minFilter:ei,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Xe.workingColorSpace}));let ee=f.state.transmissionRenderTarget[H.id],ce=H.viewport||R;ee.setSize(ce.z*_.transmissionResolutionScale,ce.w*_.transmissionResolutionScale);let me=_.getRenderTarget(),ue=_.getActiveCubeFace(),Ae=_.getActiveMipmapLevel();_.setRenderTarget(ee),_.getClearColor(W),G=_.getClearAlpha(),G<1&&_.setClearColor(16777215,.5),_.clear(),ke&&Me.render(V);let Pe=_.toneMapping;_.toneMapping=Fn;let we=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),f.setupLightsView(H),Ne===!0&&ie.setGlobalState(_.clippingPlanes,H),ms(M,V,H),Be.updateMultisampleRenderTarget(ee),Be.updateRenderTargetMipmap(ee),Le.has("WEBGL_multisampled_render_to_texture")===!1){let Ge=!1;for(let et=0,dt=U.length;et<dt;et++){let it=U[et],tt=it.object,Te=it.geometry,ct=it.material,qe=it.group;if(ct.side===_t&&tt.layers.test(H.layers)){let Vt=ct.side;ct.side=Tt,ct.needsUpdate=!0,ql(tt,V,H,Te,ct,qe),ct.side=Vt,ct.needsUpdate=!0,Ge=!0}}Ge===!0&&(Be.updateMultisampleRenderTarget(ee),Be.updateRenderTargetMipmap(ee))}_.setRenderTarget(me,ue,Ae),_.setClearColor(W,G),we!==void 0&&(H.viewport=we),_.toneMapping=Pe}function ms(M,U,V){let H=U.isScene===!0?U.overrideMaterial:null;for(let N=0,ee=M.length;N<ee;N++){let ce=M[N],me=ce.object,ue=ce.geometry,Ae=ce.group,Pe=ce.material;Pe.allowOverride===!0&&H!==null&&(Pe=H),me.layers.test(V.layers)&&ql(me,U,V,ue,Pe,Ae)}}function ql(M,U,V,H,N,ee){M.onBeforeRender(_,U,V,H,N,ee),M.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),N.onBeforeRender(_,U,V,H,M,ee),N.transparent===!0&&N.side===_t&&N.forceSinglePass===!1?(N.side=Tt,N.needsUpdate=!0,_.renderBufferDirect(V,U,H,N,M,ee),N.side=Pn,N.needsUpdate=!0,_.renderBufferDirect(V,U,H,N,M,ee),N.side=_t):_.renderBufferDirect(V,U,H,N,M,ee),M.onAfterRender(_,U,V,H,N,ee)}function gs(M,U,V){U.isScene!==!0&&(U=ye);let H=_e.get(M),N=f.state.lights,ee=f.state.shadowsArray,ce=N.state.version,me=Y.getParameters(M,N.state,ee,U,V),ue=Y.getProgramCacheKey(me),Ae=H.programs;H.environment=M.isMeshStandardMaterial?U.environment:null,H.fog=U.fog,H.envMap=(M.isMeshStandardMaterial?pt:Mt).get(M.envMap||H.environment),H.envMapRotation=H.environment!==null&&M.envMap===null?U.environmentRotation:M.envMapRotation,Ae===void 0&&(M.addEventListener("dispose",J),Ae=new Map,H.programs=Ae);let Pe=Ae.get(ue);if(Pe!==void 0){if(H.currentProgram===Pe&&H.lightsStateVersion===ce)return Zl(M,me),Pe}else me.uniforms=Y.getUniforms(M),M.onBeforeCompile(me,_),Pe=Y.acquireProgram(me,ue),Ae.set(ue,Pe),H.uniforms=me.uniforms;let we=H.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(we.clippingPlanes=ie.uniform),Zl(M,me),H.needsLights=Fu(M),H.lightsStateVersion=ce,H.needsLights&&(we.ambientLightColor.value=N.state.ambient,we.lightProbe.value=N.state.probe,we.directionalLights.value=N.state.directional,we.directionalLightShadows.value=N.state.directionalShadow,we.spotLights.value=N.state.spot,we.spotLightShadows.value=N.state.spotShadow,we.rectAreaLights.value=N.state.rectArea,we.ltc_1.value=N.state.rectAreaLTC1,we.ltc_2.value=N.state.rectAreaLTC2,we.pointLights.value=N.state.point,we.pointLightShadows.value=N.state.pointShadow,we.hemisphereLights.value=N.state.hemi,we.directionalShadowMap.value=N.state.directionalShadowMap,we.directionalShadowMatrix.value=N.state.directionalShadowMatrix,we.spotShadowMap.value=N.state.spotShadowMap,we.spotLightMatrix.value=N.state.spotLightMatrix,we.spotLightMap.value=N.state.spotLightMap,we.pointShadowMap.value=N.state.pointShadowMap,we.pointShadowMatrix.value=N.state.pointShadowMatrix),H.currentProgram=Pe,H.uniformsList=null,Pe}function Yl(M){if(M.uniformsList===null){let U=M.currentProgram.getUniforms();M.uniformsList=fr.seqWithValue(U.seq,M.uniforms)}return M.uniformsList}function Zl(M,U){let V=_e.get(M);V.outputColorSpace=U.outputColorSpace,V.batching=U.batching,V.batchingColor=U.batchingColor,V.instancing=U.instancing,V.instancingColor=U.instancingColor,V.instancingMorph=U.instancingMorph,V.skinning=U.skinning,V.morphTargets=U.morphTargets,V.morphNormals=U.morphNormals,V.morphColors=U.morphColors,V.morphTargetsCount=U.morphTargetsCount,V.numClippingPlanes=U.numClippingPlanes,V.numIntersection=U.numClipIntersection,V.vertexAlphas=U.vertexAlphas,V.vertexTangents=U.vertexTangents,V.toneMapping=U.toneMapping}function Uu(M,U,V,H,N){U.isScene!==!0&&(U=ye),Be.resetTextureUnits();let ee=U.fog,ce=H.isMeshStandardMaterial?U.environment:null,me=P===null?_.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:xi,ue=(H.isMeshStandardMaterial?pt:Mt).get(H.envMap||ce),Ae=H.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Pe=!!V.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),we=!!V.morphAttributes.position,Ge=!!V.morphAttributes.normal,et=!!V.morphAttributes.color,dt=Fn;H.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(dt=_.toneMapping);let it=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,tt=it!==void 0?it.length:0,Te=_e.get(H),ct=f.state.lights;if(Ne===!0&&(Z===!0||M!==y)){let Ut=M===y&&H.id===S;ie.setState(H,M,Ut)}let qe=!1;H.version===Te.__version?(Te.needsLights&&Te.lightsStateVersion!==ct.state.version||Te.outputColorSpace!==me||N.isBatchedMesh&&Te.batching===!1||!N.isBatchedMesh&&Te.batching===!0||N.isBatchedMesh&&Te.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Te.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Te.instancing===!1||!N.isInstancedMesh&&Te.instancing===!0||N.isSkinnedMesh&&Te.skinning===!1||!N.isSkinnedMesh&&Te.skinning===!0||N.isInstancedMesh&&Te.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Te.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Te.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Te.instancingMorph===!1&&N.morphTexture!==null||Te.envMap!==ue||H.fog===!0&&Te.fog!==ee||Te.numClippingPlanes!==void 0&&(Te.numClippingPlanes!==ie.numPlanes||Te.numIntersection!==ie.numIntersection)||Te.vertexAlphas!==Ae||Te.vertexTangents!==Pe||Te.morphTargets!==we||Te.morphNormals!==Ge||Te.morphColors!==et||Te.toneMapping!==dt||Te.morphTargetsCount!==tt)&&(qe=!0):(qe=!0,Te.__version=H.version);let Vt=Te.currentProgram;qe===!0&&(Vt=gs(H,U,N));let Li=!1,Ht=!1,Mr=!1,ht=Vt.getUniforms(),Jt=Te.uniforms;if(ve.useProgram(Vt.program)&&(Li=!0,Ht=!0,Mr=!0),H.id!==S&&(S=H.id,Ht=!0),Li||y!==M){ve.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),ht.setValue(I,"projectionMatrix",M.projectionMatrix),ht.setValue(I,"viewMatrix",M.matrixWorldInverse);let Ft=ht.map.cameraPosition;Ft!==void 0&&Ft.setValue(I,fe.setFromMatrixPosition(M.matrixWorld)),Ie.logarithmicDepthBuffer&&ht.setValue(I,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&ht.setValue(I,"isOrthographic",M.isOrthographicCamera===!0),y!==M&&(y=M,Ht=!0,Mr=!0)}if(N.isSkinnedMesh){ht.setOptional(I,N,"bindMatrix"),ht.setOptional(I,N,"bindMatrixInverse");let Ut=N.skeleton;Ut&&(Ut.boneTexture===null&&Ut.computeBoneTexture(),ht.setValue(I,"boneTexture",Ut.boneTexture,Be))}N.isBatchedMesh&&(ht.setOptional(I,N,"batchingTexture"),ht.setValue(I,"batchingTexture",N._matricesTexture,Be),ht.setOptional(I,N,"batchingIdTexture"),ht.setValue(I,"batchingIdTexture",N._indirectTexture,Be),ht.setOptional(I,N,"batchingColorTexture"),N._colorsTexture!==null&&ht.setValue(I,"batchingColorTexture",N._colorsTexture,Be));let $t=V.morphAttributes;if(($t.position!==void 0||$t.normal!==void 0||$t.color!==void 0)&&te.update(N,V,Vt),(Ht||Te.receiveShadow!==N.receiveShadow)&&(Te.receiveShadow=N.receiveShadow,ht.setValue(I,"receiveShadow",N.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(Jt.envMap.value=ue,Jt.flipEnvMap.value=ue.isCubeTexture&&ue.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&U.environment!==null&&(Jt.envMapIntensity.value=U.environmentIntensity),Ht&&(ht.setValue(I,"toneMappingExposure",_.toneMappingExposure),Te.needsLights&&Nu(Jt,Mr),ee&&H.fog===!0&&K.refreshFogUniforms(Jt,ee),K.refreshMaterialUniforms(Jt,H,k,X,f.state.transmissionRenderTarget[M.id]),fr.upload(I,Yl(Te),Jt,Be)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(fr.upload(I,Yl(Te),Jt,Be),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&ht.setValue(I,"center",N.center),ht.setValue(I,"modelViewMatrix",N.modelViewMatrix),ht.setValue(I,"normalMatrix",N.normalMatrix),ht.setValue(I,"modelMatrix",N.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){let Ut=H.uniformsGroups;for(let Ft=0,_a=Ut.length;Ft<_a;Ft++){let ci=Ut[Ft];Fe.update(ci,Vt),Fe.bind(ci,Vt)}}return Vt}function Nu(M,U){M.ambientLightColor.needsUpdate=U,M.lightProbe.needsUpdate=U,M.directionalLights.needsUpdate=U,M.directionalLightShadows.needsUpdate=U,M.pointLights.needsUpdate=U,M.pointLightShadows.needsUpdate=U,M.spotLights.needsUpdate=U,M.spotLightShadows.needsUpdate=U,M.rectAreaLights.needsUpdate=U,M.hemisphereLights.needsUpdate=U}function Fu(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(M,U,V){let H=_e.get(M);H.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),_e.get(M.texture).__webglTexture=U,_e.get(M.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:V,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,U){let V=_e.get(M);V.__webglFramebuffer=U,V.__useDefaultFramebuffer=U===void 0};let Ou=I.createFramebuffer();this.setRenderTarget=function(M,U=0,V=0){P=M,T=U,C=V;let H=!0,N=null,ee=!1,ce=!1;if(M){let ue=_e.get(M);if(ue.__useDefaultFramebuffer!==void 0)ve.bindFramebuffer(I.FRAMEBUFFER,null),H=!1;else if(ue.__webglFramebuffer===void 0)Be.setupRenderTarget(M);else if(ue.__hasExternalTextures)Be.rebindTextures(M,_e.get(M.texture).__webglTexture,_e.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let we=M.depthTexture;if(ue.__boundDepthTexture!==we){if(we!==null&&_e.has(we)&&(M.width!==we.image.width||M.height!==we.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Be.setupDepthRenderbuffer(M)}}let Ae=M.texture;(Ae.isData3DTexture||Ae.isDataArrayTexture||Ae.isCompressedArrayTexture)&&(ce=!0);let Pe=_e.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Pe[U])?N=Pe[U][V]:N=Pe[U],ee=!0):M.samples>0&&Be.useMultisampledRTT(M)===!1?N=_e.get(M).__webglMultisampledFramebuffer:Array.isArray(Pe)?N=Pe[V]:N=Pe,R.copy(M.viewport),L.copy(M.scissor),F=M.scissorTest}else R.copy(de).multiplyScalar(k).floor(),L.copy(Ee).multiplyScalar(k).floor(),F=He;if(V!==0&&(N=Ou),ve.bindFramebuffer(I.FRAMEBUFFER,N)&&H&&ve.drawBuffers(M,N),ve.viewport(R),ve.scissor(L),ve.setScissorTest(F),ee){let ue=_e.get(M.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+U,ue.__webglTexture,V)}else if(ce){let ue=U;for(let Ae=0;Ae<M.textures.length;Ae++){let Pe=_e.get(M.textures[Ae]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Ae,Pe.__webglTexture,V,ue)}}else if(M!==null&&V!==0){let ue=_e.get(M.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,ue.__webglTexture,V)}S=-1},this.readRenderTargetPixels=function(M,U,V,H,N,ee,ce,me=0){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ue=_e.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&ce!==void 0&&(ue=ue[ce]),ue){ve.bindFramebuffer(I.FRAMEBUFFER,ue);try{let Ae=M.textures[me],Pe=Ae.format,we=Ae.type;if(!Ie.textureFormatReadable(Pe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ie.textureTypeReadable(we)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=M.width-H&&V>=0&&V<=M.height-N&&(M.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+me),I.readPixels(U,V,H,N,Se.convert(Pe),Se.convert(we),ee))}finally{let Ae=P!==null?_e.get(P).__webglFramebuffer:null;ve.bindFramebuffer(I.FRAMEBUFFER,Ae)}}},this.readRenderTargetPixelsAsync=async function(M,U,V,H,N,ee,ce,me=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ue=_e.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&ce!==void 0&&(ue=ue[ce]),ue)if(U>=0&&U<=M.width-H&&V>=0&&V<=M.height-N){ve.bindFramebuffer(I.FRAMEBUFFER,ue);let Ae=M.textures[me],Pe=Ae.format,we=Ae.type;if(!Ie.textureFormatReadable(Pe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ie.textureTypeReadable(we))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ge=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Ge),I.bufferData(I.PIXEL_PACK_BUFFER,ee.byteLength,I.STREAM_READ),M.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+me),I.readPixels(U,V,H,N,Se.convert(Pe),Se.convert(we),0);let et=P!==null?_e.get(P).__webglFramebuffer:null;ve.bindFramebuffer(I.FRAMEBUFFER,et);let dt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await oh(I,dt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Ge),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,ee),I.deleteBuffer(Ge),I.deleteSync(dt),ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,U=null,V=0){let H=Math.pow(2,-V),N=Math.floor(M.image.width*H),ee=Math.floor(M.image.height*H),ce=U!==null?U.x:0,me=U!==null?U.y:0;Be.setTexture2D(M,0),I.copyTexSubImage2D(I.TEXTURE_2D,V,0,0,ce,me,N,ee),ve.unbindTexture()};let Bu=I.createFramebuffer(),zu=I.createFramebuffer();this.copyTextureToTexture=function(M,U,V=null,H=null,N=0,ee=null){ee===null&&(N!==0?(ji("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ee=N,N=0):ee=0);let ce,me,ue,Ae,Pe,we,Ge,et,dt,it=M.isCompressedTexture?M.mipmaps[ee]:M.image;if(V!==null)ce=V.max.x-V.min.x,me=V.max.y-V.min.y,ue=V.isBox3?V.max.z-V.min.z:1,Ae=V.min.x,Pe=V.min.y,we=V.isBox3?V.min.z:0;else{let $t=Math.pow(2,-N);ce=Math.floor(it.width*$t),me=Math.floor(it.height*$t),M.isDataArrayTexture?ue=it.depth:M.isData3DTexture?ue=Math.floor(it.depth*$t):ue=1,Ae=0,Pe=0,we=0}H!==null?(Ge=H.x,et=H.y,dt=H.z):(Ge=0,et=0,dt=0);let tt=Se.convert(U.format),Te=Se.convert(U.type),ct;U.isData3DTexture?(Be.setTexture3D(U,0),ct=I.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Be.setTexture2DArray(U,0),ct=I.TEXTURE_2D_ARRAY):(Be.setTexture2D(U,0),ct=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,U.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,U.unpackAlignment);let qe=I.getParameter(I.UNPACK_ROW_LENGTH),Vt=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Li=I.getParameter(I.UNPACK_SKIP_PIXELS),Ht=I.getParameter(I.UNPACK_SKIP_ROWS),Mr=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,it.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,it.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Ae),I.pixelStorei(I.UNPACK_SKIP_ROWS,Pe),I.pixelStorei(I.UNPACK_SKIP_IMAGES,we);let ht=M.isDataArrayTexture||M.isData3DTexture,Jt=U.isDataArrayTexture||U.isData3DTexture;if(M.isDepthTexture){let $t=_e.get(M),Ut=_e.get(U),Ft=_e.get($t.__renderTarget),_a=_e.get(Ut.__renderTarget);ve.bindFramebuffer(I.READ_FRAMEBUFFER,Ft.__webglFramebuffer),ve.bindFramebuffer(I.DRAW_FRAMEBUFFER,_a.__webglFramebuffer);for(let ci=0;ci<ue;ci++)ht&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,_e.get(M).__webglTexture,N,we+ci),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,_e.get(U).__webglTexture,ee,dt+ci)),I.blitFramebuffer(Ae,Pe,ce,me,Ge,et,ce,me,I.DEPTH_BUFFER_BIT,I.NEAREST);ve.bindFramebuffer(I.READ_FRAMEBUFFER,null),ve.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(N!==0||M.isRenderTargetTexture||_e.has(M)){let $t=_e.get(M),Ut=_e.get(U);ve.bindFramebuffer(I.READ_FRAMEBUFFER,Bu),ve.bindFramebuffer(I.DRAW_FRAMEBUFFER,zu);for(let Ft=0;Ft<ue;Ft++)ht?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,$t.__webglTexture,N,we+Ft):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,$t.__webglTexture,N),Jt?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ut.__webglTexture,ee,dt+Ft):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Ut.__webglTexture,ee),N!==0?I.blitFramebuffer(Ae,Pe,ce,me,Ge,et,ce,me,I.COLOR_BUFFER_BIT,I.NEAREST):Jt?I.copyTexSubImage3D(ct,ee,Ge,et,dt+Ft,Ae,Pe,ce,me):I.copyTexSubImage2D(ct,ee,Ge,et,Ae,Pe,ce,me);ve.bindFramebuffer(I.READ_FRAMEBUFFER,null),ve.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Jt?M.isDataTexture||M.isData3DTexture?I.texSubImage3D(ct,ee,Ge,et,dt,ce,me,ue,tt,Te,it.data):U.isCompressedArrayTexture?I.compressedTexSubImage3D(ct,ee,Ge,et,dt,ce,me,ue,tt,it.data):I.texSubImage3D(ct,ee,Ge,et,dt,ce,me,ue,tt,Te,it):M.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,ee,Ge,et,ce,me,tt,Te,it.data):M.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,ee,Ge,et,it.width,it.height,tt,it.data):I.texSubImage2D(I.TEXTURE_2D,ee,Ge,et,ce,me,tt,Te,it);I.pixelStorei(I.UNPACK_ROW_LENGTH,qe),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Vt),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Li),I.pixelStorei(I.UNPACK_SKIP_ROWS,Ht),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Mr),ee===0&&U.generateMipmaps&&I.generateMipmap(ct),ve.unbindTexture()},this.initRenderTarget=function(M){_e.get(M).__webglFramebuffer===void 0&&Be.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?Be.setTextureCube(M,0):M.isData3DTexture?Be.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?Be.setTexture2DArray(M,0):Be.setTexture2D(M,0),ve.unbindTexture()},this.resetState=function(){T=0,C=0,P=null,ve.reset(),ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return on}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Xe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Xe._getUnpackColorSpace()}}});var sa,Bh=bt(()=>{sa={shades:[[-73.5303,90.7136,57.6765],[-71.2093,89.3736,57.6765],[-69.369,88.3111,57.6765],[-67.0481,86.9711,57.6765],[-65.2078,85.9086,57.6765],[-62.8868,84.5686,57.6765],[-61.0465,83.5061,57.6765],[-58.7256,82.1661,57.6765],[-56.8853,81.1036,57.6765],[-54.5643,79.7636,57.6765],[-68.2193,94.5524,57.6765],[-70.5403,95.8924,57.6765],[-66.379,93.4899,57.6765],[-64.0581,92.1499,57.6765],[-59.8968,89.7474,57.6765],[-62.2178,91.0874,57.6765],[-58.0565,88.6849,57.6765],[-55.7356,87.3449,57.6765],[-51.5743,84.9424,57.6765],[-53.8953,86.2824,57.6765]],flames:[[82.21,-132.41,56.9197],[83.878,-132.41,56.9197],[85.546,-132.41,56.9197],[87.214,-132.41,56.9197],[88.882,-132.41,56.9197],[90.55,-132.41,56.9197],[92.218,-132.41,56.9197],[93.886,-132.41,56.9197],[95.554,-132.41,56.9197],[97.222,-132.41,56.9197],[98.89,-132.41,56.9197],[95.1653,-103.4151,62.6858],[95.0116,-80.6968,67.8867],[99.7015,-92.0984,63.5361],[91.4538,-101.2009,70.2256],[97.1715,-129.6402,70.6106],[98.6026,-116.924,67.9624],[85.2763,-104.3276,69.0892],[80.7288,-114.1694,67.5104],[94.2725,-88.1368,68.2777],[83.8578,-124.3725,65.0916],[79.5879,-120.059,67.0815],[81.9508,-82.2941,61.6347],[79.9034,-110.412,65.6203],[91.1279,-107.4872,67.519],[97.0403,-89.1387,65.1358],[88.1149,-80.0209,67.4989],[96.7479,-114.1223,69.4422],[79.8174,-117.5156,63.8425],[83.2963,-123.7538,65.2706],[93.6251,-121.499,62.4986],[80.6808,-80.1857,65.3897],[91.5367,-113.9108,64.1834],[98.6638,-85.1962,61.746],[82.2908,-103.2454,66.7452],[95.153,-109.9829,66.5721],[85.5711,-86.3629,67.8422],[99.0735,-80.5514,61.999],[84.5521,-85.3882,63.9208],[94.2006,-111.4429,65.0763],[84.9801,-91.7886,65.9861],[84.7499,-113.2895,68.9029],[99.7653,-114.5378,63.285],[84.0815,-113.9982,63.3352],[91.6502,-114.2387,69.8474],[81.3189,-102.3088,65.1197],[85.4976,-79.5967,65.4382],[94.879,-86.1172,70.1665],[83.419,-80.6651,66.1704],[97.1869,-123.4818,67.6322],[98.0749,-92.6338,62.5145],[95.3705,-102.0779,66.8652],[81.733,-118.0669,63.8546],[85.3599,-117.3661,63.614],[95.7793,-106.7181,66.7676],[84.4715,-104.0232,67.4714],[99.8309,-130.0448,61.8403],[86.0695,-105.1438,69.1567],[93.0609,-103.6624,64.738],[98.841,-78.5619,68.5363],[79.6932,-86.7127,66.5334],[87.0674,-100.9876,68.4422],[87.056,-116.2456,63.2396],[90.32,-93.5288,65.4871],[88.422,-129.6943,70.1517],[89.8511,-126.1552,64.4502],[86.6049,-98.0833,62.7281],[88.8499,-107.7759,68.5326],[91.658,-110.0273,68.547],[84.0728,-99.0817,62.015],[83.4371,-117.6631,68.2425],[99.9962,-88.6617,66.2221],[94.5223,-77.9505,64.0939],[81.7754,-118.7193,66.0234],[97.4266,-109.6021,62.5329],[88.8538,-92.9944,68.0444],[95.3396,-113.5949,63.363],[88.6711,-122.3639,63.4985],[87.5448,-129.7697,65.0772],[83.465,-109.4877,66.2057],[84.3721,-119.778,62.7072],[89.2233,-90.0338,62.0938],[94.6401,-109.322,67.876],[90.7999,-106.424,66.1584],[90.8575,-96.5437,63.2003],[84.9485,-87.3971,68.6361],[83.1237,-111.0282,62.6405],[95.0111,-100.161,62.3185],[87.4833,-94.1084,69.2743],[87.9859,-83.9979,67.1891],[82.775,-122.0257,68.1368],[97.1687,-91.7484,68.0877],[86.3358,-106.0381,64.8428],[94.8711,-114.0054,66.6645],[93.6299,-95.9761,66.4919],[98.8535,-113.0468,65.5151],[91.5166,-77.901,63.369],[100.1363,-123.4395,64.0211],[83.2202,-126.1379,64.1149],[89.5491,-82.6341,63.9101],[86.1918,-129.77,63.6836],[98.5982,-122.6033,63.7461],[96.6494,-122.4493,65.2504],[88.0073,-120.9194,69.0478],[80.7656,-77.6267,63.9207],[82.2915,-118.4331,62.4201],[97.4392,-115.8502,67.3077],[97.2895,-86.9926,67.8169],[96.5366,-120.3834,61.5916],[81.6281,-129.1891,66.4801],[95.2483,-92.2952,69.0252],[87.3665,-93.4935,69.583],[87.6728,-82.4889,63.8629],[96.7884,-102.435,63.3265],[96.369,-85.2905,68.8798],[100.0227,-117.4013,61.6441],[92.3413,-104.417,64.5825],[82.7696,-103.4479,68.5217],[94.7616,-78.4212,67.7623],[93.8182,-98.463,66.2081],[99.0005,-121.2993,64.6497],[82.5771,-96.3969,62.7541],[95.1855,-122.045,64.8171],[98.4466,-85.4673,66.0257],[90.0925,-82.5049,70.6855],[88.0311,-111.4385,63.8778],[80.5736,-125.0597,63.0915],[95.6722,-116.2295,68.3555],[90.4302,-77.4159,69.5123],[93.523,-95.9098,61.8951],[94.6696,-111.941,65.5175],[81.0579,-95.7681,66.6479],[85.0485,-87.8552,67.8005],[86.8316,-79.8731,65.2226],[93.6465,-93.8279,68.4741],[81.7,-114.0162,64.5985],[94.2922,-94.5679,67.1758],[95.2649,-117.0255,70.3762],[92.4098,-126.7192,61.6992],[97.1729,-91.9396,68.7771],[83.2407,-104.0957,63.9598],[89.8432,-86.3454,68.9028],[91.7346,-92.0925,66.9545],[93.3608,-86.9918,66.802],[99.94,-114.6727,67.6528],[89.367,-106.4952,62.5604],[98.71,-102.5425,66.0493],[92.2517,-98.3409,70.535],[84.6346,-124.0233,64.9187],[86.0608,-78.3597,65.7394],[82.531,-113.8533,67.1974],[80.7943,-99.3489,65.7764],[85.2577,-92.2039,66.5494],[96.6072,-104.9694,63.9154],[83.2343,-78.0303,61.7657],[93.6746,-83.4802,70.5206],[83.0369,-125.9215,65.6566],[87.6619,-124.7842,63.709],[95.6502,-83.8824,69.1658],[98.9232,-118.9466,66.9792],[93.5704,-126.2755,67.9337],[97.0941,-109.9027,64.4486],[95.1051,-95.6366,69.398],[86.8008,-85.3595,64.8858],[84.7271,-123.3581,70.5362],[80.3869,-122.2178,66.2969],[84.5675,-90.4184,65.8832],[82.3642,-110.1479,69.3471],[97.4661,-119.2263,70.4856],[81.8795,-111.8573,66.7538],[98.6906,-85.7353,62.8481],[86.1908,-125.5475,69.7027],[80.3584,-121.8461,67.8102],[98.0727,-103.791,63.6243],[95.6211,-92.2724,64.0966],[95.4029,-100.7841,68.6798],[94.627,-108.5023,67.1375],[98.5067,-119.0594,64.6304],[90.8679,-84.2596,65.3442],[92.6639,-86.0259,65.1536],[85.0374,-116.9146,64.4094],[90.2518,-77.7259,67.4626],[84.6243,-119.4048,68.3081],[86.4175,-83.3185,69.5608],[94.9891,-102.669,70.7812],[98.0082,-78.7817,66.4225],[91.7453,-93.6174,63.3507],[93.6053,-109.9658,68.1459],[96.1995,-93.172,66.0022],[95.4041,-89.8797,70.7897],[100.1974,-115.4788,63.8045],[85.7039,-79.2123,65.2788],[82.3121,-86.449,63.1947],[98.3574,-116.3921,65.0035],[88.4257,-122.3381,62.5268],[88.5244,-84.6018,62.4525],[80.1813,-95.4879,65.2378],[95.7575,-107.3761,66.4213],[82.2045,-90.0932,62.5166],[83.425,-117.2819,67.846],[91.0962,-80.4226,70.3816],[96.8399,-98.2145,67.0243],[84.5108,-102.8304,68.1605],[84.0089,-97.4821,62.7853],[85.2466,-107.1204,68.9337],[98.2156,-113.8487,63.731],[90.4821,-110.7735,63.632],[92.9255,-106.7358,62.1368],[80.0403,-109.1336,65.7957],[84.6215,-108.5237,69.8788],[86.5385,-110.6942,64.7318],[90.9887,-111.7877,69.7747],[88.5051,-108.4425,68.2778],[93.7674,-121.21,70.6063],[99.3701,-124.25,67.6845],[93.2055,-121.5326,64.0272],[90.2487,-119.4757,68.0067],[83.074,-94.5218,64.5288],[82.4287,-93.0532,69.7069],[94.6346,-92.1124,69.6272],[89.5086,-118.9019,62.8233],[94.4337,-129.2964,69.016],[99.6011,-123.7172,64.493],[82.4991,-89.8043,64.9671],[79.8824,-118.5262,66.9478],[92.0735,-115.3725,62.4548],[81.8542,-78.7366,63.8184],[92.6958,-119.0914,63.4402],[82.6149,-111.5742,66.8555],[96.8462,-102.8901,63.9551],[82.8574,-120.83,66.7792],[97.5786,-87.4646,67.0182],[92.1175,-110.2645,70.4843],[86.2112,-97.4777,63.9617],[95.5026,-116.632,62.5909],[95.0157,-82.0009,70.5547],[79.5984,-86.5874,64.7297],[83.7299,-101.5616,69.2338],[85.107,-125.0756,69.071],[99.3344,-84.8169,66.8497],[86.1776,-108.8728,63.7752],[93.7202,-89.4915,68.9716],[93.1334,-85.1519,69.0524],[91.406,-80.3921,69.8724],[88.8081,-108.1013,70.6083],[91.3124,-95.7103,63.6225],[81.5722,-84.6109,66.7113],[99.82,-123.2871,63.8312],[88.7063,-125.3387,61.5729],[85.0191,-91.3055,64.6542],[93.8711,-110.5701,70.3072],[89.8845,-118.7909,70.0627],[91.2689,-107.9647,61.6071],[83.992,-86.7731,63.241],[90.354,-78.364,61.9706],[81.0113,-85.73,63.1246],[84.9985,-116.1621,69.8985],[96.2324,-105.1148,68.395],[84.2562,-85.1148,70.2956],[87.3838,-94.3844,68.2978],[86.1981,-99.2961,69.1602],[94.5929,-117.3086,68.5534],[99.0537,-105.8932,65.2194],[94.2494,-105.9201,67.1687],[95.6107,-118.1844,67.2013],[88.572,-86.145,69.052],[84.8895,-107.5329,62.8773],[83.7508,-124.6891,65.5597],[93.815,-96.1197,61.7597],[86.3924,-124.6685,68.133],[99.9651,-126.1564,64.8471],[95.2249,-77.4822,64.5727],[83.984,-92.2384,62.029],[94.6462,-110.3919,63.2638],[82.2503,-119.0556,62.3833],[85.7117,-110.5375,67.4125],[85.6253,-117.527,65.9797],[89.045,-103.6888,63.4475],[83.3435,-121.8807,64.0675],[94.8457,-129.2753,62.8734],[84.2644,-89.2438,65.7993],[95.0442,-116.3546,68.6059],[99.0294,-114.9996,65.0322],[100.3282,-98.3808,65.3775],[88.8902,-88.0507,68.9202],[96.7129,-81.0051,62.9463],[83.9794,-123.1481,65.7687],[83.2521,-119.584,70.7375],[91.1232,-99.2343,61.6475],[80.3111,-106.3681,63.2677],[99.0771,-77.8569,65.4557],[97.8389,-118.7086,62.3227],[79.7208,-80.6194,66.6128],[86.425,-112.4495,68.6156],[93.1785,-84.5267,67.6332],[88.8271,-118.7957,63.8907],[88.4489,-110.7172,68.2143],[96.6946,-122.5239,65.8944],[92.4276,-118.6999,69.2599],[90.6315,-116.3553,64.2474],[97.4948,-82.2395,69.0109],[83.5108,-114.0575,62.188],[84.866,-118.2716,61.7164],[94.9776,-128.5706,62.5604],[97.3809,-113.359,65.7447],[79.8573,-123.251,62.7745],[82.493,-79.1877,67.4355],[92.4842,-119.088,62.0891],[96.6935,-88.8141,69.4117],[95.506,-120.7252,67.8221],[79.9859,-80.3227,65.3348],[88.5073,-115.6994,70.6482],[82.4548,-108.0528,63.5556],[89.2643,-107.9307,69.5982],[98.7291,-101.1185,66.7196],[96.557,-79.7256,66.6536],[97.7977,-81.5863,68.497],[80.5805,-107.5838,62.7726],[81.6978,-97.2987,62.4232],[82.2688,-117.2133,69.7211],[83.609,-100.2432,62.0337],[79.6357,-117.5464,64.9633],[96.6216,-115.7405,62.2921],[86.6195,-88.9694,69.1698],[92.2451,-118.2273,70.6733],[85.825,-114.5826,68.3274],[95.4339,-109.8514,69.4163],[81.1585,-82.583,66.1066],[99.3116,-121.4142,61.9181],[84.0436,-104.1168,65.318],[81.3215,-123.77,55.7387],[81.3215,-113.54,55.7387],[81.3215,-103.31,55.7387],[81.3215,-93.08,55.7387],[81.3215,-82.85,55.7387],[81.3217,-120.36,55.8427],[81.3217,-110.13,55.8427],[81.3217,-99.9,55.8427],[81.3217,-89.67,55.8427],[81.3217,-116.95,55.6695],[81.3217,-106.72,55.6695],[81.3217,-96.49,55.6695],[81.3217,-86.26,55.6695],[87.1115,-123.77,55.6302],[87.1115,-113.54,55.6302],[87.1115,-103.31,55.6302],[87.1115,-93.08,55.6302],[87.1115,-82.85,55.6302],[87.1116,-120.36,55.7838],[87.1116,-110.13,55.7838],[87.1116,-99.9,55.7838],[87.1116,-89.67,55.7838],[87.112,-116.95,55.6603],[87.112,-106.72,55.6603],[87.112,-96.49,55.6603],[87.112,-86.26,55.6603],[92.8917,-123.77,55.5503],[92.8917,-113.54,55.5503],[92.8917,-103.31,55.5503],[92.8917,-93.08,55.5503],[92.8917,-82.85,55.5503],[92.8918,-120.36,55.5497],[92.8918,-110.13,55.5497],[92.8918,-99.9,55.5497],[92.8918,-89.67,55.5497],[92.8924,-116.95,55.6493],[92.8924,-106.72,55.6493],[92.8924,-96.49,55.6493],[92.8924,-86.26,55.6493],[98.6822,-123.77,55.5933],[98.6822,-113.54,55.5933],[98.6822,-103.31,55.5933],[98.6822,-93.08,55.5933],[98.6822,-82.85,55.5933],[98.6818,-120.36,55.5957],[98.6818,-110.13,55.5957],[98.6818,-99.9,55.5957],[98.6818,-89.67,55.5957],[98.6824,-116.95,55.8365],[98.6824,-106.72,55.8365],[98.6824,-96.49,55.8365],[98.6824,-86.26,55.8365],[44.6121,-65.6641,59.8758],[44.6121,-65.8891,60.0258],[44.6121,-66.1141,59.8758],[39.8522,-58.8444,59.8758],[40.0113,-59.0035,60.0258],[40.1704,-59.1626,59.8758],[31.6641,-57.3879,59.8758],[31.8891,-57.3879,60.0258],[32.1141,-57.3879,59.8758],[24.8444,-62.1478,59.8758],[25.0035,-61.9887,60.0258],[25.1626,-61.8296,59.8758],[23.3879,-70.3359,59.8758],[23.3879,-70.1109,60.0258],[23.3879,-69.8859,59.8758],[28.1478,-77.1556,59.8758],[27.9887,-76.9965,60.0258],[27.8296,-76.8374,59.8758],[36.3359,-78.6121,59.8758],[36.1109,-78.6121,60.0258],[35.8859,-78.6121,59.8758],[43.1556,-73.8522,59.8758],[42.9965,-74.0113,60.0258],[42.8374,-74.1704,59.8758],[44.6121,-65.6641,66.1358],[44.6121,-65.8891,66.2857],[44.6121,-66.1141,66.1358],[39.8522,-58.8444,66.1358],[40.0113,-59.0035,66.2857],[40.1704,-59.1626,66.1358],[31.6641,-57.3879,66.1358],[31.8891,-57.3879,66.2857],[32.1141,-57.3879,66.1358],[24.8444,-62.1478,66.1358],[25.0035,-61.9887,66.2857],[25.1626,-61.8296,66.1358],[23.3879,-70.3359,66.1358],[23.3879,-70.1109,66.2857],[23.3879,-69.8859,66.1358],[28.1478,-77.1556,66.1358],[27.9887,-76.9965,66.2857],[27.8296,-76.8374,66.1358],[36.3359,-78.6121,66.1358],[36.1109,-78.6121,66.2857],[35.8859,-78.6121,66.1358],[43.1556,-73.8522,66.1358],[42.9965,-74.0113,66.2857],[42.8374,-74.1704,66.1358],[44.6121,-65.6641,72.3958],[44.6121,-65.8891,72.5457],[44.6121,-66.1141,72.3958],[39.8522,-58.8444,72.3958],[40.0113,-59.0035,72.5457],[40.1704,-59.1626,72.3958],[31.6641,-57.3879,72.3958],[31.8891,-57.3879,72.5457],[32.1141,-57.3879,72.3958],[24.8444,-62.1478,72.3958],[25.0035,-61.9887,72.5457],[25.1626,-61.8296,72.3958],[23.3879,-70.3359,72.3958],[23.3879,-70.1109,72.5457],[23.3879,-69.8859,72.3958],[28.1478,-77.1556,72.3958],[27.9887,-76.9965,72.5457],[27.8296,-76.8374,72.3958],[36.3359,-78.6121,72.3958],[36.1109,-78.6121,72.5457],[35.8859,-78.6121,72.3958],[43.1556,-73.8522,72.3958],[42.9965,-74.0113,72.5457],[42.8374,-74.1704,72.3958],[44.6121,-65.6641,78.6557],[44.6121,-65.8891,78.8057],[44.6121,-66.1141,78.6557],[39.8522,-58.8444,78.6557],[40.0113,-59.0035,78.8057],[40.1704,-59.1626,78.6557],[31.6641,-57.3879,78.6557],[31.8891,-57.3879,78.8057],[32.1141,-57.3879,78.6557],[24.8444,-62.1478,78.6557],[25.0035,-61.9887,78.8057],[25.1626,-61.8296,78.6557],[23.3879,-70.3359,78.6557],[23.3879,-70.1109,78.8057],[23.3879,-69.8859,78.6557],[28.1478,-77.1556,78.6557],[27.9887,-76.9965,78.8057],[27.8296,-76.8374,78.6557],[36.3359,-78.6121,78.6557],[36.1109,-78.6121,78.8057],[35.8859,-78.6121,78.6557],[43.1556,-73.8522,78.6557],[42.9965,-74.0113,78.8057],[42.8374,-74.1704,78.6557],[44.6121,-65.6641,84.9157],[44.6121,-65.8891,85.0658],[44.6121,-66.1141,84.9157],[39.8522,-58.8444,84.9157],[40.0113,-59.0035,85.0658],[40.1704,-59.1626,84.9157],[31.6641,-57.3879,84.9157],[31.8891,-57.3879,85.0658],[32.1141,-57.3879,84.9157],[24.8444,-62.1478,84.9157],[25.0035,-61.9887,85.0658],[25.1626,-61.8296,84.9157],[23.3879,-70.3359,84.9157],[23.3879,-70.1109,85.0658],[23.3879,-69.8859,84.9157],[28.1478,-77.1556,84.9157],[27.9887,-76.9965,85.0658],[27.8296,-76.8374,84.9157],[36.3359,-78.6121,84.9157],[36.1109,-78.6121,85.0658],[35.8859,-78.6121,84.9157],[43.1556,-73.8522,84.9157],[42.9965,-74.0113,85.0658],[42.8374,-74.1704,84.9157],[44.6121,-65.6641,91.1757],[44.6121,-65.8891,91.3258],[44.6121,-66.1141,91.1757],[39.8522,-58.8444,91.1757],[40.0113,-59.0035,91.3258],[40.1704,-59.1626,91.1757],[31.6641,-57.3879,91.1757],[31.8891,-57.3879,91.3258],[32.1141,-57.3879,91.1757],[24.8444,-62.1478,91.1757],[25.0035,-61.9887,91.3258],[25.1626,-61.8296,91.1757],[23.3879,-70.3359,91.1757],[23.3879,-70.1109,91.3258],[23.3879,-69.8859,91.1757],[28.1478,-77.1556,91.1757],[27.9887,-76.9965,91.3258],[27.8296,-76.8374,91.1757],[36.3359,-78.6121,91.1757],[36.1109,-78.6121,91.3258],[35.8859,-78.6121,91.1757],[43.1556,-73.8522,91.1757],[42.9965,-74.0113,91.3258],[42.8374,-74.1704,91.1757],[44.6121,-65.6641,97.4357],[44.6121,-65.8891,97.5857],[44.6121,-66.1141,97.4357],[39.8522,-58.8444,97.4357],[40.0113,-59.0035,97.5857],[40.1704,-59.1626,97.4357],[31.6641,-57.3879,97.4357],[31.8891,-57.3879,97.5857],[32.1141,-57.3879,97.4357],[24.8444,-62.1478,97.4357],[25.0035,-61.9887,97.5857],[25.1626,-61.8296,97.4357],[23.3879,-70.3359,97.4357],[23.3879,-70.1109,97.5857],[23.3879,-69.8859,97.4357],[28.1478,-77.1556,97.4357],[27.9887,-76.9965,97.5857],[27.8296,-76.8374,97.4357],[36.3359,-78.6121,97.4357],[36.1109,-78.6121,97.5857],[35.8859,-78.6121,97.4357],[43.1556,-73.8522,97.4357],[42.9965,-74.0113,97.5857],[42.8374,-74.1704,97.4357],[44.6121,-65.6641,103.6957],[44.6121,-65.8891,103.8458],[44.6121,-66.1141,103.6957],[39.8522,-58.8444,103.6957],[40.0113,-59.0035,103.8458],[40.1704,-59.1626,103.6957],[31.6641,-57.3879,103.6957],[31.8891,-57.3879,103.8458],[32.1141,-57.3879,103.6957],[24.8444,-62.1478,103.6957],[25.0035,-61.9887,103.8458],[25.1626,-61.8296,103.6957],[23.3879,-70.3359,103.6957],[23.3879,-70.1109,103.8458],[23.3879,-69.8859,103.6957],[28.1478,-77.1556,103.6957],[27.9887,-76.9965,103.8458],[27.8296,-76.8374,103.6957],[36.3359,-78.6121,103.6957],[36.1109,-78.6121,103.8458],[35.8859,-78.6121,103.6957],[43.1556,-73.8522,103.6957],[42.9965,-74.0113,103.8458],[42.8374,-74.1704,103.6957],[-70.6765,92.5185,64.3637],[-70.4707,93.1857,64.4137],[-70.5748,93.8762,64.4638],[-70.9681,94.4531,64.3637],[-71.5728,94.8023,64.4137],[-72.2691,94.8545,64.4638],[-72.9191,94.5994,64.3637],[-73.3941,94.0875,64.4137],[-73.5999,93.4202,64.4638],[-73.4958,92.7298,64.3637],[-73.1025,92.1528,64.4137],[-72.4977,91.8037,64.4638],[-71.8014,91.7515,64.3637],[-71.1514,92.0066,64.4137],[-71.3,92.8785,65.4207],[-71.1992,93.4504,65.4707],[-71.4896,93.9534,65.5208],[-72.0353,94.152,65.4207],[-72.581,93.9534,65.4707],[-72.8714,93.4504,65.5208],[-72.7705,92.8785,65.4207],[-72.3257,92.5052,65.4707],[-71.7449,92.5052,65.5208],[-61.1935,88.6125,64.3637],[-61.6685,89.1244,64.4137],[-62.3185,89.3795,64.4638],[-63.0148,89.3273,64.3637],[-63.6195,88.9781,64.4137],[-64.0129,88.4012,64.4638],[-64.1169,87.7107,64.3637],[-63.9111,87.0435,64.4137],[-63.4362,86.5316,64.4638],[-62.7862,86.2765,64.3637],[-62.0898,86.3287,64.4137],[-61.4851,86.6778,64.4638],[-61.0918,87.2548,64.3637],[-60.9877,87.9453,64.4137],[-61.8171,88.2525,65.4207],[-62.2619,88.6258,65.4707],[-62.8427,88.6258,65.5208],[-63.2876,88.2525,65.4207],[-63.3884,87.6806,65.4707],[-63.098,87.1776,65.5208],[-62.5523,86.979,65.4207],[-62.0066,87.1776,65.4707],[-61.7162,87.6806,65.5208],[-53.0693,83.922,64.3637],[-53.7501,83.7666,64.4137],[-54.296,83.3313,64.4638],[-54.599,82.7021,64.3637],[-54.599,82.0039,64.4137],[-54.296,81.3747,64.4638],[-53.7501,80.9394,64.3637],[-53.0693,80.784,64.4137],[-52.3886,80.9394,64.4638],[-51.8426,81.3747,64.3637],[-51.5397,82.0039,64.4137],[-51.5397,82.7021,64.4638],[-51.8426,83.3313,64.3637],[-52.3886,83.7666,64.4137],[-53.0693,83.202,65.4207],[-53.6151,83.0034,65.4707],[-53.9054,82.5004,65.5208],[-53.8046,81.9285,65.4207],[-53.3597,81.5552,65.4707],[-52.7789,81.5552,65.5208],[-52.3341,81.9285,65.4207],[-52.2332,82.5004,65.4707],[-52.5236,83.0034,65.5208]]}});function f5(){let i=document.createElement("canvas");i.width=512,i.height=1024;let e=i.getContext("2d"),t=753;function n(){return t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296}function r(a,c,l,u,h,d){e.strokeStyle="rgb("+d+","+d+","+d+")",e.lineWidth=h,e.beginPath(),e.moveTo(a,c),e.lineTo(l,u),e.stroke()}function s(a,c,l,u,h,d,p){if(r(a,c,a+l,c+u,h,p),!!d)for(let g=1;g<12;g++){let v=g/12,m=g%2?1:-1,f=(1-v*.66)*(.14+n()*.37);s(a+v*l,c+v*u,f*(l*.68+m*u),f*(u*.69-m*l)*.78-3,h*.56,d-1,Math.round(p*(.69+.48*n())))}}r(256,1024,256,155,13,60),r(256,230,256,10,5,90);for(let a=0;a<173;a++){let c=a/173,l=(222-203*c)*(.45+.55*n()),u=830-c*820;s(256,u,l*(a%2?1:-1),l*(.25+n()*.36-.46*c),6-3*c,2,Math.round(60+95*n()+c*47))}let o=new Wr(i);return o.anisotropy=4,o}function zh(i,e){let t=new _n(new ln(1,1),new je({side:_t,uniforms:{needles:{value:f5()},snowfall:e},vertexShader:`varying vec2 st;varying vec3 p;void main(){
   st=uv;p=(instanceMatrix*vec4(position,1.)).xyz;
   gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:`varying vec2 st;varying vec3 p;uniform sampler2D needles;uniform float snowfall;
  void main(){
   vec4 ink=texture2D(needles,st);if(ink.a<.34)discard;
   float h=st.y;
   vec3 c=vec3(.056,.129,.143)*(.33+ink.r*.95)*(.65+.56*h);
   float snow=smoothstep(.28,.64,ink.r+.095*sin(p.z*3.1))*(.18+.82*h);
   c=mix(c,vec3(.36,.48,.59),snow*min(.74,snowfall*.44));
   gl_FragColor=vec4(mix(c,vec3(.2,.34,.47),1.-exp(-length(p-cameraPosition)*.00088)),1.);
  }`}),2e4),n=new wt;return t.count=0,i.add(t),(r,s,o,a,c)=>{for(let l=0;l<4;l++)n.position.set(r,s,o+c*.425),n.rotation.set(Math.PI/2,0,r+l*Math.PI/4,"ZXY"),n.scale.set(a*.57,c*1.15,1),n.updateMatrix(),t.setMatrixAt(t.count++,n.matrix)}}function kh(i,e){let t=[[.488,.109],[.51,.159],[.539,.178],[.566,.176],[.693,.155],[.738,.141],[.789,.107],[.829,.069],[.855,.042]],n=new Yr(t.map(([a,c])=>new Oe(c+.004,a-.6715)),48);n.rotateX(Math.PI/2);let r=new _n(n,new je({side:_t,vertexShader:"varying vec2 st; void main(){st=uv;gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 st;void main(){
   float seam=smoothstep(.009,.026,abs(fract(8.*st.x+.5)-.5));
   vec3 c=vec3(1.,.89,.66)*(.77+.28*sin(st.y*3.14));
   gl_FragColor=vec4(mix(vec3(.32,.18,.065),c,seam),1.);
  }`}),sa.shades.length);sa.shades.forEach((a,c)=>r.setMatrixAt(c,new Qe().makeTranslation(...a))),i.add(r);let s=new ut;s.setAttribute("position",new st(sa.flames.flat(),3));let o=new yi(s,new je({transparent:!0,depthWrite:!1,blending:Kr,uniforms:e,vertexShader:`uniform float clock;uniform float pixels;varying float brightness;
   void main(){
    vec4 eye=viewMatrix*vec4(position,1.);float d=-eye.z;
    brightness=(.88+.12*sin(clock*3.7+position.y*43.+position.z*28.))*(1.-smoothstep(38.,69.,d));
    eye.z+=.048;gl_Position=projectionMatrix*eye;
    gl_PointSize=clamp(.88*pixels/max(1.,d),6.,146.);
   }`,fragmentShader:`varying float brightness;void main(){
    vec2 q=gl_PointCoord-.5;float r=length(q);
    float flame=exp(-length(q*vec2(1.5,.69))*32.);
    gl_FragColor=vec4(vec3(1.,.56,.18)*(.59*exp(-9.*r)+flame*1.6)*brightness,1.);
   }`}));i.add(o)}var Il=bt(()=>{Bn();Bh()});var Hh,Vh=bt(()=>{Hh=[[90,-130,63.13,511.697],[90,-130,65.84,221],[76.83,-130,66,245.395],[77.87,-130,58.41,103.68],[103.17,-130,66,245.395],[102.13,-130,58.41,103.68],[90,-119,63.13,489.026],[90,-119,65.84,221],[76.83,-119,66,245.395],[77.87,-119,58.41,103.68],[103.17,-119,66,245.395],[102.13,-119,58.41,103.68],[90,-108,63.13,500.272],[90,-108,65.84,221],[76.83,-108,66,245.395],[77.87,-108,58.41,103.68],[103.17,-108,66,245.395],[102.13,-108,58.41,103.68],[90,-97,63.13,505.036],[90,-97,65.84,221],[76.83,-97,66,245.395],[77.87,-97,58.41,103.68],[103.17,-97,66,245.395],[102.13,-97,58.41,103.68],[90,-86,63.13,513.102],[90,-86,65.84,221],[76.83,-86,66,245.395],[77.87,-86,58.41,103.68],[103.17,-86,66,245.395],[102.13,-86,58.41,103.68],[90,-78,63.13,505.339],[90,-78,65.84,221],[76.83,-78,66,245.395],[77.87,-78,58.41,103.68],[103.17,-78,66,245.395],[102.13,-78,58.41,103.68],[90,-124.86,61.86,685.72],[84.29,-44.34,56.98,423.774],[81.69,-36.11,63.84,314.71],[95.71,-44.34,56.98,423.774],[98.31,-36.11,63.84,314.71],[59.406,-6.538,59.18,124.304],[54.254,-13.722,59.18,124.304],[48.241,1.47,59.18,124.304],[43.089,-5.714,59.18,124.304],[37.076,9.478,59.18,124.304],[31.923,2.294,59.18,124.304],[25.91,17.486,59.18,124.304],[20.758,10.303,59.18,124.304],[14.745,25.494,59.18,124.304],[9.593,18.311,59.18,124.304],[3.58,33.502,59.18,124.304],[-1.572,26.319,59.18,124.304],[43.671,-66.076,59.99,187.285],[32.076,-58.329,59.99,187.285],[24.329,-69.924,59.99,187.285],[35.924,-77.671,59.99,187.285],[34,-68,61.79,382.454],[39.478,-59.802,66.25,187.285],[25.802,-62.522,66.25,187.285],[28.522,-76.198,66.25,187.285],[42.198,-73.478,66.25,187.285],[34,-68,68.05,382.454],[43.671,-66.076,72.51,187.285],[32.076,-58.329,72.51,187.285],[24.329,-69.924,72.51,187.285],[35.924,-77.671,72.51,187.285],[34,-68,74.31,382.454],[39.478,-59.802,78.77,187.285],[25.802,-62.522,78.77,187.285],[28.522,-76.198,78.77,187.285],[42.198,-73.478,78.77,187.285],[34,-68,80.57,382.454],[43.671,-66.076,85.03,187.285],[32.076,-58.329,85.03,187.285],[24.329,-69.924,85.03,187.285],[35.924,-77.671,85.03,187.285],[34,-68,86.83,382.454],[39.478,-59.802,91.29,187.285],[25.802,-62.522,91.29,187.285],[28.522,-76.198,91.29,187.285],[42.198,-73.478,91.29,187.285],[34,-68,93.09,382.454],[43.671,-66.076,97.55,187.285],[32.076,-58.329,97.55,187.285],[24.329,-69.924,97.55,187.285],[35.924,-77.671,97.55,187.285],[34,-68,99.35,382.454],[39.478,-59.802,103.81,187.285],[25.802,-62.522,103.81,187.285],[28.522,-76.198,103.81,187.285],[42.198,-73.478,103.81,187.285],[34,-68,105.61,382.454],[34,-68,109.41,828.267],[-72.498,-181.399,57.31,65.85],[-72.707,-182.6,55.787,65.85],[-73.064,-183.716,54.021,65.85],[-74.353,-184.293,53.538,65.85],[-75.536,-184.932,54.181,65.85],[-75.729,-186.142,54.914,65.85],[-75.887,-187.373,56.541,65.85],[-124.498,-271.465,58.54,169.02],[-82.323,50.284,62.39,927.331],[-73.816,40.718,66.92,417.269],[-75.056,44.737,55.31,87.384],[-78.122,47.22,55.31,87.384],[-80.605,44.153,55.31,87.384],[-77.539,41.67,55.31,87.384],[-85.697,43.721,57.21,130.313],[-81.137,51.619,57.21,130.313],[-74.525,37.271,57.21,130.313],[-69.965,45.169,57.21,130.313],[-73.53,90.714,57.679,13.145],[-71.209,89.374,57.679,13.145],[-69.369,88.311,57.679,13.145],[-67.048,86.971,57.679,13.145],[-65.208,85.909,57.679,13.145],[-62.887,84.569,57.679,13.145],[-61.047,83.506,57.679,13.145],[-58.726,82.166,57.679,13.145],[-56.885,81.104,57.679,13.145],[-54.564,79.764,57.679,13.145],[-70.54,95.892,57.679,13.145],[-68.219,94.552,57.679,13.145],[-66.379,93.49,57.679,13.145],[-64.058,92.15,57.679,13.145],[-62.218,91.087,57.679,13.145],[-59.897,89.747,57.679,13.145],[-58.057,88.685,57.679,13.145],[-55.736,87.345,57.679,13.145],[-53.895,86.282,57.679,13.145],[-51.574,84.942,57.679,13.145],[-72.035,93.303,64.55,780.888],[-62.552,87.828,64.55,780.888],[-53.069,82.353,64.55,780.888],[-80.611,92.55,66.83,193.494],[-81.181,91.563,59.27,75.327],[-81.181,91.563,63.69,75.327],[-75.671,101.106,66.83,193.494],[-75.101,102.093,59.27,75.327],[-75.101,102.093,63.69,75.327],[-78.141,96.828,67.43,375],[-72.817,88.05,66.83,193.494],[-73.387,87.063,59.27,75.327],[-73.387,87.063,63.69,75.327],[-67.877,96.606,66.83,193.494],[-67.307,97.593,59.27,75.327],[-67.307,97.593,63.69,75.327],[-70.347,92.328,67.43,375],[-65.022,83.55,66.83,193.494],[-65.592,82.563,59.27,75.327],[-65.592,82.563,63.69,75.327],[-60.082,92.106,66.83,193.494],[-59.512,93.093,59.27,75.327],[-59.512,93.093,63.69,75.327],[-62.552,87.828,67.43,375],[-57.228,79.05,66.83,193.494],[-57.798,78.063,59.27,75.327],[-57.798,78.063,63.69,75.327],[-52.288,87.606,66.83,193.494],[-51.718,88.593,59.27,75.327],[-51.718,88.593,63.69,75.327],[-54.758,83.328,67.43,375],[-49.434,74.55,66.83,193.494],[-50.004,73.563,59.27,75.327],[-50.004,73.563,63.69,75.327],[-44.494,83.106,66.83,193.494],[-43.924,84.093,59.27,75.327],[-43.924,84.093,63.69,75.327],[-46.964,78.828,67.43,375],[-80.618,98.258,64.49,463.69],[-77.509,96.463,59.56,224.208],[-44.487,77.398,64.49,463.69],[-47.596,79.193,59.56,224.208],[10.335,130.213,52.55,240.416],[8.103,129.615,64.17,396.614],[1.97,135.042,52.55,240.416],[2.567,132.811,64.17,396.614],[-2.86,126.677,52.55,240.416],[-.629,127.275,64.17,396.614],[5.505,121.848,52.55,240.416],[4.907,124.079,64.17,396.614],[-.263,121.517,56.67,395.434],[-30.791,148.38,54.84,247.625],[-25.201,145.152,54.84,247.625],[-19.611,141.925,54.84,247.625],[-14.021,138.697,54.84,247.625],[-8.43,135.47,54.84,247.625],[-28.271,146.925,59.56,210.401],[-19.611,141.925,59.56,210.401],[-10.951,136.925,59.56,210.401],[15.905,121.42,54.84,247.625],[21.495,118.192,54.84,247.625],[27.085,114.965,54.84,247.625],[32.675,111.737,54.84,247.625],[38.266,108.51,54.84,247.625],[18.425,119.965,59.56,210.401],[27.085,114.965,59.56,210.401],[35.746,109.965,59.56,210.401],[-5.068,113.194,56.84,278.412],[12.842,144.215,56.84,278.412],[90.67,32.51,51.96,110.16],[115.23,32.51,41.64,110.16],[115.23,49.57,34.87,110.16],[135.71,49.57,26.43,110.16],[145.14,35.28,20.38,110.16],[162.54,35.28,13.18,110.16],[162.54,60,4.61,110.16],[193.67,60,5.41,227.39],[183.22,60,5.41,227.39],[174.83,60,5.41,227.39],[200.01,54.69,3.81,90.057],[200.01,65.31,3.81,90.057],[194.72,60,5.498,147.845],[184.4,60,6.296,147.669],[174.08,60,5.498,144.082],[188.01,52.208,5.719,225.395],[173.819,56.544,4.237,103.453],[188.01,67.792,5.719,218.471],[173.819,63.456,4.237,106.004],[147.64,-22.09,3.42,154.362],[147.64,-15.13,3.42,154.362],[136.98,-22.09,3.42,154.362],[136.98,-15.13,3.42,154.362],[126.32,-22.09,3.42,154.362],[126.32,-15.13,3.42,154.362],[125.74,-16.64,6.83,294.329],[124.859,-21.344,4.859,54.606],[124.859,-15.876,4.859,54.354],[130.754,-18.61,4.119,225.788],[-246.561,-139.724,99.66,147.647],[-242.81,-143.587,102.03,257.95],[-235.526,-141.372,100.9,231],[-185.137,-276.315,55.21,109.542],[-187.069,-269.542,55.11,68.278],[-179.387,-275.757,55.045,27.173],[-175.775,-269.503,55.045,26.974],[-185.641,-272.146,55.045,27.297],[-189.194,-265.294,54.865,18.918],[-218.143,61.748,69.87,242.053],[90,-69.937,64.33,763.139],[90,-69.937,64.64,308],[90,-64.013,64.503,763.139],[90,-64.013,64.813,308],[90,-57.987,64.33,763.139],[90,-57.987,64.64,308],[90,-52.739,64.503,763.139],[90,-52.739,64.813,308],[75.31,-67.11,64.04,391.196],[83.63,-67.11,57.62,160.296],[75.31,-61,64.04,391.196],[83.63,-61,57.62,160.296],[75.31,-54.89,64.04,391.196],[83.63,-54.89,57.62,160.296],[104.69,-67.11,64.04,391.196],[96.37,-67.11,57.62,160.296],[104.69,-61,64.04,391.196],[96.37,-61,57.62,160.296],[104.69,-54.89,64.04,391.196],[96.37,-54.89,57.62,160.296],[90,-50.68,66.22,323.221],[90,-69,58.69,409.921],[-122.606,-268.246,56.157,139],[-116.941,-258.208,54.681,139],[-111.275,-247.346,53.794,139],[-103.429,-233.384,53.106,139],[-92.954,-217.407,52.63,139],[-84.352,-203.293,53.863,139],[-76.996,-189.52,55.603,139],[-124.345,-271.129,58.008,258],[-117.618,-259.466,56.193,205],[-108.443,-242.032,54.892,205],[-99.978,-227.956,54.182,205],[-89.315,-211.734,54.292,205],[-79.811,-194.843,56.338,205],[-60.821,-147.934,89.28,257],[-49.355,-154.554,89.28,157],[-58.812,-154.094,102.3,286],[-100.056,-14.291,144.67,153],[-88.45,-13.831,147.12,123],[-179.46,-276.04,55.024,52],[-182.25,-276.38,55.34,27],[-178.03,-283.68,63.12,486],[-201.674,238.347,76.78,104],[-202.942,238.892,74.22,97],[-193.74,265.598,76.78,115.646],[-195.105,265.8,74.22,97],[-193.986,289.772,76.78,109.617],[-195.338,289.496,74.22,97],[-201.981,306.993,76.78,95.063],[-203.016,306.08,74.22,97],[-216.129,315.162,79.48,94.073],[-216.403,313.809,76.92,97],[-235.041,313.475,79.48,108.15],[-234.604,312.166,76.92,97],[-256.099,301.602,79.48,115.928],[-255.242,300.52,76.92,97],[-275.732,281.104,79.48,105.603],[-274.626,280.279,76.92,97],[-290.704,255.172,77.58,92.845],[-289.437,254.626,75.02,97],[-298.639,227.92,77.58,97.017],[-297.274,227.718,75.02,97],[-298.393,203.746,77.58,111.788],[-297.041,204.022,75.02,97],[-290.398,186.525,77.58,114.738],[-289.363,187.438,75.02,97],[-276.249,178.357,75.28,101.391],[-275.976,179.71,72.72,97],[-257.338,180.043,75.28,92.004],[-257.775,181.352,72.72,97],[-236.279,191.917,75.28,100.823],[-237.137,192.998,72.72,97],[-216.646,212.415,75.28,114.464],[-217.753,213.24,72.72,97],[-92.855,77.711,58.94,102],[-87.779,74.78,58.94,102],[-82.704,71.85,58.94,102],[-77.628,68.919,58.94,102],[-87.412,87.139,58.94,66],[-82.336,84.208,58.94,66],[-77.261,81.278,58.94,66],[-72.185,78.347,58.94,66],[-67.109,75.417,58.94,66],[-62.033,72.486,58.94,66],[-95.633,83.51,58.83,121],[-73.012,69.355,58.683,22.028],[-70.688,73.38,58.683,22.028],[-71.915,65.922,58.48,23.001],[-67.827,63.562,58.48,22.655],[-69.834,70.705,59.811,169.307],[-69.834,70.705,59.035,23.52],[-64.759,67.774,59.973,144.247],[-64.759,67.774,59.197,20.02],[-69.569,65.956,60.063,51],[-70.103,71.01,60.56,47],[-82.801,74.072,60.336,41],[-81.478,73.542,59.202,26],[-80.151,73.728,57.375,7.7],[-75.511,77.571,57.541,7.7],[-76.523,71.634,57.685,7.7],[-75.004,69.232,58.592,16.152],[-82.355,76.575,58.501,14.731],[-71.059,76.065,58.592,16.152],[-80.239,80.24,58.501,14.731],[-77.364,75.236,59.951,180.516],[-77.364,75.236,59.175,25.62],[-81.528,73.983,60.75,37],[-78.234,79.688,60.75,37],[-76.419,71.033,60.75,37],[-73.125,76.739,60.75,37],[-87.243,80.29,60.388,67],[-86.829,84.385,57.612,8.34],[-84.035,82.772,57.612,8.34],[-92.224,82.444,59.028,22.68],[-89.976,86.338,59.028,22.68],[-87.634,81.224,60.082,123.411],[-87.634,81.224,59.306,17.36],[-85.336,77.967,60.446,76],[-86.367,84.279,60.562,58],[-96.235,84.9,58.599,24.123],[-94.572,87.78,58.846,24.123],[-92.299,91.717,58.629,24.123],[-91,88.162,58.703,18.045],[-91.167,90.227,60.743,63],[-93.706,85.432,60.386,42],[-92.501,88.277,56.598,13],[-84.165,104.043,57.678,8.25],[-81.832,102.696,57.678,8.25],[-86.156,99.073,60.367,142.235],[-86.156,99.073,59.591,20.02],[-88.653,95.002,60.812,79.6],[-83.808,103.394,60.812,79.6],[-83.789,97.594,58.395,21.165],[-81.603,101.379,58.395,21.165],[-83.086,99.638,60.225,54],[-89.191,95.368,61.051,48],[-84.3,102.038,59.235,62],[-87.057,97.871,60.029,57],[-78.632,91.496,66.351,189],[-73.769,99.919,66.351,189],[49.68,-68,59.12,45],[48.48643106977698,-61.99952378051539,59.12,45],[45.08743432900506,-56.91256567099494,59.12,45],[40.00047621948461,-53.51356893022302,59.12,45],[34,-52.32,59.12,45],[27.999523780515393,-53.51356893022302,59.12,45],[22.912565670994937,-56.91256567099494,59.12,45],[19.513568930223023,-61.99952378051539,59.12,45],[18.32,-68,59.12,45],[19.513568930223023,-74.00047621948461,59.12,45],[22.912565670994933,-79.08743432900506,59.12,45],[27.999523780515382,-82.48643106977697,59.12,45],[34,-83.68,59.12,45],[40.00047621948461,-82.48643106977697,59.12,45],[45.08743432900506,-79.08743432900506,59.12,45],[48.48643106977697,-74.00047621948461,59.12,45],[49.68,-68,65.38,45],[48.48643106977698,-61.99952378051539,65.38,45],[45.08743432900506,-56.91256567099494,65.38,45],[40.00047621948461,-53.51356893022302,65.38,45],[34,-52.32,65.38,45],[27.999523780515393,-53.51356893022302,65.38,45],[22.912565670994937,-56.91256567099494,65.38,45],[19.513568930223023,-61.99952378051539,65.38,45],[18.32,-68,65.38,45],[19.513568930223023,-74.00047621948461,65.38,45],[22.912565670994933,-79.08743432900506,65.38,45],[27.999523780515382,-82.48643106977697,65.38,45],[34,-83.68,65.38,45],[40.00047621948461,-82.48643106977697,65.38,45],[45.08743432900506,-79.08743432900506,65.38,45],[48.48643106977697,-74.00047621948461,65.38,45],[49.68,-68,71.64,45],[48.48643106977698,-61.99952378051539,71.64,45],[45.08743432900506,-56.91256567099494,71.64,45],[40.00047621948461,-53.51356893022302,71.64,45],[34,-52.32,71.64,45],[27.999523780515393,-53.51356893022302,71.64,45],[22.912565670994937,-56.91256567099494,71.64,45],[19.513568930223023,-61.99952378051539,71.64,45],[18.32,-68,71.64,45],[19.513568930223023,-74.00047621948461,71.64,45],[22.912565670994933,-79.08743432900506,71.64,45],[27.999523780515382,-82.48643106977697,71.64,45],[34,-83.68,71.64,45],[40.00047621948461,-82.48643106977697,71.64,45],[45.08743432900506,-79.08743432900506,71.64,45],[48.48643106977697,-74.00047621948461,71.64,45],[49.68,-68,77.9,45],[48.48643106977698,-61.99952378051539,77.9,45],[45.08743432900506,-56.91256567099494,77.9,45],[40.00047621948461,-53.51356893022302,77.9,45],[34,-52.32,77.9,45],[27.999523780515393,-53.51356893022302,77.9,45],[22.912565670994937,-56.91256567099494,77.9,45],[19.513568930223023,-61.99952378051539,77.9,45],[18.32,-68,77.9,45],[19.513568930223023,-74.00047621948461,77.9,45],[22.912565670994933,-79.08743432900506,77.9,45],[27.999523780515382,-82.48643106977697,77.9,45],[34,-83.68,77.9,45],[40.00047621948461,-82.48643106977697,77.9,45],[45.08743432900506,-79.08743432900506,77.9,45],[48.48643106977697,-74.00047621948461,77.9,45],[49.68,-68,84.16,45],[48.48643106977698,-61.99952378051539,84.16,45],[45.08743432900506,-56.91256567099494,84.16,45],[40.00047621948461,-53.51356893022302,84.16,45],[34,-52.32,84.16,45],[27.999523780515393,-53.51356893022302,84.16,45],[22.912565670994937,-56.91256567099494,84.16,45],[19.513568930223023,-61.99952378051539,84.16,45],[18.32,-68,84.16,45],[19.513568930223023,-74.00047621948461,84.16,45],[22.912565670994933,-79.08743432900506,84.16,45],[27.999523780515382,-82.48643106977697,84.16,45],[34,-83.68,84.16,45],[40.00047621948461,-82.48643106977697,84.16,45],[45.08743432900506,-79.08743432900506,84.16,45],[48.48643106977697,-74.00047621948461,84.16,45],[49.68,-68,90.42,45],[48.48643106977698,-61.99952378051539,90.42,45],[45.08743432900506,-56.91256567099494,90.42,45],[40.00047621948461,-53.51356893022302,90.42,45],[34,-52.32,90.42,45],[27.999523780515393,-53.51356893022302,90.42,45],[22.912565670994937,-56.91256567099494,90.42,45],[19.513568930223023,-61.99952378051539,90.42,45],[18.32,-68,90.42,45],[19.513568930223023,-74.00047621948461,90.42,45],[22.912565670994933,-79.08743432900506,90.42,45],[27.999523780515382,-82.48643106977697,90.42,45],[34,-83.68,90.42,45],[40.00047621948461,-82.48643106977697,90.42,45],[45.08743432900506,-79.08743432900506,90.42,45],[48.48643106977697,-74.00047621948461,90.42,45],[49.68,-68,96.68,45],[48.48643106977698,-61.99952378051539,96.68,45],[45.08743432900506,-56.91256567099494,96.68,45],[40.00047621948461,-53.51356893022302,96.68,45],[34,-52.32,96.68,45],[27.999523780515393,-53.51356893022302,96.68,45],[22.912565670994937,-56.91256567099494,96.68,45],[19.513568930223023,-61.99952378051539,96.68,45],[18.32,-68,96.68,45],[19.513568930223023,-74.00047621948461,96.68,45],[22.912565670994933,-79.08743432900506,96.68,45],[27.999523780515382,-82.48643106977697,96.68,45],[34,-83.68,96.68,45],[40.00047621948461,-82.48643106977697,96.68,45],[45.08743432900506,-79.08743432900506,96.68,45],[48.48643106977697,-74.00047621948461,96.68,45],[49.68,-68,102.94,45],[48.48643106977698,-61.99952378051539,102.94,45],[45.08743432900506,-56.91256567099494,102.94,45],[40.00047621948461,-53.51356893022302,102.94,45],[34,-52.32,102.94,45],[27.999523780515393,-53.51356893022302,102.94,45],[22.912565670994937,-56.91256567099494,102.94,45],[19.513568930223023,-61.99952378051539,102.94,45],[18.32,-68,102.94,45],[19.513568930223023,-74.00047621948461,102.94,45],[22.912565670994933,-79.08743432900506,102.94,45],[27.999523780515382,-82.48643106977697,102.94,45],[34,-83.68,102.94,45],[40.00047621948461,-82.48643106977697,102.94,45],[45.08743432900506,-79.08743432900506,102.94,45],[48.48643106977697,-74.00047621948461,102.94,45]]});var Et,pr,p5,Gh,Wh,m5,Xh,qh,Yh,g5,Zh,v5,x4,Ul,zn,Je,ss,os,Je,Je,Je,Je,Jh,Je,_5,x5,Pl,hn,Dl,$h,oa,y5,en,M5,S5,b5,Ll,Kh,w5,T5,Qh=bt(()=>{Et=Uint8Array,pr=Uint16Array,p5=Int32Array,Gh=new Et([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Wh=new Et([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),m5=new Et([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Xh=function(i,e){for(var t=new pr(31),n=0;n<31;++n)t[n]=e+=1<<i[n-1];for(var r=new p5(t[30]),n=1;n<30;++n)for(var s=t[n];s<t[n+1];++s)r[s]=s-t[n]<<5|n;return{b:t,r}},qh=Xh(Gh,2),Yh=qh.b,g5=qh.r;Yh[28]=258,g5[258]=28;Zh=Xh(Wh,0),v5=Zh.b,x4=Zh.r,Ul=new pr(32768);for(Je=0;Je<32768;++Je)zn=(Je&43690)>>1|(Je&21845)<<1,zn=(zn&52428)>>2|(zn&13107)<<2,zn=(zn&61680)>>4|(zn&3855)<<4,Ul[Je]=((zn&65280)>>8|(zn&255)<<8)>>1;ss=(function(i,e,t){for(var n=i.length,r=0,s=new pr(e);r<n;++r)i[r]&&++s[i[r]-1];var o=new pr(e);for(r=1;r<e;++r)o[r]=o[r-1]+s[r-1]<<1;var a;if(t){a=new pr(1<<e);var c=15-e;for(r=0;r<n;++r)if(i[r])for(var l=r<<4|i[r],u=e-i[r],h=o[i[r]-1]++<<u,d=h|(1<<u)-1;h<=d;++h)a[Ul[h]>>c]=l}else for(a=new pr(n),r=0;r<n;++r)i[r]&&(a[r]=Ul[o[i[r]-1]++]>>15-i[r]);return a}),os=new Et(288);for(Je=0;Je<144;++Je)os[Je]=8;for(Je=144;Je<256;++Je)os[Je]=9;for(Je=256;Je<280;++Je)os[Je]=7;for(Je=280;Je<288;++Je)os[Je]=8;Jh=new Et(32);for(Je=0;Je<32;++Je)Jh[Je]=5;_5=ss(os,9,1),x5=ss(Jh,5,1),Pl=function(i){for(var e=i[0],t=1;t<i.length;++t)i[t]>e&&(e=i[t]);return e},hn=function(i,e,t){var n=e/8|0;return(i[n]|i[n+1]<<8)>>(e&7)&t},Dl=function(i,e){var t=e/8|0;return(i[t]|i[t+1]<<8|i[t+2]<<16)>>(e&7)},$h=function(i){return(i+7)/8|0},oa=function(i,e,t){return(e==null||e<0)&&(e=0),(t==null||t>i.length)&&(t=i.length),new Et(i.subarray(e,t))},y5=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],en=function(i,e,t){var n=new Error(e||y5[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,en),!t)throw n;return n},M5=function(i,e,t,n){var r=i.length,s=n?n.length:0;if(!r||e.f&&!e.l)return t||new Et(0);var o=!t,a=o||e.i!=2,c=e.i;o&&(t=new Et(r*3));var l=function(ke){var vt=t.length;if(ke>vt){var I=new Et(Math.max(vt*2,ke));I.set(t),t=I}},u=e.f||0,h=e.p||0,d=e.b||0,p=e.l,g=e.d,v=e.m,m=e.n,f=r*8;do{if(!p){u=hn(i,h,1);var w=hn(i,h+1,3);if(h+=3,w)if(w==1)p=_5,g=x5,v=9,m=5;else if(w==2){var T=hn(i,h,31)+257,C=hn(i,h+10,15)+4,P=T+hn(i,h+5,31)+1;h+=14;for(var S=new Et(P),y=new Et(19),R=0;R<C;++R)y[m5[R]]=hn(i,h+R*3,7);h+=C*3;for(var L=Pl(y),F=(1<<L)-1,W=ss(y,L,1),R=0;R<P;){var G=W[hn(i,h,F)];h+=G&15;var b=G>>4;if(b<16)S[R++]=b;else{var z=0,X=0;for(b==16?(X=3+hn(i,h,3),h+=2,z=S[R-1]):b==17?(X=3+hn(i,h,7),h+=3):b==18&&(X=11+hn(i,h,127),h+=7);X--;)S[R++]=z}}var k=S.subarray(0,T),Q=S.subarray(T);v=Pl(k),m=Pl(Q),p=ss(k,v,1),g=ss(Q,m,1)}else en(1);else{var b=$h(h)+4,_=i[b-4]|i[b-3]<<8,E=b+_;if(E>r){c&&en(0);break}a&&l(d+_),t.set(i.subarray(b,E),d),e.b=d+=_,e.p=h=E*8,e.f=u;continue}if(h>f){c&&en(0);break}}a&&l(d+131072);for(var le=(1<<v)-1,de=(1<<m)-1,Ee=h;;Ee=h){var z=p[Dl(i,h)&le],He=z>>4;if(h+=z&15,h>f){c&&en(0);break}if(z||en(2),He<256)t[d++]=He;else if(He==256){Ee=h,p=null;break}else{var Ze=He-254;if(He>264){var R=He-257,Ne=Gh[R];Ze=hn(i,h,(1<<Ne)-1)+Yh[R],h+=Ne}var Z=g[Dl(i,h)&de],$=Z>>4;Z||en(3),h+=Z&15;var Q=v5[$];if($>3){var Ne=Wh[$];Q+=Dl(i,h)&(1<<Ne)-1,h+=Ne}if(h>f){c&&en(0);break}a&&l(d+131072);var fe=d+Ze;if(d<Q){var Ce=s-Q,ye=Math.min(Q,fe);for(Ce+d<0&&en(3);d<ye;++d)t[d]=n[Ce+d]}for(;d<fe;++d)t[d]=t[d-Q]}}e.l=p,e.p=Ee,e.b=d,e.f=u,p&&(u=1,e.m=v,e.d=g,e.n=m)}while(!u);return d!=t.length&&o?oa(t,0,d):t.subarray(0,d)},S5=new Et(0),b5=function(i){(i[0]!=31||i[1]!=139||i[2]!=8)&&en(6,"invalid gzip data");var e=i[3],t=10;e&4&&(t+=(i[10]|i[11]<<8)+2);for(var n=(e>>3&1)+(e>>4&1);n>0;n-=!i[t++]);return t+(e&2)},Ll=(function(){function i(e,t){typeof e=="function"&&(t=e,e={}),this.ondata=t;var n=e&&e.dictionary&&e.dictionary.subarray(-32768);this.s={i:0,b:n?n.length:0},this.o=new Et(32768),this.p=new Et(0),n&&this.o.set(n)}return i.prototype.e=function(e){if(this.ondata||en(5),this.d&&en(4),!this.p.length)this.p=e;else if(e.length){var t=new Et(this.p.length+e.length);t.set(this.p),t.set(e,this.p.length),this.p=t}},i.prototype.c=function(e){this.s.i=+(this.d=e||!1);var t=this.s.b,n=M5(this.p,this.s,this.o);this.ondata(oa(n,t,this.s.b),this.d),this.o=oa(n,this.s.b-32768),this.s.b=this.o.length,this.p=oa(this.p,this.s.p/8|0),this.s.p&=7},i.prototype.push=function(e,t){this.e(e),this.c(t)},i})(),Kh=(function(){function i(e,t){this.v=1,this.r=0,Ll.call(this,e,t)}return i.prototype.push=function(e,t){if(Ll.prototype.e.call(this,e),this.r+=e.length,this.v){var n=this.p.subarray(this.v-1),r=n.length>3?b5(n):4;if(r>n.length){if(!t)return}else this.v>1&&this.onmember&&this.onmember(this.r-n.length);this.p=n.subarray(r),this.v=0}Ll.prototype.c.call(this,t),this.s.f&&!this.s.l&&!t&&(this.v=$h(this.s.p)+9,this.s={i:0},this.o=new Et(0),this.push(new Et(0),t))},i})(),w5=typeof TextDecoder<"u"&&new TextDecoder,T5=0;try{w5.decode(S5,{stream:!0}),T5=1}catch{}});var eu,jh=bt(()=>{eu=[[.73,.56,.36],[.55,.44,.3],[.37,.32,.24],[.22,.18,.14],[.08,.13,.18],[.15,.18,.23],[.64,.57,.44],[.34,.28,.22],[.59,.44,.28],[.85,.7,.47],[.94,.79,.57],[.49,.39,.27],[.19,.16,.15],[.13,.16,.18],[.17,.35,.32],[.19,.06,.03],[.11,.06,.04],[.42,.23,.12],[.85,.56,.16],[1,.62,.18],[.06,.06,.05],[.05,.04,.04],[.02,.02,.04],[.02,.05,.07],[.06,.12,.18],[.49,.18,.06],[.93,.42,.09],[.11,.08,.09],[1,.87,.3],[1,1,.68],[.95,.83,.61],[.17,.38,.38],[.07,.16,.33],[.03,.2,.14],[.57,.07,.07],[.92,.54,.09],[1,.65,.14],[1,1,.51],[.1,.35,.46],[.39,.07,.06],[.03,.11,.24],[1,.95,.61],[.12,.42,.27],[.02,.04,.09],[.23,.46,.42],[.22,.27,.11],[.44,.32,.2],[.14,.07,.04],[.04,.06,.03],[.05,.09,.05],[.09,.14,.05],[.17,.21,.05],[.25,.17,.04],[.23,.08,.03],[.37,.16,.04],[.4,.28,.07],[.04,.05,.02],[.1,.13,.04],[.24,.22,.11],[.18,.15,.13],[.03,.18,.25],[.32,.43,.51],[.19,.31,.08],[.18,.14,.1],[.08,.16,.14],[.29,.04,.04],[.07,.03,.04],[.37,.11,.05],[.02,.03,.05],[.13,.07,.04],[.1,.2,.15],[.35,.18,.07],[.26,.13,.08],[.26,.23,.27],[.08,.07,.04],[.04,.08,.08],[.54,.35,.14],[.82,.61,.34],[.07,.14,.09],[.13,.05,.03],[.27,.11,.05],[.93,.56,.26],[.2,.35,.43],[.77,.67,.51],[.05,.11,.12],[.37,.21,.12],[.56,.21,.12],[.21,.35,.09],[.09,.23,.08],[1,.59,.04],[.22,.27,.56],[1,.19,.13],[.19,.13,.09],[.15,.38,.37],[.63,.87,.97],[.8,.8,.8],[.16,.25,.27],[.01,.01,.01],[.18,.13,.07],[.08,.15,.03],[.61,.34,.11],[.06,.04,.02],[.61,.34,.11],[.01,.04,.02],[.12,.17,.05],[.2,.24,.04],[.74,.27,.18],[.24,.16,.11],[.24,.16,.11],[.24,.16,.11],[.42,.23,.12],[.19,.06,.03],[.24,.16,.11],[.8,.8,.8],[.33,.32,.07],[.03,.05,.04],[.37,.09,.03],[.24,.1,.03],[.28,.22,.09],[.54,.29,.1],[1,.52,.06],[.45,.08,.01],[.36,.14,.03],[.06,.09,.03],[.22,.17,.04],[.33,.33,.3],[.84,.43,.15],[.17,.13,.04],[.47,.34,.12],[.75,.93,.93],[.91,.98,.99],[.49,.39,.27],[.08,.13,.18],[.08,.14,.03],[.12,.17,.06],[.05,.08,.05],[.33,.2,.06],[.19,.21,.04],[.12,.11,.03],[.29,.1,.17],[.46,.33,.12],[.24,.28,.06],[.01,.01,0],[.05,.01,.01],[.03,.01,.01],[.74,.65,.47],[.74,.65,.47],[.15,.01,.01],[0,.01,.01],[.45,.23,.05],[.07,.01,.01],[.17,.14,.09],[.04,.02,.01],[.04,.01,.01],[.02,.03,.01],[.01,.01,.01],[.15,.05,.02],[1,.53,.15],[.02,.01,.01],[.07,.03,.02],[.01,.02,.01],[.22,.13,.07],[.22,.13,.07],[.22,.13,.07],[.22,.13,.07],[.22,.13,.07],[.22,.13,.07],[.22,.13,.07],[.22,.13,.07],[.22,.13,.07],[.6,.38,.21],[.09,.02,0],[.51,.33,.12],[.01,0,0],[1,.61,.16],[1,.61,.16],[1,.61,.16],[1,.61,.16],[1,.61,.16],[1,.61,.16],[.12,.04,.01],[.31,.17,.07],[.08,.02,.02],[.08,.02,.02],[.08,.02,.02],[.01,.01,.02],[.41,.34,.23],[.22,.08,.02],[.05,.02,.01],[.02,.04,.03],[0,.01,.01],[.3,.08,.02],[.12,.06,.04],[.26,.16,.07],[.55,.38,.22],[.47,.23,.07],[.16,.13,.02],[.02,0,.01],[.8,.8,.8],[.01,.03,.02],[.02,.03,.02],[.02,.04,.02],[.02,.03,.02],[.04,.06,.02],[.02,.02,.02],[.67,.61,.49],[.02,.03,.08],[.01,.04,.03],[.24,.02,.02],[.5,.22,.02],[.67,.61,.46],[.8,.8,.8],[.8,.8,.8],[.8,.8,.8],[.8,.8,.8],[.8,.8,.8],[.8,.8,.8],[.8,.8,.8],[.8,.8,.8],[.8,.8,.8],[.8,.8,.8]]});async function tu(i,e){let t;if(window[i]){let s=window[i];if(window[i]=null,Uint8Array.fromBase64)t=new Response(Uint8Array.fromBase64(s));else{let o=atob(s),a=new Uint8Array(o.length);for(let c=0;c<o.length;c++)a[c]=o.charCodeAt(c);t=new Response(a)}}else t=await fetch("assets/"+i.toLowerCase()+".gz");if(!t.ok)throw new Error(i+" "+t.status);let n=t.body;if(e){let s=Number(t.headers.get("Content-Length")),o=0,a=-1;n=n.pipeThrough(new TransformStream({transform(c,l){o+=c.byteLength;let u=Math.floor(o/1048576);u!==a&&(a=u,e(o,s)),l.enqueue(c)}}))}if(typeof DecompressionStream=="function")return n.pipeThrough(new DecompressionStream("gzip"));let r;return n.pipeThrough(new TransformStream({start(s){r=new Kh(o=>{o.length&&s.enqueue(o)})},transform(s){r.push(s)},flush(){r.push(new Uint8Array,!0)}}))}async function as(i){return new Uint8Array(await new Response(await tu(i)).arrayBuffer())}async function nu(i,e,t){let n=(await tu("WORLD",t)).getReader(),r=new Uint8Array;async function s(_){if(!r.length){let C=await n.read();if(C.done)throw new Error("Incomplete WORLD file");r=C.value}if(_<=r.length){let C=r.subarray(0,_);return r=r.subarray(_),C}let E=new Uint8Array(_),T=0;for(;T<_;){let C=Math.min(_-T,r.length);if(E.set(r.subarray(0,C),T),T+=C,r=r.subarray(C),T<_){let P=await n.read();if(P.done)throw new Error("Incomplete WORLD file");r=P.value}}return E}let o=_=>new DataView(_.buffer,_.byteOffset,_.byteLength),a=[];function c(_,E){_.computeBoundingBox(),_.computeBoundingSphere();let T=new ft(_,e);T.level=E,T.matrixAutoUpdate=!1,i.add(T),a.push(T)}function l(_,E,T,C){let P=new ut;return P.setAttribute("position",new Ye(_,3)),P.setAttribute("kind",new Ye(E,1)),P.setAttribute("heat",new Ye(T,1,!0)),C&&(P.setAttribute("visibility",new Ye(new Uint8Array(E.length).fill(160),1,!0)),P.setAttribute("outdoors",new Ye(new Uint8Array(E.length),1,!0))),C&&P.setAttribute("uv",new Ye(C,2)),P}for(;;){let _=o(await s(4)).getUint32(0,!0);if(_===10)break;let E=o(await s(32)),T=E.getUint32(0,!0),C=E.getUint32(4,!0),P=[8,12,16].map(G=>E.getFloat32(G,!0)),S=[20,24,28].map(G=>E.getFloat32(G,!0)),y=await s(T*10+C*2),R=0,L=new Float32Array(T*3);for(let G=0;G<3;G++,R+=T*2)for(let z=0;z<T;z++)L[z*3+G]=P[G]+(y[R+z]+256*y[R+T+z])*S[G];let F=l(L,y.slice(R,R+T),y.slice(R+T,R+2*T));R+=2*T,F.setAttribute("visibility",new Ye(y.slice(R,R+T),1,!0)),F.setAttribute("outdoors",new Ye(y.slice(R+T,R+2*T),1,!0)),R+=2*T;let W=new Uint16Array(C);for(let G=0,z=0;G<C;G++)W[G]=z=z+y[R+G]+256*y[R+C+G]&65535;F.setIndex(new Ye(W,1)),c(F,_)}let u=o(await s(4)).getUint32(0,!0);for(let _=0;_<u;_+=12e3){let E=Math.min(12e3,u-_),T=new Float32Array(E*3),C=new Float32Array(E*2),P=new Uint8Array(E),S=new Uint8Array(E),y=o(await s(E*28)),R=0,L=()=>{let F=y.getFloat32(R,!0);return R+=4,F};for(let F=0;F<E;F++)T[3*F]=L(),T[3*F+1]=L(),T[3*F+2]=L(),C[F*2]=L(),C[F*2+1]=L(),P[F]=L(),S[F]=L()*255;c(l(T,P,S,C),1)}let h=e?.uniforms?.snowfall||{value:0},d=typeof document>"u"?()=>{}:zh(i,h),p=new _n(new qr(1,1,7,1),new je({uniforms:{snowfall:h},vertexShader:`varying vec3 p;varying float h; void main(){
   h=position.y+.5; p=(instanceMatrix*vec4(position,1.)).xyz;
   gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:`varying vec3 p;varying float h;uniform float snowfall;void main(){
    vec3 n=normalize(cross(dFdx(p),dFdy(p)));
    float bark=fract(sin(dot(floor(p*5.),vec3(.48,15.3,3.2)))*1524.);
    if(h<.07+bark*.09) discard;
    vec3 c=vec3(.045,.103,.118)*(.87+.28*bark)*(.55+max(dot(n,vec3(-.6,-.4,.6)),0.)+.45*h);
    c+=vec3(.112,.157,.205)*smoothstep(.23,.92,h)*(.41+.59*bark)*min(1.55,snowfall);
    gl_FragColor=vec4(mix(c,vec3(.2,.32,.46),1.-exp(-length(p-cameraPosition)*.00094)),1.);
  }`}),4e4),g=0,v=new wt,m=new Uint8Array(await new Response(new ReadableStream({async pull(_){if(r.length){_.enqueue(r),r=new Uint8Array;return}let E=await n.read();E.done?_.close():_.enqueue(E.value)},cancel:_=>n.cancel(_)})).arrayBuffer()),f=0,w=o(m),b=()=>{let _=w.getFloat32(f,!0);return f+=4,_};for(;f<m.length;){let _=b(),E=b(),T=b(),C=b(),P=b(),S=b(),y=b();y===1&&d(_,E,T,C,S);for(let R=0;R<(y===1?1:2);R++)v.position.set(_,E,T+S*(y===1?.47:.39+.2*R)),v.scale.set(C*(y===1?.108:.48-.14*R),S*(y===1?.72:.87),P*(y===1?.108:.48-.14*R)),v.rotation.set(Math.PI/2,_+R,.086*Math.sin(_+R*8)),v.updateMatrix(),p.setMatrixAt(g++,v.matrix)}return p.count=g,i.add(p),a}function iu(){let i=new Uint8Array(1024);for(let[t,n]of eu.entries()){let r=n.map(o=>Math.pow(o,.55));[0,1,9,10,11].includes(t)&&(r[2]*=1.12),[4,5,13].includes(t)&&r.splice(0,3,.21,.32,.44),(t===58||t===59)&&r.splice(0,3,.27,.32,.34);let s=0;[28,81,100,102,122,126,149,157,170,174,175,176,177,178,179].includes(t)&&(s=255),t===25&&(s=180),t===26&&(s=239),t===27&&(s=75),t===24&&(s=36),(t===31||t===44)&&(s=95),i.set([...r.map(o=>Math.min(255,255*o)),s],t*4)}let e=new an(i,256,1);return e.needsUpdate=!0,e}function ru(i){let e=new gn,t=new aa,n=new aa(999,999,999),r=new Qt,s=new aa,o=new aa,a=[];function c(l){if(!(n.distanceToSquared(l)<2.25)){n.copy(l),r.min.copy(l),r.max.copy(l),r.expandByScalar(2.2),a=[];for(let u of i){let h=u.geometry;if(!h.index||!r.intersectsBox(h.boundingBox))continue;let d=h.attributes.position,p=h.solid||h.index.array;for(let g=0;g<p.length;g+=3)e.a.fromBufferAttribute(d,p[g]),e.b.fromBufferAttribute(d,p[g+1]),e.c.fromBufferAttribute(d,p[g+2]),r.intersectsTriangle(e)&&a.push(e.clone())}}}return(l,u,h)=>{let d=h?1:Math.max(1,Math.ceil(u.length()/.105));o.copy(u).divideScalar(d);for(let p=0;p<d;p++){if(l.add(o),!h){c(l);for(let g of a){g.closestPointToPoint(l,t),s.subVectors(l,t);let v=s.lengthSq();v<.04&&v>1e-11&&l.addScaledVector(s,.2/Math.sqrt(v)-1)}}l.x=Mn.clamp(l.x,-595,760),l.y=Mn.clamp(l.y,-595,595)}}}var aa,ls=bt(()=>{Il();Qh();Bn();jh();aa=O});async function su(i){let e=Hh.map(c=>new lt(...c)),t={lamps:{value:e.slice(0,24)},clock:{value:0},palette:{value:iu()},reflecting:{value:!1},waterTex:{value:null}};await Promise.all(["wall","rock","roof","wood","floor","sky","atlas","medieval_blocks_02","monastery_stone_floor","dark_wood","rock_surface","roof_slates_03"].map(async c=>{let l=await new $r().loadAsync(window.PICS?.[c]||"assets/"+c+".jpg");l.wrapS=_i,c!=="sky"&&(l.wrapT=_i),l.anisotropy=4,t[c+"Map"]={value:l}}));let n=new je({uniforms:t,side:_t,vertexShader:`attribute float kind,heat,visibility,outdoors;
 varying float warm,access,daylight;varying vec2 st;varying vec3 p;flat varying float id;
 void main(){p=position;st=uv;id=kind;warm=heat;access=visibility;daylight=outdoors;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:Nl+`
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
 }`}),r=new ft(new Zr(6100,48,26),new je({uniforms:t,side:Tt,depthWrite:!1,vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*p,1.);gl_Position.z=gl_Position.w;}",fragmentShader:Nl+`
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
 }`}));r.frustumCulled=!1,r.renderOrder=100,i.add(r);let s=new ft(new ln(11e3,11e3),new je({uniforms:t,vertexShader:"varying vec3 p;varying vec4 screen;void main(){p=position;screen=gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:Nl+`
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
 }`}));i.add(s);let o=new O(1e3,1e3,1e3);function a(c){if(!(o.distanceToSquared(c)<.16)){o.copy(c);for(let l of e)l.priority=c.distanceToSquared(l)/(1+Math.sqrt(l.w)*.052);e.sort((l,u)=>l.priority-u.priority);for(let l=0;l<24;l++)t.lamps.value[l]=e[l]}}return{shader:n,water:s,u:t,updateLights:a}}var Nl,ou=bt(()=>{Vh();Bn();ls();Nl=`
uniform float clock;
varying vec3 p;
const vec3 moon=vec3(-.612,-.758,.226);
const vec3 haze=vec3(.193,.351,.525);
float rand(vec2 a){vec3 q=fract(vec3(a.xyx)*vec3(.1031,.103,.0973));q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
`});var la,Fl=bt(()=>{la=[[13.431,118.545,52.221,.777],[15.245,117.497,52.455,1.11],[17.059,116.45,52.253,.824],[18.873,115.403,52.384,1.009],[20.687,114.355,52.371,.99],[22.501,113.308,52.246,.813],[24.315,112.261,52.343,.951],[26.129,111.213,52.471,1.133],[27.943,110.166,52.533,1.221],[29.757,109.119,52.544,1.237],[31.571,108.072,52.575,1.281],[33.385,107.024,52.37,.989],[35.199,105.977,52.177,.715],[37.013,104.93,52.206,.756],[17.158,125,52.18,.719],[18.972,123.953,52.237,.8],[20.786,122.905,52.324,.924],[22.6,121.858,52.449,1.101],[24.414,120.811,52.495,1.167],[26.228,119.764,52.3,.89],[28.042,118.716,52.509,1.186],[29.856,117.669,52.258,.83],[31.67,116.622,52.203,.752],[33.484,115.574,52.426,1.069],[35.298,114.527,52.551,1.247],[37.112,113.48,52.413,1.05],[38.926,112.432,52.382,1.007],[40.74,111.385,52.364,.981],[-33.265,145.505,52.413,1.05],[-31.451,144.457,52.399,1.03],[-29.637,143.41,52.276,.856],[-27.823,142.363,52.264,.84],[-26.009,141.315,52.422,1.063],[-24.195,140.268,52.363,.98],[-22.381,139.221,52.335,.94],[-20.567,138.173,52.191,.736],[-18.753,137.126,52.289,.875],[-16.939,136.079,52.511,1.19],[-15.125,135.031,52.426,1.069],[-13.311,133.984,52.385,1.011],[-11.497,132.937,52.168,.703],[-9.683,131.89,52.479,1.144],[-29.538,151.96,52.529,1.215],[-27.724,150.913,52.42,1.06],[-25.91,149.865,52.218,.774],[-24.096,148.818,52.219,.775],[-22.282,147.771,52.556,1.254],[-20.468,146.724,52.531,1.218],[-18.654,145.676,52.279,.86],[-16.84,144.629,52.158,.688],[-15.026,143.582,52.37,.989],[-13.212,142.534,52.338,.945],[-11.398,141.487,52.556,1.254],[-9.584,140.44,52.16,.691],[-7.77,139.392,52.192,.737],[-5.956,138.345,52.468,1.129],[13.387,137.631,52.462,1.12],[14.327,139.259,52.294,.882],[15.267,140.887,52.413,1.051],[16.207,142.515,52.268,.845],[17.147,144.143,52.396,1.026],[18.087,145.771,52.253,.824],[19.027,147.4,52.368,.986],[19.967,149.028,52.368,.986],[6.868,141.395,52.407,1.042],[7.808,143.023,52.283,.866],[8.748,144.651,52.335,.94],[9.688,146.279,52.467,1.127],[10.628,147.907,52.283,.866],[11.568,149.535,52.522,1.206],[12.508,151.163,52.357,.972],[13.448,152.791,52.337,.943],[-4.585,107.673,52.348,.958],[-3.635,109.319,52.339,.945],[-2.685,110.964,52.217,.773],[-1.735,112.61,52.283,.866],[-.785,114.255,52.225,.784],[.165,115.901,52.514,1.193],[-10.09,110.851,52.348,.958],[-9.14,112.497,52.321,.92],[-8.19,114.142,52.178,.717],[-7.24,115.788,52.528,1.214],[-6.29,117.433,52.198,.745],[-5.34,119.079,52.281,.864],[-19.638,158.408,52.558,1.257],[-17.785,157.339,52.446,1.098],[-15.933,156.269,52.542,1.234],[-14.08,155.2,52.238,.802],[-12.228,154.13,52.262,.837],[-10.375,153.061,52.542,1.234],[-8.523,151.991,52.333,.937],[-6.671,150.922,52.301,.892],[-4.818,149.852,52.583,1.292],[-2.966,148.783,52.267,.843],[-1.113,147.713,52.17,.705],[-16.819,163.29,52.466,1.125],[-14.967,162.22,52.26,.833],[-13.115,161.151,52.509,1.186],[-11.262,160.081,52.196,.743],[-9.41,159.012,52.469,1.13],[-7.557,157.942,52.324,.924],[-5.705,156.873,52.415,1.053],[-3.852,155.803,52.224,.783],[-2,154.734,52.325,.925],[-.148,153.664,52.558,1.257],[1.705,152.595,52.426,1.069],[22.85,133.878,52.229,.79],[24.702,132.809,52.3,.89],[26.554,131.739,52.185,.727],[28.407,130.67,52.211,.763],[30.259,129.6,52.476,1.14],[32.112,128.531,52.448,1.1],[33.964,127.461,52.315,.911],[35.817,126.392,52.426,1.069],[37.669,125.322,52.524,1.208],[39.521,124.253,52.437,1.084],[41.374,123.183,52.439,1.087],[25.668,138.76,52.535,1.223],[27.52,137.69,52.357,.97],[29.373,136.621,52.406,1.041],[31.225,135.551,52.329,.932],[33.078,134.482,52.312,.908],[34.93,133.412,52.433,1.079],[36.782,132.343,52.268,.845],[38.635,131.273,52.413,1.05],[40.487,130.204,52.569,1.272],[42.34,129.134,52.271,.849],[44.192,128.065,52.514,1.193]]});function I5(i){let e=[],t=[],n=[],r=[],s=[],o=O,a=Math.PI,c=4603+i;function l(){return c=1664525*c+1013904223>>>0,c/4294967296}function u(w,b,_,E,T,C){e.push(...w.toArray()),t.push(b,_),n.push(E[0]*T,E[1]*T,E[2]*T),r.push(C)}function h(w,b,_,E){s.push(w,b,_,_,E,w)}function d(w,b,_,E){let T=r.length;for(let C=0;C<6;C++){let P=C/5,S=w.clone().lerp(b,P).addScaledVector(_,-.083*Math.sin(P*a));for(let y=0;y<7;y++){let R=y*a/3,L=E*(1-.55*P);u(S.clone().add(new o(L*Math.cos(R),L*Math.sin(R),0)),y/6,P,[.38,.48,.17],.71+.29*P,105);let F=T+7*C+y;C&&y&&h(F-8,F-7,F,F-1)}}}let p=i%4,g=[17,14,12,25][p],v=[99,107,108,99][p],m=[[.31,.55,.22],[.115,.37,.24],[.095,.36,.245],[.32,.6,.175]][p];for(let w=0;w<g;w++){let b=(w+.4)/g,_=2.399963*w+l()*.43,E=new o(Math.cos(_),Math.sin(_),0),T=new o(-E.y,E.x,0),C=E.clone().multiplyScalar(.05+.12*l());C.z=-.038;let P=E.clone().multiplyScalar(.12+.31*(1-b));P.z=(.31+.98*b+.16*l())*[1.03,.61,1.13,.36][p],d(C,P,E,p===3?.014:.024);let S=r.length,y=(.06+b*.93)*(.84+.3*l()),R=(1-.68*b)*(.62+.29*l()),L=[.16,.206,.235,.096][p]*(.81+.34*l()),F=(1-b)*(.36+l()*.23),W=l()*.95-.475,G=m.map(X=>X*(.85+.28*l())),z=p===2?.36:.75;for(let X=0;X<=16;X++){let k=X/16,Q=L*(.01+.99*Math.pow(Math.sin(k*a),z))*(p===2?1.34-.81*k:1),le=.24*Math.sin(a*k)-F*k*k;for(let de=0;de<=8;de++){let Ee=(de-4)/4,He=Math.abs(Ee),Ze=P.clone().addScaledVector(E,k*R).addScaledVector(T,Q*Ee+W*.21*Math.sin(k*a));p===2&&Ze.addScaledVector(E,-.72*Q*He*(1-k)),Ze.z+=y*k+le+Q*(.37*He-.24*Ee*Ee+W*Ee*k+.089*Math.sin(39*k+w)*Ee*Ee),u(Ze,de/8,k,G,(.61+.39*b)*(.78+.36*k),v);let Ne=S+X*9+de;X&&de&&h(Ne-10,Ne-1,Ne,Ne-9)}}}let f=new ut;for(let[w,b,_]of[["position",e,3],["uv",t,2],["pigment",n,3],["tissue",r,1]])f.setAttribute(w,new st(b,_));return f.setIndex(s),f.computeVertexNormals(),f}function P5(i,e,[t,n,r,s,o]){let a=new ut,c=new Float32Array(n*3);for(let u=0;u<3;u++,e+=2*n)for(let h=0;h<n;h++)c[3*h+u]=s[u]+o[u]*(i[e+h]+256*i[e+n+h]);a.setAttribute("position",new Ye(c,3));for(let[u,h]of[["normal",3],["uv",2],["pigment",3],["tissue",1]]){let d=u==="normal"?new Int8Array(n*h):new Uint8Array(n*h);for(let p=0;p<h;p++,e+=n)for(let g=0;g<n;g++)d[h*g+p]=i[e+g];a.setAttribute(u,new Ye(d,h,h!==1))}let l=new Uint16Array(r);for(let u=0,h=0;u<r;u++)l[u]=h=h+i[e+u]+256*i[e+r+u]&65535;return a.setIndex(new Ye(l,1)),a.name=t,[a,e+r*2]}async function au(i,e,t=!0){let n=await as("BOTANY"),r=new DataView(n.buffer).getUint32(0,!0),s=JSON.parse(new TextDecoder().decode(n.subarray(4,4+r))),o=r+4,a=new je({side:_t,uniforms:e,vertexShader:C5,fragmentShader:R5}),c=[],l=0;function u(v,m,f){if(!m.length)return;let w=new _n(v,a,m.length);m.forEach((b,_)=>{w.setMatrixAt(_,b),w.setColorAt(_,new We(l,0,0)),l+=v.attributes.position.count}),w.computeBoundingSphere(),w.range=f,c.push(w),i.add(w)}let h=[];for(let v of s){let[m,f]=P5(n,o,v);o=f;let w=v[0].includes("\u53F6\u75D5"),b=new Map,_=v[1]>=5e3&&v[0].startsWith("E6f")&&!v[0].includes("\u8150\u6B96");_&&h.push(m);for(let E of v[5]){let T=Math.floor(E[3]/12)*100+Math.floor(E[7]/12);b.has(T)||b.set(T,[]),b.get(T).push(new Qe().set(...E,0,0,0,1))}for(let E of b.values())u(m,E,w?115:_?19:32)}let d=h.map(()=>[]),p=Array.from({length:8},()=>[]);for(let[v,[m,f,w,b]]of la.entries()){let _=.46+b*.56,E=v*2.399,T=new Qe().makeRotationZ(E).scale(new O(_,_,_*(1+.1*Math.sin(v))));if(T.setPosition(m,f,w),p[(v*3+Math.floor(v/4))%8].push(T),v%3!==1&&h.length){let C=.47+.22*b,P=new Qe().makeRotationZ(4*E).scale(new O(C,C,C));P.setPosition(m+.2*b*Math.cos(E),f+.2*b*Math.sin(E),w-.015),d[(v*5+2)%h.length].push(P)}}function g(v,m,f){let w=new Map;for(let b of m){let _=Math.floor(b.elements[12]/16)*50+Math.floor(b.elements[13]/15);w.has(_)||w.set(_,[]),w.get(_).push(b)}for(let b of w.values())u(v,b,f)}if(p.forEach((v,m)=>g(I5(m),v,63)),d.forEach((v,m)=>g(h[m],v,13)),t){let v=await as("CANOPY");if(new DataView(v.buffer).getUint32(0,!0)!==l)throw Error("Botanical lightmap is out of date");let m=Math.ceil(l/2048),f=new Uint8Array(m*2048);f.set(v.subarray(4,l+4));let w=new an(f,2048,m,Ti);w.needsUpdate=!0,e.tissueLight={value:w};let b=new an(v.subarray(4+l),1536,1536,Ti);b.minFilter=b.magFilter=qt,b.needsUpdate=!0,e.plantShade={value:b}}return(v,m)=>{for(let f of c)f.visible=!m&&f.boundingSphere.distanceToPoint(v)<f.range}}var C5,R5,lu=bt(()=>{Bn();Fl();ls();C5=`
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
`,R5=`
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
`});function cu(i,e,t,n){let r=new Float32Array(e*3),s=n?45613:1582;for(let l=0;l<r.length;l++)s=Math.imul(s,1664525)+1013904223>>>0,r[l]=s/4294967296;let o=new ut;o.setAttribute("position",new Ye(r,3));let a=new je({uniforms:i,transparent:!0,depthWrite:!1,defines:{SPAN:t+".0",DISTANT:n?"1":"0"},vertexShader:cs+`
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
  }`}),c=new yi(o,a);return c.frustumCulled=!1,c.renderOrder=1,{points:c,g:o,count:e}}async function hu(i,e){let t=await as("SHELTER"),n=3456*3456,r=new Uint16Array(n);for(let a=0,c=0;a<n;a++)r[a]=c=c+t[a]+(t[a+n]<<8)&65535;let s=new an(r,3456,3456,lr,ti);s.internalFormat="R16UI",s.needsUpdate=!0,e.coverMap={value:s};let o=[cu(e,6300,26,!1),cu(e,24e3,104,!0)];for(let a of o)i.add(a.points);return(a,c)=>{e.snowfall.value=a;for(let l of o)l.points.visible=a>0&&!c,l.g.setDrawRange(0,Math.min(l.count,Math.round(l.count*a*.52)))}}var cs,ca=bt(()=>{Bn();ls();cs=`
uniform highp usampler2D coverMap;
uniform float snowfall;
float coverHeight(vec2 p){
 vec2 st=(p+vec2(432.,416.))/864.;
 if(any(lessThan(st,vec2(0.)))||any(greaterThanEqual(st,vec2(1.))))return 0.;
 return float(texture(coverMap,st).r)*.03125;
}
`});function D5(i,e,t,n){if(n<51||n>71||e<-40||e>51||t<99||t>170)return!1;if(i===98||i===99||i===104||i===105||i===106)return!0;if(i===50||i===51||i===52||i===87||i===88){let r=e*.8660254-t*.5,s=e*.5+t*.8660254;if(Math.abs(s-113.1)<5.7&&Math.abs(r+34)<15.5||Math.abs(s-113.1)<5.7&&Math.abs(r+88)<15.5)return!0}if(n>55.1||!(i===47||i===50||i===51||i===52||i===56||i===57))return!1;for(let[r,s,o]of la)if(n>o-.12&&Math.abs(e-r)<1.55&&(e-r)**2+(t-s)**2<2.36)return!0;return!1}function uu(i,e,t){let n=[];for(let a of e){let c=a.geometry;if(!c.index)continue;let{min:l,max:u}=c.boundingBox;if(l.z>80||u.z<51||l.x>54||u.x<-42||l.y>174||u.y<94)continue;let{position:h,kind:d}=c.attributes,p=c.index.array,g=[],v=[];for(let m=0;m<p.length;m+=3){let f=p[m],w=p[m+1],b=p[m+2],_=d.getX(f);if(_===44)for(let E of[f,w,b])n.push(h.getX(E),h.getY(E),h.getZ(E));else{if(D5(_,h.getX(f),h.getY(f),h.getZ(f)))continue;g.push(f,w,b)}v.push(f,w,b)}g.length!==p.length&&(c.setIndex(new Ye(new Uint16Array(g),1)),c.solid=new Uint16Array(v))}let r=new ut;r.setAttribute("position",new st(n,3));let s=new je({side:_t,forceSinglePass:!0,transparent:!0,depthWrite:!1,uniforms:t,vertexShader:`varying vec3 p;
  void main(){p=position;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:cs+`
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
   }`}),o=new ft(r,s);o.renderOrder=2,i.add(o)}var fu=bt(()=>{Bn();ca();Fl()});function du(i){i.fragmentShader=cs+i.fragmentShader.replace("uniform bool reflecting;","uniform bool reflecting; uniform sampler2D plantShade;").replace("if(stone){",`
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
    col=mix(col,fogColor,min(.94,fog));`)}var pu=bt(()=>{ca()});async function mu(i,{appleMobile:e=!1,onProgress:t,onRender:n}={}){let r=new ia({canvas:i,powerPreference:"high-performance",preserveDrawingBuffer:!e}),s=new It(50,1,.085,7200),o=new Vr,a=s.clone();s.up.set(0,0,1),a.up.set(0,0,-1);let{shader:c,water:l,u,updateLights:h}=await su(o);u.pixels={value:1e3},u.snowfall={value:1};let[d,p,g]=await Promise.all([nu(o,c,t),hu(o,u),au(o,u)]);n?.(),uu(o,d,u),du(c),kh(o,u);let v=new Bt(1,1,{samples:e?0:4,depthTexture:new Mi(1,1)}),m=new Bt(1,1),f=new Bt(1,1,{depthBuffer:!1}),w=f.clone();u.waterTex.value=m.texture;let b=new rr(-1,1,1,-1,0,1),_={image:{value:v.texture},depth:{value:v.depthTexture},glow:{value:w.texture},source:{value:null},stepSize:{value:new Oe},size:{value:new Oe},cut:{value:!1},exposure:{value:1}},E=new ft(new ln(2,2)),T=L=>new je({uniforms:_,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 q;void main(){q=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"varying vec2 q;uniform sampler2D image,depth,glow,source;uniform bool cut;uniform float exposure;uniform vec2 stepSize,size;"+L}),C=T(`
 void main(){
 vec3 sum=vec3(0.);
 for(int i=-6;i<=6;i++){
  vec3 p=texture2D(source,q+float(i)*stepSize).rgb;
  if(cut)p*=smoothstep(.69,.99,max(p.r,p.g));
  sum+=p*exp(-float(i*i)*.06);
 }
 gl_FragColor=vec4(sum*.144,1.);
 }`),P=T(`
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
 }`);function S(L=1){let F=e?115e4:32e5,W=e?Math.min(1.5,devicePixelRatio):Math.max(1.26,devicePixelRatio),G=Math.min(W,Math.sqrt(F/(innerWidth*innerHeight)))*L,z=Math.floor(innerWidth*G),X=Math.floor(innerHeight*G);u.pixels.value=X,r.setSize(z,X,!1),v.setSize(z,X),m.setSize(Math.floor(z*.55),Math.floor(X*.55)),f.setSize(Math.ceil(z/4),Math.ceil(X/4)),w.setSize(f.width,f.height),_.size.value.set(z,X),s.aspect=z/X,s.updateProjectionMatrix()}function y(L,F){E.material=L,r.setRenderTarget(F),r.render(E,b)}function R(L,F,W,G,z=1){u.clock.value=L;let X=s.position;h(X);let k=X.z>48&&X.z<108&&(X.x>73&&X.x<107&&X.y<-50&&X.y>-150||X.x>-105&&X.x<-26&&X.y>56&&X.y<118||Math.hypot(X.x-34,X.y+68)<17);if(_.exposure.value=G*(k?1.03:1),W&&(!k||Math.hypot(X.x-34,X.y+68)>11)&&F.z<.65){a.copy(s),a.position.z*=-1,a.up.set(0,0,-1),a.lookAt(a.position.clone().add(new O(F.x,F.y,-F.z)));for(let Q of d)Q.visible=Q.level>=2;l.visible=!1,u.reflecting.value=!0,p(z,!0),g(X,!0),r.setRenderTarget(m),r.render(o,a),l.visible=!0,u.reflecting.value=!1}p(z,!1),g(X,!1);for(let Q of d){let le=Q.geometry.boundingBox;Q.visible=le.distanceToPoint(X)<(k?[20,55,180,6800]:[17,73,690,6800])[Q.level]}r.setRenderTarget(v),r.render(o,s),_.source.value=v.texture,_.cut.value=!0,_.stepSize.value.set(.77/f.width,0),y(C,f),_.source.value=f.texture,_.cut.value=!1,_.stepSize.value.set(0,.77/f.height),y(C,w),y(P,null)}return S(),{camera:s,draw:R,resize:S,move:ru(d)}}var gu=bt(()=>{Il();Bn();ou();ls();lu();ca();fu();pu()});var tn,vu=bt(()=>{tn=[["\u9ED1\u6E56","The Black Lake",379,192,73,240,-1,46],["\u5927\u793C\u5802","The Great Hall",90,-81.85,56.57,180,11,68],["\u56FE\u4E66\u9986","The Library",-74.28,94.6,57.71,120,10,66],["\u5927\u9636\u68AF","Grand Staircase",34,-78.32,65.08,0,24,73],["\u5929\u6587\u5854","Astronomy Tower",-102.17,-10.495,143.53,121,7,60],["\u9B41\u5730\u5947\u7403\u573A","Quidditch Pitch",-287.85,459.6,156,169,-17,54],["\u9AD8\u67B6\u6865\u5EAD\u9662","Viaduct Courtyard",90,9,56.91,180,10,64],["\u9B54\u6CD5\u53F2\u524D\u5385","History Vestibule",-63.89,66.19,57.56,312,6,61],["\u897F\u7FFC\u77F3\u5ECA","West Wing",-89.64,93.95,57.8,30,5,61],["\u9B54\u6CD5\u53F2\u8BB2\u5802","History Classroom",-80.59,76.47,57.75,118,2,61],["\u8349\u836F\u6E29\u5BA4","Greenhouses",37.59,109.28,52.75,299,3,66],["\u68D5\u6988\u5385","Palm House",6.47,117.95,52.95,345,14,69],["\u53D8\u5F62\u5EAD\u9662","Transfiguration",-98.4,55.3,57.91,117,6,61],["\u949F\u697C\u5ECA\u6865","Clock Tower",-251,-406,125,35.52,-5.35,43],["\u6797\u8FB9\u5C0F\u5C4B","Forest Hut",-180.55,-290.55,55.92,357,3,59],["\u732B\u5934\u9E70\u68DA","The Owlery",-242.604,-145.61,100.07,57.59,-3,64],["\u6E56\u7554\u8239\u5C4B","Boathouse",276,141,36,230.56,0,51],["\u5730\u4E0B\u6E2F\u53E3","Underground Harbour",179,-15.36,2.38,265.72,6,53],["\u5854\u5185\u73AF\u5ECA","Tower Gallery",42,-68,71.1,90,0,62],["\u53CC\u949F\u697C\u95E8\u5385","Bell Tower Passage",-125,75.64,55.8,120,0,65]]});var xu,_u=bt(()=>{xu=[[[90,8.5995,56.82,180,13.0718,47.5197],[90,8.3812,56.8162,180,13.0541,47.4934],[90,8.1614,56.8125,180,13.0354,47.4667],[90,7.9416,56.8087,180,13.0167,47.4401],[90,7.7219,56.8049,180,12.998,47.4134],[90,7.5007,56.8011,180,12.9784,47.3864],[90,7.2796,56.7972,180,12.9587,47.3594],[90,7.0585,56.7934,180,12.9391,47.3324],[90,6.8361,56.7895,180,12.9186,47.3051],[90,6.6137,56.7857,180,12.898,47.2778],[90,6.3913,56.7818,180,12.8774,47.2505],[90,6.1677,56.7779,180,12.856,47.2229],[90,5.9442,56.774,180,12.8345,47.1953],[90,5.7206,56.7701,180,12.8131,47.1678],[90,5.4959,56.7662,180,12.7907,47.14],[90,5.2713,56.7623,180,12.7684,47.1122],[90,5.0466,56.7584,180,12.746,47.0845],[90,4.8209,56.7544,180,12.7228,47.0565],[90,4.5952,56.7504,180,12.6996,47.0285],[90,4.3696,56.7465,180,12.6764,47.0006],[90,4.143,56.7425,180,12.6524,46.9725],[90,3.9164,56.7385,180,12.6283,46.9444],[90,3.6898,56.7346,180,12.6043,46.9164],[90,3.4624,56.7306,180,12.5794,46.8882],[90,3.235,56.7266,180,12.5546,46.86],[90,3.0076,56.7226,180,12.5298,46.8319],[90,2.7795,56.7186,180,12.5042,46.8037],[90,2.5514,56.7146,180,12.4786,46.7755],[90,2.3233,56.7106,180,12.453,46.7473],[90,2.0945,56.7065,180,12.4266,46.719],[90,1.8658,56.7025,180,12.4003,46.6908],[90,1.637,56.6985,180,12.3739,46.6627],[90,1.4077,56.6945,180,12.3469,46.6345],[90,1.1784,56.6904,180,12.3199,46.6063],[90,.9492,56.6864,180,12.2928,46.5782],[90,.7194,56.6824,180,12.2651,46.5501],[90,.4897,56.6783,180,12.2374,46.522],[90,.26,56.6743,180,12.2097,46.494],[90,.03,56.6703,180,12.1814,46.466],[90,-.2001,56.6662,180,12.1531,46.438],[90,-.4301,56.6622,180,12.1248,46.4101],[90,-.6604,56.6582,180,12.096,46.3823],[90,-.8907,56.6541,180,12.0671,46.3546],[90,-1.1209,56.6501,180,12.0382,46.3268],[90,-1.3514,56.6461,180,12.0088,46.2992],[90,-1.5818,56.642,180,11.9794,46.2717],[90,-1.8122,56.638,180,11.9501,46.2441],[90,-2.0426,56.634,180,11.9202,46.2168],[90,-2.273,56.63,180,11.8904,46.1895],[90,-2.5035,56.626,180,11.8605,46.1623],[90,-2.7338,56.622,180,11.8303,46.1352],[90,-2.9642,56.618,180,11.8,46.1082],[90,-3.1945,56.6139,180,11.7698,46.0813],[90,-3.4247,56.61,180,11.7392,46.0546],[90,-3.6548,56.606,180,11.7086,46.0279],[90,-3.885,56.602,180,11.678,46.0013],[90,-4.1149,56.598,180,11.6472,45.975],[90,-4.3448,56.5941,180,11.6163,45.9488],[90,-4.5746,56.5901,180,11.5855,45.9225],[90,-4.8041,56.5862,180,11.5545,45.8967],[90,-5.0336,56.5822,180,11.5234,45.8709],[90,-5.263,56.5783,180,11.4924,45.8451],[90,-5.492,56.5744,180,11.4612,45.8197],[90,-5.721,56.5705,180,11.43,45.7943],[90,-5.9499,56.5666,180,11.3989,45.769],[90,-6.1783,56.5627,180,11.3677,45.7441],[90,-6.4066,56.5589,180,11.3365,45.7193],[90,-6.635,56.555,180,11.3053,45.6945],[90,-6.8626,56.5512,180,11.2742,45.6702],[90,-7.0902,56.5473,180,11.243,45.6459],[90,-7.3178,56.5435,180,11.2119,45.6217],[90,-7.5445,56.5397,180,11.181,45.598],[90,-7.7713,56.5359,180,11.15,45.5743],[90,-7.9981,56.5322,180,11.119,45.5507],[90,-8.2239,56.5284,180,11.0883,45.5276],[90,-8.4497,56.5247,180,11.0576,45.5046],[90,-8.6755,56.5209,180,11.0269,45.4816],[90,-8.9002,56.5173,180,10.9965,45.4592],[90,-9.1249,56.5136,180,10.9662,45.4369],[90,-9.3497,56.5099,180,10.9359,45.4146],[90,-9.5732,56.5063,180,10.906,45.393],[90,-9.7967,56.5026,180,10.8762,45.3714],[90,-10.0203,56.499,180,10.8464,45.3498],[90,-10.2425,56.4954,180,10.8171,45.3289],[90,-10.4648,56.4919,180,10.7879,45.3081],[90,-10.687,56.4883,180,10.7587,45.2873],[90,-10.9078,56.4848,180,10.7303,45.2673],[90,-11.1287,56.4813,180,10.7018,45.2472],[90,-11.3495,56.4778,180,10.6734,45.2272],[90,-11.5694,56.4743,180,10.6457,45.2077],[90,-11.7892,56.4709,180,10.618,45.1882],[90,-12.0091,56.4674,180,10.5903,45.1687],[90,-12.2283,56.464,180,10.5632,45.1496],[90,-12.4475,56.4606,180,10.5361,45.1305],[90,-12.6666,56.4572,180,10.5091,45.1114],[90,-12.8851,56.4538,180,10.4825,45.0926],[90,-13.1036,56.4504,180,10.456,45.0738],[90,-13.322,56.447,180,10.4295,45.0551],[90,-13.5398,56.4437,180,10.4035,45.0367],[90,-13.7575,56.4403,180,10.3775,45.0184],[90,-13.9753,56.437,180,10.3514,45],[90,-14.1924,56.4336,180,10.3258,44.982],[90,-14.4094,56.4303,180,10.3002,44.9641],[90,-14.6265,56.427,180,10.2746,44.9461],[90,-14.8428,56.4237,180,10.2494,44.9286],[90,-15.0592,56.4204,180,10.2241,44.911],[90,-15.2756,56.4172,180,10.1989,44.8934],[90,-15.4913,56.4139,180,10.1739,44.8763],[90,-15.7069,56.4107,180,10.1489,44.8591],[90,-15.9226,56.4074,180,10.1239,44.842],[90,-16.1376,56.4042,180,10.0991,44.8252],[90,-16.3526,56.401,180,10.0743,44.8085],[90,-16.5676,56.3978,180,10.0495,44.7918],[90,-16.7819,56.3946,180,10.0248,44.7755],[90,-16.9962,56.3914,180,10.0002,44.7591],[90,-17.2105,56.3883,180,9.9755,44.7428],[90,-17.4242,56.3851,180,9.9508,44.727],[90,-17.6378,56.382,180,9.9262,44.7111],[90,-17.8515,56.3788,180,9.9016,44.6952],[90,-18.0644,56.3757,180,9.8769,44.6798],[90,-18.2774,56.3726,180,9.8522,44.6643],[90,-18.4904,56.3695,180,9.8275,44.6489],[90,-18.7027,56.3664,180,9.8027,44.6339],[90,-18.915,56.3634,180,9.7779,44.6189],[90,-19.1273,56.3603,180,9.7532,44.6039],[90,-19.339,56.3572,180,9.7281,44.5894],[90,-19.5506,56.3542,180,9.7031,44.5748],[90,-19.7623,56.3512,180,9.6781,44.5603],[90,-19.9733,56.3481,180,9.6528,44.5462],[90,-20.1843,56.3451,180,9.6275,44.5321],[90,-20.3953,56.3421,180,9.6022,44.5181],[90,-20.6057,56.3392,180,9.5765,44.5045],[90,-20.8161,56.3362,180,9.5508,44.4909],[90,-21.0264,56.3332,180,9.5251,44.4773],[90,-21.2362,56.3303,180,9.4989,44.4641],[90,-21.4459,56.3273,180,9.4727,44.451],[90,-21.6556,56.3244,180,9.4466,44.4379],[90,-21.8647,56.3215,180,9.4198,44.4252],[90,-22.0738,56.3186,180,9.3931,44.4126],[90,-22.2829,56.3157,180,9.3663,44.3999],[90,-22.4914,56.3128,180,9.3389,44.3878],[90,-22.6999,56.3099,180,9.3115,44.3756],[90,-22.9084,56.307,180,9.2841,44.3635],[90,-23.1162,56.3042,180,9.256,44.3518],[90,-23.3241,56.3013,180,9.2278,44.3402],[90,-23.532,56.2985,180,9.1996,44.3285],[90,-23.7392,56.2957,180,9.1706,44.3174],[90,-23.9465,56.2929,180,9.1416,44.3062],[90,-24.1538,56.2901,180,9.1126,44.2951],[90,-24.3604,56.2873,180,9.0827,44.2845],[90,-24.5671,56.2845,180,9.0527,44.2738],[90,-24.7738,56.2817,180,9.0228,44.2632],[90,-24.9798,56.279,180,8.9918,44.2531],[90,-25.1859,56.2762,180,8.9609,44.243],[90,-25.392,56.2735,180,8.9299,44.2329],[90,-25.5975,56.2707,180,8.8979,44.2233],[90,-25.803,56.268,180,8.8658,44.2137],[90,-26.0085,56.2653,180,8.8338,44.2041],[90,-26.2134,56.2626,180,8.8006,44.1951],[90,-26.4184,56.2599,180,8.7674,44.1861],[90,-26.6233,56.2572,180,8.7342,44.177],[90,-26.8276,56.2546,180,8.6998,44.1685],[90,-27.032,56.2519,180,8.6655,44.16],[90,-27.2364,56.2493,180,8.6311,44.1515],[90,-27.4402,56.2466,180,8.5955,44.1436],[90,-27.644,56.244,180,8.5598,44.1357],[90,-27.8478,56.2414,180,8.5242,44.1277],[90,-28.0511,56.2388,180,8.4874,44.1203],[90,-28.2544,56.2362,180,8.4506,44.113],[90,-28.4576,56.2336,180,8.4137,44.1056],[90,-28.6602,56.231,180,8.3757,44.0988],[90,-28.8628,56.2284,180,8.3376,44.0921],[90,-29.0653,56.2258,180,8.2996,44.0853],[90,-29.2664,56.2232,180,8.2604,44.0795],[90,-29.4675,56.2206,180,8.2212,44.0737],[90,-29.6686,56.218,180,8.1821,44.0679],[90,-29.8681,56.2153,180,8.142,44.063],[90,-30.0677,56.2127,180,8.102,44.0581],[90,-30.2672,56.21,180,8.062,44.0532],[90,-30.4653,56.2073,180,8.0213,44.0491],[90,-30.6635,56.2046,180,7.9806,44.0451],[90,-30.8616,56.2019,180,7.94,44.041],[90,-31.0584,56.1992,180,7.8989,44.0378],[90,-31.2552,56.1965,180,7.8579,44.0346],[90,-31.452,56.1938,180,7.8169,44.0313],[90,-31.6475,56.191,180,7.7757,44.0289],[90,-31.8431,56.1883,180,7.7346,44.0264],[90,-32.0387,56.1856,180,7.6934,44.0239],[90,-32.2331,56.1829,180,7.6524,44.0221],[90,-32.4276,56.1801,180,7.6114,44.0204],[90,-32.622,56.1774,180,7.5704,44.0186],[90,-32.8155,56.1747,180,7.5298,44.0174],[90,-33.0089,56.172,180,7.4892,44.0163],[90,-33.2023,56.1693,180,7.4485,44.0152],[90,-33.3948,56.1666,180,7.4085,44.0146],[90,-33.5873,56.1639,180,7.3686,44.0141],[90,-33.7798,56.1612,180,7.3286,44.0136],[90,-33.9715,56.1585,180,7.2894,44.0135],[90,-34.1632,56.1558,180,7.2503,44.0135],[90,-34.3549,56.1532,180,7.2111,44.0135],[90,-34.5458,56.1505,180,7.173,44.014],[90,-34.7368,56.1479,180,7.1349,44.0145],[90,-34.9277,56.1453,180,7.0969,44.0149],[90,-35.1181,56.1427,180,7.06,44.0158],[90,-35.3085,56.1401,180,7.0232,44.0167],[90,-35.4988,56.1375,180,6.9864,44.0176],[90,-35.6886,56.135,180,6.951,44.0189],[90,-35.8785,56.1325,180,6.9156,44.0201],[90,-36.0683,56.13,180,6.8802,44.0214],[90,-36.2578,56.1275,180,6.8464,44.023],[90,-36.4472,56.1251,180,6.8127,44.0245],[90,-36.6367,56.1226,180,6.7789,44.0261],[90,-36.8258,56.1203,180,6.7468,44.028],[90,-37.0149,56.1179,180,6.7147,44.0298],[90,-37.2041,56.1155,180,6.6827,44.0316],[90,-37.393,56.1133,180,6.6525,44.0336],[90,-37.582,56.111,180,6.6223,44.0357],[90,-37.7709,56.1087,180,6.5921,44.0377],[90,-37.9598,56.1066,180,6.5638,44.0399],[90,-38.1486,56.1044,180,6.5356,44.0421],[90,-38.3375,56.1022,180,6.5073,44.0442],[90,-38.5263,56.1001,180,6.4812,44.0465],[90,-38.7152,56.0981,180,6.455,44.0488],[90,-38.9041,56.096,180,6.4288,44.051],[90,-39.0931,56.0941,180,6.4047,44.0533],[90,-39.2821,56.0921,180,6.3807,44.0556],[90,-39.471,56.0902,180,6.3566,44.0579],[90,-39.6603,56.0884,180,6.3348,44.0602],[90,-39.8495,56.0866,180,6.3129,44.0624],[90,-40.0387,56.0848,180,6.291,44.0647],[90,-40.2283,56.0831,180,6.2714,44.0669],[90,-40.4178,56.0815,180,6.2518,44.0691],[90,-40.6074,56.0798,180,6.2322,44.0713],[90,-40.7973,56.0783,180,6.2148,44.0733],[90,-40.9873,56.0768,180,6.1975,44.0753],[90,-41.1773,56.0753,180,6.1802,44.0774],[90,-41.3679,56.0739,180,6.1652,44.0792],[90,-41.5584,56.0726,180,6.1502,44.0811],[90,-41.7489,56.0712,180,6.1352,44.0829],[90,-41.9401,56.0701,180,6.1225,44.0845],[90,-42.1313,56.0689,180,6.1099,44.0861],[90,-42.3225,56.0677,180,6.0973,44.0877],[90,-42.5145,56.0667,180,6.087,44.089],[90,-42.7064,56.0658,180,6.0768,44.0903],[90,-42.8983,56.0648,180,6.0666,44.0915],[90,-43.0912,56.064,180,6.0588,44.0924],[90,-43.284,56.0632,180,6.051,44.0934],[90,-43.4768,56.0624,180,6.0432,44.0943],[90,-43.6706,56.0618,180,6.0379,44.0947],[90,-43.8643,56.0612,180,6.0326,44.0952],[90,-44.0581,56.0606,180,6.0273,44.0957],[90,-44.2529,56.0603,180,6.0251,44.0958],[90,-44.4478,56.0599,180,6.0228,44.0958],[90,-44.6426,56.0595,180,6.0206,44.0959],[90,-44.8382,56.0594,180,6.0242,44.0959],[90,-45.0339,56.0593,180,6.0278,44.0959],[90,-45.2295,56.0591,180,6.0314,44.0959],[90,-45.4258,56.0592,180,6.0411,44.0959],[90,-45.6221,56.0593,180,6.0508,44.0959],[90,-45.8185,56.0594,180,6.0605,44.0959],[90,-46.0154,56.0597,180,6.0758,44.0959],[90,-46.2124,56.06,180,6.0912,44.0959],[90,-46.4093,56.0603,180,6.1066,44.0959],[90,-46.6068,56.0608,180,6.1273,44.0959],[90,-46.8042,56.0613,180,6.1481,44.0959],[90,-47.0017,56.0618,180,6.1688,44.0959],[90,-47.1996,56.0625,180,6.1947,44.0959],[90,-47.3975,56.0632,180,6.2205,44.0959],[90,-47.5955,56.0639,180,6.2462,44.0959],[90,-47.7937,56.0647,180,6.2768,44.0959],[90,-47.992,56.0656,180,6.3073,44.0959],[90,-48.1903,56.0664,180,6.3378,44.0959],[90,-48.3888,56.0675,180,6.3727,44.0959],[90,-48.5874,56.0685,180,6.4075,44.0959],[90,-48.786,56.0695,180,6.4424,44.0959],[90,-48.9847,56.0707,180,6.4812,44.0959],[90,-49.1834,56.0718,180,6.52,44.0959],[90,-49.3822,56.073,180,6.5589,44.0959],[90,-49.5811,56.0743,180,6.6013,44.0959],[90,-49.7799,56.0756,180,6.6436,44.0959],[90,-49.9788,56.0769,180,6.686,44.0959],[90,-50.1776,56.0783,180,6.7315,44.0959],[90,-50.3765,56.0797,180,6.777,44.0959],[90,-50.5754,56.0811,180,6.8225,44.0959],[90,-50.7742,56.0827,180,6.8706,44.0959],[90,-50.973,56.0842,180,6.9186,44.0959],[90,-51.1719,56.0857,180,6.9667,44.0959],[90,-51.3705,56.0874,180,7.0169,44.0959],[90,-51.5692,56.089,180,7.0671,44.0959],[90,-51.7679,56.0906,180,7.1172,44.0959],[90,-51.9664,56.0923,180,7.1688,44.0959],[90,-52.1648,56.094,180,7.2204,44.0959],[90,-52.3633,56.0957,180,7.2721,44.0959],[90,-52.5614,56.0975,180,7.3245,44.0959],[90,-52.7596,56.0993,180,7.377,44.0959],[90,-52.9577,56.1011,180,7.4294,44.0959],[90,-53.1555,56.1029,180,7.482,44.0959],[90,-53.3532,56.1047,180,7.5346,44.0959],[90,-53.551,56.1066,180,7.5872,44.0959],[90,-53.7483,56.1084,180,7.6391,44.0959],[90,-53.9455,56.1103,180,7.6911,44.0959],[90,-54.1428,56.1122,180,7.7431,44.0959],[90,-54.3395,56.1141,180,7.7937,44.0959],[90,-54.5363,56.116,180,7.8442,44.0959],[90,-54.733,56.1179,180,7.8948,44.0959],[90,-54.9291,56.1199,180,7.9431,44.0959],[90,-55.1252,56.1218,180,7.9914,44.0959],[90,-55.3213,56.1237,180,8.0397,44.0959],[90,-55.5166,56.1257,180,8.085,44.0959],[90,-55.712,56.1276,180,8.1303,44.0959],[90,-55.9074,56.1295,180,8.1755,44.0959],[90,-56.1019,56.1315,180,8.2168,44.0959],[90,-56.2965,56.1334,180,8.2582,44.0959],[90,-56.4911,56.1353,180,8.2995,44.0959],[90,-56.6847,56.1372,180,8.336,44.0959],[90,-56.8784,56.1391,180,8.3726,44.0959],[90,-57.0721,56.141,180,8.4091,44.0959],[90,-57.2648,56.1429,180,8.44,44.0959],[90,-57.4575,56.1448,180,8.4709,44.0959],[90,-57.6503,56.1467,180,8.5019,44.0959],[90,-57.8419,56.1485,180,8.5264,44.0959],[90,-58.0336,56.1503,180,8.5509,44.0959],[90,-58.2253,56.1522,180,8.5755,44.0959],[90,-58.4159,56.1539,180,8.5929,44.0959],[90,-58.6064,56.1557,180,8.6104,44.0959],[90,-58.797,56.1575,180,8.6278,44.0959],[90,-58.9863,56.1592,180,8.6375,44.0959],[90,-59.1757,56.1609,180,8.6473,44.0959],[90,-59.365,56.1626,180,8.657,44.0959],[90,-59.5531,56.1642,180,8.6585,44.0959],[90,-59.7412,56.1659,180,8.66,44.0959],[90,-59.9292,56.1675,180,8.6615,44.0959],[90,-60.1159,56.169,180,8.6537,44.0959],[90,-60.3026,56.1705,180,8.6458,44.0959],[90,-60.4893,56.1721,180,8.638,44.0959],[90,-60.6745,56.1734,180,8.6163,44.0959],[90,-60.8596,56.1748,180,8.5947,44.0959],[90,-61.0448,56.1761,180,8.573,44.0959],[90,-61.2285,56.1773,180,8.5387,44.0959],[90,-61.4122,56.1785,180,8.5045,44.0959],[90,-61.5959,56.1796,180,8.4702,44.0959],[90,-61.7783,56.1807,180,8.4256,44.0959],[90,-61.9606,56.1817,180,8.381,44.0959],[90,-62.143,56.1827,180,8.3364,44.0959],[90,-62.324,56.1836,180,8.2838,44.0959],[90,-62.5051,56.1846,180,8.2311,44.0959],[90,-62.6862,56.1855,180,8.1785,44.0959],[90,-62.8661,56.1863,180,8.12,44.0959],[90,-63.0459,56.1871,180,8.0614,44.0959],[90,-63.2258,56.1879,180,8.0029,44.0959],[90,-63.4046,56.1887,180,7.9404,44.0959],[90,-63.5834,56.1894,180,7.8779,44.0959],[90,-63.7622,56.1902,180,7.8154,44.0959],[90,-63.94,56.1909,180,7.7508,44.0959],[90,-64.1178,56.1915,180,7.6861,44.0959],[90,-64.2956,56.1922,180,7.6215,44.0959],[90,-64.4725,56.1929,180,7.5562,44.0959],[90,-64.6495,56.1936,180,7.491,44.0959],[90,-64.8264,56.1942,180,7.4257,44.0959],[90,-65.0025,56.1949,180,7.3612,44.0959],[90,-65.1785,56.1956,180,7.2966,44.0959],[90,-65.3546,56.1962,180,7.2321,44.0959],[90,-65.53,56.1969,180,7.1694,44.0959],[90,-65.7054,56.1976,180,7.1067,44.0959],[90,-65.8808,56.1983,180,7.044,44.0959],[90,-66.0555,56.199,180,6.984,44.0959],[90,-66.2302,56.1998,180,6.9241,44.0959],[90,-66.405,56.2005,180,6.8642,44.0959],[90,-66.5792,56.2013,180,6.8079,44.0959],[90,-66.7534,56.2021,180,6.7515,44.0959],[90,-66.9276,56.2029,180,6.6952,44.0959],[90,-67.1013,56.2038,180,6.643,44.0959],[90,-67.2751,56.2047,180,6.5909,44.0959],[90,-67.4488,56.2055,180,6.5387,44.0959],[90,-67.6222,56.2065,180,6.4913,44.0959],[90,-67.7956,56.2075,180,6.4439,44.0959],[90,-67.969,56.2085,180,6.3964,44.0959],[90,-68.1421,56.2097,180,6.3541,44.0959],[90,-68.3152,56.2108,180,6.3119,44.0959],[90,-68.4883,56.2119,180,6.2696,44.0959],[90,-68.6612,56.2132,180,6.2328,44.0959],[90,-68.8341,56.2145,180,6.1959,44.0959],[90,-69.0071,56.2158,180,6.1592,44.0959],[90,-69.1799,56.2172,180,6.1281,44.0959],[90,-69.3527,56.2187,180,6.0971,44.0959],[90,-69.5255,56.2201,180,6.0661,44.0959],[90,-69.6983,56.2218,180,6.0412,44.0959],[90,-69.8711,56.2235,180,6.0162,44.0959],[90,-70.0439,56.2251,180,5.9912,44.0959],[90,-70.2168,56.227,180,5.9726,44.0959],[90,-70.3896,56.2289,180,5.9539,44.0959],[90,-70.5625,56.2308,180,5.9352,44.0959],[90,-70.7355,56.2329,180,5.923,44.0959],[90,-70.9085,56.235,180,5.9108,44.0959],[90,-71.0816,56.2371,180,5.8986,44.0959],[90,-71.2548,56.2395,180,5.8932,44.0959],[90,-71.4281,56.2419,180,5.8877,44.0959],[90,-71.6013,56.2443,180,5.8822,44.0959],[90,-71.7749,56.2469,180,5.8837,44.0959],[90,-71.9484,56.2496,180,5.8853,44.0959],[90,-72.122,56.2523,180,5.8868,44.0959],[90,-72.296,56.2552,180,5.8956,44.0959],[90,-72.4699,56.2582,180,5.9043,44.0959],[90,-72.6439,56.2612,180,5.9131,44.0959],[90,-72.8183,56.2645,180,5.9294,44.0959],[90,-72.9928,56.2677,180,5.9457,44.0959],[90,-73.1672,56.271,180,5.9621,44.0959],[90,-73.3422,56.2747,180,5.9863,44.0959],[90,-73.5172,56.2783,180,6.0105,44.0959],[90,-73.6922,56.2819,180,6.0348,44.0959],[90,-73.8678,56.2859,180,6.0674,44.0959],[90,-74.0434,56.2899,180,6.1,44.0959],[90,-74.219,56.2939,180,6.1325,44.0959],[90,-74.3954,56.2983,180,6.1739,44.0959],[90,-74.5717,56.3027,180,6.2154,44.0959],[90,-74.7481,56.3071,180,6.2568,44.0959],[90,-74.925,56.3119,180,6.3072,44.0959],[90,-75.102,56.3166,180,6.3575,44.0959],[90,-75.2789,56.3214,180,6.4079,44.0959],[90,-75.4561,56.3266,180,6.4664,44.0959],[90,-75.6333,56.3318,180,6.5248,44.0959],[90,-75.8106,56.337,180,6.5832,44.0959],[90,-75.988,56.3425,180,6.6493,44.0959],[90,-76.1654,56.3481,180,6.7153,44.0959],[90,-76.3428,56.3536,180,6.7813,44.0959],[90,-76.5204,56.3595,180,6.8546,44.0959],[90,-76.698,56.3654,180,6.9279,44.0959],[90,-76.8756,56.3713,180,7.0012,44.0959],[90,-77.0533,56.3776,180,7.0814,44.0959],[90,-77.231,56.3838,180,7.1616,44.0959],[90,-77.4087,56.39,180,7.2418,44.0959],[90,-77.5866,56.3965,180,7.3286,44.0959],[90,-77.7644,56.4031,180,7.4154,44.0959],[90,-77.9422,56.4096,180,7.5022,44.0959],[90,-78.12,56.4164,180,7.5953,44.0959],[90,-78.2979,56.4232,180,7.6885,44.0959],[90,-78.4758,56.43,180,7.7816,44.0959],[90,-78.6536,56.4371,180,7.8808,44.0959],[90,-78.8315,56.4441,180,7.98,44.0959],[90,-79.0094,56.4512,180,8.0791,44.0959],[90,-79.1872,56.4585,180,8.1841,44.0959],[90,-79.3651,56.4657,180,8.2891,44.0959],[90,-79.5429,56.473,180,8.394,44.0959],[90,-79.7207,56.4805,180,8.5045,44.0959],[90,-79.8985,56.488,180,8.615,44.0959],[90,-80.0763,56.4955,180,8.7254,44.0959],[90,-80.254,56.5032,180,8.8411,44.0959],[90,-80.4316,56.5109,180,8.9568,44.0959],[90,-80.6093,56.5185,180,9.0725,44.0959],[90,-80.7869,56.5264,180,9.1931,44.0959],[90,-80.9644,56.5342,180,9.3137,44.0959],[90,-81.142,56.542,180,9.4343,44.0959],[90,-81.3193,56.55,180,9.5596,44.0959],[90,-81.4967,56.558,180,9.6848,44.0959],[90,-81.6741,56.5659,180,9.81,44.0959],[90,-81.8512,56.574,180,9.9395,44.0959],[90,-82.0284,56.5821,180,10.069,44.0959],[90,-82.2056,56.5902,180,10.1986,44.0959],[90,-82.3825,56.5984,180,10.332,44.0959],[90,-82.5594,56.6066,180,10.4654,44.0959],[90,-82.7363,56.6147,180,10.5989,44.0959],[90,-82.9129,56.623,180,10.7359,44.0959],[90,-83.0895,56.6313,180,10.8728,44.0959],[90,-83.2662,56.6395,180,11.0098,44.0959],[90,-83.4425,56.6478,180,11.1499,44.0959],[90,-83.6188,56.6561,180,11.2899,44.0959],[90,-83.7951,56.6644,180,11.43,44.0959],[90,-83.971,56.6727,180,11.5727,44.0959],[90,-84.147,56.6811,180,11.7155,44.0959],[90,-84.323,56.6894,180,11.8582,44.0959],[90,-84.4985,56.6977,180,12.0031,44.0959],[90,-84.6741,56.7061,180,12.1479,44.0959],[90,-84.8497,56.7144,180,12.2928,44.0959],[90,-85.0248,56.7228,180,12.4393,44.0959],[90,-85.1999,56.7311,180,12.5857,44.0959],[90,-85.3751,56.7394,180,12.7322,44.0959],[90,-85.5498,56.7477,180,12.8797,44.0959],[90,-85.7245,56.756,180,13.0272,44.0959],[90,-85.8991,56.7643,180,13.1747,44.0959],[90,-86.0733,56.7725,180,13.3226,44.0959],[90,-86.2475,56.7808,180,13.4705,44.0959],[90,-86.4217,56.789,180,13.6183,44.0959],[90,-86.5954,56.7972,180,13.7659,44.0959],[90,-86.7691,56.8053,180,13.9135,44.0959],[90,-86.9428,56.8135,180,14.0611,44.0959],[90,-87.1159,56.8216,180,14.2077,44.0959],[90,-87.289,56.8297,180,14.3544,44.0959],[90,-87.4621,56.8377,180,14.501,44.0959],[90,-87.6347,56.8457,180,14.6458,44.0959],[90,-87.8072,56.8537,180,14.7907,44.0959],[90,-87.9797,56.8616,180,14.9356,44.0959],[90,-88.1516,56.8695,180,15.0779,44.0959],[90,-88.3235,56.8773,180,15.2202,44.0959],[90,-88.4955,56.8852,180,15.3626,44.0959],[90,-88.6667,56.8928,180,15.5016,44.0959],[90,-88.838,56.9005,180,15.6406,44.0959],[90,-89.0092,56.9082,180,15.7796,44.0959],[90,-89.1798,56.9157,180,15.9144,44.0959],[90,-89.3504,56.9233,180,16.0492,44.0959],[90,-89.521,56.9308,180,16.184,44.0959],[90,-89.6909,56.9381,180,16.3138,44.0959],[90,-89.8607,56.9455,180,16.4435,44.0959],[90,-90.0306,56.9528,180,16.5733,44.0959],[90,-90.1997,56.9599,180,16.6972,44.0959]],[[-63.8915,66.1884,57.56,312,7.3,46.4411],[-63.9558,66.2404,57.5632,311.8805,7.2364,46.4612],[-64.0196,66.2922,57.5664,311.762,7.1715,46.4812],[-64.083,66.3438,57.5697,311.6443,7.1054,46.5012],[-64.146,66.3952,57.573,311.5274,7.0381,46.5211],[-64.2086,66.4464,57.5764,311.4112,6.9699,46.541],[-64.2709,66.4975,57.5797,311.2956,6.9009,46.5609],[-64.333,66.5485,57.5832,311.1805,6.8312,46.5807],[-64.3948,66.5994,57.5866,311.0658,6.7608,46.6005],[-64.4565,66.6502,57.5901,310.9514,6.69,46.6203],[-64.518,66.7009,57.5936,310.8373,6.6189,46.6401],[-64.5795,66.7516,57.597,310.7234,6.5475,46.6599],[-64.6409,66.8023,57.6005,310.6095,6.4761,46.6797],[-64.7023,66.853,57.604,310.4955,6.4047,46.6996],[-64.7638,66.9037,57.6075,310.3815,6.3335,46.7194],[-64.8255,66.9545,57.611,310.2672,6.2625,46.7393],[-64.8872,67.0053,57.6144,310.1526,6.192,46.7593],[-64.9492,67.0562,57.6178,310.0377,6.1221,46.7792],[-65.0114,67.1073,57.6213,309.9222,6.0528,46.7993],[-65.0739,67.1585,57.6246,309.8062,5.9843,46.8194],[-65.1368,67.2098,57.628,309.6896,5.9167,46.8395],[-65.2,67.2613,57.6312,309.5722,5.8502,46.8598],[-65.2637,67.313,57.6345,309.454,5.7848,46.8801],[-65.3278,67.365,57.6377,309.3348,5.7208,46.9005],[-65.3925,67.4172,57.6408,309.2146,5.6582,46.921],[-65.4578,67.4696,57.6439,309.0933,5.5972,46.9416],[-65.5236,67.5223,57.6469,308.9708,5.5378,46.9623],[-65.5902,67.5753,57.6498,308.8471,5.4802,46.9832],[-65.6574,67.6287,57.6527,308.7219,5.4246,47.0041],[-65.7254,67.6824,57.6554,308.5953,5.371,47.0252],[-65.7942,67.7365,57.6581,308.4672,5.3197,47.0465],[-65.8639,67.7909,57.6607,308.3374,5.2706,47.0679],[-65.9345,67.8458,57.6632,308.2059,5.224,47.0894],[-66.006,67.9011,57.6656,308.0725,5.1799,47.1111],[-66.0785,67.9569,57.6678,307.9373,5.1386,47.133],[-66.152,68.0131,57.67,307.8,5.1,47.1551],[-66.2265,68.0701,57.6721,307.6592,5.0628,47.1772],[-66.3019,68.1278,57.6741,307.5136,5.0254,47.1994],[-66.3782,68.1863,57.6761,307.3635,4.9879,47.2215],[-66.4553,68.2455,57.678,307.2092,4.9503,47.2437],[-66.5332,68.3055,57.6799,307.051,4.9127,47.2659],[-66.612,68.366,57.6818,306.8892,4.8752,47.2881],[-66.6915,68.4272,57.6836,306.7241,4.8379,47.3104],[-66.7718,68.4889,57.6854,306.556,4.8007,47.3327],[-66.8528,68.5512,57.6872,306.3852,4.7638,47.3551],[-66.9345,68.6139,57.6889,306.212,4.7273,47.3776],[-67.0169,68.6771,57.6906,306.0367,4.6911,47.4002],[-67.1,68.7406,57.6922,305.8596,4.6554,47.4228],[-67.1838,68.8045,57.6939,305.6809,4.6202,47.4456],[-67.2681,68.8687,57.6955,305.5011,4.5856,47.4685],[-67.3531,68.9331,57.697,305.3203,4.5517,47.4915],[-67.4386,68.9978,57.6986,305.1389,4.5185,47.5146],[-67.5247,69.0626,57.7001,304.9573,4.486,47.5379],[-67.6114,69.1275,57.7016,304.7756,4.4545,47.5613],[-67.6985,69.1926,57.7031,304.5942,4.4238,47.5849],[-67.7862,69.2577,57.7046,304.4133,4.3941,47.6086],[-67.8743,69.3227,57.706,304.2334,4.3654,47.6325],[-67.9629,69.3878,57.7075,304.0547,4.3379,47.6567],[-68.0519,69.4527,57.7089,303.8774,4.3115,47.681],[-68.1413,69.5175,57.7103,303.7019,4.2863,47.7055],[-68.2311,69.5822,57.7118,303.5285,4.2625,47.7303],[-68.3212,69.6466,57.7132,303.3575,4.24,47.7553],[-68.4117,69.7107,57.7146,303.1892,4.2189,47.7805],[-68.5025,69.7746,57.7159,303.0238,4.1994,47.806],[-68.5936,69.8381,57.7173,302.8617,4.1814,47.8318],[-68.685,69.9012,57.7187,302.7032,4.165,47.8578],[-68.7767,69.9639,57.7201,302.5486,4.1503,47.8841],[-68.8685,70.0261,57.7215,302.3982,4.1373,47.9107],[-68.9606,70.0878,57.7229,302.2522,4.1262,47.9376],[-69.0529,70.1489,57.7243,302.111,4.1169,47.9649],[-69.1453,70.2094,57.7257,301.9749,4.1096,47.9924],[-69.2379,70.2693,57.7271,301.8442,4.1043,48.0203],[-69.3306,70.3284,57.7286,301.7191,4.1011,48.0485],[-69.4234,70.3869,57.73,301.6,4.1,48.0771],[-69.5166,70.4451,57.7314,301.4861,4.1005,48.1065],[-69.6103,70.5036,57.7328,301.3764,4.1019,48.137],[-69.7046,70.5623,57.7341,301.2704,4.1042,48.1686],[-69.7994,70.6213,57.7354,301.168,4.1073,48.2011],[-69.8947,70.6804,57.7367,301.069,4.1111,48.2346],[-69.9905,70.7398,57.738,300.973,4.1156,48.2689],[-70.0866,70.7992,57.7392,300.8797,4.1207,48.304],[-70.1832,70.8589,57.7404,300.789,4.1263,48.3397],[-70.2801,70.9186,57.7416,300.7006,4.1324,48.3761],[-70.3773,70.9783,57.7428,300.6141,4.1389,48.4129],[-70.4748,71.0381,57.7439,300.5294,4.1457,48.4502],[-70.5725,71.098,57.7451,300.4462,4.1528,48.4879],[-70.6704,71.1578,57.7463,300.3641,4.1601,48.5258],[-70.7685,71.2176,57.7474,300.283,4.1675,48.5639],[-70.8668,71.2773,57.7486,300.2026,4.175,48.6021],[-70.9651,71.3369,57.7498,300.1226,4.1825,48.6403],[-71.0635,71.3964,57.751,300.0428,4.1899,48.6785],[-71.1619,71.4558,57.7522,299.9629,4.1972,48.7166],[-71.2604,71.515,57.7535,299.8826,4.2043,48.7544],[-71.3588,71.574,57.7548,299.8017,4.2111,48.7919],[-71.4571,71.6328,57.7561,299.7198,4.2176,48.8291],[-71.5553,71.6913,57.7574,299.6369,4.2237,48.8657],[-71.6534,71.7496,57.7588,299.5525,4.2293,48.9018],[-71.7513,71.8076,57.7602,299.4664,4.2344,48.9372],[-71.8489,71.8652,57.7617,299.3784,4.2389,48.9719],[-71.9464,71.9225,57.7633,299.2882,4.2427,49.0058],[-72.0435,71.9794,57.7649,299.1955,4.2458,49.0388],[-72.1403,72.0359,57.7665,299.1001,4.2481,49.0707],[-72.2368,72.0919,57.7682,299.0017,4.2495,49.1016],[-72.3329,72.1475,57.77,298.9,4.25,49.1313],[-72.4289,72.2028,57.7719,298.7912,4.2453,49.1609],[-72.5249,72.2579,57.7741,298.6722,4.2315,49.1915],[-72.6211,72.3128,57.7765,298.544,4.2092,49.2229],[-72.7173,72.3675,57.779,298.4078,4.179,49.255],[-72.8136,72.4221,57.7818,298.2647,4.1414,49.2875],[-72.9099,72.4765,57.7846,298.1156,4.0969,49.3205],[-73.0061,72.5308,57.7877,297.9617,4.0462,49.3537],[-73.1023,72.5849,57.7908,297.804,3.9897,49.3869],[-73.1985,72.6388,57.794,297.6436,3.928,49.4201],[-73.2945,72.6926,57.7974,297.4815,3.8618,49.453],[-73.3904,72.7462,57.8007,297.3189,3.7914,49.4855],[-73.4861,72.7997,57.8041,297.1567,3.7175,49.5175],[-73.5816,72.853,57.8076,296.9961,3.6407,49.5488],[-73.6769,72.9062,57.811,296.8382,3.5615,49.5792],[-73.772,72.9592,57.8145,296.6839,3.4804,49.6085],[-73.8668,73.0121,57.8179,296.5344,3.398,49.6367],[-73.9613,73.0648,57.8213,296.3907,3.3149,49.6636],[-74.0554,73.1174,57.8246,296.2539,3.2316,49.6889],[-74.1492,73.1699,57.8278,296.1251,3.1486,49.7126],[-74.2425,73.2223,57.8309,296.0053,3.0666,49.7345],[-74.3355,73.2745,57.8339,295.8956,2.986,49.7544],[-74.428,73.3266,57.8368,295.797,2.9075,49.7722],[-74.52,73.3785,57.8395,295.7107,2.8316,49.7877],[-74.6115,73.4304,57.842,295.6377,2.7588,49.8007],[-74.7025,73.4821,57.8443,295.5791,2.6896,49.8111],[-74.7929,73.5337,57.8465,295.5359,2.6248,49.8187],[-74.8828,73.5852,57.8484,295.5091,2.5647,49.8234],[-74.972,73.6365,57.85,295.5,2.51,49.825],[-75.0603,73.6876,57.8515,295.51,2.4572,49.825],[-75.1478,73.7384,57.853,295.5394,2.4025,49.825],[-75.2343,73.7889,57.8546,295.5874,2.3464,49.825],[-75.3201,73.8391,57.8561,295.653,2.289,49.825],[-75.4051,73.889,57.8576,295.7353,2.2306,49.825],[-75.4894,73.9388,57.8591,295.8334,2.1715,49.825],[-75.5731,73.9883,57.8605,295.9465,2.1119,49.825],[-75.6563,74.0377,57.862,296.0737,2.0521,49.825],[-75.7389,74.0871,57.8634,296.2139,1.9924,49.825],[-75.8212,74.1363,57.8648,296.3665,1.933,49.825],[-75.9031,74.1855,57.8661,296.5304,1.8743,49.825],[-75.9847,74.2347,57.8674,296.7047,1.8163,49.825],[-76.0661,74.2839,57.8687,296.8886,1.7595,49.825],[-76.1474,74.3332,57.8699,297.0812,1.7041,49.825],[-76.2286,74.3826,57.8711,297.2815,1.6504,49.825],[-76.3097,74.4321,57.8722,297.4887,1.5986,49.825],[-76.3909,74.4818,57.8733,297.7019,1.5489,49.825],[-76.4722,74.5317,57.8743,297.9202,1.5017,49.825],[-76.5537,74.5818,57.8752,298.1426,1.4572,49.825],[-76.6354,74.6322,57.8761,298.3684,1.4157,49.825],[-76.7174,74.6829,57.8768,298.5965,1.3775,49.825],[-76.7999,74.7339,57.8775,298.8261,1.3427,49.825],[-76.8827,74.7853,57.8782,299.0563,1.3118,49.825],[-76.9661,74.8371,57.8787,299.2862,1.2848,49.825],[-77.05,74.8894,57.8792,299.515,1.2622,49.825],[-77.1346,74.9421,57.8795,299.7416,1.2441,49.825],[-77.2199,74.9953,57.8798,299.9652,1.2309,49.825],[-77.3059,75.0491,57.8799,300.185,1.2228,49.825],[-77.3928,75.1035,57.88,300.4,1.22,49.825],[-77.4801,75.159,57.8796,300.6268,1.2241,49.8253],[-77.5672,75.2163,57.8784,300.8808,1.236,49.8263],[-77.6541,75.2752,57.8764,301.1594,1.2553,49.828],[-77.7409,75.3357,57.8738,301.4602,1.2818,49.8303],[-77.8276,75.3977,57.8705,301.7805,1.3149,49.8332],[-77.9142,75.461,57.8666,302.1179,1.3543,49.8366],[-78.0006,75.5256,57.8621,302.4696,1.3997,49.8406],[-78.087,75.5913,57.8572,302.8333,1.4505,49.8452],[-78.1732,75.6582,57.8517,303.2062,1.5065,49.8503],[-78.2594,75.7261,57.8459,303.5859,1.5671,49.8559],[-78.3455,75.795,57.8397,303.9698,1.6322,49.8619],[-78.4316,75.8646,57.8332,304.3554,1.7011,49.8684],[-78.5176,75.9351,57.8264,304.74,1.7737,49.8753],[-78.6035,76.0061,57.8194,305.1211,1.8494,49.8827],[-78.6895,76.0778,57.8122,305.4962,1.9279,49.8904],[-78.7754,76.1499,57.8049,305.8627,2.0088,49.8984],[-78.8613,76.2224,57.7975,306.218,2.0917,49.9069],[-78.9472,76.2952,57.7901,306.5597,2.1761,49.9156],[-79.0331,76.3682,57.7827,306.885,2.2618,49.9246],[-79.119,76.4414,57.7753,307.1915,2.3484,49.934],[-79.2049,76.5146,57.7681,307.4766,2.4353,49.9435],[-79.2909,76.5877,57.761,307.7377,2.5224,49.9533],[-79.3769,76.6607,57.7542,307.9724,2.609,49.9633],[-79.463,76.7334,57.7476,308.1779,2.695,49.9735],[-79.5491,76.8059,57.7412,308.3518,2.7798,49.9839],[-79.6353,76.8779,57.7353,308.4916,2.8631,49.9944],[-79.7216,76.9494,57.7297,308.5946,2.9445,50.005],[-79.808,77.0203,57.7246,308.6582,3.0236,50.0157],[-79.8944,77.0905,57.72,308.68,3.1,50.0266],[-79.9805,77.161,57.7156,308.6684,3.1786,50.0384],[-80.0658,77.2328,57.711,308.6345,3.2641,50.0521],[-80.1504,77.3057,57.7063,308.5792,3.3556,50.0676],[-80.2345,77.3794,57.7015,308.5037,3.4525,50.0848],[-80.318,77.454,57.6967,308.4091,3.5538,50.1036],[-80.4012,77.5292,57.6918,308.2965,3.6588,50.1238],[-80.4842,77.6048,57.687,308.167,3.7668,50.1454],[-80.567,77.6808,57.6821,308.0217,3.8769,50.1682],[-80.6498,77.7569,57.6773,307.8617,3.9884,50.1922],[-80.7327,77.8331,57.6726,307.6881,4.1005,50.2172],[-80.8158,77.9091,57.668,307.502,4.2124,50.2431],[-80.8992,77.9848,57.6636,307.3045,4.3233,50.2698],[-80.983,78.0601,57.6593,307.0967,4.4324,50.2973],[-81.0674,78.1348,57.6551,306.8797,4.539,50.3253],[-81.1524,78.2088,57.6512,306.6546,4.6423,50.3538],[-81.2382,78.2818,57.6476,306.4225,4.7415,50.3827],[-81.3249,78.3538,57.6442,306.1845,4.8358,50.4118],[-81.4126,78.4246,57.6411,305.9417,4.9244,50.4411],[-81.5014,78.4941,57.6383,305.6952,5.0065,50.4704],[-81.5913,78.562,57.6359,305.4461,5.0814,50.4996],[-81.6826,78.6283,57.6338,305.1954,5.1483,50.5286],[-81.7754,78.6928,57.6322,304.9444,5.2064,50.5574],[-81.8697,78.7553,57.631,304.6941,5.2549,50.5857],[-81.9656,78.8157,57.6303,304.4456,5.293,50.6134],[-82.0633,78.8739,57.63,304.2,5.32,50.6406],[-82.1625,78.9309,57.6301,303.943,5.3409,50.6679],[-82.2628,78.988,57.6304,303.6607,5.3612,50.6965],[-82.364,79.0451,57.631,303.3552,5.381,50.7261],[-82.4661,79.1023,57.6317,303.0283,5.4003,50.7567],[-82.569,79.1595,57.6327,302.6821,5.4189,50.788],[-82.6726,79.2166,57.6338,302.3184,5.4368,50.82],[-82.7767,79.2737,57.6351,301.9391,5.4541,50.8525],[-82.8814,79.3306,57.6366,301.5463,5.4707,50.8854],[-82.9865,79.3874,57.6383,301.1419,5.4866,50.9186],[-83.0919,79.4441,57.6401,300.7277,5.5017,50.9519],[-83.1976,79.5005,57.642,300.3058,5.5161,50.9853],[-83.3034,79.5568,57.6441,299.8781,5.5296,51.0184],[-83.4092,79.6127,57.6463,299.4465,5.5423,51.0513],[-83.515,79.6684,57.6487,299.013,5.5542,51.0838],[-83.6207,79.7237,57.6511,298.5794,5.5652,51.1158],[-83.7262,79.7787,57.6537,298.1478,5.5752,51.147],[-83.8314,79.8333,57.6563,297.72,5.5843,51.1775],[-83.9362,79.8875,57.6591,297.2981,5.5924,51.207],[-84.0404,79.9412,57.6619,296.8839,5.5996,51.2354],[-84.1441,79.9945,57.6648,296.4794,5.6057,51.2625],[-84.2472,80.0472,57.6677,296.0865,5.6108,51.2883],[-84.3494,80.0994,57.6707,295.7072,5.6148,51.3126],[-84.4509,80.151,57.6738,295.3434,5.6177,51.3352],[-84.5513,80.2019,57.6769,294.997,5.6194,51.356],[-84.6508,80.2523,57.68,294.67,5.62,51.3749],[-84.7499,80.3012,57.6837,294.3465,5.6108,51.3921],[-84.8495,80.3481,57.6886,294.0109,5.584,51.4081],[-84.9493,80.393,57.6944,293.6653,5.5413,51.423],[-85.0495,80.4363,57.7012,293.3118,5.4842,51.4368],[-85.1498,80.4781,57.7087,292.9526,5.4141,51.4498],[-85.2503,80.5185,57.717,292.5899,5.3326,51.462],[-85.3508,80.5578,57.7258,292.2259,5.2412,51.4735],[-85.4513,80.5961,57.7351,291.8626,5.1415,51.4845],[-85.5517,80.6337,57.7447,291.5022,5.0349,51.495],[-85.6519,80.6706,57.7546,291.147,4.923,51.5052],[-85.7518,80.7071,57.7647,290.7991,4.8073,51.5152],[-85.8515,80.7434,57.7748,290.4605,4.6894,51.525],[-85.9507,80.7796,57.7848,290.1336,4.5706,51.5349],[-86.0495,80.816,57.7946,289.8204,4.4527,51.5449],[-86.1478,80.8526,57.8042,289.5231,4.337,51.5551],[-86.2454,80.8898,57.8133,289.2438,4.2251,51.5657],[-86.3424,80.9276,57.8219,288.9848,4.1185,51.5768],[-86.4386,80.9663,57.83,288.7482,4.0188,51.5884],[-86.534,81.006,57.8373,288.5361,3.9274,51.6007],[-86.6285,81.047,57.8438,288.3508,3.8459,51.6139],[-86.722,81.0894,57.8493,288.1942,3.7758,51.6279],[-86.8144,81.1333,57.8538,288.0688,3.7187,51.643],[-86.9058,81.179,57.8572,287.9764,3.676,51.6593],[-86.9959,81.2267,57.8593,287.9195,3.6492,51.6768],[-87.0848,81.2765,57.86,287.9,3.64,51.6957],[-87.1727,81.3273,57.8597,287.9272,3.642,51.7171],[-87.2599,81.3779,57.8588,288.0067,3.6479,51.7418],[-87.3465,81.4283,57.8574,288.1354,3.6574,51.7695],[-87.4325,81.4786,57.8555,288.3101,3.6701,51.8002],[-87.5181,81.5287,57.8532,288.5279,3.6859,51.8336],[-87.6033,81.5788,57.8504,288.7856,3.7045,51.8695],[-87.6881,81.6287,57.8473,289.08,3.7255,51.9076],[-87.7726,81.6787,57.8438,289.4081,3.7487,51.9479],[-87.8569,81.7286,57.84,289.7668,3.7739,51.99],[-87.941,81.7786,57.8359,290.153,3.8007,52.0339],[-88.025,81.8287,57.8316,290.5635,3.8288,52.0792],[-88.1089,81.8788,57.8271,290.9953,3.8581,52.1257],[-88.1928,81.9291,57.8224,291.4453,3.8882,52.1733],[-88.2768,81.9795,57.8177,291.9103,3.9188,52.2218],[-88.3608,82.0302,57.8128,292.3873,3.9497,52.2709],[-88.4451,82.081,57.808,292.8731,3.9806,52.3204],[-88.5296,82.1321,57.8031,293.3647,4.0111,52.3701],[-88.6144,82.1835,57.7982,293.8589,4.0411,52.4198],[-88.6995,82.2352,57.7935,294.3526,4.0703,52.4693],[-88.7851,82.2872,57.7888,294.8428,4.0984,52.5183],[-88.8711,82.3396,57.7843,295.3263,4.125,52.5667],[-88.9577,82.3925,57.78,295.8,4.15,52.6142],[-89.0444,82.4467,57.7757,296.2838,4.1741,52.6612],[-89.1308,82.5031,57.7711,296.7983,4.1983,52.7086],[-89.2168,82.5615,57.7664,297.3416,4.2226,52.7562],[-89.3025,82.6218,57.7615,297.9118,4.247,52.8042],[-89.3879,82.6839,57.7565,298.5068,4.2715,52.8526],[-89.4729,82.7474,57.7513,299.1248,4.296,52.9015],[-89.5575,82.8123,57.7461,299.7639,4.3207,52.9509],[-89.6418,82.8785,57.7407,300.4221,4.3455,53.0009],[-89.7257,82.9456,57.7353,301.0974,4.3703,53.0516],[-89.8092,83.0136,57.7299,301.788,4.3952,53.1029],[-89.8924,83.0824,57.7244,302.4919,4.4202,53.155],[-89.9751,83.1516,57.719,303.2072,4.4453,53.2079],[-90.0575,83.2213,57.7136,303.9319,4.4704,53.2616],[-90.1394,83.2911,57.7082,304.6641,4.4956,53.3163],[-90.2209,83.361,57.7029,305.4019,4.5209,53.372],[-90.3021,83.4307,57.6978,306.1434,4.5463,53.4287],[-90.3827,83.5001,57.6927,306.8865,4.5718,53.4865],[-90.463,83.5691,57.6878,307.6294,4.5973,53.5455],[-90.5428,83.6374,57.683,308.3701,4.6229,53.6056],[-90.6222,83.7049,57.6785,309.1068,4.6485,53.6671],[-90.7011,83.7715,57.6741,309.8374,4.6742,53.7299],[-90.7796,83.8369,57.67,310.56,4.7,53.7941],[-90.8579,83.9017,57.6661,311.272,4.7268,53.8629],[-90.9363,83.9664,57.6624,311.9742,4.7555,53.9388],[-91.0147,84.031,57.6588,312.6697,4.7856,54.0208],[-91.0929,84.0955,57.6554,313.3617,4.8168,54.1079],[-91.1708,84.16,57.6521,314.0533,4.8488,54.199],[-91.2484,84.2244,57.6489,314.7478,4.8813,54.2932],[-91.3255,84.2888,57.6458,315.4484,4.9139,54.3893],[-91.402,84.3532,57.6427,316.1581,4.9462,54.4864],[-91.4777,84.4175,57.6397,316.8802,4.9779,54.5833],[-91.5527,84.4818,57.6367,317.6179,5.0087,54.679],[-91.6266,84.5461,57.6336,318.3743,5.0382,54.7724],[-91.6995,84.6104,57.6305,319.1525,5.0661,54.8624],[-91.7712,84.6747,57.6274,319.9559,5.092,54.9478],[-91.8416,84.739,57.6242,320.7875,5.1156,55.0275],[-91.9106,84.8033,57.6208,321.6506,5.1365,55.1003],[-91.978,84.8676,57.6174,322.5482,5.1545,55.1652],[-92.0438,84.932,57.6138,323.4836,5.1691,55.221],[-92.1078,84.9964,57.61,324.46,5.18,55.2665],[-92.1702,85.0611,57.6057,325.5089,5.1881,55.3063],[-92.2311,85.1264,57.6006,326.6535,5.1948,55.3455],[-92.2904,85.1922,57.595,327.884,5.2003,55.3837],[-92.3481,85.2588,57.589,329.1907,5.2048,55.4204],[-92.4041,85.326,57.5829,330.5641,5.2087,55.4552],[-92.4583,85.3939,57.5767,331.9944,5.2123,55.4876],[-92.5105,85.4626,57.5708,333.4721,5.2157,55.5171],[-92.5608,85.532,57.5652,334.9874,5.2194,55.5434],[-92.6091,85.6023,57.5602,336.5306,5.2235,55.5659],[-92.6552,85.6735,57.556,338.0921,5.2283,55.5842],[-92.699,85.7455,57.5528,339.6623,5.2341,55.5978],[-92.7406,85.8185,57.5507,341.2315,5.2413,55.6063],[-92.7798,85.8924,57.55,342.79,5.25,55.6093],[-92.8171,85.9694,57.5501,344.3922,5.2639,55.6076],[-92.8527,86.051,57.5502,346.0867,5.2857,55.6026],[-92.8865,86.1367,57.5505,347.855,5.3147,55.5946],[-92.9182,86.2258,57.5509,349.6785,5.3499,55.5838],[-92.9474,86.3178,57.5515,351.5387,5.3906,55.5702],[-92.9739,86.4119,57.5521,353.4172,5.4359,55.5543],[-92.9975,86.5077,57.5528,355.2953,5.4848,55.5361],[-93.0179,86.6045,57.5536,357.1547,5.5367,55.516],[-93.0347,86.7017,57.5545,358.9768,5.5905,55.494],[-93.0478,86.7987,57.5554,.7431,5.6455,55.4704],[-93.0568,86.8949,57.5565,2.435,5.7008,55.4454],[-93.0615,86.9897,57.5576,4.0342,5.7555,55.4192],[-93.0616,87.0824,57.5588,5.522,5.8089,55.392],[-93.0569,87.1725,57.56,6.88,5.86,55.364],[-93.0489,87.2621,57.5618,8.1687,5.9136,55.3318],[-93.0394,87.3538,57.5647,9.4572,5.9742,55.292],[-93.0283,87.4473,57.5685,10.7398,6.0405,55.2452],[-93.0155,87.5424,57.5731,12.0108,6.1115,55.1919],[-93.0009,87.6388,57.5784,13.2644,6.1857,55.1326],[-92.9846,87.7363,57.5844,14.495,6.2621,55.0678],[-92.9664,87.8346,57.5908,15.6968,6.3394,54.9981],[-92.9462,87.9336,57.5975,16.864,6.4164,54.924],[-92.924,88.033,57.6045,17.9911,6.4918,54.8459],[-92.8997,88.1326,57.6117,19.0721,6.5644,54.7644],[-92.8732,88.2321,57.6188,20.1015,6.6331,54.6801],[-92.8445,88.3313,57.6259,21.0735,6.6966,54.5933],[-92.8135,88.4299,57.6327,21.9824,6.7537,54.5047],[-92.7801,88.5278,57.6393,22.8225,6.8031,54.4146],[-92.7443,88.6247,57.6454,23.588,6.8437,54.3236],[-92.7059,88.7204,57.651,24.2732,6.8742,54.2322],[-92.6649,88.8146,57.6559,24.8725,6.8933,54.1409],[-92.6213,88.907,57.66,25.38,6.9,54.05],[-92.5758,88.9992,57.6636,25.8357,6.8953,53.955],[-92.5294,89.0924,57.667,26.2819,6.8817,53.8515],[-92.4822,89.1867,57.6702,26.717,6.8601,53.7408],[-92.4341,89.2818,57.6732,27.1392,6.8315,53.6238],[-92.3853,89.3777,57.6761,27.5468,6.7967,53.5016],[-92.3357,89.4742,57.6789,27.9379,6.7568,53.3754],[-92.2855,89.5712,57.6816,28.3109,6.7125,53.2462],[-92.2346,89.6687,57.6841,28.6639,6.6648,53.115],[-92.1832,89.7664,57.6867,28.9952,6.6145,52.9829],[-92.1312,89.8643,57.6891,29.303,6.5627,52.8509],[-92.0788,89.9623,57.6916,29.5856,6.5102,52.7199],[-92.0259,90.0601,57.6941,29.8412,6.458,52.5909],[-91.9726,90.1578,57.6965,30.0681,6.4068,52.4649],[-91.9189,90.2552,57.6991,30.2645,6.3578,52.3428],[-91.865,90.3522,57.7017,30.4287,6.3116,52.2255],[-91.8108,90.4486,57.7043,30.5588,6.2693,52.114],[-91.7564,90.5444,57.7071,30.6532,6.2318,52.0091],[-91.7019,90.6394,57.71,30.71,6.2,51.9117],[-91.647,90.734,57.713,30.7468,6.1708,51.8164],[-91.5915,90.8285,57.7162,30.7822,6.1409,51.7177],[-91.5355,90.9229,57.7195,30.8162,6.1105,51.6164],[-91.479,91.0173,57.7229,30.8487,6.0796,51.5134],[-91.4221,91.1115,57.7264,30.8797,6.0486,51.4095],[-91.3648,91.2057,57.73,30.9092,6.0177,51.3054],[-91.3072,91.2997,57.7336,30.9372,5.987,51.202],[-91.2493,91.3936,57.7372,30.9636,5.9568,51.1],[-91.1912,91.4874,57.7409,30.9884,5.9273,51.0002],[-91.1329,91.5811,57.7445,31.0116,5.8986,50.9032],[-91.0744,91.6747,57.7481,31.033,5.8711,50.81],[-91.0159,91.768,57.7517,31.0528,5.8449,50.7211],[-90.9573,91.8613,57.7551,31.0709,5.8202,50.6373],[-90.8988,91.9543,57.7585,31.0871,5.7972,50.5593],[-90.8402,92.0472,57.7618,31.1016,5.7761,50.4879],[-90.7818,92.1399,57.7649,31.1143,5.7571,50.4237],[-90.7236,92.2324,57.7679,31.125,5.7405,50.3674],[-90.6655,92.3246,57.7707,31.1339,5.7265,50.3197],[-90.6077,92.4167,57.7734,31.1409,5.7152,50.2814],[-90.5502,92.5086,57.7758,31.1459,5.7069,50.2532],[-90.493,92.6002,57.778,31.149,5.7018,50.2357],[-90.4363,92.6916,57.78,31.15,5.7,50.2297],[-90.3796,92.7827,57.7818,31.1442,5.7037,50.2313],[-90.3228,92.8736,57.7836,31.1273,5.7147,50.2362],[-90.2659,92.9644,57.7853,31.1001,5.7325,50.2441],[-90.2089,93.0549,57.787,31.0633,5.7567,50.2551],[-90.1518,93.1453,57.7886,31.0177,5.787,50.2689],[-90.0947,93.2355,57.7902,30.964,5.8229,50.2855],[-90.0375,93.3255,57.7918,30.9031,5.864,50.3047],[-89.9803,93.4154,57.7933,30.8357,5.91,50.3265],[-89.9231,93.5051,57.7948,30.7626,5.9604,50.3507],[-89.866,93.5947,57.7962,30.6844,6.015,50.3772],[-89.8089,93.6841,57.7976,30.6021,6.0732,50.4059],[-89.7518,93.7734,57.799,30.5163,6.1346,50.4367],[-89.6949,93.8626,57.8003,30.4278,6.199,50.4695],[-89.6381,93.9518,57.8016,30.3375,6.2658,50.5041],[-89.5814,94.0408,57.8029,30.246,6.3347,50.5405],[-89.5248,94.1297,57.8042,30.1541,6.4053,50.5785],[-89.4685,94.2186,57.8054,30.0625,6.4772,50.6181],[-89.4124,94.3074,57.8066,29.9722,6.5501,50.6591],[-89.3564,94.3961,57.8077,29.8837,6.6234,50.7014],[-89.3008,94.4848,57.8089,29.7979,6.6969,50.7449],[-89.2454,94.5735,57.81,29.7156,6.77,50.7894],[-89.1903,94.6621,57.8111,29.6374,6.8426,50.8349],[-89.1355,94.7507,57.8121,29.5643,6.914,50.8813],[-89.081,94.8393,57.8132,29.4969,6.984,50.9284],[-89.0269,94.9279,57.8142,29.436,7.0522,50.9762],[-88.9732,95.0165,57.8152,29.3823,7.1181,51.0244],[-88.9199,95.1051,57.8162,29.3367,7.1813,51.073],[-88.867,95.1937,57.8172,29.2999,7.2415,51.1218],[-88.8145,95.2823,57.8181,29.2727,7.2983,51.1708],[-88.7625,95.3711,57.8191,29.2558,7.3513,51.2199],[-88.711,95.4598,57.82,29.25,7.4,51.2688],[-88.6597,95.5486,57.8209,29.2769,7.4475,51.3213],[-88.6085,95.6373,57.8217,29.3563,7.4967,51.3809],[-88.5573,95.726,57.8225,29.486,7.5473,51.447],[-88.5062,95.8146,57.8232,29.6639,7.5992,51.5193],[-88.4551,95.9031,57.8238,29.8879,7.6521,51.5973],[-88.404,95.9915,57.8244,30.1559,7.7057,51.6804],[-88.353,96.0798,57.825,30.4659,7.7596,51.7681],[-88.3021,96.168,57.8256,30.8157,7.8138,51.8601],[-88.2513,96.2561,57.8261,31.2031,7.8679,51.9557],[-88.2005,96.344,57.8266,31.6262,7.9216,52.0546],[-88.1498,96.4318,57.8271,32.0828,7.9747,52.1561],[-88.0993,96.5193,57.8276,32.5707,8.0269,52.2599],[-88.0488,96.6067,57.8281,33.088,8.078,52.3653],[-87.9985,96.6939,57.8286,33.6324,8.1277,52.4719],[-87.9483,96.7808,57.8291,34.2019,8.1758,52.579],[-87.8983,96.8675,57.8297,34.7944,8.2219,52.6863],[-87.8483,96.954,57.8302,35.4077,8.2658,52.793],[-87.7986,97.0402,57.8308,36.0398,8.3073,52.8987],[-87.749,97.1261,57.8315,36.6886,8.3461,53.0029],[-87.6995,97.2117,57.8321,37.3519,8.3819,53.1048],[-87.6503,97.2971,57.8329,38.0277,8.4145,53.204],[-87.6012,97.3821,57.8337,38.7138,8.4435,53.2998],[-87.5523,97.4667,57.8345,39.4082,8.4689,53.3917],[-87.5036,97.5511,57.8355,40.1087,8.4902,53.4791],[-87.4551,97.6351,57.8365,40.8132,8.5072,53.5613],[-87.4069,97.7187,57.8376,41.5197,8.5197,53.6378],[-87.3588,97.8019,57.8387,42.226,8.5274,53.7079],[-87.311,97.8847,57.84,42.93,8.53,53.771],[-87.2622,97.9668,57.8423,43.6847,8.5226,53.8311],[-87.2115,98.0479,57.8462,44.5392,8.501,53.8921],[-87.1589,98.1281,57.8518,45.486,8.4664,53.9535],[-87.1047,98.2071,57.8587,46.5173,8.4196,54.0147],[-87.0491,98.285,57.8668,47.6256,8.3618,54.0751],[-86.9923,98.3618,57.876,48.8032,8.294,54.1341],[-86.9346,98.4373,57.8859,50.0423,8.2172,54.1912],[-86.876,98.5117,57.8965,51.3355,8.1323,54.2457],[-86.8168,98.5847,57.9075,52.6749,8.0406,54.2971],[-86.7572,98.6563,57.9188,54.0531,7.9429,54.3446],[-86.6973,98.7266,57.9302,55.4622,7.8404,54.3878],[-86.6375,98.7955,57.9415,56.8947,7.734,54.426],[-86.5779,98.8629,57.9525,58.3429,7.6247,54.4587],[-86.5187,98.9288,57.963,59.7992,7.5137,54.4851],[-86.4601,98.9932,57.9729,61.256,7.4019,54.5047],[-86.4023,99.0559,57.982,62.7054,7.2903,54.5169],[-86.3455,99.117,57.99,64.14,7.18,54.5211],[-86.2881,99.1768,57.9974,65.6071,7.0551,54.5197],[-86.2287,99.2356,58.0047,67.152,6.9018,54.5155],[-86.1674,99.2931,58.0119,68.764,6.7246,54.5088],[-86.1045,99.3494,58.0189,70.4324,6.528,54.4997],[-86.0402,99.4042,58.0259,72.1464,6.3162,54.4885],[-85.9748,99.4573,58.0327,73.8953,6.0937,54.4754],[-85.9086,99.5087,58.0394,75.6682,5.8649,54.4605],[-85.8417,99.5582,58.046,77.4545,5.6343,54.4441],[-85.7744,99.6056,58.0525,79.2435,5.4061,54.4264],[-85.707,99.6508,58.0589,81.0243,5.1849,54.4076],[-85.6396,99.6937,58.0651,82.7863,4.975,54.3878],[-85.5725,99.7341,58.0712,84.5186,4.7808,54.3673],[-85.506,99.7718,58.0772,86.2106,4.6068,54.3463],[-85.4404,99.8068,58.0831,87.8515,4.4573,54.325],[-85.3757,99.8388,58.0889,89.4305,4.3367,54.3035],[-85.3123,99.8678,58.0945,90.9369,4.2495,54.2822],[-85.2505,99.8936,58.1,92.36,4.2,54.2611],[-85.1887,99.9174,58.1056,93.757,4.1715,54.2391],[-85.1254,99.9406,58.1113,95.1846,4.1443,54.215],[-85.0607,99.9628,58.1171,96.6311,4.1185,54.1889],[-84.995,99.9838,58.1231,98.085,4.0941,54.1609],[-84.9283,100.0034,58.129,99.5347,4.0711,54.1313],[-84.8608,100.0212,58.1348,100.9686,4.0497,54.1002],[-84.7928,100.037,58.1406,102.3751,4.0298,54.0678],[-84.7244,100.0506,58.1462,103.7426,4.0116,54.0341],[-84.6557,100.0616,58.1516,105.0594,3.9951,53.9994],[-84.5871,100.0699,58.1567,106.3141,3.9803,53.9637],[-84.5187,100.0751,58.1615,107.4949,3.9673,53.9273],[-84.4507,100.0769,58.1659,108.5903,3.9561,53.8903],[-84.3831,100.0753,58.1698,109.5886,3.9469,53.8529],[-84.3164,100.0697,58.1733,110.4784,3.9396,53.8152],[-84.2505,100.0601,58.1761,111.248,3.9343,53.7773],[-84.1858,100.0461,58.1784,111.8857,3.9311,53.7394],[-84.1224,100.0275,58.18,112.38,3.93,53.7016],[-84.0589,100.0057,58.1812,112.7936,3.9342,53.6633],[-83.9937,99.9825,58.1823,113.1969,3.9465,53.6238],[-83.9271,99.9579,58.1832,113.5898,3.9665,53.5831],[-83.8589,99.932,58.1841,113.9719,3.9937,53.5414],[-83.7895,99.9049,58.1849,114.3432,4.0277,53.4987],[-83.7188,99.8765,58.1856,114.7036,4.0682,53.4552],[-83.6469,99.847,58.1863,115.0527,4.1145,53.4109],[-83.5739,99.8164,58.1869,115.3906,4.1664,53.366],[-83.4999,99.7848,58.1874,115.7169,4.2234,53.3206],[-83.425,99.7523,58.1879,116.0316,4.285,53.2747],[-83.3493,99.7188,58.1884,116.3344,4.3509,53.2284],[-83.2728,99.6845,58.1888,116.6253,4.4206,53.1819],[-83.1957,99.6494,58.1893,116.904,4.4936,53.1353],[-83.1181,99.6135,58.1897,117.1703,4.5696,53.0886],[-83.0399,99.577,58.1901,117.4241,4.6481,53.0419],[-82.9614,99.5399,58.1906,117.6653,4.7286,52.9954],[-82.8826,99.5022,58.1911,117.8936,4.8108,52.9491],[-82.8035,99.4641,58.1915,118.1089,4.8942,52.9031],[-82.7243,99.4254,58.1921,118.3111,4.9784,52.8575],[-82.6451,99.3865,58.1927,118.4999,5.0629,52.8125],[-82.566,99.3471,58.1933,118.6752,5.1474,52.768],[-82.4869,99.3076,58.194,118.8368,5.2313,52.7242],[-82.4081,99.2678,58.1948,118.9846,5.3143,52.6813],[-82.3297,99.2279,58.1956,119.1184,5.3959,52.6391],[-82.2516,99.1879,58.1965,119.238,5.4757,52.598],[-82.174,99.1479,58.1976,119.3432,5.5533,52.5578],[-82.0969,99.1079,58.1987,119.4339,5.6282,52.5189],[-82.0206,99.068,58.2,119.51,5.7,52.4811],[-81.9442,99.0278,58.202,119.577,5.7711,52.4445],[-81.8671,98.987,58.2052,119.6409,5.844,52.4089],[-81.7894,98.9456,58.2096,119.7018,5.9185,52.3741],[-81.7111,98.9036,58.2151,119.7598,5.9947,52.3402],[-81.6323,98.8612,58.2216,119.8151,6.0722,52.307],[-81.553,98.8182,58.229,119.8678,6.151,52.2744],[-81.4733,98.7749,58.2373,119.918,6.231,52.2425],[-81.3932,98.7313,58.2464,119.9659,6.312,52.2111],[-81.3128,98.6873,58.2561,120.0116,6.3938,52.1802],[-81.2321,98.643,58.2665,120.0553,6.4764,52.1497],[-81.1513,98.5986,58.2773,120.097,6.5595,52.1195],[-81.0703,98.5539,58.2886,120.137,6.6432,52.0895],[-80.9892,98.5092,58.3003,120.1753,6.7271,52.0598],[-80.9081,98.4644,58.3122,120.2121,6.8113,52.0302],[-80.8271,98.4196,58.3244,120.2476,6.8955,52.0006],[-80.7461,98.3748,58.3367,120.2818,6.9797,51.971],[-80.6652,98.33,58.349,120.3149,7.0636,51.9414],[-80.5845,98.2854,58.3613,120.3471,7.1472,51.9116],[-80.5041,98.241,58.3734,120.3784,7.2302,51.8816],[-80.4239,98.1968,58.3853,120.4091,7.3127,51.8513],[-80.3442,98.1528,58.397,120.4392,7.3944,51.8207],[-80.2648,98.1092,58.4083,120.4689,7.4752,51.7897],[-80.1859,98.0659,58.4191,120.4983,7.555,51.7581],[-80.1075,98.0231,58.4294,120.5276,7.6336,51.7261],[-80.0297,97.9807,58.4391,120.5568,7.711,51.6935],[-79.9525,97.9388,58.4481,120.5862,7.7868,51.6602],[-79.876,97.8975,58.4564,120.6159,7.8612,51.6261],[-79.8003,97.8567,58.4638,120.646,7.9338,51.5913],[-79.7253,97.8166,58.4702,120.6766,8.0045,51.5556],[-79.6512,97.7773,58.4757,120.7079,8.0733,51.519],[-79.578,97.7386,58.48,120.74,8.14,51.4814],[-79.5054,97.7009,58.4837,120.7734,8.2039,51.4418],[-79.4332,97.6643,58.4874,120.8081,8.2648,51.3995],[-79.3613,97.6286,58.4911,120.8439,8.3229,51.3546],[-79.2898,97.5938,58.4946,120.8805,8.3787,51.3077],[-79.2186,97.5597,58.4981,120.9175,8.4325,51.259],[-79.1478,97.5264,58.5014,120.9547,8.4848,51.2089],[-79.0774,97.4936,58.5047,120.9917,8.5357,51.1576],[-79.0074,97.4614,58.5078,121.0282,8.5858,51.1054],[-78.9379,97.4296,58.5108,121.064,8.6353,51.0528],[-78.8688,97.3981,58.5136,121.0987,8.6847,51],[-78.8001,97.3668,58.5162,121.1319,8.7342,50.9474],[-78.7319,97.3357,58.5186,121.1635,8.7843,50.8952],[-78.6641,97.3047,58.5209,121.1931,8.8354,50.8438],[-78.5969,97.2736,58.5229,121.2203,8.8877,50.7934],[-78.5301,97.2424,58.5247,121.2449,8.9416,50.7444],[-78.4639,97.211,58.5263,121.2666,8.9976,50.697],[-78.3982,97.1793,58.5276,121.285,9.0559,50.6517],[-78.3331,97.1471,58.5286,121.2998,9.1169,50.6086],[-78.2685,97.1145,58.5294,121.3108,9.181,50.5681],[-78.2045,97.0814,58.5298,121.3177,9.2486,50.5305],[-78.141,97.0475,58.53,121.32,9.32,50.496],[-78.0777,97.0132,58.5284,121.3173,9.3967,50.4634],[-78.0139,96.9786,58.5238,121.3096,9.4794,50.4313],[-77.95,96.9438,58.5165,121.2973,9.5679,50.3997],[-77.8861,96.9089,58.5066,121.2809,9.6615,50.3687],[-77.8223,96.874,58.4945,121.2608,9.7597,50.3385],[-77.7589,96.8391,58.4803,121.2376,9.8621,50.3091],[-77.6958,96.8045,58.4644,121.2117,9.9681,50.2806],[-77.6334,96.77,58.4469,121.1837,10.0773,50.2531],[-77.5718,96.7359,58.4281,121.1539,10.1891,50.2267],[-77.5111,96.7023,58.4082,121.1228,10.3032,50.2016],[-77.4516,96.6691,58.3875,121.091,10.4188,50.1777],[-77.3933,96.6364,58.3663,121.0588,10.5357,50.1553],[-77.3364,96.6045,58.3447,121.0268,10.6532,50.1343],[-77.2811,96.5732,58.3231,120.9955,10.7709,50.1149],[-77.2276,96.5428,58.3016,120.9652,10.8882,50.0971],[-77.176,96.5134,58.2805,120.9366,11.0048,50.0812],[-77.1264,96.4849,58.26,120.91,11.12,50.0671],[-77.0786,96.4571,58.2388,120.8838,11.2378,50.054],[-77.0319,96.4297,58.2155,120.856,11.3621,50.0411],[-76.9862,96.4027,58.1902,120.8268,11.4919,50.0283],[-76.9416,96.376,58.1632,120.7964,11.6266,50.0158],[-76.8979,96.3496,58.1347,120.7651,11.7654,50.0036],[-76.855,96.3236,58.1049,120.733,11.9076,49.9915],[-76.813,96.2978,58.074,120.7004,12.0523,49.9798],[-76.7717,96.2723,58.0423,120.6673,12.1989,49.9684],[-76.7311,96.247,58.0099,120.6341,12.3465,49.9573],[-76.6911,96.2219,57.9771,120.6009,12.4944,49.9466],[-76.6517,96.1971,57.9441,120.5679,12.6418,49.9362],[-76.6127,96.1724,57.9111,120.5353,12.788,49.9263],[-76.5742,96.1478,57.8783,120.5034,12.9322,49.9168],[-76.536,96.1234,57.8459,120.4722,13.0736,49.9077],[-76.4981,96.0991,57.8142,120.4421,13.2116,49.8992],[-76.4604,96.0749,57.7834,120.4132,13.3452,49.8911],[-76.4228,96.0508,57.7536,120.3856,13.4738,49.8835],[-76.3854,96.0267,57.7251,120.3597,13.5966,49.8765],[-76.348,96.0026,57.6981,120.3356,13.7129,49.8701],[-76.3105,95.9786,57.6729,120.3135,13.8218,49.8643],[-76.2729,95.9545,57.6496,120.2936,13.9227,49.8591],[-76.2352,95.9304,57.6284,120.2761,14.0147,49.8546],[-76.1972,95.9063,57.6096,120.2612,14.0971,49.8507],[-76.1589,95.882,57.5934,120.2491,14.1691,49.8475],[-76.1202,95.8577,57.58,120.24,14.23,49.8451],[-76.0811,95.8332,57.5679,120.2326,14.2856,49.843],[-76.0418,95.8085,57.5558,120.2257,14.3419,49.8411],[-76.0023,95.7836,57.5436,120.2191,14.3982,49.8392],[-75.9626,95.7586,57.5315,120.2129,14.4539,49.8374],[-75.923,95.7336,57.5197,120.207,14.5084,49.8357],[-75.8834,95.7086,57.5084,120.2016,14.5609,49.8341],[-75.8441,95.6837,57.4976,120.1965,14.611,49.8326],[-75.805,95.659,57.4874,120.1917,14.6578,49.8312],[-75.7663,95.6345,57.4781,120.1874,14.7009,49.83],[-75.728,95.6103,57.4698,120.1834,14.7395,49.8289],[-75.6903,95.5864,57.4626,120.1797,14.773,49.8279],[-75.6533,95.563,57.4566,120.1765,14.8007,49.827],[-75.617,95.54,57.452,120.1735,14.8221,49.8263],[-75.5816,95.5176,57.4489,120.171,14.8365,49.8257],[-75.5471,95.4958,57.4474,120.1687,14.8433,49.8253],[-75.5137,95.4746,57.4477,120.1668,14.8417,49.8251],[-75.4809,95.4539,57.45,120.1653,14.8312,49.825],[-75.4441,95.431,57.4533,120.164,14.8161,49.825],[-75.406,95.4072,57.4567,120.162,14.7994,49.825],[-75.3678,95.3833,57.46,120.16,14.7828,49.825],[-75.3296,95.3595,57.4634,120.158,14.7661,49.825],[-75.2901,95.3348,57.4669,120.1554,14.7479,49.825],[-75.2506,95.3101,57.4703,120.1528,14.7298,49.825],[-75.2111,95.2854,57.4738,120.1502,14.7116,49.825],[-75.1703,95.2598,57.4773,120.1469,14.6919,49.825],[-75.1295,95.2342,57.4809,120.1437,14.6723,49.825],[-75.0886,95.2087,57.4844,120.1404,14.6526,49.825],[-75.0466,95.1823,57.488,120.1366,14.6315,49.825],[-75.0046,95.156,57.4916,120.1328,14.6103,49.825],[-74.9625,95.1296,57.4953,120.1289,14.5891,49.825],[-74.9193,95.1025,57.499,120.1245,14.5666,49.825],[-74.8761,95.0754,57.5027,120.1201,14.544,49.825],[-74.8329,95.0482,57.5064,120.1156,14.5214,49.825],[-74.7886,95.0204,57.5102,120.1107,14.4974,49.825],[-74.7442,94.9925,57.5139,120.1057,14.4734,49.825],[-74.6999,94.9647,57.5177,120.1007,14.4495,49.825],[-74.6545,94.9361,57.5216,120.0953,14.4242,49.825],[-74.6091,94.9076,57.5254,120.0899,14.3989,49.825],[-74.5637,94.8791,57.5293,120.0845,14.3737,49.825],[-74.5173,94.8499,57.5332,120.0787,14.3472,49.825],[-74.4709,94.8207,57.5372,120.0728,14.3207,49.825],[-74.4245,94.7915,57.5411,120.067,14.2943,49.825],[-74.3772,94.7618,57.5451,120.0609,14.2668,49.825],[-74.3298,94.732,57.5491,120.0548,14.2393,49.825],[-74.2825,94.7022,57.5531,120.0487,14.2117,49.825],[-74.2342,94.6719,57.5572,120.0425,14.1833,49.825],[-74.186,94.6415,57.5613,120.0362,14.1549,49.825],[-74.1377,94.6112,57.5654,120.0299,14.1265,49.825],[-74.0886,94.5803,57.5696,120.0236,14.0973,49.825],[-74.0395,94.5494,57.5737,120.0173,14.0681,49.825],[-73.9904,94.5185,57.5779,120.011,14.039,49.825],[-73.9405,94.4872,57.5821,120.0048,14.0093,49.825],[-73.8906,94.4558,57.5864,119.9986,13.9796,49.825],[-73.8407,94.4245,57.5906,119.9924,13.9499,49.825],[-73.7901,94.3927,57.595,119.9865,13.9199,49.825],[-73.7394,94.3609,57.5993,119.9806,13.8899,49.825],[-73.6888,94.3291,57.6037,119.9747,13.8599,49.825],[-73.6374,94.2969,57.6081,119.9692,13.8298,49.825],[-73.5861,94.2647,57.6125,119.9638,13.7997,49.825],[-73.5347,94.2325,57.617,119.9583,13.7696,49.825],[-73.4827,94.1999,57.6215,119.9535,13.7397,49.825],[-73.4307,94.1674,57.626,119.9487,13.7098,49.825],[-73.3786,94.1348,57.6305,119.9439,13.6799,49.825],[-73.326,94.1019,57.6352,119.94,13.6505,49.825],[-73.2734,94.069,57.6398,119.936,13.6211,49.825],[-73.2208,94.0362,57.6444,119.9321,13.5917,49.825],[-73.1676,94.003,57.6492,119.9292,13.563,49.825],[-73.1144,93.9698,57.6539,119.9264,13.5344,49.825],[-73.0612,93.9367,57.6586,119.9236,13.5057,49.825],[-73.0075,93.9033,57.6635,119.9221,13.4782,49.825],[-72.9537,93.8699,57.6683,119.9206,13.4506,49.825],[-72.9,93.8365,57.6732,119.919,13.4231,49.825],[-72.8458,93.8029,57.6781,119.9191,13.397,49.825],[-72.7917,93.7693,57.6831,119.9192,13.3709,49.825],[-72.7375,93.7357,57.6881,119.9192,13.3448,49.825],[-72.6828,93.7019,57.6932,119.9212,13.3204,49.825],[-72.6282,93.6681,57.6983,119.9231,13.2961,49.825],[-72.5736,93.6344,57.7034,119.925,13.2717,49.825],[-72.5186,93.6005,57.7086,119.929,13.2496,49.825],[-72.4636,93.5666,57.7138,119.933,13.2274,49.825],[-72.4086,93.5328,57.719,119.937,13.2052,49.825],[-72.3533,93.4988,57.7244,119.9434,13.1855,49.825],[-72.2979,93.4649,57.7297,119.9497,13.1659,49.825],[-72.2426,93.4309,57.7351,119.9561,13.1462,49.825],[-72.187,93.3969,57.7406,119.9652,13.1294,49.825],[-72.1313,93.3629,57.7461,119.9742,13.1127,49.825],[-72.0757,93.329,57.7516,119.9832,13.0959,49.825],[-72.0198,93.295,57.7572,119.9952,13.0824,49.825],[-71.964,93.261,57.7629,120.0071,13.0689,49.825],[-71.9081,93.227,57.7685,120.0191,13.0554,49.825],[-71.852,93.1931,57.7743,120.034,13.0452,49.825],[-71.796,93.1592,57.7801,120.0489,13.0351,49.825],[-71.7399,93.1252,57.7859,120.0638,13.0249,49.825],[-71.6838,93.0914,57.7918,120.0816,13.018,49.825],[-71.6276,93.0575,57.7977,120.0994,13.0111,49.825],[-71.5715,93.0237,57.8036,120.1171,13.0042,49.825],[-71.5153,92.99,57.8096,120.1376,13.0003,49.825],[-71.4591,92.9562,57.8156,120.158,12.9964,49.825],[-71.403,92.9225,57.8216,120.1785,12.9925,49.825],[-71.3469,92.8889,57.8277,120.2015,12.9914,49.825],[-71.2908,92.8553,57.8338,120.2244,12.9903,49.825],[-71.2346,92.8217,57.8399,120.2474,12.9892,49.825],[-71.1787,92.7884,57.846,120.2727,12.9908,49.825],[-71.1227,92.755,57.8522,120.298,12.9923,49.825],[-71.0668,92.7216,57.8584,120.3233,12.9938,49.825],[-71.011,92.6884,57.8646,120.3507,12.9976,49.825],[-70.9553,92.6553,57.8708,120.3782,13.0015,49.825],[-70.8996,92.6221,57.877,120.4056,13.0054,49.825],[-70.8441,92.5892,57.8832,120.4349,13.0114,49.825],[-70.7887,92.5563,57.8895,120.4642,13.0173,49.825],[-70.7333,92.5234,57.8957,120.4936,13.0233,49.825],[-70.6782,92.4908,57.9019,120.5246,13.0311,49.825],[-70.6232,92.4583,57.9082,120.5557,13.039,49.825],[-70.5681,92.4257,57.9144,120.5867,13.0468,49.825],[-70.5136,92.3934,57.9207,120.6192,13.0562,49.825],[-70.459,92.3611,57.9269,120.6517,13.0656,49.825],[-70.4044,92.3289,57.9332,120.6842,13.075,49.825],[-70.3504,92.297,57.9394,120.7179,13.0858,49.825],[-70.2964,92.2651,57.9456,120.7517,13.0965,49.825],[-70.2424,92.2332,57.9518,120.7854,13.1073,49.825],[-70.189,92.2018,57.958,120.8202,13.119,49.825],[-70.1356,92.1703,57.9641,120.8549,13.1308,49.825],[-70.0823,92.1388,57.9703,120.8896,13.1426,49.825],[-70.0296,92.1078,57.9764,120.9251,13.1552,49.825],[-69.9769,92.0768,57.9825,120.9607,13.1678,49.825],[-69.9242,92.0458,57.9886,120.9962,13.1804,49.825],[-69.8724,92.0152,57.9947,121.0322,13.1935,49.825],[-69.8205,91.9847,58.0007,121.0682,13.2067,49.825],[-69.7686,91.9542,58.0067,121.1043,13.2198,49.825],[-69.7176,91.9242,58.0127,121.1406,13.2332,49.825],[-69.6666,91.8941,58.0186,121.1769,13.2466,49.825],[-69.6156,91.8641,58.0245,121.2133,13.2601,49.825],[-69.5655,91.8347,58.0304,121.2497,13.2735,49.825],[-69.5155,91.8052,58.0362,121.2861,13.287,49.825],[-69.4654,91.7758,58.042,121.3225,13.3004,49.825],[-69.4164,91.7469,58.0477,121.3587,13.3137,49.825],[-69.3673,91.718,58.0535,121.395,13.327,49.825],[-69.3183,91.6892,58.0592,121.4312,13.3403,49.825],[-69.2703,91.6609,58.0647,121.4671,13.3532,49.825],[-69.2224,91.6327,58.0703,121.503,13.3661,49.825],[-69.1745,91.6045,58.0759,121.5389,13.379,49.825],[-69.1277,91.5769,58.0813,121.5742,13.3913,49.825],[-69.0809,91.5494,58.0867,121.6095,13.4037,49.825],[-69.0341,91.5218,58.0921,121.6448,13.416,49.825],[-68.9886,91.495,58.0974,121.6793,13.4276,49.825],[-68.9431,91.4681,58.1027,121.7139,13.4392,49.825],[-68.8975,91.4413,58.1079,121.7485,13.4508,49.825],[-68.8533,91.4152,58.113,121.7821,13.4615,49.825],[-68.8091,91.3891,58.1181,121.8157,13.4722,49.825],[-68.7649,91.363,58.1232,121.8493,13.4829,49.825],[-68.722,91.3377,58.1281,121.8818,13.4925,49.825],[-68.6792,91.3124,58.133,121.9144,13.5022,49.825],[-68.6364,91.2871,58.1379,121.9469,13.5119,49.825],[-68.595,91.2626,58.1426,121.9782,13.5205,49.825],[-68.5536,91.2381,58.1474,122.0095,13.5291,49.825],[-68.5122,91.2136,58.1521,122.0408,13.5377,49.825],[-68.4723,91.19,58.1566,122.0707,13.5451,49.825],[-68.4324,91.1664,58.1611,122.1006,13.5525,49.825],[-68.3925,91.1427,58.1656,122.1305,13.5599,49.825],[-68.3542,91.12,58.1699,122.159,13.5661,49.825]]]});var X5=ku(()=>{Bn();gu();vu();_u();var oe=i=>document.getElementById(i),U5={music:'<path d="M9 18V5l12-3v13M9 9l12-3"/><ellipse cx="5.5" cy="18.5" rx="3.5" ry="2.5"/><ellipse cx="17.5" cy="15.5" rx="3.5" ry="2.5"/>',eye:'<path d="M1.5 12Q12 -4 22.5 12Q12 28 1.5 12Z"/><circle cx="12" cy="12" r="3.7"/>',full:'<path d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6"/>',help:'<circle cx="12" cy="12" r="9.7"/><path d="M9 9a3.1 3.1 0 1 1 5 2.4c-1.3 1-2 1.3-2 2.9m0 3v.1"/>',mouse:'<rect x="5" y="1.5" width="14" height="21" rx="7"/><path d="M12 6v4"/>',book:'<path d="M12 6C9 3 5 3 1.5 4v15q6-2 10.5 1.5Q17 17 22.5 19V4Q16 2 12 6v14.5M4.6 8l4.1.6M4.6 11l4.1.6m6.6-3 4.1-.6m-4.1 3.6 4.1-.6"/>',play:'<path d="M6 3v18l14-9Z"/>',pause:'<path d="M8 3v18M16 3v18" stroke-width="3"/>',close:'<path d="M4 4l16 16M4 20 20 4"/>'};function Vl(i){return'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round">'+U5[i]+"</svg>"}document.querySelectorAll("[data-icon]").forEach(i=>{i.innerHTML=Vl(i.dataset.icon),i.title&&i.setAttribute("aria-label",i.title)});var ri=oe("audio"),fs=oe("music"),Ol;function Hl(){oe("player").replaceChildren(),ri.pause(),ri.hidden=!0,fs.classList.remove("active")}oe("spotify").onclick=()=>{Hl();let i=document.createElement("iframe");i.title="Hedwig\u2019s Theme \xB7 Spotify",i.height=85,i.allow="autoplay; encrypted-media; fullscreen; picture-in-picture",i.src="https://open.spotify.com/embed/track/1n8NKQRg8LVHy7oUhUgbFF?theme=0",oe("player").append(i),fs.classList.add("active")};function wu(i){Hl(),ri.hidden=!1,ri.src=i,ri.volume=.5,ri.play().catch(()=>{oe("file").textContent="\u65E0\u6CD5\u64AD\u653E\uFF0C\u8BF7\u9009\u62E9\u5176\u4ED6\u97F3\u4E50"})}ri.onplay=()=>fs.classList.add("active");ri.onpause=()=>{oe("player").children.length||fs.classList.remove("active")};oe("score").onclick=()=>wu(window.MUSIC||"assets/night.mp3");oe("quiet").onclick=Hl;oe("file").onclick=()=>oe("upload").click();oe("upload").onchange=i=>{let e=i.target.files[0];e&&(Ol&&URL.revokeObjectURL(Ol),wu(Ol=URL.createObjectURL(e)),i.target.value="")};var yu;function fa(i){oe("toast").textContent=i,oe("toast").style.opacity=1,clearTimeout(yu),yu=setTimeout(()=>oe("toast").style.opacity=0,2200)}var oi=oe("world"),un=Math.PI/180,da=Mn.clamp,xr=O,vr=new Set,Di=new Oe,ha=new xr,Bl=new xr,Mu=new xr,zl=new xr,si=new Set;try{JSON.parse(localStorage.getItem("night.visit")||"[]").forEach(i=>si.add(i))}catch{}var ai=!0,Hn=0,kt,Zt,bn,dn,At,kn=-1,pa=!1,kl=!0,mt=!0,Pi=null,Lt=null,mr=!1,Tu=matchMedia("(pointer: coarse)").matches&&innerWidth<1150;document.body.classList.toggle("tactile",Tu);function yr(){vr.clear(),Di.set(0,0),ha.setScalar(0),Pi=null,oe("pad").firstChild.style.transform=""}function us(i,e=!0){if(!(i===kn&&(!e||si.has(i)))&&(kn=i,oe("current").textContent=tn[i][0],oe("english").textContent=tn[i][1],e&&!si.has(i))){si.add(i);try{localStorage.setItem("night.visit",JSON.stringify([...si]))}catch{}}}function N5(i){if(i.x>73&&i.x<108&&i.y<-52&&i.y>-150&&i.z>53&&i.z<90)return 1;if(Math.hypot(i.x-34,i.y+68)<17&&i.z>50&&i.z<110)return Math.hypot(i.x-34,i.y+68)>11.28?18:3;let e=0,t=1/0;return tn.forEach(([,n,r,s,o],a)=>{let c=Math.hypot(i.x-r,i.y-s,(i.z-o)*1.35);c<t&&(t=c,e=a)}),i.x>274&&i.z<130&&t>80||i.z<1.2?0:e}function ds(){document.querySelectorAll("dialog[open]").forEach(i=>i.close())}function ps(i){if(yr(),oe(i).open){oe(i).close();return}ds(),i==="gallery"&&(oe("visited").textContent="\u5DF2\u5230\u8BBF "+si.size+" / "+tn.length,Array.from(oe("tiles").children).forEach((e,t)=>{e.classList.toggle("here",kn===t),e.querySelector("b").hidden=!si.has(t)})),oe(i).showModal()}document.querySelectorAll(".close").forEach(i=>i.onclick=ds);document.querySelectorAll("dialog").forEach(i=>i.onclick=e=>{if(e.target!==i)return;let t=i.getBoundingClientRect();(e.clientX<t.left||e.clientX>t.right||e.clientY<t.top||e.clientY>t.bottom)&&i.close()});oe("guide").onclick=()=>ps("gallery");oe("help").onclick=()=>ps("settings");fs.onclick=()=>ps("sound");oe("hide").onclick=oe("restore").onclick=()=>{document.body.classList.toggle("hidden"),document.body.classList.contains("hidden")&&fa(Tu?"\u8F7B\u89E6\u53F3\u4E0A\u65B9\u773C\u775B\u56FE\u6807\u6062\u590D\u754C\u9762":"\u6309 H \u6062\u590D\u754C\u9762")};oe("full").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{fa("\u5F53\u524D\u6D4F\u89C8\u5668\u672A\u5141\u8BB8\u5168\u5C4F")}};oe("ghost").onclick=()=>{oe("ghost").textContent=(pa=!pa)?"\u5F00\u542F":"\u5173\u95ED"};oe("pins").onclick=()=>{oe("pins").textContent=(kl=!kl)?"\u5F00\u542F":"\u5173\u95ED",mt=!0};oe("quality").onchange=()=>{dn.resize(+oe("quality").value),mt=!0};oe("brightness").oninput=()=>mt=!0;oe("snow").onchange=()=>mt=!0;function fn(){Lt&&(Lt=null,oe("tour").hidden=!0,mt=!0)}function ma(i){Hn=0,fn(),yr(),ds();let[,,e,t,n,r,s,o]=tn[i];At.position.set(e,t,n),kt=r,Zt=s,bn=o,us(i),mt=!0,oi.animate([{opacity:.23},{opacity:1}],{duration:490,easing:"ease-out"})}function F5(i){Hn=0,yr(),ds(),Lt={k:i,t:0,points:xu[i]},mr=!1,oe("route").textContent=i?"\u897F\u7FFC\u81F3\u56FE\u4E66\u9986":"\u5EAD\u9662\u81F3\u793C\u5802",oe("tour").hidden=!1,oe("pause").innerHTML=Vl("pause"),oe("pause").title="\u6682\u505C",mt=!0}oe("stop").onclick=fn;oe("pause").onclick=()=>{mr=!mr,oe("pause").innerHTML=Vl(mr?"play":"pause"),oe("pause").title=mr?"\u7EE7\u7EED":"\u6682\u505C"};document.querySelectorAll("[data-tour]").forEach(i=>i.onclick=()=>F5(+i.dataset.tour));var Eu=i=>Mn.euclideanModulo(i+180,360)-180;function O5(i){mr||(Lt.t=Math.min(Lt.points.length-1,Lt.t+i*24));let e=Math.floor(Lt.t),t=Lt.points[e],n=Lt.points[e+1]||t,r=Lt.t-e,[s,o,a,c,l,u]=t.map((h,d)=>h+(d===3?Eu(n[d]-h):n[d]-h)*r);At.position.set(s,o,a),kt=c,Zt=l,bn=u+5,oe("progress").style.width=100*Lt.t/(Lt.points.length-1)+"%",Lt.k?us(e<104?7:e<315?9:e<552?8:2):us(o<-75?1:6),Lt.points[e+1]||fn()}oe("tiles").style.setProperty("--views",'url("'+(window.PICS?.views||"assets/views.jpg")+'")');tn.forEach(([i],e)=>{let t=document.createElement("button");t.innerHTML="<span>"+i+"</span><b>\u2726</b>",t.style.setProperty("--x",e%4*100/3+"%"),t.style.setProperty("--y",Math.floor(e/4)*25+"%"),t.onclick=()=>ma(e),oe("tiles").append(t)});var B5=[[1,90,-106,96],[4,-102,-10,175],[10,19,109,81],[3,34,-68,154],[2,-62,88,114],[5,-266,268,99],[6,90,-10,59],[14,-181,-266,64],[16,222,101,22],[13,-77,-148,117],[15,-242,-146,115]].map(([i,...e])=>{let t=document.createElement("button");return t.title="\u524D\u5F80"+tn[i][0],t.innerHTML="<b>"+tn[i][0]+'</b><svg viewBox="0 0 32 36" fill="none"><path d="M16 1 30 18 16 35 2 18Z" fill="#101b2bd9" stroke="#edcb80"/><path d="M16 6 26 18 16 30 6 18Z" stroke="#ffe2a2" stroke-width=".8"/><path d="M16 8 18 16 24 18 18 20 16 28 14 20 8 18 14 16Z" fill="#ffda7f"/></svg>',t.onclick=()=>ma(i),oe("points").append(t),{button:t,id:i,p:new xr(...e)}}),z5=Array.from({length:72},(i,e)=>{let t=document.createElement("span");return e%9===0&&(t.className="major",t.textContent=["N","NE","E","SE","S","SW","W","NW"][e/9]),oe("scale").append(t),t});function k5(){oe("needle").style.transform="rotate("+-kt+"deg)",z5.forEach((e,t)=>{e.style.transform="translateX("+Eu(t*5-kt)*3.2+"px)"});let i=[];for(let{button:e,id:t,p:n}of B5){let r=At.position.distanceTo(n),s=n.clone().project(At),o=(s.x+1)*innerWidth/2,a=(1-s.y)*innerHeight/2;e.hidden=!0,!(!kl||Lt||kn===t||r<70||r>640||i.length===3||s.z>=1||s.z<=0||o<60||a<132||o>innerWidth-60||a>innerHeight*.78)&&(At.position.z<100&&Math.abs(At.position.x)<163&&Math.abs(At.position.y)<162||i.some(([c,l])=>Math.abs(o-c)<134&&Math.abs(a-l)<135)||a<166&&(o<235||o>innerWidth-235||Math.abs(o-innerWidth*.5)<170)||(e.hidden=!1,i.push([o,a]),e.style.left=o+"px",e.style.top=a+"px"))}}function Au(i,e){Hn=0,fn(),kt+=i,Zt=da(Zt+e,-89,89),mt=!0}oi.onpointerdown=i=>{oi.setPointerCapture(i.pointerId),Pi=[i.pointerId,i.clientX,i.clientY]};oi.onpointermove=i=>{if(Pi?.[0]!==i.pointerId)return;let e=bn/innerHeight*1.5;Au((Pi[1]-i.clientX)*e,(i.clientY-Pi[2])*e),Pi=[i.pointerId,i.clientX,i.clientY]};oi.onlostpointercapture=()=>Pi=null;oi.onwheel=i=>{dn&&(Hn=0,fn(),bn=da(bn+Math.sign(i.deltaY)*3,21,88),mt=!0)};var Vn=oe("pad");Vn.onpointerdown=i=>{fn(),Vn.setPointerCapture(i.pointerId),Vn.onpointermove(i)};Vn.onpointermove=i=>{if(!Vn.hasPointerCapture(i.pointerId))return;let e=Vn.getBoundingClientRect();Di.set((i.clientX-e.left-52)/34,(i.clientY-e.top-52)/34).clampLength(0,1),Vn.firstChild.style.transform="translate("+Di.x*34+"px,"+Di.y*34+"px)"};Vn.onlostpointercapture=()=>{Di.set(0,0),Vn.firstChild.style.transform=""};for(let[i,e]of[["up","KeyE"],["down","KeyQ"]])oe(i).onpointerdown=t=>{fn(),oe(i).setPointerCapture(t.pointerId),vr.add(e)},oe(i).onlostpointercapture=()=>vr.delete(e);var V5=["KeyW","KeyA","KeyS","KeyD","KeyE","KeyQ","Space","KeyC","ShiftLeft","ShiftRight","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"];onkeydown=i=>{if(ai){i.code==="Enter"&&!document.querySelector("dialog[open]")&&document.activeElement!==oe("openingMusic")&&(i.preventDefault(),oe("enter").click());return}if(!dn||i.altKey||i.metaKey||i.ctrlKey)return;let e=i.code;if(e==="KeyM"&&!i.repeat){ps("gallery");return}if(!document.querySelector("dialog[open]")){if(V5.includes(e)){i.preventDefault(),Hn=0,fn(),vr.add(e);return}if(!i.repeat){if(e==="KeyG"&&(oe("ghost").click(),fa(pa?"\u5DF2\u5F00\u542F\u7A7F\u5899\u6F2B\u6E38":"\u5DF2\u6062\u590D\u78B0\u649E\u68C0\u6D4B")),e==="KeyX"&&(fn(),Zt=0,mt=!0),e==="KeyH"&&oe("hide").click(),e==="KeyN"){let t=oe("snow");t.selectedIndex=(t.selectedIndex+1)%t.options.length,mt=!0,fa(t.selectedOptions[0].textContent)}e==="KeyF"&&oe("full").click(),e==="KeyR"&&ma(0),e==="Escape"&&(fn(),document.body.classList.remove("hidden")),e==="Slash"&&oe("help").click(),e.startsWith("Digit")&&+e[5]&&ma(+e[5]-1)}}};onkeyup=i=>vr.delete(i.code);onblur=yr;onresize=()=>{dn&&(ai&&Ru(),dn.resize(+oe("quality").value),mt=!0)};var zt=i=>+vr.has(i);function H5(i){let e=zt("ArrowRight")-zt("ArrowLeft"),t=zt("ArrowUp")-zt("ArrowDown");(e||t)&&Au(e*i*92,t*i*79);let n=zt("KeyW")-zt("KeyS")-Di.y,r=zt("KeyD")-zt("KeyA")+Di.x,s=Math.max(zt("KeyE"),zt("Space"))-zt("KeyQ"),o=At.position,a=o.z<120&&o.z>42&&o.x>-162&&o.x<156&&o.y>-184&&o.y<165||Math.hypot(o.x+184,o.y+272,o.z-55)<18||o.x>114&&o.x<165&&Math.abs(o.y+17)<14&&o.z<18||(kn===4||kn===15||kn===17)&&o.distanceTo(new xr(...tn[kn].slice(2,5)))<16,c=(a?3.9:23)*(zt("KeyC")?.18:zt("ShiftLeft")||zt("ShiftRight")?3.1:1);Mu.set(Math.cos(kt*un),-Math.sin(kt*un),0);let l=n*Math.cos(Zt*un);if(zl.set(Math.sin(kt*un)*l,Math.cos(kt*un)*l,s+n*Math.sin(Zt*un)).addScaledVector(Mu,r).clampLength(0,1).multiplyScalar(c),ha.lerp(zl,1-Math.exp(-i*(a?16:10))),ha.lengthSq()>1e-4){dn.move(o,zl.copy(ha).multiplyScalar(i),pa),mt=!0;let u=N5(o),[,,h,d,p]=tn[u],g=u===0||Math.hypot(h-o.x,d-o.y,p-o.z)<([1,2,3,4,7,8,9,10,11,15].includes(u)?13:45);(u!==kn||g&&!si.has(u))&&us(u,g)}}var Su=0,bu=0;function Cu(i){if(!dn)return;let e=da((i-Su)/1e3,0,.07);if(Su=i,!document.querySelector("dialog[open]")&&!ai)if(Hn){let t=da((i-Hn)/1240,0,1),n=t*t*(3-2*t);kt=Mn.lerp(ua[0],240,n),Zt=Mn.lerp(ua[1],-1,n),bn=Mn.lerp(ua[2],46,n),mt=!0,t===1&&(Hn=0)}else Lt?(O5(e),mt=!0):H5(e);(mt||i-bu>(+oe("snow").value?31:48))&&(Bl.set(Math.sin(kt*un)*Math.cos(Zt*un),Math.cos(kt*un)*Math.cos(Zt*un),Math.sin(Zt*un)),At.fov=Math.max(bn,Math.min(95,bn/Math.sqrt(At.aspect))),At.updateProjectionMatrix(),At.lookAt(At.position.clone().add(Bl)),At.updateMatrixWorld(),dn.draw(i/1e3,Bl,mt,oe("brightness").value/100,+oe("snow").value),mt&&!ai&&k5(),mt=!1,bu=i),requestAnimationFrame(Cu)}var ua=[];function Ru(){let i=innerWidth/innerHeight,e=i<.94;kt=e?240:240-Math.min(23,9.3*i),Zt=e?7.3:.7,bn=e?58:Math.max(41,Math.min(56,62/i+10)),ua.splice(0,3,kt,Zt,bn),mt=!0}for(let i=0;i<54;i++){let e=document.createElement("i");e.style.cssText="left:"+Math.random()*100+"%;bottom:"+Math.random()*52+"%;animation-delay:-"+Math.random()*15+"s;animation-duration:"+(7+Math.random()*9)+"s",oe("welcome").firstElementChild.append(e)}oe("openingMusic").onclick=()=>ps("sound");var hs=oe("welcome"),_r=oe("enter"),Iu=_r.querySelector("span"),ga=oe("status"),Pu=!1,gr=!1;function Du(){yr(),ai=!1,Hn=performance.now(),us(0),hs.setAttribute("inert",""),oe("hud").removeAttribute("inert"),document.body.classList.remove("arrival"),mt=!0,setTimeout(()=>{ai||hs.remove()},1100)}_r.disabled=!1;_r.onclick=()=>{if(gr){location.reload();return}if(ai){if(dn){Du();return}Pu=!0,Iu.textContent="\u52A0\u8F7D\u5B8C\u6210\u540E\u8FDB\u5165",_r.disabled=!0}};function Lu(i){gr=!0,ai=!0,dn=null,At=null,yr(),fn(),ds(),hs.isConnected||document.body.append(hs),hs.removeAttribute("inert"),oe("hud").setAttribute("inert",""),document.body.classList.remove("ready","hidden"),document.body.classList.add("arrival"),ga.textContent=i,Iu.textContent="\u91CD\u65B0\u52A0\u8F7D",_r.disabled=!1}var G5=/iPad|iPhone|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1;oi.addEventListener("webglcontextlost",()=>Lu("\u4E09\u7EF4\u753B\u9762\u5DF2\u4E2D\u65AD\uFF0C\u8BF7\u91CD\u65B0\u52A0\u8F7D\u6E38\u620F\u3002"));var W5=(i,e)=>{if(gr)return;let t=(i/1048576).toFixed(0);ga.textContent=e>0?"\u6B63\u5728\u4E0B\u8F7D\u57CE\u5821\u6A21\u578B "+t+" / "+(e/1048576).toFixed(0)+" MB":"\u6B63\u5728\u4E0B\u8F7D\u57CE\u5821\u6A21\u578B "+t+" MB"};mu(oi,{appleMobile:G5,onProgress:W5,onRender:()=>{gr||(ga.textContent="\u6B63\u5728\u7ED8\u5236\u57CE\u5821\u591C\u666F\u2026")}}).then(i=>{gr||(dn=i,At=i.camera,At.position.set(...tn[0].slice(2,5)),Ru(),Cu(performance.now()),!gr&&(_r.disabled=!1,ga.textContent="",document.body.classList.add("ready"),Pu&&Du()))}).catch(i=>{console.error(i),Lu(/WebGL/i.test(i.message)?"\u65E0\u6CD5\u542F\u52A8 WebGL 2\uFF0C\u8BF7\u66F4\u65B0\u7CFB\u7EDF\u6216\u91CD\u65B0\u52A0\u8F7D\u3002":"\u573A\u666F\u52A0\u8F7D\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u7F51\u7EDC\u540E\u91CD\u8BD5\u3002")})});X5();})();
}