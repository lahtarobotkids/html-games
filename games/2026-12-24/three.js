/* Three.js r180
The MIT License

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
const THREE=(()=>{
const core={exports:{}};
(function(module){var Tr=Object.defineProperty;var ip=Object.getOwnPropertyDescriptor;var sp=Object.getOwnPropertyNames;var np=Object.prototype.hasOwnProperty;var rp=(l,t)=>{for(var e in t)Tr(l,e,{get:t[e],enumerable:!0})},op=(l,t,e,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of sp(t))!np.call(l,s)&&s!==e&&Tr(l,s,{get:()=>t[s],enumerable:!(i=ip(t,s))||i.enumerable});return l};var ap=l=>op(Tr({},"__esModule",{value:!0}),l);var hm={};rp(hm,{ACESFilmicToneMapping:()=>Wc,AddEquation:()=>Jn,AddOperation:()=>Nc,AdditiveAnimationBlendMode:()=>tr,AdditiveBlending:()=>hc,AgXToneMapping:()=>Gc,AlphaFormat:()=>Uo,AlwaysCompare:()=>Tu,AlwaysDepth:()=>Bc,AlwaysStencilFunc:()=>nr,AmbientLight:()=>gh,AnimationAction:()=>Th,AnimationClip:()=>Li,AnimationLoader:()=>cd,AnimationMixer:()=>Sd,AnimationObjectGroup:()=>vd,AnimationUtils:()=>ld,ArcCurve:()=>Ja,ArrayCamera:()=>bd,ArrowHelper:()=>Jd,AttachedBindMode:()=>$n,Audio:()=>Sh,AudioAnalyser:()=>_d,AudioContext:()=>vr,AudioListener:()=>wd,AudioLoader:()=>gd,AxesHelper:()=>Xd,BackSide:()=>Gn,BasicDepthPacking:()=>Ia,BasicShadowMap:()=>sc,BatchedMesh:()=>Ua,Bone:()=>cr,BooleanKeyframeTrack:()=>Ee,Box2:()=>Ed,Box3:()=>dt,Box3Helper:()=>Gd,BoxGeometry:()=>Di,BoxHelper:()=>Hd,BufferAttribute:()=>Y,BufferGeometry:()=>U,BufferGeometryLoader:()=>_h,ByteType:()=>Ro,Cache:()=>jt,Camera:()=>Ts,CameraHelper:()=>Wd,CanvasTexture:()=>od,CapsuleGeometry:()=>Ns,CatmullRomCurve3:()=>Xa,CineonToneMapping:()=>Uc,CircleGeometry:()=>Ls,ClampToEdgeWrapping:()=>Vt,Clock:()=>vh,Color:()=>N,ColorKeyframeTrack:()=>br,ColorManagement:()=>Mt,CompressedArrayTexture:()=>nd,CompressedCubeTexture:()=>rd,CompressedTexture:()=>Bs,CompressedTextureLoader:()=>ud,ConeGeometry:()=>Wi,ConstantAlphaFactor:()=>Cc,ConstantColorFactor:()=>Ac,Controls:()=>Yd,CubeCamera:()=>Pa,CubeReflectionMapping:()=>ms,CubeRefractionMapping:()=>Ao,CubeTexture:()=>Cs,CubeTextureLoader:()=>dd,CubeUVReflectionMapping:()=>Io,CubicBezierCurve:()=>dr,CubicBezierCurve3:()=>Za,CubicInterpolant:()=>lh,CullFaceBack:()=>tc,CullFaceFront:()=>ec,CullFaceFrontBack:()=>ic,CullFaceNone:()=>Kl,Curve:()=>Ut,CurvePath:()=>$a,CustomBlending:()=>uc,CustomToneMapping:()=>Hc,CylinderGeometry:()=>Ui,Cylindrical:()=>Rd,Data3DTexture:()=>ar,DataArrayTexture:()=>Fa,DataTexture:()=>$t,DataTextureLoader:()=>pd,DataUtils:()=>qu,DecrementStencilOp:()=>hu,DecrementWrapStencilOp:()=>cu,DefaultLoadingManager:()=>dh,DepthFormat:()=>Qn,DepthStencilFormat:()=>Ho,DepthTexture:()=>ad,DetachedBindMode:()=>So,DirectionalLight:()=>yh,DirectionalLightHelper:()=>Ud,DiscreteInterpolant:()=>ch,DodecahedronGeometry:()=>Vs,DoubleSide:()=>ac,DstAlphaFactor:()=>wc,DstColorFactor:()=>_c,DynamicCopyUsage:()=>Eu,DynamicDrawUsage:()=>Cu,DynamicReadUsage:()=>Bu,EdgesGeometry:()=>qa,EllipseCurve:()=>Fs,EqualCompare:()=>Mu,EqualDepth:()=>Rc,EqualStencilFunc:()=>fu,EquirectangularReflectionMapping:()=>To,EquirectangularRefractionMapping:()=>Co,Euler:()=>Ht,EventDispatcher:()=>ee,ExternalTexture:()=>hd,ExtrudeGeometry:()=>Ds,FileLoader:()=>ie,Float16BufferAttribute:()=>Qu,Float32BufferAttribute:()=>F,FloatType:()=>Ae,Fog:()=>ks,FogExp2:()=>Es,FramebufferTexture:()=>sd,FrontSide:()=>ds,Frustum:()=>zs,FrustumArray:()=>Os,GLBufferAttribute:()=>Id,GLSL1:()=>Pu,GLSL3:()=>Ou,GreaterCompare:()=>vu,GreaterDepth:()=>kc,GreaterEqualCompare:()=>Au,GreaterEqualDepth:()=>Ec,GreaterEqualStencilFunc:()=>xu,GreaterStencilFunc:()=>yu,GridHelper:()=>Vd,Group:()=>ii,HalfFloatType:()=>Oo,HemisphereLight:()=>ph,HemisphereLightHelper:()=>Ld,IcosahedronGeometry:()=>Us,ImageBitmapLoader:()=>yd,ImageLoader:()=>Vi,ImageUtils:()=>Ba,IncrementStencilOp:()=>au,IncrementWrapStencilOp:()=>lu,InstancedBufferAttribute:()=>si,InstancedBufferGeometry:()=>Mh,InstancedInterleavedBuffer:()=>Cd,InstancedMesh:()=>Da,Int16BufferAttribute:()=>Yu,Int32BufferAttribute:()=>$u,Int8BufferAttribute:()=>Ju,IntType:()=>Po,InterleavedBuffer:()=>Is,InterleavedBufferAttribute:()=>Pe,Interpolant:()=>ki,InterpolateDiscrete:()=>zi,InterpolateLinear:()=>ws,InterpolateSmooth:()=>Ms,InterpolationSamplingMode:()=>Vu,InterpolationSamplingType:()=>Lu,InvertStencilOp:()=>uu,KeepStencilOp:()=>ze,KeyframeTrack:()=>Ot,LOD:()=>La,LatheGeometry:()=>Ws,Layers:()=>hr,LessCompare:()=>wu,LessDepth:()=>Fc,LessEqualCompare:()=>_u,LessEqualDepth:()=>Yn,LessEqualStencilFunc:()=>mu,LessStencilFunc:()=>pu,Light:()=>ye,LightProbe:()=>wh,Line:()=>me,Line3:()=>kd,LineBasicMaterial:()=>gt,LineCurve:()=>pr,LineCurve3:()=>Ya,LineDashedMaterial:()=>hh,LineLoop:()=>Wa,LineSegments:()=>Qt,LinearFilter:()=>Tt,LinearInterpolant:()=>xr,LinearMipMapLinearFilter:()=>Yc,LinearMipMapNearestFilter:()=>Zc,LinearMipmapLinearFilter:()=>Ii,LinearMipmapNearestFilter:()=>Fo,LinearSRGBColorSpace:()=>ir,LinearToneMapping:()=>Vc,LinearTransfer:()=>sr,Loader:()=>_t,LoaderUtils:()=>_r,LoadingManager:()=>wr,LoopOnce:()=>Aa,LoopPingPong:()=>Ca,LoopRepeat:()=>Ta,MOUSE:()=>Ql,Material:()=>pt,MaterialLoader:()=>$s,MathUtils:()=>Du,Matrix2:()=>Ar,Matrix3:()=>Wt,Matrix4:()=>L,MaxEquation:()=>mc,Mesh:()=>Pt,MeshBasicMaterial:()=>Be,MeshDepthMaterial:()=>rh,MeshDistanceMaterial:()=>oh,MeshLambertMaterial:()=>nh,MeshMatcapMaterial:()=>ah,MeshNormalMaterial:()=>sh,MeshPhongMaterial:()=>eh,MeshPhysicalMaterial:()=>th,MeshStandardMaterial:()=>gr,MeshToonMaterial:()=>ih,MinEquation:()=>fc,MirroredRepeatWrapping:()=>gs,MixOperation:()=>Oc,MultiplyBlending:()=>cc,MultiplyOperation:()=>ps,NearestFilter:()=>kt,NearestMipMapLinearFilter:()=>Xc,NearestMipMapNearestFilter:()=>Jc,NearestMipmapLinearFilter:()=>Bo,NearestMipmapNearestFilter:()=>zo,NeutralToneMapping:()=>qc,NeverCompare:()=>bu,NeverDepth:()=>zc,NeverStencilFunc:()=>du,NoBlending:()=>vo,NoColorSpace:()=>er,NoToneMapping:()=>Lc,NormalAnimationBlendMode:()=>_s,NormalBlending:()=>qn,NotEqualCompare:()=>Su,NotEqualDepth:()=>Pc,NotEqualStencilFunc:()=>gu,NumberKeyframeTrack:()=>Pi,Object3D:()=>G,ObjectLoader:()=>md,ObjectSpaceNormalMap:()=>nu,OctahedronGeometry:()=>Hi,OneFactor:()=>gc,OneMinusConstantAlphaFactor:()=>Ic,OneMinusConstantColorFactor:()=>Tc,OneMinusDstAlphaFactor:()=>Mc,OneMinusDstColorFactor:()=>vc,OneMinusSrcAlphaFactor:()=>Zn,OneMinusSrcColorFactor:()=>bc,OrthographicCamera:()=>Mr,PCFShadowMap:()=>nc,PCFSoftShadowMap:()=>rc,Path:()=>Rs,PerspectiveCamera:()=>It,Plane:()=>Fe,PlaneGeometry:()=>Hs,PlaneHelper:()=>qd,PointLight:()=>mh,PointLightHelper:()=>Nd,Points:()=>Ha,PointsMaterial:()=>ur,PolarGridHelper:()=>Dd,PolyhedronGeometry:()=>ge,PositionalAudio:()=>Md,PropertyBinding:()=>q,PropertyMixer:()=>Ah,QuadraticBezierCurve:()=>fr,QuadraticBezierCurve3:()=>mr,Quaternion:()=>wt,QuaternionKeyframeTrack:()=>Oi,QuaternionLinearInterpolant:()=>uh,RAD2DEG:()=>ti,RED_GREEN_RGTC2_Format:()=>va,RED_RGTC1_Format:()=>Ma,REVISION:()=>$l,RGBADepthPacking:()=>eu,RGBAFormat:()=>je,RGBAIntegerFormat:()=>Jo,RGBA_ASTC_10x10_Format:()=>ma,RGBA_ASTC_10x5_Format:()=>da,RGBA_ASTC_10x6_Format:()=>pa,RGBA_ASTC_10x8_Format:()=>fa,RGBA_ASTC_12x10_Format:()=>ya,RGBA_ASTC_12x12_Format:()=>ga,RGBA_ASTC_4x4_Format:()=>na,RGBA_ASTC_5x4_Format:()=>ra,RGBA_ASTC_5x5_Format:()=>oa,RGBA_ASTC_6x5_Format:()=>aa,RGBA_ASTC_6x6_Format:()=>ha,RGBA_ASTC_8x5_Format:()=>la,RGBA_ASTC_8x6_Format:()=>ca,RGBA_ASTC_8x8_Format:()=>ua,RGBA_BPTC_Format:()=>xa,RGBA_ETC2_EAC_Format:()=>sa,RGBA_PVRTC_2BPPV1_Format:()=>ta,RGBA_PVRTC_4BPPV1_Format:()=>Ko,RGBA_S3TC_DXT1_Format:()=>Zo,RGBA_S3TC_DXT3_Format:()=>Yo,RGBA_S3TC_DXT5_Format:()=>$o,RGBDepthPacking:()=>iu,RGBFormat:()=>Wo,RGBIntegerFormat:()=>Qc,RGB_BPTC_SIGNED_Format:()=>ba,RGB_BPTC_UNSIGNED_Format:()=>wa,RGB_ETC1_Format:()=>ea,RGB_ETC2_Format:()=>ia,RGB_PVRTC_2BPPV1_Format:()=>jo,RGB_PVRTC_4BPPV1_Format:()=>Qo,RGB_S3TC_DXT1_Format:()=>Xo,RGDepthPacking:()=>su,RGFormat:()=>Go,RGIntegerFormat:()=>qo,RawShaderMaterial:()=>Ka,Ray:()=>ei,Raycaster:()=>zd,RectAreaLight:()=>xh,RedFormat:()=>jn,RedIntegerFormat:()=>Kn,ReinhardToneMapping:()=>Dc,RenderTarget:()=>or,RenderTarget3D:()=>Ad,RepeatWrapping:()=>ys,ReplaceStencilOp:()=>ou,ReverseSubtractEquation:()=>pc,RingGeometry:()=>Gs,SIGNED_RED_GREEN_RGTC2_Format:()=>Sa,SIGNED_RED_RGTC1_Format:()=>_a,SRGBColorSpace:()=>Ct,SRGBTransfer:()=>vs,Scene:()=>Oa,ShaderMaterial:()=>As,ShadowMaterial:()=>ja,Shape:()=>Re,ShapeGeometry:()=>qs,ShapePath:()=>Zd,ShapeUtils:()=>Gt,ShortType:()=>Eo,Skeleton:()=>Ps,SkeletonHelper:()=>Od,SkinnedMesh:()=>Va,Source:()=>fe,Sphere:()=>ct,SphereGeometry:()=>Gi,Spherical:()=>Fd,SphericalHarmonics3:()=>bh,SplineCurve:()=>yr,SpotLight:()=>fh,SpotLightHelper:()=>Pd,Sprite:()=>Na,SpriteMaterial:()=>lr,SrcAlphaFactor:()=>Xn,SrcAlphaSaturateFactor:()=>Sc,SrcColorFactor:()=>xc,StaticCopyUsage:()=>Ru,StaticDrawUsage:()=>Fi,StaticReadUsage:()=>zu,StereoCamera:()=>xd,StreamCopyUsage:()=>ku,StreamDrawUsage:()=>Iu,StreamReadUsage:()=>Fu,StringKeyframeTrack:()=>ke,SubtractEquation:()=>dc,SubtractiveBlending:()=>lc,TOUCH:()=>jl,TangentSpaceNormalMap:()=>Ie,TetrahedronGeometry:()=>Js,Texture:()=>it,TextureLoader:()=>fd,TextureUtils:()=>$d,Timer:()=>Bd,TimestampQuery:()=>Nu,TorusGeometry:()=>Xs,TorusKnotGeometry:()=>Zs,Triangle:()=>vt,TriangleFanDrawMode:()=>tu,TriangleStripDrawMode:()=>Kc,TrianglesDrawMode:()=>jc,TubeGeometry:()=>Ys,UVMapping:()=>fs,Uint16BufferAttribute:()=>Ra,Uint32BufferAttribute:()=>Ea,Uint8BufferAttribute:()=>Xu,Uint8ClampedBufferAttribute:()=>Zu,Uniform:()=>Sr,UniformsGroup:()=>Td,UniformsUtils:()=>Ku,UnsignedByteType:()=>xs,UnsignedInt101111Type:()=>Do,UnsignedInt248Type:()=>$c,UnsignedInt5999Type:()=>Vo,UnsignedIntType:()=>bs,UnsignedShort4444Type:()=>No,UnsignedShort5551Type:()=>Lo,UnsignedShortType:()=>ko,VSMShadowMap:()=>oc,Vector2:()=>C,Vector3:()=>b,Vector4:()=>ot,VectorKeyframeTrack:()=>Ni,VideoFrameTexture:()=>id,VideoTexture:()=>Ga,WebGL3DRenderTarget:()=>Gu,WebGLArrayRenderTarget:()=>Hu,WebGLCoordinateSystem:()=>Dt,WebGLCubeRenderTarget:()=>td,WebGLRenderTarget:()=>Ss,WebGPUCoordinateSystem:()=>Ke,WebXRController:()=>ed,WireframeGeometry:()=>Qa,WrapAroundEnding:()=>Bi,ZeroCurvatureEnding:()=>Te,ZeroFactor:()=>yc,ZeroSlopeEnding:()=>Ce,ZeroStencilOp:()=>ru,arrayNeedsUint32:()=>za,cloneUniforms:()=>Ei,createCanvasElement:()=>Uu,createElementNS:()=>Ri,getByteLength:()=>Ch,getUnlitUniformColorSpace:()=>ju,mergeUniforms:()=>ka,probeAsync:()=>Wu,warnOnce:()=>rr});module.exports=ap(hm);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const $l="180",Ql={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},jl={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Kl=0,tc=1,ec=2,ic=3,sc=0,nc=1,rc=2,oc=3,ds=0,Gn=1,ac=2,vo=0,qn=1,hc=2,lc=3,cc=4,uc=5,Jn=100,dc=101,pc=102,fc=103,mc=104,yc=200,gc=201,xc=202,bc=203,Xn=204,Zn=205,wc=206,Mc=207,_c=208,vc=209,Sc=210,Ac=211,Tc=212,Cc=213,Ic=214,zc=0,Bc=1,Fc=2,Yn=3,Rc=4,Ec=5,kc=6,Pc=7,ps=0,Oc=1,Nc=2,Lc=0,Vc=1,Dc=2,Uc=3,Wc=4,Hc=5,Gc=6,qc=7,$n="attached",So="detached",fs=300,ms=301,Ao=302,To=303,Co=304,Io=306,ys=1e3,Vt=1001,gs=1002,kt=1003,zo=1004,Jc=1004,Bo=1005,Xc=1005,Tt=1006,Fo=1007,Zc=1007,Ii=1008,Yc=1008,xs=1009,Ro=1010,Eo=1011,ko=1012,Po=1013,bs=1014,Ae=1015,Oo=1016,No=1017,Lo=1018,$c=1020,Vo=35902,Do=35899,Uo=1021,Wo=1022,je=1023,Qn=1026,Ho=1027,jn=1028,Kn=1029,Go=1030,qo=1031,Qc=1032,Jo=1033,Xo=33776,Zo=33777,Yo=33778,$o=33779,Qo=35840,jo=35841,Ko=35842,ta=35843,ea=36196,ia=37492,sa=37496,na=37808,ra=37809,oa=37810,aa=37811,ha=37812,la=37813,ca=37814,ua=37815,da=37816,pa=37817,fa=37818,ma=37819,ya=37820,ga=37821,xa=36492,ba=36494,wa=36495,Ma=36283,_a=36284,va=36285,Sa=36286,Aa=2200,Ta=2201,Ca=2202,zi=2300,ws=2301,Ms=2302,Te=2400,Ce=2401,Bi=2402,_s=2500,tr=2501,jc=0,Kc=1,tu=2,Ia=3200,eu=3201,iu=3202,su=3203,Ie=0,nu=1,er="",Ct="srgb",ir="srgb-linear",sr="linear",vs="srgb",ru=0,ze=7680,ou=7681,au=7682,hu=7683,lu=34055,cu=34056,uu=5386,du=512,pu=513,fu=514,mu=515,yu=516,gu=517,xu=518,nr=519,bu=512,wu=513,Mu=514,_u=515,vu=516,Su=517,Au=518,Tu=519,Fi=35044,Cu=35048,Iu=35040,zu=35045,Bu=35049,Fu=35041,Ru=35046,Eu=35050,ku=35042,Pu="100",Ou="300 es",Dt=2e3,Ke=2001,Nu={COMPUTE:"compute",RENDER:"render"},Lu={PERSPECTIVE:"perspective",LINEAR:"linear",FLAT:"flat"},Vu={NORMAL:"normal",CENTROID:"centroid",SAMPLE:"sample",FIRST:"first",EITHER:"either"};class ee{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const s=i[t];if(s!==void 0){const n=s.indexOf(e);n!==-1&&s.splice(n,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let n=0,r=s.length;n<r;n++)s[n].call(this,t);t.target=null}}}const ft=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let kh=1234567;const Ne=Math.PI/180,ti=180/Math.PI;function Ft(){const l=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ft[l&255]+ft[l>>8&255]+ft[l>>16&255]+ft[l>>24&255]+"-"+ft[t&255]+ft[t>>8&255]+"-"+ft[t>>16&15|64]+ft[t>>24&255]+"-"+ft[e&63|128]+ft[e>>8&255]+"-"+ft[e>>16&255]+ft[e>>24&255]+ft[i&255]+ft[i>>8&255]+ft[i>>16&255]+ft[i>>24&255]).toLowerCase()}function O(l,t,e){return Math.max(t,Math.min(e,l))}function Cr(l,t){return(l%t+t)%t}function hp(l,t,e,i,s){return i+(l-t)*(s-i)/(e-t)}function lp(l,t,e){return l!==t?(e-l)/(t-l):0}function Ji(l,t,e){return(1-e)*l+e*t}function cp(l,t,e,i){return Ji(l,t,1-Math.exp(-e*i))}function up(l,t=1){return t-Math.abs(Cr(l,t*2)-t)}function dp(l,t,e){return l<=t?0:l>=e?1:(l=(l-t)/(e-t),l*l*(3-2*l))}function pp(l,t,e){return l<=t?0:l>=e?1:(l=(l-t)/(e-t),l*l*l*(l*(l*6-15)+10))}function fp(l,t){return l+Math.floor(Math.random()*(t-l+1))}function mp(l,t){return l+Math.random()*(t-l)}function yp(l){return l*(.5-Math.random())}function gp(l){l!==void 0&&(kh=l);let t=kh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function xp(l){return l*Ne}function bp(l){return l*ti}function wp(l){return(l&l-1)===0&&l!==0}function Mp(l){return Math.pow(2,Math.ceil(Math.log(l)/Math.LN2))}function _p(l){return Math.pow(2,Math.floor(Math.log(l)/Math.LN2))}function vp(l,t,e,i,s){const n=Math.cos,r=Math.sin,o=n(e/2),a=r(e/2),h=n((t+i)/2),c=r((t+i)/2),u=n((t-i)/2),d=r((t-i)/2),p=n((i-t)/2),f=r((i-t)/2);switch(s){case"XYX":l.set(o*c,a*u,a*d,o*h);break;case"YZY":l.set(a*d,o*c,a*u,o*h);break;case"ZXZ":l.set(a*u,a*d,o*c,o*h);break;case"XZX":l.set(o*c,a*f,a*p,o*h);break;case"YXY":l.set(a*p,o*c,a*f,o*h);break;case"ZYZ":l.set(a*f,a*p,o*c,o*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function xt(l,t){switch(t.constructor){case Float32Array:return l;case Uint32Array:return l/4294967295;case Uint16Array:return l/65535;case Uint8Array:return l/255;case Int32Array:return Math.max(l/2147483647,-1);case Int16Array:return Math.max(l/32767,-1);case Int8Array:return Math.max(l/127,-1);default:throw new Error("Invalid component type.")}}function D(l,t){switch(t.constructor){case Float32Array:return l;case Uint32Array:return Math.round(l*4294967295);case Uint16Array:return Math.round(l*65535);case Uint8Array:return Math.round(l*255);case Int32Array:return Math.round(l*2147483647);case Int16Array:return Math.round(l*32767);case Int8Array:return Math.round(l*127);default:throw new Error("Invalid component type.")}}const Du={DEG2RAD:Ne,RAD2DEG:ti,generateUUID:Ft,clamp:O,euclideanModulo:Cr,mapLinear:hp,inverseLerp:lp,lerp:Ji,damp:cp,pingpong:up,smoothstep:dp,smootherstep:pp,randInt:fp,randFloat:mp,randFloatSpread:yp,seededRandom:gp,degToRad:xp,radToDeg:bp,isPowerOfTwo:wp,ceilPowerOfTwo:Mp,floorPowerOfTwo:_p,setQuaternionFromProperEuler:vp,normalize:D,denormalize:xt};class C{constructor(t=0,e=0){C.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=O(this.x,t.x,e.x),this.y=O(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=O(this.x,t,e),this.y=O(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(O(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(O(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),n=this.x-t.x,r=this.y-t.y;return this.x=n*i-r*s+t.x,this.y=n*s+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class wt{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,n,r,o){let a=i[s+0],h=i[s+1],c=i[s+2],u=i[s+3];const d=n[r+0],p=n[r+1],f=n[r+2],m=n[r+3];if(o===0){t[e+0]=a,t[e+1]=h,t[e+2]=c,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=p,t[e+2]=f,t[e+3]=m;return}if(u!==m||a!==d||h!==p||c!==f){let y=1-o;const g=a*d+h*p+c*f+u*m,w=g>=0?1:-1,x=1-g*g;if(x>Number.EPSILON){const _=Math.sqrt(x),v=Math.atan2(_,g*w);y=Math.sin(y*v)/_,o=Math.sin(o*v)/_}const M=o*w;if(a=a*y+d*M,h=h*y+p*M,c=c*y+f*M,u=u*y+m*M,y===1-o){const _=1/Math.sqrt(a*a+h*h+c*c+u*u);a*=_,h*=_,c*=_,u*=_}}t[e]=a,t[e+1]=h,t[e+2]=c,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,n,r){const o=i[s],a=i[s+1],h=i[s+2],c=i[s+3],u=n[r],d=n[r+1],p=n[r+2],f=n[r+3];return t[e]=o*f+c*u+a*p-h*d,t[e+1]=a*f+c*d+h*u-o*p,t[e+2]=h*f+c*p+o*d-a*u,t[e+3]=c*f-o*u-a*d-h*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,n=t._z,r=t._order,o=Math.cos,a=Math.sin,h=o(i/2),c=o(s/2),u=o(n/2),d=a(i/2),p=a(s/2),f=a(n/2);switch(r){case"XYZ":this._x=d*c*u+h*p*f,this._y=h*p*u-d*c*f,this._z=h*c*f+d*p*u,this._w=h*c*u-d*p*f;break;case"YXZ":this._x=d*c*u+h*p*f,this._y=h*p*u-d*c*f,this._z=h*c*f-d*p*u,this._w=h*c*u+d*p*f;break;case"ZXY":this._x=d*c*u-h*p*f,this._y=h*p*u+d*c*f,this._z=h*c*f+d*p*u,this._w=h*c*u-d*p*f;break;case"ZYX":this._x=d*c*u-h*p*f,this._y=h*p*u+d*c*f,this._z=h*c*f-d*p*u,this._w=h*c*u+d*p*f;break;case"YZX":this._x=d*c*u+h*p*f,this._y=h*p*u+d*c*f,this._z=h*c*f-d*p*u,this._w=h*c*u-d*p*f;break;case"XZY":this._x=d*c*u-h*p*f,this._y=h*p*u-d*c*f,this._z=h*c*f+d*p*u,this._w=h*c*u+d*p*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],n=e[8],r=e[1],o=e[5],a=e[9],h=e[2],c=e[6],u=e[10],d=i+o+u;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(c-a)*p,this._y=(n-h)*p,this._z=(r-s)*p}else if(i>o&&i>u){const p=2*Math.sqrt(1+i-o-u);this._w=(c-a)/p,this._x=.25*p,this._y=(s+r)/p,this._z=(n+h)/p}else if(o>u){const p=2*Math.sqrt(1+o-i-u);this._w=(n-h)/p,this._x=(s+r)/p,this._y=.25*p,this._z=(a+c)/p}else{const p=2*Math.sqrt(1+u-i-o);this._w=(r-s)/p,this._x=(n+h)/p,this._y=(a+c)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(O(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,n=t._z,r=t._w,o=e._x,a=e._y,h=e._z,c=e._w;return this._x=i*c+r*o+s*h-n*a,this._y=s*c+r*a+n*o-i*h,this._z=n*c+r*h+i*a-s*o,this._w=r*c-i*o-s*a-n*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,n=this._z,r=this._w;let o=r*t._w+i*t._x+s*t._y+n*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=r,this._x=i,this._y=s,this._z=n,this;const a=1-o*o;if(a<=Number.EPSILON){const p=1-e;return this._w=p*r+e*this._w,this._x=p*i+e*this._x,this._y=p*s+e*this._y,this._z=p*n+e*this._z,this.normalize(),this}const h=Math.sqrt(a),c=Math.atan2(h,o),u=Math.sin((1-e)*c)/h,d=Math.sin(e*c)/h;return this._w=r*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=n*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),n=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),n*Math.sin(e),n*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class b{constructor(t=0,e=0,i=0){b.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ph.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ph.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6]*s,this.y=n[1]*e+n[4]*i+n[7]*s,this.z=n[2]*e+n[5]*i+n[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,n=t.elements,r=1/(n[3]*e+n[7]*i+n[11]*s+n[15]);return this.x=(n[0]*e+n[4]*i+n[8]*s+n[12])*r,this.y=(n[1]*e+n[5]*i+n[9]*s+n[13])*r,this.z=(n[2]*e+n[6]*i+n[10]*s+n[14])*r,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,n=t.x,r=t.y,o=t.z,a=t.w,h=2*(r*s-o*i),c=2*(o*e-n*s),u=2*(n*i-r*e);return this.x=e+a*h+r*u-o*c,this.y=i+a*c+o*h-n*u,this.z=s+a*u+n*c-r*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,n=t.elements;return this.x=n[0]*e+n[4]*i+n[8]*s,this.y=n[1]*e+n[5]*i+n[9]*s,this.z=n[2]*e+n[6]*i+n[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=O(this.x,t.x,e.x),this.y=O(this.y,t.y,e.y),this.z=O(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=O(this.x,t,e),this.y=O(this.y,t,e),this.z=O(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(O(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,n=t.z,r=e.x,o=e.y,a=e.z;return this.x=s*a-n*o,this.y=n*r-i*a,this.z=i*o-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Ir.copy(this).projectOnVector(t),this.sub(Ir)}reflect(t){return this.sub(Ir.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(O(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ir=new b,Ph=new wt;class Wt{constructor(t,e,i,s,n,r,o,a,h){Wt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,n,r,o,a,h)}set(t,e,i,s,n,r,o,a,h){const c=this.elements;return c[0]=t,c[1]=s,c[2]=o,c[3]=e,c[4]=n,c[5]=a,c[6]=i,c[7]=r,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,n=this.elements,r=i[0],o=i[3],a=i[6],h=i[1],c=i[4],u=i[7],d=i[2],p=i[5],f=i[8],m=s[0],y=s[3],g=s[6],w=s[1],x=s[4],M=s[7],_=s[2],v=s[5],A=s[8];return n[0]=r*m+o*w+a*_,n[3]=r*y+o*x+a*v,n[6]=r*g+o*M+a*A,n[1]=h*m+c*w+u*_,n[4]=h*y+c*x+u*v,n[7]=h*g+c*M+u*A,n[2]=d*m+p*w+f*_,n[5]=d*y+p*x+f*v,n[8]=d*g+p*M+f*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],n=t[3],r=t[4],o=t[5],a=t[6],h=t[7],c=t[8];return e*r*c-e*o*h-i*n*c+i*o*a+s*n*h-s*r*a}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],n=t[3],r=t[4],o=t[5],a=t[6],h=t[7],c=t[8],u=c*r-o*h,d=o*a-c*n,p=h*n-r*a,f=e*u+i*d+s*p;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);const m=1/f;return t[0]=u*m,t[1]=(s*h-c*i)*m,t[2]=(o*i-s*r)*m,t[3]=d*m,t[4]=(c*e-s*a)*m,t[5]=(s*n-o*e)*m,t[6]=p*m,t[7]=(i*a-h*e)*m,t[8]=(r*e-i*n)*m,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,n,r,o){const a=Math.cos(n),h=Math.sin(n);return this.set(i*a,i*h,-i*(a*r+h*o)+r+t,-s*h,s*a,-s*(-h*r+a*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(zr.makeScale(t,e)),this}rotate(t){return this.premultiply(zr.makeRotation(-t)),this}translate(t,e){return this.premultiply(zr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const zr=new Wt;function za(l){for(let t=l.length-1;t>=0;--t)if(l[t]>=65535)return!0;return!1}const Sp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};function ri(l,t){return new Sp[l](t)}function Ri(l){return document.createElementNS("http://www.w3.org/1999/xhtml",l)}function Uu(){const l=Ri("canvas");return l.style.display="block",l}const Oh={};function rr(l){l in Oh||(Oh[l]=!0,console.warn(l))}function Wu(l,t,e){return new Promise(function(i,s){function n(){switch(l.clientWaitSync(t,l.SYNC_FLUSH_COMMANDS_BIT,0)){case l.WAIT_FAILED:s();break;case l.TIMEOUT_EXPIRED:setTimeout(n,e);break;default:i()}}setTimeout(n,e)})}const Nh=new Wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Lh=new Wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ap(){const l={enabled:!0,workingColorSpace:ir,spaces:{},convert:function(s,n,r){return this.enabled===!1||n===r||!n||!r||(this.spaces[n].transfer===vs&&(s.r=oe(s.r),s.g=oe(s.g),s.b=oe(s.b)),this.spaces[n].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[n].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===vs&&(s.r=oi(s.r),s.g=oi(s.g),s.b=oi(s.b))),s},workingToColorSpace:function(s,n){return this.convert(s,this.workingColorSpace,n)},colorSpaceToWorking:function(s,n){return this.convert(s,n,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===er?sr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,n=this.workingColorSpace){return s.fromArray(this.spaces[n].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,n,r){return s.copy(this.spaces[n].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,n){return rr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),l.workingToColorSpace(s,n)},toWorkingColorSpace:function(s,n){return rr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),l.colorSpaceToWorking(s,n)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return l.define({[ir]:{primaries:t,whitePoint:i,transfer:sr,toXYZ:Nh,fromXYZ:Lh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ct},outputColorSpaceConfig:{drawingBufferColorSpace:Ct}},[Ct]:{primaries:t,whitePoint:i,transfer:vs,toXYZ:Nh,fromXYZ:Lh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ct}}}),l}const Mt=Ap();function oe(l){return l<.04045?l*.0773993808:Math.pow(l*.9478672986+.0521327014,2.4)}function oi(l){return l<.0031308?l*12.92:1.055*Math.pow(l,.41666)-.055}let ai;class Ba{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{ai===void 0&&(ai=Ri("canvas")),ai.width=t.width,ai.height=t.height;const s=ai.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=ai}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ri("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),n=s.data;for(let r=0;r<n.length;r++)n[r]=oe(n[r]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(oe(e[i]/255)*255):e[i]=oe(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Tp=0;class fe{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Tp++}),this.uuid=Ft(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let n;if(Array.isArray(s)){n=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?n.push(Br(s[r].image)):n.push(Br(s[r]))}else n=Br(s);i.url=n}return e||(t.images[this.uuid]=i),i}}function Br(l){return typeof HTMLImageElement<"u"&&l instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&l instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&l instanceof ImageBitmap?Ba.getDataURL(l):l.data?{data:Array.from(l.data),width:l.width,height:l.height,type:l.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Cp=0;const Fr=new b;class it extends ee{constructor(t=it.DEFAULT_IMAGE,e=it.DEFAULT_MAPPING,i=Vt,s=Vt,n=Tt,r=Ii,o=je,a=xs,h=it.DEFAULT_ANISOTROPY,c=er){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cp++}),this.uuid=Ft(),this.name="",this.source=new fe(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=n,this.minFilter=r,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=a,this.offset=new C(0,0),this.repeat=new C(1,1),this.center=new C(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Wt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Fr).x}get height(){return this.source.getSize(Fr).y}get depth(){return this.source.getSize(Fr).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==fs)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ys:t.x=t.x-Math.floor(t.x);break;case Vt:t.x=t.x<0?0:1;break;case gs:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ys:t.y=t.y-Math.floor(t.y);break;case Vt:t.y=t.y<0?0:1;break;case gs:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}it.DEFAULT_IMAGE=null,it.DEFAULT_MAPPING=fs,it.DEFAULT_ANISOTROPY=1;class ot{constructor(t=0,e=0,i=0,s=1){ot.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,n=this.w,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s+r[12]*n,this.y=r[1]*e+r[5]*i+r[9]*s+r[13]*n,this.z=r[2]*e+r[6]*i+r[10]*s+r[14]*n,this.w=r[3]*e+r[7]*i+r[11]*s+r[15]*n,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,n;const a=t.elements,h=a[0],c=a[4],u=a[8],d=a[1],p=a[5],f=a[9],m=a[2],y=a[6],g=a[10];if(Math.abs(c-d)<.01&&Math.abs(u-m)<.01&&Math.abs(f-y)<.01){if(Math.abs(c+d)<.1&&Math.abs(u+m)<.1&&Math.abs(f+y)<.1&&Math.abs(h+p+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(h+1)/2,M=(p+1)/2,_=(g+1)/2,v=(c+d)/4,A=(u+m)/4,S=(f+y)/4;return x>M&&x>_?x<.01?(i=0,s=.707106781,n=.707106781):(i=Math.sqrt(x),s=v/i,n=A/i):M>_?M<.01?(i=.707106781,s=0,n=.707106781):(s=Math.sqrt(M),i=v/s,n=S/s):_<.01?(i=.707106781,s=.707106781,n=0):(n=Math.sqrt(_),i=A/n,s=S/n),this.set(i,s,n,e),this}let w=Math.sqrt((y-f)*(y-f)+(u-m)*(u-m)+(d-c)*(d-c));return Math.abs(w)<.001&&(w=1),this.x=(y-f)/w,this.y=(u-m)/w,this.z=(d-c)/w,this.w=Math.acos((h+p+g-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=O(this.x,t.x,e.x),this.y=O(this.y,t.y,e.y),this.z=O(this.z,t.z,e.z),this.w=O(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=O(this.x,t,e),this.y=O(this.y,t,e),this.z=O(this.z,t,e),this.w=O(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(O(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class or extends ee{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Tt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ot(0,0,t,e),this.scissorTest=!1,this.viewport=new ot(0,0,t,e);const s={width:t,height:e,depth:i.depth},n=new it(s);this.textures=[];const r=i.count;for(let o=0;o<r;o++)this.textures[o]=n.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){const e={minFilter:Tt,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,n=this.textures.length;s<n;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new fe(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ss extends or{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Fa extends it{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=kt,this.minFilter=kt,this.wrapR=Vt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Hu extends Ss{constructor(t=1,e=1,i=1,s={}){super(t,e,s),this.isWebGLArrayRenderTarget=!0,this.depth=i,this.texture=new Fa(null,t,e,i),this._setTextureOptions(s),this.texture.isRenderTargetTexture=!0}}class ar extends it{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=kt,this.minFilter=kt,this.wrapR=Vt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Gu extends Ss{constructor(t=1,e=1,i=1,s={}){super(t,e,s),this.isWebGL3DRenderTarget=!0,this.depth=i,this.texture=new ar(null,t,e,i),this._setTextureOptions(s),this.texture.isRenderTargetTexture=!0}}class dt{constructor(t=new b(1/0,1/0,1/0),e=new b(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Xt.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Xt.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Xt.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const n=i.getAttribute("position");if(e===!0&&n!==void 0&&t.isInstancedMesh!==!0)for(let r=0,o=n.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,Xt):Xt.fromBufferAttribute(n,r),Xt.applyMatrix4(t.matrixWorld),this.expandByPoint(Xt);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),js.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),js.copy(i.boundingBox)),js.applyMatrix4(t.matrixWorld),this.union(js)}const s=t.children;for(let n=0,r=s.length;n<r;n++)this.expandByObject(s[n],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Xt),Xt.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Xi),Ks.subVectors(this.max,Xi),hi.subVectors(t.a,Xi),li.subVectors(t.b,Xi),ci.subVectors(t.c,Xi),xe.subVectors(li,hi),be.subVectors(ci,li),Le.subVectors(hi,ci);let e=[0,-xe.z,xe.y,0,-be.z,be.y,0,-Le.z,Le.y,xe.z,0,-xe.x,be.z,0,-be.x,Le.z,0,-Le.x,-xe.y,xe.x,0,-be.y,be.x,0,-Le.y,Le.x,0];return!Rr(e,hi,li,ci,Ks)||(e=[1,0,0,0,1,0,0,0,1],!Rr(e,hi,li,ci,Ks))?!1:(tn.crossVectors(xe,be),e=[tn.x,tn.y,tn.z],Rr(e,hi,li,ci,Ks))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Xt).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Xt).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ae[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ae[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ae[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ae[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ae[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ae[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ae[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ae[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ae),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const ae=[new b,new b,new b,new b,new b,new b,new b,new b],Xt=new b,js=new dt,hi=new b,li=new b,ci=new b,xe=new b,be=new b,Le=new b,Xi=new b,Ks=new b,tn=new b,Ve=new b;function Rr(l,t,e,i,s){for(let n=0,r=l.length-3;n<=r;n+=3){Ve.fromArray(l,n);const o=s.x*Math.abs(Ve.x)+s.y*Math.abs(Ve.y)+s.z*Math.abs(Ve.z),a=t.dot(Ve),h=e.dot(Ve),c=i.dot(Ve);if(Math.max(-Math.max(a,h,c),Math.min(a,h,c))>o)return!1}return!0}const Ip=new dt,Zi=new b,Er=new b;class ct{constructor(t=new b,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):Ip.setFromPoints(t).getCenter(i);let s=0;for(let n=0,r=t.length;n<r;n++)s=Math.max(s,i.distanceToSquared(t[n]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Zi.subVectors(t,this.center);const e=Zi.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Zi,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Er.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Zi.copy(t.center).add(Er)),this.expandByPoint(Zi.copy(t.center).sub(Er))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const he=new b,kr=new b,en=new b,we=new b,Pr=new b,sn=new b,Or=new b;class ei{constructor(t=new b,e=new b(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,he)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=he.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(he.copy(this.origin).addScaledVector(this.direction,e),he.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){kr.copy(t).add(e).multiplyScalar(.5),en.copy(e).sub(t).normalize(),we.copy(this.origin).sub(kr);const n=t.distanceTo(e)*.5,r=-this.direction.dot(en),o=we.dot(this.direction),a=-we.dot(en),h=we.lengthSq(),c=Math.abs(1-r*r);let u,d,p,f;if(c>0)if(u=r*a-o,d=r*o-a,f=n*c,u>=0)if(d>=-f)if(d<=f){const m=1/c;u*=m,d*=m,p=u*(u+r*d+2*o)+d*(r*u+d+2*a)+h}else d=n,u=Math.max(0,-(r*d+o)),p=-u*u+d*(d+2*a)+h;else d=-n,u=Math.max(0,-(r*d+o)),p=-u*u+d*(d+2*a)+h;else d<=-f?(u=Math.max(0,-(-r*n+o)),d=u>0?-n:Math.min(Math.max(-n,-a),n),p=-u*u+d*(d+2*a)+h):d<=f?(u=0,d=Math.min(Math.max(-n,-a),n),p=d*(d+2*a)+h):(u=Math.max(0,-(r*n+o)),d=u>0?n:Math.min(Math.max(-n,-a),n),p=-u*u+d*(d+2*a)+h);else d=r>0?-n:n,u=Math.max(0,-(r*d+o)),p=-u*u+d*(d+2*a)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(kr).addScaledVector(en,d),p}intersectSphere(t,e){he.subVectors(t.center,this.origin);const i=he.dot(this.direction),s=he.dot(he)-i*i,n=t.radius*t.radius;if(s>n)return null;const r=Math.sqrt(n-s),o=i-r,a=i+r;return a<0?null:o<0?this.at(a,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,n,r,o,a;const h=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,d=this.origin;return h>=0?(i=(t.min.x-d.x)*h,s=(t.max.x-d.x)*h):(i=(t.max.x-d.x)*h,s=(t.min.x-d.x)*h),c>=0?(n=(t.min.y-d.y)*c,r=(t.max.y-d.y)*c):(n=(t.max.y-d.y)*c,r=(t.min.y-d.y)*c),i>r||n>s||((n>i||isNaN(i))&&(i=n),(r<s||isNaN(s))&&(s=r),u>=0?(o=(t.min.z-d.z)*u,a=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,a=(t.min.z-d.z)*u),i>a||o>s)||((o>i||i!==i)&&(i=o),(a<s||s!==s)&&(s=a),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,he)!==null}intersectTriangle(t,e,i,s,n){Pr.subVectors(e,t),sn.subVectors(i,t),Or.crossVectors(Pr,sn);let r=this.direction.dot(Or),o;if(r>0){if(s)return null;o=1}else if(r<0)o=-1,r=-r;else return null;we.subVectors(this.origin,t);const a=o*this.direction.dot(sn.crossVectors(we,sn));if(a<0)return null;const h=o*this.direction.dot(Pr.cross(we));if(h<0||a+h>r)return null;const c=-o*we.dot(Or);return c<0?null:this.at(c/r,n)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class L{constructor(t,e,i,s,n,r,o,a,h,c,u,d,p,f,m,y){L.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,n,r,o,a,h,c,u,d,p,f,m,y)}set(t,e,i,s,n,r,o,a,h,c,u,d,p,f,m,y){const g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=n,g[5]=r,g[9]=o,g[13]=a,g[2]=h,g[6]=c,g[10]=u,g[14]=d,g[3]=p,g[7]=f,g[11]=m,g[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new L().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/ui.setFromMatrixColumn(t,0).length(),n=1/ui.setFromMatrixColumn(t,1).length(),r=1/ui.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*n,e[5]=i[5]*n,e[6]=i[6]*n,e[7]=0,e[8]=i[8]*r,e[9]=i[9]*r,e[10]=i[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,n=t.z,r=Math.cos(i),o=Math.sin(i),a=Math.cos(s),h=Math.sin(s),c=Math.cos(n),u=Math.sin(n);if(t.order==="XYZ"){const d=r*c,p=r*u,f=o*c,m=o*u;e[0]=a*c,e[4]=-a*u,e[8]=h,e[1]=p+f*h,e[5]=d-m*h,e[9]=-o*a,e[2]=m-d*h,e[6]=f+p*h,e[10]=r*a}else if(t.order==="YXZ"){const d=a*c,p=a*u,f=h*c,m=h*u;e[0]=d+m*o,e[4]=f*o-p,e[8]=r*h,e[1]=r*u,e[5]=r*c,e[9]=-o,e[2]=p*o-f,e[6]=m+d*o,e[10]=r*a}else if(t.order==="ZXY"){const d=a*c,p=a*u,f=h*c,m=h*u;e[0]=d-m*o,e[4]=-r*u,e[8]=f+p*o,e[1]=p+f*o,e[5]=r*c,e[9]=m-d*o,e[2]=-r*h,e[6]=o,e[10]=r*a}else if(t.order==="ZYX"){const d=r*c,p=r*u,f=o*c,m=o*u;e[0]=a*c,e[4]=f*h-p,e[8]=d*h+m,e[1]=a*u,e[5]=m*h+d,e[9]=p*h-f,e[2]=-h,e[6]=o*a,e[10]=r*a}else if(t.order==="YZX"){const d=r*a,p=r*h,f=o*a,m=o*h;e[0]=a*c,e[4]=m-d*u,e[8]=f*u+p,e[1]=u,e[5]=r*c,e[9]=-o*c,e[2]=-h*c,e[6]=p*u+f,e[10]=d-m*u}else if(t.order==="XZY"){const d=r*a,p=r*h,f=o*a,m=o*h;e[0]=a*c,e[4]=-u,e[8]=h*c,e[1]=d*u+m,e[5]=r*c,e[9]=p*u-f,e[2]=f*u-p,e[6]=o*c,e[10]=m*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(zp,t,Bp)}lookAt(t,e,i){const s=this.elements;return Rt.subVectors(t,e),Rt.lengthSq()===0&&(Rt.z=1),Rt.normalize(),Me.crossVectors(i,Rt),Me.lengthSq()===0&&(Math.abs(i.z)===1?Rt.x+=1e-4:Rt.z+=1e-4,Rt.normalize(),Me.crossVectors(i,Rt)),Me.normalize(),nn.crossVectors(Rt,Me),s[0]=Me.x,s[4]=nn.x,s[8]=Rt.x,s[1]=Me.y,s[5]=nn.y,s[9]=Rt.y,s[2]=Me.z,s[6]=nn.z,s[10]=Rt.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,n=this.elements,r=i[0],o=i[4],a=i[8],h=i[12],c=i[1],u=i[5],d=i[9],p=i[13],f=i[2],m=i[6],y=i[10],g=i[14],w=i[3],x=i[7],M=i[11],_=i[15],v=s[0],A=s[4],S=s[8],T=s[12],I=s[1],E=s[5],V=s[9],H=s[13],Z=s[2],X=s[6],at=s[10],ut=s[14],qt=s[3],K=s[7],nt=s[11],tt=s[15];return n[0]=r*v+o*I+a*Z+h*qt,n[4]=r*A+o*E+a*X+h*K,n[8]=r*S+o*V+a*at+h*nt,n[12]=r*T+o*H+a*ut+h*tt,n[1]=c*v+u*I+d*Z+p*qt,n[5]=c*A+u*E+d*X+p*K,n[9]=c*S+u*V+d*at+p*nt,n[13]=c*T+u*H+d*ut+p*tt,n[2]=f*v+m*I+y*Z+g*qt,n[6]=f*A+m*E+y*X+g*K,n[10]=f*S+m*V+y*at+g*nt,n[14]=f*T+m*H+y*ut+g*tt,n[3]=w*v+x*I+M*Z+_*qt,n[7]=w*A+x*E+M*X+_*K,n[11]=w*S+x*V+M*at+_*nt,n[15]=w*T+x*H+M*ut+_*tt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],n=t[12],r=t[1],o=t[5],a=t[9],h=t[13],c=t[2],u=t[6],d=t[10],p=t[14],f=t[3],m=t[7],y=t[11],g=t[15];return f*(+n*a*u-s*h*u-n*o*d+i*h*d+s*o*p-i*a*p)+m*(+e*a*p-e*h*d+n*r*d-s*r*p+s*h*c-n*a*c)+y*(+e*h*u-e*o*p-n*r*u+i*r*p+n*o*c-i*h*c)+g*(-s*o*c-e*a*u+e*o*d+s*r*u-i*r*d+i*a*c)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],n=t[3],r=t[4],o=t[5],a=t[6],h=t[7],c=t[8],u=t[9],d=t[10],p=t[11],f=t[12],m=t[13],y=t[14],g=t[15],w=u*y*h-m*d*h+m*a*p-o*y*p-u*a*g+o*d*g,x=f*d*h-c*y*h-f*a*p+r*y*p+c*a*g-r*d*g,M=c*m*h-f*u*h+f*o*p-r*m*p-c*o*g+r*u*g,_=f*u*a-c*m*a-f*o*d+r*m*d+c*o*y-r*u*y,v=e*w+i*x+s*M+n*_;if(v===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/v;return t[0]=w*A,t[1]=(m*d*n-u*y*n-m*s*p+i*y*p+u*s*g-i*d*g)*A,t[2]=(o*y*n-m*a*n+m*s*h-i*y*h-o*s*g+i*a*g)*A,t[3]=(u*a*n-o*d*n-u*s*h+i*d*h+o*s*p-i*a*p)*A,t[4]=x*A,t[5]=(c*y*n-f*d*n+f*s*p-e*y*p-c*s*g+e*d*g)*A,t[6]=(f*a*n-r*y*n-f*s*h+e*y*h+r*s*g-e*a*g)*A,t[7]=(r*d*n-c*a*n+c*s*h-e*d*h-r*s*p+e*a*p)*A,t[8]=M*A,t[9]=(f*u*n-c*m*n-f*i*p+e*m*p+c*i*g-e*u*g)*A,t[10]=(r*m*n-f*o*n+f*i*h-e*m*h-r*i*g+e*o*g)*A,t[11]=(c*o*n-r*u*n-c*i*h+e*u*h+r*i*p-e*o*p)*A,t[12]=_*A,t[13]=(c*m*s-f*u*s+f*i*d-e*m*d-c*i*y+e*u*y)*A,t[14]=(f*o*s-r*m*s-f*i*a+e*m*a+r*i*y-e*o*y)*A,t[15]=(r*u*s-c*o*s+c*i*a-e*u*a-r*i*d+e*o*d)*A,this}scale(t){const e=this.elements,i=t.x,s=t.y,n=t.z;return e[0]*=i,e[4]*=s,e[8]*=n,e[1]*=i,e[5]*=s,e[9]*=n,e[2]*=i,e[6]*=s,e[10]*=n,e[3]*=i,e[7]*=s,e[11]*=n,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),n=1-i,r=t.x,o=t.y,a=t.z,h=n*r,c=n*o;return this.set(h*r+i,h*o-s*a,h*a+s*o,0,h*o+s*a,c*o+i,c*a-s*r,0,h*a-s*o,c*a+s*r,n*a*a+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,n,r){return this.set(1,i,n,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,n=e._x,r=e._y,o=e._z,a=e._w,h=n+n,c=r+r,u=o+o,d=n*h,p=n*c,f=n*u,m=r*c,y=r*u,g=o*u,w=a*h,x=a*c,M=a*u,_=i.x,v=i.y,A=i.z;return s[0]=(1-(m+g))*_,s[1]=(p+M)*_,s[2]=(f-x)*_,s[3]=0,s[4]=(p-M)*v,s[5]=(1-(d+g))*v,s[6]=(y+w)*v,s[7]=0,s[8]=(f+x)*A,s[9]=(y-w)*A,s[10]=(1-(d+m))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let n=ui.set(s[0],s[1],s[2]).length();const r=ui.set(s[4],s[5],s[6]).length(),o=ui.set(s[8],s[9],s[10]).length();this.determinant()<0&&(n=-n),t.x=s[12],t.y=s[13],t.z=s[14],Zt.copy(this);const h=1/n,c=1/r,u=1/o;return Zt.elements[0]*=h,Zt.elements[1]*=h,Zt.elements[2]*=h,Zt.elements[4]*=c,Zt.elements[5]*=c,Zt.elements[6]*=c,Zt.elements[8]*=u,Zt.elements[9]*=u,Zt.elements[10]*=u,e.setFromRotationMatrix(Zt),i.x=n,i.y=r,i.z=o,this}makePerspective(t,e,i,s,n,r,o=Dt,a=!1){const h=this.elements,c=2*n/(e-t),u=2*n/(i-s),d=(e+t)/(e-t),p=(i+s)/(i-s);let f,m;if(a)f=n/(r-n),m=r*n/(r-n);else if(o===Dt)f=-(r+n)/(r-n),m=-2*r*n/(r-n);else if(o===Ke)f=-r/(r-n),m=-r*n/(r-n);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=d,h[12]=0,h[1]=0,h[5]=u,h[9]=p,h[13]=0,h[2]=0,h[6]=0,h[10]=f,h[14]=m,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,i,s,n,r,o=Dt,a=!1){const h=this.elements,c=2/(e-t),u=2/(i-s),d=-(e+t)/(e-t),p=-(i+s)/(i-s);let f,m;if(a)f=1/(r-n),m=r/(r-n);else if(o===Dt)f=-2/(r-n),m=-(r+n)/(r-n);else if(o===Ke)f=-1/(r-n),m=-n/(r-n);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=0,h[12]=d,h[1]=0,h[5]=u,h[9]=0,h[13]=p,h[2]=0,h[6]=0,h[10]=f,h[14]=m,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const ui=new b,Zt=new L,zp=new b(0,0,0),Bp=new b(1,1,1),Me=new b,nn=new b,Rt=new b,Vh=new L,Dh=new wt;class Ht{constructor(t=0,e=0,i=0,s=Ht.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,n=s[0],r=s[4],o=s[8],a=s[1],h=s[5],c=s[9],u=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(O(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,p),this._z=Math.atan2(-r,n)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-O(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(a,h)):(this._y=Math.atan2(-u,n),this._z=0);break;case"ZXY":this._x=Math.asin(O(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-r,h)):(this._y=0,this._z=Math.atan2(a,n));break;case"ZYX":this._y=Math.asin(-O(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(a,n)):(this._x=0,this._z=Math.atan2(-r,h));break;case"YZX":this._z=Math.asin(O(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-u,n)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-O(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(o,n)):(this._x=Math.atan2(-c,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Vh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Vh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Dh.setFromEuler(this),this.setFromQuaternion(Dh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ht.DEFAULT_ORDER="XYZ";class hr{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Fp=0;const Uh=new b,di=new wt,le=new L,rn=new b,Yi=new b,Rp=new b,Ep=new wt,Wh=new b(1,0,0),Hh=new b(0,1,0),Gh=new b(0,0,1),qh={type:"added"},kp={type:"removed"},pi={type:"childadded",child:null},Nr={type:"childremoved",child:null};class G extends ee{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Fp++}),this.uuid=Ft(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=G.DEFAULT_UP.clone();const t=new b,e=new Ht,i=new wt,s=new b(1,1,1);function n(){i.setFromEuler(e,!1)}function r(){e.setFromQuaternion(i,void 0,!1)}e._onChange(n),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new L},normalMatrix:{value:new Wt}}),this.matrix=new L,this.matrixWorld=new L,this.matrixAutoUpdate=G.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=G.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new hr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return di.setFromAxisAngle(t,e),this.quaternion.multiply(di),this}rotateOnWorldAxis(t,e){return di.setFromAxisAngle(t,e),this.quaternion.premultiply(di),this}rotateX(t){return this.rotateOnAxis(Wh,t)}rotateY(t){return this.rotateOnAxis(Hh,t)}rotateZ(t){return this.rotateOnAxis(Gh,t)}translateOnAxis(t,e){return Uh.copy(t).applyQuaternion(this.quaternion),this.position.add(Uh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Wh,t)}translateY(t){return this.translateOnAxis(Hh,t)}translateZ(t){return this.translateOnAxis(Gh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(le.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?rn.copy(t):rn.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Yi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?le.lookAt(Yi,rn,this.up):le.lookAt(rn,Yi,this.up),this.quaternion.setFromRotationMatrix(le),s&&(le.extractRotation(s.matrixWorld),di.setFromRotationMatrix(le),this.quaternion.premultiply(di.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(qh),pi.child=t,this.dispatchEvent(pi),pi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(kp),Nr.child=t,this.dispatchEvent(Nr),Nr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),le.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),le.multiply(t.parent.matrixWorld)),t.applyMatrix4(le),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(qh),pi.child=t,this.dispatchEvent(pi),pi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const r=this.children[i].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let n=0,r=s.length;n<r;n++)s[n].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yi,t,Rp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yi,Ep,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let n=0,r=s.length;n<r;n++)s[n].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function n(o,a){return o[a.uuid]===void 0&&(o[a.uuid]=a.toJSON(t)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=n(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const a=o.shapes;if(Array.isArray(a))for(let h=0,c=a.length;h<c;h++){const u=a[h];n(t.shapes,u)}else n(t.shapes,a)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(n(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let a=0,h=this.material.length;a<h;a++)o.push(n(t.materials,this.material[a]));s.material=o}else s.material=n(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const a=this.animations[o];s.animations.push(n(t.animations,a))}}if(e){const o=r(t.geometries),a=r(t.materials),h=r(t.textures),c=r(t.images),u=r(t.shapes),d=r(t.skeletons),p=r(t.animations),f=r(t.nodes);o.length>0&&(i.geometries=o),a.length>0&&(i.materials=a),h.length>0&&(i.textures=h),c.length>0&&(i.images=c),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),f.length>0&&(i.nodes=f)}return i.object=s,i;function r(o){const a=[];for(const h in o){const c=o[h];delete c.metadata,a.push(c)}return a}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}G.DEFAULT_UP=new b(0,1,0),G.DEFAULT_MATRIX_AUTO_UPDATE=!0,G.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Yt=new b,ce=new b,Lr=new b,ue=new b,fi=new b,mi=new b,Jh=new b,Vr=new b,Dr=new b,Ur=new b,Wr=new ot,Hr=new ot,Gr=new ot;class vt{constructor(t=new b,e=new b,i=new b){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Yt.subVectors(t,e),s.cross(Yt);const n=s.lengthSq();return n>0?s.multiplyScalar(1/Math.sqrt(n)):s.set(0,0,0)}static getBarycoord(t,e,i,s,n){Yt.subVectors(s,e),ce.subVectors(i,e),Lr.subVectors(t,e);const r=Yt.dot(Yt),o=Yt.dot(ce),a=Yt.dot(Lr),h=ce.dot(ce),c=ce.dot(Lr),u=r*h-o*o;if(u===0)return n.set(0,0,0),null;const d=1/u,p=(h*a-o*c)*d,f=(r*c-o*a)*d;return n.set(1-p-f,f,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ue)===null?!1:ue.x>=0&&ue.y>=0&&ue.x+ue.y<=1}static getInterpolation(t,e,i,s,n,r,o,a){return this.getBarycoord(t,e,i,s,ue)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(n,ue.x),a.addScaledVector(r,ue.y),a.addScaledVector(o,ue.z),a)}static getInterpolatedAttribute(t,e,i,s,n,r){return Wr.setScalar(0),Hr.setScalar(0),Gr.setScalar(0),Wr.fromBufferAttribute(t,e),Hr.fromBufferAttribute(t,i),Gr.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(Wr,n.x),r.addScaledVector(Hr,n.y),r.addScaledVector(Gr,n.z),r}static isFrontFacing(t,e,i,s){return Yt.subVectors(i,e),ce.subVectors(t,e),Yt.cross(ce).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Yt.subVectors(this.c,this.b),ce.subVectors(this.a,this.b),Yt.cross(ce).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return vt.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return vt.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,n){return vt.getInterpolation(t,this.a,this.b,this.c,e,i,s,n)}containsPoint(t){return vt.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return vt.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,n=this.c;let r,o;fi.subVectors(s,i),mi.subVectors(n,i),Vr.subVectors(t,i);const a=fi.dot(Vr),h=mi.dot(Vr);if(a<=0&&h<=0)return e.copy(i);Dr.subVectors(t,s);const c=fi.dot(Dr),u=mi.dot(Dr);if(c>=0&&u<=c)return e.copy(s);const d=a*u-c*h;if(d<=0&&a>=0&&c<=0)return r=a/(a-c),e.copy(i).addScaledVector(fi,r);Ur.subVectors(t,n);const p=fi.dot(Ur),f=mi.dot(Ur);if(f>=0&&p<=f)return e.copy(n);const m=p*h-a*f;if(m<=0&&h>=0&&f<=0)return o=h/(h-f),e.copy(i).addScaledVector(mi,o);const y=c*f-p*u;if(y<=0&&u-c>=0&&p-f>=0)return Jh.subVectors(n,s),o=(u-c)/(u-c+(p-f)),e.copy(s).addScaledVector(Jh,o);const g=1/(y+m+d);return r=m*g,o=d*g,e.copy(i).addScaledVector(fi,r).addScaledVector(mi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Xh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_e={h:0,s:0,l:0},on={h:0,s:0,l:0};function qr(l,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?l+(t-l)*6*e:e<1/2?t:e<2/3?l+(t-l)*6*(2/3-e):l}class N{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ct){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Mt.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Mt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Mt.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Mt.workingColorSpace){if(t=Cr(t,1),e=O(e,0,1),i=O(i,0,1),e===0)this.r=this.g=this.b=i;else{const n=i<=.5?i*(1+e):i+e-i*e,r=2*i-n;this.r=qr(r,n,t+1/3),this.g=qr(r,n,t),this.b=qr(r,n,t-1/3)}return Mt.colorSpaceToWorking(this,s),this}setStyle(t,e=Ct){function i(n){n!==void 0&&parseFloat(n)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let n;const r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(n=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(n[4]),this.setRGB(Math.min(255,parseInt(n[1],10))/255,Math.min(255,parseInt(n[2],10))/255,Math.min(255,parseInt(n[3],10))/255,e);if(n=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(n[4]),this.setRGB(Math.min(100,parseInt(n[1],10))/100,Math.min(100,parseInt(n[2],10))/100,Math.min(100,parseInt(n[3],10))/100,e);break;case"hsl":case"hsla":if(n=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(n[4]),this.setHSL(parseFloat(n[1])/360,parseFloat(n[2])/100,parseFloat(n[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const n=s[1],r=n.length;if(r===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(n,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ct){const i=Xh[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=oe(t.r),this.g=oe(t.g),this.b=oe(t.b),this}copyLinearToSRGB(t){return this.r=oi(t.r),this.g=oi(t.g),this.b=oi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ct){return Mt.workingToColorSpace(mt.copy(this),t),Math.round(O(mt.r*255,0,255))*65536+Math.round(O(mt.g*255,0,255))*256+Math.round(O(mt.b*255,0,255))}getHexString(t=Ct){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Mt.workingColorSpace){Mt.workingToColorSpace(mt.copy(this),e);const i=mt.r,s=mt.g,n=mt.b,r=Math.max(i,s,n),o=Math.min(i,s,n);let a,h;const c=(o+r)/2;if(o===r)a=0,h=0;else{const u=r-o;switch(h=c<=.5?u/(r+o):u/(2-r-o),r){case i:a=(s-n)/u+(s<n?6:0);break;case s:a=(n-i)/u+2;break;case n:a=(i-s)/u+4;break}a/=6}return t.h=a,t.s=h,t.l=c,t}getRGB(t,e=Mt.workingColorSpace){return Mt.workingToColorSpace(mt.copy(this),e),t.r=mt.r,t.g=mt.g,t.b=mt.b,t}getStyle(t=Ct){Mt.workingToColorSpace(mt.copy(this),t);const e=mt.r,i=mt.g,s=mt.b;return t!==Ct?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(_e),this.setHSL(_e.h+t,_e.s+e,_e.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(_e),t.getHSL(on);const i=Ji(_e.h,on.h,e),s=Ji(_e.s,on.s,e),n=Ji(_e.l,on.l,e);return this.setHSL(i,s,n),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,n=t.elements;return this.r=n[0]*e+n[3]*i+n[6]*s,this.g=n[1]*e+n[4]*i+n[7]*s,this.b=n[2]*e+n[5]*i+n[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const mt=new N;N.NAMES=Xh;let Pp=0;class pt extends ee{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Pp++}),this.uuid=Ft(),this.name="",this.type="Material",this.blending=qn,this.side=ds,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xn,this.blendDst=Zn,this.blendEquation=Jn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new N(0,0,0),this.blendAlpha=0,this.depthFunc=Yn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nr,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ze,this.stencilZFail=ze,this.stencilZPass=ze,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==qn&&(i.blending=this.blending),this.side!==ds&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Xn&&(i.blendSrc=this.blendSrc),this.blendDst!==Zn&&(i.blendDst=this.blendDst),this.blendEquation!==Jn&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Yn&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==nr&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ze&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ze&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ze&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(n){const r=[];for(const o in n){const a=n[o];delete a.metadata,r.push(a)}return r}if(e){const n=s(t.textures),r=s(t.images);n.length>0&&(i.textures=n),r.length>0&&(i.images=r)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let n=0;n!==s;++n)i[n]=e[n].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Be extends pt{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new N(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ht,this.combine=ps,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const de=Op();function Op(){const l=new ArrayBuffer(4),t=new Float32Array(l),e=new Uint32Array(l),i=new Uint32Array(512),s=new Uint32Array(512);for(let a=0;a<256;++a){const h=a-127;h<-27?(i[a]=0,i[a|256]=32768,s[a]=24,s[a|256]=24):h<-14?(i[a]=1024>>-h-14,i[a|256]=1024>>-h-14|32768,s[a]=-h-1,s[a|256]=-h-1):h<=15?(i[a]=h+15<<10,i[a|256]=h+15<<10|32768,s[a]=13,s[a|256]=13):h<128?(i[a]=31744,i[a|256]=64512,s[a]=24,s[a|256]=24):(i[a]=31744,i[a|256]=64512,s[a]=13,s[a|256]=13)}const n=new Uint32Array(2048),r=new Uint32Array(64),o=new Uint32Array(64);for(let a=1;a<1024;++a){let h=a<<13,c=0;for(;(h&8388608)===0;)h<<=1,c-=8388608;h&=-8388609,c+=947912704,n[a]=h|c}for(let a=1024;a<2048;++a)n[a]=939524096+(a-1024<<13);for(let a=1;a<31;++a)r[a]=a<<23;r[31]=1199570944,r[32]=2147483648;for(let a=33;a<63;++a)r[a]=2147483648+(a-32<<23);r[63]=3347054592;for(let a=1;a<64;++a)a!==32&&(o[a]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:s,mantissaTable:n,exponentTable:r,offsetTable:o}}function St(l){Math.abs(l)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),l=O(l,-65504,65504),de.floatView[0]=l;const t=de.uint32View[0],e=t>>23&511;return de.baseTable[e]+((t&8388607)>>de.shiftTable[e])}function $i(l){const t=l>>10;return de.uint32View[0]=de.mantissaTable[de.offsetTable[t]+(l&1023)]+de.exponentTable[t],de.floatView[0]}class qu{static toHalfFloat(t){return St(t)}static fromHalfFloat(t){return $i(t)}}const rt=new b,an=new C;let Np=0;class Y{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Np++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Fi,this.updateRanges=[],this.gpuType=Ae,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,n=this.itemSize;s<n;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)an.fromBufferAttribute(this,e),an.applyMatrix3(t),this.setXY(e,an.x,an.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)rt.fromBufferAttribute(this,e),rt.applyMatrix3(t),this.setXYZ(e,rt.x,rt.y,rt.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)rt.fromBufferAttribute(this,e),rt.applyMatrix4(t),this.setXYZ(e,rt.x,rt.y,rt.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)rt.fromBufferAttribute(this,e),rt.applyNormalMatrix(t),this.setXYZ(e,rt.x,rt.y,rt.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)rt.fromBufferAttribute(this,e),rt.transformDirection(t),this.setXYZ(e,rt.x,rt.y,rt.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=xt(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=D(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=xt(e,this.array)),e}setX(t,e){return this.normalized&&(e=D(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=xt(e,this.array)),e}setY(t,e){return this.normalized&&(e=D(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=xt(e,this.array)),e}setZ(t,e){return this.normalized&&(e=D(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=xt(e,this.array)),e}setW(t,e){return this.normalized&&(e=D(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=D(e,this.array),i=D(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=D(e,this.array),i=D(i,this.array),s=D(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,n){return t*=this.itemSize,this.normalized&&(e=D(e,this.array),i=D(i,this.array),s=D(s,this.array),n=D(n,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=n,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Fi&&(t.usage=this.usage),t}}class Ju extends Y{constructor(t,e,i){super(new Int8Array(t),e,i)}}class Xu extends Y{constructor(t,e,i){super(new Uint8Array(t),e,i)}}class Zu extends Y{constructor(t,e,i){super(new Uint8ClampedArray(t),e,i)}}class Yu extends Y{constructor(t,e,i){super(new Int16Array(t),e,i)}}class Ra extends Y{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class $u extends Y{constructor(t,e,i){super(new Int32Array(t),e,i)}}class Ea extends Y{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class Qu extends Y{constructor(t,e,i){super(new Uint16Array(t),e,i),this.isFloat16BufferAttribute=!0}getX(t){let e=$i(this.array[t*this.itemSize]);return this.normalized&&(e=xt(e,this.array)),e}setX(t,e){return this.normalized&&(e=D(e,this.array)),this.array[t*this.itemSize]=St(e),this}getY(t){let e=$i(this.array[t*this.itemSize+1]);return this.normalized&&(e=xt(e,this.array)),e}setY(t,e){return this.normalized&&(e=D(e,this.array)),this.array[t*this.itemSize+1]=St(e),this}getZ(t){let e=$i(this.array[t*this.itemSize+2]);return this.normalized&&(e=xt(e,this.array)),e}setZ(t,e){return this.normalized&&(e=D(e,this.array)),this.array[t*this.itemSize+2]=St(e),this}getW(t){let e=$i(this.array[t*this.itemSize+3]);return this.normalized&&(e=xt(e,this.array)),e}setW(t,e){return this.normalized&&(e=D(e,this.array)),this.array[t*this.itemSize+3]=St(e),this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=D(e,this.array),i=D(i,this.array)),this.array[t+0]=St(e),this.array[t+1]=St(i),this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=D(e,this.array),i=D(i,this.array),s=D(s,this.array)),this.array[t+0]=St(e),this.array[t+1]=St(i),this.array[t+2]=St(s),this}setXYZW(t,e,i,s,n){return t*=this.itemSize,this.normalized&&(e=D(e,this.array),i=D(i,this.array),s=D(s,this.array),n=D(n,this.array)),this.array[t+0]=St(e),this.array[t+1]=St(i),this.array[t+2]=St(s),this.array[t+3]=St(n),this}}class F extends Y{constructor(t,e,i){super(new Float32Array(t),e,i)}}let Lp=0;const Lt=new L,Jr=new G,yi=new b,Et=new dt,Qi=new dt,lt=new b;class U extends ee{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Lp++}),this.uuid=Ft(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(za(t)?Ea:Ra)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const n=new Wt().getNormalMatrix(t);i.applyNormalMatrix(n),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Lt.makeRotationFromQuaternion(t),this.applyMatrix4(Lt),this}rotateX(t){return Lt.makeRotationX(t),this.applyMatrix4(Lt),this}rotateY(t){return Lt.makeRotationY(t),this.applyMatrix4(Lt),this}rotateZ(t){return Lt.makeRotationZ(t),this.applyMatrix4(Lt),this}translate(t,e,i){return Lt.makeTranslation(t,e,i),this.applyMatrix4(Lt),this}scale(t,e,i){return Lt.makeScale(t,e,i),this.applyMatrix4(Lt),this}lookAt(t){return Jr.lookAt(t),Jr.updateMatrix(),this.applyMatrix4(Jr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(yi).negate(),this.translate(yi.x,yi.y,yi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,n=t.length;s<n;s++){const r=t[s];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new F(i,3))}else{const i=Math.min(t.length,e.count);for(let s=0;s<i;s++){const n=t[s];e.setXYZ(s,n.x,n.y,n.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new dt);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new b(-1/0,-1/0,-1/0),new b(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const n=e[i];Et.setFromBufferAttribute(n),this.morphTargetsRelative?(lt.addVectors(this.boundingBox.min,Et.min),this.boundingBox.expandByPoint(lt),lt.addVectors(this.boundingBox.max,Et.max),this.boundingBox.expandByPoint(lt)):(this.boundingBox.expandByPoint(Et.min),this.boundingBox.expandByPoint(Et.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ct);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new b,1/0);return}if(t){const i=this.boundingSphere.center;if(Et.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){const o=e[n];Qi.setFromBufferAttribute(o),this.morphTargetsRelative?(lt.addVectors(Et.min,Qi.min),Et.expandByPoint(lt),lt.addVectors(Et.max,Qi.max),Et.expandByPoint(lt)):(Et.expandByPoint(Qi.min),Et.expandByPoint(Qi.max))}Et.getCenter(i);let s=0;for(let n=0,r=t.count;n<r;n++)lt.fromBufferAttribute(t,n),s=Math.max(s,i.distanceToSquared(lt));if(e)for(let n=0,r=e.length;n<r;n++){const o=e[n],a=this.morphTargetsRelative;for(let h=0,c=o.count;h<c;h++)lt.fromBufferAttribute(o,h),a&&(yi.fromBufferAttribute(t,h),lt.add(yi)),s=Math.max(s,i.distanceToSquared(lt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,n=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Y(new Float32Array(4*i.count),4));const r=this.getAttribute("tangent"),o=[],a=[];for(let S=0;S<i.count;S++)o[S]=new b,a[S]=new b;const h=new b,c=new b,u=new b,d=new C,p=new C,f=new C,m=new b,y=new b;function g(S,T,I){h.fromBufferAttribute(i,S),c.fromBufferAttribute(i,T),u.fromBufferAttribute(i,I),d.fromBufferAttribute(n,S),p.fromBufferAttribute(n,T),f.fromBufferAttribute(n,I),c.sub(h),u.sub(h),p.sub(d),f.sub(d);const E=1/(p.x*f.y-f.x*p.y);isFinite(E)&&(m.copy(c).multiplyScalar(f.y).addScaledVector(u,-p.y).multiplyScalar(E),y.copy(u).multiplyScalar(p.x).addScaledVector(c,-f.x).multiplyScalar(E),o[S].add(m),o[T].add(m),o[I].add(m),a[S].add(y),a[T].add(y),a[I].add(y))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let S=0,T=w.length;S<T;++S){const I=w[S],E=I.start,V=I.count;for(let H=E,Z=E+V;H<Z;H+=3)g(t.getX(H+0),t.getX(H+1),t.getX(H+2))}const x=new b,M=new b,_=new b,v=new b;function A(S){_.fromBufferAttribute(s,S),v.copy(_);const T=o[S];x.copy(T),x.sub(_.multiplyScalar(_.dot(T))).normalize(),M.crossVectors(v,T);const E=M.dot(a[S])<0?-1:1;r.setXYZW(S,x.x,x.y,x.z,E)}for(let S=0,T=w.length;S<T;++S){const I=w[S],E=I.start,V=I.count;for(let H=E,Z=E+V;H<Z;H+=3)A(t.getX(H+0)),A(t.getX(H+1)),A(t.getX(H+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Y(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);const s=new b,n=new b,r=new b,o=new b,a=new b,h=new b,c=new b,u=new b;if(t)for(let d=0,p=t.count;d<p;d+=3){const f=t.getX(d+0),m=t.getX(d+1),y=t.getX(d+2);s.fromBufferAttribute(e,f),n.fromBufferAttribute(e,m),r.fromBufferAttribute(e,y),c.subVectors(r,n),u.subVectors(s,n),c.cross(u),o.fromBufferAttribute(i,f),a.fromBufferAttribute(i,m),h.fromBufferAttribute(i,y),o.add(c),a.add(c),h.add(c),i.setXYZ(f,o.x,o.y,o.z),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(y,h.x,h.y,h.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),n.fromBufferAttribute(e,d+1),r.fromBufferAttribute(e,d+2),c.subVectors(r,n),u.subVectors(s,n),c.cross(u),i.setXYZ(d+0,c.x,c.y,c.z),i.setXYZ(d+1,c.x,c.y,c.z),i.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)lt.fromBufferAttribute(t,e),lt.normalize(),t.setXYZ(e,lt.x,lt.y,lt.z)}toNonIndexed(){function t(o,a){const h=o.array,c=o.itemSize,u=o.normalized,d=new h.constructor(a.length*c);let p=0,f=0;for(let m=0,y=a.length;m<y;m++){o.isInterleavedBufferAttribute?p=a[m]*o.data.stride+o.offset:p=a[m]*c;for(let g=0;g<c;g++)d[f++]=h[p++]}return new Y(d,c,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new U,i=this.index.array,s=this.attributes;for(const o in s){const a=s[o],h=t(a,i);e.setAttribute(o,h)}const n=this.morphAttributes;for(const o in n){const a=[],h=n[o];for(let c=0,u=h.length;c<u;c++){const d=h[c],p=t(d,i);a.push(p)}e.morphAttributes[o]=a}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,a=r.length;o<a;o++){const h=r[o];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const a=this.parameters;for(const h in a)a[h]!==void 0&&(t[h]=a[h]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const a in i){const h=i[a];t.data.attributes[a]=h.toJSON(t.data)}const s={};let n=!1;for(const a in this.morphAttributes){const h=this.morphAttributes[a],c=[];for(let u=0,d=h.length;u<d;u++){const p=h[u];c.push(p.toJSON(t.data))}c.length>0&&(s[a]=c,n=!0)}n&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const s=t.attributes;for(const h in s){const c=s[h];this.setAttribute(h,c.clone(e))}const n=t.morphAttributes;for(const h in n){const c=[],u=n[h];for(let d=0,p=u.length;d<p;d++)c.push(u[d].clone(e));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let h=0,c=r.length;h<c;h++){const u=r[h];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const a=t.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Zh=new L,De=new ei,hn=new ct,Yh=new b,ln=new b,cn=new b,un=new b,Xr=new b,dn=new b,$h=new b,pn=new b;class Pt extends G{constructor(t=new U,e=new Be){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,r=s.length;n<r;n++){const o=s[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=n}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,n=i.morphAttributes.position,r=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(n&&o){dn.set(0,0,0);for(let a=0,h=n.length;a<h;a++){const c=o[a],u=n[a];c!==0&&(Xr.fromBufferAttribute(u,t),r?dn.addScaledVector(Xr,c):dn.addScaledVector(Xr.sub(e),c))}e.add(dn)}return e}raycast(t,e){const i=this.geometry,s=this.material,n=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),hn.copy(i.boundingSphere),hn.applyMatrix4(n),De.copy(t.ray).recast(t.near),!(hn.containsPoint(De.origin)===!1&&(De.intersectSphere(hn,Yh)===null||De.origin.distanceToSquared(Yh)>(t.far-t.near)**2))&&(Zh.copy(n).invert(),De.copy(t.ray).applyMatrix4(Zh),!(i.boundingBox!==null&&De.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,De)))}_computeIntersections(t,e,i){let s;const n=this.geometry,r=this.material,o=n.index,a=n.attributes.position,h=n.attributes.uv,c=n.attributes.uv1,u=n.attributes.normal,d=n.groups,p=n.drawRange;if(o!==null)if(Array.isArray(r))for(let f=0,m=d.length;f<m;f++){const y=d[f],g=r[y.materialIndex],w=Math.max(y.start,p.start),x=Math.min(o.count,Math.min(y.start+y.count,p.start+p.count));for(let M=w,_=x;M<_;M+=3){const v=o.getX(M),A=o.getX(M+1),S=o.getX(M+2);s=fn(this,g,t,i,h,c,u,v,A,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=y.materialIndex,e.push(s))}}else{const f=Math.max(0,p.start),m=Math.min(o.count,p.start+p.count);for(let y=f,g=m;y<g;y+=3){const w=o.getX(y),x=o.getX(y+1),M=o.getX(y+2);s=fn(this,r,t,i,h,c,u,w,x,M),s&&(s.faceIndex=Math.floor(y/3),e.push(s))}}else if(a!==void 0)if(Array.isArray(r))for(let f=0,m=d.length;f<m;f++){const y=d[f],g=r[y.materialIndex],w=Math.max(y.start,p.start),x=Math.min(a.count,Math.min(y.start+y.count,p.start+p.count));for(let M=w,_=x;M<_;M+=3){const v=M,A=M+1,S=M+2;s=fn(this,g,t,i,h,c,u,v,A,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=y.materialIndex,e.push(s))}}else{const f=Math.max(0,p.start),m=Math.min(a.count,p.start+p.count);for(let y=f,g=m;y<g;y+=3){const w=y,x=y+1,M=y+2;s=fn(this,r,t,i,h,c,u,w,x,M),s&&(s.faceIndex=Math.floor(y/3),e.push(s))}}}}function Vp(l,t,e,i,s,n,r,o){let a;if(t.side===Gn?a=i.intersectTriangle(r,n,s,!0,o):a=i.intersectTriangle(s,n,r,t.side===ds,o),a===null)return null;pn.copy(o),pn.applyMatrix4(l.matrixWorld);const h=e.ray.origin.distanceTo(pn);return h<e.near||h>e.far?null:{distance:h,point:pn.clone(),object:l}}function fn(l,t,e,i,s,n,r,o,a,h){l.getVertexPosition(o,ln),l.getVertexPosition(a,cn),l.getVertexPosition(h,un);const c=Vp(l,t,e,i,ln,cn,un,$h);if(c){const u=new b;vt.getBarycoord($h,ln,cn,un,u),s&&(c.uv=vt.getInterpolatedAttribute(s,o,a,h,u,new C)),n&&(c.uv1=vt.getInterpolatedAttribute(n,o,a,h,u,new C)),r&&(c.normal=vt.getInterpolatedAttribute(r,o,a,h,u,new b),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));const d={a:o,b:a,c:h,normal:new b,materialIndex:0};vt.getNormal(ln,cn,un,d.normal),c.face=d,c.barycoord=u}return c}class Di extends U{constructor(t=1,e=1,i=1,s=1,n=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:n,depthSegments:r};const o=this;s=Math.floor(s),n=Math.floor(n),r=Math.floor(r);const a=[],h=[],c=[],u=[];let d=0,p=0;f("z","y","x",-1,-1,i,e,t,r,n,0),f("z","y","x",1,-1,i,e,-t,r,n,1),f("x","z","y",1,1,t,i,e,s,r,2),f("x","z","y",1,-1,t,i,-e,s,r,3),f("x","y","z",1,-1,t,e,i,s,n,4),f("x","y","z",-1,-1,t,e,-i,s,n,5),this.setIndex(a),this.setAttribute("position",new F(h,3)),this.setAttribute("normal",new F(c,3)),this.setAttribute("uv",new F(u,2));function f(m,y,g,w,x,M,_,v,A,S,T){const I=M/A,E=_/S,V=M/2,H=_/2,Z=v/2,X=A+1,at=S+1;let ut=0,qt=0;const K=new b;for(let nt=0;nt<at;nt++){const tt=nt*E-H;for(let Jt=0;Jt<X;Jt++){const Nt=Jt*I-V;K[m]=Nt*w,K[y]=tt*x,K[g]=Z,h.push(K.x,K.y,K.z),K[m]=0,K[y]=0,K[g]=v>0?1:-1,c.push(K.x,K.y,K.z),u.push(Jt/A),u.push(1-nt/S),ut+=1}}for(let nt=0;nt<S;nt++)for(let tt=0;tt<A;tt++){const Jt=d+tt+X*nt,Nt=d+tt+X*(nt+1),ni=d+(tt+1)+X*(nt+1),qi=d+(tt+1)+X*nt;a.push(Jt,Nt,qi),a.push(Nt,ni,qi),qt+=6}o.addGroup(p,qt,T),p+=qt,d+=ut}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Di(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ei(l){const t={};for(const e in l){t[e]={};for(const i in l[e]){const s=l[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function ka(l){const t={};for(let e=0;e<l.length;e++){const i=Ei(l[e]);for(const s in i)t[s]=i[s]}return t}function Dp(l){const t=[];for(let e=0;e<l.length;e++)t.push(l[e].clone());return t}function ju(l){const t=l.getRenderTarget();return t===null?l.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Mt.workingColorSpace}const Ku={clone:Ei,merge:ka};var Up=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Wp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class As extends pt{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Up,this.fragmentShader=Wp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ei(t.uniforms),this.uniformsGroups=Dp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class Ts extends G{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new L,this.projectionMatrix=new L,this.projectionMatrixInverse=new L,this.coordinateSystem=Dt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ve=new b,Qh=new C,jh=new C;class It extends Ts{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ti*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ne*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ti*2*Math.atan(Math.tan(Ne*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ve.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ve.x,ve.y).multiplyScalar(-t/ve.z),ve.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ve.x,ve.y).multiplyScalar(-t/ve.z)}getViewSize(t,e){return this.getViewBounds(t,Qh,jh),e.subVectors(jh,Qh)}setViewOffset(t,e,i,s,n,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=n,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ne*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,n=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const a=r.fullWidth,h=r.fullHeight;n+=r.offsetX*s/a,e-=r.offsetY*i/h,s*=r.width/a,i*=r.height/h}const o=this.filmOffset;o!==0&&(n+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(n,n+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const gi=-90,xi=1;class Pa extends G{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new It(gi,xi,t,e);s.layers=this.layers,this.add(s);const n=new It(gi,xi,t,e);n.layers=this.layers,this.add(n);const r=new It(gi,xi,t,e);r.layers=this.layers,this.add(r);const o=new It(gi,xi,t,e);o.layers=this.layers,this.add(o);const a=new It(gi,xi,t,e);a.layers=this.layers,this.add(a);const h=new It(gi,xi,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,n,r,o,a]=e;for(const h of e)this.remove(h);if(t===Dt)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),n.up.set(0,0,-1),n.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(t===Ke)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),n.up.set(0,0,1),n.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[n,r,o,a,h,c]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),f=t.xr.enabled;t.xr.enabled=!1;const m=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,n),t.setRenderTarget(i,1,s),t.render(e,r),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,a),t.setRenderTarget(i,4,s),t.render(e,h),i.texture.generateMipmaps=m,t.setRenderTarget(i,5,s),t.render(e,c),t.setRenderTarget(u,d,p),t.xr.enabled=f,i.texture.needsPMREMUpdate=!0}}class Cs extends it{constructor(t=[],e=ms,i,s,n,r,o,a,h,c){super(t,e,i,s,n,r,o,a,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class td extends Ss{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Cs(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Di(5,5,5),n=new As({name:"CubemapFromEquirect",uniforms:Ei(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Gn,blending:vo});n.uniforms.tEquirect.value=e;const r=new Pt(s,n),o=e.minFilter;return e.minFilter===Ii&&(e.minFilter=Tt),new Pa(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){const n=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,i,s);t.setRenderTarget(n)}}class ii extends G{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Hp={type:"move"};class ed{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ii,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ii,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new b,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new b),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ii,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new b,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new b),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,n=null,r=null;const o=this._targetRay,a=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){r=!0;for(const m of t.hand.values()){const y=e.getJointPose(m,i),g=this._getHandJoint(h,m);y!==null&&(g.matrix.fromArray(y.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=y.radius),g.visible=y!==null}const c=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],d=c.position.distanceTo(u.position),p=.02,f=.005;h.inputState.pinching&&d>p+f?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&d<=p-f&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else a!==null&&t.gripSpace&&(n=e.getPose(t.gripSpace,i),n!==null&&(a.matrix.fromArray(n.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,n.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(n.linearVelocity)):a.hasLinearVelocity=!1,n.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(n.angularVelocity)):a.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&n!==null&&(s=n),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Hp)))}return o!==null&&(o.visible=s!==null),a!==null&&(a.visible=n!==null),h!==null&&(h.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new ii;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class Es{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new N(t),this.density=e}clone(){return new Es(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class ks{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new N(t),this.near=e,this.far=i}clone(){return new ks(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Oa extends G{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ht,this.environmentIntensity=1,this.environmentRotation=new Ht,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Is{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Fi,this.updateRanges=[],this.version=0,this.uuid=Ft()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,n=this.stride;s<n;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ft()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ft()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const bt=new b;class Pe{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)bt.fromBufferAttribute(this,e),bt.applyMatrix4(t),this.setXYZ(e,bt.x,bt.y,bt.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)bt.fromBufferAttribute(this,e),bt.applyNormalMatrix(t),this.setXYZ(e,bt.x,bt.y,bt.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)bt.fromBufferAttribute(this,e),bt.transformDirection(t),this.setXYZ(e,bt.x,bt.y,bt.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=xt(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=D(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=D(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=D(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=D(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=D(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=xt(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=xt(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=xt(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=xt(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=D(e,this.array),i=D(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=D(e,this.array),i=D(i,this.array),s=D(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=D(e,this.array),i=D(i,this.array),s=D(s,this.array),n=D(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=n,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let n=0;n<this.itemSize;n++)e.push(this.data.array[s+n])}return new Y(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Pe(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let n=0;n<this.itemSize;n++)e.push(this.data.array[s+n])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class lr extends pt{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new N(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let bi;const ji=new b,wi=new b,Mi=new b,_i=new C,Ki=new C,Kh=new L,mn=new b,ts=new b,yn=new b,tl=new C,Zr=new C,el=new C;class Na extends G{constructor(t=new lr){if(super(),this.isSprite=!0,this.type="Sprite",bi===void 0){bi=new U;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Is(e,5);bi.setIndex([0,1,2,0,2,3]),bi.setAttribute("position",new Pe(i,3,0,!1)),bi.setAttribute("uv",new Pe(i,2,3,!1))}this.geometry=bi,this.material=t,this.center=new C(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),wi.setFromMatrixScale(this.matrixWorld),Kh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Mi.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&wi.multiplyScalar(-Mi.z);const i=this.material.rotation;let s,n;i!==0&&(n=Math.cos(i),s=Math.sin(i));const r=this.center;gn(mn.set(-.5,-.5,0),Mi,r,wi,s,n),gn(ts.set(.5,-.5,0),Mi,r,wi,s,n),gn(yn.set(.5,.5,0),Mi,r,wi,s,n),tl.set(0,0),Zr.set(1,0),el.set(1,1);let o=t.ray.intersectTriangle(mn,ts,yn,!1,ji);if(o===null&&(gn(ts.set(-.5,.5,0),Mi,r,wi,s,n),Zr.set(0,1),o=t.ray.intersectTriangle(mn,yn,ts,!1,ji),o===null))return;const a=t.ray.origin.distanceTo(ji);a<t.near||a>t.far||e.push({distance:a,point:ji.clone(),uv:vt.getInterpolation(ji,mn,ts,yn,tl,Zr,el,new C),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function gn(l,t,e,i,s,n){_i.subVectors(l,e).addScalar(.5).multiply(i),s!==void 0?(Ki.x=n*_i.x-s*_i.y,Ki.y=s*_i.x+n*_i.y):Ki.copy(_i),l.copy(t),l.x+=Ki.x,l.y+=Ki.y,l.applyMatrix4(Kh)}const xn=new b,il=new b;class La extends G{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0}copy(t){super.copy(t,!1);const e=t.levels;for(let i=0,s=e.length;i<s;i++){const n=e[i];this.addLevel(n.object.clone(),n.distance,n.hysteresis)}return this.autoUpdate=t.autoUpdate,this}addLevel(t,e=0,i=0){e=Math.abs(e);const s=this.levels;let n;for(n=0;n<s.length&&!(e<s[n].distance);n++);return s.splice(n,0,{distance:e,hysteresis:i,object:t}),this.add(t),this}removeLevel(t){const e=this.levels;for(let i=0;i<e.length;i++)if(e[i].distance===t){const s=e.splice(i,1);return this.remove(s[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(t){const e=this.levels;if(e.length>0){let i,s;for(i=1,s=e.length;i<s;i++){let n=e[i].distance;if(e[i].object.visible&&(n-=n*e[i].hysteresis),t<n)break}return e[i-1].object}return null}raycast(t,e){if(this.levels.length>0){xn.setFromMatrixPosition(this.matrixWorld);const s=t.ray.origin.distanceTo(xn);this.getObjectForDistance(s).raycast(t,e)}}update(t){const e=this.levels;if(e.length>1){xn.setFromMatrixPosition(t.matrixWorld),il.setFromMatrixPosition(this.matrixWorld);const i=xn.distanceTo(il)/t.zoom;e[0].object.visible=!0;let s,n;for(s=1,n=e.length;s<n;s++){let r=e[s].distance;if(e[s].object.visible&&(r-=r*e[s].hysteresis),i>=r)e[s-1].object.visible=!1,e[s].object.visible=!0;else break}for(this._currentLevel=s-1;s<n;s++)e[s].object.visible=!1}}toJSON(t){const e=super.toJSON(t);this.autoUpdate===!1&&(e.object.autoUpdate=!1),e.object.levels=[];const i=this.levels;for(let s=0,n=i.length;s<n;s++){const r=i[s];e.object.levels.push({object:r.object.uuid,distance:r.distance,hysteresis:r.hysteresis})}return e}}const sl=new b,nl=new ot,rl=new ot,Gp=new b,ol=new L,bn=new b,Yr=new ct,al=new L,$r=new ei;class Va extends Pt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=$n,this.bindMatrix=new L,this.bindMatrixInverse=new L,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new dt),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,bn),this.boundingBox.expandByPoint(bn)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ct),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,bn),this.boundingSphere.expandByPoint(bn)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){const i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Yr.copy(this.boundingSphere),Yr.applyMatrix4(s),t.ray.intersectsSphere(Yr)!==!1&&(al.copy(s).invert(),$r.copy(t.ray).applyMatrix4(al),!(this.boundingBox!==null&&$r.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,$r)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new ot,e=this.geometry.attributes.skinWeight;for(let i=0,s=e.count;i<s;i++){t.fromBufferAttribute(e,i);const n=1/t.manhattanLength();n!==1/0?t.multiplyScalar(n):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===$n?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===So?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const i=this.skeleton,s=this.geometry;nl.fromBufferAttribute(s.attributes.skinIndex,t),rl.fromBufferAttribute(s.attributes.skinWeight,t),sl.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let n=0;n<4;n++){const r=rl.getComponent(n);if(r!==0){const o=nl.getComponent(n);ol.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),e.addScaledVector(Gp.copy(sl).applyMatrix4(ol),r)}}return e.applyMatrix4(this.bindMatrixInverse)}}class cr extends G{constructor(){super(),this.isBone=!0,this.type="Bone"}}class $t extends it{constructor(t=null,e=1,i=1,s,n,r,o,a,h=kt,c=kt,u,d){super(null,r,o,a,h,c,s,n,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const hl=new L,qp=new L;class Ps{constructor(t=[],e=[]){this.uuid=Ft(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new L)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const i=new L;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){const t=this.bones,e=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let n=0,r=t.length;n<r;n++){const o=t[n]?t[n].matrixWorld:qp;hl.multiplyMatrices(o,e[n]),hl.toArray(i,n*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new Ps(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const i=new $t(e,t,t,je,Ae);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){const s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,s=t.bones.length;i<s;i++){const n=t.bones[i];let r=e[n];r===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",n),r=new cr),this.bones.push(r),this.boneInverses.push(new L().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){const t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,i=this.boneInverses;for(let s=0,n=e.length;s<n;s++){const r=e[s];t.bones.push(r.uuid);const o=i[s];t.boneInverses.push(o.toArray())}return t}}class si extends Y{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const vi=new L,ll=new L,wn=[],cl=new dt,Jp=new L,es=new Pt,is=new ct;class Da extends Pt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new si(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Jp)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new dt),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,vi),cl.copy(t.boundingBox).applyMatrix4(vi),this.boundingBox.union(cl)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ct),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,vi),is.copy(t.boundingSphere).applyMatrix4(vi),this.boundingSphere.union(is)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,n=i.length+1,r=t*n+1;for(let o=0;o<i.length;o++)i[o]=s[r+o]}raycast(t,e){const i=this.matrixWorld,s=this.count;if(es.geometry=this.geometry,es.material=this.material,es.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),is.copy(this.boundingSphere),is.applyMatrix4(i),t.ray.intersectsSphere(is)!==!1))for(let n=0;n<s;n++){this.getMatrixAt(n,vi),ll.multiplyMatrices(i,vi),es.matrixWorld=ll,es.raycast(t,wn);for(let r=0,o=wn.length;r<o;r++){const a=wn[r];a.instanceId=n,a.object=this,e.push(a)}wn.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new si(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new $t(new Float32Array(s*this.count),s,this.count,jn,Ae));const n=this.morphTexture.source.data.data;let r=0;for(let h=0;h<i.length;h++)r+=i[h];const o=this.geometry.morphTargetsRelative?1:1-r,a=s*t;n[a]=o,n.set(i,a+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Qr=new b,Xp=new b,Zp=new Wt;class Fe{constructor(t=new b(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=Qr.subVectors(i,e).cross(Xp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(Qr),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const n=-(t.start.dot(this.normal)+this.constant)/s;return n<0||n>1?null:e.copy(t.start).addScaledVector(i,n)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||Zp.getNormalMatrix(t),s=this.coplanarPoint(Qr).applyMatrix4(t),n=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(n),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ue=new ct,Yp=new C(.5,.5),Mn=new b;class zs{constructor(t=new Fe,e=new Fe,i=new Fe,s=new Fe,n=new Fe,r=new Fe){this.planes=[t,e,i,s,n,r]}set(t,e,i,s,n,r){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(n),o[5].copy(r),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Dt,i=!1){const s=this.planes,n=t.elements,r=n[0],o=n[1],a=n[2],h=n[3],c=n[4],u=n[5],d=n[6],p=n[7],f=n[8],m=n[9],y=n[10],g=n[11],w=n[12],x=n[13],M=n[14],_=n[15];if(s[0].setComponents(h-r,p-c,g-f,_-w).normalize(),s[1].setComponents(h+r,p+c,g+f,_+w).normalize(),s[2].setComponents(h+o,p+u,g+m,_+x).normalize(),s[3].setComponents(h-o,p-u,g-m,_-x).normalize(),i)s[4].setComponents(a,d,y,M).normalize(),s[5].setComponents(h-a,p-d,g-y,_-M).normalize();else if(s[4].setComponents(h-a,p-d,g-y,_-M).normalize(),e===Dt)s[5].setComponents(h+a,p+d,g+y,_+M).normalize();else if(e===Ke)s[5].setComponents(a,d,y,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ue.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ue.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ue)}intersectsSprite(t){Ue.center.set(0,0,0);const e=Yp.distanceTo(t.center);return Ue.radius=.7071067811865476+e,Ue.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ue)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let n=0;n<6;n++)if(e[n].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(Mn.x=s.normal.x>0?t.max.x:t.min.x,Mn.y=s.normal.y>0?t.max.y:t.min.y,Mn.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Mn)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Kt=new L,te=new zs;class Os{constructor(){this.coordinateSystem=Dt}intersectsObject(t,e){if(!e.isArrayCamera||e.cameras.length===0)return!1;for(let i=0;i<e.cameras.length;i++){const s=e.cameras[i];if(Kt.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),te.setFromProjectionMatrix(Kt,s.coordinateSystem,s.reversedDepth),te.intersectsObject(t))return!0}return!1}intersectsSprite(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let i=0;i<e.cameras.length;i++){const s=e.cameras[i];if(Kt.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),te.setFromProjectionMatrix(Kt,s.coordinateSystem,s.reversedDepth),te.intersectsSprite(t))return!0}return!1}intersectsSphere(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let i=0;i<e.cameras.length;i++){const s=e.cameras[i];if(Kt.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),te.setFromProjectionMatrix(Kt,s.coordinateSystem,s.reversedDepth),te.intersectsSphere(t))return!0}return!1}intersectsBox(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let i=0;i<e.cameras.length;i++){const s=e.cameras[i];if(Kt.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),te.setFromProjectionMatrix(Kt,s.coordinateSystem,s.reversedDepth),te.intersectsBox(t))return!0}return!1}containsPoint(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let i=0;i<e.cameras.length;i++){const s=e.cameras[i];if(Kt.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),te.setFromProjectionMatrix(Kt,s.coordinateSystem,s.reversedDepth),te.containsPoint(t))return!0}return!1}clone(){return new Os}}function jr(l,t){return l-t}function $p(l,t){return l.z-t.z}function Qp(l,t){return t.z-l.z}class jp{constructor(){this.index=0,this.pool=[],this.list=[]}push(t,e,i,s){const n=this.pool,r=this.list;this.index>=n.length&&n.push({start:-1,count:-1,z:-1,index:-1});const o=n[this.index];r.push(o),this.index++,o.start=t,o.count=e,o.z=i,o.index=s}reset(){this.list.length=0,this.index=0}}const At=new L,Kp=new N(1,1,1),ul=new zs,tf=new Os,_n=new dt,We=new ct,ss=new b,dl=new b,ef=new b,Kr=new jp,yt=new Pt,vn=[];function sf(l,t,e=0){const i=t.itemSize;if(l.isInterleavedBufferAttribute||l.array.constructor!==t.array.constructor){const s=l.count;for(let n=0;n<s;n++)for(let r=0;r<i;r++)t.setComponent(n+e,r,l.getComponent(n,r))}else t.array.set(l.array,e*i);t.needsUpdate=!0}function He(l,t){if(l.constructor!==t.constructor){const e=Math.min(l.length,t.length);for(let i=0;i<e;i++)t[i]=l[i]}else{const e=Math.min(l.length,t.length);t.set(new l.constructor(l.buffer,0,e))}}class Ua extends Pt{constructor(t,e,i=e*2,s){super(new U,s),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=t,this._maxVertexCount=e,this._maxIndexCount=i,this._multiDrawCounts=new Int32Array(t),this._multiDrawStarts=new Int32Array(t),this._multiDrawCount=0,this._multiDrawInstances=null,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_initMatricesTexture(){let t=Math.sqrt(this._maxInstanceCount*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4),i=new $t(e,t,t,je,Ae);this._matricesTexture=i}_initIndirectTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);const e=new Uint32Array(t*t),i=new $t(e,t,t,Kn,bs);this._indirectTexture=i}_initColorsTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);const e=new Float32Array(t*t*4).fill(1),i=new $t(e,t,t,je,Ae);i.colorSpace=Mt.workingColorSpace,this._colorsTexture=i}_initializeGeometry(t){const e=this.geometry,i=this._maxVertexCount,s=this._maxIndexCount;if(this._geometryInitialized===!1){for(const n in t.attributes){const r=t.getAttribute(n),{array:o,itemSize:a,normalized:h}=r,c=new o.constructor(i*a),u=new Y(c,a,h);e.setAttribute(n,u)}if(t.getIndex()!==null){const n=i>65535?new Uint32Array(s):new Uint16Array(s);e.setIndex(new Y(n,1))}this._geometryInitialized=!0}}_validateGeometry(t){const e=this.geometry;if(!!t.getIndex()!=!!e.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(const i in e.attributes){if(!t.hasAttribute(i))throw new Error(`THREE.BatchedMesh: Added geometry missing "${i}". All geometries must have consistent attributes.`);const s=t.getAttribute(i),n=e.getAttribute(i);if(s.itemSize!==n.itemSize||s.normalized!==n.normalized)throw new Error("THREE.BatchedMesh: All attributes must have a consistent itemSize and normalized value.")}}validateInstanceId(t){const e=this._instanceInfo;if(t<0||t>=e.length||e[t].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${t}. Instance is either out of range or has been deleted.`)}validateGeometryId(t){const e=this._geometryInfo;if(t<0||t>=e.length||e[t].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${t}. Geometry is either out of range or has been deleted.`)}setCustomSort(t){return this.customSort=t,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new dt);const t=this.boundingBox,e=this._instanceInfo;t.makeEmpty();for(let i=0,s=e.length;i<s;i++){if(e[i].active===!1)continue;const n=e[i].geometryIndex;this.getMatrixAt(i,At),this.getBoundingBoxAt(n,_n).applyMatrix4(At),t.union(_n)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ct);const t=this.boundingSphere,e=this._instanceInfo;t.makeEmpty();for(let i=0,s=e.length;i<s;i++){if(e[i].active===!1)continue;const n=e[i].geometryIndex;this.getMatrixAt(i,At),this.getBoundingSphereAt(n,We).applyMatrix4(At),t.union(We)}}addInstance(t){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");const i={visible:!0,active:!0,geometryIndex:t};let s=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(jr),s=this._availableInstanceIds.shift(),this._instanceInfo[s]=i):(s=this._instanceInfo.length,this._instanceInfo.push(i));const n=this._matricesTexture;At.identity().toArray(n.image.data,s*16),n.needsUpdate=!0;const r=this._colorsTexture;return r&&(Kp.toArray(r.image.data,s*4),r.needsUpdate=!0),this._visibilityChanged=!0,s}addGeometry(t,e=-1,i=-1){this._initializeGeometry(t),this._validateGeometry(t);const s={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},n=this._geometryInfo;s.vertexStart=this._nextVertexStart,s.reservedVertexCount=e===-1?t.getAttribute("position").count:e;const r=t.getIndex();if(r!==null&&(s.indexStart=this._nextIndexStart,s.reservedIndexCount=i===-1?r.count:i),s.indexStart!==-1&&s.indexStart+s.reservedIndexCount>this._maxIndexCount||s.vertexStart+s.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let a;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(jr),a=this._availableGeometryIds.shift(),n[a]=s):(a=this._geometryCount,this._geometryCount++,n.push(s)),this.setGeometryAt(a,t),this._nextIndexStart=s.indexStart+s.reservedIndexCount,this._nextVertexStart=s.vertexStart+s.reservedVertexCount,a}setGeometryAt(t,e){if(t>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(e);const i=this.geometry,s=i.getIndex()!==null,n=i.getIndex(),r=e.getIndex(),o=this._geometryInfo[t];if(s&&r.count>o.reservedIndexCount||e.attributes.position.count>o.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");const a=o.vertexStart,h=o.reservedVertexCount;o.vertexCount=e.getAttribute("position").count;for(const c in i.attributes){const u=e.getAttribute(c),d=i.getAttribute(c);sf(u,d,a);const p=u.itemSize;for(let f=u.count,m=h;f<m;f++){const y=a+f;for(let g=0;g<p;g++)d.setComponent(y,g,0)}d.needsUpdate=!0,d.addUpdateRange(a*p,h*p)}if(s){const c=o.indexStart,u=o.reservedIndexCount;o.indexCount=e.getIndex().count;for(let d=0;d<r.count;d++)n.setX(c+d,a+r.getX(d));for(let d=r.count,p=u;d<p;d++)n.setX(c+d,a);n.needsUpdate=!0,n.addUpdateRange(c,o.reservedIndexCount)}return o.start=s?o.indexStart:o.vertexStart,o.count=s?o.indexCount:o.vertexCount,o.boundingBox=null,e.boundingBox!==null&&(o.boundingBox=e.boundingBox.clone()),o.boundingSphere=null,e.boundingSphere!==null&&(o.boundingSphere=e.boundingSphere.clone()),this._visibilityChanged=!0,t}deleteGeometry(t){const e=this._geometryInfo;if(t>=e.length||e[t].active===!1)return this;const i=this._instanceInfo;for(let s=0,n=i.length;s<n;s++)i[s].active&&i[s].geometryIndex===t&&this.deleteInstance(s);return e[t].active=!1,this._availableGeometryIds.push(t),this._visibilityChanged=!0,this}deleteInstance(t){return this.validateInstanceId(t),this._instanceInfo[t].active=!1,this._availableInstanceIds.push(t),this._visibilityChanged=!0,this}optimize(){let t=0,e=0;const i=this._geometryInfo,s=i.map((r,o)=>o).sort((r,o)=>i[r].vertexStart-i[o].vertexStart),n=this.geometry;for(let r=0,o=i.length;r<o;r++){const a=s[r],h=i[a];if(h.active!==!1){if(n.index!==null){if(h.indexStart!==e){const{indexStart:c,vertexStart:u,reservedIndexCount:d}=h,p=n.index,f=p.array,m=t-u;for(let y=c;y<c+d;y++)f[y]=f[y]+m;p.array.copyWithin(e,c,c+d),p.addUpdateRange(e,d),h.indexStart=e}e+=h.reservedIndexCount}if(h.vertexStart!==t){const{vertexStart:c,reservedVertexCount:u}=h,d=n.attributes;for(const p in d){const f=d[p],{array:m,itemSize:y}=f;m.copyWithin(t*y,c*y,(c+u)*y),f.addUpdateRange(t*y,u*y)}h.vertexStart=t}t+=h.reservedVertexCount,h.start=n.index?h.indexStart:h.vertexStart,this._nextIndexStart=n.index?h.indexStart+h.reservedIndexCount:0,this._nextVertexStart=h.vertexStart+h.reservedVertexCount}}return this}getBoundingBoxAt(t,e){if(t>=this._geometryCount)return null;const i=this.geometry,s=this._geometryInfo[t];if(s.boundingBox===null){const n=new dt,r=i.index,o=i.attributes.position;for(let a=s.start,h=s.start+s.count;a<h;a++){let c=a;r&&(c=r.getX(c)),n.expandByPoint(ss.fromBufferAttribute(o,c))}s.boundingBox=n}return e.copy(s.boundingBox),e}getBoundingSphereAt(t,e){if(t>=this._geometryCount)return null;const i=this.geometry,s=this._geometryInfo[t];if(s.boundingSphere===null){const n=new ct;this.getBoundingBoxAt(t,_n),_n.getCenter(n.center);const r=i.index,o=i.attributes.position;let a=0;for(let h=s.start,c=s.start+s.count;h<c;h++){let u=h;r&&(u=r.getX(u)),ss.fromBufferAttribute(o,u),a=Math.max(a,n.center.distanceToSquared(ss))}n.radius=Math.sqrt(a),s.boundingSphere=n}return e.copy(s.boundingSphere),e}setMatrixAt(t,e){this.validateInstanceId(t);const i=this._matricesTexture,s=this._matricesTexture.image.data;return e.toArray(s,t*16),i.needsUpdate=!0,this}getMatrixAt(t,e){return this.validateInstanceId(t),e.fromArray(this._matricesTexture.image.data,t*16)}setColorAt(t,e){return this.validateInstanceId(t),this._colorsTexture===null&&this._initColorsTexture(),e.toArray(this._colorsTexture.image.data,t*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(t,e){return this.validateInstanceId(t),e.fromArray(this._colorsTexture.image.data,t*4)}setVisibleAt(t,e){return this.validateInstanceId(t),this._instanceInfo[t].visible===e?this:(this._instanceInfo[t].visible=e,this._visibilityChanged=!0,this)}getVisibleAt(t){return this.validateInstanceId(t),this._instanceInfo[t].visible}setGeometryIdAt(t,e){return this.validateInstanceId(t),this.validateGeometryId(e),this._instanceInfo[t].geometryIndex=e,this}getGeometryIdAt(t){return this.validateInstanceId(t),this._instanceInfo[t].geometryIndex}getGeometryRangeAt(t,e={}){this.validateGeometryId(t);const i=this._geometryInfo[t];return e.vertexStart=i.vertexStart,e.vertexCount=i.vertexCount,e.reservedVertexCount=i.reservedVertexCount,e.indexStart=i.indexStart,e.indexCount=i.indexCount,e.reservedIndexCount=i.reservedIndexCount,e.start=i.start,e.count=i.count,e}setInstanceCount(t){const e=this._availableInstanceIds,i=this._instanceInfo;for(e.sort(jr);e[e.length-1]===i.length-1;)i.pop(),e.pop();if(t<i.length)throw new Error(`BatchedMesh: Instance ids outside the range ${t} are being used. Cannot shrink instance count.`);const s=new Int32Array(t),n=new Int32Array(t);He(this._multiDrawCounts,s),He(this._multiDrawStarts,n),this._multiDrawCounts=s,this._multiDrawStarts=n,this._maxInstanceCount=t;const r=this._indirectTexture,o=this._matricesTexture,a=this._colorsTexture;r.dispose(),this._initIndirectTexture(),He(r.image.data,this._indirectTexture.image.data),o.dispose(),this._initMatricesTexture(),He(o.image.data,this._matricesTexture.image.data),a&&(a.dispose(),this._initColorsTexture(),He(a.image.data,this._colorsTexture.image.data))}setGeometrySize(t,e){const i=[...this._geometryInfo].filter(o=>o.active);if(Math.max(...i.map(o=>o.vertexStart+o.reservedVertexCount))>t)throw new Error(`BatchedMesh: Geometry vertex values are being used outside the range ${e}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...i.map(a=>a.indexStart+a.reservedIndexCount))>e)throw new Error(`BatchedMesh: Geometry index values are being used outside the range ${e}. Cannot shrink further.`);const n=this.geometry;n.dispose(),this._maxVertexCount=t,this._maxIndexCount=e,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new U,this._initializeGeometry(n));const r=this.geometry;n.index&&He(n.index.array,r.index.array);for(const o in n.attributes)He(n.attributes[o].array,r.attributes[o].array)}raycast(t,e){const i=this._instanceInfo,s=this._geometryInfo,n=this.matrixWorld,r=this.geometry;yt.material=this.material,yt.geometry.index=r.index,yt.geometry.attributes=r.attributes,yt.geometry.boundingBox===null&&(yt.geometry.boundingBox=new dt),yt.geometry.boundingSphere===null&&(yt.geometry.boundingSphere=new ct);for(let o=0,a=i.length;o<a;o++){if(!i[o].visible||!i[o].active)continue;const h=i[o].geometryIndex,c=s[h];yt.geometry.setDrawRange(c.start,c.count),this.getMatrixAt(o,yt.matrixWorld).premultiply(n),this.getBoundingBoxAt(h,yt.geometry.boundingBox),this.getBoundingSphereAt(h,yt.geometry.boundingSphere),yt.raycast(t,vn);for(let u=0,d=vn.length;u<d;u++){const p=vn[u];p.object=this,p.batchId=o,e.push(p)}vn.length=0}yt.material=null,yt.geometry.index=null,yt.geometry.attributes={},yt.geometry.setDrawRange(0,1/0)}copy(t){return super.copy(t),this.geometry=t.geometry.clone(),this.perObjectFrustumCulled=t.perObjectFrustumCulled,this.sortObjects=t.sortObjects,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this._geometryInfo=t._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox!==null?e.boundingBox.clone():null,boundingSphere:e.boundingSphere!==null?e.boundingSphere.clone():null})),this._instanceInfo=t._instanceInfo.map(e=>({...e})),this._availableInstanceIds=t._availableInstanceIds.slice(),this._availableGeometryIds=t._availableGeometryIds.slice(),this._nextIndexStart=t._nextIndexStart,this._nextVertexStart=t._nextVertexStart,this._geometryCount=t._geometryCount,this._maxInstanceCount=t._maxInstanceCount,this._maxVertexCount=t._maxVertexCount,this._maxIndexCount=t._maxIndexCount,this._geometryInitialized=t._geometryInitialized,this._multiDrawCounts=t._multiDrawCounts.slice(),this._multiDrawStarts=t._multiDrawStarts.slice(),this._indirectTexture=t._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=t._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),this._colorsTexture!==null&&(this._colorsTexture=t._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()),this}dispose(){this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null)}onBeforeRender(t,e,i,s,n){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;const r=s.getIndex(),o=r===null?1:r.array.BYTES_PER_ELEMENT,a=this._instanceInfo,h=this._multiDrawStarts,c=this._multiDrawCounts,u=this._geometryInfo,d=this.perObjectFrustumCulled,p=this._indirectTexture,f=p.image.data,m=i.isArrayCamera?tf:ul;d&&!i.isArrayCamera&&(At.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse).multiply(this.matrixWorld),ul.setFromProjectionMatrix(At,i.coordinateSystem,i.reversedDepth));let y=0;if(this.sortObjects){At.copy(this.matrixWorld).invert(),ss.setFromMatrixPosition(i.matrixWorld).applyMatrix4(At),dl.set(0,0,-1).transformDirection(i.matrixWorld).transformDirection(At);for(let x=0,M=a.length;x<M;x++)if(a[x].visible&&a[x].active){const _=a[x].geometryIndex;this.getMatrixAt(x,At),this.getBoundingSphereAt(_,We).applyMatrix4(At);let v=!1;if(d&&(v=!m.intersectsSphere(We,i)),!v){const A=u[_],S=ef.subVectors(We.center,ss).dot(dl);Kr.push(A.start,A.count,S,x)}}const g=Kr.list,w=this.customSort;w===null?g.sort(n.transparent?Qp:$p):w.call(this,g,i);for(let x=0,M=g.length;x<M;x++){const _=g[x];h[y]=_.start*o,c[y]=_.count,f[y]=_.index,y++}Kr.reset()}else for(let g=0,w=a.length;g<w;g++)if(a[g].visible&&a[g].active){const x=a[g].geometryIndex;let M=!1;if(d&&(this.getMatrixAt(g,At),this.getBoundingSphereAt(x,We).applyMatrix4(At),M=!m.intersectsSphere(We,i)),!M){const _=u[x];h[y]=_.start*o,c[y]=_.count,f[y]=g,y++}}p.needsUpdate=!0,this._multiDrawCount=y,this._visibilityChanged=!1}onBeforeShadow(t,e,i,s,n,r){this.onBeforeRender(t,null,s,n,r)}}class gt extends pt{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new N(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Sn=new b,An=new b,pl=new L,ns=new ei,Tn=new ct,to=new b,fl=new b;class me extends G{constructor(t=new U,e=new gt){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let s=1,n=e.count;s<n;s++)Sn.fromBufferAttribute(e,s-1),An.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Sn.distanceTo(An);t.setAttribute("lineDistance",new F(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,n=t.params.Line.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Tn.copy(i.boundingSphere),Tn.applyMatrix4(s),Tn.radius+=n,t.ray.intersectsSphere(Tn)===!1)return;pl.copy(s).invert(),ns.copy(t.ray).applyMatrix4(pl);const o=n/((this.scale.x+this.scale.y+this.scale.z)/3),a=o*o,h=this.isLineSegments?2:1,c=i.index,d=i.attributes.position;if(c!==null){const p=Math.max(0,r.start),f=Math.min(c.count,r.start+r.count);for(let m=p,y=f-1;m<y;m+=h){const g=c.getX(m),w=c.getX(m+1),x=Cn(this,t,ns,a,g,w,m);x&&e.push(x)}if(this.isLineLoop){const m=c.getX(f-1),y=c.getX(p),g=Cn(this,t,ns,a,m,y,f-1);g&&e.push(g)}}else{const p=Math.max(0,r.start),f=Math.min(d.count,r.start+r.count);for(let m=p,y=f-1;m<y;m+=h){const g=Cn(this,t,ns,a,m,m+1,m);g&&e.push(g)}if(this.isLineLoop){const m=Cn(this,t,ns,a,f-1,p,f-1);m&&e.push(m)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,r=s.length;n<r;n++){const o=s[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=n}}}}}function Cn(l,t,e,i,s,n,r){const o=l.geometry.attributes.position;if(Sn.fromBufferAttribute(o,s),An.fromBufferAttribute(o,n),e.distanceSqToSegment(Sn,An,to,fl)>i)return;to.applyMatrix4(l.matrixWorld);const h=t.ray.origin.distanceTo(to);if(!(h<t.near||h>t.far))return{distance:h,point:fl.clone().applyMatrix4(l.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:l}}const ml=new b,yl=new b;class Qt extends me{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[];for(let s=0,n=e.count;s<n;s+=2)ml.fromBufferAttribute(e,s),yl.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+ml.distanceTo(yl);t.setAttribute("lineDistance",new F(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Wa extends me{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}}class ur extends pt{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new N(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const gl=new L,eo=new ei,In=new ct,zn=new b;class Ha extends G{constructor(t=new U,e=new ur){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,n=t.params.Points.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),In.copy(i.boundingSphere),In.applyMatrix4(s),In.radius+=n,t.ray.intersectsSphere(In)===!1)return;gl.copy(s).invert(),eo.copy(t.ray).applyMatrix4(gl);const o=n/((this.scale.x+this.scale.y+this.scale.z)/3),a=o*o,h=i.index,u=i.attributes.position;if(h!==null){const d=Math.max(0,r.start),p=Math.min(h.count,r.start+r.count);for(let f=d,m=p;f<m;f++){const y=h.getX(f);zn.fromBufferAttribute(u,y),xl(zn,y,a,s,t,e,this)}}else{const d=Math.max(0,r.start),p=Math.min(u.count,r.start+r.count);for(let f=d,m=p;f<m;f++)zn.fromBufferAttribute(u,f),xl(zn,f,a,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,r=s.length;n<r;n++){const o=s[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=n}}}}}function xl(l,t,e,i,s,n,r){const o=eo.distanceSqToPoint(l);if(o<e){const a=new b;eo.closestPointToPoint(l,a),a.applyMatrix4(i);const h=s.ray.origin.distanceTo(a);if(h<s.near||h>s.far)return;n.push({distance:h,distanceToRay:Math.sqrt(o),point:a,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class Ga extends it{constructor(t,e,i,s,n=Tt,r=Tt,o,a,h){super(t,e,i,s,n,r,o,a,h),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;const c=this;function u(){c.needsUpdate=!0,c._requestVideoFrameCallbackId=t.requestVideoFrameCallback(u)}"requestVideoFrameCallback"in t&&(this._requestVideoFrameCallbackId=t.requestVideoFrameCallback(u))}clone(){return new this.constructor(this.image).copy(this)}update(){const t=this.image;"requestVideoFrameCallback"in t===!1&&t.readyState>=t.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),super.dispose()}}class id extends Ga{constructor(t,e,i,s,n,r,o,a){super({},t,e,i,s,n,r,o,a),this.isVideoFrameTexture=!0}update(){}clone(){return new this.constructor().copy(this)}setFrame(t){this.image=t,this.needsUpdate=!0}}class sd extends it{constructor(t,e){super({width:t,height:e}),this.isFramebufferTexture=!0,this.magFilter=kt,this.minFilter=kt,this.generateMipmaps=!1,this.needsUpdate=!0}}class Bs extends it{constructor(t,e,i,s,n,r,o,a,h,c,u,d){super(null,r,o,a,h,c,s,n,u,d),this.isCompressedTexture=!0,this.image={width:e,height:i},this.mipmaps=t,this.flipY=!1,this.generateMipmaps=!1}}class nd extends Bs{constructor(t,e,i,s,n,r){super(t,e,i,n,r),this.isCompressedArrayTexture=!0,this.image.depth=s,this.wrapR=Vt,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class rd extends Bs{constructor(t,e,i){super(void 0,t[0].width,t[0].height,e,i,ms),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=t}}class od extends it{constructor(t,e,i,s,n,r,o,a,h){super(t,e,i,s,n,r,o,a,h),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ad extends it{constructor(t,e,i=bs,s,n,r,o=kt,a=kt,h,c=Qn,u=1){if(c!==Qn&&c!==Ho)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:u};super(d,s,n,r,o,a,c,i,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new fe(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class hd extends it{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Ns extends U{constructor(t=1,e=1,i=4,s=8,n=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:s,heightSegments:n},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),n=Math.max(1,Math.floor(n));const r=[],o=[],a=[],h=[],c=e/2,u=Math.PI/2*t,d=e,p=2*u+d,f=i*2+n,m=s+1,y=new b,g=new b;for(let w=0;w<=f;w++){let x=0,M=0,_=0,v=0;if(w<=i){const T=w/i,I=T*Math.PI/2;M=-c-t*Math.cos(I),_=t*Math.sin(I),v=-t*Math.cos(I),x=T*u}else if(w<=i+n){const T=(w-i)/n;M=-c+T*e,_=t,v=0,x=u+T*d}else{const T=(w-i-n)/i,I=T*Math.PI/2;M=c+t*Math.sin(I),_=t*Math.cos(I),v=t*Math.sin(I),x=u+d+T*u}const A=Math.max(0,Math.min(1,x/p));let S=0;w===0?S=.5/s:w===f&&(S=-.5/s);for(let T=0;T<=s;T++){const I=T/s,E=I*Math.PI*2,V=Math.sin(E),H=Math.cos(E);g.x=-_*H,g.y=M,g.z=_*V,o.push(g.x,g.y,g.z),y.set(-_*H,v,_*V),y.normalize(),a.push(y.x,y.y,y.z),h.push(I+S,A)}if(w>0){const T=(w-1)*m;for(let I=0;I<s;I++){const E=T+I,V=T+I+1,H=w*m+I,Z=w*m+I+1;r.push(E,V,H),r.push(V,Z,H)}}}this.setIndex(r),this.setAttribute("position",new F(o,3)),this.setAttribute("normal",new F(a,3)),this.setAttribute("uv",new F(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ns(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class Ls extends U{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);const n=[],r=[],o=[],a=[],h=new b,c=new C;r.push(0,0,0),o.push(0,0,1),a.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const p=i+u/e*s;h.x=t*Math.cos(p),h.y=t*Math.sin(p),r.push(h.x,h.y,h.z),o.push(0,0,1),c.x=(r[d]/t+1)/2,c.y=(r[d+1]/t+1)/2,a.push(c.x,c.y)}for(let u=1;u<=e;u++)n.push(u,u+1,0);this.setIndex(n),this.setAttribute("position",new F(r,3)),this.setAttribute("normal",new F(o,3)),this.setAttribute("uv",new F(a,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ls(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Ui extends U{constructor(t=1,e=1,i=1,s=32,n=1,r=!1,o=0,a=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:n,openEnded:r,thetaStart:o,thetaLength:a};const h=this;s=Math.floor(s),n=Math.floor(n);const c=[],u=[],d=[],p=[];let f=0;const m=[],y=i/2;let g=0;w(),r===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(c),this.setAttribute("position",new F(u,3)),this.setAttribute("normal",new F(d,3)),this.setAttribute("uv",new F(p,2));function w(){const M=new b,_=new b;let v=0;const A=(e-t)/i;for(let S=0;S<=n;S++){const T=[],I=S/n,E=I*(e-t)+t;for(let V=0;V<=s;V++){const H=V/s,Z=H*a+o,X=Math.sin(Z),at=Math.cos(Z);_.x=E*X,_.y=-I*i+y,_.z=E*at,u.push(_.x,_.y,_.z),M.set(X,A,at).normalize(),d.push(M.x,M.y,M.z),p.push(H,1-I),T.push(f++)}m.push(T)}for(let S=0;S<s;S++)for(let T=0;T<n;T++){const I=m[T][S],E=m[T+1][S],V=m[T+1][S+1],H=m[T][S+1];(t>0||T!==0)&&(c.push(I,E,H),v+=3),(e>0||T!==n-1)&&(c.push(E,V,H),v+=3)}h.addGroup(g,v,0),g+=v}function x(M){const _=f,v=new C,A=new b;let S=0;const T=M===!0?t:e,I=M===!0?1:-1;for(let V=1;V<=s;V++)u.push(0,y*I,0),d.push(0,I,0),p.push(.5,.5),f++;const E=f;for(let V=0;V<=s;V++){const Z=V/s*a+o,X=Math.cos(Z),at=Math.sin(Z);A.x=T*at,A.y=y*I,A.z=T*X,u.push(A.x,A.y,A.z),d.push(0,I,0),v.x=X*.5+.5,v.y=at*.5*I+.5,p.push(v.x,v.y),f++}for(let V=0;V<s;V++){const H=_+V,Z=E+V;M===!0?c.push(Z,Z+1,H):c.push(Z+1,Z,H),S+=3}h.addGroup(g,S,M===!0?1:2),g+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ui(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Wi extends Ui{constructor(t=1,e=1,i=32,s=1,n=!1,r=0,o=Math.PI*2){super(0,t,e,i,s,n,r,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:n,thetaStart:r,thetaLength:o}}static fromJSON(t){return new Wi(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ge extends U{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};const n=[],r=[];o(s),h(i),c(),this.setAttribute("position",new F(n,3)),this.setAttribute("normal",new F(n.slice(),3)),this.setAttribute("uv",new F(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(w){const x=new b,M=new b,_=new b;for(let v=0;v<e.length;v+=3)p(e[v+0],x),p(e[v+1],M),p(e[v+2],_),a(x,M,_,w)}function a(w,x,M,_){const v=_+1,A=[];for(let S=0;S<=v;S++){A[S]=[];const T=w.clone().lerp(M,S/v),I=x.clone().lerp(M,S/v),E=v-S;for(let V=0;V<=E;V++)V===0&&S===v?A[S][V]=T:A[S][V]=T.clone().lerp(I,V/E)}for(let S=0;S<v;S++)for(let T=0;T<2*(v-S)-1;T++){const I=Math.floor(T/2);T%2===0?(d(A[S][I+1]),d(A[S+1][I]),d(A[S][I])):(d(A[S][I+1]),d(A[S+1][I+1]),d(A[S+1][I]))}}function h(w){const x=new b;for(let M=0;M<n.length;M+=3)x.x=n[M+0],x.y=n[M+1],x.z=n[M+2],x.normalize().multiplyScalar(w),n[M+0]=x.x,n[M+1]=x.y,n[M+2]=x.z}function c(){const w=new b;for(let x=0;x<n.length;x+=3){w.x=n[x+0],w.y=n[x+1],w.z=n[x+2];const M=y(w)/2/Math.PI+.5,_=g(w)/Math.PI+.5;r.push(M,1-_)}f(),u()}function u(){for(let w=0;w<r.length;w+=6){const x=r[w+0],M=r[w+2],_=r[w+4],v=Math.max(x,M,_),A=Math.min(x,M,_);v>.9&&A<.1&&(x<.2&&(r[w+0]+=1),M<.2&&(r[w+2]+=1),_<.2&&(r[w+4]+=1))}}function d(w){n.push(w.x,w.y,w.z)}function p(w,x){const M=w*3;x.x=t[M+0],x.y=t[M+1],x.z=t[M+2]}function f(){const w=new b,x=new b,M=new b,_=new b,v=new C,A=new C,S=new C;for(let T=0,I=0;T<n.length;T+=9,I+=6){w.set(n[T+0],n[T+1],n[T+2]),x.set(n[T+3],n[T+4],n[T+5]),M.set(n[T+6],n[T+7],n[T+8]),v.set(r[I+0],r[I+1]),A.set(r[I+2],r[I+3]),S.set(r[I+4],r[I+5]),_.copy(w).add(x).add(M).divideScalar(3);const E=y(_);m(v,I+0,w,E),m(A,I+2,x,E),m(S,I+4,M,E)}}function m(w,x,M,_){_<0&&w.x===1&&(r[x]=w.x-1),M.x===0&&M.z===0&&(r[x]=_/2/Math.PI+.5)}function y(w){return Math.atan2(w.z,-w.x)}function g(w){return Math.atan2(-w.y,Math.sqrt(w.x*w.x+w.z*w.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ge(t.vertices,t.indices,t.radius,t.details)}}class Vs extends ge{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=1/i,n=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(n,r,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Vs(t.radius,t.detail)}}const Bn=new b,Fn=new b,io=new b,Rn=new vt;class qa extends U{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){const s=Math.pow(10,4),n=Math.cos(Ne*e),r=t.getIndex(),o=t.getAttribute("position"),a=r?r.count:o.count,h=[0,0,0],c=["a","b","c"],u=new Array(3),d={},p=[];for(let f=0;f<a;f+=3){r?(h[0]=r.getX(f),h[1]=r.getX(f+1),h[2]=r.getX(f+2)):(h[0]=f,h[1]=f+1,h[2]=f+2);const{a:m,b:y,c:g}=Rn;if(m.fromBufferAttribute(o,h[0]),y.fromBufferAttribute(o,h[1]),g.fromBufferAttribute(o,h[2]),Rn.getNormal(io),u[0]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,u[1]=`${Math.round(y.x*s)},${Math.round(y.y*s)},${Math.round(y.z*s)}`,u[2]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let w=0;w<3;w++){const x=(w+1)%3,M=u[w],_=u[x],v=Rn[c[w]],A=Rn[c[x]],S=`${M}_${_}`,T=`${_}_${M}`;T in d&&d[T]?(io.dot(d[T].normal)<=n&&(p.push(v.x,v.y,v.z),p.push(A.x,A.y,A.z)),d[T]=null):S in d||(d[S]={index0:h[w],index1:h[x],normal:io.clone()})}}for(const f in d)if(d[f]){const{index0:m,index1:y}=d[f];Bn.fromBufferAttribute(o,m),Fn.fromBufferAttribute(o,y),p.push(Bn.x,Bn.y,Bn.z),p.push(Fn.x,Fn.y,Fn.z)}this.setAttribute("position",new F(p,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}class Ut{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),n=0;e.push(0);for(let r=1;r<=t;r++)i=this.getPoint(r/t),n+=i.distanceTo(s),e.push(n),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const i=this.getLengths();let s=0;const n=i.length;let r;e?r=e:r=t*i[n-1];let o=0,a=n-1,h;for(;o<=a;)if(s=Math.floor(o+(a-o)/2),h=i[s]-r,h<0)o=s+1;else if(h>0)a=s-1;else{a=s;break}if(s=a,i[s]===r)return s/(n-1);const c=i[s],d=i[s+1]-c,p=(r-c)/d;return(s+p)/(n-1)}getTangent(t,e){let s=t-1e-4,n=t+1e-4;s<0&&(s=0),n>1&&(n=1);const r=this.getPoint(s),o=this.getPoint(n),a=e||(r.isVector2?new C:new b);return a.copy(o).sub(r).normalize(),a}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){const i=new b,s=[],n=[],r=[],o=new b,a=new L;for(let p=0;p<=t;p++){const f=p/t;s[p]=this.getTangentAt(f,new b)}n[0]=new b,r[0]=new b;let h=Number.MAX_VALUE;const c=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);c<=h&&(h=c,i.set(1,0,0)),u<=h&&(h=u,i.set(0,1,0)),d<=h&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),n[0].crossVectors(s[0],o),r[0].crossVectors(s[0],n[0]);for(let p=1;p<=t;p++){if(n[p]=n[p-1].clone(),r[p]=r[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();const f=Math.acos(O(s[p-1].dot(s[p]),-1,1));n[p].applyMatrix4(a.makeRotationAxis(o,f))}r[p].crossVectors(s[p],n[p])}if(e===!0){let p=Math.acos(O(n[0].dot(n[t]),-1,1));p/=t,s[0].dot(o.crossVectors(n[0],n[t]))>0&&(p=-p);for(let f=1;f<=t;f++)n[f].applyMatrix4(a.makeRotationAxis(s[f],p*f)),r[f].crossVectors(s[f],n[f])}return{tangents:s,normals:n,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Fs extends Ut{constructor(t=0,e=0,i=1,s=1,n=0,r=Math.PI*2,o=!1,a=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=n,this.aEndAngle=r,this.aClockwise=o,this.aRotation=a}getPoint(t,e=new C){const i=e,s=Math.PI*2;let n=this.aEndAngle-this.aStartAngle;const r=Math.abs(n)<Number.EPSILON;for(;n<0;)n+=s;for(;n>s;)n-=s;n<Number.EPSILON&&(r?n=0:n=s),this.aClockwise===!0&&!r&&(n===s?n=-s:n=n-s);const o=this.aStartAngle+t*n;let a=this.aX+this.xRadius*Math.cos(o),h=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const c=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=a-this.aX,p=h-this.aY;a=d*c-p*u+this.aX,h=d*u+p*c+this.aY}return i.set(a,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Ja extends Fs{constructor(t,e,i,s,n,r){super(t,e,i,i,s,n,r),this.isArcCurve=!0,this.type="ArcCurve"}}function so(){let l=0,t=0,e=0,i=0;function s(n,r,o,a){l=n,t=o,e=-3*n+3*r-2*o-a,i=2*n-2*r+o+a}return{initCatmullRom:function(n,r,o,a,h){s(r,o,h*(o-n),h*(a-r))},initNonuniformCatmullRom:function(n,r,o,a,h,c,u){let d=(r-n)/h-(o-n)/(h+c)+(o-r)/c,p=(o-r)/c-(a-r)/(c+u)+(a-o)/u;d*=c,p*=c,s(r,o,d,p)},calc:function(n){const r=n*n,o=r*n;return l+t*n+e*r+i*o}}}const En=new b,no=new so,ro=new so,oo=new so;class Xa extends Ut{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new b){const i=e,s=this.points,n=s.length,r=(n-(this.closed?0:1))*t;let o=Math.floor(r),a=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/n)+1)*n:a===0&&o===n-1&&(o=n-2,a=1);let h,c;this.closed||o>0?h=s[(o-1)%n]:(En.subVectors(s[0],s[1]).add(s[0]),h=En);const u=s[o%n],d=s[(o+1)%n];if(this.closed||o+2<n?c=s[(o+2)%n]:(En.subVectors(s[n-1],s[n-2]).add(s[n-1]),c=En),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let f=Math.pow(h.distanceToSquared(u),p),m=Math.pow(u.distanceToSquared(d),p),y=Math.pow(d.distanceToSquared(c),p);m<1e-4&&(m=1),f<1e-4&&(f=m),y<1e-4&&(y=m),no.initNonuniformCatmullRom(h.x,u.x,d.x,c.x,f,m,y),ro.initNonuniformCatmullRom(h.y,u.y,d.y,c.y,f,m,y),oo.initNonuniformCatmullRom(h.z,u.z,d.z,c.z,f,m,y)}else this.curveType==="catmullrom"&&(no.initCatmullRom(h.x,u.x,d.x,c.x,this.tension),ro.initCatmullRom(h.y,u.y,d.y,c.y,this.tension),oo.initCatmullRom(h.z,u.z,d.z,c.z,this.tension));return i.set(no.calc(a),ro.calc(a),oo.calc(a)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new b().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function bl(l,t,e,i,s){const n=(i-t)*.5,r=(s-e)*.5,o=l*l,a=l*o;return(2*e-2*i+n+r)*a+(-3*e+3*i-2*n-r)*o+n*l+e}function nf(l,t){const e=1-l;return e*e*t}function rf(l,t){return 2*(1-l)*l*t}function of(l,t){return l*l*t}function rs(l,t,e,i){return nf(l,t)+rf(l,e)+of(l,i)}function af(l,t){const e=1-l;return e*e*e*t}function hf(l,t){const e=1-l;return 3*e*e*l*t}function lf(l,t){return 3*(1-l)*l*l*t}function cf(l,t){return l*l*l*t}function os(l,t,e,i,s){return af(l,t)+hf(l,e)+lf(l,i)+cf(l,s)}class dr extends Ut{constructor(t=new C,e=new C,i=new C,s=new C){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new C){const i=e,s=this.v0,n=this.v1,r=this.v2,o=this.v3;return i.set(os(t,s.x,n.x,r.x,o.x),os(t,s.y,n.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Za extends Ut{constructor(t=new b,e=new b,i=new b,s=new b){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new b){const i=e,s=this.v0,n=this.v1,r=this.v2,o=this.v3;return i.set(os(t,s.x,n.x,r.x,o.x),os(t,s.y,n.y,r.y,o.y),os(t,s.z,n.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class pr extends Ut{constructor(t=new C,e=new C){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new C){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new C){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ya extends Ut{constructor(t=new b,e=new b){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new b){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new b){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class fr extends Ut{constructor(t=new C,e=new C,i=new C){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new C){const i=e,s=this.v0,n=this.v1,r=this.v2;return i.set(rs(t,s.x,n.x,r.x),rs(t,s.y,n.y,r.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class mr extends Ut{constructor(t=new b,e=new b,i=new b){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new b){const i=e,s=this.v0,n=this.v1,r=this.v2;return i.set(rs(t,s.x,n.x,r.x),rs(t,s.y,n.y,r.y),rs(t,s.z,n.z,r.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class yr extends Ut{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new C){const i=e,s=this.points,n=(s.length-1)*t,r=Math.floor(n),o=n-r,a=s[r===0?r:r-1],h=s[r],c=s[r>s.length-2?s.length-1:r+1],u=s[r>s.length-3?s.length-1:r+2];return i.set(bl(o,a.x,h.x,c.x,u.x),bl(o,a.y,h.y,c.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new C().fromArray(s))}return this}}var kn=Object.freeze({__proto__:null,ArcCurve:Ja,CatmullRomCurve3:Xa,CubicBezierCurve:dr,CubicBezierCurve3:Za,EllipseCurve:Fs,LineCurve:pr,LineCurve3:Ya,QuadraticBezierCurve:fr,QuadraticBezierCurve3:mr,SplineCurve:yr});class $a extends Ut{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new kn[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),s=this.getCurveLengths();let n=0;for(;n<s.length;){if(s[n]>=i){const r=s[n]-i,o=this.curves[n],a=o.getLength(),h=a===0?0:1-r/a;return o.getPointAt(h,e)}n++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let s=0,n=this.curves;s<n.length;s++){const r=n[s],o=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,a=r.getPoints(o);for(let h=0;h<a.length;h++){const c=a[h];i&&i.equals(c)||(e.push(c),i=c)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(new kn[s.type]().fromJSON(s))}return this}}class Rs extends $a{constructor(t){super(),this.type="Path",this.currentPoint=new C,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new pr(this.currentPoint.clone(),new C(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){const n=new fr(this.currentPoint.clone(),new C(t,e),new C(i,s));return this.curves.push(n),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,n,r){const o=new dr(this.currentPoint.clone(),new C(t,e),new C(i,s),new C(n,r));return this.curves.push(o),this.currentPoint.set(n,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new yr(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,n,r){const o=this.currentPoint.x,a=this.currentPoint.y;return this.absarc(t+o,e+a,i,s,n,r),this}absarc(t,e,i,s,n,r){return this.absellipse(t,e,i,i,s,n,r),this}ellipse(t,e,i,s,n,r,o,a){const h=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(t+h,e+c,i,s,n,r,o,a),this}absellipse(t,e,i,s,n,r,o,a){const h=new Fs(t,e,i,s,n,r,o,a);if(this.curves.length>0){const u=h.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(h);const c=h.getPoint(1);return this.currentPoint.copy(c),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Re extends Rs{constructor(t){super(t),this.uuid=Ft(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(new Rs().fromJSON(s))}return this}}function uf(l,t,e=2){const i=t&&t.length,s=i?t[0]*e:l.length;let n=wl(l,0,s,e,!0);const r=[];if(!n||n.next===n.prev)return r;let o,a,h;if(i&&(n=yf(l,t,n,e)),l.length>80*e){o=1/0,a=1/0;let c=-1/0,u=-1/0;for(let d=e;d<s;d+=e){const p=l[d],f=l[d+1];p<o&&(o=p),f<a&&(a=f),p>c&&(c=p),f>u&&(u=f)}h=Math.max(c-o,u-a),h=h!==0?32767/h:0}return as(n,r,e,o,a,h,0),r}function wl(l,t,e,i,s){let n;if(s===Cf(l,t,e,i)>0)for(let r=t;r<e;r+=i)n=Sl(r/i|0,l[r],l[r+1],n);else for(let r=e-i;r>=t;r-=i)n=Sl(r/i|0,l[r],l[r+1],n);return n&&Si(n,n.next)&&(cs(n),n=n.next),n}function Ge(l,t){if(!l)return l;t||(t=l);let e=l,i;do if(i=!1,!e.steiner&&(Si(e,e.next)||j(e.prev,e,e.next)===0)){if(cs(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function as(l,t,e,i,s,n,r){if(!l)return;!r&&n&&Mf(l,i,s,n);let o=l;for(;l.prev!==l.next;){const a=l.prev,h=l.next;if(n?pf(l,i,s,n):df(l)){t.push(a.i,l.i,h.i),cs(l),l=h.next,o=h.next;continue}if(l=h,l===o){r?r===1?(l=ff(Ge(l),t),as(l,t,e,i,s,n,2)):r===2&&mf(l,t,e,i,s,n):as(Ge(l),t,e,i,s,n,1);break}}}function df(l){const t=l.prev,e=l,i=l.next;if(j(t,e,i)>=0)return!1;const s=t.x,n=e.x,r=i.x,o=t.y,a=e.y,h=i.y,c=Math.min(s,n,r),u=Math.min(o,a,h),d=Math.max(s,n,r),p=Math.max(o,a,h);let f=i.next;for(;f!==t;){if(f.x>=c&&f.x<=d&&f.y>=u&&f.y<=p&&hs(s,o,n,a,r,h,f.x,f.y)&&j(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function pf(l,t,e,i){const s=l.prev,n=l,r=l.next;if(j(s,n,r)>=0)return!1;const o=s.x,a=n.x,h=r.x,c=s.y,u=n.y,d=r.y,p=Math.min(o,a,h),f=Math.min(c,u,d),m=Math.max(o,a,h),y=Math.max(c,u,d),g=ao(p,f,t,e,i),w=ao(m,y,t,e,i);let x=l.prevZ,M=l.nextZ;for(;x&&x.z>=g&&M&&M.z<=w;){if(x.x>=p&&x.x<=m&&x.y>=f&&x.y<=y&&x!==s&&x!==r&&hs(o,c,a,u,h,d,x.x,x.y)&&j(x.prev,x,x.next)>=0||(x=x.prevZ,M.x>=p&&M.x<=m&&M.y>=f&&M.y<=y&&M!==s&&M!==r&&hs(o,c,a,u,h,d,M.x,M.y)&&j(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;x&&x.z>=g;){if(x.x>=p&&x.x<=m&&x.y>=f&&x.y<=y&&x!==s&&x!==r&&hs(o,c,a,u,h,d,x.x,x.y)&&j(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;M&&M.z<=w;){if(M.x>=p&&M.x<=m&&M.y>=f&&M.y<=y&&M!==s&&M!==r&&hs(o,c,a,u,h,d,M.x,M.y)&&j(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function ff(l,t){let e=l;do{const i=e.prev,s=e.next.next;!Si(i,s)&&_l(i,e,e.next,s)&&ls(i,s)&&ls(s,i)&&(t.push(i.i,e.i,s.i),cs(e),cs(e.next),e=l=s),e=e.next}while(e!==l);return Ge(e)}function mf(l,t,e,i,s,n){let r=l;do{let o=r.next.next;for(;o!==r.prev;){if(r.i!==o.i&&Sf(r,o)){let a=vl(r,o);r=Ge(r,r.next),a=Ge(a,a.next),as(r,t,e,i,s,n,0),as(a,t,e,i,s,n,0);return}o=o.next}r=r.next}while(r!==l)}function yf(l,t,e,i){const s=[];for(let n=0,r=t.length;n<r;n++){const o=t[n]*i,a=n<r-1?t[n+1]*i:l.length,h=wl(l,o,a,i,!1);h===h.next&&(h.steiner=!0),s.push(vf(h))}s.sort(gf);for(let n=0;n<s.length;n++)e=xf(s[n],e);return e}function gf(l,t){let e=l.x-t.x;if(e===0&&(e=l.y-t.y,e===0)){const i=(l.next.y-l.y)/(l.next.x-l.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function xf(l,t){const e=bf(l,t);if(!e)return t;const i=vl(e,l);return Ge(i,i.next),Ge(e,e.next)}function bf(l,t){let e=t;const i=l.x,s=l.y;let n=-1/0,r;if(Si(l,e))return e;do{if(Si(l,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>n&&(n=u,r=e.x<e.next.x?e:e.next,u===i))return r}e=e.next}while(e!==t);if(!r)return null;const o=r,a=r.x,h=r.y;let c=1/0;e=r;do{if(i>=e.x&&e.x>=a&&i!==e.x&&Ml(s<h?i:n,s,a,h,s<h?n:i,s,e.x,e.y)){const u=Math.abs(s-e.y)/(i-e.x);ls(e,l)&&(u<c||u===c&&(e.x>r.x||e.x===r.x&&wf(r,e)))&&(r=e,c=u)}e=e.next}while(e!==o);return r}function wf(l,t){return j(l.prev,l,t.prev)<0&&j(t.next,l,l.next)<0}function Mf(l,t,e,i){let s=l;do s.z===0&&(s.z=ao(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==l);s.prevZ.nextZ=null,s.prevZ=null,_f(s)}function _f(l){let t,e=1;do{let i=l,s;l=null;let n=null;for(t=0;i;){t++;let r=i,o=0;for(let h=0;h<e&&(o++,r=r.nextZ,!!r);h++);let a=e;for(;o>0||a>0&&r;)o!==0&&(a===0||!r||i.z<=r.z)?(s=i,i=i.nextZ,o--):(s=r,r=r.nextZ,a--),n?n.nextZ=s:l=s,s.prevZ=n,n=s;i=r}n.nextZ=null,e*=2}while(t>1);return l}function ao(l,t,e,i,s){return l=(l-e)*s|0,t=(t-i)*s|0,l=(l|l<<8)&16711935,l=(l|l<<4)&252645135,l=(l|l<<2)&858993459,l=(l|l<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,l|t<<1}function vf(l){let t=l,e=l;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==l);return e}function Ml(l,t,e,i,s,n,r,o){return(s-r)*(t-o)>=(l-r)*(n-o)&&(l-r)*(i-o)>=(e-r)*(t-o)&&(e-r)*(n-o)>=(s-r)*(i-o)}function hs(l,t,e,i,s,n,r,o){return!(l===r&&t===o)&&Ml(l,t,e,i,s,n,r,o)}function Sf(l,t){return l.next.i!==t.i&&l.prev.i!==t.i&&!Af(l,t)&&(ls(l,t)&&ls(t,l)&&Tf(l,t)&&(j(l.prev,l,t.prev)||j(l,t.prev,t))||Si(l,t)&&j(l.prev,l,l.next)>0&&j(t.prev,t,t.next)>0)}function j(l,t,e){return(t.y-l.y)*(e.x-t.x)-(t.x-l.x)*(e.y-t.y)}function Si(l,t){return l.x===t.x&&l.y===t.y}function _l(l,t,e,i){const s=On(j(l,t,e)),n=On(j(l,t,i)),r=On(j(e,i,l)),o=On(j(e,i,t));return!!(s!==n&&r!==o||s===0&&Pn(l,e,t)||n===0&&Pn(l,i,t)||r===0&&Pn(e,l,i)||o===0&&Pn(e,t,i))}function Pn(l,t,e){return t.x<=Math.max(l.x,e.x)&&t.x>=Math.min(l.x,e.x)&&t.y<=Math.max(l.y,e.y)&&t.y>=Math.min(l.y,e.y)}function On(l){return l>0?1:l<0?-1:0}function Af(l,t){let e=l;do{if(e.i!==l.i&&e.next.i!==l.i&&e.i!==t.i&&e.next.i!==t.i&&_l(e,e.next,l,t))return!0;e=e.next}while(e!==l);return!1}function ls(l,t){return j(l.prev,l,l.next)<0?j(l,t,l.next)>=0&&j(l,l.prev,t)>=0:j(l,t,l.prev)<0||j(l,l.next,t)<0}function Tf(l,t){let e=l,i=!1;const s=(l.x+t.x)/2,n=(l.y+t.y)/2;do e.y>n!=e.next.y>n&&e.next.y!==e.y&&s<(e.next.x-e.x)*(n-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==l);return i}function vl(l,t){const e=ho(l.i,l.x,l.y),i=ho(t.i,t.x,t.y),s=l.next,n=t.prev;return l.next=t,t.prev=l,e.next=s,s.prev=e,i.next=e,e.prev=i,n.next=i,i.prev=n,i}function Sl(l,t,e,i){const s=ho(l,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function cs(l){l.next.prev=l.prev,l.prev.next=l.next,l.prevZ&&(l.prevZ.nextZ=l.nextZ),l.nextZ&&(l.nextZ.prevZ=l.prevZ)}function ho(l,t,e){return{i:l,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Cf(l,t,e,i){let s=0;for(let n=t,r=e-i;n<e;n+=i)s+=(l[r]-l[n])*(l[n+1]+l[r+1]),r=n;return s}class If{static triangulate(t,e,i=2){return uf(t,e,i)}}class Gt{static area(t){const e=t.length;let i=0;for(let s=e-1,n=0;n<e;s=n++)i+=t[s].x*t[n].y-t[n].x*t[s].y;return i*.5}static isClockWise(t){return Gt.area(t)<0}static triangulateShape(t,e){const i=[],s=[],n=[];Al(t),Tl(i,t);let r=t.length;e.forEach(Al);for(let a=0;a<e.length;a++)s.push(r),r+=e[a].length,Tl(i,e[a]);const o=If.triangulate(i,s);for(let a=0;a<o.length;a+=3)n.push(o.slice(a,a+3));return n}}function Al(l){const t=l.length;t>2&&l[t-1].equals(l[0])&&l.pop()}function Tl(l,t){for(let e=0;e<t.length;e++)l.push(t[e].x),l.push(t[e].y)}class Ds extends U{constructor(t=new Re([new C(.5,.5),new C(-.5,.5),new C(-.5,-.5),new C(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const i=this,s=[],n=[];for(let o=0,a=t.length;o<a;o++){const h=t[o];r(h)}this.setAttribute("position",new F(s,3)),this.setAttribute("uv",new F(n,2)),this.computeVertexNormals();function r(o){const a=[],h=e.curveSegments!==void 0?e.curveSegments:12,c=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,f=e.bevelSize!==void 0?e.bevelSize:p-.1,m=e.bevelOffset!==void 0?e.bevelOffset:0,y=e.bevelSegments!==void 0?e.bevelSegments:3;const g=e.extrudePath,w=e.UVGenerator!==void 0?e.UVGenerator:zf;let x,M=!1,_,v,A,S;g&&(x=g.getSpacedPoints(c),M=!0,d=!1,_=g.computeFrenetFrames(c,!1),v=new b,A=new b,S=new b),d||(y=0,p=0,f=0,m=0);const T=o.extractPoints(h);let I=T.shape;const E=T.holes;if(!Gt.isClockWise(I)){I=I.reverse();for(let z=0,B=E.length;z<B;z++){const R=E[z];Gt.isClockWise(R)&&(E[z]=R.reverse())}}function H(z){const R=10000000000000001e-36;let P=z[0];for(let k=1;k<=z.length;k++){const J=k%z.length,W=z[J],$=W.x-P.x,Q=W.y-P.y,ht=$*$+Q*Q,zt=Math.max(Math.abs(W.x),Math.abs(W.y),Math.abs(P.x),Math.abs(P.y)),Oe=R*zt*zt;if(ht<=Oe){z.splice(J,1),k--;continue}P=W}}H(I),E.forEach(H);const Z=E.length,X=I;for(let z=0;z<Z;z++){const B=E[z];I=I.concat(B)}function at(z,B,R){return B||console.error("THREE.ExtrudeGeometry: vec does not exist"),z.clone().addScaledVector(B,R)}const ut=I.length;function qt(z,B,R){let P,k,J;const W=z.x-B.x,$=z.y-B.y,Q=R.x-z.x,ht=R.y-z.y,zt=W*W+$*$,Oe=W*ht-$*Q;if(Math.abs(Oe)>Number.EPSILON){const Bt=Math.sqrt(zt),zh=Math.sqrt(Q*Q+ht*ht),Bh=B.x-$/Bt,Fh=B.y+W/Bt,tp=R.x-ht/zh,ep=R.y+Q/zh,Rh=((tp-Bh)*ht-(ep-Fh)*Q)/(W*ht-$*Q);P=Bh+W*Rh-z.x,k=Fh+$*Rh-z.y;const Eh=P*P+k*k;if(Eh<=2)return new C(P,k);J=Math.sqrt(Eh/2)}else{let Bt=!1;W>Number.EPSILON?Q>Number.EPSILON&&(Bt=!0):W<-Number.EPSILON?Q<-Number.EPSILON&&(Bt=!0):Math.sign($)===Math.sign(ht)&&(Bt=!0),Bt?(P=-$,k=W,J=Math.sqrt(zt)):(P=W,k=$,J=Math.sqrt(zt/2))}return new C(P/J,k/J)}const K=[];for(let z=0,B=X.length,R=B-1,P=z+1;z<B;z++,R++,P++)R===B&&(R=0),P===B&&(P=0),K[z]=qt(X[z],X[R],X[P]);const nt=[];let tt,Jt=K.concat();for(let z=0,B=Z;z<B;z++){const R=E[z];tt=[];for(let P=0,k=R.length,J=k-1,W=P+1;P<k;P++,J++,W++)J===k&&(J=0),W===k&&(W=0),tt[P]=qt(R[P],R[J],R[W]);nt.push(tt),Jt=Jt.concat(tt)}let Nt;if(y===0)Nt=Gt.triangulateShape(X,E);else{const z=[],B=[];for(let R=0;R<y;R++){const P=R/y,k=p*Math.cos(P*Math.PI/2),J=f*Math.sin(P*Math.PI/2)+m;for(let W=0,$=X.length;W<$;W++){const Q=at(X[W],K[W],J);se(Q.x,Q.y,-k),P===0&&z.push(Q)}for(let W=0,$=Z;W<$;W++){const Q=E[W];tt=nt[W];const ht=[];for(let zt=0,Oe=Q.length;zt<Oe;zt++){const Bt=at(Q[zt],tt[zt],J);se(Bt.x,Bt.y,-k),P===0&&ht.push(Bt)}P===0&&B.push(ht)}}Nt=Gt.triangulateShape(z,B)}const ni=Nt.length,qi=f+m;for(let z=0;z<ut;z++){const B=d?at(I[z],Jt[z],qi):I[z];M?(A.copy(_.normals[0]).multiplyScalar(B.x),v.copy(_.binormals[0]).multiplyScalar(B.y),S.copy(x[0]).add(A).add(v),se(S.x,S.y,S.z)):se(B.x,B.y,0)}for(let z=1;z<=c;z++)for(let B=0;B<ut;B++){const R=d?at(I[B],Jt[B],qi):I[B];M?(A.copy(_.normals[z]).multiplyScalar(R.x),v.copy(_.binormals[z]).multiplyScalar(R.y),S.copy(x[z]).add(A).add(v),se(S.x,S.y,S.z)):se(R.x,R.y,u/c*z)}for(let z=y-1;z>=0;z--){const B=z/y,R=p*Math.cos(B*Math.PI/2),P=f*Math.sin(B*Math.PI/2)+m;for(let k=0,J=X.length;k<J;k++){const W=at(X[k],K[k],P);se(W.x,W.y,u+R)}for(let k=0,J=E.length;k<J;k++){const W=E[k];tt=nt[k];for(let $=0,Q=W.length;$<Q;$++){const ht=at(W[$],tt[$],P);M?se(ht.x,ht.y+x[c-1].y,x[c-1].x+R):se(ht.x,ht.y,u+R)}}}Qd(),jd();function Qd(){const z=s.length/3;if(d){let B=0,R=ut*B;for(let P=0;P<ni;P++){const k=Nt[P];Qs(k[2]+R,k[1]+R,k[0]+R)}B=c+y*2,R=ut*B;for(let P=0;P<ni;P++){const k=Nt[P];Qs(k[0]+R,k[1]+R,k[2]+R)}}else{for(let B=0;B<ni;B++){const R=Nt[B];Qs(R[2],R[1],R[0])}for(let B=0;B<ni;B++){const R=Nt[B];Qs(R[0]+ut*c,R[1]+ut*c,R[2]+ut*c)}}i.addGroup(z,s.length/3-z,0)}function jd(){const z=s.length/3;let B=0;Ih(X,B),B+=X.length;for(let R=0,P=E.length;R<P;R++){const k=E[R];Ih(k,B),B+=k.length}i.addGroup(z,s.length/3-z,1)}function Ih(z,B){let R=z.length;for(;--R>=0;){const P=R;let k=R-1;k<0&&(k=z.length-1);for(let J=0,W=c+y*2;J<W;J++){const $=ut*J,Q=ut*(J+1),ht=B+P+$,zt=B+k+$,Oe=B+k+Q,Bt=B+P+Q;Kd(ht,zt,Oe,Bt)}}}function se(z,B,R){a.push(z),a.push(B),a.push(R)}function Qs(z,B,R){ne(z),ne(B),ne(R);const P=s.length/3,k=w.generateTopUV(i,s,P-3,P-2,P-1);re(k[0]),re(k[1]),re(k[2])}function Kd(z,B,R,P){ne(z),ne(B),ne(P),ne(B),ne(R),ne(P);const k=s.length/3,J=w.generateSideWallUV(i,s,k-6,k-3,k-2,k-1);re(J[0]),re(J[1]),re(J[3]),re(J[1]),re(J[2]),re(J[3])}function ne(z){s.push(a[z*3+0]),s.push(a[z*3+1]),s.push(a[z*3+2])}function re(z){n.push(z.x),n.push(z.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Bf(e,i,t)}static fromJSON(t,e){const i=[];for(let n=0,r=t.shapes.length;n<r;n++){const o=e[t.shapes[n]];i.push(o)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new kn[s.type]().fromJSON(s)),new Ds(i,t.options)}}const zf={generateTopUV:function(l,t,e,i,s){const n=t[e*3],r=t[e*3+1],o=t[i*3],a=t[i*3+1],h=t[s*3],c=t[s*3+1];return[new C(n,r),new C(o,a),new C(h,c)]},generateSideWallUV:function(l,t,e,i,s,n){const r=t[e*3],o=t[e*3+1],a=t[e*3+2],h=t[i*3],c=t[i*3+1],u=t[i*3+2],d=t[s*3],p=t[s*3+1],f=t[s*3+2],m=t[n*3],y=t[n*3+1],g=t[n*3+2];return Math.abs(o-c)<Math.abs(r-h)?[new C(r,1-a),new C(h,1-u),new C(d,1-f),new C(m,1-g)]:[new C(o,1-a),new C(c,1-u),new C(p,1-f),new C(y,1-g)]}};function Bf(l,t,e){if(e.shapes=[],Array.isArray(l))for(let i=0,s=l.length;i<s;i++){const n=l[i];e.shapes.push(n.uuid)}else e.shapes.push(l.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Us extends ge{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],n=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,n,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Us(t.radius,t.detail)}}class Ws extends U{constructor(t=[new C(0,-.5),new C(.5,0),new C(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=O(s,0,Math.PI*2);const n=[],r=[],o=[],a=[],h=[],c=1/e,u=new b,d=new C,p=new b,f=new b,m=new b;let y=0,g=0;for(let w=0;w<=t.length-1;w++)switch(w){case 0:y=t[w+1].x-t[w].x,g=t[w+1].y-t[w].y,p.x=g*1,p.y=-y,p.z=g*0,m.copy(p),p.normalize(),a.push(p.x,p.y,p.z);break;case t.length-1:a.push(m.x,m.y,m.z);break;default:y=t[w+1].x-t[w].x,g=t[w+1].y-t[w].y,p.x=g*1,p.y=-y,p.z=g*0,f.copy(p),p.x+=m.x,p.y+=m.y,p.z+=m.z,p.normalize(),a.push(p.x,p.y,p.z),m.copy(f)}for(let w=0;w<=e;w++){const x=i+w*c*s,M=Math.sin(x),_=Math.cos(x);for(let v=0;v<=t.length-1;v++){u.x=t[v].x*M,u.y=t[v].y,u.z=t[v].x*_,r.push(u.x,u.y,u.z),d.x=w/e,d.y=v/(t.length-1),o.push(d.x,d.y);const A=a[3*v+0]*M,S=a[3*v+1],T=a[3*v+0]*_;h.push(A,S,T)}}for(let w=0;w<e;w++)for(let x=0;x<t.length-1;x++){const M=x+w*t.length,_=M,v=M+t.length,A=M+t.length+1,S=M+1;n.push(_,v,S),n.push(A,S,v)}this.setIndex(n),this.setAttribute("position",new F(r,3)),this.setAttribute("uv",new F(o,2)),this.setAttribute("normal",new F(h,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ws(t.points,t.segments,t.phiStart,t.phiLength)}}class Hi extends ge{constructor(t=1,e=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Hi(t.radius,t.detail)}}class Hs extends U{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const n=t/2,r=e/2,o=Math.floor(i),a=Math.floor(s),h=o+1,c=a+1,u=t/o,d=e/a,p=[],f=[],m=[],y=[];for(let g=0;g<c;g++){const w=g*d-r;for(let x=0;x<h;x++){const M=x*u-n;f.push(M,-w,0),m.push(0,0,1),y.push(x/o),y.push(1-g/a)}}for(let g=0;g<a;g++)for(let w=0;w<o;w++){const x=w+h*g,M=w+h*(g+1),_=w+1+h*(g+1),v=w+1+h*g;p.push(x,M,v),p.push(M,_,v)}this.setIndex(p),this.setAttribute("position",new F(f,3)),this.setAttribute("normal",new F(m,3)),this.setAttribute("uv",new F(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Hs(t.width,t.height,t.widthSegments,t.heightSegments)}}class Gs extends U{constructor(t=.5,e=1,i=32,s=1,n=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:n,thetaLength:r},i=Math.max(3,i),s=Math.max(1,s);const o=[],a=[],h=[],c=[];let u=t;const d=(e-t)/s,p=new b,f=new C;for(let m=0;m<=s;m++){for(let y=0;y<=i;y++){const g=n+y/i*r;p.x=u*Math.cos(g),p.y=u*Math.sin(g),a.push(p.x,p.y,p.z),h.push(0,0,1),f.x=(p.x/e+1)/2,f.y=(p.y/e+1)/2,c.push(f.x,f.y)}u+=d}for(let m=0;m<s;m++){const y=m*(i+1);for(let g=0;g<i;g++){const w=g+y,x=w,M=w+i+1,_=w+i+2,v=w+1;o.push(x,M,v),o.push(M,_,v)}}this.setIndex(o),this.setAttribute("position",new F(a,3)),this.setAttribute("normal",new F(h,3)),this.setAttribute("uv",new F(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gs(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class qs extends U{constructor(t=new Re([new C(0,.5),new C(-.5,-.5),new C(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const i=[],s=[],n=[],r=[];let o=0,a=0;if(Array.isArray(t)===!1)h(t);else for(let c=0;c<t.length;c++)h(t[c]),this.addGroup(o,a,c),o+=a,a=0;this.setIndex(i),this.setAttribute("position",new F(s,3)),this.setAttribute("normal",new F(n,3)),this.setAttribute("uv",new F(r,2));function h(c){const u=s.length/3,d=c.extractPoints(e);let p=d.shape;const f=d.holes;Gt.isClockWise(p)===!1&&(p=p.reverse());for(let y=0,g=f.length;y<g;y++){const w=f[y];Gt.isClockWise(w)===!0&&(f[y]=w.reverse())}const m=Gt.triangulateShape(p,f);for(let y=0,g=f.length;y<g;y++){const w=f[y];p=p.concat(w)}for(let y=0,g=p.length;y<g;y++){const w=p[y];s.push(w.x,w.y,0),n.push(0,0,1),r.push(w.x,w.y)}for(let y=0,g=m.length;y<g;y++){const w=m[y],x=w[0]+u,M=w[1]+u,_=w[2]+u;i.push(x,M,_),a+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return Ff(e,t)}static fromJSON(t,e){const i=[];for(let s=0,n=t.shapes.length;s<n;s++){const r=e[t.shapes[s]];i.push(r)}return new qs(i,t.curveSegments)}}function Ff(l,t){if(t.shapes=[],Array.isArray(l))for(let e=0,i=l.length;e<i;e++){const s=l[e];t.shapes.push(s.uuid)}else t.shapes.push(l.uuid);return t}class Gi extends U{constructor(t=1,e=32,i=16,s=0,n=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:n,thetaStart:r,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const a=Math.min(r+o,Math.PI);let h=0;const c=[],u=new b,d=new b,p=[],f=[],m=[],y=[];for(let g=0;g<=i;g++){const w=[],x=g/i;let M=0;g===0&&r===0?M=.5/e:g===i&&a===Math.PI&&(M=-.5/e);for(let _=0;_<=e;_++){const v=_/e;u.x=-t*Math.cos(s+v*n)*Math.sin(r+x*o),u.y=t*Math.cos(r+x*o),u.z=t*Math.sin(s+v*n)*Math.sin(r+x*o),f.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),y.push(v+M,1-x),w.push(h++)}c.push(w)}for(let g=0;g<i;g++)for(let w=0;w<e;w++){const x=c[g][w+1],M=c[g][w],_=c[g+1][w],v=c[g+1][w+1];(g!==0||r>0)&&p.push(x,M,v),(g!==i-1||a<Math.PI)&&p.push(M,_,v)}this.setIndex(p),this.setAttribute("position",new F(f,3)),this.setAttribute("normal",new F(m,3)),this.setAttribute("uv",new F(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gi(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Js extends ge{constructor(t=1,e=0){const i=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],s=[2,1,0,0,3,2,1,3,0,2,3,1];super(i,s,t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Js(t.radius,t.detail)}}class Xs extends U{constructor(t=1,e=.4,i=12,s=48,n=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:n},i=Math.floor(i),s=Math.floor(s);const r=[],o=[],a=[],h=[],c=new b,u=new b,d=new b;for(let p=0;p<=i;p++)for(let f=0;f<=s;f++){const m=f/s*n,y=p/i*Math.PI*2;u.x=(t+e*Math.cos(y))*Math.cos(m),u.y=(t+e*Math.cos(y))*Math.sin(m),u.z=e*Math.sin(y),o.push(u.x,u.y,u.z),c.x=t*Math.cos(m),c.y=t*Math.sin(m),d.subVectors(u,c).normalize(),a.push(d.x,d.y,d.z),h.push(f/s),h.push(p/i)}for(let p=1;p<=i;p++)for(let f=1;f<=s;f++){const m=(s+1)*p+f-1,y=(s+1)*(p-1)+f-1,g=(s+1)*(p-1)+f,w=(s+1)*p+f;r.push(m,y,w),r.push(y,g,w)}this.setIndex(r),this.setAttribute("position",new F(o,3)),this.setAttribute("normal",new F(a,3)),this.setAttribute("uv",new F(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xs(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Zs extends U{constructor(t=1,e=.4,i=64,s=8,n=2,r=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:e,tubularSegments:i,radialSegments:s,p:n,q:r},i=Math.floor(i),s=Math.floor(s);const o=[],a=[],h=[],c=[],u=new b,d=new b,p=new b,f=new b,m=new b,y=new b,g=new b;for(let x=0;x<=i;++x){const M=x/i*n*Math.PI*2;w(M,n,r,t,p),w(M+.01,n,r,t,f),y.subVectors(f,p),g.addVectors(f,p),m.crossVectors(y,g),g.crossVectors(m,y),m.normalize(),g.normalize();for(let _=0;_<=s;++_){const v=_/s*Math.PI*2,A=-e*Math.cos(v),S=e*Math.sin(v);u.x=p.x+(A*g.x+S*m.x),u.y=p.y+(A*g.y+S*m.y),u.z=p.z+(A*g.z+S*m.z),a.push(u.x,u.y,u.z),d.subVectors(u,p).normalize(),h.push(d.x,d.y,d.z),c.push(x/i),c.push(_/s)}}for(let x=1;x<=i;x++)for(let M=1;M<=s;M++){const _=(s+1)*(x-1)+(M-1),v=(s+1)*x+(M-1),A=(s+1)*x+M,S=(s+1)*(x-1)+M;o.push(_,v,S),o.push(v,A,S)}this.setIndex(o),this.setAttribute("position",new F(a,3)),this.setAttribute("normal",new F(h,3)),this.setAttribute("uv",new F(c,2));function w(x,M,_,v,A){const S=Math.cos(x),T=Math.sin(x),I=_/M*x,E=Math.cos(I);A.x=v*(2+E)*.5*S,A.y=v*(2+E)*T*.5,A.z=v*Math.sin(I)*.5}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Zs(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}}class Ys extends U{constructor(t=new mr(new b(-1,-1,0),new b(-1,1,0),new b(1,1,0)),e=64,i=1,s=8,n=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:n};const r=t.computeFrenetFrames(e,n);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;const o=new b,a=new b,h=new C;let c=new b;const u=[],d=[],p=[],f=[];m(),this.setIndex(f),this.setAttribute("position",new F(u,3)),this.setAttribute("normal",new F(d,3)),this.setAttribute("uv",new F(p,2));function m(){for(let x=0;x<e;x++)y(x);y(n===!1?e:0),w(),g()}function y(x){c=t.getPointAt(x/e,c);const M=r.normals[x],_=r.binormals[x];for(let v=0;v<=s;v++){const A=v/s*Math.PI*2,S=Math.sin(A),T=-Math.cos(A);a.x=T*M.x+S*_.x,a.y=T*M.y+S*_.y,a.z=T*M.z+S*_.z,a.normalize(),d.push(a.x,a.y,a.z),o.x=c.x+i*a.x,o.y=c.y+i*a.y,o.z=c.z+i*a.z,u.push(o.x,o.y,o.z)}}function g(){for(let x=1;x<=e;x++)for(let M=1;M<=s;M++){const _=(s+1)*(x-1)+(M-1),v=(s+1)*x+(M-1),A=(s+1)*x+M,S=(s+1)*(x-1)+M;f.push(_,v,S),f.push(v,A,S)}}function w(){for(let x=0;x<=e;x++)for(let M=0;M<=s;M++)h.x=x/e,h.y=M/s,p.push(h.x,h.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Ys(new kn[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class Qa extends U{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){const e=[],i=new Set,s=new b,n=new b;if(t.index!==null){const r=t.attributes.position,o=t.index;let a=t.groups;a.length===0&&(a=[{start:0,count:o.count,materialIndex:0}]);for(let h=0,c=a.length;h<c;++h){const u=a[h],d=u.start,p=u.count;for(let f=d,m=d+p;f<m;f+=3)for(let y=0;y<3;y++){const g=o.getX(f+y),w=o.getX(f+(y+1)%3);s.fromBufferAttribute(r,g),n.fromBufferAttribute(r,w),Cl(s,n,i)===!0&&(e.push(s.x,s.y,s.z),e.push(n.x,n.y,n.z))}}}else{const r=t.attributes.position;for(let o=0,a=r.count/3;o<a;o++)for(let h=0;h<3;h++){const c=3*o+h,u=3*o+(h+1)%3;s.fromBufferAttribute(r,c),n.fromBufferAttribute(r,u),Cl(s,n,i)===!0&&(e.push(s.x,s.y,s.z),e.push(n.x,n.y,n.z))}}this.setAttribute("position",new F(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}function Cl(l,t,e){const i=`${l.x},${l.y},${l.z}-${t.x},${t.y},${t.z}`,s=`${t.x},${t.y},${t.z}-${l.x},${l.y},${l.z}`;return e.has(i)===!0||e.has(s)===!0?!1:(e.add(i),e.add(s),!0)}var Il=Object.freeze({__proto__:null,BoxGeometry:Di,CapsuleGeometry:Ns,CircleGeometry:Ls,ConeGeometry:Wi,CylinderGeometry:Ui,DodecahedronGeometry:Vs,EdgesGeometry:qa,ExtrudeGeometry:Ds,IcosahedronGeometry:Us,LatheGeometry:Ws,OctahedronGeometry:Hi,PlaneGeometry:Hs,PolyhedronGeometry:ge,RingGeometry:Gs,ShapeGeometry:qs,SphereGeometry:Gi,TetrahedronGeometry:Js,TorusGeometry:Xs,TorusKnotGeometry:Zs,TubeGeometry:Ys,WireframeGeometry:Qa});class ja extends pt{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new N(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}}class Ka extends As{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class gr extends pt{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new N(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new N(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ie,this.normalScale=new C(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ht,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class th extends gr{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new C(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return O(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new N(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new N(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new N(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class eh extends pt{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new N(16777215),this.specular=new N(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new N(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ie,this.normalScale=new C(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ht,this.combine=ps,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ih extends pt{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new N(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new N(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ie,this.normalScale=new C(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}class sh extends pt{constructor(t){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ie,this.normalScale=new C(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}}class nh extends pt{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new N(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new N(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ie,this.normalScale=new C(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ht,this.combine=ps,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class rh extends pt{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ia,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class oh extends pt{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class ah extends pt{constructor(t){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new N(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ie,this.normalScale=new C(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={MATCAP:""},this.color.copy(t.color),this.matcap=t.matcap,this.map=t.map,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.flatShading=t.flatShading,this.fog=t.fog,this}}class hh extends gt{constructor(t){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(t)}copy(t){return super.copy(t),this.scale=t.scale,this.dashSize=t.dashSize,this.gapSize=t.gapSize,this}}function qe(l,t){return!l||l.constructor===t?l:typeof t.BYTES_PER_ELEMENT=="number"?new t(l):Array.prototype.slice.call(l)}function zl(l){return ArrayBuffer.isView(l)&&!(l instanceof DataView)}function Bl(l){function t(s,n){return l[s]-l[n]}const e=l.length,i=new Array(e);for(let s=0;s!==e;++s)i[s]=s;return i.sort(t),i}function lo(l,t,e){const i=l.length,s=new l.constructor(i);for(let n=0,r=0;r!==i;++n){const o=e[n]*t;for(let a=0;a!==t;++a)s[r++]=l[o+a]}return s}function co(l,t,e,i){let s=1,n=l[0];for(;n!==void 0&&n[i]===void 0;)n=l[s++];if(n===void 0)return;let r=n[i];if(r!==void 0)if(Array.isArray(r))do r=n[i],r!==void 0&&(t.push(n.time),e.push(...r)),n=l[s++];while(n!==void 0);else if(r.toArray!==void 0)do r=n[i],r!==void 0&&(t.push(n.time),r.toArray(e,e.length)),n=l[s++];while(n!==void 0);else do r=n[i],r!==void 0&&(t.push(n.time),e.push(r)),n=l[s++];while(n!==void 0)}function Rf(l,t,e,i,s=30){const n=l.clone();n.name=t;const r=[];for(let a=0;a<n.tracks.length;++a){const h=n.tracks[a],c=h.getValueSize(),u=[],d=[];for(let p=0;p<h.times.length;++p){const f=h.times[p]*s;if(!(f<e||f>=i)){u.push(h.times[p]);for(let m=0;m<c;++m)d.push(h.values[p*c+m])}}u.length!==0&&(h.times=qe(u,h.times.constructor),h.values=qe(d,h.values.constructor),r.push(h))}n.tracks=r;let o=1/0;for(let a=0;a<n.tracks.length;++a)o>n.tracks[a].times[0]&&(o=n.tracks[a].times[0]);for(let a=0;a<n.tracks.length;++a)n.tracks[a].shift(-1*o);return n.resetDuration(),n}function Ef(l,t=0,e=l,i=30){i<=0&&(i=30);const s=e.tracks.length,n=t/i;for(let r=0;r<s;++r){const o=e.tracks[r],a=o.ValueTypeName;if(a==="bool"||a==="string")continue;const h=l.tracks.find(function(g){return g.name===o.name&&g.ValueTypeName===a});if(h===void 0)continue;let c=0;const u=o.getValueSize();o.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(c=u/3);let d=0;const p=h.getValueSize();h.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(d=p/3);const f=o.times.length-1;let m;if(n<=o.times[0]){const g=c,w=u-c;m=o.values.slice(g,w)}else if(n>=o.times[f]){const g=f*u+c,w=g+u-c;m=o.values.slice(g,w)}else{const g=o.createInterpolant(),w=c,x=u-c;g.evaluate(n),m=g.resultBuffer.slice(w,x)}a==="quaternion"&&new wt().fromArray(m).normalize().conjugate().toArray(m);const y=h.times.length;for(let g=0;g<y;++g){const w=g*p+d;if(a==="quaternion")wt.multiplyQuaternionsFlat(h.values,w,m,0,h.values,w);else{const x=p-d*2;for(let M=0;M<x;++M)h.values[w+M]-=m[M]}}}return l.blendMode=tr,l}class ld{static convertArray(t,e){return qe(t,e)}static isTypedArray(t){return zl(t)}static getKeyframeOrder(t){return Bl(t)}static sortedArray(t,e,i){return lo(t,e,i)}static flattenJSON(t,e,i,s){co(t,e,i,s)}static subclip(t,e,i,s,n=30){return Rf(t,e,i,s,n)}static makeClipAdditive(t,e=0,i=t,s=30){return Ef(t,e,i,s)}}class ki{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){const e=this.parameterPositions;let i=this._cachedIndex,s=e[i],n=e[i-1];t:{e:{let r;i:{s:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<n)break s;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(n=s,s=e[++i],t<s)break e}r=e.length;break i}if(!(t>=n)){const o=e[1];t<o&&(i=2,n=o);for(let a=i-2;;){if(n===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===a)break;if(s=n,n=e[--i-1],t>=n)break e}r=i,i=0;break i}break t}for(;i<r;){const o=i+r>>>1;t<e[o]?r=o:i=o+1}if(s=e[i],n=e[i-1],n===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,n,s)}return this.interpolate_(i,n,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){const e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,n=t*s;for(let r=0;r!==s;++r)e[r]=i[n+r];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class lh extends ki{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Te,endingEnd:Te}}intervalChanged_(t,e,i){const s=this.parameterPositions;let n=t-2,r=t+1,o=s[n],a=s[r];if(o===void 0)switch(this.getSettings_().endingStart){case Ce:n=t,o=2*e-i;break;case Bi:n=s.length-2,o=e+s[n]-s[n+1];break;default:n=t,o=i}if(a===void 0)switch(this.getSettings_().endingEnd){case Ce:r=t,a=2*i-e;break;case Bi:r=1,a=i+s[1]-s[0];break;default:r=t-1,a=e}const h=(i-e)*.5,c=this.valueSize;this._weightPrev=h/(e-o),this._weightNext=h/(a-i),this._offsetPrev=n*c,this._offsetNext=r*c}interpolate_(t,e,i,s){const n=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=t*o,h=a-o,c=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,f=(i-e)/(s-e),m=f*f,y=m*f,g=-d*y+2*d*m-d*f,w=(1+d)*y+(-1.5-2*d)*m+(-.5+d)*f+1,x=(-1-p)*y+(1.5+p)*m+.5*f,M=p*y-p*m;for(let _=0;_!==o;++_)n[_]=g*r[c+_]+w*r[h+_]+x*r[a+_]+M*r[u+_];return n}}class xr extends ki{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){const n=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=t*o,h=a-o,c=(i-e)/(s-e),u=1-c;for(let d=0;d!==o;++d)n[d]=r[h+d]*u+r[a+d]*c;return n}}class ch extends ki{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}}class Ot{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=qe(e,this.TimeBufferType),this.values=qe(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){const e=t.constructor;let i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:qe(t.times,Array),values:qe(t.values,Array)};const s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new ch(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new xr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new lh(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case zi:e=this.InterpolantFactoryMethodDiscrete;break;case ws:e=this.InterpolantFactoryMethodLinear;break;case Ms:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){const i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return zi;case this.InterpolantFactoryMethodLinear:return ws;case this.InterpolantFactoryMethodSmooth:return Ms}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){const e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){const e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){const i=this.times,s=i.length;let n=0,r=s-1;for(;n!==s&&i[n]<t;)++n;for(;r!==-1&&i[r]>e;)--r;if(++r,n!==0||r!==s){n>=r&&(r=Math.max(r,1),n=r-1);const o=this.getValueSize();this.times=i.slice(n,r),this.values=this.values.slice(n*o,r*o)}return this}validate(){let t=!0;const e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);const i=this.times,s=this.values,n=i.length;n===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let r=null;for(let o=0;o!==n;o++){const a=i[o];if(typeof a=="number"&&isNaN(a)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,a),t=!1;break}if(r!==null&&r>a){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,a,r),t=!1;break}r=a}if(s!==void 0&&zl(s))for(let o=0,a=s.length;o!==a;++o){const h=s[o];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,h),t=!1;break}}return t}optimize(){const t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ms,n=t.length-1;let r=1;for(let o=1;o<n;++o){let a=!1;const h=t[o],c=t[o+1];if(h!==c&&(o!==1||h!==t[0]))if(s)a=!0;else{const u=o*i,d=u-i,p=u+i;for(let f=0;f!==i;++f){const m=e[u+f];if(m!==e[d+f]||m!==e[p+f]){a=!0;break}}}if(a){if(o!==r){t[r]=t[o];const u=o*i,d=r*i;for(let p=0;p!==i;++p)e[d+p]=e[u+p]}++r}}if(n>0){t[r]=t[n];for(let o=n*i,a=r*i,h=0;h!==i;++h)e[a+h]=e[o+h];++r}return r!==t.length?(this.times=t.slice(0,r),this.values=e.slice(0,r*i)):(this.times=t,this.values=e),this}clone(){const t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}}Ot.prototype.ValueTypeName="",Ot.prototype.TimeBufferType=Float32Array,Ot.prototype.ValueBufferType=Float32Array,Ot.prototype.DefaultInterpolation=ws;class Ee extends Ot{constructor(t,e,i){super(t,e,i)}}Ee.prototype.ValueTypeName="bool",Ee.prototype.ValueBufferType=Array,Ee.prototype.DefaultInterpolation=zi,Ee.prototype.InterpolantFactoryMethodLinear=void 0,Ee.prototype.InterpolantFactoryMethodSmooth=void 0;class br extends Ot{constructor(t,e,i,s){super(t,e,i,s)}}br.prototype.ValueTypeName="color";class Pi extends Ot{constructor(t,e,i,s){super(t,e,i,s)}}Pi.prototype.ValueTypeName="number";class uh extends ki{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){const n=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=(i-e)/(s-e);let h=t*o;for(let c=h+o;h!==c;h+=4)wt.slerpFlat(n,0,r,h-o,r,h,a);return n}}class Oi extends Ot{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new uh(this.times,this.values,this.getValueSize(),t)}}Oi.prototype.ValueTypeName="quaternion",Oi.prototype.InterpolantFactoryMethodSmooth=void 0;class ke extends Ot{constructor(t,e,i){super(t,e,i)}}ke.prototype.ValueTypeName="string",ke.prototype.ValueBufferType=Array,ke.prototype.DefaultInterpolation=zi,ke.prototype.InterpolantFactoryMethodLinear=void 0,ke.prototype.InterpolantFactoryMethodSmooth=void 0;class Ni extends Ot{constructor(t,e,i,s){super(t,e,i,s)}}Ni.prototype.ValueTypeName="vector";class Li{constructor(t="",e=-1,i=[],s=_s){this.name=t,this.tracks=i,this.duration=e,this.blendMode=s,this.uuid=Ft(),this.userData={},this.duration<0&&this.resetDuration()}static parse(t){const e=[],i=t.tracks,s=1/(t.fps||1);for(let r=0,o=i.length;r!==o;++r)e.push(Pf(i[r]).scale(s));const n=new this(t.name,t.duration,e,t.blendMode);return n.uuid=t.uuid,n.userData=JSON.parse(t.userData||"{}"),n}static toJSON(t){const e=[],i=t.tracks,s={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode,userData:JSON.stringify(t.userData)};for(let n=0,r=i.length;n!==r;++n)e.push(Ot.toJSON(i[n]));return s}static CreateFromMorphTargetSequence(t,e,i,s){const n=e.length,r=[];for(let o=0;o<n;o++){let a=[],h=[];a.push((o+n-1)%n,o,(o+1)%n),h.push(0,1,0);const c=Bl(a);a=lo(a,1,c),h=lo(h,1,c),!s&&a[0]===0&&(a.push(n),h.push(h[0])),r.push(new Pi(".morphTargetInfluences["+e[o].name+"]",a,h).scale(1/i))}return new this(t,-1,r)}static findByName(t,e){let i=t;if(!Array.isArray(t)){const s=t;i=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<i.length;s++)if(i[s].name===e)return i[s];return null}static CreateClipsFromMorphTargetSequences(t,e,i){const s={},n=/^([\w-]*?)([\d]+)$/;for(let o=0,a=t.length;o<a;o++){const h=t[o],c=h.name.match(n);if(c&&c.length>1){const u=c[1];let d=s[u];d||(s[u]=d=[]),d.push(h)}}const r=[];for(const o in s)r.push(this.CreateFromMorphTargetSequence(o,s[o],e,i));return r}static parseAnimation(t,e){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const i=function(u,d,p,f,m){if(p.length!==0){const y=[],g=[];co(p,y,g,f),y.length!==0&&m.push(new u(d,y,g))}},s=[],n=t.name||"default",r=t.fps||30,o=t.blendMode;let a=t.length||-1;const h=t.hierarchy||[];for(let u=0;u<h.length;u++){const d=h[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){const p={};let f;for(f=0;f<d.length;f++)if(d[f].morphTargets)for(let m=0;m<d[f].morphTargets.length;m++)p[d[f].morphTargets[m]]=-1;for(const m in p){const y=[],g=[];for(let w=0;w!==d[f].morphTargets.length;++w){const x=d[f];y.push(x.time),g.push(x.morphTarget===m?1:0)}s.push(new Pi(".morphTargetInfluence["+m+"]",y,g))}a=p.length*r}else{const p=".bones["+e[u].name+"]";i(Ni,p+".position",d,"pos",s),i(Oi,p+".quaternion",d,"rot",s),i(Ni,p+".scale",d,"scl",s)}}return s.length===0?null:new this(n,a,s,o)}resetDuration(){const t=this.tracks;let e=0;for(let i=0,s=t.length;i!==s;++i){const n=this.tracks[i];e=Math.max(e,n.times[n.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){const t=[];for(let i=0;i<this.tracks.length;i++)t.push(this.tracks[i].clone());const e=new this.constructor(this.name,this.duration,t,this.blendMode);return e.userData=JSON.parse(JSON.stringify(this.userData)),e}toJSON(){return this.constructor.toJSON(this)}}function kf(l){switch(l.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Pi;case"vector":case"vector2":case"vector3":case"vector4":return Ni;case"color":return br;case"quaternion":return Oi;case"bool":case"boolean":return Ee;case"string":return ke}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+l)}function Pf(l){if(l.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const t=kf(l.type);if(l.times===void 0){const e=[],i=[];co(l.keys,e,i,"value"),l.times=e,l.values=i}return t.parse!==void 0?t.parse(l):new t(l.name,l.times,l.values,l.interpolation)}const jt={enabled:!1,files:{},add:function(l,t){this.enabled!==!1&&(this.files[l]=t)},get:function(l){if(this.enabled!==!1)return this.files[l]},remove:function(l){delete this.files[l]},clear:function(){this.files={}}};class wr{constructor(t,e,i){const s=this;let n=!1,r=0,o=0,a;const h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(c){o++,n===!1&&s.onStart!==void 0&&s.onStart(c,r,o),n=!0},this.itemEnd=function(c){r++,s.onProgress!==void 0&&s.onProgress(c,r,o),r===o&&(n=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return a?a(c):c},this.setURLModifier=function(c){return a=c,this},this.addHandler=function(c,u){return h.push(c,u),this},this.removeHandler=function(c){const u=h.indexOf(c);return u!==-1&&h.splice(u,2),this},this.getHandler=function(c){for(let u=0,d=h.length;u<d;u+=2){const p=h[u],f=h[u+1];if(p.global&&(p.lastIndex=0),p.test(c))return f}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const dh=new wr;class _t{constructor(t){this.manager=t!==void 0?t:dh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const i=this;return new Promise(function(s,n){i.load(t,s,e,n)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}_t.DEFAULT_MATERIAL_NAME="__DEFAULT";const pe={};class Of extends Error{constructor(t,e){super(t),this.response=e}}class ie extends _t{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,i,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const n=jt.get(`file:${t}`);if(n!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(n),this.manager.itemEnd(t)},0),n;if(pe[t]!==void 0){pe[t].push({onLoad:e,onProgress:i,onError:s});return}pe[t]=[],pe[t].push({onLoad:e,onProgress:i,onError:s});const r=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,a=this.responseType;fetch(r).then(h=>{if(h.status===200||h.status===0){if(h.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||h.body===void 0||h.body.getReader===void 0)return h;const c=pe[t],u=h.body.getReader(),d=h.headers.get("X-File-Size")||h.headers.get("Content-Length"),p=d?parseInt(d):0,f=p!==0;let m=0;const y=new ReadableStream({start(g){w();function w(){u.read().then(({done:x,value:M})=>{if(x)g.close();else{m+=M.byteLength;const _=new ProgressEvent("progress",{lengthComputable:f,loaded:m,total:p});for(let v=0,A=c.length;v<A;v++){const S=c[v];S.onProgress&&S.onProgress(_)}g.enqueue(M),w()}},x=>{g.error(x)})}}});return new Response(y)}else throw new Of(`fetch for "${h.url}" responded with ${h.status}: ${h.statusText}`,h)}).then(h=>{switch(a){case"arraybuffer":return h.arrayBuffer();case"blob":return h.blob();case"document":return h.text().then(c=>new DOMParser().parseFromString(c,o));case"json":return h.json();default:if(o==="")return h.text();{const u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,p=new TextDecoder(d);return h.arrayBuffer().then(f=>p.decode(f))}}}).then(h=>{jt.add(`file:${t}`,h);const c=pe[t];delete pe[t];for(let u=0,d=c.length;u<d;u++){const p=c[u];p.onLoad&&p.onLoad(h)}}).catch(h=>{const c=pe[t];if(c===void 0)throw this.manager.itemError(t),h;delete pe[t];for(let u=0,d=c.length;u<d;u++){const p=c[u];p.onError&&p.onError(h)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class cd extends _t{constructor(t){super(t)}load(t,e,i,s){const n=this,r=new ie(this.manager);r.setPath(this.path),r.setRequestHeader(this.requestHeader),r.setWithCredentials(this.withCredentials),r.load(t,function(o){try{e(n.parse(JSON.parse(o)))}catch(a){s?s(a):console.error(a),n.manager.itemError(t)}},i,s)}parse(t){const e=[];for(let i=0;i<t.length;i++){const s=Li.parse(t[i]);e.push(s)}return e}}class ud extends _t{constructor(t){super(t)}load(t,e,i,s){const n=this,r=[],o=new Bs,a=new ie(this.manager);a.setPath(this.path),a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setWithCredentials(n.withCredentials);let h=0;function c(u){a.load(t[u],function(d){const p=n.parse(d,!0);r[u]={width:p.width,height:p.height,format:p.format,mipmaps:p.mipmaps},h+=1,h===6&&(p.mipmapCount===1&&(o.minFilter=Tt),o.image=r,o.format=p.format,o.needsUpdate=!0,e&&e(o))},i,s)}if(Array.isArray(t))for(let u=0,d=t.length;u<d;++u)c(u);else a.load(t,function(u){const d=n.parse(u,!0);if(d.isCubemap){const p=d.mipmaps.length/d.mipmapCount;for(let f=0;f<p;f++){r[f]={mipmaps:[]};for(let m=0;m<d.mipmapCount;m++)r[f].mipmaps.push(d.mipmaps[f*d.mipmapCount+m]),r[f].format=d.format,r[f].width=d.width,r[f].height=d.height}o.image=r}else o.image.width=d.width,o.image.height=d.height,o.mipmaps=d.mipmaps;d.mipmapCount===1&&(o.minFilter=Tt),o.format=d.format,o.needsUpdate=!0,e&&e(o)},i,s);return o}}const Ai=new WeakMap;class Vi extends _t{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const n=this,r=jt.get(`image:${t}`);if(r!==void 0){if(r.complete===!0)n.manager.itemStart(t),setTimeout(function(){e&&e(r),n.manager.itemEnd(t)},0);else{let u=Ai.get(r);u===void 0&&(u=[],Ai.set(r,u)),u.push({onLoad:e,onError:s})}return r}const o=Ri("img");function a(){c(),e&&e(this);const u=Ai.get(this)||[];for(let d=0;d<u.length;d++){const p=u[d];p.onLoad&&p.onLoad(this)}Ai.delete(this),n.manager.itemEnd(t)}function h(u){c(),s&&s(u),jt.remove(`image:${t}`);const d=Ai.get(this)||[];for(let p=0;p<d.length;p++){const f=d[p];f.onError&&f.onError(u)}Ai.delete(this),n.manager.itemError(t),n.manager.itemEnd(t)}function c(){o.removeEventListener("load",a,!1),o.removeEventListener("error",h,!1)}return o.addEventListener("load",a,!1),o.addEventListener("error",h,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),jt.add(`image:${t}`,o),n.manager.itemStart(t),o.src=t,o}}class dd extends _t{constructor(t){super(t)}load(t,e,i,s){const n=new Cs;n.colorSpace=Ct;const r=new Vi(this.manager);r.setCrossOrigin(this.crossOrigin),r.setPath(this.path);let o=0;function a(h){r.load(t[h],function(c){n.images[h]=c,o++,o===6&&(n.needsUpdate=!0,e&&e(n))},void 0,s)}for(let h=0;h<t.length;++h)a(h);return n}}class pd extends _t{constructor(t){super(t)}load(t,e,i,s){const n=this,r=new $t,o=new ie(this.manager);return o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(n.withCredentials),o.load(t,function(a){let h;try{h=n.parse(a)}catch(c){if(s!==void 0)s(c);else{console.error(c);return}}h.image!==void 0?r.image=h.image:h.data!==void 0&&(r.image.width=h.width,r.image.height=h.height,r.image.data=h.data),r.wrapS=h.wrapS!==void 0?h.wrapS:Vt,r.wrapT=h.wrapT!==void 0?h.wrapT:Vt,r.magFilter=h.magFilter!==void 0?h.magFilter:Tt,r.minFilter=h.minFilter!==void 0?h.minFilter:Tt,r.anisotropy=h.anisotropy!==void 0?h.anisotropy:1,h.colorSpace!==void 0&&(r.colorSpace=h.colorSpace),h.flipY!==void 0&&(r.flipY=h.flipY),h.format!==void 0&&(r.format=h.format),h.type!==void 0&&(r.type=h.type),h.mipmaps!==void 0&&(r.mipmaps=h.mipmaps,r.minFilter=Ii),h.mipmapCount===1&&(r.minFilter=Tt),h.generateMipmaps!==void 0&&(r.generateMipmaps=h.generateMipmaps),r.needsUpdate=!0,e&&e(r,h)},i,s),r}}class fd extends _t{constructor(t){super(t)}load(t,e,i,s){const n=new it,r=new Vi(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(t,function(o){n.image=o,n.needsUpdate=!0,e!==void 0&&e(n)},i,s),n}}class ye extends G{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new N(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class ph extends ye{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(G.DEFAULT_UP),this.updateMatrix(),this.groundColor=new N(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const uo=new L,Fl=new b,Rl=new b;class po{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new C(512,512),this.mapType=xs,this.map=null,this.mapPass=null,this.matrix=new L,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zs,this._frameExtents=new C(1,1),this._viewportCount=1,this._viewports=[new ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;Fl.setFromMatrixPosition(t.matrixWorld),e.position.copy(Fl),Rl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Rl),e.updateMatrixWorld(),uo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(uo,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(uo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Nf extends po{constructor(){super(new It(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){const e=this.camera,i=ti*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,n=t.distance||e.far;(i!==e.fov||s!==e.aspect||n!==e.far)&&(e.fov=i,e.aspect=s,e.far=n,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class fh extends ye{constructor(t,e,i=0,s=Math.PI/3,n=0,r=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(G.DEFAULT_UP),this.updateMatrix(),this.target=new G,this.distance=i,this.angle=s,this.penumbra=n,this.decay=r,this.map=null,this.shadow=new Nf}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const El=new L,us=new b,fo=new b;class Lf extends po{constructor(){super(new It(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new C(4,2),this._viewportCount=6,this._viewports=[new ot(2,1,1,1),new ot(0,1,1,1),new ot(3,1,1,1),new ot(1,1,1,1),new ot(3,0,1,1),new ot(1,0,1,1)],this._cubeDirections=[new b(1,0,0),new b(-1,0,0),new b(0,0,1),new b(0,0,-1),new b(0,1,0),new b(0,-1,0)],this._cubeUps=[new b(0,1,0),new b(0,1,0),new b(0,1,0),new b(0,1,0),new b(0,0,1),new b(0,0,-1)]}updateMatrices(t,e=0){const i=this.camera,s=this.matrix,n=t.distance||i.far;n!==i.far&&(i.far=n,i.updateProjectionMatrix()),us.setFromMatrixPosition(t.matrixWorld),i.position.copy(us),fo.copy(i.position),fo.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(fo),i.updateMatrixWorld(),s.makeTranslation(-us.x,-us.y,-us.z),El.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(El,i.coordinateSystem,i.reversedDepth)}}class mh extends ye{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Lf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Mr extends Ts{constructor(t=-1,e=1,i=1,s=-1,n=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=n,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,n,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=n,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let n=i-t,r=i+t,o=s+e,a=s-e;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;n+=h*this.view.offsetX,r=n+h*this.view.width,o-=c*this.view.offsetY,a=o-c*this.view.height}this.projectionMatrix.makeOrthographic(n,r,o,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Vf extends po{constructor(){super(new Mr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class yh extends ye{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(G.DEFAULT_UP),this.updateMatrix(),this.target=new G,this.shadow=new Vf}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class gh extends ye{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class xh extends ye{constructor(t,e,i=10,s=10){super(t,e),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=i,this.height=s}get power(){return this.intensity*this.width*this.height*Math.PI}set power(t){this.intensity=t/(this.width*this.height*Math.PI)}copy(t){return super.copy(t),this.width=t.width,this.height=t.height,this}toJSON(t){const e=super.toJSON(t);return e.object.width=this.width,e.object.height=this.height,e}}class bh{constructor(){this.isSphericalHarmonics3=!0,this.coefficients=[];for(let t=0;t<9;t++)this.coefficients.push(new b)}set(t){for(let e=0;e<9;e++)this.coefficients[e].copy(t[e]);return this}zero(){for(let t=0;t<9;t++)this.coefficients[t].set(0,0,0);return this}getAt(t,e){const i=t.x,s=t.y,n=t.z,r=this.coefficients;return e.copy(r[0]).multiplyScalar(.282095),e.addScaledVector(r[1],.488603*s),e.addScaledVector(r[2],.488603*n),e.addScaledVector(r[3],.488603*i),e.addScaledVector(r[4],1.092548*(i*s)),e.addScaledVector(r[5],1.092548*(s*n)),e.addScaledVector(r[6],.315392*(3*n*n-1)),e.addScaledVector(r[7],1.092548*(i*n)),e.addScaledVector(r[8],.546274*(i*i-s*s)),e}getIrradianceAt(t,e){const i=t.x,s=t.y,n=t.z,r=this.coefficients;return e.copy(r[0]).multiplyScalar(.886227),e.addScaledVector(r[1],2*.511664*s),e.addScaledVector(r[2],2*.511664*n),e.addScaledVector(r[3],2*.511664*i),e.addScaledVector(r[4],2*.429043*i*s),e.addScaledVector(r[5],2*.429043*s*n),e.addScaledVector(r[6],.743125*n*n-.247708),e.addScaledVector(r[7],2*.429043*i*n),e.addScaledVector(r[8],.429043*(i*i-s*s)),e}add(t){for(let e=0;e<9;e++)this.coefficients[e].add(t.coefficients[e]);return this}addScaledSH(t,e){for(let i=0;i<9;i++)this.coefficients[i].addScaledVector(t.coefficients[i],e);return this}scale(t){for(let e=0;e<9;e++)this.coefficients[e].multiplyScalar(t);return this}lerp(t,e){for(let i=0;i<9;i++)this.coefficients[i].lerp(t.coefficients[i],e);return this}equals(t){for(let e=0;e<9;e++)if(!this.coefficients[e].equals(t.coefficients[e]))return!1;return!0}copy(t){return this.set(t.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(t,e=0){const i=this.coefficients;for(let s=0;s<9;s++)i[s].fromArray(t,e+s*3);return this}toArray(t=[],e=0){const i=this.coefficients;for(let s=0;s<9;s++)i[s].toArray(t,e+s*3);return t}static getBasisAt(t,e){const i=t.x,s=t.y,n=t.z;e[0]=.282095,e[1]=.488603*s,e[2]=.488603*n,e[3]=.488603*i,e[4]=1.092548*i*s,e[5]=1.092548*s*n,e[6]=.315392*(3*n*n-1),e[7]=1.092548*i*n,e[8]=.546274*(i*i-s*s)}}class wh extends ye{constructor(t=new bh,e=1){super(void 0,e),this.isLightProbe=!0,this.sh=t}copy(t){return super.copy(t),this.sh.copy(t.sh),this}fromJSON(t){return this.intensity=t.intensity,this.sh.fromArray(t.sh),this}toJSON(t){const e=super.toJSON(t);return e.object.sh=this.sh.toArray(),e}}class $s extends _t{constructor(t){super(t),this.textures={}}load(t,e,i,s){const n=this,r=new ie(n.manager);r.setPath(n.path),r.setRequestHeader(n.requestHeader),r.setWithCredentials(n.withCredentials),r.load(t,function(o){try{e(n.parse(JSON.parse(o)))}catch(a){s?s(a):console.error(a),n.manager.itemError(t)}},i,s)}parse(t){const e=this.textures;function i(n){return e[n]===void 0&&console.warn("THREE.MaterialLoader: Undefined texture",n),e[n]}const s=this.createMaterialFromType(t.type);if(t.uuid!==void 0&&(s.uuid=t.uuid),t.name!==void 0&&(s.name=t.name),t.color!==void 0&&s.color!==void 0&&s.color.setHex(t.color),t.roughness!==void 0&&(s.roughness=t.roughness),t.metalness!==void 0&&(s.metalness=t.metalness),t.sheen!==void 0&&(s.sheen=t.sheen),t.sheenColor!==void 0&&(s.sheenColor=new N().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(s.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&s.emissive!==void 0&&s.emissive.setHex(t.emissive),t.specular!==void 0&&s.specular!==void 0&&s.specular.setHex(t.specular),t.specularIntensity!==void 0&&(s.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&s.specularColor!==void 0&&s.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(s.shininess=t.shininess),t.clearcoat!==void 0&&(s.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(s.dispersion=t.dispersion),t.iridescence!==void 0&&(s.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(s.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(s.transmission=t.transmission),t.thickness!==void 0&&(s.thickness=t.thickness),t.attenuationDistance!==void 0&&(s.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&s.attenuationColor!==void 0&&s.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(s.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(s.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(s.fog=t.fog),t.flatShading!==void 0&&(s.flatShading=t.flatShading),t.blending!==void 0&&(s.blending=t.blending),t.combine!==void 0&&(s.combine=t.combine),t.side!==void 0&&(s.side=t.side),t.shadowSide!==void 0&&(s.shadowSide=t.shadowSide),t.opacity!==void 0&&(s.opacity=t.opacity),t.transparent!==void 0&&(s.transparent=t.transparent),t.alphaTest!==void 0&&(s.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(s.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(s.depthFunc=t.depthFunc),t.depthTest!==void 0&&(s.depthTest=t.depthTest),t.depthWrite!==void 0&&(s.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(s.colorWrite=t.colorWrite),t.blendSrc!==void 0&&(s.blendSrc=t.blendSrc),t.blendDst!==void 0&&(s.blendDst=t.blendDst),t.blendEquation!==void 0&&(s.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(s.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(s.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(s.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&s.blendColor!==void 0&&s.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(s.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(s.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(s.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(s.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(s.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(s.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(s.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(s.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(s.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(s.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(s.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(s.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(s.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(s.rotation=t.rotation),t.linewidth!==void 0&&(s.linewidth=t.linewidth),t.dashSize!==void 0&&(s.dashSize=t.dashSize),t.gapSize!==void 0&&(s.gapSize=t.gapSize),t.scale!==void 0&&(s.scale=t.scale),t.polygonOffset!==void 0&&(s.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(s.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(s.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(s.dithering=t.dithering),t.alphaToCoverage!==void 0&&(s.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(s.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(s.forceSinglePass=t.forceSinglePass),t.visible!==void 0&&(s.visible=t.visible),t.toneMapped!==void 0&&(s.toneMapped=t.toneMapped),t.userData!==void 0&&(s.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?s.vertexColors=t.vertexColors>0:s.vertexColors=t.vertexColors),t.uniforms!==void 0)for(const n in t.uniforms){const r=t.uniforms[n];switch(s.uniforms[n]={},r.type){case"t":s.uniforms[n].value=i(r.value);break;case"c":s.uniforms[n].value=new N().setHex(r.value);break;case"v2":s.uniforms[n].value=new C().fromArray(r.value);break;case"v3":s.uniforms[n].value=new b().fromArray(r.value);break;case"v4":s.uniforms[n].value=new ot().fromArray(r.value);break;case"m3":s.uniforms[n].value=new Wt().fromArray(r.value);break;case"m4":s.uniforms[n].value=new L().fromArray(r.value);break;default:s.uniforms[n].value=r.value}}if(t.defines!==void 0&&(s.defines=t.defines),t.vertexShader!==void 0&&(s.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(s.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(s.glslVersion=t.glslVersion),t.extensions!==void 0)for(const n in t.extensions)s.extensions[n]=t.extensions[n];if(t.lights!==void 0&&(s.lights=t.lights),t.clipping!==void 0&&(s.clipping=t.clipping),t.size!==void 0&&(s.size=t.size),t.sizeAttenuation!==void 0&&(s.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(s.map=i(t.map)),t.matcap!==void 0&&(s.matcap=i(t.matcap)),t.alphaMap!==void 0&&(s.alphaMap=i(t.alphaMap)),t.bumpMap!==void 0&&(s.bumpMap=i(t.bumpMap)),t.bumpScale!==void 0&&(s.bumpScale=t.bumpScale),t.normalMap!==void 0&&(s.normalMap=i(t.normalMap)),t.normalMapType!==void 0&&(s.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),s.normalScale=new C().fromArray(n)}return t.displacementMap!==void 0&&(s.displacementMap=i(t.displacementMap)),t.displacementScale!==void 0&&(s.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(s.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(s.roughnessMap=i(t.roughnessMap)),t.metalnessMap!==void 0&&(s.metalnessMap=i(t.metalnessMap)),t.emissiveMap!==void 0&&(s.emissiveMap=i(t.emissiveMap)),t.emissiveIntensity!==void 0&&(s.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(s.specularMap=i(t.specularMap)),t.specularIntensityMap!==void 0&&(s.specularIntensityMap=i(t.specularIntensityMap)),t.specularColorMap!==void 0&&(s.specularColorMap=i(t.specularColorMap)),t.envMap!==void 0&&(s.envMap=i(t.envMap)),t.envMapRotation!==void 0&&s.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(s.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(s.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(s.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(s.lightMap=i(t.lightMap)),t.lightMapIntensity!==void 0&&(s.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(s.aoMap=i(t.aoMap)),t.aoMapIntensity!==void 0&&(s.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(s.gradientMap=i(t.gradientMap)),t.clearcoatMap!==void 0&&(s.clearcoatMap=i(t.clearcoatMap)),t.clearcoatRoughnessMap!==void 0&&(s.clearcoatRoughnessMap=i(t.clearcoatRoughnessMap)),t.clearcoatNormalMap!==void 0&&(s.clearcoatNormalMap=i(t.clearcoatNormalMap)),t.clearcoatNormalScale!==void 0&&(s.clearcoatNormalScale=new C().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(s.iridescenceMap=i(t.iridescenceMap)),t.iridescenceThicknessMap!==void 0&&(s.iridescenceThicknessMap=i(t.iridescenceThicknessMap)),t.transmissionMap!==void 0&&(s.transmissionMap=i(t.transmissionMap)),t.thicknessMap!==void 0&&(s.thicknessMap=i(t.thicknessMap)),t.anisotropyMap!==void 0&&(s.anisotropyMap=i(t.anisotropyMap)),t.sheenColorMap!==void 0&&(s.sheenColorMap=i(t.sheenColorMap)),t.sheenRoughnessMap!==void 0&&(s.sheenRoughnessMap=i(t.sheenRoughnessMap)),s}setTextures(t){return this.textures=t,this}createMaterialFromType(t){return $s.createMaterialFromType(t)}static createMaterialFromType(t){const e={ShadowMaterial:ja,SpriteMaterial:lr,RawShaderMaterial:Ka,ShaderMaterial:As,PointsMaterial:ur,MeshPhysicalMaterial:th,MeshStandardMaterial:gr,MeshPhongMaterial:eh,MeshToonMaterial:ih,MeshNormalMaterial:sh,MeshLambertMaterial:nh,MeshDepthMaterial:rh,MeshDistanceMaterial:oh,MeshBasicMaterial:Be,MeshMatcapMaterial:ah,LineDashedMaterial:hh,LineBasicMaterial:gt,Material:pt};return new e[t]}}class _r{static extractUrlBase(t){const e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}}class Mh extends U{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class _h extends _t{constructor(t){super(t)}load(t,e,i,s){const n=this,r=new ie(n.manager);r.setPath(n.path),r.setRequestHeader(n.requestHeader),r.setWithCredentials(n.withCredentials),r.load(t,function(o){try{e(n.parse(JSON.parse(o)))}catch(a){s?s(a):console.error(a),n.manager.itemError(t)}},i,s)}parse(t){const e={},i={};function s(p,f){if(e[f]!==void 0)return e[f];const y=p.interleavedBuffers[f],g=n(p,y.buffer),w=ri(y.type,g),x=new Is(w,y.stride);return x.uuid=y.uuid,e[f]=x,x}function n(p,f){if(i[f]!==void 0)return i[f];const y=p.arrayBuffers[f],g=new Uint32Array(y).buffer;return i[f]=g,g}const r=t.isInstancedBufferGeometry?new Mh:new U,o=t.data.index;if(o!==void 0){const p=ri(o.type,o.array);r.setIndex(new Y(p,1))}const a=t.data.attributes;for(const p in a){const f=a[p];let m;if(f.isInterleavedBufferAttribute){const y=s(t.data,f.data);m=new Pe(y,f.itemSize,f.offset,f.normalized)}else{const y=ri(f.type,f.array),g=f.isInstancedBufferAttribute?si:Y;m=new g(y,f.itemSize,f.normalized)}f.name!==void 0&&(m.name=f.name),f.usage!==void 0&&m.setUsage(f.usage),r.setAttribute(p,m)}const h=t.data.morphAttributes;if(h)for(const p in h){const f=h[p],m=[];for(let y=0,g=f.length;y<g;y++){const w=f[y];let x;if(w.isInterleavedBufferAttribute){const M=s(t.data,w.data);x=new Pe(M,w.itemSize,w.offset,w.normalized)}else{const M=ri(w.type,w.array);x=new Y(M,w.itemSize,w.normalized)}w.name!==void 0&&(x.name=w.name),m.push(x)}r.morphAttributes[p]=m}t.data.morphTargetsRelative&&(r.morphTargetsRelative=!0);const u=t.data.groups||t.data.drawcalls||t.data.offsets;if(u!==void 0)for(let p=0,f=u.length;p!==f;++p){const m=u[p];r.addGroup(m.start,m.count,m.materialIndex)}const d=t.data.boundingSphere;return d!==void 0&&(r.boundingSphere=new ct().fromJSON(d)),t.name&&(r.name=t.name),t.userData&&(r.userData=t.userData),r}}class md extends _t{constructor(t){super(t)}load(t,e,i,s){const n=this,r=this.path===""?_r.extractUrlBase(t):this.path;this.resourcePath=this.resourcePath||r;const o=new ie(this.manager);o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(t,function(a){let h=null;try{h=JSON.parse(a)}catch(u){s!==void 0&&s(u),console.error("THREE:ObjectLoader: Can't parse "+t+".",u.message);return}const c=h.metadata;if(c===void 0||c.type===void 0||c.type.toLowerCase()==="geometry"){s!==void 0&&s(new Error("THREE.ObjectLoader: Can't load "+t)),console.error("THREE.ObjectLoader: Can't load "+t);return}n.parse(h,e)},i,s)}async loadAsync(t,e){const i=this,s=this.path===""?_r.extractUrlBase(t):this.path;this.resourcePath=this.resourcePath||s;const n=new ie(this.manager);n.setPath(this.path),n.setRequestHeader(this.requestHeader),n.setWithCredentials(this.withCredentials);const r=await n.loadAsync(t,e),o=JSON.parse(r),a=o.metadata;if(a===void 0||a.type===void 0||a.type.toLowerCase()==="geometry")throw new Error("THREE.ObjectLoader: Can't load "+t);return await i.parseAsync(o)}parse(t,e){const i=this.parseAnimations(t.animations),s=this.parseShapes(t.shapes),n=this.parseGeometries(t.geometries,s),r=this.parseImages(t.images,function(){e!==void 0&&e(h)}),o=this.parseTextures(t.textures,r),a=this.parseMaterials(t.materials,o),h=this.parseObject(t.object,n,a,o,i),c=this.parseSkeletons(t.skeletons,h);if(this.bindSkeletons(h,c),this.bindLightTargets(h),e!==void 0){let u=!1;for(const d in r)if(r[d].data instanceof HTMLImageElement){u=!0;break}u===!1&&e(h)}return h}async parseAsync(t){const e=this.parseAnimations(t.animations),i=this.parseShapes(t.shapes),s=this.parseGeometries(t.geometries,i),n=await this.parseImagesAsync(t.images),r=this.parseTextures(t.textures,n),o=this.parseMaterials(t.materials,r),a=this.parseObject(t.object,s,o,r,e),h=this.parseSkeletons(t.skeletons,a);return this.bindSkeletons(a,h),this.bindLightTargets(a),a}parseShapes(t){const e={};if(t!==void 0)for(let i=0,s=t.length;i<s;i++){const n=new Re().fromJSON(t[i]);e[n.uuid]=n}return e}parseSkeletons(t,e){const i={},s={};if(e.traverse(function(n){n.isBone&&(s[n.uuid]=n)}),t!==void 0)for(let n=0,r=t.length;n<r;n++){const o=new Ps().fromJSON(t[n],s);i[o.uuid]=o}return i}parseGeometries(t,e){const i={};if(t!==void 0){const s=new _h;for(let n=0,r=t.length;n<r;n++){let o;const a=t[n];switch(a.type){case"BufferGeometry":case"InstancedBufferGeometry":o=s.parse(a);break;default:a.type in Il?o=Il[a.type].fromJSON(a,e):console.warn(`THREE.ObjectLoader: Unsupported geometry type "${a.type}"`)}o.uuid=a.uuid,a.name!==void 0&&(o.name=a.name),a.userData!==void 0&&(o.userData=a.userData),i[a.uuid]=o}}return i}parseMaterials(t,e){const i={},s={};if(t!==void 0){const n=new $s;n.setTextures(e);for(let r=0,o=t.length;r<o;r++){const a=t[r];i[a.uuid]===void 0&&(i[a.uuid]=n.parse(a)),s[a.uuid]=i[a.uuid]}}return s}parseAnimations(t){const e={};if(t!==void 0)for(let i=0;i<t.length;i++){const s=t[i],n=Li.parse(s);e[n.uuid]=n}return e}parseImages(t,e){const i=this,s={};let n;function r(a){return i.manager.itemStart(a),n.load(a,function(){i.manager.itemEnd(a)},void 0,function(){i.manager.itemError(a),i.manager.itemEnd(a)})}function o(a){if(typeof a=="string"){const h=a,c=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(h)?h:i.resourcePath+h;return r(c)}else return a.data?{data:ri(a.type,a.data),width:a.width,height:a.height}:null}if(t!==void 0&&t.length>0){const a=new wr(e);n=new Vi(a),n.setCrossOrigin(this.crossOrigin);for(let h=0,c=t.length;h<c;h++){const u=t[h],d=u.url;if(Array.isArray(d)){const p=[];for(let f=0,m=d.length;f<m;f++){const y=d[f],g=o(y);g!==null&&(g instanceof HTMLImageElement?p.push(g):p.push(new $t(g.data,g.width,g.height)))}s[u.uuid]=new fe(p)}else{const p=o(u.url);s[u.uuid]=new fe(p)}}}return s}async parseImagesAsync(t){const e=this,i={};let s;async function n(r){if(typeof r=="string"){const o=r,a=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(o)?o:e.resourcePath+o;return await s.loadAsync(a)}else return r.data?{data:ri(r.type,r.data),width:r.width,height:r.height}:null}if(t!==void 0&&t.length>0){s=new Vi(this.manager),s.setCrossOrigin(this.crossOrigin);for(let r=0,o=t.length;r<o;r++){const a=t[r],h=a.url;if(Array.isArray(h)){const c=[];for(let u=0,d=h.length;u<d;u++){const p=h[u],f=await n(p);f!==null&&(f instanceof HTMLImageElement?c.push(f):c.push(new $t(f.data,f.width,f.height)))}i[a.uuid]=new fe(c)}else{const c=await n(a.url);i[a.uuid]=new fe(c)}}}return i}parseTextures(t,e){function i(n,r){return typeof n=="number"?n:(console.warn("THREE.ObjectLoader.parseTexture: Constant should be in numeric form.",n),r[n])}const s={};if(t!==void 0)for(let n=0,r=t.length;n<r;n++){const o=t[n];o.image===void 0&&console.warn('THREE.ObjectLoader: No "image" specified for',o.uuid),e[o.image]===void 0&&console.warn("THREE.ObjectLoader: Undefined image",o.image);const a=e[o.image],h=a.data;let c;Array.isArray(h)?(c=new Cs,h.length===6&&(c.needsUpdate=!0)):(h&&h.data?c=new $t:c=new it,h&&(c.needsUpdate=!0)),c.source=a,c.uuid=o.uuid,o.name!==void 0&&(c.name=o.name),o.mapping!==void 0&&(c.mapping=i(o.mapping,Df)),o.channel!==void 0&&(c.channel=o.channel),o.offset!==void 0&&c.offset.fromArray(o.offset),o.repeat!==void 0&&c.repeat.fromArray(o.repeat),o.center!==void 0&&c.center.fromArray(o.center),o.rotation!==void 0&&(c.rotation=o.rotation),o.wrap!==void 0&&(c.wrapS=i(o.wrap[0],kl),c.wrapT=i(o.wrap[1],kl)),o.format!==void 0&&(c.format=o.format),o.internalFormat!==void 0&&(c.internalFormat=o.internalFormat),o.type!==void 0&&(c.type=o.type),o.colorSpace!==void 0&&(c.colorSpace=o.colorSpace),o.minFilter!==void 0&&(c.minFilter=i(o.minFilter,Pl)),o.magFilter!==void 0&&(c.magFilter=i(o.magFilter,Pl)),o.anisotropy!==void 0&&(c.anisotropy=o.anisotropy),o.flipY!==void 0&&(c.flipY=o.flipY),o.generateMipmaps!==void 0&&(c.generateMipmaps=o.generateMipmaps),o.premultiplyAlpha!==void 0&&(c.premultiplyAlpha=o.premultiplyAlpha),o.unpackAlignment!==void 0&&(c.unpackAlignment=o.unpackAlignment),o.compareFunction!==void 0&&(c.compareFunction=o.compareFunction),o.userData!==void 0&&(c.userData=o.userData),s[o.uuid]=c}return s}parseObject(t,e,i,s,n){let r;function o(d){return e[d]===void 0&&console.warn("THREE.ObjectLoader: Undefined geometry",d),e[d]}function a(d){if(d!==void 0){if(Array.isArray(d)){const p=[];for(let f=0,m=d.length;f<m;f++){const y=d[f];i[y]===void 0&&console.warn("THREE.ObjectLoader: Undefined material",y),p.push(i[y])}return p}return i[d]===void 0&&console.warn("THREE.ObjectLoader: Undefined material",d),i[d]}}function h(d){return s[d]===void 0&&console.warn("THREE.ObjectLoader: Undefined texture",d),s[d]}let c,u;switch(t.type){case"Scene":r=new Oa,t.background!==void 0&&(Number.isInteger(t.background)?r.background=new N(t.background):r.background=h(t.background)),t.environment!==void 0&&(r.environment=h(t.environment)),t.fog!==void 0&&(t.fog.type==="Fog"?r.fog=new ks(t.fog.color,t.fog.near,t.fog.far):t.fog.type==="FogExp2"&&(r.fog=new Es(t.fog.color,t.fog.density)),t.fog.name!==""&&(r.fog.name=t.fog.name)),t.backgroundBlurriness!==void 0&&(r.backgroundBlurriness=t.backgroundBlurriness),t.backgroundIntensity!==void 0&&(r.backgroundIntensity=t.backgroundIntensity),t.backgroundRotation!==void 0&&r.backgroundRotation.fromArray(t.backgroundRotation),t.environmentIntensity!==void 0&&(r.environmentIntensity=t.environmentIntensity),t.environmentRotation!==void 0&&r.environmentRotation.fromArray(t.environmentRotation);break;case"PerspectiveCamera":r=new It(t.fov,t.aspect,t.near,t.far),t.focus!==void 0&&(r.focus=t.focus),t.zoom!==void 0&&(r.zoom=t.zoom),t.filmGauge!==void 0&&(r.filmGauge=t.filmGauge),t.filmOffset!==void 0&&(r.filmOffset=t.filmOffset),t.view!==void 0&&(r.view=Object.assign({},t.view));break;case"OrthographicCamera":r=new Mr(t.left,t.right,t.top,t.bottom,t.near,t.far),t.zoom!==void 0&&(r.zoom=t.zoom),t.view!==void 0&&(r.view=Object.assign({},t.view));break;case"AmbientLight":r=new gh(t.color,t.intensity);break;case"DirectionalLight":r=new yh(t.color,t.intensity),r.target=t.target||"";break;case"PointLight":r=new mh(t.color,t.intensity,t.distance,t.decay);break;case"RectAreaLight":r=new xh(t.color,t.intensity,t.width,t.height);break;case"SpotLight":r=new fh(t.color,t.intensity,t.distance,t.angle,t.penumbra,t.decay),r.target=t.target||"";break;case"HemisphereLight":r=new ph(t.color,t.groundColor,t.intensity);break;case"LightProbe":r=new wh().fromJSON(t);break;case"SkinnedMesh":c=o(t.geometry),u=a(t.material),r=new Va(c,u),t.bindMode!==void 0&&(r.bindMode=t.bindMode),t.bindMatrix!==void 0&&r.bindMatrix.fromArray(t.bindMatrix),t.skeleton!==void 0&&(r.skeleton=t.skeleton);break;case"Mesh":c=o(t.geometry),u=a(t.material),r=new Pt(c,u);break;case"InstancedMesh":c=o(t.geometry),u=a(t.material);const d=t.count,p=t.instanceMatrix,f=t.instanceColor;r=new Da(c,u,d),r.instanceMatrix=new si(new Float32Array(p.array),16),f!==void 0&&(r.instanceColor=new si(new Float32Array(f.array),f.itemSize));break;case"BatchedMesh":c=o(t.geometry),u=a(t.material),r=new Ua(t.maxInstanceCount,t.maxVertexCount,t.maxIndexCount,u),r.geometry=c,r.perObjectFrustumCulled=t.perObjectFrustumCulled,r.sortObjects=t.sortObjects,r._drawRanges=t.drawRanges,r._reservedRanges=t.reservedRanges,r._geometryInfo=t.geometryInfo.map(m=>{let y=null,g=null;return m.boundingBox!==void 0&&(y=new dt().fromJSON(m.boundingBox)),m.boundingSphere!==void 0&&(g=new ct().fromJSON(m.boundingSphere)),{...m,boundingBox:y,boundingSphere:g}}),r._instanceInfo=t.instanceInfo,r._availableInstanceIds=t._availableInstanceIds,r._availableGeometryIds=t._availableGeometryIds,r._nextIndexStart=t.nextIndexStart,r._nextVertexStart=t.nextVertexStart,r._geometryCount=t.geometryCount,r._maxInstanceCount=t.maxInstanceCount,r._maxVertexCount=t.maxVertexCount,r._maxIndexCount=t.maxIndexCount,r._geometryInitialized=t.geometryInitialized,r._matricesTexture=h(t.matricesTexture.uuid),r._indirectTexture=h(t.indirectTexture.uuid),t.colorsTexture!==void 0&&(r._colorsTexture=h(t.colorsTexture.uuid)),t.boundingSphere!==void 0&&(r.boundingSphere=new ct().fromJSON(t.boundingSphere)),t.boundingBox!==void 0&&(r.boundingBox=new dt().fromJSON(t.boundingBox));break;case"LOD":r=new La;break;case"Line":r=new me(o(t.geometry),a(t.material));break;case"LineLoop":r=new Wa(o(t.geometry),a(t.material));break;case"LineSegments":r=new Qt(o(t.geometry),a(t.material));break;case"PointCloud":case"Points":r=new Ha(o(t.geometry),a(t.material));break;case"Sprite":r=new Na(a(t.material));break;case"Group":r=new ii;break;case"Bone":r=new cr;break;default:r=new G}if(r.uuid=t.uuid,t.name!==void 0&&(r.name=t.name),t.matrix!==void 0?(r.matrix.fromArray(t.matrix),t.matrixAutoUpdate!==void 0&&(r.matrixAutoUpdate=t.matrixAutoUpdate),r.matrixAutoUpdate&&r.matrix.decompose(r.position,r.quaternion,r.scale)):(t.position!==void 0&&r.position.fromArray(t.position),t.rotation!==void 0&&r.rotation.fromArray(t.rotation),t.quaternion!==void 0&&r.quaternion.fromArray(t.quaternion),t.scale!==void 0&&r.scale.fromArray(t.scale)),t.up!==void 0&&r.up.fromArray(t.up),t.castShadow!==void 0&&(r.castShadow=t.castShadow),t.receiveShadow!==void 0&&(r.receiveShadow=t.receiveShadow),t.shadow&&(t.shadow.intensity!==void 0&&(r.shadow.intensity=t.shadow.intensity),t.shadow.bias!==void 0&&(r.shadow.bias=t.shadow.bias),t.shadow.normalBias!==void 0&&(r.shadow.normalBias=t.shadow.normalBias),t.shadow.radius!==void 0&&(r.shadow.radius=t.shadow.radius),t.shadow.mapSize!==void 0&&r.shadow.mapSize.fromArray(t.shadow.mapSize),t.shadow.camera!==void 0&&(r.shadow.camera=this.parseObject(t.shadow.camera))),t.visible!==void 0&&(r.visible=t.visible),t.frustumCulled!==void 0&&(r.frustumCulled=t.frustumCulled),t.renderOrder!==void 0&&(r.renderOrder=t.renderOrder),t.userData!==void 0&&(r.userData=t.userData),t.layers!==void 0&&(r.layers.mask=t.layers),t.children!==void 0){const d=t.children;for(let p=0;p<d.length;p++)r.add(this.parseObject(d[p],e,i,s,n))}if(t.animations!==void 0){const d=t.animations;for(let p=0;p<d.length;p++){const f=d[p];r.animations.push(n[f])}}if(t.type==="LOD"){t.autoUpdate!==void 0&&(r.autoUpdate=t.autoUpdate);const d=t.levels;for(let p=0;p<d.length;p++){const f=d[p],m=r.getObjectByProperty("uuid",f.object);m!==void 0&&r.addLevel(m,f.distance,f.hysteresis)}}return r}bindSkeletons(t,e){Object.keys(e).length!==0&&t.traverse(function(i){if(i.isSkinnedMesh===!0&&i.skeleton!==void 0){const s=e[i.skeleton];s===void 0?console.warn("THREE.ObjectLoader: No skeleton found with UUID:",i.skeleton):i.bind(s,i.bindMatrix)}})}bindLightTargets(t){t.traverse(function(e){if(e.isDirectionalLight||e.isSpotLight){const i=e.target,s=t.getObjectByProperty("uuid",i);s!==void 0?e.target=s:e.target=new G}})}}const Df={UVMapping:fs,CubeReflectionMapping:ms,CubeRefractionMapping:Ao,EquirectangularReflectionMapping:To,EquirectangularRefractionMapping:Co,CubeUVReflectionMapping:Io},kl={RepeatWrapping:ys,ClampToEdgeWrapping:Vt,MirroredRepeatWrapping:gs},Pl={NearestFilter:kt,NearestMipmapNearestFilter:zo,NearestMipmapLinearFilter:Bo,LinearFilter:Tt,LinearMipmapNearestFilter:Fo,LinearMipmapLinearFilter:Ii},mo=new WeakMap;class yd extends _t{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(t){return this.options=t,this}load(t,e,i,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const n=this,r=jt.get(`image-bitmap:${t}`);if(r!==void 0){if(n.manager.itemStart(t),r.then){r.then(h=>{if(mo.has(r)===!0)s&&s(mo.get(r)),n.manager.itemError(t),n.manager.itemEnd(t);else return e&&e(h),n.manager.itemEnd(t),h});return}return setTimeout(function(){e&&e(r),n.manager.itemEnd(t)},0),r}const o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const a=fetch(t,o).then(function(h){return h.blob()}).then(function(h){return createImageBitmap(h,Object.assign(n.options,{colorSpaceConversion:"none"}))}).then(function(h){return jt.add(`image-bitmap:${t}`,h),e&&e(h),n.manager.itemEnd(t),h}).catch(function(h){s&&s(h),mo.set(a,h),jt.remove(`image-bitmap:${t}`),n.manager.itemError(t),n.manager.itemEnd(t)});jt.add(`image-bitmap:${t}`,a),n.manager.itemStart(t)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}let Nn;class vr{static getContext(){return Nn===void 0&&(Nn=new(window.AudioContext||window.webkitAudioContext)),Nn}static setContext(t){Nn=t}}class gd extends _t{constructor(t){super(t)}load(t,e,i,s){const n=this,r=new ie(this.manager);r.setResponseType("arraybuffer"),r.setPath(this.path),r.setRequestHeader(this.requestHeader),r.setWithCredentials(this.withCredentials),r.load(t,function(a){try{const h=a.slice(0);vr.getContext().decodeAudioData(h,function(u){e(u)}).catch(o)}catch(h){o(h)}},i,s);function o(a){s?s(a):console.error(a),n.manager.itemError(t)}}}const Ol=new L,Nl=new L,Je=new L;class xd{constructor(){this.type="StereoCamera",this.aspect=1,this.eyeSep=.064,this.cameraL=new It,this.cameraL.layers.enable(1),this.cameraL.matrixAutoUpdate=!1,this.cameraR=new It,this.cameraR.layers.enable(2),this.cameraR.matrixAutoUpdate=!1,this._cache={focus:null,fov:null,aspect:null,near:null,far:null,zoom:null,eyeSep:null}}update(t){const e=this._cache;if(e.focus!==t.focus||e.fov!==t.fov||e.aspect!==t.aspect*this.aspect||e.near!==t.near||e.far!==t.far||e.zoom!==t.zoom||e.eyeSep!==this.eyeSep){e.focus=t.focus,e.fov=t.fov,e.aspect=t.aspect*this.aspect,e.near=t.near,e.far=t.far,e.zoom=t.zoom,e.eyeSep=this.eyeSep,Je.copy(t.projectionMatrix);const s=e.eyeSep/2,n=s*e.near/e.focus,r=e.near*Math.tan(Ne*e.fov*.5)/e.zoom;let o,a;Nl.elements[12]=-s,Ol.elements[12]=s,o=-r*e.aspect+n,a=r*e.aspect+n,Je.elements[0]=2*e.near/(a-o),Je.elements[8]=(a+o)/(a-o),this.cameraL.projectionMatrix.copy(Je),o=-r*e.aspect-n,a=r*e.aspect-n,Je.elements[0]=2*e.near/(a-o),Je.elements[8]=(a+o)/(a-o),this.cameraR.projectionMatrix.copy(Je)}this.cameraL.matrixWorld.copy(t.matrixWorld).multiply(Nl),this.cameraR.matrixWorld.copy(t.matrixWorld).multiply(Ol)}}class bd extends It{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class vh{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}const Xe=new b,yo=new wt,Uf=new b,Ze=new b,Ye=new b;class wd extends G{constructor(){super(),this.type="AudioListener",this.context=vr.getContext(),this.gain=this.context.createGain(),this.gain.connect(this.context.destination),this.filter=null,this.timeDelta=0,this._clock=new vh}getInput(){return this.gain}removeFilter(){return this.filter!==null&&(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination),this.gain.connect(this.context.destination),this.filter=null),this}getFilter(){return this.filter}setFilter(t){return this.filter!==null?(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination)):this.gain.disconnect(this.context.destination),this.filter=t,this.gain.connect(this.filter),this.filter.connect(this.context.destination),this}getMasterVolume(){return this.gain.gain.value}setMasterVolume(t){return this.gain.gain.setTargetAtTime(t,this.context.currentTime,.01),this}updateMatrixWorld(t){super.updateMatrixWorld(t);const e=this.context.listener;if(this.timeDelta=this._clock.getDelta(),this.matrixWorld.decompose(Xe,yo,Uf),Ze.set(0,0,-1).applyQuaternion(yo),Ye.set(0,1,0).applyQuaternion(yo),e.positionX){const i=this.context.currentTime+this.timeDelta;e.positionX.linearRampToValueAtTime(Xe.x,i),e.positionY.linearRampToValueAtTime(Xe.y,i),e.positionZ.linearRampToValueAtTime(Xe.z,i),e.forwardX.linearRampToValueAtTime(Ze.x,i),e.forwardY.linearRampToValueAtTime(Ze.y,i),e.forwardZ.linearRampToValueAtTime(Ze.z,i),e.upX.linearRampToValueAtTime(Ye.x,i),e.upY.linearRampToValueAtTime(Ye.y,i),e.upZ.linearRampToValueAtTime(Ye.z,i)}else e.setPosition(Xe.x,Xe.y,Xe.z),e.setOrientation(Ze.x,Ze.y,Ze.z,Ye.x,Ye.y,Ye.z)}}class Sh extends G{constructor(t){super(),this.type="Audio",this.listener=t,this.context=t.context,this.gain=this.context.createGain(),this.gain.connect(t.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(t){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=t,this.connect(),this}setMediaElementSource(t){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(t),this.connect(),this}setMediaStreamSource(t){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(t),this.connect(),this}setBuffer(t){return this.buffer=t,this.sourceType="buffer",this.autoplay&&this.play(),this}play(t=0){if(this.isPlaying===!0){console.warn("THREE.Audio: Audio is already playing.");return}if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}this._startedAt=this.context.currentTime+t;const e=this.context.createBufferSource();return e.buffer=this.buffer,e.loop=this.loop,e.loopStart=this.loopStart,e.loopEnd=this.loopEnd,e.onended=this.onEnded.bind(this),e.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=e,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.isPlaying===!0&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,this.loop===!0&&(this._progress=this._progress%(this.duration||this.buffer.duration)),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this}stop(t=0){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this._progress=0,this.source!==null&&(this.source.stop(this.context.currentTime+t),this.source.onended=null),this.isPlaying=!1,this}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let t=1,e=this.filters.length;t<e;t++)this.filters[t-1].connect(this.filters[t]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this._connected!==!1){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let t=1,e=this.filters.length;t<e;t++)this.filters[t-1].disconnect(this.filters[t]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}}getFilters(){return this.filters}setFilters(t){return t||(t=[]),this._connected===!0?(this.disconnect(),this.filters=t.slice(),this.connect()):this.filters=t.slice(),this}setDetune(t){return this.detune=t,this.isPlaying===!0&&this.source.detune!==void 0&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(t){return this.setFilters(t?[t]:[])}setPlaybackRate(t){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.playbackRate=t,this.isPlaying===!0&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1,this._progress=0}getLoop(){return this.hasPlaybackControl===!1?(console.warn("THREE.Audio: this Audio has no playback control."),!1):this.loop}setLoop(t){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.loop=t,this.isPlaying===!0&&(this.source.loop=this.loop),this}setLoopStart(t){return this.loopStart=t,this}setLoopEnd(t){return this.loopEnd=t,this}getVolume(){return this.gain.gain.value}setVolume(t){return this.gain.gain.setTargetAtTime(t,this.context.currentTime,.01),this}copy(t,e){return super.copy(t,e),t.sourceType!=="buffer"?(console.warn("THREE.Audio: Audio source type cannot be copied."),this):(this.autoplay=t.autoplay,this.buffer=t.buffer,this.detune=t.detune,this.loop=t.loop,this.loopStart=t.loopStart,this.loopEnd=t.loopEnd,this.offset=t.offset,this.duration=t.duration,this.playbackRate=t.playbackRate,this.hasPlaybackControl=t.hasPlaybackControl,this.sourceType=t.sourceType,this.filters=t.filters.slice(),this)}clone(t){return new this.constructor(this.listener).copy(this,t)}}const $e=new b,Ll=new wt,Wf=new b,Qe=new b;class Md extends Sh{constructor(t){super(t),this.panner=this.context.createPanner(),this.panner.panningModel="HRTF",this.panner.connect(this.gain)}connect(){return super.connect(),this.panner.connect(this.gain),this}disconnect(){return super.disconnect(),this.panner.disconnect(this.gain),this}getOutput(){return this.panner}getRefDistance(){return this.panner.refDistance}setRefDistance(t){return this.panner.refDistance=t,this}getRolloffFactor(){return this.panner.rolloffFactor}setRolloffFactor(t){return this.panner.rolloffFactor=t,this}getDistanceModel(){return this.panner.distanceModel}setDistanceModel(t){return this.panner.distanceModel=t,this}getMaxDistance(){return this.panner.maxDistance}setMaxDistance(t){return this.panner.maxDistance=t,this}setDirectionalCone(t,e,i){return this.panner.coneInnerAngle=t,this.panner.coneOuterAngle=e,this.panner.coneOuterGain=i,this}updateMatrixWorld(t){if(super.updateMatrixWorld(t),this.hasPlaybackControl===!0&&this.isPlaying===!1)return;this.matrixWorld.decompose($e,Ll,Wf),Qe.set(0,0,1).applyQuaternion(Ll);const e=this.panner;if(e.positionX){const i=this.context.currentTime+this.listener.timeDelta;e.positionX.linearRampToValueAtTime($e.x,i),e.positionY.linearRampToValueAtTime($e.y,i),e.positionZ.linearRampToValueAtTime($e.z,i),e.orientationX.linearRampToValueAtTime(Qe.x,i),e.orientationY.linearRampToValueAtTime(Qe.y,i),e.orientationZ.linearRampToValueAtTime(Qe.z,i)}else e.setPosition($e.x,$e.y,$e.z),e.setOrientation(Qe.x,Qe.y,Qe.z)}}class _d{constructor(t,e=2048){this.analyser=t.context.createAnalyser(),this.analyser.fftSize=e,this.data=new Uint8Array(this.analyser.frequencyBinCount),t.getOutput().connect(this.analyser)}getFrequencyData(){return this.analyser.getByteFrequencyData(this.data),this.data}getAverageFrequency(){let t=0;const e=this.getFrequencyData();for(let i=0;i<e.length;i++)t+=e[i];return t/e.length}}class Ah{constructor(t,e,i){this.binding=t,this.valueSize=i;let s,n,r;switch(e){case"quaternion":s=this._slerp,n=this._slerpAdditive,r=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(i*6),this._workIndex=5;break;case"string":case"bool":s=this._select,n=this._select,r=this._setAdditiveIdentityOther,this.buffer=new Array(i*5);break;default:s=this._lerp,n=this._lerpAdditive,r=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(i*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=n,this._setIdentity=r,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(t,e){const i=this.buffer,s=this.valueSize,n=t*s+s;let r=this.cumulativeWeight;if(r===0){for(let o=0;o!==s;++o)i[n+o]=i[o];r=e}else{r+=e;const o=e/r;this._mixBufferRegion(i,n,0,o,s)}this.cumulativeWeight=r}accumulateAdditive(t){const e=this.buffer,i=this.valueSize,s=i*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(e,s,0,t,i),this.cumulativeWeightAdditive+=t}apply(t){const e=this.valueSize,i=this.buffer,s=t*e+e,n=this.cumulativeWeight,r=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,n<1){const a=e*this._origIndex;this._mixBufferRegion(i,s,a,1-n,e)}r>0&&this._mixBufferRegionAdditive(i,s,this._addIndex*e,1,e);for(let a=e,h=e+e;a!==h;++a)if(i[a]!==i[a+e]){o.setValue(i,s);break}}saveOriginalState(){const t=this.binding,e=this.buffer,i=this.valueSize,s=i*this._origIndex;t.getValue(e,s);for(let n=i,r=s;n!==r;++n)e[n]=e[s+n%i];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const t=this.valueSize*3;this.binding.setValue(this.buffer,t)}_setAdditiveIdentityNumeric(){const t=this._addIndex*this.valueSize,e=t+this.valueSize;for(let i=t;i<e;i++)this.buffer[i]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const t=this._origIndex*this.valueSize,e=this._addIndex*this.valueSize;for(let i=0;i<this.valueSize;i++)this.buffer[e+i]=this.buffer[t+i]}_select(t,e,i,s,n){if(s>=.5)for(let r=0;r!==n;++r)t[e+r]=t[i+r]}_slerp(t,e,i,s){wt.slerpFlat(t,e,t,e,t,i,s)}_slerpAdditive(t,e,i,s,n){const r=this._workIndex*n;wt.multiplyQuaternionsFlat(t,r,t,e,t,i),wt.slerpFlat(t,e,t,e,t,r,s)}_lerp(t,e,i,s,n){const r=1-s;for(let o=0;o!==n;++o){const a=e+o;t[a]=t[a]*r+t[i+o]*s}}_lerpAdditive(t,e,i,s,n){for(let r=0;r!==n;++r){const o=e+r;t[o]=t[o]+t[i+r]*s}}}const go="\\[\\]\\.:\\/",Hf=new RegExp("["+go+"]","g"),xo="[^"+go+"]",Gf="[^"+go.replace("\\.","")+"]",qf=/((?:WC+[\/:])*)/.source.replace("WC",xo),Jf=/(WCOD+)?/.source.replace("WCOD",Gf),Xf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",xo),Zf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",xo),Yf=new RegExp("^"+qf+Jf+Xf+Zf+"$"),$f=["material","materials","bones","map"];class Qf{constructor(t,e,i){const s=i||q.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();const i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){const i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,n=i.length;s!==n;++s)i[s].setValue(t,e)}bind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}}class q{constructor(t,e,i){this.path=e,this.parsedPath=i||q.parseTrackName(e),this.node=q.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new q.Composite(t,e,i):new q(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Hf,"")}static parseTrackName(t){const e=Yf.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);const i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const n=i.nodeName.substring(s+1);$f.indexOf(n)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=n)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){const i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){const i=function(n){for(let r=0;r<n.length;r++){const o=n[r];if(o.name===e||o.uuid===e)return o;const a=i(o.children);if(a)return a}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){const i=this.resolvedProperty;for(let s=0,n=i.length;s!==n;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){const i=this.resolvedProperty;for(let s=0,n=i.length;s!==n;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){const i=this.resolvedProperty;for(let s=0,n=i.length;s!==n;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){const i=this.resolvedProperty;for(let s=0,n=i.length;s!==n;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node;const e=this.parsedPath,i=e.objectName,s=e.propertyName;let n=e.propertyIndex;if(t||(t=q.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let h=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===h){h=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(h!==void 0){if(t[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}const r=t[s];if(r===void 0){const h=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(n!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[n]!==void 0&&(n=t.morphTargetDictionary[n])}a=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=n}else r.fromArray!==void 0&&r.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(a=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}q.Composite=Qf,q.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},q.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},q.prototype.GetterByBindingType=[q.prototype._getValue_direct,q.prototype._getValue_array,q.prototype._getValue_arrayElement,q.prototype._getValue_toArray],q.prototype.SetterByBindingTypeAndVersioning=[[q.prototype._setValue_direct,q.prototype._setValue_direct_setNeedsUpdate,q.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[q.prototype._setValue_array,q.prototype._setValue_array_setNeedsUpdate,q.prototype._setValue_array_setMatrixWorldNeedsUpdate],[q.prototype._setValue_arrayElement,q.prototype._setValue_arrayElement_setNeedsUpdate,q.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[q.prototype._setValue_fromArray,q.prototype._setValue_fromArray_setNeedsUpdate,q.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class vd{constructor(){this.isAnimationObjectGroup=!0,this.uuid=Ft(),this._objects=Array.prototype.slice.call(arguments),this.nCachedObjects_=0;const t={};this._indicesByUUID=t;for(let i=0,s=arguments.length;i!==s;++i)t[arguments[i].uuid]=i;this._paths=[],this._parsedPaths=[],this._bindings=[],this._bindingsIndicesByPath={};const e=this;this.stats={objects:{get total(){return e._objects.length},get inUse(){return this.total-e.nCachedObjects_}},get bindingsPerObject(){return e._bindings.length}}}add(){const t=this._objects,e=this._indicesByUUID,i=this._paths,s=this._parsedPaths,n=this._bindings,r=n.length;let o,a=t.length,h=this.nCachedObjects_;for(let c=0,u=arguments.length;c!==u;++c){const d=arguments[c],p=d.uuid;let f=e[p];if(f===void 0){f=a++,e[p]=f,t.push(d);for(let m=0,y=r;m!==y;++m)n[m].push(new q(d,i[m],s[m]))}else if(f<h){o=t[f];const m=--h,y=t[m];e[y.uuid]=f,t[f]=y,e[p]=m,t[m]=d;for(let g=0,w=r;g!==w;++g){const x=n[g],M=x[m];let _=x[f];x[f]=M,_===void 0&&(_=new q(d,i[g],s[g])),x[m]=_}}else t[f]!==o&&console.error("THREE.AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.")}this.nCachedObjects_=h}remove(){const t=this._objects,e=this._indicesByUUID,i=this._bindings,s=i.length;let n=this.nCachedObjects_;for(let r=0,o=arguments.length;r!==o;++r){const a=arguments[r],h=a.uuid,c=e[h];if(c!==void 0&&c>=n){const u=n++,d=t[u];e[d.uuid]=c,t[c]=d,e[h]=u,t[u]=a;for(let p=0,f=s;p!==f;++p){const m=i[p],y=m[u],g=m[c];m[c]=y,m[u]=g}}}this.nCachedObjects_=n}uncache(){const t=this._objects,e=this._indicesByUUID,i=this._bindings,s=i.length;let n=this.nCachedObjects_,r=t.length;for(let o=0,a=arguments.length;o!==a;++o){const h=arguments[o],c=h.uuid,u=e[c];if(u!==void 0)if(delete e[c],u<n){const d=--n,p=t[d],f=--r,m=t[f];e[p.uuid]=u,t[u]=p,e[m.uuid]=d,t[d]=m,t.pop();for(let y=0,g=s;y!==g;++y){const w=i[y],x=w[d],M=w[f];w[u]=x,w[d]=M,w.pop()}}else{const d=--r,p=t[d];d>0&&(e[p.uuid]=u),t[u]=p,t.pop();for(let f=0,m=s;f!==m;++f){const y=i[f];y[u]=y[d],y.pop()}}}this.nCachedObjects_=n}subscribe_(t,e){const i=this._bindingsIndicesByPath;let s=i[t];const n=this._bindings;if(s!==void 0)return n[s];const r=this._paths,o=this._parsedPaths,a=this._objects,h=a.length,c=this.nCachedObjects_,u=new Array(h);s=n.length,i[t]=s,r.push(t),o.push(e),n.push(u);for(let d=c,p=a.length;d!==p;++d){const f=a[d];u[d]=new q(f,t,e)}return u}unsubscribe_(t){const e=this._bindingsIndicesByPath,i=e[t];if(i!==void 0){const s=this._paths,n=this._parsedPaths,r=this._bindings,o=r.length-1,a=r[o],h=t[o];e[h]=i,r[i]=a,r.pop(),n[i]=n[o],n.pop(),s[i]=s[o],s.pop()}}}class Th{constructor(t,e,i=null,s=e.blendMode){this._mixer=t,this._clip=e,this._localRoot=i,this.blendMode=s;const n=e.tracks,r=n.length,o=new Array(r),a={endingStart:Te,endingEnd:Te};for(let h=0;h!==r;++h){const c=n[h].createInterpolant(null);o[h]=c,c.settings=a}this._interpolantSettings=a,this._interpolants=o,this._propertyBindings=new Array(r),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=Ta,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(t){return this._startTime=t,this}setLoop(t,e){return this.loop=t,this.repetitions=e,this}setEffectiveWeight(t){return this.weight=t,this._effectiveWeight=this.enabled?t:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(t){return this._scheduleFading(t,0,1)}fadeOut(t){return this._scheduleFading(t,1,0)}crossFadeFrom(t,e,i=!1){if(t.fadeOut(e),this.fadeIn(e),i===!0){const s=this._clip.duration,n=t._clip.duration,r=n/s,o=s/n;t.warp(1,r,e),this.warp(o,1,e)}return this}crossFadeTo(t,e,i=!1){return t.crossFadeFrom(this,e,i)}stopFading(){const t=this._weightInterpolant;return t!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}setEffectiveTimeScale(t){return this.timeScale=t,this._effectiveTimeScale=this.paused?0:t,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(t){return this.timeScale=this._clip.duration/t,this.stopWarping()}syncWith(t){return this.time=t.time,this.timeScale=t.timeScale,this.stopWarping()}halt(t){return this.warp(this._effectiveTimeScale,0,t)}warp(t,e,i){const s=this._mixer,n=s.time,r=this.timeScale;let o=this._timeScaleInterpolant;o===null&&(o=s._lendControlInterpolant(),this._timeScaleInterpolant=o);const a=o.parameterPositions,h=o.sampleValues;return a[0]=n,a[1]=n+i,h[0]=t/r,h[1]=e/r,this}stopWarping(){const t=this._timeScaleInterpolant;return t!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(t,e,i,s){if(!this.enabled){this._updateWeight(t);return}const n=this._startTime;if(n!==null){const a=(t-n)*i;a<0||i===0?e=0:(this._startTime=null,e=i*a)}e*=this._updateTimeScale(t);const r=this._updateTime(e),o=this._updateWeight(t);if(o>0){const a=this._interpolants,h=this._propertyBindings;switch(this.blendMode){case tr:for(let c=0,u=a.length;c!==u;++c)a[c].evaluate(r),h[c].accumulateAdditive(o);break;case _s:default:for(let c=0,u=a.length;c!==u;++c)a[c].evaluate(r),h[c].accumulate(s,o)}}}_updateWeight(t){let e=0;if(this.enabled){e=this.weight;const i=this._weightInterpolant;if(i!==null){const s=i.evaluate(t)[0];e*=s,t>i.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=e,e}_updateTimeScale(t){let e=0;if(!this.paused){e=this.timeScale;const i=this._timeScaleInterpolant;if(i!==null){const s=i.evaluate(t)[0];e*=s,t>i.parameterPositions[1]&&(this.stopWarping(),e===0?this.paused=!0:this.timeScale=e)}}return this._effectiveTimeScale=e,e}_updateTime(t){const e=this._clip.duration,i=this.loop;let s=this.time+t,n=this._loopCount;const r=i===Ca;if(t===0)return n===-1?s:r&&(n&1)===1?e-s:s;if(i===Aa){n===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));t:{if(s>=e)s=e;else if(s<0)s=0;else{this.time=s;break t}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:t<0?-1:1})}}else{if(n===-1&&(t>=0?(n=0,this._setEndings(!0,this.repetitions===0,r)):this._setEndings(this.repetitions===0,!0,r)),s>=e||s<0){const o=Math.floor(s/e);s-=e*o,n+=Math.abs(o);const a=this.repetitions-n;if(a<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=t>0?e:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:t>0?1:-1});else{if(a===1){const h=t<0;this._setEndings(h,!h,r)}else this._setEndings(!1,!1,r);this._loopCount=n,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this.time=s;if(r&&(n&1)===1)return e-s}return s}_setEndings(t,e,i){const s=this._interpolantSettings;i?(s.endingStart=Ce,s.endingEnd=Ce):(t?s.endingStart=this.zeroSlopeAtStart?Ce:Te:s.endingStart=Bi,e?s.endingEnd=this.zeroSlopeAtEnd?Ce:Te:s.endingEnd=Bi)}_scheduleFading(t,e,i){const s=this._mixer,n=s.time;let r=this._weightInterpolant;r===null&&(r=s._lendControlInterpolant(),this._weightInterpolant=r);const o=r.parameterPositions,a=r.sampleValues;return o[0]=n,a[0]=e,o[1]=n+t,a[1]=i,this}}const jf=new Float32Array(1);class Sd extends ee{constructor(t){super(),this._root=t,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(t,e){const i=t._localRoot||this._root,s=t._clip.tracks,n=s.length,r=t._propertyBindings,o=t._interpolants,a=i.uuid,h=this._bindingsByRootAndName;let c=h[a];c===void 0&&(c={},h[a]=c);for(let u=0;u!==n;++u){const d=s[u],p=d.name;let f=c[p];if(f!==void 0)++f.referenceCount,r[u]=f;else{if(f=r[u],f!==void 0){f._cacheIndex===null&&(++f.referenceCount,this._addInactiveBinding(f,a,p));continue}const m=e&&e._propertyBindings[u].binding.parsedPath;f=new Ah(q.create(i,p,m),d.ValueTypeName,d.getValueSize()),++f.referenceCount,this._addInactiveBinding(f,a,p),r[u]=f}o[u].resultBuffer=f.buffer}}_activateAction(t){if(!this._isActiveAction(t)){if(t._cacheIndex===null){const i=(t._localRoot||this._root).uuid,s=t._clip.uuid,n=this._actionsByClip[s];this._bindAction(t,n&&n.knownActions[0]),this._addInactiveAction(t,s,i)}const e=t._propertyBindings;for(let i=0,s=e.length;i!==s;++i){const n=e[i];n.useCount++===0&&(this._lendBinding(n),n.saveOriginalState())}this._lendAction(t)}}_deactivateAction(t){if(this._isActiveAction(t)){const e=t._propertyBindings;for(let i=0,s=e.length;i!==s;++i){const n=e[i];--n.useCount===0&&(n.restoreOriginalState(),this._takeBackBinding(n))}this._takeBackAction(t)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const t=this;this.stats={actions:{get total(){return t._actions.length},get inUse(){return t._nActiveActions}},bindings:{get total(){return t._bindings.length},get inUse(){return t._nActiveBindings}},controlInterpolants:{get total(){return t._controlInterpolants.length},get inUse(){return t._nActiveControlInterpolants}}}}_isActiveAction(t){const e=t._cacheIndex;return e!==null&&e<this._nActiveActions}_addInactiveAction(t,e,i){const s=this._actions,n=this._actionsByClip;let r=n[e];if(r===void 0)r={knownActions:[t],actionByRoot:{}},t._byClipCacheIndex=0,n[e]=r;else{const o=r.knownActions;t._byClipCacheIndex=o.length,o.push(t)}t._cacheIndex=s.length,s.push(t),r.actionByRoot[i]=t}_removeInactiveAction(t){const e=this._actions,i=e[e.length-1],s=t._cacheIndex;i._cacheIndex=s,e[s]=i,e.pop(),t._cacheIndex=null;const n=t._clip.uuid,r=this._actionsByClip,o=r[n],a=o.knownActions,h=a[a.length-1],c=t._byClipCacheIndex;h._byClipCacheIndex=c,a[c]=h,a.pop(),t._byClipCacheIndex=null;const u=o.actionByRoot,d=(t._localRoot||this._root).uuid;delete u[d],a.length===0&&delete r[n],this._removeInactiveBindingsForAction(t)}_removeInactiveBindingsForAction(t){const e=t._propertyBindings;for(let i=0,s=e.length;i!==s;++i){const n=e[i];--n.referenceCount===0&&this._removeInactiveBinding(n)}}_lendAction(t){const e=this._actions,i=t._cacheIndex,s=this._nActiveActions++,n=e[s];t._cacheIndex=s,e[s]=t,n._cacheIndex=i,e[i]=n}_takeBackAction(t){const e=this._actions,i=t._cacheIndex,s=--this._nActiveActions,n=e[s];t._cacheIndex=s,e[s]=t,n._cacheIndex=i,e[i]=n}_addInactiveBinding(t,e,i){const s=this._bindingsByRootAndName,n=this._bindings;let r=s[e];r===void 0&&(r={},s[e]=r),r[i]=t,t._cacheIndex=n.length,n.push(t)}_removeInactiveBinding(t){const e=this._bindings,i=t.binding,s=i.rootNode.uuid,n=i.path,r=this._bindingsByRootAndName,o=r[s],a=e[e.length-1],h=t._cacheIndex;a._cacheIndex=h,e[h]=a,e.pop(),delete o[n],Object.keys(o).length===0&&delete r[s]}_lendBinding(t){const e=this._bindings,i=t._cacheIndex,s=this._nActiveBindings++,n=e[s];t._cacheIndex=s,e[s]=t,n._cacheIndex=i,e[i]=n}_takeBackBinding(t){const e=this._bindings,i=t._cacheIndex,s=--this._nActiveBindings,n=e[s];t._cacheIndex=s,e[s]=t,n._cacheIndex=i,e[i]=n}_lendControlInterpolant(){const t=this._controlInterpolants,e=this._nActiveControlInterpolants++;let i=t[e];return i===void 0&&(i=new xr(new Float32Array(2),new Float32Array(2),1,jf),i.__cacheIndex=e,t[e]=i),i}_takeBackControlInterpolant(t){const e=this._controlInterpolants,i=t.__cacheIndex,s=--this._nActiveControlInterpolants,n=e[s];t.__cacheIndex=s,e[s]=t,n.__cacheIndex=i,e[i]=n}clipAction(t,e,i){const s=e||this._root,n=s.uuid;let r=typeof t=="string"?Li.findByName(s,t):t;const o=r!==null?r.uuid:t,a=this._actionsByClip[o];let h=null;if(i===void 0&&(r!==null?i=r.blendMode:i=_s),a!==void 0){const u=a.actionByRoot[n];if(u!==void 0&&u.blendMode===i)return u;h=a.knownActions[0],r===null&&(r=h._clip)}if(r===null)return null;const c=new Th(this,r,e,i);return this._bindAction(c,h),this._addInactiveAction(c,o,n),c}existingAction(t,e){const i=e||this._root,s=i.uuid,n=typeof t=="string"?Li.findByName(i,t):t,r=n?n.uuid:t,o=this._actionsByClip[r];return o!==void 0&&o.actionByRoot[s]||null}stopAllAction(){const t=this._actions,e=this._nActiveActions;for(let i=e-1;i>=0;--i)t[i].stop();return this}update(t){t*=this.timeScale;const e=this._actions,i=this._nActiveActions,s=this.time+=t,n=Math.sign(t),r=this._accuIndex^=1;for(let h=0;h!==i;++h)e[h]._update(s,t,n,r);const o=this._bindings,a=this._nActiveBindings;for(let h=0;h!==a;++h)o[h].apply(r);return this}setTime(t){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0;return this.update(t)}getRoot(){return this._root}uncacheClip(t){const e=this._actions,i=t.uuid,s=this._actionsByClip,n=s[i];if(n!==void 0){const r=n.knownActions;for(let o=0,a=r.length;o!==a;++o){const h=r[o];this._deactivateAction(h);const c=h._cacheIndex,u=e[e.length-1];h._cacheIndex=null,h._byClipCacheIndex=null,u._cacheIndex=c,e[c]=u,e.pop(),this._removeInactiveBindingsForAction(h)}delete s[i]}}uncacheRoot(t){const e=t.uuid,i=this._actionsByClip;for(const r in i){const o=i[r].actionByRoot,a=o[e];a!==void 0&&(this._deactivateAction(a),this._removeInactiveAction(a))}const s=this._bindingsByRootAndName,n=s[e];if(n!==void 0)for(const r in n){const o=n[r];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(t,e){const i=this.existingAction(t,e);i!==null&&(this._deactivateAction(i),this._removeInactiveAction(i))}}class Ad extends or{constructor(t=1,e=1,i=1,s={}){super(t,e,s),this.isRenderTarget3D=!0,this.depth=i,this.texture=new ar(null,t,e,i),this._setTextureOptions(s),this.texture.isRenderTargetTexture=!0}}class Sr{constructor(t){this.value=t}clone(){return new Sr(this.value.clone===void 0?this.value:this.value.clone())}}let Kf=0;class Td extends ee{constructor(){super(),this.isUniformsGroup=!0,Object.defineProperty(this,"id",{value:Kf++}),this.name="",this.usage=Fi,this.uniforms=[]}add(t){return this.uniforms.push(t),this}remove(t){const e=this.uniforms.indexOf(t);return e!==-1&&this.uniforms.splice(e,1),this}setName(t){return this.name=t,this}setUsage(t){return this.usage=t,this}dispose(){this.dispatchEvent({type:"dispose"})}copy(t){this.name=t.name,this.usage=t.usage;const e=t.uniforms;this.uniforms.length=0;for(let i=0,s=e.length;i<s;i++){const n=Array.isArray(e[i])?e[i]:[e[i]];for(let r=0;r<n.length;r++)this.uniforms.push(n[r].clone())}return this}clone(){return new this.constructor().copy(this)}}class Cd extends Is{constructor(t,e,i=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){const e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){const e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}}class Id{constructor(t,e,i,s,n,r=!1){this.isGLBufferAttribute=!0,this.name="",this.buffer=t,this.type=e,this.itemSize=i,this.elementSize=s,this.count=n,this.normalized=r,this.version=0}set needsUpdate(t){t===!0&&this.version++}setBuffer(t){return this.buffer=t,this}setType(t,e){return this.type=t,this.elementSize=e,this}setItemSize(t){return this.itemSize=t,this}setCount(t){return this.count=t,this}}const Vl=new L;class zd{constructor(t,e,i=0,s=1/0){this.ray=new ei(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new hr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Vl.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Vl),this}intersectObject(t,e=!0,i=[]){return bo(t,this,i,e),i.sort(Dl),i}intersectObjects(t,e=!0,i=[]){for(let s=0,n=t.length;s<n;s++)bo(t[s],this,i,e);return i.sort(Dl),i}}function Dl(l,t){return l.distance-t.distance}function bo(l,t,e,i){let s=!0;if(l.layers.test(t.layers)&&l.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){const n=l.children;for(let r=0,o=n.length;r<o;r++)bo(n[r],t,e,!0)}}class Bd{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=tm.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function tm(){this._document.hidden===!1&&this.reset()}class Fd{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=O(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(O(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Rd{constructor(t=1,e=0,i=0){this.radius=t,this.theta=e,this.y=i}set(t,e,i){return this.radius=t,this.theta=e,this.y=i,this}copy(t){return this.radius=t.radius,this.theta=t.theta,this.y=t.y,this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+i*i),this.theta=Math.atan2(t,i),this.y=e,this}clone(){return new this.constructor().copy(this)}}class Ar{constructor(t,e,i,s){Ar.prototype.isMatrix2=!0,this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){const n=this.elements;return n[0]=t,n[2]=e,n[1]=i,n[3]=s,this}}const Ul=new C;class Ed{constructor(t=new C(1/0,1/0),e=new C(-1/0,-1/0)){this.isBox2=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Ul.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(t){return this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ul).distanceTo(t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Wl=new b,Ln=new b,Ti=new b,Ci=new b,wo=new b,em=new b,im=new b;class kd{constructor(t=new b,e=new b){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){Wl.subVectors(t,this.start),Ln.subVectors(this.end,this.start);const i=Ln.dot(Ln);let n=Ln.dot(Wl)/i;return e&&(n=O(n,0,1)),n}closestPointToPoint(t,e,i){const s=this.closestPointToPointParameter(t,e);return this.delta(i).multiplyScalar(s).add(this.start)}distanceSqToLine3(t,e=em,i=im){const s=10000000000000001e-32;let n,r;const o=this.start,a=t.start,h=this.end,c=t.end;Ti.subVectors(h,o),Ci.subVectors(c,a),wo.subVectors(o,a);const u=Ti.dot(Ti),d=Ci.dot(Ci),p=Ci.dot(wo);if(u<=s&&d<=s)return e.copy(o),i.copy(a),e.sub(i),e.dot(e);if(u<=s)n=0,r=p/d,r=O(r,0,1);else{const f=Ti.dot(wo);if(d<=s)r=0,n=O(-f/u,0,1);else{const m=Ti.dot(Ci),y=u*d-m*m;y!==0?n=O((m*p-f*d)/y,0,1):n=0,r=(m*n+p)/d,r<0?(r=0,n=O(-f/u,0,1)):r>1&&(r=1,n=O((m-f)/u,0,1))}}return e.copy(o).add(Ti.multiplyScalar(n)),i.copy(a).add(Ci.multiplyScalar(r)),e.sub(i),e.dot(e)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}}const Hl=new b;class Pd extends G{constructor(t,e){super(),this.light=t,this.matrixAutoUpdate=!1,this.color=e,this.type="SpotLightHelper";const i=new U,s=[0,0,0,0,0,1,0,0,0,1,0,1,0,0,0,-1,0,1,0,0,0,0,1,1,0,0,0,0,-1,1];for(let r=0,o=1,a=32;r<a;r++,o++){const h=r/a*Math.PI*2,c=o/a*Math.PI*2;s.push(Math.cos(h),Math.sin(h),1,Math.cos(c),Math.sin(c),1)}i.setAttribute("position",new F(s,3));const n=new gt({fog:!1,toneMapped:!1});this.cone=new Qt(i,n),this.add(this.cone),this.update()}dispose(){this.cone.geometry.dispose(),this.cone.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),this.parent?(this.parent.updateWorldMatrix(!0),this.matrix.copy(this.parent.matrixWorld).invert().multiply(this.light.matrixWorld)):this.matrix.copy(this.light.matrixWorld),this.matrixWorld.copy(this.light.matrixWorld);const t=this.light.distance?this.light.distance:1e3,e=t*Math.tan(this.light.angle);this.cone.scale.set(e,e,t),Hl.setFromMatrixPosition(this.light.target.matrixWorld),this.cone.lookAt(Hl),this.color!==void 0?this.cone.material.color.set(this.color):this.cone.material.color.copy(this.light.color)}}const Se=new b,Vn=new L,Mo=new L;class Od extends Qt{constructor(t){const e=Gl(t),i=new U,s=[],n=[];for(let h=0;h<e.length;h++){const c=e[h];c.parent&&c.parent.isBone&&(s.push(0,0,0),s.push(0,0,0),n.push(0,0,0),n.push(0,0,0))}i.setAttribute("position",new F(s,3)),i.setAttribute("color",new F(n,3));const r=new gt({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(i,r),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=t,this.bones=e,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1;const o=new N(255),a=new N(65280);this.setColors(o,a)}updateMatrixWorld(t){const e=this.bones,i=this.geometry,s=i.getAttribute("position");Mo.copy(this.root.matrixWorld).invert();for(let n=0,r=0;n<e.length;n++){const o=e[n];o.parent&&o.parent.isBone&&(Vn.multiplyMatrices(Mo,o.matrixWorld),Se.setFromMatrixPosition(Vn),s.setXYZ(r,Se.x,Se.y,Se.z),Vn.multiplyMatrices(Mo,o.parent.matrixWorld),Se.setFromMatrixPosition(Vn),s.setXYZ(r+1,Se.x,Se.y,Se.z),r+=2)}i.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(t)}setColors(t,e){const s=this.geometry.getAttribute("color");for(let n=0;n<s.count;n+=2)s.setXYZ(n,t.r,t.g,t.b),s.setXYZ(n+1,e.r,e.g,e.b);return s.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}}function Gl(l){const t=[];l.isBone===!0&&t.push(l);for(let e=0;e<l.children.length;e++)t.push(...Gl(l.children[e]));return t}class Nd extends Pt{constructor(t,e,i){const s=new Gi(e,4,2),n=new Be({wireframe:!0,fog:!1,toneMapped:!1});super(s,n),this.light=t,this.color=i,this.type="PointLightHelper",this.matrix=this.light.matrixWorld,this.matrixAutoUpdate=!1,this.update()}dispose(){this.geometry.dispose(),this.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.color!==void 0?this.material.color.set(this.color):this.material.color.copy(this.light.color)}}const sm=new b,ql=new N,Jl=new N;class Ld extends G{constructor(t,e,i){super(),this.light=t,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.color=i,this.type="HemisphereLightHelper";const s=new Hi(e);s.rotateY(Math.PI*.5),this.material=new Be({wireframe:!0,fog:!1,toneMapped:!1}),this.color===void 0&&(this.material.vertexColors=!0);const n=s.getAttribute("position"),r=new Float32Array(n.count*3);s.setAttribute("color",new Y(r,3)),this.add(new Pt(s,this.material)),this.update()}dispose(){this.children[0].geometry.dispose(),this.children[0].material.dispose()}update(){const t=this.children[0];if(this.color!==void 0)this.material.color.set(this.color);else{const e=t.geometry.getAttribute("color");ql.copy(this.light.color),Jl.copy(this.light.groundColor);for(let i=0,s=e.count;i<s;i++){const n=i<s/2?ql:Jl;e.setXYZ(i,n.r,n.g,n.b)}e.needsUpdate=!0}this.light.updateWorldMatrix(!0,!1),t.lookAt(sm.setFromMatrixPosition(this.light.matrixWorld).negate())}}class Vd extends Qt{constructor(t=10,e=10,i=4473924,s=8947848){i=new N(i),s=new N(s);const n=e/2,r=t/e,o=t/2,a=[],h=[];for(let d=0,p=0,f=-o;d<=e;d++,f+=r){a.push(-o,0,f,o,0,f),a.push(f,0,-o,f,0,o);const m=d===n?i:s;m.toArray(h,p),p+=3,m.toArray(h,p),p+=3,m.toArray(h,p),p+=3,m.toArray(h,p),p+=3}const c=new U;c.setAttribute("position",new F(a,3)),c.setAttribute("color",new F(h,3));const u=new gt({vertexColors:!0,toneMapped:!1});super(c,u),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}class Dd extends Qt{constructor(t=10,e=16,i=8,s=64,n=4473924,r=8947848){n=new N(n),r=new N(r);const o=[],a=[];if(e>1)for(let u=0;u<e;u++){const d=u/e*(Math.PI*2),p=Math.sin(d)*t,f=Math.cos(d)*t;o.push(0,0,0),o.push(p,0,f);const m=u&1?n:r;a.push(m.r,m.g,m.b),a.push(m.r,m.g,m.b)}for(let u=0;u<i;u++){const d=u&1?n:r,p=t-t/i*u;for(let f=0;f<s;f++){let m=f/s*(Math.PI*2),y=Math.sin(m)*p,g=Math.cos(m)*p;o.push(y,0,g),a.push(d.r,d.g,d.b),m=(f+1)/s*(Math.PI*2),y=Math.sin(m)*p,g=Math.cos(m)*p,o.push(y,0,g),a.push(d.r,d.g,d.b)}}const h=new U;h.setAttribute("position",new F(o,3)),h.setAttribute("color",new F(a,3));const c=new gt({vertexColors:!0,toneMapped:!1});super(h,c),this.type="PolarGridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}const Xl=new b,Dn=new b,Zl=new b;class Ud extends G{constructor(t,e,i){super(),this.light=t,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.color=i,this.type="DirectionalLightHelper",e===void 0&&(e=1);let s=new U;s.setAttribute("position",new F([-e,e,0,e,e,0,e,-e,0,-e,-e,0,-e,e,0],3));const n=new gt({fog:!1,toneMapped:!1});this.lightPlane=new me(s,n),this.add(this.lightPlane),s=new U,s.setAttribute("position",new F([0,0,0,0,0,1],3)),this.targetLine=new me(s,n),this.add(this.targetLine),this.update()}dispose(){this.lightPlane.geometry.dispose(),this.lightPlane.material.dispose(),this.targetLine.geometry.dispose(),this.targetLine.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),Xl.setFromMatrixPosition(this.light.matrixWorld),Dn.setFromMatrixPosition(this.light.target.matrixWorld),Zl.subVectors(Dn,Xl),this.lightPlane.lookAt(Dn),this.color!==void 0?(this.lightPlane.material.color.set(this.color),this.targetLine.material.color.set(this.color)):(this.lightPlane.material.color.copy(this.light.color),this.targetLine.material.color.copy(this.light.color)),this.targetLine.lookAt(Dn),this.targetLine.scale.z=Zl.length()}}const Un=new b,et=new Ts;class Wd extends Qt{constructor(t){const e=new U,i=new gt({color:16777215,vertexColors:!0,toneMapped:!1}),s=[],n=[],r={};o("n1","n2"),o("n2","n4"),o("n4","n3"),o("n3","n1"),o("f1","f2"),o("f2","f4"),o("f4","f3"),o("f3","f1"),o("n1","f1"),o("n2","f2"),o("n3","f3"),o("n4","f4"),o("p","n1"),o("p","n2"),o("p","n3"),o("p","n4"),o("u1","u2"),o("u2","u3"),o("u3","u1"),o("c","t"),o("p","c"),o("cn1","cn2"),o("cn3","cn4"),o("cf1","cf2"),o("cf3","cf4");function o(f,m){a(f),a(m)}function a(f){s.push(0,0,0),n.push(0,0,0),r[f]===void 0&&(r[f]=[]),r[f].push(s.length/3-1)}e.setAttribute("position",new F(s,3)),e.setAttribute("color",new F(n,3)),super(e,i),this.type="CameraHelper",this.camera=t,this.camera.updateProjectionMatrix&&this.camera.updateProjectionMatrix(),this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.pointMap=r,this.update();const h=new N(16755200),c=new N(16711680),u=new N(43775),d=new N(16777215),p=new N(3355443);this.setColors(h,c,u,d,p)}setColors(t,e,i,s,n){const o=this.geometry.getAttribute("color");return o.setXYZ(0,t.r,t.g,t.b),o.setXYZ(1,t.r,t.g,t.b),o.setXYZ(2,t.r,t.g,t.b),o.setXYZ(3,t.r,t.g,t.b),o.setXYZ(4,t.r,t.g,t.b),o.setXYZ(5,t.r,t.g,t.b),o.setXYZ(6,t.r,t.g,t.b),o.setXYZ(7,t.r,t.g,t.b),o.setXYZ(8,t.r,t.g,t.b),o.setXYZ(9,t.r,t.g,t.b),o.setXYZ(10,t.r,t.g,t.b),o.setXYZ(11,t.r,t.g,t.b),o.setXYZ(12,t.r,t.g,t.b),o.setXYZ(13,t.r,t.g,t.b),o.setXYZ(14,t.r,t.g,t.b),o.setXYZ(15,t.r,t.g,t.b),o.setXYZ(16,t.r,t.g,t.b),o.setXYZ(17,t.r,t.g,t.b),o.setXYZ(18,t.r,t.g,t.b),o.setXYZ(19,t.r,t.g,t.b),o.setXYZ(20,t.r,t.g,t.b),o.setXYZ(21,t.r,t.g,t.b),o.setXYZ(22,t.r,t.g,t.b),o.setXYZ(23,t.r,t.g,t.b),o.setXYZ(24,e.r,e.g,e.b),o.setXYZ(25,e.r,e.g,e.b),o.setXYZ(26,e.r,e.g,e.b),o.setXYZ(27,e.r,e.g,e.b),o.setXYZ(28,e.r,e.g,e.b),o.setXYZ(29,e.r,e.g,e.b),o.setXYZ(30,e.r,e.g,e.b),o.setXYZ(31,e.r,e.g,e.b),o.setXYZ(32,i.r,i.g,i.b),o.setXYZ(33,i.r,i.g,i.b),o.setXYZ(34,i.r,i.g,i.b),o.setXYZ(35,i.r,i.g,i.b),o.setXYZ(36,i.r,i.g,i.b),o.setXYZ(37,i.r,i.g,i.b),o.setXYZ(38,s.r,s.g,s.b),o.setXYZ(39,s.r,s.g,s.b),o.setXYZ(40,n.r,n.g,n.b),o.setXYZ(41,n.r,n.g,n.b),o.setXYZ(42,n.r,n.g,n.b),o.setXYZ(43,n.r,n.g,n.b),o.setXYZ(44,n.r,n.g,n.b),o.setXYZ(45,n.r,n.g,n.b),o.setXYZ(46,n.r,n.g,n.b),o.setXYZ(47,n.r,n.g,n.b),o.setXYZ(48,n.r,n.g,n.b),o.setXYZ(49,n.r,n.g,n.b),o.needsUpdate=!0,this}update(){const t=this.geometry,e=this.pointMap,i=1,s=1;let n,r;if(et.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse),this.camera.reversedDepth===!0)n=1,r=0;else if(this.camera.coordinateSystem===Dt)n=-1,r=1;else if(this.camera.coordinateSystem===Ke)n=0,r=1;else throw new Error("THREE.CameraHelper.update(): Invalid coordinate system: "+this.camera.coordinateSystem);st("c",e,t,et,0,0,n),st("t",e,t,et,0,0,r),st("n1",e,t,et,-i,-s,n),st("n2",e,t,et,i,-s,n),st("n3",e,t,et,-i,s,n),st("n4",e,t,et,i,s,n),st("f1",e,t,et,-i,-s,r),st("f2",e,t,et,i,-s,r),st("f3",e,t,et,-i,s,r),st("f4",e,t,et,i,s,r),st("u1",e,t,et,i*.7,s*1.1,n),st("u2",e,t,et,-i*.7,s*1.1,n),st("u3",e,t,et,0,s*2,n),st("cf1",e,t,et,-i,0,r),st("cf2",e,t,et,i,0,r),st("cf3",e,t,et,0,-s,r),st("cf4",e,t,et,0,s,r),st("cn1",e,t,et,-i,0,n),st("cn2",e,t,et,i,0,n),st("cn3",e,t,et,0,-s,n),st("cn4",e,t,et,0,s,n),t.getAttribute("position").needsUpdate=!0}dispose(){this.geometry.dispose(),this.material.dispose()}}function st(l,t,e,i,s,n,r){Un.set(s,n,r).unproject(i);const o=t[l];if(o!==void 0){const a=e.getAttribute("position");for(let h=0,c=o.length;h<c;h++)a.setXYZ(o[h],Un.x,Un.y,Un.z)}}const Wn=new dt;class Hd extends Qt{constructor(t,e=16776960){const i=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),s=new Float32Array(24),n=new U;n.setIndex(new Y(i,1)),n.setAttribute("position",new Y(s,3)),super(n,new gt({color:e,toneMapped:!1})),this.object=t,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&Wn.setFromObject(this.object),Wn.isEmpty())return;const t=Wn.min,e=Wn.max,i=this.geometry.attributes.position,s=i.array;s[0]=e.x,s[1]=e.y,s[2]=e.z,s[3]=t.x,s[4]=e.y,s[5]=e.z,s[6]=t.x,s[7]=t.y,s[8]=e.z,s[9]=e.x,s[10]=t.y,s[11]=e.z,s[12]=e.x,s[13]=e.y,s[14]=t.z,s[15]=t.x,s[16]=e.y,s[17]=t.z,s[18]=t.x,s[19]=t.y,s[20]=t.z,s[21]=e.x,s[22]=t.y,s[23]=t.z,i.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(t){return this.object=t,this.update(),this}copy(t,e){return super.copy(t,e),this.object=t.object,this}dispose(){this.geometry.dispose(),this.material.dispose()}}class Gd extends Qt{constructor(t,e=16776960){const i=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),s=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],n=new U;n.setIndex(new Y(i,1)),n.setAttribute("position",new F(s,3)),super(n,new gt({color:e,toneMapped:!1})),this.box=t,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(t){const e=this.box;e.isEmpty()||(e.getCenter(this.position),e.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(t))}dispose(){this.geometry.dispose(),this.material.dispose()}}class qd extends me{constructor(t,e=1,i=16776960){const s=i,n=[1,-1,0,-1,1,0,-1,-1,0,1,1,0,-1,1,0,-1,-1,0,1,-1,0,1,1,0],r=new U;r.setAttribute("position",new F(n,3)),r.computeBoundingSphere(),super(r,new gt({color:s,toneMapped:!1})),this.type="PlaneHelper",this.plane=t,this.size=e;const o=[1,1,0,-1,1,0,-1,-1,0,1,1,0,-1,-1,0,1,-1,0],a=new U;a.setAttribute("position",new F(o,3)),a.computeBoundingSphere(),this.add(new Pt(a,new Be({color:s,opacity:.2,transparent:!0,depthWrite:!1,toneMapped:!1})))}updateMatrixWorld(t){this.position.set(0,0,0),this.scale.set(.5*this.size,.5*this.size,1),this.lookAt(this.plane.normal),this.translateZ(-this.plane.constant),super.updateMatrixWorld(t)}dispose(){this.geometry.dispose(),this.material.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}}const Yl=new b;let Hn,_o;class Jd extends G{constructor(t=new b(0,0,1),e=new b(0,0,0),i=1,s=16776960,n=i*.2,r=n*.2){super(),this.type="ArrowHelper",Hn===void 0&&(Hn=new U,Hn.setAttribute("position",new F([0,0,0,0,1,0],3)),_o=new Wi(.5,1,5,1),_o.translate(0,-.5,0)),this.position.copy(e),this.line=new me(Hn,new gt({color:s,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new Pt(_o,new Be({color:s,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(t),this.setLength(i,n,r)}setDirection(t){if(t.y>.99999)this.quaternion.set(0,0,0,1);else if(t.y<-.99999)this.quaternion.set(1,0,0,0);else{Yl.set(t.z,0,-t.x).normalize();const e=Math.acos(t.y);this.quaternion.setFromAxisAngle(Yl,e)}}setLength(t,e=t*.2,i=e*.2){this.line.scale.set(1,Math.max(1e-4,t-e),1),this.line.updateMatrix(),this.cone.scale.set(i,e,i),this.cone.position.y=t,this.cone.updateMatrix()}setColor(t){this.line.material.color.set(t),this.cone.material.color.set(t)}copy(t){return super.copy(t,!1),this.line.copy(t.line),this.cone.copy(t.cone),this}dispose(){this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}}class Xd extends Qt{constructor(t=1){const e=[0,0,0,t,0,0,0,0,0,0,t,0,0,0,0,0,0,t],i=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],s=new U;s.setAttribute("position",new F(e,3)),s.setAttribute("color",new F(i,3));const n=new gt({vertexColors:!0,toneMapped:!1});super(s,n),this.type="AxesHelper"}setColors(t,e,i){const s=new N,n=this.geometry.attributes.color.array;return s.set(t),s.toArray(n,0),s.toArray(n,3),s.set(e),s.toArray(n,6),s.toArray(n,9),s.set(i),s.toArray(n,12),s.toArray(n,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}}class Zd{constructor(){this.type="ShapePath",this.color=new N,this.subPaths=[],this.currentPath=null}moveTo(t,e){return this.currentPath=new Rs,this.subPaths.push(this.currentPath),this.currentPath.moveTo(t,e),this}lineTo(t,e){return this.currentPath.lineTo(t,e),this}quadraticCurveTo(t,e,i,s){return this.currentPath.quadraticCurveTo(t,e,i,s),this}bezierCurveTo(t,e,i,s,n,r){return this.currentPath.bezierCurveTo(t,e,i,s,n,r),this}splineThru(t){return this.currentPath.splineThru(t),this}toShapes(t){function e(g){const w=[];for(let x=0,M=g.length;x<M;x++){const _=g[x],v=new Re;v.curves=_.curves,w.push(v)}return w}function i(g,w){const x=w.length;let M=!1;for(let _=x-1,v=0;v<x;_=v++){let A=w[_],S=w[v],T=S.x-A.x,I=S.y-A.y;if(Math.abs(I)>Number.EPSILON){if(I<0&&(A=w[v],T=-T,S=w[_],I=-I),g.y<A.y||g.y>S.y)continue;if(g.y===A.y){if(g.x===A.x)return!0}else{const E=I*(g.x-A.x)-T*(g.y-A.y);if(E===0)return!0;if(E<0)continue;M=!M}}else{if(g.y!==A.y)continue;if(S.x<=g.x&&g.x<=A.x||A.x<=g.x&&g.x<=S.x)return!0}}return M}const s=Gt.isClockWise,n=this.subPaths;if(n.length===0)return[];let r,o,a;const h=[];if(n.length===1)return o=n[0],a=new Re,a.curves=o.curves,h.push(a),h;let c=!s(n[0].getPoints());c=t?!c:c;const u=[],d=[];let p=[],f=0,m;d[f]=void 0,p[f]=[];for(let g=0,w=n.length;g<w;g++)o=n[g],m=o.getPoints(),r=s(m),r=t?!r:r,r?(!c&&d[f]&&f++,d[f]={s:new Re,p:m},d[f].s.curves=o.curves,c&&f++,p[f]=[]):p[f].push({h:o,p:m[0]});if(!d[0])return e(n);if(d.length>1){let g=!1,w=0;for(let x=0,M=d.length;x<M;x++)u[x]=[];for(let x=0,M=d.length;x<M;x++){const _=p[x];for(let v=0;v<_.length;v++){const A=_[v];let S=!0;for(let T=0;T<d.length;T++)i(A.p,d[T].p)&&(x!==T&&w++,S?(S=!1,u[T].push(A)):g=!0);S&&u[x].push(A)}}w>0&&g===!1&&(p=u)}let y;for(let g=0,w=d.length;g<w;g++){a=d[g].s,h.push(a),y=p[g];for(let x=0,M=y.length;x<M;x++)a.holes.push(y[x].h)}return h}}class Yd extends ee{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}}function nm(l,t){const e=l.image&&l.image.width?l.image.width/l.image.height:1;return e>t?(l.repeat.x=1,l.repeat.y=e/t,l.offset.x=0,l.offset.y=(1-l.repeat.y)/2):(l.repeat.x=t/e,l.repeat.y=1,l.offset.x=(1-l.repeat.x)/2,l.offset.y=0),l}function rm(l,t){const e=l.image&&l.image.width?l.image.width/l.image.height:1;return e>t?(l.repeat.x=t/e,l.repeat.y=1,l.offset.x=(1-l.repeat.x)/2,l.offset.y=0):(l.repeat.x=1,l.repeat.y=e/t,l.offset.x=0,l.offset.y=(1-l.repeat.y)/2),l}function om(l){return l.repeat.x=1,l.repeat.y=1,l.offset.x=0,l.offset.y=0,l}function Ch(l,t,e,i){const s=am(i);switch(e){case Uo:return l*t;case jn:return l*t/s.components*s.byteLength;case Kn:return l*t/s.components*s.byteLength;case Go:return l*t*2/s.components*s.byteLength;case qo:return l*t*2/s.components*s.byteLength;case Wo:return l*t*3/s.components*s.byteLength;case je:return l*t*4/s.components*s.byteLength;case Jo:return l*t*4/s.components*s.byteLength;case Xo:case Zo:return Math.floor((l+3)/4)*Math.floor((t+3)/4)*8;case Yo:case $o:return Math.floor((l+3)/4)*Math.floor((t+3)/4)*16;case jo:case ta:return Math.max(l,16)*Math.max(t,8)/4;case Qo:case Ko:return Math.max(l,8)*Math.max(t,8)/2;case ea:case ia:return Math.floor((l+3)/4)*Math.floor((t+3)/4)*8;case sa:return Math.floor((l+3)/4)*Math.floor((t+3)/4)*16;case na:return Math.floor((l+3)/4)*Math.floor((t+3)/4)*16;case ra:return Math.floor((l+4)/5)*Math.floor((t+3)/4)*16;case oa:return Math.floor((l+4)/5)*Math.floor((t+4)/5)*16;case aa:return Math.floor((l+5)/6)*Math.floor((t+4)/5)*16;case ha:return Math.floor((l+5)/6)*Math.floor((t+5)/6)*16;case la:return Math.floor((l+7)/8)*Math.floor((t+4)/5)*16;case ca:return Math.floor((l+7)/8)*Math.floor((t+5)/6)*16;case ua:return Math.floor((l+7)/8)*Math.floor((t+7)/8)*16;case da:return Math.floor((l+9)/10)*Math.floor((t+4)/5)*16;case pa:return Math.floor((l+9)/10)*Math.floor((t+5)/6)*16;case fa:return Math.floor((l+9)/10)*Math.floor((t+7)/8)*16;case ma:return Math.floor((l+9)/10)*Math.floor((t+9)/10)*16;case ya:return Math.floor((l+11)/12)*Math.floor((t+9)/10)*16;case ga:return Math.floor((l+11)/12)*Math.floor((t+11)/12)*16;case xa:case ba:case wa:return Math.ceil(l/4)*Math.ceil(t/4)*16;case Ma:case _a:return Math.ceil(l/4)*Math.ceil(t/4)*8;case va:case Sa:return Math.ceil(l/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function am(l){switch(l){case xs:case Ro:return{byteLength:1,components:1};case ko:case Eo:case Oo:return{byteLength:2,components:1};case No:case Lo:return{byteLength:2,components:4};case bs:case Po:case Ae:return{byteLength:4,components:1};case Vo:case Do:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${l}.`)}class $d{static contain(t,e){return nm(t,e)}static cover(t,e){return rm(t,e)}static fill(t){return om(t)}static getByteLength(t,e,i,s){return Ch(t,e,i,s)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");

})(core);
const webgl={exports:{}};
(function(module,require){var Nt=Object.defineProperty;var In=Object.getOwnPropertyDescriptor;var yn=Object.getOwnPropertyNames;var Nn=Object.prototype.hasOwnProperty;var Fn=(e,i)=>{for(var n in i)Nt(e,n,{get:i[n],enumerable:!0})},On=(e,i,n,a)=>{if(i&&typeof i=="object"||typeof i=="function")for(let f of yn(i))!Nn.call(e,f)&&f!==n&&Nt(e,f,{get:()=>i[f],enumerable:!(a=In(i,f))||a.enumerable});return e};var Bn=e=>On(Nt({},"__esModule",{value:!0}),e);var Es={};Fn(Es,{ACESFilmicToneMapping:()=>t.ACESFilmicToneMapping,AddEquation:()=>t.AddEquation,AddOperation:()=>t.AddOperation,AdditiveAnimationBlendMode:()=>r.AdditiveAnimationBlendMode,AdditiveBlending:()=>t.AdditiveBlending,AgXToneMapping:()=>t.AgXToneMapping,AlphaFormat:()=>t.AlphaFormat,AlwaysCompare:()=>t.AlwaysCompare,AlwaysDepth:()=>t.AlwaysDepth,AlwaysStencilFunc:()=>r.AlwaysStencilFunc,AmbientLight:()=>r.AmbientLight,AnimationAction:()=>r.AnimationAction,AnimationClip:()=>r.AnimationClip,AnimationLoader:()=>r.AnimationLoader,AnimationMixer:()=>r.AnimationMixer,AnimationObjectGroup:()=>r.AnimationObjectGroup,AnimationUtils:()=>r.AnimationUtils,ArcCurve:()=>r.ArcCurve,ArrayCamera:()=>t.ArrayCamera,ArrowHelper:()=>r.ArrowHelper,AttachedBindMode:()=>r.AttachedBindMode,Audio:()=>r.Audio,AudioAnalyser:()=>r.AudioAnalyser,AudioContext:()=>r.AudioContext,AudioListener:()=>r.AudioListener,AudioLoader:()=>r.AudioLoader,AxesHelper:()=>r.AxesHelper,BackSide:()=>t.BackSide,BasicDepthPacking:()=>r.BasicDepthPacking,BasicShadowMap:()=>r.BasicShadowMap,BatchedMesh:()=>r.BatchedMesh,Bone:()=>r.Bone,BooleanKeyframeTrack:()=>r.BooleanKeyframeTrack,Box2:()=>r.Box2,Box3:()=>r.Box3,Box3Helper:()=>r.Box3Helper,BoxGeometry:()=>t.BoxGeometry,BoxHelper:()=>r.BoxHelper,BufferAttribute:()=>t.BufferAttribute,BufferGeometry:()=>t.BufferGeometry,BufferGeometryLoader:()=>r.BufferGeometryLoader,ByteType:()=>t.ByteType,Cache:()=>r.Cache,Camera:()=>r.Camera,CameraHelper:()=>r.CameraHelper,CanvasTexture:()=>r.CanvasTexture,CapsuleGeometry:()=>r.CapsuleGeometry,CatmullRomCurve3:()=>r.CatmullRomCurve3,CineonToneMapping:()=>t.CineonToneMapping,CircleGeometry:()=>r.CircleGeometry,ClampToEdgeWrapping:()=>t.ClampToEdgeWrapping,Clock:()=>r.Clock,Color:()=>t.Color,ColorKeyframeTrack:()=>r.ColorKeyframeTrack,ColorManagement:()=>t.ColorManagement,CompressedArrayTexture:()=>r.CompressedArrayTexture,CompressedCubeTexture:()=>r.CompressedCubeTexture,CompressedTexture:()=>r.CompressedTexture,CompressedTextureLoader:()=>r.CompressedTextureLoader,ConeGeometry:()=>r.ConeGeometry,ConstantAlphaFactor:()=>t.ConstantAlphaFactor,ConstantColorFactor:()=>t.ConstantColorFactor,Controls:()=>r.Controls,CubeCamera:()=>r.CubeCamera,CubeReflectionMapping:()=>t.CubeReflectionMapping,CubeRefractionMapping:()=>t.CubeRefractionMapping,CubeTexture:()=>t.CubeTexture,CubeTextureLoader:()=>r.CubeTextureLoader,CubeUVReflectionMapping:()=>t.CubeUVReflectionMapping,CubicBezierCurve:()=>r.CubicBezierCurve,CubicBezierCurve3:()=>r.CubicBezierCurve3,CubicInterpolant:()=>r.CubicInterpolant,CullFaceBack:()=>t.CullFaceBack,CullFaceFront:()=>t.CullFaceFront,CullFaceFrontBack:()=>r.CullFaceFrontBack,CullFaceNone:()=>t.CullFaceNone,Curve:()=>r.Curve,CurvePath:()=>r.CurvePath,CustomBlending:()=>t.CustomBlending,CustomToneMapping:()=>t.CustomToneMapping,CylinderGeometry:()=>r.CylinderGeometry,Cylindrical:()=>r.Cylindrical,Data3DTexture:()=>t.Data3DTexture,DataArrayTexture:()=>t.DataArrayTexture,DataTexture:()=>r.DataTexture,DataTextureLoader:()=>r.DataTextureLoader,DataUtils:()=>r.DataUtils,DecrementStencilOp:()=>r.DecrementStencilOp,DecrementWrapStencilOp:()=>r.DecrementWrapStencilOp,DefaultLoadingManager:()=>r.DefaultLoadingManager,DepthFormat:()=>t.DepthFormat,DepthStencilFormat:()=>t.DepthStencilFormat,DepthTexture:()=>t.DepthTexture,DetachedBindMode:()=>r.DetachedBindMode,DirectionalLight:()=>r.DirectionalLight,DirectionalLightHelper:()=>r.DirectionalLightHelper,DiscreteInterpolant:()=>r.DiscreteInterpolant,DodecahedronGeometry:()=>r.DodecahedronGeometry,DoubleSide:()=>t.DoubleSide,DstAlphaFactor:()=>t.DstAlphaFactor,DstColorFactor:()=>t.DstColorFactor,DynamicCopyUsage:()=>r.DynamicCopyUsage,DynamicDrawUsage:()=>r.DynamicDrawUsage,DynamicReadUsage:()=>r.DynamicReadUsage,EdgesGeometry:()=>r.EdgesGeometry,EllipseCurve:()=>r.EllipseCurve,EqualCompare:()=>t.EqualCompare,EqualDepth:()=>t.EqualDepth,EqualStencilFunc:()=>r.EqualStencilFunc,EquirectangularReflectionMapping:()=>t.EquirectangularReflectionMapping,EquirectangularRefractionMapping:()=>t.EquirectangularRefractionMapping,Euler:()=>t.Euler,EventDispatcher:()=>t.EventDispatcher,ExternalTexture:()=>t.ExternalTexture,ExtrudeGeometry:()=>r.ExtrudeGeometry,FileLoader:()=>r.FileLoader,Float16BufferAttribute:()=>r.Float16BufferAttribute,Float32BufferAttribute:()=>r.Float32BufferAttribute,FloatType:()=>t.FloatType,Fog:()=>r.Fog,FogExp2:()=>r.FogExp2,FramebufferTexture:()=>r.FramebufferTexture,FrontSide:()=>t.FrontSide,Frustum:()=>t.Frustum,FrustumArray:()=>r.FrustumArray,GLBufferAttribute:()=>r.GLBufferAttribute,GLSL1:()=>r.GLSL1,GLSL3:()=>t.GLSL3,GreaterCompare:()=>t.GreaterCompare,GreaterDepth:()=>t.GreaterDepth,GreaterEqualCompare:()=>t.GreaterEqualCompare,GreaterEqualDepth:()=>t.GreaterEqualDepth,GreaterEqualStencilFunc:()=>r.GreaterEqualStencilFunc,GreaterStencilFunc:()=>r.GreaterStencilFunc,GridHelper:()=>r.GridHelper,Group:()=>r.Group,HalfFloatType:()=>t.HalfFloatType,HemisphereLight:()=>r.HemisphereLight,HemisphereLightHelper:()=>r.HemisphereLightHelper,IcosahedronGeometry:()=>r.IcosahedronGeometry,ImageBitmapLoader:()=>r.ImageBitmapLoader,ImageLoader:()=>r.ImageLoader,ImageUtils:()=>r.ImageUtils,IncrementStencilOp:()=>r.IncrementStencilOp,IncrementWrapStencilOp:()=>r.IncrementWrapStencilOp,InstancedBufferAttribute:()=>r.InstancedBufferAttribute,InstancedBufferGeometry:()=>r.InstancedBufferGeometry,InstancedInterleavedBuffer:()=>r.InstancedInterleavedBuffer,InstancedMesh:()=>r.InstancedMesh,Int16BufferAttribute:()=>r.Int16BufferAttribute,Int32BufferAttribute:()=>r.Int32BufferAttribute,Int8BufferAttribute:()=>r.Int8BufferAttribute,IntType:()=>t.IntType,InterleavedBuffer:()=>r.InterleavedBuffer,InterleavedBufferAttribute:()=>r.InterleavedBufferAttribute,Interpolant:()=>r.Interpolant,InterpolateDiscrete:()=>r.InterpolateDiscrete,InterpolateLinear:()=>r.InterpolateLinear,InterpolateSmooth:()=>r.InterpolateSmooth,InterpolationSamplingMode:()=>r.InterpolationSamplingMode,InterpolationSamplingType:()=>r.InterpolationSamplingType,InvertStencilOp:()=>r.InvertStencilOp,KeepStencilOp:()=>r.KeepStencilOp,KeyframeTrack:()=>r.KeyframeTrack,LOD:()=>r.LOD,LatheGeometry:()=>r.LatheGeometry,Layers:()=>t.Layers,LessCompare:()=>t.LessCompare,LessDepth:()=>t.LessDepth,LessEqualCompare:()=>t.LessEqualCompare,LessEqualDepth:()=>t.LessEqualDepth,LessEqualStencilFunc:()=>r.LessEqualStencilFunc,LessStencilFunc:()=>r.LessStencilFunc,Light:()=>r.Light,LightProbe:()=>r.LightProbe,Line:()=>r.Line,Line3:()=>r.Line3,LineBasicMaterial:()=>r.LineBasicMaterial,LineCurve:()=>r.LineCurve,LineCurve3:()=>r.LineCurve3,LineDashedMaterial:()=>r.LineDashedMaterial,LineLoop:()=>r.LineLoop,LineSegments:()=>r.LineSegments,LinearFilter:()=>t.LinearFilter,LinearInterpolant:()=>r.LinearInterpolant,LinearMipMapLinearFilter:()=>r.LinearMipMapLinearFilter,LinearMipMapNearestFilter:()=>r.LinearMipMapNearestFilter,LinearMipmapLinearFilter:()=>t.LinearMipmapLinearFilter,LinearMipmapNearestFilter:()=>t.LinearMipmapNearestFilter,LinearSRGBColorSpace:()=>t.LinearSRGBColorSpace,LinearToneMapping:()=>t.LinearToneMapping,LinearTransfer:()=>t.LinearTransfer,Loader:()=>r.Loader,LoaderUtils:()=>r.LoaderUtils,LoadingManager:()=>r.LoadingManager,LoopOnce:()=>r.LoopOnce,LoopPingPong:()=>r.LoopPingPong,LoopRepeat:()=>r.LoopRepeat,MOUSE:()=>r.MOUSE,Material:()=>r.Material,MaterialLoader:()=>r.MaterialLoader,MathUtils:()=>r.MathUtils,Matrix2:()=>r.Matrix2,Matrix3:()=>t.Matrix3,Matrix4:()=>t.Matrix4,MaxEquation:()=>t.MaxEquation,Mesh:()=>t.Mesh,MeshBasicMaterial:()=>t.MeshBasicMaterial,MeshDepthMaterial:()=>t.MeshDepthMaterial,MeshDistanceMaterial:()=>t.MeshDistanceMaterial,MeshLambertMaterial:()=>r.MeshLambertMaterial,MeshMatcapMaterial:()=>r.MeshMatcapMaterial,MeshNormalMaterial:()=>r.MeshNormalMaterial,MeshPhongMaterial:()=>r.MeshPhongMaterial,MeshPhysicalMaterial:()=>r.MeshPhysicalMaterial,MeshStandardMaterial:()=>r.MeshStandardMaterial,MeshToonMaterial:()=>r.MeshToonMaterial,MinEquation:()=>t.MinEquation,MirroredRepeatWrapping:()=>t.MirroredRepeatWrapping,MixOperation:()=>t.MixOperation,MultiplyBlending:()=>t.MultiplyBlending,MultiplyOperation:()=>t.MultiplyOperation,NearestFilter:()=>t.NearestFilter,NearestMipMapLinearFilter:()=>r.NearestMipMapLinearFilter,NearestMipMapNearestFilter:()=>r.NearestMipMapNearestFilter,NearestMipmapLinearFilter:()=>t.NearestMipmapLinearFilter,NearestMipmapNearestFilter:()=>t.NearestMipmapNearestFilter,NeutralToneMapping:()=>t.NeutralToneMapping,NeverCompare:()=>t.NeverCompare,NeverDepth:()=>t.NeverDepth,NeverStencilFunc:()=>r.NeverStencilFunc,NoBlending:()=>t.NoBlending,NoColorSpace:()=>t.NoColorSpace,NoToneMapping:()=>t.NoToneMapping,NormalAnimationBlendMode:()=>r.NormalAnimationBlendMode,NormalBlending:()=>t.NormalBlending,NotEqualCompare:()=>t.NotEqualCompare,NotEqualDepth:()=>t.NotEqualDepth,NotEqualStencilFunc:()=>r.NotEqualStencilFunc,NumberKeyframeTrack:()=>r.NumberKeyframeTrack,Object3D:()=>r.Object3D,ObjectLoader:()=>r.ObjectLoader,ObjectSpaceNormalMap:()=>t.ObjectSpaceNormalMap,OctahedronGeometry:()=>r.OctahedronGeometry,OneFactor:()=>t.OneFactor,OneMinusConstantAlphaFactor:()=>t.OneMinusConstantAlphaFactor,OneMinusConstantColorFactor:()=>t.OneMinusConstantColorFactor,OneMinusDstAlphaFactor:()=>t.OneMinusDstAlphaFactor,OneMinusDstColorFactor:()=>t.OneMinusDstColorFactor,OneMinusSrcAlphaFactor:()=>t.OneMinusSrcAlphaFactor,OneMinusSrcColorFactor:()=>t.OneMinusSrcColorFactor,OrthographicCamera:()=>t.OrthographicCamera,PCFShadowMap:()=>t.PCFShadowMap,PCFSoftShadowMap:()=>t.PCFSoftShadowMap,PMREMGenerator:()=>wt,Path:()=>r.Path,PerspectiveCamera:()=>t.PerspectiveCamera,Plane:()=>t.Plane,PlaneGeometry:()=>t.PlaneGeometry,PlaneHelper:()=>r.PlaneHelper,PointLight:()=>r.PointLight,PointLightHelper:()=>r.PointLightHelper,Points:()=>r.Points,PointsMaterial:()=>r.PointsMaterial,PolarGridHelper:()=>r.PolarGridHelper,PolyhedronGeometry:()=>r.PolyhedronGeometry,PositionalAudio:()=>r.PositionalAudio,PropertyBinding:()=>r.PropertyBinding,PropertyMixer:()=>r.PropertyMixer,QuadraticBezierCurve:()=>r.QuadraticBezierCurve,QuadraticBezierCurve3:()=>r.QuadraticBezierCurve3,Quaternion:()=>r.Quaternion,QuaternionKeyframeTrack:()=>r.QuaternionKeyframeTrack,QuaternionLinearInterpolant:()=>r.QuaternionLinearInterpolant,RED_GREEN_RGTC2_Format:()=>t.RED_GREEN_RGTC2_Format,RED_RGTC1_Format:()=>t.RED_RGTC1_Format,REVISION:()=>t.REVISION,RGBADepthPacking:()=>t.RGBADepthPacking,RGBAFormat:()=>t.RGBAFormat,RGBAIntegerFormat:()=>t.RGBAIntegerFormat,RGBA_ASTC_10x10_Format:()=>t.RGBA_ASTC_10x10_Format,RGBA_ASTC_10x5_Format:()=>t.RGBA_ASTC_10x5_Format,RGBA_ASTC_10x6_Format:()=>t.RGBA_ASTC_10x6_Format,RGBA_ASTC_10x8_Format:()=>t.RGBA_ASTC_10x8_Format,RGBA_ASTC_12x10_Format:()=>t.RGBA_ASTC_12x10_Format,RGBA_ASTC_12x12_Format:()=>t.RGBA_ASTC_12x12_Format,RGBA_ASTC_4x4_Format:()=>t.RGBA_ASTC_4x4_Format,RGBA_ASTC_5x4_Format:()=>t.RGBA_ASTC_5x4_Format,RGBA_ASTC_5x5_Format:()=>t.RGBA_ASTC_5x5_Format,RGBA_ASTC_6x5_Format:()=>t.RGBA_ASTC_6x5_Format,RGBA_ASTC_6x6_Format:()=>t.RGBA_ASTC_6x6_Format,RGBA_ASTC_8x5_Format:()=>t.RGBA_ASTC_8x5_Format,RGBA_ASTC_8x6_Format:()=>t.RGBA_ASTC_8x6_Format,RGBA_ASTC_8x8_Format:()=>t.RGBA_ASTC_8x8_Format,RGBA_BPTC_Format:()=>t.RGBA_BPTC_Format,RGBA_ETC2_EAC_Format:()=>t.RGBA_ETC2_EAC_Format,RGBA_PVRTC_2BPPV1_Format:()=>t.RGBA_PVRTC_2BPPV1_Format,RGBA_PVRTC_4BPPV1_Format:()=>t.RGBA_PVRTC_4BPPV1_Format,RGBA_S3TC_DXT1_Format:()=>t.RGBA_S3TC_DXT1_Format,RGBA_S3TC_DXT3_Format:()=>t.RGBA_S3TC_DXT3_Format,RGBA_S3TC_DXT5_Format:()=>t.RGBA_S3TC_DXT5_Format,RGBDepthPacking:()=>r.RGBDepthPacking,RGBFormat:()=>t.RGBFormat,RGBIntegerFormat:()=>r.RGBIntegerFormat,RGB_BPTC_SIGNED_Format:()=>t.RGB_BPTC_SIGNED_Format,RGB_BPTC_UNSIGNED_Format:()=>t.RGB_BPTC_UNSIGNED_Format,RGB_ETC1_Format:()=>t.RGB_ETC1_Format,RGB_ETC2_Format:()=>t.RGB_ETC2_Format,RGB_PVRTC_2BPPV1_Format:()=>t.RGB_PVRTC_2BPPV1_Format,RGB_PVRTC_4BPPV1_Format:()=>t.RGB_PVRTC_4BPPV1_Format,RGB_S3TC_DXT1_Format:()=>t.RGB_S3TC_DXT1_Format,RGDepthPacking:()=>r.RGDepthPacking,RGFormat:()=>t.RGFormat,RGIntegerFormat:()=>t.RGIntegerFormat,RawShaderMaterial:()=>r.RawShaderMaterial,Ray:()=>r.Ray,Raycaster:()=>r.Raycaster,RectAreaLight:()=>r.RectAreaLight,RedFormat:()=>t.RedFormat,RedIntegerFormat:()=>t.RedIntegerFormat,ReinhardToneMapping:()=>t.ReinhardToneMapping,RenderTarget:()=>r.RenderTarget,RenderTarget3D:()=>r.RenderTarget3D,RepeatWrapping:()=>t.RepeatWrapping,ReplaceStencilOp:()=>r.ReplaceStencilOp,ReverseSubtractEquation:()=>t.ReverseSubtractEquation,RingGeometry:()=>r.RingGeometry,SIGNED_RED_GREEN_RGTC2_Format:()=>t.SIGNED_RED_GREEN_RGTC2_Format,SIGNED_RED_RGTC1_Format:()=>t.SIGNED_RED_RGTC1_Format,SRGBColorSpace:()=>t.SRGBColorSpace,SRGBTransfer:()=>t.SRGBTransfer,Scene:()=>r.Scene,ShaderChunk:()=>we,ShaderLib:()=>ft,ShaderMaterial:()=>t.ShaderMaterial,ShadowMaterial:()=>r.ShadowMaterial,Shape:()=>r.Shape,ShapeGeometry:()=>r.ShapeGeometry,ShapePath:()=>r.ShapePath,ShapeUtils:()=>r.ShapeUtils,ShortType:()=>t.ShortType,Skeleton:()=>r.Skeleton,SkeletonHelper:()=>r.SkeletonHelper,SkinnedMesh:()=>r.SkinnedMesh,Source:()=>r.Source,Sphere:()=>r.Sphere,SphereGeometry:()=>r.SphereGeometry,Spherical:()=>r.Spherical,SphericalHarmonics3:()=>r.SphericalHarmonics3,SplineCurve:()=>r.SplineCurve,SpotLight:()=>r.SpotLight,SpotLightHelper:()=>r.SpotLightHelper,Sprite:()=>r.Sprite,SpriteMaterial:()=>r.SpriteMaterial,SrcAlphaFactor:()=>t.SrcAlphaFactor,SrcAlphaSaturateFactor:()=>t.SrcAlphaSaturateFactor,SrcColorFactor:()=>t.SrcColorFactor,StaticCopyUsage:()=>r.StaticCopyUsage,StaticDrawUsage:()=>r.StaticDrawUsage,StaticReadUsage:()=>r.StaticReadUsage,StereoCamera:()=>r.StereoCamera,StreamCopyUsage:()=>r.StreamCopyUsage,StreamDrawUsage:()=>r.StreamDrawUsage,StreamReadUsage:()=>r.StreamReadUsage,StringKeyframeTrack:()=>r.StringKeyframeTrack,SubtractEquation:()=>t.SubtractEquation,SubtractiveBlending:()=>t.SubtractiveBlending,TOUCH:()=>r.TOUCH,TangentSpaceNormalMap:()=>t.TangentSpaceNormalMap,TetrahedronGeometry:()=>r.TetrahedronGeometry,Texture:()=>t.Texture,TextureLoader:()=>r.TextureLoader,TextureUtils:()=>r.TextureUtils,Timer:()=>r.Timer,TimestampQuery:()=>r.TimestampQuery,TorusGeometry:()=>r.TorusGeometry,TorusKnotGeometry:()=>r.TorusKnotGeometry,Triangle:()=>r.Triangle,TriangleFanDrawMode:()=>r.TriangleFanDrawMode,TriangleStripDrawMode:()=>r.TriangleStripDrawMode,TrianglesDrawMode:()=>r.TrianglesDrawMode,TubeGeometry:()=>r.TubeGeometry,UVMapping:()=>r.UVMapping,Uint16BufferAttribute:()=>t.Uint16BufferAttribute,Uint32BufferAttribute:()=>t.Uint32BufferAttribute,Uint8BufferAttribute:()=>r.Uint8BufferAttribute,Uint8ClampedBufferAttribute:()=>r.Uint8ClampedBufferAttribute,Uniform:()=>r.Uniform,UniformsGroup:()=>r.UniformsGroup,UniformsLib:()=>re,UniformsUtils:()=>t.UniformsUtils,UnsignedByteType:()=>t.UnsignedByteType,UnsignedInt101111Type:()=>t.UnsignedInt101111Type,UnsignedInt248Type:()=>t.UnsignedInt248Type,UnsignedInt5999Type:()=>t.UnsignedInt5999Type,UnsignedIntType:()=>t.UnsignedIntType,UnsignedShort4444Type:()=>t.UnsignedShort4444Type,UnsignedShort5551Type:()=>t.UnsignedShort5551Type,UnsignedShortType:()=>t.UnsignedShortType,VSMShadowMap:()=>t.VSMShadowMap,Vector2:()=>t.Vector2,Vector3:()=>t.Vector3,Vector4:()=>t.Vector4,VectorKeyframeTrack:()=>r.VectorKeyframeTrack,VideoFrameTexture:()=>r.VideoFrameTexture,VideoTexture:()=>r.VideoTexture,WebGL3DRenderTarget:()=>r.WebGL3DRenderTarget,WebGLArrayRenderTarget:()=>r.WebGLArrayRenderTarget,WebGLCoordinateSystem:()=>t.WebGLCoordinateSystem,WebGLCubeRenderTarget:()=>t.WebGLCubeRenderTarget,WebGLRenderTarget:()=>t.WebGLRenderTarget,WebGLRenderer:()=>Cn,WebGLUtils:()=>zt,WebGPUCoordinateSystem:()=>r.WebGPUCoordinateSystem,WebXRController:()=>t.WebXRController,WireframeGeometry:()=>r.WireframeGeometry,WrapAroundEnding:()=>r.WrapAroundEnding,ZeroCurvatureEnding:()=>r.ZeroCurvatureEnding,ZeroFactor:()=>t.ZeroFactor,ZeroSlopeEnding:()=>r.ZeroSlopeEnding,ZeroStencilOp:()=>r.ZeroStencilOp,createCanvasElement:()=>t.createCanvasElement});module.exports=Bn(Es);var t=require("./three.core.js"),r=require("./three.core.js");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Qt(){let e=null,i=!1,n=null,a=null;function f(c,_){n(c,_),a=e.requestAnimationFrame(f)}return{start:function(){i!==!0&&n!==null&&(a=e.requestAnimationFrame(f),i=!0)},stop:function(){e.cancelAnimationFrame(a),i=!1},setAnimationLoop:function(c){n=c},setContext:function(c){e=c}}}function Gn(e){const i=new WeakMap;function n(u,U){const x=u.array,w=u.usage,E=x.byteLength,M=e.createBuffer();e.bindBuffer(U,M),e.bufferData(U,x,w),u.onUploadCallback();let R;if(x instanceof Float32Array)R=e.FLOAT;else if(typeof Float16Array<"u"&&x instanceof Float16Array)R=e.HALF_FLOAT;else if(x instanceof Uint16Array)u.isFloat16BufferAttribute?R=e.HALF_FLOAT:R=e.UNSIGNED_SHORT;else if(x instanceof Int16Array)R=e.SHORT;else if(x instanceof Uint32Array)R=e.UNSIGNED_INT;else if(x instanceof Int32Array)R=e.INT;else if(x instanceof Int8Array)R=e.BYTE;else if(x instanceof Uint8Array)R=e.UNSIGNED_BYTE;else if(x instanceof Uint8ClampedArray)R=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+x);return{buffer:M,type:R,bytesPerElement:x.BYTES_PER_ELEMENT,version:u.version,size:E}}function a(u,U,x){const w=U.array,E=U.updateRanges;if(e.bindBuffer(x,u),E.length===0)e.bufferSubData(x,0,w);else{E.sort((R,G)=>R.start-G.start);let M=0;for(let R=1;R<E.length;R++){const G=E[M],I=E[R];I.start<=G.start+G.count+1?G.count=Math.max(G.count,I.start+I.count-G.start):(++M,E[M]=I)}E.length=M+1;for(let R=0,G=E.length;R<G;R++){const I=E[R];e.bufferSubData(x,I.start*w.BYTES_PER_ELEMENT,w,I.start,I.count)}U.clearUpdateRanges()}U.onUploadCallback()}function f(u){return u.isInterleavedBufferAttribute&&(u=u.data),i.get(u)}function c(u){u.isInterleavedBufferAttribute&&(u=u.data);const U=i.get(u);U&&(e.deleteBuffer(U.buffer),i.delete(u))}function _(u,U){if(u.isInterleavedBufferAttribute&&(u=u.data),u.isGLBufferAttribute){const w=i.get(u);(!w||w.version<u.version)&&i.set(u,{buffer:u.buffer,type:u.type,bytesPerElement:u.elementSize,version:u.version});return}const x=i.get(u);if(x===void 0)i.set(u,n(u,U));else if(x.version<u.version){if(x.size!==u.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");a(x.buffer,u,U),x.version=u.version}}return{get:f,remove:c,update:_}}var Hn=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Vn=`#ifdef USE_ALPHAHASH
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
#endif`,kn=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Wn=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zn=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xn=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Kn=`#ifdef USE_AOMAP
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
#endif`,Yn=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,qn=`#ifdef USE_BATCHING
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
#endif`,$n=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Zn=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Qn=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Jn=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,jn=`#ifdef USE_IRIDESCENCE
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
#endif`,ei=`#ifdef USE_BUMPMAP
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
#endif`,ti=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ni=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ii=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ri=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ai=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,oi=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,si=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ci=`#if defined( USE_COLOR_ALPHA )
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
#endif`,li=`#define PI 3.141592653589793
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
} // validated`,fi=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,di=`vec3 transformedNormal = objectNormal;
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
#endif`,ui=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,pi=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hi=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,mi=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_i="gl_FragColor = linearToOutputTexel( gl_FragColor );",vi=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,gi=`#ifdef USE_ENVMAP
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
#endif`,Si=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ei=`#ifdef USE_ENVMAP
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
#endif`,Mi=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ti=`#ifdef USE_ENVMAP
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
#endif`,xi=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ai=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ri=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ci=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,bi=`#ifdef USE_GRADIENTMAP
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
}`,Pi=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Li=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ui=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Di=`uniform bool receiveShadow;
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
#endif`,wi=`#ifdef USE_ENVMAP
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
#endif`,Ii=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,yi=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ni=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Fi=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Oi=`PhysicalMaterial material;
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
#endif`,Bi=`struct PhysicalMaterial {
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
}`,Gi=`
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
#endif`,Hi=`#if defined( RE_IndirectDiffuse )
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
#endif`,Vi=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ki=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Wi=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zi=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xi=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ki=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Yi=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,qi=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$i=`#if defined( USE_POINTS_UV )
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
#endif`,Zi=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Qi=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ji=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ji=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,er=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tr=`#ifdef USE_MORPHTARGETS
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
#endif`,nr=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ir=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,rr=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ar=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,or=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sr=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,cr=`#ifdef USE_NORMALMAP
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
#endif`,lr=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,fr=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,dr=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ur=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,pr=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,hr=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,mr=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_r=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,vr=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,gr=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Sr=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Er=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Mr=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tr=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xr=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ar=`float getShadowMask() {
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
}`,Rr=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Cr=`#ifdef USE_SKINNING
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
#endif`,br=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Pr=`#ifdef USE_SKINNING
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
#endif`,Lr=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ur=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Dr=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,wr=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ir=`#ifdef USE_TRANSMISSION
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
#endif`,yr=`#ifdef USE_TRANSMISSION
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
#endif`,Nr=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fr=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Or=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Br=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Gr=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Hr=`uniform sampler2D t2D;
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
}`,Vr=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kr=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Wr=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zr=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xr=`#include <common>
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
}`,Kr=`#if DEPTH_PACKING == 3200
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
}`,Yr=`#define DISTANCE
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
}`,qr=`#define DISTANCE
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
}`,$r=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Zr=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qr=`uniform float scale;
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
}`,Jr=`uniform vec3 diffuse;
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
}`,jr=`#include <common>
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
}`,ea=`uniform vec3 diffuse;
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
}`,ta=`#define LAMBERT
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
}`,na=`#define LAMBERT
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
}`,ia=`#define MATCAP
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
}`,ra=`#define MATCAP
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
}`,aa=`#define NORMAL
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
}`,oa=`#define NORMAL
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
}`,sa=`#define PHONG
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
}`,ca=`#define PHONG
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
}`,la=`#define STANDARD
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
}`,fa=`#define STANDARD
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
}`,da=`#define TOON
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
}`,ua=`#define TOON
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
}`,pa=`uniform float size;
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
}`,ha=`uniform vec3 diffuse;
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
}`,ma=`#include <common>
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
}`,_a=`uniform vec3 color;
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
}`,va=`uniform float rotation;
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
}`,ga=`uniform vec3 diffuse;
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
}`,we={alphahash_fragment:Hn,alphahash_pars_fragment:Vn,alphamap_fragment:kn,alphamap_pars_fragment:Wn,alphatest_fragment:zn,alphatest_pars_fragment:Xn,aomap_fragment:Kn,aomap_pars_fragment:Yn,batching_pars_vertex:qn,batching_vertex:$n,begin_vertex:Zn,beginnormal_vertex:Qn,bsdfs:Jn,iridescence_fragment:jn,bumpmap_pars_fragment:ei,clipping_planes_fragment:ti,clipping_planes_pars_fragment:ni,clipping_planes_pars_vertex:ii,clipping_planes_vertex:ri,color_fragment:ai,color_pars_fragment:oi,color_pars_vertex:si,color_vertex:ci,common:li,cube_uv_reflection_fragment:fi,defaultnormal_vertex:di,displacementmap_pars_vertex:ui,displacementmap_vertex:pi,emissivemap_fragment:hi,emissivemap_pars_fragment:mi,colorspace_fragment:_i,colorspace_pars_fragment:vi,envmap_fragment:gi,envmap_common_pars_fragment:Si,envmap_pars_fragment:Ei,envmap_pars_vertex:Mi,envmap_physical_pars_fragment:wi,envmap_vertex:Ti,fog_vertex:xi,fog_pars_vertex:Ai,fog_fragment:Ri,fog_pars_fragment:Ci,gradientmap_pars_fragment:bi,lightmap_pars_fragment:Pi,lights_lambert_fragment:Li,lights_lambert_pars_fragment:Ui,lights_pars_begin:Di,lights_toon_fragment:Ii,lights_toon_pars_fragment:yi,lights_phong_fragment:Ni,lights_phong_pars_fragment:Fi,lights_physical_fragment:Oi,lights_physical_pars_fragment:Bi,lights_fragment_begin:Gi,lights_fragment_maps:Hi,lights_fragment_end:Vi,logdepthbuf_fragment:ki,logdepthbuf_pars_fragment:Wi,logdepthbuf_pars_vertex:zi,logdepthbuf_vertex:Xi,map_fragment:Ki,map_pars_fragment:Yi,map_particle_fragment:qi,map_particle_pars_fragment:$i,metalnessmap_fragment:Zi,metalnessmap_pars_fragment:Qi,morphinstance_vertex:Ji,morphcolor_vertex:ji,morphnormal_vertex:er,morphtarget_pars_vertex:tr,morphtarget_vertex:nr,normal_fragment_begin:ir,normal_fragment_maps:rr,normal_pars_fragment:ar,normal_pars_vertex:or,normal_vertex:sr,normalmap_pars_fragment:cr,clearcoat_normal_fragment_begin:lr,clearcoat_normal_fragment_maps:fr,clearcoat_pars_fragment:dr,iridescence_pars_fragment:ur,opaque_fragment:pr,packing:hr,premultiplied_alpha_fragment:mr,project_vertex:_r,dithering_fragment:vr,dithering_pars_fragment:gr,roughnessmap_fragment:Sr,roughnessmap_pars_fragment:Er,shadowmap_pars_fragment:Mr,shadowmap_pars_vertex:Tr,shadowmap_vertex:xr,shadowmask_pars_fragment:Ar,skinbase_vertex:Rr,skinning_pars_vertex:Cr,skinning_vertex:br,skinnormal_vertex:Pr,specularmap_fragment:Lr,specularmap_pars_fragment:Ur,tonemapping_fragment:Dr,tonemapping_pars_fragment:wr,transmission_fragment:Ir,transmission_pars_fragment:yr,uv_pars_fragment:Nr,uv_pars_vertex:Fr,uv_vertex:Or,worldpos_vertex:Br,background_vert:Gr,background_frag:Hr,backgroundCube_vert:Vr,backgroundCube_frag:kr,cube_vert:Wr,cube_frag:zr,depth_vert:Xr,depth_frag:Kr,distanceRGBA_vert:Yr,distanceRGBA_frag:qr,equirect_vert:$r,equirect_frag:Zr,linedashed_vert:Qr,linedashed_frag:Jr,meshbasic_vert:jr,meshbasic_frag:ea,meshlambert_vert:ta,meshlambert_frag:na,meshmatcap_vert:ia,meshmatcap_frag:ra,meshnormal_vert:aa,meshnormal_frag:oa,meshphong_vert:sa,meshphong_frag:ca,meshphysical_vert:la,meshphysical_frag:fa,meshtoon_vert:da,meshtoon_frag:ua,points_vert:pa,points_frag:ha,shadow_vert:ma,shadow_frag:_a,sprite_vert:va,sprite_frag:ga},re={common:{diffuse:{value:new t.Color(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new t.Matrix3},alphaMap:{value:null},alphaMapTransform:{value:new t.Matrix3},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new t.Matrix3}},envmap:{envMap:{value:null},envMapRotation:{value:new t.Matrix3},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new t.Matrix3}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new t.Matrix3}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new t.Matrix3},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new t.Matrix3},normalScale:{value:new t.Vector2(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new t.Matrix3},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new t.Matrix3}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new t.Matrix3}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new t.Matrix3}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new t.Color(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new t.Color(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new t.Matrix3},alphaTest:{value:0},uvTransform:{value:new t.Matrix3}},sprite:{diffuse:{value:new t.Color(16777215)},opacity:{value:1},center:{value:new t.Vector2(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new t.Matrix3},alphaMap:{value:null},alphaMapTransform:{value:new t.Matrix3},alphaTest:{value:0}}},ft={basic:{uniforms:(0,t.mergeUniforms)([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.fog]),vertexShader:we.meshbasic_vert,fragmentShader:we.meshbasic_frag},lambert:{uniforms:(0,t.mergeUniforms)([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.fog,re.lights,{emissive:{value:new t.Color(0)}}]),vertexShader:we.meshlambert_vert,fragmentShader:we.meshlambert_frag},phong:{uniforms:(0,t.mergeUniforms)([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.fog,re.lights,{emissive:{value:new t.Color(0)},specular:{value:new t.Color(1118481)},shininess:{value:30}}]),vertexShader:we.meshphong_vert,fragmentShader:we.meshphong_frag},standard:{uniforms:(0,t.mergeUniforms)([re.common,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.roughnessmap,re.metalnessmap,re.fog,re.lights,{emissive:{value:new t.Color(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:we.meshphysical_vert,fragmentShader:we.meshphysical_frag},toon:{uniforms:(0,t.mergeUniforms)([re.common,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.gradientmap,re.fog,re.lights,{emissive:{value:new t.Color(0)}}]),vertexShader:we.meshtoon_vert,fragmentShader:we.meshtoon_frag},matcap:{uniforms:(0,t.mergeUniforms)([re.common,re.bumpmap,re.normalmap,re.displacementmap,re.fog,{matcap:{value:null}}]),vertexShader:we.meshmatcap_vert,fragmentShader:we.meshmatcap_frag},points:{uniforms:(0,t.mergeUniforms)([re.points,re.fog]),vertexShader:we.points_vert,fragmentShader:we.points_frag},dashed:{uniforms:(0,t.mergeUniforms)([re.common,re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:we.linedashed_vert,fragmentShader:we.linedashed_frag},depth:{uniforms:(0,t.mergeUniforms)([re.common,re.displacementmap]),vertexShader:we.depth_vert,fragmentShader:we.depth_frag},normal:{uniforms:(0,t.mergeUniforms)([re.common,re.bumpmap,re.normalmap,re.displacementmap,{opacity:{value:1}}]),vertexShader:we.meshnormal_vert,fragmentShader:we.meshnormal_frag},sprite:{uniforms:(0,t.mergeUniforms)([re.sprite,re.fog]),vertexShader:we.sprite_vert,fragmentShader:we.sprite_frag},background:{uniforms:{uvTransform:{value:new t.Matrix3},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:we.background_vert,fragmentShader:we.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new t.Matrix3}},vertexShader:we.backgroundCube_vert,fragmentShader:we.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:we.cube_vert,fragmentShader:we.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:we.equirect_vert,fragmentShader:we.equirect_frag},distanceRGBA:{uniforms:(0,t.mergeUniforms)([re.common,re.displacementmap,{referencePosition:{value:new t.Vector3},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:we.distanceRGBA_vert,fragmentShader:we.distanceRGBA_frag},shadow:{uniforms:(0,t.mergeUniforms)([re.lights,re.fog,{color:{value:new t.Color(0)},opacity:{value:1}}]),vertexShader:we.shadow_vert,fragmentShader:we.shadow_frag}};ft.physical={uniforms:(0,t.mergeUniforms)([ft.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new t.Matrix3},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new t.Matrix3},clearcoatNormalScale:{value:new t.Vector2(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new t.Matrix3},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new t.Matrix3},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new t.Matrix3},sheen:{value:0},sheenColor:{value:new t.Color(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new t.Matrix3},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new t.Matrix3},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new t.Matrix3},transmissionSamplerSize:{value:new t.Vector2},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new t.Matrix3},attenuationDistance:{value:0},attenuationColor:{value:new t.Color(0)},specularColor:{value:new t.Color(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new t.Matrix3},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new t.Matrix3},anisotropyVector:{value:new t.Vector2},anisotropyMap:{value:null},anisotropyMapTransform:{value:new t.Matrix3}}]),vertexShader:we.meshphysical_vert,fragmentShader:we.meshphysical_frag};const bt={r:0,b:0,g:0},mt=new t.Euler,Sa=new t.Matrix4;function Ea(e,i,n,a,f,c,_){const u=new t.Color(0);let U=c===!0?0:1,x,w,E=null,M=0,R=null;function G(C){let g=C.isScene===!0?C.background:null;return g&&g.isTexture&&(g=(C.backgroundBlurriness>0?n:i).get(g)),g}function I(C){let g=!1;const O=G(C);O===null?o(u,U):O&&O.isColor&&(o(O,1),g=!0);const P=e.xr.getEnvironmentBlendMode();P==="additive"?a.buffers.color.setClear(0,0,0,1,_):P==="alpha-blend"&&a.buffers.color.setClear(0,0,0,0,_),(e.autoClear||g)&&(a.buffers.depth.setTest(!0),a.buffers.depth.setMask(!0),a.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function d(C,g){const O=G(g);O&&(O.isCubeTexture||O.mapping===t.CubeUVReflectionMapping)?(w===void 0&&(w=new t.Mesh(new t.BoxGeometry(1,1,1),new t.ShaderMaterial({name:"BackgroundCubeMaterial",uniforms:(0,t.cloneUniforms)(ft.backgroundCube.uniforms),vertexShader:ft.backgroundCube.vertexShader,fragmentShader:ft.backgroundCube.fragmentShader,side:t.BackSide,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),w.geometry.deleteAttribute("normal"),w.geometry.deleteAttribute("uv"),w.onBeforeRender=function(P,F,X){this.matrixWorld.copyPosition(X.matrixWorld)},Object.defineProperty(w.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),f.update(w)),mt.copy(g.backgroundRotation),mt.x*=-1,mt.y*=-1,mt.z*=-1,O.isCubeTexture&&O.isRenderTargetTexture===!1&&(mt.y*=-1,mt.z*=-1),w.material.uniforms.envMap.value=O,w.material.uniforms.flipEnvMap.value=O.isCubeTexture&&O.isRenderTargetTexture===!1?-1:1,w.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,w.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,w.material.uniforms.backgroundRotation.value.setFromMatrix4(Sa.makeRotationFromEuler(mt)),w.material.toneMapped=t.ColorManagement.getTransfer(O.colorSpace)!==t.SRGBTransfer,(E!==O||M!==O.version||R!==e.toneMapping)&&(w.material.needsUpdate=!0,E=O,M=O.version,R=e.toneMapping),w.layers.enableAll(),C.unshift(w,w.geometry,w.material,0,0,null)):O&&O.isTexture&&(x===void 0&&(x=new t.Mesh(new t.PlaneGeometry(2,2),new t.ShaderMaterial({name:"BackgroundMaterial",uniforms:(0,t.cloneUniforms)(ft.background.uniforms),vertexShader:ft.background.vertexShader,fragmentShader:ft.background.fragmentShader,side:t.FrontSide,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),x.geometry.deleteAttribute("normal"),Object.defineProperty(x.material,"map",{get:function(){return this.uniforms.t2D.value}}),f.update(x)),x.material.uniforms.t2D.value=O,x.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,x.material.toneMapped=t.ColorManagement.getTransfer(O.colorSpace)!==t.SRGBTransfer,O.matrixAutoUpdate===!0&&O.updateMatrix(),x.material.uniforms.uvTransform.value.copy(O.matrix),(E!==O||M!==O.version||R!==e.toneMapping)&&(x.material.needsUpdate=!0,E=O,M=O.version,R=e.toneMapping),x.layers.enableAll(),C.unshift(x,x.geometry,x.material,0,0,null))}function o(C,g){C.getRGB(bt,(0,t.getUnlitUniformColorSpace)(e)),a.buffers.color.setClear(bt.r,bt.g,bt.b,g,_)}function D(){w!==void 0&&(w.geometry.dispose(),w.material.dispose(),w=void 0),x!==void 0&&(x.geometry.dispose(),x.material.dispose(),x=void 0)}return{getClearColor:function(){return u},setClearColor:function(C,g=1){u.set(C),U=g,o(u,U)},getClearAlpha:function(){return U},setClearAlpha:function(C){U=C,o(u,U)},render:I,addToRenderList:d,dispose:D}}function Ma(e,i){const n=e.getParameter(e.MAX_VERTEX_ATTRIBS),a={},f=M(null);let c=f,_=!1;function u(p,b,H,Y,q){let Q=!1;const K=E(Y,H,b);c!==K&&(c=K,x(c.object)),Q=R(p,Y,H,q),Q&&G(p,Y,H,q),q!==null&&i.update(q,e.ELEMENT_ARRAY_BUFFER),(Q||_)&&(_=!1,g(p,b,H,Y),q!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,i.get(q).buffer))}function U(){return e.createVertexArray()}function x(p){return e.bindVertexArray(p)}function w(p){return e.deleteVertexArray(p)}function E(p,b,H){const Y=H.wireframe===!0;let q=a[p.id];q===void 0&&(q={},a[p.id]=q);let Q=q[b.id];Q===void 0&&(Q={},q[b.id]=Q);let K=Q[Y];return K===void 0&&(K=M(U()),Q[Y]=K),K}function M(p){const b=[],H=[],Y=[];for(let q=0;q<n;q++)b[q]=0,H[q]=0,Y[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:H,attributeDivisors:Y,object:p,attributes:{},index:null}}function R(p,b,H,Y){const q=c.attributes,Q=b.attributes;let K=0;const ae=H.getAttributes();for(const k in ae)if(ae[k].location>=0){const Ae=q[k];let ye=Q[k];if(ye===void 0&&(k==="instanceMatrix"&&p.instanceMatrix&&(ye=p.instanceMatrix),k==="instanceColor"&&p.instanceColor&&(ye=p.instanceColor)),Ae===void 0||Ae.attribute!==ye||ye&&Ae.data!==ye.data)return!0;K++}return c.attributesNum!==K||c.index!==Y}function G(p,b,H,Y){const q={},Q=b.attributes;let K=0;const ae=H.getAttributes();for(const k in ae)if(ae[k].location>=0){let Ae=Q[k];Ae===void 0&&(k==="instanceMatrix"&&p.instanceMatrix&&(Ae=p.instanceMatrix),k==="instanceColor"&&p.instanceColor&&(Ae=p.instanceColor));const ye={};ye.attribute=Ae,Ae&&Ae.data&&(ye.data=Ae.data),q[k]=ye,K++}c.attributes=q,c.attributesNum=K,c.index=Y}function I(){const p=c.newAttributes;for(let b=0,H=p.length;b<H;b++)p[b]=0}function d(p){o(p,0)}function o(p,b){const H=c.newAttributes,Y=c.enabledAttributes,q=c.attributeDivisors;H[p]=1,Y[p]===0&&(e.enableVertexAttribArray(p),Y[p]=1),q[p]!==b&&(e.vertexAttribDivisor(p,b),q[p]=b)}function D(){const p=c.newAttributes,b=c.enabledAttributes;for(let H=0,Y=b.length;H<Y;H++)b[H]!==p[H]&&(e.disableVertexAttribArray(H),b[H]=0)}function C(p,b,H,Y,q,Q,K){K===!0?e.vertexAttribIPointer(p,b,H,q,Q):e.vertexAttribPointer(p,b,H,Y,q,Q)}function g(p,b,H,Y){I();const q=Y.attributes,Q=H.getAttributes(),K=b.defaultAttributeValues;for(const ae in Q){const k=Q[ae];if(k.location>=0){let Se=q[ae];if(Se===void 0&&(ae==="instanceMatrix"&&p.instanceMatrix&&(Se=p.instanceMatrix),ae==="instanceColor"&&p.instanceColor&&(Se=p.instanceColor)),Se!==void 0){const Ae=Se.normalized,ye=Se.itemSize,Ge=i.get(Se);if(Ge===void 0)continue;const Je=Ge.buffer,Ze=Ge.type,ke=Ge.bytesPerElement,W=Ze===e.INT||Ze===e.UNSIGNED_INT||Se.gpuType===t.IntType;if(Se.isInterleavedBufferAttribute){const Z=Se.data,de=Z.stride,Le=Se.offset;if(Z.isInstancedInterleavedBuffer){for(let Me=0;Me<k.locationSize;Me++)o(k.location+Me,Z.meshPerAttribute);p.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let Me=0;Me<k.locationSize;Me++)d(k.location+Me);e.bindBuffer(e.ARRAY_BUFFER,Je);for(let Me=0;Me<k.locationSize;Me++)C(k.location+Me,ye/k.locationSize,Ze,Ae,de*ke,(Le+ye/k.locationSize*Me)*ke,W)}else{if(Se.isInstancedBufferAttribute){for(let Z=0;Z<k.locationSize;Z++)o(k.location+Z,Se.meshPerAttribute);p.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=Se.meshPerAttribute*Se.count)}else for(let Z=0;Z<k.locationSize;Z++)d(k.location+Z);e.bindBuffer(e.ARRAY_BUFFER,Je);for(let Z=0;Z<k.locationSize;Z++)C(k.location+Z,ye/k.locationSize,Ze,Ae,ye*ke,ye/k.locationSize*Z*ke,W)}}else if(K!==void 0){const Ae=K[ae];if(Ae!==void 0)switch(Ae.length){case 2:e.vertexAttrib2fv(k.location,Ae);break;case 3:e.vertexAttrib3fv(k.location,Ae);break;case 4:e.vertexAttrib4fv(k.location,Ae);break;default:e.vertexAttrib1fv(k.location,Ae)}}}}D()}function O(){X();for(const p in a){const b=a[p];for(const H in b){const Y=b[H];for(const q in Y)w(Y[q].object),delete Y[q];delete b[H]}delete a[p]}}function P(p){if(a[p.id]===void 0)return;const b=a[p.id];for(const H in b){const Y=b[H];for(const q in Y)w(Y[q].object),delete Y[q];delete b[H]}delete a[p.id]}function F(p){for(const b in a){const H=a[b];if(H[p.id]===void 0)continue;const Y=H[p.id];for(const q in Y)w(Y[q].object),delete Y[q];delete H[p.id]}}function X(){m(),_=!0,c!==f&&(c=f,x(c.object))}function m(){f.geometry=null,f.program=null,f.wireframe=!1}return{setup:u,reset:X,resetDefaultState:m,dispose:O,releaseStatesOfGeometry:P,releaseStatesOfProgram:F,initAttributes:I,enableAttribute:d,disableUnusedAttributes:D}}function Ta(e,i,n){let a;function f(x){a=x}function c(x,w){e.drawArrays(a,x,w),n.update(w,a,1)}function _(x,w,E){E!==0&&(e.drawArraysInstanced(a,x,w,E),n.update(w,a,E))}function u(x,w,E){if(E===0)return;i.get("WEBGL_multi_draw").multiDrawArraysWEBGL(a,x,0,w,0,E);let R=0;for(let G=0;G<E;G++)R+=w[G];n.update(R,a,1)}function U(x,w,E,M){if(E===0)return;const R=i.get("WEBGL_multi_draw");if(R===null)for(let G=0;G<x.length;G++)_(x[G],w[G],M[G]);else{R.multiDrawArraysInstancedWEBGL(a,x,0,w,0,M,0,E);let G=0;for(let I=0;I<E;I++)G+=w[I]*M[I];n.update(G,a,1)}}this.setMode=f,this.render=c,this.renderInstances=_,this.renderMultiDraw=u,this.renderMultiDrawInstances=U}function xa(e,i,n,a){let f;function c(){if(f!==void 0)return f;if(i.has("EXT_texture_filter_anisotropic")===!0){const F=i.get("EXT_texture_filter_anisotropic");f=e.getParameter(F.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else f=0;return f}function _(F){return!(F!==t.RGBAFormat&&a.convert(F)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function u(F){const X=F===t.HalfFloatType&&(i.has("EXT_color_buffer_half_float")||i.has("EXT_color_buffer_float"));return!(F!==t.UnsignedByteType&&a.convert(F)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&F!==t.FloatType&&!X)}function U(F){if(F==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";F="mediump"}return F==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let x=n.precision!==void 0?n.precision:"highp";const w=U(x);w!==x&&(console.warn("THREE.WebGLRenderer:",x,"not supported, using",w,"instead."),x=w);const E=n.logarithmicDepthBuffer===!0,M=n.reversedDepthBuffer===!0&&i.has("EXT_clip_control"),R=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),G=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),I=e.getParameter(e.MAX_TEXTURE_SIZE),d=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),o=e.getParameter(e.MAX_VERTEX_ATTRIBS),D=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),C=e.getParameter(e.MAX_VARYING_VECTORS),g=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),O=G>0,P=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:c,getMaxPrecision:U,textureFormatReadable:_,textureTypeReadable:u,precision:x,logarithmicDepthBuffer:E,reversedDepthBuffer:M,maxTextures:R,maxVertexTextures:G,maxTextureSize:I,maxCubemapSize:d,maxAttributes:o,maxVertexUniforms:D,maxVaryings:C,maxFragmentUniforms:g,vertexTextures:O,maxSamples:P}}function Aa(e){const i=this;let n=null,a=0,f=!1,c=!1;const _=new t.Plane,u=new t.Matrix3,U={value:null,needsUpdate:!1};this.uniform=U,this.numPlanes=0,this.numIntersection=0,this.init=function(E,M){const R=E.length!==0||M||a!==0||f;return f=M,a=E.length,R},this.beginShadows=function(){c=!0,w(null)},this.endShadows=function(){c=!1},this.setGlobalState=function(E,M){n=w(E,M,0)},this.setState=function(E,M,R){const G=E.clippingPlanes,I=E.clipIntersection,d=E.clipShadows,o=e.get(E);if(!f||G===null||G.length===0||c&&!d)c?w(null):x();else{const D=c?0:a,C=D*4;let g=o.clippingState||null;U.value=g,g=w(G,M,C,R);for(let O=0;O!==C;++O)g[O]=n[O];o.clippingState=g,this.numIntersection=I?this.numPlanes:0,this.numPlanes+=D}};function x(){U.value!==n&&(U.value=n,U.needsUpdate=a>0),i.numPlanes=a,i.numIntersection=0}function w(E,M,R,G){const I=E!==null?E.length:0;let d=null;if(I!==0){if(d=U.value,G!==!0||d===null){const o=R+I*4,D=M.matrixWorldInverse;u.getNormalMatrix(D),(d===null||d.length<o)&&(d=new Float32Array(o));for(let C=0,g=R;C!==I;++C,g+=4)_.copy(E[C]).applyMatrix4(D,u),_.normal.toArray(d,g),d[g+3]=_.constant}U.value=d,U.needsUpdate=!0}return i.numPlanes=I,i.numIntersection=0,d}}function Ra(e){let i=new WeakMap;function n(_,u){return u===t.EquirectangularReflectionMapping?_.mapping=t.CubeReflectionMapping:u===t.EquirectangularRefractionMapping&&(_.mapping=t.CubeRefractionMapping),_}function a(_){if(_&&_.isTexture){const u=_.mapping;if(u===t.EquirectangularReflectionMapping||u===t.EquirectangularRefractionMapping)if(i.has(_)){const U=i.get(_).texture;return n(U,_.mapping)}else{const U=_.image;if(U&&U.height>0){const x=new t.WebGLCubeRenderTarget(U.height);return x.fromEquirectangularTexture(e,_),i.set(_,x),_.addEventListener("dispose",f),n(x.texture,_.mapping)}else return null}}return _}function f(_){const u=_.target;u.removeEventListener("dispose",f);const U=i.get(u);U!==void 0&&(i.delete(u),U.dispose())}function c(){i=new WeakMap}return{get:a,dispose:c}}const Et=4,Jt=[.125,.215,.35,.446,.526,.582],_t=20,Ft=new t.OrthographicCamera,jt=new t.Color;let Ot=null,Bt=0,Gt=0,Ht=!1;const vt=(1+Math.sqrt(5))/2,Mt=1/vt,en=[new t.Vector3(-vt,Mt,0),new t.Vector3(vt,Mt,0),new t.Vector3(-Mt,0,vt),new t.Vector3(Mt,0,vt),new t.Vector3(0,vt,-Mt),new t.Vector3(0,vt,Mt),new t.Vector3(-1,1,-1),new t.Vector3(1,1,-1),new t.Vector3(-1,1,1),new t.Vector3(1,1,1)],Ca=new t.Vector3;class wt{constructor(i){this._renderer=i,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(i,n=0,a=.1,f=100,c={}){const{size:_=256,position:u=Ca}=c;Ot=this._renderer.getRenderTarget(),Bt=this._renderer.getActiveCubeFace(),Gt=this._renderer.getActiveMipmapLevel(),Ht=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(_);const U=this._allocateTargets();return U.depthBuffer=!0,this._sceneToCubeUV(i,a,f,U,u),n>0&&this._blur(U,0,0,n),this._applyPMREM(U),this._cleanup(U),U}fromEquirectangular(i,n=null){return this._fromTexture(i,n)}fromCubemap(i,n=null){return this._fromTexture(i,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rn(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=nn(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(i){this._lodMax=Math.floor(Math.log2(i)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let i=0;i<this._lodPlanes.length;i++)this._lodPlanes[i].dispose()}_cleanup(i){this._renderer.setRenderTarget(Ot,Bt,Gt),this._renderer.xr.enabled=Ht,i.scissorTest=!1,Pt(i,0,0,i.width,i.height)}_fromTexture(i,n){i.mapping===t.CubeReflectionMapping||i.mapping===t.CubeRefractionMapping?this._setSize(i.image.length===0?16:i.image[0].width||i.image[0].image.width):this._setSize(i.image.width/4),Ot=this._renderer.getRenderTarget(),Bt=this._renderer.getActiveCubeFace(),Gt=this._renderer.getActiveMipmapLevel(),Ht=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const a=n||this._allocateTargets();return this._textureToCubeUV(i,a),this._applyPMREM(a),this._cleanup(a),a}_allocateTargets(){const i=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,a={magFilter:t.LinearFilter,minFilter:t.LinearFilter,generateMipmaps:!1,type:t.HalfFloatType,format:t.RGBAFormat,colorSpace:t.LinearSRGBColorSpace,depthBuffer:!1},f=tn(i,n,a);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==i||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=tn(i,n,a);const{_lodMax:c}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ba(c)),this._blurMaterial=Pa(c,i,n)}return f}_compileMaterial(i){const n=new t.Mesh(this._lodPlanes[0],i);this._renderer.compile(n,Ft)}_sceneToCubeUV(i,n,a,f,c){const U=new t.PerspectiveCamera(90,1,n,a),x=[1,-1,1,1,1,1],w=[1,1,1,-1,-1,-1],E=this._renderer,M=E.autoClear,R=E.toneMapping;E.getClearColor(jt),E.toneMapping=t.NoToneMapping,E.autoClear=!1,E.state.buffers.depth.getReversed()&&(E.setRenderTarget(f),E.clearDepth(),E.setRenderTarget(null));const I=new t.MeshBasicMaterial({name:"PMREM.Background",side:t.BackSide,depthWrite:!1,depthTest:!1}),d=new t.Mesh(new t.BoxGeometry,I);let o=!1;const D=i.background;D?D.isColor&&(I.color.copy(D),i.background=null,o=!0):(I.color.copy(jt),o=!0);for(let C=0;C<6;C++){const g=C%3;g===0?(U.up.set(0,x[C],0),U.position.set(c.x,c.y,c.z),U.lookAt(c.x+w[C],c.y,c.z)):g===1?(U.up.set(0,0,x[C]),U.position.set(c.x,c.y,c.z),U.lookAt(c.x,c.y+w[C],c.z)):(U.up.set(0,x[C],0),U.position.set(c.x,c.y,c.z),U.lookAt(c.x,c.y,c.z+w[C]));const O=this._cubeSize;Pt(f,g*O,C>2?O:0,O,O),E.setRenderTarget(f),o&&E.render(d,U),E.render(i,U)}d.geometry.dispose(),d.material.dispose(),E.toneMapping=R,E.autoClear=M,i.background=D}_textureToCubeUV(i,n){const a=this._renderer,f=i.mapping===t.CubeReflectionMapping||i.mapping===t.CubeRefractionMapping;f?(this._cubemapMaterial===null&&(this._cubemapMaterial=rn()),this._cubemapMaterial.uniforms.flipEnvMap.value=i.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=nn());const c=f?this._cubemapMaterial:this._equirectMaterial,_=new t.Mesh(this._lodPlanes[0],c),u=c.uniforms;u.envMap.value=i;const U=this._cubeSize;Pt(n,0,0,3*U,2*U),a.setRenderTarget(n),a.render(_,Ft)}_applyPMREM(i){const n=this._renderer,a=n.autoClear;n.autoClear=!1;const f=this._lodPlanes.length;for(let c=1;c<f;c++){const _=Math.sqrt(this._sigmas[c]*this._sigmas[c]-this._sigmas[c-1]*this._sigmas[c-1]),u=en[(f-c-1)%en.length];this._blur(i,c-1,c,_,u)}n.autoClear=a}_blur(i,n,a,f,c){const _=this._pingPongRenderTarget;this._halfBlur(i,_,n,a,f,"latitudinal",c),this._halfBlur(_,i,a,a,f,"longitudinal",c)}_halfBlur(i,n,a,f,c,_,u){const U=this._renderer,x=this._blurMaterial;_!=="latitudinal"&&_!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const w=3,E=new t.Mesh(this._lodPlanes[f],x),M=x.uniforms,R=this._sizeLods[a]-1,G=isFinite(c)?Math.PI/(2*R):2*Math.PI/(2*_t-1),I=c/G,d=isFinite(c)?1+Math.floor(w*I):_t;d>_t&&console.warn(`sigmaRadians, ${c}, is too large and will clip, as it requested ${d} samples when the maximum is set to ${_t}`);const o=[];let D=0;for(let F=0;F<_t;++F){const X=F/I,m=Math.exp(-X*X/2);o.push(m),F===0?D+=m:F<d&&(D+=2*m)}for(let F=0;F<o.length;F++)o[F]=o[F]/D;M.envMap.value=i.texture,M.samples.value=d,M.weights.value=o,M.latitudinal.value=_==="latitudinal",u&&(M.poleAxis.value=u);const{_lodMax:C}=this;M.dTheta.value=G,M.mipInt.value=C-a;const g=this._sizeLods[f],O=3*g*(f>C-Et?f-C+Et:0),P=4*(this._cubeSize-g);Pt(n,O,P,3*g,2*g),U.setRenderTarget(n),U.render(E,Ft)}}function ba(e){const i=[],n=[],a=[];let f=e;const c=e-Et+1+Jt.length;for(let _=0;_<c;_++){const u=Math.pow(2,f);n.push(u);let U=1/u;_>e-Et?U=Jt[_-e+Et-1]:_===0&&(U=0),a.push(U);const x=1/(u-2),w=-x,E=1+x,M=[w,w,E,w,E,E,w,w,E,E,w,E],R=6,G=6,I=3,d=2,o=1,D=new Float32Array(I*G*R),C=new Float32Array(d*G*R),g=new Float32Array(o*G*R);for(let P=0;P<R;P++){const F=P%3*2/3-1,X=P>2?0:-1,m=[F,X,0,F+2/3,X,0,F+2/3,X+1,0,F,X,0,F+2/3,X+1,0,F,X+1,0];D.set(m,I*G*P),C.set(M,d*G*P);const p=[P,P,P,P,P,P];g.set(p,o*G*P)}const O=new t.BufferGeometry;O.setAttribute("position",new t.BufferAttribute(D,I)),O.setAttribute("uv",new t.BufferAttribute(C,d)),O.setAttribute("faceIndex",new t.BufferAttribute(g,o)),i.push(O),f>Et&&f--}return{lodPlanes:i,sizeLods:n,sigmas:a}}function tn(e,i,n){const a=new t.WebGLRenderTarget(e,i,n);return a.texture.mapping=t.CubeUVReflectionMapping,a.texture.name="PMREM.cubeUv",a.scissorTest=!0,a}function Pt(e,i,n,a,f){e.viewport.set(i,n,a,f),e.scissor.set(i,n,a,f)}function Pa(e,i,n){const a=new Float32Array(_t),f=new t.Vector3(0,1,0);return new t.ShaderMaterial({name:"SphericalGaussianBlur",defines:{n:_t,CUBEUV_TEXEL_WIDTH:1/i,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:a},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:f}},vertexShader:Vt(),fragmentShader:`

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
		`,blending:t.NoBlending,depthTest:!1,depthWrite:!1})}function nn(){return new t.ShaderMaterial({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Vt(),fragmentShader:`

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
		`,blending:t.NoBlending,depthTest:!1,depthWrite:!1})}function rn(){return new t.ShaderMaterial({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Vt(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:t.NoBlending,depthTest:!1,depthWrite:!1})}function Vt(){return`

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
	`}function La(e){let i=new WeakMap,n=null;function a(u){if(u&&u.isTexture){const U=u.mapping,x=U===t.EquirectangularReflectionMapping||U===t.EquirectangularRefractionMapping,w=U===t.CubeReflectionMapping||U===t.CubeRefractionMapping;if(x||w){let E=i.get(u);const M=E!==void 0?E.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==M)return n===null&&(n=new wt(e)),E=x?n.fromEquirectangular(u,E):n.fromCubemap(u,E),E.texture.pmremVersion=u.pmremVersion,i.set(u,E),E.texture;if(E!==void 0)return E.texture;{const R=u.image;return x&&R&&R.height>0||w&&R&&f(R)?(n===null&&(n=new wt(e)),E=x?n.fromEquirectangular(u):n.fromCubemap(u),E.texture.pmremVersion=u.pmremVersion,i.set(u,E),u.addEventListener("dispose",c),E.texture):null}}}return u}function f(u){let U=0;const x=6;for(let w=0;w<x;w++)u[w]!==void 0&&U++;return U===x}function c(u){const U=u.target;U.removeEventListener("dispose",c);const x=i.get(U);x!==void 0&&(i.delete(U),x.dispose())}function _(){i=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:a,dispose:_}}function Ua(e){const i={};function n(a){if(i[a]!==void 0)return i[a];let f;switch(a){case"WEBGL_depth_texture":f=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":f=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":f=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":f=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:f=e.getExtension(a)}return i[a]=f,f}return{has:function(a){return n(a)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(a){const f=n(a);return f===null&&(0,t.warnOnce)("THREE.WebGLRenderer: "+a+" extension not supported."),f}}}function Da(e,i,n,a){const f={},c=new WeakMap;function _(E){const M=E.target;M.index!==null&&i.remove(M.index);for(const G in M.attributes)i.remove(M.attributes[G]);M.removeEventListener("dispose",_),delete f[M.id];const R=c.get(M);R&&(i.remove(R),c.delete(M)),a.releaseStatesOfGeometry(M),M.isInstancedBufferGeometry===!0&&delete M._maxInstanceCount,n.memory.geometries--}function u(E,M){return f[M.id]===!0||(M.addEventListener("dispose",_),f[M.id]=!0,n.memory.geometries++),M}function U(E){const M=E.attributes;for(const R in M)i.update(M[R],e.ARRAY_BUFFER)}function x(E){const M=[],R=E.index,G=E.attributes.position;let I=0;if(R!==null){const D=R.array;I=R.version;for(let C=0,g=D.length;C<g;C+=3){const O=D[C+0],P=D[C+1],F=D[C+2];M.push(O,P,P,F,F,O)}}else if(G!==void 0){const D=G.array;I=G.version;for(let C=0,g=D.length/3-1;C<g;C+=3){const O=C+0,P=C+1,F=C+2;M.push(O,P,P,F,F,O)}}else return;const d=new((0,t.arrayNeedsUint32)(M)?t.Uint32BufferAttribute:t.Uint16BufferAttribute)(M,1);d.version=I;const o=c.get(E);o&&i.remove(o),c.set(E,d)}function w(E){const M=c.get(E);if(M){const R=E.index;R!==null&&M.version<R.version&&x(E)}else x(E);return c.get(E)}return{get:u,update:U,getWireframeAttribute:w}}function wa(e,i,n){let a;function f(M){a=M}let c,_;function u(M){c=M.type,_=M.bytesPerElement}function U(M,R){e.drawElements(a,R,c,M*_),n.update(R,a,1)}function x(M,R,G){G!==0&&(e.drawElementsInstanced(a,R,c,M*_,G),n.update(R,a,G))}function w(M,R,G){if(G===0)return;i.get("WEBGL_multi_draw").multiDrawElementsWEBGL(a,R,0,c,M,0,G);let d=0;for(let o=0;o<G;o++)d+=R[o];n.update(d,a,1)}function E(M,R,G,I){if(G===0)return;const d=i.get("WEBGL_multi_draw");if(d===null)for(let o=0;o<M.length;o++)x(M[o]/_,R[o],I[o]);else{d.multiDrawElementsInstancedWEBGL(a,R,0,c,M,0,I,0,G);let o=0;for(let D=0;D<G;D++)o+=R[D]*I[D];n.update(o,a,1)}}this.setMode=f,this.setIndex=u,this.render=U,this.renderInstances=x,this.renderMultiDraw=w,this.renderMultiDrawInstances=E}function Ia(e){const i={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function a(c,_,u){switch(n.calls++,_){case e.TRIANGLES:n.triangles+=u*(c/3);break;case e.LINES:n.lines+=u*(c/2);break;case e.LINE_STRIP:n.lines+=u*(c-1);break;case e.LINE_LOOP:n.lines+=u*c;break;case e.POINTS:n.points+=u*c;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",_);break}}function f(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:i,render:n,programs:null,autoReset:!0,reset:f,update:a}}function ya(e,i,n){const a=new WeakMap,f=new t.Vector4;function c(_,u,U){const x=_.morphTargetInfluences,w=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,E=w!==void 0?w.length:0;let M=a.get(u);if(M===void 0||M.count!==E){let m=function(){F.dispose(),a.delete(u),u.removeEventListener("dispose",m)};M!==void 0&&M.texture.dispose();const R=u.morphAttributes.position!==void 0,G=u.morphAttributes.normal!==void 0,I=u.morphAttributes.color!==void 0,d=u.morphAttributes.position||[],o=u.morphAttributes.normal||[],D=u.morphAttributes.color||[];let C=0;R===!0&&(C=1),G===!0&&(C=2),I===!0&&(C=3);let g=u.attributes.position.count*C,O=1;g>i.maxTextureSize&&(O=Math.ceil(g/i.maxTextureSize),g=i.maxTextureSize);const P=new Float32Array(g*O*4*E),F=new t.DataArrayTexture(P,g,O,E);F.type=t.FloatType,F.needsUpdate=!0;const X=C*4;for(let p=0;p<E;p++){const b=d[p],H=o[p],Y=D[p],q=g*O*4*p;for(let Q=0;Q<b.count;Q++){const K=Q*X;R===!0&&(f.fromBufferAttribute(b,Q),P[q+K+0]=f.x,P[q+K+1]=f.y,P[q+K+2]=f.z,P[q+K+3]=0),G===!0&&(f.fromBufferAttribute(H,Q),P[q+K+4]=f.x,P[q+K+5]=f.y,P[q+K+6]=f.z,P[q+K+7]=0),I===!0&&(f.fromBufferAttribute(Y,Q),P[q+K+8]=f.x,P[q+K+9]=f.y,P[q+K+10]=f.z,P[q+K+11]=Y.itemSize===4?f.w:1)}}M={count:E,texture:F,size:new t.Vector2(g,O)},a.set(u,M),u.addEventListener("dispose",m)}if(_.isInstancedMesh===!0&&_.morphTexture!==null)U.getUniforms().setValue(e,"morphTexture",_.morphTexture,n);else{let R=0;for(let I=0;I<x.length;I++)R+=x[I];const G=u.morphTargetsRelative?1:1-R;U.getUniforms().setValue(e,"morphTargetBaseInfluence",G),U.getUniforms().setValue(e,"morphTargetInfluences",x)}U.getUniforms().setValue(e,"morphTargetsTexture",M.texture,n),U.getUniforms().setValue(e,"morphTargetsTextureSize",M.size)}return{update:c}}function Na(e,i,n,a){let f=new WeakMap;function c(U){const x=a.render.frame,w=U.geometry,E=i.get(U,w);if(f.get(E)!==x&&(i.update(E),f.set(E,x)),U.isInstancedMesh&&(U.hasEventListener("dispose",u)===!1&&U.addEventListener("dispose",u),f.get(U)!==x&&(n.update(U.instanceMatrix,e.ARRAY_BUFFER),U.instanceColor!==null&&n.update(U.instanceColor,e.ARRAY_BUFFER),f.set(U,x))),U.isSkinnedMesh){const M=U.skeleton;f.get(M)!==x&&(M.update(),f.set(M,x))}return E}function _(){f=new WeakMap}function u(U){const x=U.target;x.removeEventListener("dispose",u),n.remove(x.instanceMatrix),x.instanceColor!==null&&n.remove(x.instanceColor)}return{update:c,dispose:_}}const an=new t.Texture,on=new t.DepthTexture(1,1),sn=new t.DataArrayTexture,cn=new t.Data3DTexture,ln=new t.CubeTexture,fn=[],dn=[],un=new Float32Array(16),pn=new Float32Array(9),hn=new Float32Array(4);function Tt(e,i,n){const a=e[0];if(a<=0||a>0)return e;const f=i*n;let c=fn[f];if(c===void 0&&(c=new Float32Array(f),fn[f]=c),i!==0){a.toArray(c,0);for(let _=1,u=0;_!==i;++_)u+=n,e[_].toArray(c,u)}return c}function et(e,i){if(e.length!==i.length)return!1;for(let n=0,a=e.length;n<a;n++)if(e[n]!==i[n])return!1;return!0}function tt(e,i){for(let n=0,a=i.length;n<a;n++)e[n]=i[n]}function Lt(e,i){let n=dn[i];n===void 0&&(n=new Int32Array(i),dn[i]=n);for(let a=0;a!==i;++a)n[a]=e.allocateTextureUnit();return n}function Fa(e,i){const n=this.cache;n[0]!==i&&(e.uniform1f(this.addr,i),n[0]=i)}function Oa(e,i){const n=this.cache;if(i.x!==void 0)(n[0]!==i.x||n[1]!==i.y)&&(e.uniform2f(this.addr,i.x,i.y),n[0]=i.x,n[1]=i.y);else{if(et(n,i))return;e.uniform2fv(this.addr,i),tt(n,i)}}function Ba(e,i){const n=this.cache;if(i.x!==void 0)(n[0]!==i.x||n[1]!==i.y||n[2]!==i.z)&&(e.uniform3f(this.addr,i.x,i.y,i.z),n[0]=i.x,n[1]=i.y,n[2]=i.z);else if(i.r!==void 0)(n[0]!==i.r||n[1]!==i.g||n[2]!==i.b)&&(e.uniform3f(this.addr,i.r,i.g,i.b),n[0]=i.r,n[1]=i.g,n[2]=i.b);else{if(et(n,i))return;e.uniform3fv(this.addr,i),tt(n,i)}}function Ga(e,i){const n=this.cache;if(i.x!==void 0)(n[0]!==i.x||n[1]!==i.y||n[2]!==i.z||n[3]!==i.w)&&(e.uniform4f(this.addr,i.x,i.y,i.z,i.w),n[0]=i.x,n[1]=i.y,n[2]=i.z,n[3]=i.w);else{if(et(n,i))return;e.uniform4fv(this.addr,i),tt(n,i)}}function Ha(e,i){const n=this.cache,a=i.elements;if(a===void 0){if(et(n,i))return;e.uniformMatrix2fv(this.addr,!1,i),tt(n,i)}else{if(et(n,a))return;hn.set(a),e.uniformMatrix2fv(this.addr,!1,hn),tt(n,a)}}function Va(e,i){const n=this.cache,a=i.elements;if(a===void 0){if(et(n,i))return;e.uniformMatrix3fv(this.addr,!1,i),tt(n,i)}else{if(et(n,a))return;pn.set(a),e.uniformMatrix3fv(this.addr,!1,pn),tt(n,a)}}function ka(e,i){const n=this.cache,a=i.elements;if(a===void 0){if(et(n,i))return;e.uniformMatrix4fv(this.addr,!1,i),tt(n,i)}else{if(et(n,a))return;un.set(a),e.uniformMatrix4fv(this.addr,!1,un),tt(n,a)}}function Wa(e,i){const n=this.cache;n[0]!==i&&(e.uniform1i(this.addr,i),n[0]=i)}function za(e,i){const n=this.cache;if(i.x!==void 0)(n[0]!==i.x||n[1]!==i.y)&&(e.uniform2i(this.addr,i.x,i.y),n[0]=i.x,n[1]=i.y);else{if(et(n,i))return;e.uniform2iv(this.addr,i),tt(n,i)}}function Xa(e,i){const n=this.cache;if(i.x!==void 0)(n[0]!==i.x||n[1]!==i.y||n[2]!==i.z)&&(e.uniform3i(this.addr,i.x,i.y,i.z),n[0]=i.x,n[1]=i.y,n[2]=i.z);else{if(et(n,i))return;e.uniform3iv(this.addr,i),tt(n,i)}}function Ka(e,i){const n=this.cache;if(i.x!==void 0)(n[0]!==i.x||n[1]!==i.y||n[2]!==i.z||n[3]!==i.w)&&(e.uniform4i(this.addr,i.x,i.y,i.z,i.w),n[0]=i.x,n[1]=i.y,n[2]=i.z,n[3]=i.w);else{if(et(n,i))return;e.uniform4iv(this.addr,i),tt(n,i)}}function Ya(e,i){const n=this.cache;n[0]!==i&&(e.uniform1ui(this.addr,i),n[0]=i)}function qa(e,i){const n=this.cache;if(i.x!==void 0)(n[0]!==i.x||n[1]!==i.y)&&(e.uniform2ui(this.addr,i.x,i.y),n[0]=i.x,n[1]=i.y);else{if(et(n,i))return;e.uniform2uiv(this.addr,i),tt(n,i)}}function $a(e,i){const n=this.cache;if(i.x!==void 0)(n[0]!==i.x||n[1]!==i.y||n[2]!==i.z)&&(e.uniform3ui(this.addr,i.x,i.y,i.z),n[0]=i.x,n[1]=i.y,n[2]=i.z);else{if(et(n,i))return;e.uniform3uiv(this.addr,i),tt(n,i)}}function Za(e,i){const n=this.cache;if(i.x!==void 0)(n[0]!==i.x||n[1]!==i.y||n[2]!==i.z||n[3]!==i.w)&&(e.uniform4ui(this.addr,i.x,i.y,i.z,i.w),n[0]=i.x,n[1]=i.y,n[2]=i.z,n[3]=i.w);else{if(et(n,i))return;e.uniform4uiv(this.addr,i),tt(n,i)}}function Qa(e,i,n){const a=this.cache,f=n.allocateTextureUnit();a[0]!==f&&(e.uniform1i(this.addr,f),a[0]=f);let c;this.type===e.SAMPLER_2D_SHADOW?(on.compareFunction=t.LessEqualCompare,c=on):c=an,n.setTexture2D(i||c,f)}function Ja(e,i,n){const a=this.cache,f=n.allocateTextureUnit();a[0]!==f&&(e.uniform1i(this.addr,f),a[0]=f),n.setTexture3D(i||cn,f)}function ja(e,i,n){const a=this.cache,f=n.allocateTextureUnit();a[0]!==f&&(e.uniform1i(this.addr,f),a[0]=f),n.setTextureCube(i||ln,f)}function eo(e,i,n){const a=this.cache,f=n.allocateTextureUnit();a[0]!==f&&(e.uniform1i(this.addr,f),a[0]=f),n.setTexture2DArray(i||sn,f)}function to(e){switch(e){case 5126:return Fa;case 35664:return Oa;case 35665:return Ba;case 35666:return Ga;case 35674:return Ha;case 35675:return Va;case 35676:return ka;case 5124:case 35670:return Wa;case 35667:case 35671:return za;case 35668:case 35672:return Xa;case 35669:case 35673:return Ka;case 5125:return Ya;case 36294:return qa;case 36295:return $a;case 36296:return Za;case 35678:case 36198:case 36298:case 36306:case 35682:return Qa;case 35679:case 36299:case 36307:return Ja;case 35680:case 36300:case 36308:case 36293:return ja;case 36289:case 36303:case 36311:case 36292:return eo}}function no(e,i){e.uniform1fv(this.addr,i)}function io(e,i){const n=Tt(i,this.size,2);e.uniform2fv(this.addr,n)}function ro(e,i){const n=Tt(i,this.size,3);e.uniform3fv(this.addr,n)}function ao(e,i){const n=Tt(i,this.size,4);e.uniform4fv(this.addr,n)}function oo(e,i){const n=Tt(i,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function so(e,i){const n=Tt(i,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function co(e,i){const n=Tt(i,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function lo(e,i){e.uniform1iv(this.addr,i)}function fo(e,i){e.uniform2iv(this.addr,i)}function uo(e,i){e.uniform3iv(this.addr,i)}function po(e,i){e.uniform4iv(this.addr,i)}function ho(e,i){e.uniform1uiv(this.addr,i)}function mo(e,i){e.uniform2uiv(this.addr,i)}function _o(e,i){e.uniform3uiv(this.addr,i)}function vo(e,i){e.uniform4uiv(this.addr,i)}function go(e,i,n){const a=this.cache,f=i.length,c=Lt(n,f);et(a,c)||(e.uniform1iv(this.addr,c),tt(a,c));for(let _=0;_!==f;++_)n.setTexture2D(i[_]||an,c[_])}function So(e,i,n){const a=this.cache,f=i.length,c=Lt(n,f);et(a,c)||(e.uniform1iv(this.addr,c),tt(a,c));for(let _=0;_!==f;++_)n.setTexture3D(i[_]||cn,c[_])}function Eo(e,i,n){const a=this.cache,f=i.length,c=Lt(n,f);et(a,c)||(e.uniform1iv(this.addr,c),tt(a,c));for(let _=0;_!==f;++_)n.setTextureCube(i[_]||ln,c[_])}function Mo(e,i,n){const a=this.cache,f=i.length,c=Lt(n,f);et(a,c)||(e.uniform1iv(this.addr,c),tt(a,c));for(let _=0;_!==f;++_)n.setTexture2DArray(i[_]||sn,c[_])}function To(e){switch(e){case 5126:return no;case 35664:return io;case 35665:return ro;case 35666:return ao;case 35674:return oo;case 35675:return so;case 35676:return co;case 5124:case 35670:return lo;case 35667:case 35671:return fo;case 35668:case 35672:return uo;case 35669:case 35673:return po;case 5125:return ho;case 36294:return mo;case 36295:return _o;case 36296:return vo;case 35678:case 36198:case 36298:case 36306:case 35682:return go;case 35679:case 36299:case 36307:return So;case 35680:case 36300:case 36308:case 36293:return Eo;case 36289:case 36303:case 36311:case 36292:return Mo}}class xo{constructor(i,n,a){this.id=i,this.addr=a,this.cache=[],this.type=n.type,this.setValue=to(n.type)}}class Ao{constructor(i,n,a){this.id=i,this.addr=a,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=To(n.type)}}class Ro{constructor(i){this.id=i,this.seq=[],this.map={}}setValue(i,n,a){const f=this.seq;for(let c=0,_=f.length;c!==_;++c){const u=f[c];u.setValue(i,n[u.id],a)}}}const kt=/(\w+)(\])?(\[|\.)?/g;function mn(e,i){e.seq.push(i),e.map[i.id]=i}function Co(e,i,n){const a=e.name,f=a.length;for(kt.lastIndex=0;;){const c=kt.exec(a),_=kt.lastIndex;let u=c[1];const U=c[2]==="]",x=c[3];if(U&&(u=u|0),x===void 0||x==="["&&_+2===f){mn(n,x===void 0?new xo(u,e,i):new Ao(u,e,i));break}else{let E=n.map[u];E===void 0&&(E=new Ro(u),mn(n,E)),n=E}}}class Ut{constructor(i,n){this.seq=[],this.map={};const a=i.getProgramParameter(n,i.ACTIVE_UNIFORMS);for(let f=0;f<a;++f){const c=i.getActiveUniform(n,f),_=i.getUniformLocation(n,c.name);Co(c,_,this)}}setValue(i,n,a,f){const c=this.map[n];c!==void 0&&c.setValue(i,a,f)}setOptional(i,n,a){const f=n[a];f!==void 0&&this.setValue(i,a,f)}static upload(i,n,a,f){for(let c=0,_=n.length;c!==_;++c){const u=n[c],U=a[u.id];U.needsUpdate!==!1&&u.setValue(i,U.value,f)}}static seqWithValue(i,n){const a=[];for(let f=0,c=i.length;f!==c;++f){const _=i[f];_.id in n&&a.push(_)}return a}}function _n(e,i,n){const a=e.createShader(i);return e.shaderSource(a,n),e.compileShader(a),a}const bo=37297;let Po=0;function Lo(e,i){const n=e.split(`
`),a=[],f=Math.max(i-6,0),c=Math.min(i+6,n.length);for(let _=f;_<c;_++){const u=_+1;a.push(`${u===i?">":" "} ${u}: ${n[_]}`)}return a.join(`
`)}const vn=new t.Matrix3;function Uo(e){t.ColorManagement._getMatrix(vn,t.ColorManagement.workingColorSpace,e);const i=`mat3( ${vn.elements.map(n=>n.toFixed(4))} )`;switch(t.ColorManagement.getTransfer(e)){case t.LinearTransfer:return[i,"LinearTransferOETF"];case t.SRGBTransfer:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[i,"LinearTransferOETF"]}}function gn(e,i,n){const a=e.getShaderParameter(i,e.COMPILE_STATUS),c=(e.getShaderInfoLog(i)||"").trim();if(a&&c==="")return"";const _=/ERROR: 0:(\d+)/.exec(c);if(_){const u=parseInt(_[1]);return n.toUpperCase()+`

`+c+`

`+Lo(e.getShaderSource(i),u)}else return c}function Do(e,i){const n=Uo(i);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function wo(e,i){let n;switch(i){case t.LinearToneMapping:n="Linear";break;case t.ReinhardToneMapping:n="Reinhard";break;case t.CineonToneMapping:n="Cineon";break;case t.ACESFilmicToneMapping:n="ACESFilmic";break;case t.AgXToneMapping:n="AgX";break;case t.NeutralToneMapping:n="Neutral";break;case t.CustomToneMapping:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",i),n="Linear"}return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const Dt=new t.Vector3;function Io(){t.ColorManagement.getLuminanceCoefficients(Dt);const e=Dt.x.toFixed(4),i=Dt.y.toFixed(4),n=Dt.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${i}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function yo(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(At).join(`
`)}function No(e){const i=[];for(const n in e){const a=e[n];a!==!1&&i.push("#define "+n+" "+a)}return i.join(`
`)}function Fo(e,i){const n={},a=e.getProgramParameter(i,e.ACTIVE_ATTRIBUTES);for(let f=0;f<a;f++){const c=e.getActiveAttrib(i,f),_=c.name;let u=1;c.type===e.FLOAT_MAT2&&(u=2),c.type===e.FLOAT_MAT3&&(u=3),c.type===e.FLOAT_MAT4&&(u=4),n[_]={type:c.type,location:e.getAttribLocation(i,_),locationSize:u}}return n}function At(e){return e!==""}function Sn(e,i){const n=i.numSpotLightShadows+i.numSpotLightMaps-i.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,i.numDirLights).replace(/NUM_SPOT_LIGHTS/g,i.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,i.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,i.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,i.numPointLights).replace(/NUM_HEMI_LIGHTS/g,i.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,i.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,i.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,i.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,i.numPointLightShadows)}function En(e,i){return e.replace(/NUM_CLIPPING_PLANES/g,i.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,i.numClippingPlanes-i.numClipIntersection)}const Oo=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wt(e){return e.replace(Oo,Go)}const Bo=new Map;function Go(e,i){let n=we[i];if(n===void 0){const a=Bo.get(i);if(a!==void 0)n=we[a],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',i,a);else throw new Error("Can not resolve #include <"+i+">")}return Wt(n)}const Ho=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Mn(e){return e.replace(Ho,Vo)}function Vo(e,i,n,a){let f="";for(let c=parseInt(i);c<parseInt(n);c++)f+=a.replace(/\[\s*i\s*\]/g,"[ "+c+" ]").replace(/UNROLLED_LOOP_INDEX/g,c);return f}function Tn(e){let i=`precision ${e.precision} float;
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
	`;return e.precision==="highp"?i+=`
#define HIGH_PRECISION`:e.precision==="mediump"?i+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(i+=`
#define LOW_PRECISION`),i}function ko(e){let i="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===t.PCFShadowMap?i="SHADOWMAP_TYPE_PCF":e.shadowMapType===t.PCFSoftShadowMap?i="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===t.VSMShadowMap&&(i="SHADOWMAP_TYPE_VSM"),i}function Wo(e){let i="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case t.CubeReflectionMapping:case t.CubeRefractionMapping:i="ENVMAP_TYPE_CUBE";break;case t.CubeUVReflectionMapping:i="ENVMAP_TYPE_CUBE_UV";break}return i}function zo(e){let i="ENVMAP_MODE_REFLECTION";return e.envMap&&e.envMapMode===t.CubeRefractionMapping&&(i="ENVMAP_MODE_REFRACTION"),i}function Xo(e){let i="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case t.MultiplyOperation:i="ENVMAP_BLENDING_MULTIPLY";break;case t.MixOperation:i="ENVMAP_BLENDING_MIX";break;case t.AddOperation:i="ENVMAP_BLENDING_ADD";break}return i}function Ko(e){const i=e.envMapCubeUVHeight;if(i===null)return null;const n=Math.log2(i)-2,a=1/i;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:a,maxMip:n}}function Yo(e,i,n,a){const f=e.getContext(),c=n.defines;let _=n.vertexShader,u=n.fragmentShader;const U=ko(n),x=Wo(n),w=zo(n),E=Xo(n),M=Ko(n),R=yo(n),G=No(c),I=f.createProgram();let d,o,D=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(d=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,G].filter(At).join(`
`),d.length>0&&(d+=`
`),o=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,G].filter(At).join(`
`),o.length>0&&(o+=`
`)):(d=[Tn(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,G,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+w:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+U:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(At).join(`
`),o=[Tn(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,G,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+x:"",n.envMap?"#define "+w:"",n.envMap?"#define "+E:"",M?"#define CUBEUV_TEXEL_WIDTH "+M.texelWidth:"",M?"#define CUBEUV_TEXEL_HEIGHT "+M.texelHeight:"",M?"#define CUBEUV_MAX_MIP "+M.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+U:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==t.NoToneMapping?"#define TONE_MAPPING":"",n.toneMapping!==t.NoToneMapping?we.tonemapping_pars_fragment:"",n.toneMapping!==t.NoToneMapping?wo("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",we.colorspace_pars_fragment,Do("linearToOutputTexel",n.outputColorSpace),Io(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(At).join(`
`)),_=Wt(_),_=Sn(_,n),_=En(_,n),u=Wt(u),u=Sn(u,n),u=En(u,n),_=Mn(_),u=Mn(u),n.isRawShaderMaterial!==!0&&(D=`#version 300 es
`,d=[R,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,o=["#define varying in",n.glslVersion===t.GLSL3?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===t.GLSL3?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+o);const C=D+d+_,g=D+o+u,O=_n(f,f.VERTEX_SHADER,C),P=_n(f,f.FRAGMENT_SHADER,g);f.attachShader(I,O),f.attachShader(I,P),n.index0AttributeName!==void 0?f.bindAttribLocation(I,0,n.index0AttributeName):n.morphTargets===!0&&f.bindAttribLocation(I,0,"position"),f.linkProgram(I);function F(b){if(e.debug.checkShaderErrors){const H=f.getProgramInfoLog(I)||"",Y=f.getShaderInfoLog(O)||"",q=f.getShaderInfoLog(P)||"",Q=H.trim(),K=Y.trim(),ae=q.trim();let k=!0,Se=!0;if(f.getProgramParameter(I,f.LINK_STATUS)===!1)if(k=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(f,I,O,P);else{const Ae=gn(f,O,"vertex"),ye=gn(f,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+f.getError()+" - VALIDATE_STATUS "+f.getProgramParameter(I,f.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+Q+`
`+Ae+`
`+ye)}else Q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Q):(K===""||ae==="")&&(Se=!1);Se&&(b.diagnostics={runnable:k,programLog:Q,vertexShader:{log:K,prefix:d},fragmentShader:{log:ae,prefix:o}})}f.deleteShader(O),f.deleteShader(P),X=new Ut(f,I),m=Fo(f,I)}let X;this.getUniforms=function(){return X===void 0&&F(this),X};let m;this.getAttributes=function(){return m===void 0&&F(this),m};let p=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return p===!1&&(p=f.getProgramParameter(I,bo)),p},this.destroy=function(){a.releaseStatesOfProgram(this),f.deleteProgram(I),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Po++,this.cacheKey=i,this.usedTimes=1,this.program=I,this.vertexShader=O,this.fragmentShader=P,this}let qo=0;class $o{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(i){const n=i.vertexShader,a=i.fragmentShader,f=this._getShaderStage(n),c=this._getShaderStage(a),_=this._getShaderCacheForMaterial(i);return _.has(f)===!1&&(_.add(f),f.usedTimes++),_.has(c)===!1&&(_.add(c),c.usedTimes++),this}remove(i){const n=this.materialCache.get(i);for(const a of n)a.usedTimes--,a.usedTimes===0&&this.shaderCache.delete(a.code);return this.materialCache.delete(i),this}getVertexShaderID(i){return this._getShaderStage(i.vertexShader).id}getFragmentShaderID(i){return this._getShaderStage(i.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(i){const n=this.materialCache;let a=n.get(i);return a===void 0&&(a=new Set,n.set(i,a)),a}_getShaderStage(i){const n=this.shaderCache;let a=n.get(i);return a===void 0&&(a=new Zo(i),n.set(i,a)),a}}class Zo{constructor(i){this.id=qo++,this.code=i,this.usedTimes=0}}function Qo(e,i,n,a,f,c,_){const u=new t.Layers,U=new $o,x=new Set,w=[],E=f.logarithmicDepthBuffer,M=f.vertexTextures;let R=f.precision;const G={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function I(m){return x.add(m),m===0?"uv":`uv${m}`}function d(m,p,b,H,Y){const q=H.fog,Q=Y.geometry,K=m.isMeshStandardMaterial?H.environment:null,ae=(m.isMeshStandardMaterial?n:i).get(m.envMap||K),k=ae&&ae.mapping===t.CubeUVReflectionMapping?ae.image.height:null,Se=G[m.type];m.precision!==null&&(R=f.getMaxPrecision(m.precision),R!==m.precision&&console.warn("THREE.WebGLProgram.getParameters:",m.precision,"not supported, using",R,"instead."));const Ae=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,ye=Ae!==void 0?Ae.length:0;let Ge=0;Q.morphAttributes.position!==void 0&&(Ge=1),Q.morphAttributes.normal!==void 0&&(Ge=2),Q.morphAttributes.color!==void 0&&(Ge=3);let Je,Ze,ke,W;if(Se){const He=ft[Se];Je=He.vertexShader,Ze=He.fragmentShader}else Je=m.vertexShader,Ze=m.fragmentShader,U.update(m),ke=U.getVertexShaderID(m),W=U.getFragmentShaderID(m);const Z=e.getRenderTarget(),de=e.state.buffers.depth.getReversed(),Le=Y.isInstancedMesh===!0,Me=Y.isBatchedMesh===!0,Oe=!!m.map,it=!!m.matcap,v=!!ae,Ke=!!m.aoMap,De=!!m.lightMap,be=!!m.bumpMap,he=!!m.normalMap,Ye=!!m.displacementMap,me=!!m.emissiveMap,Ne=!!m.metalnessMap,nt=!!m.roughnessMap,je=m.anisotropy>0,h=m.clearcoat>0,s=m.dispersion>0,L=m.iridescence>0,V=m.sheen>0,$=m.transmission>0,B=je&&!!m.anisotropyMap,Ee=h&&!!m.clearcoatMap,ne=h&&!!m.clearcoatNormalMap,_e=h&&!!m.clearcoatRoughnessMap,ve=L&&!!m.iridescenceMap,ee=L&&!!m.iridescenceThicknessMap,ce=V&&!!m.sheenColorMap,Ce=V&&!!m.sheenRoughnessMap,ge=!!m.specularMap,oe=!!m.specularColorMap,Ie=!!m.specularIntensityMap,S=$&&!!m.transmissionMap,te=$&&!!m.thicknessMap,ie=!!m.gradientMap,fe=!!m.alphaMap,J=m.alphaTest>0,z=!!m.alphaHash,pe=!!m.extensions;let Ue=t.NoToneMapping;m.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(Ue=e.toneMapping);const ze={shaderID:Se,shaderType:m.type,shaderName:m.name,vertexShader:Je,fragmentShader:Ze,defines:m.defines,customVertexShaderID:ke,customFragmentShaderID:W,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:R,batching:Me,batchingColor:Me&&Y._colorsTexture!==null,instancing:Le,instancingColor:Le&&Y.instanceColor!==null,instancingMorph:Le&&Y.morphTexture!==null,supportsVertexTextures:M,outputColorSpace:Z===null?e.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:t.LinearSRGBColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:Oe,matcap:it,envMap:v,envMapMode:v&&ae.mapping,envMapCubeUVHeight:k,aoMap:Ke,lightMap:De,bumpMap:be,normalMap:he,displacementMap:M&&Ye,emissiveMap:me,normalMapObjectSpace:he&&m.normalMapType===t.ObjectSpaceNormalMap,normalMapTangentSpace:he&&m.normalMapType===t.TangentSpaceNormalMap,metalnessMap:Ne,roughnessMap:nt,anisotropy:je,anisotropyMap:B,clearcoat:h,clearcoatMap:Ee,clearcoatNormalMap:ne,clearcoatRoughnessMap:_e,dispersion:s,iridescence:L,iridescenceMap:ve,iridescenceThicknessMap:ee,sheen:V,sheenColorMap:ce,sheenRoughnessMap:Ce,specularMap:ge,specularColorMap:oe,specularIntensityMap:Ie,transmission:$,transmissionMap:S,thicknessMap:te,gradientMap:ie,opaque:m.transparent===!1&&m.blending===t.NormalBlending&&m.alphaToCoverage===!1,alphaMap:fe,alphaTest:J,alphaHash:z,combine:m.combine,mapUv:Oe&&I(m.map.channel),aoMapUv:Ke&&I(m.aoMap.channel),lightMapUv:De&&I(m.lightMap.channel),bumpMapUv:be&&I(m.bumpMap.channel),normalMapUv:he&&I(m.normalMap.channel),displacementMapUv:Ye&&I(m.displacementMap.channel),emissiveMapUv:me&&I(m.emissiveMap.channel),metalnessMapUv:Ne&&I(m.metalnessMap.channel),roughnessMapUv:nt&&I(m.roughnessMap.channel),anisotropyMapUv:B&&I(m.anisotropyMap.channel),clearcoatMapUv:Ee&&I(m.clearcoatMap.channel),clearcoatNormalMapUv:ne&&I(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_e&&I(m.clearcoatRoughnessMap.channel),iridescenceMapUv:ve&&I(m.iridescenceMap.channel),iridescenceThicknessMapUv:ee&&I(m.iridescenceThicknessMap.channel),sheenColorMapUv:ce&&I(m.sheenColorMap.channel),sheenRoughnessMapUv:Ce&&I(m.sheenRoughnessMap.channel),specularMapUv:ge&&I(m.specularMap.channel),specularColorMapUv:oe&&I(m.specularColorMap.channel),specularIntensityMapUv:Ie&&I(m.specularIntensityMap.channel),transmissionMapUv:S&&I(m.transmissionMap.channel),thicknessMapUv:te&&I(m.thicknessMap.channel),alphaMapUv:fe&&I(m.alphaMap.channel),vertexTangents:!!Q.attributes.tangent&&(he||je),vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,pointsUvs:Y.isPoints===!0&&!!Q.attributes.uv&&(Oe||fe),fog:!!q,useFog:m.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:m.flatShading===!0&&m.wireframe===!1,sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:E,reversedDepthBuffer:de,skinning:Y.isSkinnedMesh===!0,morphTargets:Q.morphAttributes.position!==void 0,morphNormals:Q.morphAttributes.normal!==void 0,morphColors:Q.morphAttributes.color!==void 0,morphTargetsCount:ye,morphTextureStride:Ge,numDirLights:p.directional.length,numPointLights:p.point.length,numSpotLights:p.spot.length,numSpotLightMaps:p.spotLightMap.length,numRectAreaLights:p.rectArea.length,numHemiLights:p.hemi.length,numDirLightShadows:p.directionalShadowMap.length,numPointLightShadows:p.pointShadowMap.length,numSpotLightShadows:p.spotShadowMap.length,numSpotLightShadowsWithMaps:p.numSpotLightShadowsWithMaps,numLightProbes:p.numLightProbes,numClippingPlanes:_.numPlanes,numClipIntersection:_.numIntersection,dithering:m.dithering,shadowMapEnabled:e.shadowMap.enabled&&b.length>0,shadowMapType:e.shadowMap.type,toneMapping:Ue,decodeVideoTexture:Oe&&m.map.isVideoTexture===!0&&t.ColorManagement.getTransfer(m.map.colorSpace)===t.SRGBTransfer,decodeVideoTextureEmissive:me&&m.emissiveMap.isVideoTexture===!0&&t.ColorManagement.getTransfer(m.emissiveMap.colorSpace)===t.SRGBTransfer,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===t.DoubleSide,flipSided:m.side===t.BackSide,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:pe&&m.extensions.clipCullDistance===!0&&a.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(pe&&m.extensions.multiDraw===!0||Me)&&a.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:a.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return ze.vertexUv1s=x.has(1),ze.vertexUv2s=x.has(2),ze.vertexUv3s=x.has(3),x.clear(),ze}function o(m){const p=[];if(m.shaderID?p.push(m.shaderID):(p.push(m.customVertexShaderID),p.push(m.customFragmentShaderID)),m.defines!==void 0)for(const b in m.defines)p.push(b),p.push(m.defines[b]);return m.isRawShaderMaterial===!1&&(D(p,m),C(p,m),p.push(e.outputColorSpace)),p.push(m.customProgramCacheKey),p.join()}function D(m,p){m.push(p.precision),m.push(p.outputColorSpace),m.push(p.envMapMode),m.push(p.envMapCubeUVHeight),m.push(p.mapUv),m.push(p.alphaMapUv),m.push(p.lightMapUv),m.push(p.aoMapUv),m.push(p.bumpMapUv),m.push(p.normalMapUv),m.push(p.displacementMapUv),m.push(p.emissiveMapUv),m.push(p.metalnessMapUv),m.push(p.roughnessMapUv),m.push(p.anisotropyMapUv),m.push(p.clearcoatMapUv),m.push(p.clearcoatNormalMapUv),m.push(p.clearcoatRoughnessMapUv),m.push(p.iridescenceMapUv),m.push(p.iridescenceThicknessMapUv),m.push(p.sheenColorMapUv),m.push(p.sheenRoughnessMapUv),m.push(p.specularMapUv),m.push(p.specularColorMapUv),m.push(p.specularIntensityMapUv),m.push(p.transmissionMapUv),m.push(p.thicknessMapUv),m.push(p.combine),m.push(p.fogExp2),m.push(p.sizeAttenuation),m.push(p.morphTargetsCount),m.push(p.morphAttributeCount),m.push(p.numDirLights),m.push(p.numPointLights),m.push(p.numSpotLights),m.push(p.numSpotLightMaps),m.push(p.numHemiLights),m.push(p.numRectAreaLights),m.push(p.numDirLightShadows),m.push(p.numPointLightShadows),m.push(p.numSpotLightShadows),m.push(p.numSpotLightShadowsWithMaps),m.push(p.numLightProbes),m.push(p.shadowMapType),m.push(p.toneMapping),m.push(p.numClippingPlanes),m.push(p.numClipIntersection),m.push(p.depthPacking)}function C(m,p){u.disableAll(),p.supportsVertexTextures&&u.enable(0),p.instancing&&u.enable(1),p.instancingColor&&u.enable(2),p.instancingMorph&&u.enable(3),p.matcap&&u.enable(4),p.envMap&&u.enable(5),p.normalMapObjectSpace&&u.enable(6),p.normalMapTangentSpace&&u.enable(7),p.clearcoat&&u.enable(8),p.iridescence&&u.enable(9),p.alphaTest&&u.enable(10),p.vertexColors&&u.enable(11),p.vertexAlphas&&u.enable(12),p.vertexUv1s&&u.enable(13),p.vertexUv2s&&u.enable(14),p.vertexUv3s&&u.enable(15),p.vertexTangents&&u.enable(16),p.anisotropy&&u.enable(17),p.alphaHash&&u.enable(18),p.batching&&u.enable(19),p.dispersion&&u.enable(20),p.batchingColor&&u.enable(21),p.gradientMap&&u.enable(22),m.push(u.mask),u.disableAll(),p.fog&&u.enable(0),p.useFog&&u.enable(1),p.flatShading&&u.enable(2),p.logarithmicDepthBuffer&&u.enable(3),p.reversedDepthBuffer&&u.enable(4),p.skinning&&u.enable(5),p.morphTargets&&u.enable(6),p.morphNormals&&u.enable(7),p.morphColors&&u.enable(8),p.premultipliedAlpha&&u.enable(9),p.shadowMapEnabled&&u.enable(10),p.doubleSided&&u.enable(11),p.flipSided&&u.enable(12),p.useDepthPacking&&u.enable(13),p.dithering&&u.enable(14),p.transmission&&u.enable(15),p.sheen&&u.enable(16),p.opaque&&u.enable(17),p.pointsUvs&&u.enable(18),p.decodeVideoTexture&&u.enable(19),p.decodeVideoTextureEmissive&&u.enable(20),p.alphaToCoverage&&u.enable(21),m.push(u.mask)}function g(m){const p=G[m.type];let b;if(p){const H=ft[p];b=t.UniformsUtils.clone(H.uniforms)}else b=m.uniforms;return b}function O(m,p){let b;for(let H=0,Y=w.length;H<Y;H++){const q=w[H];if(q.cacheKey===p){b=q,++b.usedTimes;break}}return b===void 0&&(b=new Yo(e,p,m,c),w.push(b)),b}function P(m){if(--m.usedTimes===0){const p=w.indexOf(m);w[p]=w[w.length-1],w.pop(),m.destroy()}}function F(m){U.remove(m)}function X(){U.dispose()}return{getParameters:d,getProgramCacheKey:o,getUniforms:g,acquireProgram:O,releaseProgram:P,releaseShaderCache:F,programs:w,dispose:X}}function Jo(){let e=new WeakMap;function i(_){return e.has(_)}function n(_){let u=e.get(_);return u===void 0&&(u={},e.set(_,u)),u}function a(_){e.delete(_)}function f(_,u,U){e.get(_)[u]=U}function c(){e=new WeakMap}return{has:i,get:n,remove:a,update:f,dispose:c}}function jo(e,i){return e.groupOrder!==i.groupOrder?e.groupOrder-i.groupOrder:e.renderOrder!==i.renderOrder?e.renderOrder-i.renderOrder:e.material.id!==i.material.id?e.material.id-i.material.id:e.z!==i.z?e.z-i.z:e.id-i.id}function xn(e,i){return e.groupOrder!==i.groupOrder?e.groupOrder-i.groupOrder:e.renderOrder!==i.renderOrder?e.renderOrder-i.renderOrder:e.z!==i.z?i.z-e.z:e.id-i.id}function An(){const e=[];let i=0;const n=[],a=[],f=[];function c(){i=0,n.length=0,a.length=0,f.length=0}function _(E,M,R,G,I,d){let o=e[i];return o===void 0?(o={id:E.id,object:E,geometry:M,material:R,groupOrder:G,renderOrder:E.renderOrder,z:I,group:d},e[i]=o):(o.id=E.id,o.object=E,o.geometry=M,o.material=R,o.groupOrder=G,o.renderOrder=E.renderOrder,o.z=I,o.group=d),i++,o}function u(E,M,R,G,I,d){const o=_(E,M,R,G,I,d);R.transmission>0?a.push(o):R.transparent===!0?f.push(o):n.push(o)}function U(E,M,R,G,I,d){const o=_(E,M,R,G,I,d);R.transmission>0?a.unshift(o):R.transparent===!0?f.unshift(o):n.unshift(o)}function x(E,M){n.length>1&&n.sort(E||jo),a.length>1&&a.sort(M||xn),f.length>1&&f.sort(M||xn)}function w(){for(let E=i,M=e.length;E<M;E++){const R=e[E];if(R.id===null)break;R.id=null,R.object=null,R.geometry=null,R.material=null,R.group=null}}return{opaque:n,transmissive:a,transparent:f,init:c,push:u,unshift:U,finish:w,sort:x}}function es(){let e=new WeakMap;function i(a,f){const c=e.get(a);let _;return c===void 0?(_=new An,e.set(a,[_])):f>=c.length?(_=new An,c.push(_)):_=c[f],_}function n(){e=new WeakMap}return{get:i,dispose:n}}function ts(){const e={};return{get:function(i){if(e[i.id]!==void 0)return e[i.id];let n;switch(i.type){case"DirectionalLight":n={direction:new t.Vector3,color:new t.Color};break;case"SpotLight":n={position:new t.Vector3,direction:new t.Vector3,color:new t.Color,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new t.Vector3,color:new t.Color,distance:0,decay:0};break;case"HemisphereLight":n={direction:new t.Vector3,skyColor:new t.Color,groundColor:new t.Color};break;case"RectAreaLight":n={color:new t.Color,position:new t.Vector3,halfWidth:new t.Vector3,halfHeight:new t.Vector3};break}return e[i.id]=n,n}}}function ns(){const e={};return{get:function(i){if(e[i.id]!==void 0)return e[i.id];let n;switch(i.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new t.Vector2};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new t.Vector2};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new t.Vector2,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[i.id]=n,n}}}let is=0;function rs(e,i){return(i.castShadow?2:0)-(e.castShadow?2:0)+(i.map?1:0)-(e.map?1:0)}function as(e){const i=new ts,n=ns(),a={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let x=0;x<9;x++)a.probe.push(new t.Vector3);const f=new t.Vector3,c=new t.Matrix4,_=new t.Matrix4;function u(x){let w=0,E=0,M=0;for(let m=0;m<9;m++)a.probe[m].set(0,0,0);let R=0,G=0,I=0,d=0,o=0,D=0,C=0,g=0,O=0,P=0,F=0;x.sort(rs);for(let m=0,p=x.length;m<p;m++){const b=x[m],H=b.color,Y=b.intensity,q=b.distance,Q=b.shadow&&b.shadow.map?b.shadow.map.texture:null;if(b.isAmbientLight)w+=H.r*Y,E+=H.g*Y,M+=H.b*Y;else if(b.isLightProbe){for(let K=0;K<9;K++)a.probe[K].addScaledVector(b.sh.coefficients[K],Y);F++}else if(b.isDirectionalLight){const K=i.get(b);if(K.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){const ae=b.shadow,k=n.get(b);k.shadowIntensity=ae.intensity,k.shadowBias=ae.bias,k.shadowNormalBias=ae.normalBias,k.shadowRadius=ae.radius,k.shadowMapSize=ae.mapSize,a.directionalShadow[R]=k,a.directionalShadowMap[R]=Q,a.directionalShadowMatrix[R]=b.shadow.matrix,D++}a.directional[R]=K,R++}else if(b.isSpotLight){const K=i.get(b);K.position.setFromMatrixPosition(b.matrixWorld),K.color.copy(H).multiplyScalar(Y),K.distance=q,K.coneCos=Math.cos(b.angle),K.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),K.decay=b.decay,a.spot[I]=K;const ae=b.shadow;if(b.map&&(a.spotLightMap[O]=b.map,O++,ae.updateMatrices(b),b.castShadow&&P++),a.spotLightMatrix[I]=ae.matrix,b.castShadow){const k=n.get(b);k.shadowIntensity=ae.intensity,k.shadowBias=ae.bias,k.shadowNormalBias=ae.normalBias,k.shadowRadius=ae.radius,k.shadowMapSize=ae.mapSize,a.spotShadow[I]=k,a.spotShadowMap[I]=Q,g++}I++}else if(b.isRectAreaLight){const K=i.get(b);K.color.copy(H).multiplyScalar(Y),K.halfWidth.set(b.width*.5,0,0),K.halfHeight.set(0,b.height*.5,0),a.rectArea[d]=K,d++}else if(b.isPointLight){const K=i.get(b);if(K.color.copy(b.color).multiplyScalar(b.intensity),K.distance=b.distance,K.decay=b.decay,b.castShadow){const ae=b.shadow,k=n.get(b);k.shadowIntensity=ae.intensity,k.shadowBias=ae.bias,k.shadowNormalBias=ae.normalBias,k.shadowRadius=ae.radius,k.shadowMapSize=ae.mapSize,k.shadowCameraNear=ae.camera.near,k.shadowCameraFar=ae.camera.far,a.pointShadow[G]=k,a.pointShadowMap[G]=Q,a.pointShadowMatrix[G]=b.shadow.matrix,C++}a.point[G]=K,G++}else if(b.isHemisphereLight){const K=i.get(b);K.skyColor.copy(b.color).multiplyScalar(Y),K.groundColor.copy(b.groundColor).multiplyScalar(Y),a.hemi[o]=K,o++}}d>0&&(e.has("OES_texture_float_linear")===!0?(a.rectAreaLTC1=re.LTC_FLOAT_1,a.rectAreaLTC2=re.LTC_FLOAT_2):(a.rectAreaLTC1=re.LTC_HALF_1,a.rectAreaLTC2=re.LTC_HALF_2)),a.ambient[0]=w,a.ambient[1]=E,a.ambient[2]=M;const X=a.hash;(X.directionalLength!==R||X.pointLength!==G||X.spotLength!==I||X.rectAreaLength!==d||X.hemiLength!==o||X.numDirectionalShadows!==D||X.numPointShadows!==C||X.numSpotShadows!==g||X.numSpotMaps!==O||X.numLightProbes!==F)&&(a.directional.length=R,a.spot.length=I,a.rectArea.length=d,a.point.length=G,a.hemi.length=o,a.directionalShadow.length=D,a.directionalShadowMap.length=D,a.pointShadow.length=C,a.pointShadowMap.length=C,a.spotShadow.length=g,a.spotShadowMap.length=g,a.directionalShadowMatrix.length=D,a.pointShadowMatrix.length=C,a.spotLightMatrix.length=g+O-P,a.spotLightMap.length=O,a.numSpotLightShadowsWithMaps=P,a.numLightProbes=F,X.directionalLength=R,X.pointLength=G,X.spotLength=I,X.rectAreaLength=d,X.hemiLength=o,X.numDirectionalShadows=D,X.numPointShadows=C,X.numSpotShadows=g,X.numSpotMaps=O,X.numLightProbes=F,a.version=is++)}function U(x,w){let E=0,M=0,R=0,G=0,I=0;const d=w.matrixWorldInverse;for(let o=0,D=x.length;o<D;o++){const C=x[o];if(C.isDirectionalLight){const g=a.directional[E];g.direction.setFromMatrixPosition(C.matrixWorld),f.setFromMatrixPosition(C.target.matrixWorld),g.direction.sub(f),g.direction.transformDirection(d),E++}else if(C.isSpotLight){const g=a.spot[R];g.position.setFromMatrixPosition(C.matrixWorld),g.position.applyMatrix4(d),g.direction.setFromMatrixPosition(C.matrixWorld),f.setFromMatrixPosition(C.target.matrixWorld),g.direction.sub(f),g.direction.transformDirection(d),R++}else if(C.isRectAreaLight){const g=a.rectArea[G];g.position.setFromMatrixPosition(C.matrixWorld),g.position.applyMatrix4(d),_.identity(),c.copy(C.matrixWorld),c.premultiply(d),_.extractRotation(c),g.halfWidth.set(C.width*.5,0,0),g.halfHeight.set(0,C.height*.5,0),g.halfWidth.applyMatrix4(_),g.halfHeight.applyMatrix4(_),G++}else if(C.isPointLight){const g=a.point[M];g.position.setFromMatrixPosition(C.matrixWorld),g.position.applyMatrix4(d),M++}else if(C.isHemisphereLight){const g=a.hemi[I];g.direction.setFromMatrixPosition(C.matrixWorld),g.direction.transformDirection(d),I++}}}return{setup:u,setupView:U,state:a}}function Rn(e){const i=new as(e),n=[],a=[];function f(w){x.camera=w,n.length=0,a.length=0}function c(w){n.push(w)}function _(w){a.push(w)}function u(){i.setup(n)}function U(w){i.setupView(n,w)}const x={lightsArray:n,shadowsArray:a,camera:null,lights:i,transmissionRenderTarget:{}};return{init:f,state:x,setupLights:u,setupLightsView:U,pushLight:c,pushShadow:_}}function os(e){let i=new WeakMap;function n(f,c=0){const _=i.get(f);let u;return _===void 0?(u=new Rn(e),i.set(f,[u])):c>=_.length?(u=new Rn(e),_.push(u)):u=_[c],u}function a(){i=new WeakMap}return{get:n,dispose:a}}const ss=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,cs=`uniform sampler2D shadow_pass;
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
}`;function ls(e,i,n){let a=new t.Frustum;const f=new t.Vector2,c=new t.Vector2,_=new t.Vector4,u=new t.MeshDepthMaterial({depthPacking:t.RGBADepthPacking}),U=new t.MeshDistanceMaterial,x={},w=n.maxTextureSize,E={[t.FrontSide]:t.BackSide,[t.BackSide]:t.FrontSide,[t.DoubleSide]:t.DoubleSide},M=new t.ShaderMaterial({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new t.Vector2},radius:{value:4}},vertexShader:ss,fragmentShader:cs}),R=M.clone();R.defines.HORIZONTAL_PASS=1;const G=new t.BufferGeometry;G.setAttribute("position",new t.BufferAttribute(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const I=new t.Mesh(G,M),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=t.PCFShadowMap;let o=this.type;this.render=function(P,F,X){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||P.length===0)return;const m=e.getRenderTarget(),p=e.getActiveCubeFace(),b=e.getActiveMipmapLevel(),H=e.state;H.setBlending(t.NoBlending),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);const Y=o!==t.VSMShadowMap&&this.type===t.VSMShadowMap,q=o===t.VSMShadowMap&&this.type!==t.VSMShadowMap;for(let Q=0,K=P.length;Q<K;Q++){const ae=P[Q],k=ae.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",ae,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;f.copy(k.mapSize);const Se=k.getFrameExtents();if(f.multiply(Se),c.copy(k.mapSize),(f.x>w||f.y>w)&&(f.x>w&&(c.x=Math.floor(w/Se.x),f.x=c.x*Se.x,k.mapSize.x=c.x),f.y>w&&(c.y=Math.floor(w/Se.y),f.y=c.y*Se.y,k.mapSize.y=c.y)),k.map===null||Y===!0||q===!0){const ye=this.type!==t.VSMShadowMap?{minFilter:t.NearestFilter,magFilter:t.NearestFilter}:{};k.map!==null&&k.map.dispose(),k.map=new t.WebGLRenderTarget(f.x,f.y,ye),k.map.texture.name=ae.name+".shadowMap",k.camera.updateProjectionMatrix()}e.setRenderTarget(k.map),e.clear();const Ae=k.getViewportCount();for(let ye=0;ye<Ae;ye++){const Ge=k.getViewport(ye);_.set(c.x*Ge.x,c.y*Ge.y,c.x*Ge.z,c.y*Ge.w),H.viewport(_),k.updateMatrices(ae,ye),a=k.getFrustum(),g(F,X,k.camera,ae,this.type)}k.isPointLightShadow!==!0&&this.type===t.VSMShadowMap&&D(k,X),k.needsUpdate=!1}o=this.type,d.needsUpdate=!1,e.setRenderTarget(m,p,b)};function D(P,F){const X=i.update(I);M.defines.VSM_SAMPLES!==P.blurSamples&&(M.defines.VSM_SAMPLES=P.blurSamples,R.defines.VSM_SAMPLES=P.blurSamples,M.needsUpdate=!0,R.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new t.WebGLRenderTarget(f.x,f.y)),M.uniforms.shadow_pass.value=P.map.texture,M.uniforms.resolution.value=P.mapSize,M.uniforms.radius.value=P.radius,e.setRenderTarget(P.mapPass),e.clear(),e.renderBufferDirect(F,null,X,M,I,null),R.uniforms.shadow_pass.value=P.mapPass.texture,R.uniforms.resolution.value=P.mapSize,R.uniforms.radius.value=P.radius,e.setRenderTarget(P.map),e.clear(),e.renderBufferDirect(F,null,X,R,I,null)}function C(P,F,X,m){let p=null;const b=X.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(b!==void 0)p=b;else if(p=X.isPointLight===!0?U:u,e.localClippingEnabled&&F.clipShadows===!0&&Array.isArray(F.clippingPlanes)&&F.clippingPlanes.length!==0||F.displacementMap&&F.displacementScale!==0||F.alphaMap&&F.alphaTest>0||F.map&&F.alphaTest>0||F.alphaToCoverage===!0){const H=p.uuid,Y=F.uuid;let q=x[H];q===void 0&&(q={},x[H]=q);let Q=q[Y];Q===void 0&&(Q=p.clone(),q[Y]=Q,F.addEventListener("dispose",O)),p=Q}if(p.visible=F.visible,p.wireframe=F.wireframe,m===t.VSMShadowMap?p.side=F.shadowSide!==null?F.shadowSide:F.side:p.side=F.shadowSide!==null?F.shadowSide:E[F.side],p.alphaMap=F.alphaMap,p.alphaTest=F.alphaToCoverage===!0?.5:F.alphaTest,p.map=F.map,p.clipShadows=F.clipShadows,p.clippingPlanes=F.clippingPlanes,p.clipIntersection=F.clipIntersection,p.displacementMap=F.displacementMap,p.displacementScale=F.displacementScale,p.displacementBias=F.displacementBias,p.wireframeLinewidth=F.wireframeLinewidth,p.linewidth=F.linewidth,X.isPointLight===!0&&p.isMeshDistanceMaterial===!0){const H=e.properties.get(p);H.light=X}return p}function g(P,F,X,m,p){if(P.visible===!1)return;if(P.layers.test(F.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&p===t.VSMShadowMap)&&(!P.frustumCulled||a.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,P.matrixWorld);const Y=i.update(P),q=P.material;if(Array.isArray(q)){const Q=Y.groups;for(let K=0,ae=Q.length;K<ae;K++){const k=Q[K],Se=q[k.materialIndex];if(Se&&Se.visible){const Ae=C(P,Se,m,p);P.onBeforeShadow(e,P,F,X,Y,Ae,k),e.renderBufferDirect(X,null,Y,Ae,P,k),P.onAfterShadow(e,P,F,X,Y,Ae,k)}}}else if(q.visible){const Q=C(P,q,m,p);P.onBeforeShadow(e,P,F,X,Y,Q,null),e.renderBufferDirect(X,null,Y,Q,P,null),P.onAfterShadow(e,P,F,X,Y,Q,null)}}const H=P.children;for(let Y=0,q=H.length;Y<q;Y++)g(H[Y],F,X,m,p)}function O(P){P.target.removeEventListener("dispose",O);for(const X in x){const m=x[X],p=P.target.uuid;p in m&&(m[p].dispose(),delete m[p])}}}const fs={[t.NeverDepth]:t.AlwaysDepth,[t.LessDepth]:t.GreaterDepth,[t.EqualDepth]:t.NotEqualDepth,[t.LessEqualDepth]:t.GreaterEqualDepth,[t.AlwaysDepth]:t.NeverDepth,[t.GreaterDepth]:t.LessDepth,[t.NotEqualDepth]:t.EqualDepth,[t.GreaterEqualDepth]:t.LessEqualDepth};function ds(e,i){function n(){let S=!1;const te=new t.Vector4;let ie=null;const fe=new t.Vector4(0,0,0,0);return{setMask:function(J){ie!==J&&!S&&(e.colorMask(J,J,J,J),ie=J)},setLocked:function(J){S=J},setClear:function(J,z,pe,Ue,ze){ze===!0&&(J*=Ue,z*=Ue,pe*=Ue),te.set(J,z,pe,Ue),fe.equals(te)===!1&&(e.clearColor(J,z,pe,Ue),fe.copy(te))},reset:function(){S=!1,ie=null,fe.set(-1,0,0,0)}}}function a(){let S=!1,te=!1,ie=null,fe=null,J=null;return{setReversed:function(z){if(te!==z){const pe=i.get("EXT_clip_control");z?pe.clipControlEXT(pe.LOWER_LEFT_EXT,pe.ZERO_TO_ONE_EXT):pe.clipControlEXT(pe.LOWER_LEFT_EXT,pe.NEGATIVE_ONE_TO_ONE_EXT),te=z;const Ue=J;J=null,this.setClear(Ue)}},getReversed:function(){return te},setTest:function(z){z?Z(e.DEPTH_TEST):de(e.DEPTH_TEST)},setMask:function(z){ie!==z&&!S&&(e.depthMask(z),ie=z)},setFunc:function(z){if(te&&(z=fs[z]),fe!==z){switch(z){case t.NeverDepth:e.depthFunc(e.NEVER);break;case t.AlwaysDepth:e.depthFunc(e.ALWAYS);break;case t.LessDepth:e.depthFunc(e.LESS);break;case t.LessEqualDepth:e.depthFunc(e.LEQUAL);break;case t.EqualDepth:e.depthFunc(e.EQUAL);break;case t.GreaterEqualDepth:e.depthFunc(e.GEQUAL);break;case t.GreaterDepth:e.depthFunc(e.GREATER);break;case t.NotEqualDepth:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}fe=z}},setLocked:function(z){S=z},setClear:function(z){J!==z&&(te&&(z=1-z),e.clearDepth(z),J=z)},reset:function(){S=!1,ie=null,fe=null,J=null,te=!1}}}function f(){let S=!1,te=null,ie=null,fe=null,J=null,z=null,pe=null,Ue=null,ze=null;return{setTest:function(He){S||(He?Z(e.STENCIL_TEST):de(e.STENCIL_TEST))},setMask:function(He){te!==He&&!S&&(e.stencilMask(He),te=He)},setFunc:function(He,ut,dt){(ie!==He||fe!==ut||J!==dt)&&(e.stencilFunc(He,ut,dt),ie=He,fe=ut,J=dt)},setOp:function(He,ut,dt){(z!==He||pe!==ut||Ue!==dt)&&(e.stencilOp(He,ut,dt),z=He,pe=ut,Ue=dt)},setLocked:function(He){S=He},setClear:function(He){ze!==He&&(e.clearStencil(He),ze=He)},reset:function(){S=!1,te=null,ie=null,fe=null,J=null,z=null,pe=null,Ue=null,ze=null}}}const c=new n,_=new a,u=new f,U=new WeakMap,x=new WeakMap;let w={},E={},M=new WeakMap,R=[],G=null,I=!1,d=null,o=null,D=null,C=null,g=null,O=null,P=null,F=new t.Color(0,0,0),X=0,m=!1,p=null,b=null,H=null,Y=null,q=null;const Q=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let K=!1,ae=0;const k=e.getParameter(e.VERSION);k.indexOf("WebGL")!==-1?(ae=parseFloat(/^WebGL (\d)/.exec(k)[1]),K=ae>=1):k.indexOf("OpenGL ES")!==-1&&(ae=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),K=ae>=2);let Se=null,Ae={};const ye=e.getParameter(e.SCISSOR_BOX),Ge=e.getParameter(e.VIEWPORT),Je=new t.Vector4().fromArray(ye),Ze=new t.Vector4().fromArray(Ge);function ke(S,te,ie,fe){const J=new Uint8Array(4),z=e.createTexture();e.bindTexture(S,z),e.texParameteri(S,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(S,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let pe=0;pe<ie;pe++)S===e.TEXTURE_3D||S===e.TEXTURE_2D_ARRAY?e.texImage3D(te,0,e.RGBA,1,1,fe,0,e.RGBA,e.UNSIGNED_BYTE,J):e.texImage2D(te+pe,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,J);return z}const W={};W[e.TEXTURE_2D]=ke(e.TEXTURE_2D,e.TEXTURE_2D,1),W[e.TEXTURE_CUBE_MAP]=ke(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),W[e.TEXTURE_2D_ARRAY]=ke(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),W[e.TEXTURE_3D]=ke(e.TEXTURE_3D,e.TEXTURE_3D,1,1),c.setClear(0,0,0,1),_.setClear(1),u.setClear(0),Z(e.DEPTH_TEST),_.setFunc(t.LessEqualDepth),be(!1),he(t.CullFaceBack),Z(e.CULL_FACE),Ke(t.NoBlending);function Z(S){w[S]!==!0&&(e.enable(S),w[S]=!0)}function de(S){w[S]!==!1&&(e.disable(S),w[S]=!1)}function Le(S,te){return E[S]!==te?(e.bindFramebuffer(S,te),E[S]=te,S===e.DRAW_FRAMEBUFFER&&(E[e.FRAMEBUFFER]=te),S===e.FRAMEBUFFER&&(E[e.DRAW_FRAMEBUFFER]=te),!0):!1}function Me(S,te){let ie=R,fe=!1;if(S){ie=M.get(te),ie===void 0&&(ie=[],M.set(te,ie));const J=S.textures;if(ie.length!==J.length||ie[0]!==e.COLOR_ATTACHMENT0){for(let z=0,pe=J.length;z<pe;z++)ie[z]=e.COLOR_ATTACHMENT0+z;ie.length=J.length,fe=!0}}else ie[0]!==e.BACK&&(ie[0]=e.BACK,fe=!0);fe&&e.drawBuffers(ie)}function Oe(S){return G!==S?(e.useProgram(S),G=S,!0):!1}const it={[t.AddEquation]:e.FUNC_ADD,[t.SubtractEquation]:e.FUNC_SUBTRACT,[t.ReverseSubtractEquation]:e.FUNC_REVERSE_SUBTRACT};it[t.MinEquation]=e.MIN,it[t.MaxEquation]=e.MAX;const v={[t.ZeroFactor]:e.ZERO,[t.OneFactor]:e.ONE,[t.SrcColorFactor]:e.SRC_COLOR,[t.SrcAlphaFactor]:e.SRC_ALPHA,[t.SrcAlphaSaturateFactor]:e.SRC_ALPHA_SATURATE,[t.DstColorFactor]:e.DST_COLOR,[t.DstAlphaFactor]:e.DST_ALPHA,[t.OneMinusSrcColorFactor]:e.ONE_MINUS_SRC_COLOR,[t.OneMinusSrcAlphaFactor]:e.ONE_MINUS_SRC_ALPHA,[t.OneMinusDstColorFactor]:e.ONE_MINUS_DST_COLOR,[t.OneMinusDstAlphaFactor]:e.ONE_MINUS_DST_ALPHA,[t.ConstantColorFactor]:e.CONSTANT_COLOR,[t.OneMinusConstantColorFactor]:e.ONE_MINUS_CONSTANT_COLOR,[t.ConstantAlphaFactor]:e.CONSTANT_ALPHA,[t.OneMinusConstantAlphaFactor]:e.ONE_MINUS_CONSTANT_ALPHA};function Ke(S,te,ie,fe,J,z,pe,Ue,ze,He){if(S===t.NoBlending){I===!0&&(de(e.BLEND),I=!1);return}if(I===!1&&(Z(e.BLEND),I=!0),S!==t.CustomBlending){if(S!==d||He!==m){if((o!==t.AddEquation||g!==t.AddEquation)&&(e.blendEquation(e.FUNC_ADD),o=t.AddEquation,g=t.AddEquation),He)switch(S){case t.NormalBlending:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case t.AdditiveBlending:e.blendFunc(e.ONE,e.ONE);break;case t.SubtractiveBlending:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case t.MultiplyBlending:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",S);break}else switch(S){case t.NormalBlending:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case t.AdditiveBlending:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case t.SubtractiveBlending:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case t.MultiplyBlending:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",S);break}D=null,C=null,O=null,P=null,F.set(0,0,0),X=0,d=S,m=He}return}J=J||te,z=z||ie,pe=pe||fe,(te!==o||J!==g)&&(e.blendEquationSeparate(it[te],it[J]),o=te,g=J),(ie!==D||fe!==C||z!==O||pe!==P)&&(e.blendFuncSeparate(v[ie],v[fe],v[z],v[pe]),D=ie,C=fe,O=z,P=pe),(Ue.equals(F)===!1||ze!==X)&&(e.blendColor(Ue.r,Ue.g,Ue.b,ze),F.copy(Ue),X=ze),d=S,m=!1}function De(S,te){S.side===t.DoubleSide?de(e.CULL_FACE):Z(e.CULL_FACE);let ie=S.side===t.BackSide;te&&(ie=!ie),be(ie),S.blending===t.NormalBlending&&S.transparent===!1?Ke(t.NoBlending):Ke(S.blending,S.blendEquation,S.blendSrc,S.blendDst,S.blendEquationAlpha,S.blendSrcAlpha,S.blendDstAlpha,S.blendColor,S.blendAlpha,S.premultipliedAlpha),_.setFunc(S.depthFunc),_.setTest(S.depthTest),_.setMask(S.depthWrite),c.setMask(S.colorWrite);const fe=S.stencilWrite;u.setTest(fe),fe&&(u.setMask(S.stencilWriteMask),u.setFunc(S.stencilFunc,S.stencilRef,S.stencilFuncMask),u.setOp(S.stencilFail,S.stencilZFail,S.stencilZPass)),me(S.polygonOffset,S.polygonOffsetFactor,S.polygonOffsetUnits),S.alphaToCoverage===!0?Z(e.SAMPLE_ALPHA_TO_COVERAGE):de(e.SAMPLE_ALPHA_TO_COVERAGE)}function be(S){p!==S&&(S?e.frontFace(e.CW):e.frontFace(e.CCW),p=S)}function he(S){S!==t.CullFaceNone?(Z(e.CULL_FACE),S!==b&&(S===t.CullFaceBack?e.cullFace(e.BACK):S===t.CullFaceFront?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):de(e.CULL_FACE),b=S}function Ye(S){S!==H&&(K&&e.lineWidth(S),H=S)}function me(S,te,ie){S?(Z(e.POLYGON_OFFSET_FILL),(Y!==te||q!==ie)&&(e.polygonOffset(te,ie),Y=te,q=ie)):de(e.POLYGON_OFFSET_FILL)}function Ne(S){S?Z(e.SCISSOR_TEST):de(e.SCISSOR_TEST)}function nt(S){S===void 0&&(S=e.TEXTURE0+Q-1),Se!==S&&(e.activeTexture(S),Se=S)}function je(S,te,ie){ie===void 0&&(Se===null?ie=e.TEXTURE0+Q-1:ie=Se);let fe=Ae[ie];fe===void 0&&(fe={type:void 0,texture:void 0},Ae[ie]=fe),(fe.type!==S||fe.texture!==te)&&(Se!==ie&&(e.activeTexture(ie),Se=ie),e.bindTexture(S,te||W[S]),fe.type=S,fe.texture=te)}function h(){const S=Ae[Se];S!==void 0&&S.type!==void 0&&(e.bindTexture(S.type,null),S.type=void 0,S.texture=void 0)}function s(){try{e.compressedTexImage2D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}}function L(){try{e.compressedTexImage3D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}}function V(){try{e.texSubImage2D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}}function $(){try{e.texSubImage3D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}}function B(){try{e.compressedTexSubImage2D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}}function Ee(){try{e.compressedTexSubImage3D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}}function ne(){try{e.texStorage2D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}}function _e(){try{e.texStorage3D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}}function ve(){try{e.texImage2D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}}function ee(){try{e.texImage3D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}}function ce(S){Je.equals(S)===!1&&(e.scissor(S.x,S.y,S.z,S.w),Je.copy(S))}function Ce(S){Ze.equals(S)===!1&&(e.viewport(S.x,S.y,S.z,S.w),Ze.copy(S))}function ge(S,te){let ie=x.get(te);ie===void 0&&(ie=new WeakMap,x.set(te,ie));let fe=ie.get(S);fe===void 0&&(fe=e.getUniformBlockIndex(te,S.name),ie.set(S,fe))}function oe(S,te){const fe=x.get(te).get(S);U.get(te)!==fe&&(e.uniformBlockBinding(te,fe,S.__bindingPointIndex),U.set(te,fe))}function Ie(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),_.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),w={},Se=null,Ae={},E={},M=new WeakMap,R=[],G=null,I=!1,d=null,o=null,D=null,C=null,g=null,O=null,P=null,F=new t.Color(0,0,0),X=0,m=!1,p=null,b=null,H=null,Y=null,q=null,Je.set(0,0,e.canvas.width,e.canvas.height),Ze.set(0,0,e.canvas.width,e.canvas.height),c.reset(),_.reset(),u.reset()}return{buffers:{color:c,depth:_,stencil:u},enable:Z,disable:de,bindFramebuffer:Le,drawBuffers:Me,useProgram:Oe,setBlending:Ke,setMaterial:De,setFlipSided:be,setCullFace:he,setLineWidth:Ye,setPolygonOffset:me,setScissorTest:Ne,activeTexture:nt,bindTexture:je,unbindTexture:h,compressedTexImage2D:s,compressedTexImage3D:L,texImage2D:ve,texImage3D:ee,updateUBOMapping:ge,uniformBlockBinding:oe,texStorage2D:ne,texStorage3D:_e,texSubImage2D:V,texSubImage3D:$,compressedTexSubImage2D:B,compressedTexSubImage3D:Ee,scissor:ce,viewport:Ce,reset:Ie}}function us(e,i,n,a,f,c,_){const u=i.has("WEBGL_multisampled_render_to_texture")?i.get("WEBGL_multisampled_render_to_texture"):null,U=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),x=new t.Vector2,w=new WeakMap;let E;const M=new WeakMap;let R=!1;try{R=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function G(h,s){return R?new OffscreenCanvas(h,s):(0,t.createElementNS)("canvas")}function I(h,s,L){let V=1;const $=je(h);if(($.width>L||$.height>L)&&(V=L/Math.max($.width,$.height)),V<1)if(typeof HTMLImageElement<"u"&&h instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&h instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&h instanceof ImageBitmap||typeof VideoFrame<"u"&&h instanceof VideoFrame){const B=Math.floor(V*$.width),Ee=Math.floor(V*$.height);E===void 0&&(E=G(B,Ee));const ne=s?G(B,Ee):E;return ne.width=B,ne.height=Ee,ne.getContext("2d").drawImage(h,0,0,B,Ee),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+B+"x"+Ee+")."),ne}else return"data"in h&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),h;return h}function d(h){return h.generateMipmaps}function o(h){e.generateMipmap(h)}function D(h){return h.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:h.isWebGL3DRenderTarget?e.TEXTURE_3D:h.isWebGLArrayRenderTarget||h.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function C(h,s,L,V,$=!1){if(h!==null){if(e[h]!==void 0)return e[h];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+h+"'")}let B=s;if(s===e.RED&&(L===e.FLOAT&&(B=e.R32F),L===e.HALF_FLOAT&&(B=e.R16F),L===e.UNSIGNED_BYTE&&(B=e.R8)),s===e.RED_INTEGER&&(L===e.UNSIGNED_BYTE&&(B=e.R8UI),L===e.UNSIGNED_SHORT&&(B=e.R16UI),L===e.UNSIGNED_INT&&(B=e.R32UI),L===e.BYTE&&(B=e.R8I),L===e.SHORT&&(B=e.R16I),L===e.INT&&(B=e.R32I)),s===e.RG&&(L===e.FLOAT&&(B=e.RG32F),L===e.HALF_FLOAT&&(B=e.RG16F),L===e.UNSIGNED_BYTE&&(B=e.RG8)),s===e.RG_INTEGER&&(L===e.UNSIGNED_BYTE&&(B=e.RG8UI),L===e.UNSIGNED_SHORT&&(B=e.RG16UI),L===e.UNSIGNED_INT&&(B=e.RG32UI),L===e.BYTE&&(B=e.RG8I),L===e.SHORT&&(B=e.RG16I),L===e.INT&&(B=e.RG32I)),s===e.RGB_INTEGER&&(L===e.UNSIGNED_BYTE&&(B=e.RGB8UI),L===e.UNSIGNED_SHORT&&(B=e.RGB16UI),L===e.UNSIGNED_INT&&(B=e.RGB32UI),L===e.BYTE&&(B=e.RGB8I),L===e.SHORT&&(B=e.RGB16I),L===e.INT&&(B=e.RGB32I)),s===e.RGBA_INTEGER&&(L===e.UNSIGNED_BYTE&&(B=e.RGBA8UI),L===e.UNSIGNED_SHORT&&(B=e.RGBA16UI),L===e.UNSIGNED_INT&&(B=e.RGBA32UI),L===e.BYTE&&(B=e.RGBA8I),L===e.SHORT&&(B=e.RGBA16I),L===e.INT&&(B=e.RGBA32I)),s===e.RGB&&(L===e.UNSIGNED_INT_5_9_9_9_REV&&(B=e.RGB9_E5),L===e.UNSIGNED_INT_10F_11F_11F_REV&&(B=e.R11F_G11F_B10F)),s===e.RGBA){const Ee=$?t.LinearTransfer:t.ColorManagement.getTransfer(V);L===e.FLOAT&&(B=e.RGBA32F),L===e.HALF_FLOAT&&(B=e.RGBA16F),L===e.UNSIGNED_BYTE&&(B=Ee===t.SRGBTransfer?e.SRGB8_ALPHA8:e.RGBA8),L===e.UNSIGNED_SHORT_4_4_4_4&&(B=e.RGBA4),L===e.UNSIGNED_SHORT_5_5_5_1&&(B=e.RGB5_A1)}return(B===e.R16F||B===e.R32F||B===e.RG16F||B===e.RG32F||B===e.RGBA16F||B===e.RGBA32F)&&i.get("EXT_color_buffer_float"),B}function g(h,s){let L;return h?s===null||s===t.UnsignedIntType||s===t.UnsignedInt248Type?L=e.DEPTH24_STENCIL8:s===t.FloatType?L=e.DEPTH32F_STENCIL8:s===t.UnsignedShortType&&(L=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):s===null||s===t.UnsignedIntType||s===t.UnsignedInt248Type?L=e.DEPTH_COMPONENT24:s===t.FloatType?L=e.DEPTH_COMPONENT32F:s===t.UnsignedShortType&&(L=e.DEPTH_COMPONENT16),L}function O(h,s){return d(h)===!0||h.isFramebufferTexture&&h.minFilter!==t.NearestFilter&&h.minFilter!==t.LinearFilter?Math.log2(Math.max(s.width,s.height))+1:h.mipmaps!==void 0&&h.mipmaps.length>0?h.mipmaps.length:h.isCompressedTexture&&Array.isArray(h.image)?s.mipmaps.length:1}function P(h){const s=h.target;s.removeEventListener("dispose",P),X(s),s.isVideoTexture&&w.delete(s)}function F(h){const s=h.target;s.removeEventListener("dispose",F),p(s)}function X(h){const s=a.get(h);if(s.__webglInit===void 0)return;const L=h.source,V=M.get(L);if(V){const $=V[s.__cacheKey];$.usedTimes--,$.usedTimes===0&&m(h),Object.keys(V).length===0&&M.delete(L)}a.remove(h)}function m(h){const s=a.get(h);e.deleteTexture(s.__webglTexture);const L=h.source,V=M.get(L);delete V[s.__cacheKey],_.memory.textures--}function p(h){const s=a.get(h);if(h.depthTexture&&(h.depthTexture.dispose(),a.remove(h.depthTexture)),h.isWebGLCubeRenderTarget)for(let V=0;V<6;V++){if(Array.isArray(s.__webglFramebuffer[V]))for(let $=0;$<s.__webglFramebuffer[V].length;$++)e.deleteFramebuffer(s.__webglFramebuffer[V][$]);else e.deleteFramebuffer(s.__webglFramebuffer[V]);s.__webglDepthbuffer&&e.deleteRenderbuffer(s.__webglDepthbuffer[V])}else{if(Array.isArray(s.__webglFramebuffer))for(let V=0;V<s.__webglFramebuffer.length;V++)e.deleteFramebuffer(s.__webglFramebuffer[V]);else e.deleteFramebuffer(s.__webglFramebuffer);if(s.__webglDepthbuffer&&e.deleteRenderbuffer(s.__webglDepthbuffer),s.__webglMultisampledFramebuffer&&e.deleteFramebuffer(s.__webglMultisampledFramebuffer),s.__webglColorRenderbuffer)for(let V=0;V<s.__webglColorRenderbuffer.length;V++)s.__webglColorRenderbuffer[V]&&e.deleteRenderbuffer(s.__webglColorRenderbuffer[V]);s.__webglDepthRenderbuffer&&e.deleteRenderbuffer(s.__webglDepthRenderbuffer)}const L=h.textures;for(let V=0,$=L.length;V<$;V++){const B=a.get(L[V]);B.__webglTexture&&(e.deleteTexture(B.__webglTexture),_.memory.textures--),a.remove(L[V])}a.remove(h)}let b=0;function H(){b=0}function Y(){const h=b;return h>=f.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+h+" texture units while this GPU supports only "+f.maxTextures),b+=1,h}function q(h){const s=[];return s.push(h.wrapS),s.push(h.wrapT),s.push(h.wrapR||0),s.push(h.magFilter),s.push(h.minFilter),s.push(h.anisotropy),s.push(h.internalFormat),s.push(h.format),s.push(h.type),s.push(h.generateMipmaps),s.push(h.premultiplyAlpha),s.push(h.flipY),s.push(h.unpackAlignment),s.push(h.colorSpace),s.join()}function Q(h,s){const L=a.get(h);if(h.isVideoTexture&&Ne(h),h.isRenderTargetTexture===!1&&h.isExternalTexture!==!0&&h.version>0&&L.__version!==h.version){const V=h.image;if(V===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(V.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{W(L,h,s);return}}else h.isExternalTexture&&(L.__webglTexture=h.sourceTexture?h.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,L.__webglTexture,e.TEXTURE0+s)}function K(h,s){const L=a.get(h);if(h.isRenderTargetTexture===!1&&h.version>0&&L.__version!==h.version){W(L,h,s);return}n.bindTexture(e.TEXTURE_2D_ARRAY,L.__webglTexture,e.TEXTURE0+s)}function ae(h,s){const L=a.get(h);if(h.isRenderTargetTexture===!1&&h.version>0&&L.__version!==h.version){W(L,h,s);return}n.bindTexture(e.TEXTURE_3D,L.__webglTexture,e.TEXTURE0+s)}function k(h,s){const L=a.get(h);if(h.version>0&&L.__version!==h.version){Z(L,h,s);return}n.bindTexture(e.TEXTURE_CUBE_MAP,L.__webglTexture,e.TEXTURE0+s)}const Se={[t.RepeatWrapping]:e.REPEAT,[t.ClampToEdgeWrapping]:e.CLAMP_TO_EDGE,[t.MirroredRepeatWrapping]:e.MIRRORED_REPEAT},Ae={[t.NearestFilter]:e.NEAREST,[t.NearestMipmapNearestFilter]:e.NEAREST_MIPMAP_NEAREST,[t.NearestMipmapLinearFilter]:e.NEAREST_MIPMAP_LINEAR,[t.LinearFilter]:e.LINEAR,[t.LinearMipmapNearestFilter]:e.LINEAR_MIPMAP_NEAREST,[t.LinearMipmapLinearFilter]:e.LINEAR_MIPMAP_LINEAR},ye={[t.NeverCompare]:e.NEVER,[t.AlwaysCompare]:e.ALWAYS,[t.LessCompare]:e.LESS,[t.LessEqualCompare]:e.LEQUAL,[t.EqualCompare]:e.EQUAL,[t.GreaterEqualCompare]:e.GEQUAL,[t.GreaterCompare]:e.GREATER,[t.NotEqualCompare]:e.NOTEQUAL};function Ge(h,s){if(s.type===t.FloatType&&i.has("OES_texture_float_linear")===!1&&(s.magFilter===t.LinearFilter||s.magFilter===t.LinearMipmapNearestFilter||s.magFilter===t.NearestMipmapLinearFilter||s.magFilter===t.LinearMipmapLinearFilter||s.minFilter===t.LinearFilter||s.minFilter===t.LinearMipmapNearestFilter||s.minFilter===t.NearestMipmapLinearFilter||s.minFilter===t.LinearMipmapLinearFilter)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(h,e.TEXTURE_WRAP_S,Se[s.wrapS]),e.texParameteri(h,e.TEXTURE_WRAP_T,Se[s.wrapT]),(h===e.TEXTURE_3D||h===e.TEXTURE_2D_ARRAY)&&e.texParameteri(h,e.TEXTURE_WRAP_R,Se[s.wrapR]),e.texParameteri(h,e.TEXTURE_MAG_FILTER,Ae[s.magFilter]),e.texParameteri(h,e.TEXTURE_MIN_FILTER,Ae[s.minFilter]),s.compareFunction&&(e.texParameteri(h,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(h,e.TEXTURE_COMPARE_FUNC,ye[s.compareFunction])),i.has("EXT_texture_filter_anisotropic")===!0){if(s.magFilter===t.NearestFilter||s.minFilter!==t.NearestMipmapLinearFilter&&s.minFilter!==t.LinearMipmapLinearFilter||s.type===t.FloatType&&i.has("OES_texture_float_linear")===!1)return;if(s.anisotropy>1||a.get(s).__currentAnisotropy){const L=i.get("EXT_texture_filter_anisotropic");e.texParameterf(h,L.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(s.anisotropy,f.getMaxAnisotropy())),a.get(s).__currentAnisotropy=s.anisotropy}}}function Je(h,s){let L=!1;h.__webglInit===void 0&&(h.__webglInit=!0,s.addEventListener("dispose",P));const V=s.source;let $=M.get(V);$===void 0&&($={},M.set(V,$));const B=q(s);if(B!==h.__cacheKey){$[B]===void 0&&($[B]={texture:e.createTexture(),usedTimes:0},_.memory.textures++,L=!0),$[B].usedTimes++;const Ee=$[h.__cacheKey];Ee!==void 0&&($[h.__cacheKey].usedTimes--,Ee.usedTimes===0&&m(s)),h.__cacheKey=B,h.__webglTexture=$[B].texture}return L}function Ze(h,s,L){return Math.floor(Math.floor(h/L)/s)}function ke(h,s,L,V){const B=h.updateRanges;if(B.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,s.width,s.height,L,V,s.data);else{B.sort((ee,ce)=>ee.start-ce.start);let Ee=0;for(let ee=1;ee<B.length;ee++){const ce=B[Ee],Ce=B[ee],ge=ce.start+ce.count,oe=Ze(Ce.start,s.width,4),Ie=Ze(ce.start,s.width,4);Ce.start<=ge+1&&oe===Ie&&Ze(Ce.start+Ce.count-1,s.width,4)===oe?ce.count=Math.max(ce.count,Ce.start+Ce.count-ce.start):(++Ee,B[Ee]=Ce)}B.length=Ee+1;const ne=e.getParameter(e.UNPACK_ROW_LENGTH),_e=e.getParameter(e.UNPACK_SKIP_PIXELS),ve=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,s.width);for(let ee=0,ce=B.length;ee<ce;ee++){const Ce=B[ee],ge=Math.floor(Ce.start/4),oe=Math.ceil(Ce.count/4),Ie=ge%s.width,S=Math.floor(ge/s.width),te=oe,ie=1;e.pixelStorei(e.UNPACK_SKIP_PIXELS,Ie),e.pixelStorei(e.UNPACK_SKIP_ROWS,S),n.texSubImage2D(e.TEXTURE_2D,0,Ie,S,te,ie,L,V,s.data)}h.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,ne),e.pixelStorei(e.UNPACK_SKIP_PIXELS,_e),e.pixelStorei(e.UNPACK_SKIP_ROWS,ve)}}function W(h,s,L){let V=e.TEXTURE_2D;(s.isDataArrayTexture||s.isCompressedArrayTexture)&&(V=e.TEXTURE_2D_ARRAY),s.isData3DTexture&&(V=e.TEXTURE_3D);const $=Je(h,s),B=s.source;n.bindTexture(V,h.__webglTexture,e.TEXTURE0+L);const Ee=a.get(B);if(B.version!==Ee.__version||$===!0){n.activeTexture(e.TEXTURE0+L);const ne=t.ColorManagement.getPrimaries(t.ColorManagement.workingColorSpace),_e=s.colorSpace===t.NoColorSpace?null:t.ColorManagement.getPrimaries(s.colorSpace),ve=s.colorSpace===t.NoColorSpace||ne===_e?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,s.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,s.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,s.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve);let ee=I(s.image,!1,f.maxTextureSize);ee=nt(s,ee);const ce=c.convert(s.format,s.colorSpace),Ce=c.convert(s.type);let ge=C(s.internalFormat,ce,Ce,s.colorSpace,s.isVideoTexture);Ge(V,s);let oe;const Ie=s.mipmaps,S=s.isVideoTexture!==!0,te=Ee.__version===void 0||$===!0,ie=B.dataReady,fe=O(s,ee);if(s.isDepthTexture)ge=g(s.format===t.DepthStencilFormat,s.type),te&&(S?n.texStorage2D(e.TEXTURE_2D,1,ge,ee.width,ee.height):n.texImage2D(e.TEXTURE_2D,0,ge,ee.width,ee.height,0,ce,Ce,null));else if(s.isDataTexture)if(Ie.length>0){S&&te&&n.texStorage2D(e.TEXTURE_2D,fe,ge,Ie[0].width,Ie[0].height);for(let J=0,z=Ie.length;J<z;J++)oe=Ie[J],S?ie&&n.texSubImage2D(e.TEXTURE_2D,J,0,0,oe.width,oe.height,ce,Ce,oe.data):n.texImage2D(e.TEXTURE_2D,J,ge,oe.width,oe.height,0,ce,Ce,oe.data);s.generateMipmaps=!1}else S?(te&&n.texStorage2D(e.TEXTURE_2D,fe,ge,ee.width,ee.height),ie&&ke(s,ee,ce,Ce)):n.texImage2D(e.TEXTURE_2D,0,ge,ee.width,ee.height,0,ce,Ce,ee.data);else if(s.isCompressedTexture)if(s.isCompressedArrayTexture){S&&te&&n.texStorage3D(e.TEXTURE_2D_ARRAY,fe,ge,Ie[0].width,Ie[0].height,ee.depth);for(let J=0,z=Ie.length;J<z;J++)if(oe=Ie[J],s.format!==t.RGBAFormat)if(ce!==null)if(S){if(ie)if(s.layerUpdates.size>0){const pe=(0,t.getByteLength)(oe.width,oe.height,s.format,s.type);for(const Ue of s.layerUpdates){const ze=oe.data.subarray(Ue*pe/oe.data.BYTES_PER_ELEMENT,(Ue+1)*pe/oe.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,J,0,0,Ue,oe.width,oe.height,1,ce,ze)}s.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,J,0,0,0,oe.width,oe.height,ee.depth,ce,oe.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,J,ge,oe.width,oe.height,ee.depth,0,oe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else S?ie&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,J,0,0,0,oe.width,oe.height,ee.depth,ce,Ce,oe.data):n.texImage3D(e.TEXTURE_2D_ARRAY,J,ge,oe.width,oe.height,ee.depth,0,ce,Ce,oe.data)}else{S&&te&&n.texStorage2D(e.TEXTURE_2D,fe,ge,Ie[0].width,Ie[0].height);for(let J=0,z=Ie.length;J<z;J++)oe=Ie[J],s.format!==t.RGBAFormat?ce!==null?S?ie&&n.compressedTexSubImage2D(e.TEXTURE_2D,J,0,0,oe.width,oe.height,ce,oe.data):n.compressedTexImage2D(e.TEXTURE_2D,J,ge,oe.width,oe.height,0,oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):S?ie&&n.texSubImage2D(e.TEXTURE_2D,J,0,0,oe.width,oe.height,ce,Ce,oe.data):n.texImage2D(e.TEXTURE_2D,J,ge,oe.width,oe.height,0,ce,Ce,oe.data)}else if(s.isDataArrayTexture)if(S){if(te&&n.texStorage3D(e.TEXTURE_2D_ARRAY,fe,ge,ee.width,ee.height,ee.depth),ie)if(s.layerUpdates.size>0){const J=(0,t.getByteLength)(ee.width,ee.height,s.format,s.type);for(const z of s.layerUpdates){const pe=ee.data.subarray(z*J/ee.data.BYTES_PER_ELEMENT,(z+1)*J/ee.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,z,ee.width,ee.height,1,ce,Ce,pe)}s.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,ce,Ce,ee.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,ge,ee.width,ee.height,ee.depth,0,ce,Ce,ee.data);else if(s.isData3DTexture)S?(te&&n.texStorage3D(e.TEXTURE_3D,fe,ge,ee.width,ee.height,ee.depth),ie&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,ce,Ce,ee.data)):n.texImage3D(e.TEXTURE_3D,0,ge,ee.width,ee.height,ee.depth,0,ce,Ce,ee.data);else if(s.isFramebufferTexture){if(te)if(S)n.texStorage2D(e.TEXTURE_2D,fe,ge,ee.width,ee.height);else{let J=ee.width,z=ee.height;for(let pe=0;pe<fe;pe++)n.texImage2D(e.TEXTURE_2D,pe,ge,J,z,0,ce,Ce,null),J>>=1,z>>=1}}else if(Ie.length>0){if(S&&te){const J=je(Ie[0]);n.texStorage2D(e.TEXTURE_2D,fe,ge,J.width,J.height)}for(let J=0,z=Ie.length;J<z;J++)oe=Ie[J],S?ie&&n.texSubImage2D(e.TEXTURE_2D,J,0,0,ce,Ce,oe):n.texImage2D(e.TEXTURE_2D,J,ge,ce,Ce,oe);s.generateMipmaps=!1}else if(S){if(te){const J=je(ee);n.texStorage2D(e.TEXTURE_2D,fe,ge,J.width,J.height)}ie&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,ce,Ce,ee)}else n.texImage2D(e.TEXTURE_2D,0,ge,ce,Ce,ee);d(s)&&o(V),Ee.__version=B.version,s.onUpdate&&s.onUpdate(s)}h.__version=s.version}function Z(h,s,L){if(s.image.length!==6)return;const V=Je(h,s),$=s.source;n.bindTexture(e.TEXTURE_CUBE_MAP,h.__webglTexture,e.TEXTURE0+L);const B=a.get($);if($.version!==B.__version||V===!0){n.activeTexture(e.TEXTURE0+L);const Ee=t.ColorManagement.getPrimaries(t.ColorManagement.workingColorSpace),ne=s.colorSpace===t.NoColorSpace?null:t.ColorManagement.getPrimaries(s.colorSpace),_e=s.colorSpace===t.NoColorSpace||Ee===ne?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,s.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,s.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,s.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e);const ve=s.isCompressedTexture||s.image[0].isCompressedTexture,ee=s.image[0]&&s.image[0].isDataTexture,ce=[];for(let z=0;z<6;z++)!ve&&!ee?ce[z]=I(s.image[z],!0,f.maxCubemapSize):ce[z]=ee?s.image[z].image:s.image[z],ce[z]=nt(s,ce[z]);const Ce=ce[0],ge=c.convert(s.format,s.colorSpace),oe=c.convert(s.type),Ie=C(s.internalFormat,ge,oe,s.colorSpace),S=s.isVideoTexture!==!0,te=B.__version===void 0||V===!0,ie=$.dataReady;let fe=O(s,Ce);Ge(e.TEXTURE_CUBE_MAP,s);let J;if(ve){S&&te&&n.texStorage2D(e.TEXTURE_CUBE_MAP,fe,Ie,Ce.width,Ce.height);for(let z=0;z<6;z++){J=ce[z].mipmaps;for(let pe=0;pe<J.length;pe++){const Ue=J[pe];s.format!==t.RGBAFormat?ge!==null?S?ie&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+z,pe,0,0,Ue.width,Ue.height,ge,Ue.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+z,pe,Ie,Ue.width,Ue.height,0,Ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):S?ie&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+z,pe,0,0,Ue.width,Ue.height,ge,oe,Ue.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+z,pe,Ie,Ue.width,Ue.height,0,ge,oe,Ue.data)}}}else{if(J=s.mipmaps,S&&te){J.length>0&&fe++;const z=je(ce[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,fe,Ie,z.width,z.height)}for(let z=0;z<6;z++)if(ee){S?ie&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+z,0,0,0,ce[z].width,ce[z].height,ge,oe,ce[z].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+z,0,Ie,ce[z].width,ce[z].height,0,ge,oe,ce[z].data);for(let pe=0;pe<J.length;pe++){const ze=J[pe].image[z].image;S?ie&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+z,pe+1,0,0,ze.width,ze.height,ge,oe,ze.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+z,pe+1,Ie,ze.width,ze.height,0,ge,oe,ze.data)}}else{S?ie&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+z,0,0,0,ge,oe,ce[z]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+z,0,Ie,ge,oe,ce[z]);for(let pe=0;pe<J.length;pe++){const Ue=J[pe];S?ie&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+z,pe+1,0,0,ge,oe,Ue.image[z]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+z,pe+1,Ie,ge,oe,Ue.image[z])}}}d(s)&&o(e.TEXTURE_CUBE_MAP),B.__version=$.version,s.onUpdate&&s.onUpdate(s)}h.__version=s.version}function de(h,s,L,V,$,B){const Ee=c.convert(L.format,L.colorSpace),ne=c.convert(L.type),_e=C(L.internalFormat,Ee,ne,L.colorSpace),ve=a.get(s),ee=a.get(L);if(ee.__renderTarget=s,!ve.__hasExternalTextures){const ce=Math.max(1,s.width>>B),Ce=Math.max(1,s.height>>B);$===e.TEXTURE_3D||$===e.TEXTURE_2D_ARRAY?n.texImage3D($,B,_e,ce,Ce,s.depth,0,Ee,ne,null):n.texImage2D($,B,_e,ce,Ce,0,Ee,ne,null)}n.bindFramebuffer(e.FRAMEBUFFER,h),me(s)?u.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,V,$,ee.__webglTexture,0,Ye(s)):($===e.TEXTURE_2D||$>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,V,$,ee.__webglTexture,B),n.bindFramebuffer(e.FRAMEBUFFER,null)}function Le(h,s,L){if(e.bindRenderbuffer(e.RENDERBUFFER,h),s.depthBuffer){const V=s.depthTexture,$=V&&V.isDepthTexture?V.type:null,B=g(s.stencilBuffer,$),Ee=s.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ne=Ye(s);me(s)?u.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ne,B,s.width,s.height):L?e.renderbufferStorageMultisample(e.RENDERBUFFER,ne,B,s.width,s.height):e.renderbufferStorage(e.RENDERBUFFER,B,s.width,s.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,Ee,e.RENDERBUFFER,h)}else{const V=s.textures;for(let $=0;$<V.length;$++){const B=V[$],Ee=c.convert(B.format,B.colorSpace),ne=c.convert(B.type),_e=C(B.internalFormat,Ee,ne,B.colorSpace),ve=Ye(s);L&&me(s)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,ve,_e,s.width,s.height):me(s)?u.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ve,_e,s.width,s.height):e.renderbufferStorage(e.RENDERBUFFER,_e,s.width,s.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Me(h,s){if(s&&s.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(e.FRAMEBUFFER,h),!(s.depthTexture&&s.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const V=a.get(s.depthTexture);V.__renderTarget=s,(!V.__webglTexture||s.depthTexture.image.width!==s.width||s.depthTexture.image.height!==s.height)&&(s.depthTexture.image.width=s.width,s.depthTexture.image.height=s.height,s.depthTexture.needsUpdate=!0),Q(s.depthTexture,0);const $=V.__webglTexture,B=Ye(s);if(s.depthTexture.format===t.DepthFormat)me(s)?u.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,$,0,B):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,$,0);else if(s.depthTexture.format===t.DepthStencilFormat)me(s)?u.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,$,0,B):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,$,0);else throw new Error("Unknown depthTexture format")}function Oe(h){const s=a.get(h),L=h.isWebGLCubeRenderTarget===!0;if(s.__boundDepthTexture!==h.depthTexture){const V=h.depthTexture;if(s.__depthDisposeCallback&&s.__depthDisposeCallback(),V){const $=()=>{delete s.__boundDepthTexture,delete s.__depthDisposeCallback,V.removeEventListener("dispose",$)};V.addEventListener("dispose",$),s.__depthDisposeCallback=$}s.__boundDepthTexture=V}if(h.depthTexture&&!s.__autoAllocateDepthBuffer){if(L)throw new Error("target.depthTexture not supported in Cube render targets");const V=h.texture.mipmaps;V&&V.length>0?Me(s.__webglFramebuffer[0],h):Me(s.__webglFramebuffer,h)}else if(L){s.__webglDepthbuffer=[];for(let V=0;V<6;V++)if(n.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer[V]),s.__webglDepthbuffer[V]===void 0)s.__webglDepthbuffer[V]=e.createRenderbuffer(),Le(s.__webglDepthbuffer[V],h,!1);else{const $=h.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,B=s.__webglDepthbuffer[V];e.bindRenderbuffer(e.RENDERBUFFER,B),e.framebufferRenderbuffer(e.FRAMEBUFFER,$,e.RENDERBUFFER,B)}}else{const V=h.texture.mipmaps;if(V&&V.length>0?n.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),s.__webglDepthbuffer===void 0)s.__webglDepthbuffer=e.createRenderbuffer(),Le(s.__webglDepthbuffer,h,!1);else{const $=h.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,B=s.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,B),e.framebufferRenderbuffer(e.FRAMEBUFFER,$,e.RENDERBUFFER,B)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function it(h,s,L){const V=a.get(h);s!==void 0&&de(V.__webglFramebuffer,h,h.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),L!==void 0&&Oe(h)}function v(h){const s=h.texture,L=a.get(h),V=a.get(s);h.addEventListener("dispose",F);const $=h.textures,B=h.isWebGLCubeRenderTarget===!0,Ee=$.length>1;if(Ee||(V.__webglTexture===void 0&&(V.__webglTexture=e.createTexture()),V.__version=s.version,_.memory.textures++),B){L.__webglFramebuffer=[];for(let ne=0;ne<6;ne++)if(s.mipmaps&&s.mipmaps.length>0){L.__webglFramebuffer[ne]=[];for(let _e=0;_e<s.mipmaps.length;_e++)L.__webglFramebuffer[ne][_e]=e.createFramebuffer()}else L.__webglFramebuffer[ne]=e.createFramebuffer()}else{if(s.mipmaps&&s.mipmaps.length>0){L.__webglFramebuffer=[];for(let ne=0;ne<s.mipmaps.length;ne++)L.__webglFramebuffer[ne]=e.createFramebuffer()}else L.__webglFramebuffer=e.createFramebuffer();if(Ee)for(let ne=0,_e=$.length;ne<_e;ne++){const ve=a.get($[ne]);ve.__webglTexture===void 0&&(ve.__webglTexture=e.createTexture(),_.memory.textures++)}if(h.samples>0&&me(h)===!1){L.__webglMultisampledFramebuffer=e.createFramebuffer(),L.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,L.__webglMultisampledFramebuffer);for(let ne=0;ne<$.length;ne++){const _e=$[ne];L.__webglColorRenderbuffer[ne]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,L.__webglColorRenderbuffer[ne]);const ve=c.convert(_e.format,_e.colorSpace),ee=c.convert(_e.type),ce=C(_e.internalFormat,ve,ee,_e.colorSpace,h.isXRRenderTarget===!0),Ce=Ye(h);e.renderbufferStorageMultisample(e.RENDERBUFFER,Ce,ce,h.width,h.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ne,e.RENDERBUFFER,L.__webglColorRenderbuffer[ne])}e.bindRenderbuffer(e.RENDERBUFFER,null),h.depthBuffer&&(L.__webglDepthRenderbuffer=e.createRenderbuffer(),Le(L.__webglDepthRenderbuffer,h,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(B){n.bindTexture(e.TEXTURE_CUBE_MAP,V.__webglTexture),Ge(e.TEXTURE_CUBE_MAP,s);for(let ne=0;ne<6;ne++)if(s.mipmaps&&s.mipmaps.length>0)for(let _e=0;_e<s.mipmaps.length;_e++)de(L.__webglFramebuffer[ne][_e],h,s,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,_e);else de(L.__webglFramebuffer[ne],h,s,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0);d(s)&&o(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(Ee){for(let ne=0,_e=$.length;ne<_e;ne++){const ve=$[ne],ee=a.get(ve);let ce=e.TEXTURE_2D;(h.isWebGL3DRenderTarget||h.isWebGLArrayRenderTarget)&&(ce=h.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(ce,ee.__webglTexture),Ge(ce,ve),de(L.__webglFramebuffer,h,ve,e.COLOR_ATTACHMENT0+ne,ce,0),d(ve)&&o(ce)}n.unbindTexture()}else{let ne=e.TEXTURE_2D;if((h.isWebGL3DRenderTarget||h.isWebGLArrayRenderTarget)&&(ne=h.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(ne,V.__webglTexture),Ge(ne,s),s.mipmaps&&s.mipmaps.length>0)for(let _e=0;_e<s.mipmaps.length;_e++)de(L.__webglFramebuffer[_e],h,s,e.COLOR_ATTACHMENT0,ne,_e);else de(L.__webglFramebuffer,h,s,e.COLOR_ATTACHMENT0,ne,0);d(s)&&o(ne),n.unbindTexture()}h.depthBuffer&&Oe(h)}function Ke(h){const s=h.textures;for(let L=0,V=s.length;L<V;L++){const $=s[L];if(d($)){const B=D(h),Ee=a.get($).__webglTexture;n.bindTexture(B,Ee),o(B),n.unbindTexture()}}}const De=[],be=[];function he(h){if(h.samples>0){if(me(h)===!1){const s=h.textures,L=h.width,V=h.height;let $=e.COLOR_BUFFER_BIT;const B=h.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Ee=a.get(h),ne=s.length>1;if(ne)for(let ve=0;ve<s.length;ve++)n.bindFramebuffer(e.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ve,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,Ee.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ve,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer);const _e=h.texture.mipmaps;_e&&_e.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let ve=0;ve<s.length;ve++){if(h.resolveDepthBuffer&&(h.depthBuffer&&($|=e.DEPTH_BUFFER_BIT),h.stencilBuffer&&h.resolveStencilBuffer&&($|=e.STENCIL_BUFFER_BIT)),ne){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,Ee.__webglColorRenderbuffer[ve]);const ee=a.get(s[ve]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,ee,0)}e.blitFramebuffer(0,0,L,V,0,0,L,V,$,e.NEAREST),U===!0&&(De.length=0,be.length=0,De.push(e.COLOR_ATTACHMENT0+ve),h.depthBuffer&&h.resolveDepthBuffer===!1&&(De.push(B),be.push(B),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,be)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,De))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),ne)for(let ve=0;ve<s.length;ve++){n.bindFramebuffer(e.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ve,e.RENDERBUFFER,Ee.__webglColorRenderbuffer[ve]);const ee=a.get(s[ve]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,Ee.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ve,e.TEXTURE_2D,ee,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(h.depthBuffer&&h.resolveDepthBuffer===!1&&U){const s=h.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[s])}}}function Ye(h){return Math.min(f.maxSamples,h.samples)}function me(h){const s=a.get(h);return h.samples>0&&i.has("WEBGL_multisampled_render_to_texture")===!0&&s.__useRenderToTexture!==!1}function Ne(h){const s=_.render.frame;w.get(h)!==s&&(w.set(h,s),h.update())}function nt(h,s){const L=h.colorSpace,V=h.format,$=h.type;return h.isCompressedTexture===!0||h.isVideoTexture===!0||L!==t.LinearSRGBColorSpace&&L!==t.NoColorSpace&&(t.ColorManagement.getTransfer(L)===t.SRGBTransfer?(V!==t.RGBAFormat||$!==t.UnsignedByteType)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",L)),s}function je(h){return typeof HTMLImageElement<"u"&&h instanceof HTMLImageElement?(x.width=h.naturalWidth||h.width,x.height=h.naturalHeight||h.height):typeof VideoFrame<"u"&&h instanceof VideoFrame?(x.width=h.displayWidth,x.height=h.displayHeight):(x.width=h.width,x.height=h.height),x}this.allocateTextureUnit=Y,this.resetTextureUnits=H,this.setTexture2D=Q,this.setTexture2DArray=K,this.setTexture3D=ae,this.setTextureCube=k,this.rebindTextures=it,this.setupRenderTarget=v,this.updateRenderTargetMipmap=Ke,this.updateMultisampleRenderTarget=he,this.setupDepthRenderbuffer=Oe,this.setupFrameBufferTexture=de,this.useMultisampledRTT=me}function zt(e,i){function n(a,f=t.NoColorSpace){let c;const _=t.ColorManagement.getTransfer(f);if(a===t.UnsignedByteType)return e.UNSIGNED_BYTE;if(a===t.UnsignedShort4444Type)return e.UNSIGNED_SHORT_4_4_4_4;if(a===t.UnsignedShort5551Type)return e.UNSIGNED_SHORT_5_5_5_1;if(a===t.UnsignedInt5999Type)return e.UNSIGNED_INT_5_9_9_9_REV;if(a===t.UnsignedInt101111Type)return e.UNSIGNED_INT_10F_11F_11F_REV;if(a===t.ByteType)return e.BYTE;if(a===t.ShortType)return e.SHORT;if(a===t.UnsignedShortType)return e.UNSIGNED_SHORT;if(a===t.IntType)return e.INT;if(a===t.UnsignedIntType)return e.UNSIGNED_INT;if(a===t.FloatType)return e.FLOAT;if(a===t.HalfFloatType)return e.HALF_FLOAT;if(a===t.AlphaFormat)return e.ALPHA;if(a===t.RGBFormat)return e.RGB;if(a===t.RGBAFormat)return e.RGBA;if(a===t.DepthFormat)return e.DEPTH_COMPONENT;if(a===t.DepthStencilFormat)return e.DEPTH_STENCIL;if(a===t.RedFormat)return e.RED;if(a===t.RedIntegerFormat)return e.RED_INTEGER;if(a===t.RGFormat)return e.RG;if(a===t.RGIntegerFormat)return e.RG_INTEGER;if(a===t.RGBAIntegerFormat)return e.RGBA_INTEGER;if(a===t.RGB_S3TC_DXT1_Format||a===t.RGBA_S3TC_DXT1_Format||a===t.RGBA_S3TC_DXT3_Format||a===t.RGBA_S3TC_DXT5_Format)if(_===t.SRGBTransfer)if(c=i.get("WEBGL_compressed_texture_s3tc_srgb"),c!==null){if(a===t.RGB_S3TC_DXT1_Format)return c.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(a===t.RGBA_S3TC_DXT1_Format)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(a===t.RGBA_S3TC_DXT3_Format)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(a===t.RGBA_S3TC_DXT5_Format)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(c=i.get("WEBGL_compressed_texture_s3tc"),c!==null){if(a===t.RGB_S3TC_DXT1_Format)return c.COMPRESSED_RGB_S3TC_DXT1_EXT;if(a===t.RGBA_S3TC_DXT1_Format)return c.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(a===t.RGBA_S3TC_DXT3_Format)return c.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(a===t.RGBA_S3TC_DXT5_Format)return c.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(a===t.RGB_PVRTC_4BPPV1_Format||a===t.RGB_PVRTC_2BPPV1_Format||a===t.RGBA_PVRTC_4BPPV1_Format||a===t.RGBA_PVRTC_2BPPV1_Format)if(c=i.get("WEBGL_compressed_texture_pvrtc"),c!==null){if(a===t.RGB_PVRTC_4BPPV1_Format)return c.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(a===t.RGB_PVRTC_2BPPV1_Format)return c.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(a===t.RGBA_PVRTC_4BPPV1_Format)return c.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(a===t.RGBA_PVRTC_2BPPV1_Format)return c.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(a===t.RGB_ETC1_Format||a===t.RGB_ETC2_Format||a===t.RGBA_ETC2_EAC_Format)if(c=i.get("WEBGL_compressed_texture_etc"),c!==null){if(a===t.RGB_ETC1_Format||a===t.RGB_ETC2_Format)return _===t.SRGBTransfer?c.COMPRESSED_SRGB8_ETC2:c.COMPRESSED_RGB8_ETC2;if(a===t.RGBA_ETC2_EAC_Format)return _===t.SRGBTransfer?c.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:c.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(a===t.RGBA_ASTC_4x4_Format||a===t.RGBA_ASTC_5x4_Format||a===t.RGBA_ASTC_5x5_Format||a===t.RGBA_ASTC_6x5_Format||a===t.RGBA_ASTC_6x6_Format||a===t.RGBA_ASTC_8x5_Format||a===t.RGBA_ASTC_8x6_Format||a===t.RGBA_ASTC_8x8_Format||a===t.RGBA_ASTC_10x5_Format||a===t.RGBA_ASTC_10x6_Format||a===t.RGBA_ASTC_10x8_Format||a===t.RGBA_ASTC_10x10_Format||a===t.RGBA_ASTC_12x10_Format||a===t.RGBA_ASTC_12x12_Format)if(c=i.get("WEBGL_compressed_texture_astc"),c!==null){if(a===t.RGBA_ASTC_4x4_Format)return _===t.SRGBTransfer?c.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:c.COMPRESSED_RGBA_ASTC_4x4_KHR;if(a===t.RGBA_ASTC_5x4_Format)return _===t.SRGBTransfer?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:c.COMPRESSED_RGBA_ASTC_5x4_KHR;if(a===t.RGBA_ASTC_5x5_Format)return _===t.SRGBTransfer?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:c.COMPRESSED_RGBA_ASTC_5x5_KHR;if(a===t.RGBA_ASTC_6x5_Format)return _===t.SRGBTransfer?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:c.COMPRESSED_RGBA_ASTC_6x5_KHR;if(a===t.RGBA_ASTC_6x6_Format)return _===t.SRGBTransfer?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:c.COMPRESSED_RGBA_ASTC_6x6_KHR;if(a===t.RGBA_ASTC_8x5_Format)return _===t.SRGBTransfer?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:c.COMPRESSED_RGBA_ASTC_8x5_KHR;if(a===t.RGBA_ASTC_8x6_Format)return _===t.SRGBTransfer?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:c.COMPRESSED_RGBA_ASTC_8x6_KHR;if(a===t.RGBA_ASTC_8x8_Format)return _===t.SRGBTransfer?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:c.COMPRESSED_RGBA_ASTC_8x8_KHR;if(a===t.RGBA_ASTC_10x5_Format)return _===t.SRGBTransfer?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:c.COMPRESSED_RGBA_ASTC_10x5_KHR;if(a===t.RGBA_ASTC_10x6_Format)return _===t.SRGBTransfer?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:c.COMPRESSED_RGBA_ASTC_10x6_KHR;if(a===t.RGBA_ASTC_10x8_Format)return _===t.SRGBTransfer?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:c.COMPRESSED_RGBA_ASTC_10x8_KHR;if(a===t.RGBA_ASTC_10x10_Format)return _===t.SRGBTransfer?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:c.COMPRESSED_RGBA_ASTC_10x10_KHR;if(a===t.RGBA_ASTC_12x10_Format)return _===t.SRGBTransfer?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:c.COMPRESSED_RGBA_ASTC_12x10_KHR;if(a===t.RGBA_ASTC_12x12_Format)return _===t.SRGBTransfer?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:c.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(a===t.RGBA_BPTC_Format||a===t.RGB_BPTC_SIGNED_Format||a===t.RGB_BPTC_UNSIGNED_Format)if(c=i.get("EXT_texture_compression_bptc"),c!==null){if(a===t.RGBA_BPTC_Format)return _===t.SRGBTransfer?c.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:c.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(a===t.RGB_BPTC_SIGNED_Format)return c.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(a===t.RGB_BPTC_UNSIGNED_Format)return c.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(a===t.RED_RGTC1_Format||a===t.SIGNED_RED_RGTC1_Format||a===t.RED_GREEN_RGTC2_Format||a===t.SIGNED_RED_GREEN_RGTC2_Format)if(c=i.get("EXT_texture_compression_rgtc"),c!==null){if(a===t.RED_RGTC1_Format)return c.COMPRESSED_RED_RGTC1_EXT;if(a===t.SIGNED_RED_RGTC1_Format)return c.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(a===t.RED_GREEN_RGTC2_Format)return c.COMPRESSED_RED_GREEN_RGTC2_EXT;if(a===t.SIGNED_RED_GREEN_RGTC2_Format)return c.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return a===t.UnsignedInt248Type?e.UNSIGNED_INT_24_8:e[a]!==void 0?e[a]:null}return{convert:n}}const ps=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,hs=`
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

}`;class ms{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(i,n){if(this.texture===null){const a=new t.ExternalTexture(i.texture);(i.depthNear!==n.depthNear||i.depthFar!==n.depthFar)&&(this.depthNear=i.depthNear,this.depthFar=i.depthFar),this.texture=a}}getMesh(i){if(this.texture!==null&&this.mesh===null){const n=i.cameras[0].viewport,a=new t.ShaderMaterial({vertexShader:ps,fragmentShader:hs,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new t.Mesh(new t.PlaneGeometry(20,20),a)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class _s extends t.EventDispatcher{constructor(i,n){super();const a=this;let f=null,c=1,_=null,u="local-floor",U=1,x=null,w=null,E=null,M=null,R=null,G=null;const I=typeof XRWebGLBinding<"u",d=new ms,o={},D=n.getContextAttributes();let C=null,g=null;const O=[],P=[],F=new t.Vector2;let X=null;const m=new t.PerspectiveCamera;m.viewport=new t.Vector4;const p=new t.PerspectiveCamera;p.viewport=new t.Vector4;const b=[m,p],H=new t.ArrayCamera;let Y=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let Z=O[W];return Z===void 0&&(Z=new t.WebXRController,O[W]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(W){let Z=O[W];return Z===void 0&&(Z=new t.WebXRController,O[W]=Z),Z.getGripSpace()},this.getHand=function(W){let Z=O[W];return Z===void 0&&(Z=new t.WebXRController,O[W]=Z),Z.getHandSpace()};function Q(W){const Z=P.indexOf(W.inputSource);if(Z===-1)return;const de=O[Z];de!==void 0&&(de.update(W.inputSource,W.frame,x||_),de.dispatchEvent({type:W.type,data:W.inputSource}))}function K(){f.removeEventListener("select",Q),f.removeEventListener("selectstart",Q),f.removeEventListener("selectend",Q),f.removeEventListener("squeeze",Q),f.removeEventListener("squeezestart",Q),f.removeEventListener("squeezeend",Q),f.removeEventListener("end",K),f.removeEventListener("inputsourceschange",ae);for(let W=0;W<O.length;W++){const Z=P[W];Z!==null&&(P[W]=null,O[W].disconnect(Z))}Y=null,q=null,d.reset();for(const W in o)delete o[W];i.setRenderTarget(C),R=null,M=null,E=null,f=null,g=null,ke.stop(),a.isPresenting=!1,i.setPixelRatio(X),i.setSize(F.width,F.height,!1),a.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){c=W,a.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){u=W,a.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return x||_},this.setReferenceSpace=function(W){x=W},this.getBaseLayer=function(){return M!==null?M:R},this.getBinding=function(){return E===null&&I&&(E=new XRWebGLBinding(f,n)),E},this.getFrame=function(){return G},this.getSession=function(){return f},this.setSession=async function(W){if(f=W,f!==null){if(C=i.getRenderTarget(),f.addEventListener("select",Q),f.addEventListener("selectstart",Q),f.addEventListener("selectend",Q),f.addEventListener("squeeze",Q),f.addEventListener("squeezestart",Q),f.addEventListener("squeezeend",Q),f.addEventListener("end",K),f.addEventListener("inputsourceschange",ae),D.xrCompatible!==!0&&await n.makeXRCompatible(),X=i.getPixelRatio(),i.getSize(F),I&&"createProjectionLayer"in XRWebGLBinding.prototype){let de=null,Le=null,Me=null;D.depth&&(Me=D.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,de=D.stencil?t.DepthStencilFormat:t.DepthFormat,Le=D.stencil?t.UnsignedInt248Type:t.UnsignedIntType);const Oe={colorFormat:n.RGBA8,depthFormat:Me,scaleFactor:c};E=this.getBinding(),M=E.createProjectionLayer(Oe),f.updateRenderState({layers:[M]}),i.setPixelRatio(1),i.setSize(M.textureWidth,M.textureHeight,!1),g=new t.WebGLRenderTarget(M.textureWidth,M.textureHeight,{format:t.RGBAFormat,type:t.UnsignedByteType,depthTexture:new t.DepthTexture(M.textureWidth,M.textureHeight,Le,void 0,void 0,void 0,void 0,void 0,void 0,de),stencilBuffer:D.stencil,colorSpace:i.outputColorSpace,samples:D.antialias?4:0,resolveDepthBuffer:M.ignoreDepthValues===!1,resolveStencilBuffer:M.ignoreDepthValues===!1})}else{const de={antialias:D.antialias,alpha:!0,depth:D.depth,stencil:D.stencil,framebufferScaleFactor:c};R=new XRWebGLLayer(f,n,de),f.updateRenderState({baseLayer:R}),i.setPixelRatio(1),i.setSize(R.framebufferWidth,R.framebufferHeight,!1),g=new t.WebGLRenderTarget(R.framebufferWidth,R.framebufferHeight,{format:t.RGBAFormat,type:t.UnsignedByteType,colorSpace:i.outputColorSpace,stencilBuffer:D.stencil,resolveDepthBuffer:R.ignoreDepthValues===!1,resolveStencilBuffer:R.ignoreDepthValues===!1})}g.isXRRenderTarget=!0,this.setFoveation(U),x=null,_=await f.requestReferenceSpace(u),ke.setContext(f),ke.start(),a.isPresenting=!0,a.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(f!==null)return f.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function ae(W){for(let Z=0;Z<W.removed.length;Z++){const de=W.removed[Z],Le=P.indexOf(de);Le>=0&&(P[Le]=null,O[Le].disconnect(de))}for(let Z=0;Z<W.added.length;Z++){const de=W.added[Z];let Le=P.indexOf(de);if(Le===-1){for(let Oe=0;Oe<O.length;Oe++)if(Oe>=P.length){P.push(de),Le=Oe;break}else if(P[Oe]===null){P[Oe]=de,Le=Oe;break}if(Le===-1)break}const Me=O[Le];Me&&Me.connect(de)}}const k=new t.Vector3,Se=new t.Vector3;function Ae(W,Z,de){k.setFromMatrixPosition(Z.matrixWorld),Se.setFromMatrixPosition(de.matrixWorld);const Le=k.distanceTo(Se),Me=Z.projectionMatrix.elements,Oe=de.projectionMatrix.elements,it=Me[14]/(Me[10]-1),v=Me[14]/(Me[10]+1),Ke=(Me[9]+1)/Me[5],De=(Me[9]-1)/Me[5],be=(Me[8]-1)/Me[0],he=(Oe[8]+1)/Oe[0],Ye=it*be,me=it*he,Ne=Le/(-be+he),nt=Ne*-be;if(Z.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(nt),W.translateZ(Ne),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),Me[10]===-1)W.projectionMatrix.copy(Z.projectionMatrix),W.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{const je=it+Ne,h=v+Ne,s=Ye-nt,L=me+(Le-nt),V=Ke*v/h*je,$=De*v/h*je;W.projectionMatrix.makePerspective(s,L,V,$,je,h),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function ye(W,Z){Z===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(Z.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(f===null)return;let Z=W.near,de=W.far;d.texture!==null&&(d.depthNear>0&&(Z=d.depthNear),d.depthFar>0&&(de=d.depthFar)),H.near=p.near=m.near=Z,H.far=p.far=m.far=de,(Y!==H.near||q!==H.far)&&(f.updateRenderState({depthNear:H.near,depthFar:H.far}),Y=H.near,q=H.far),H.layers.mask=W.layers.mask|6,m.layers.mask=H.layers.mask&3,p.layers.mask=H.layers.mask&5;const Le=W.parent,Me=H.cameras;ye(H,Le);for(let Oe=0;Oe<Me.length;Oe++)ye(Me[Oe],Le);Me.length===2?Ae(H,m,p):H.projectionMatrix.copy(m.projectionMatrix),Ge(W,H,Le)};function Ge(W,Z,de){de===null?W.matrix.copy(Z.matrixWorld):(W.matrix.copy(de.matrixWorld),W.matrix.invert(),W.matrix.multiply(Z.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(Z.projectionMatrix),W.projectionMatrixInverse.copy(Z.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=t.RAD2DEG*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(M===null&&R===null))return U},this.setFoveation=function(W){U=W,M!==null&&(M.fixedFoveation=W),R!==null&&R.fixedFoveation!==void 0&&(R.fixedFoveation=W)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(H)},this.getCameraTexture=function(W){return o[W]};let Je=null;function Ze(W,Z){if(w=Z.getViewerPose(x||_),G=Z,w!==null){const de=w.views;R!==null&&(i.setRenderTargetFramebuffer(g,R.framebuffer),i.setRenderTarget(g));let Le=!1;de.length!==H.cameras.length&&(H.cameras.length=0,Le=!0);for(let v=0;v<de.length;v++){const Ke=de[v];let De=null;if(R!==null)De=R.getViewport(Ke);else{const he=E.getViewSubImage(M,Ke);De=he.viewport,v===0&&(i.setRenderTargetTextures(g,he.colorTexture,he.depthStencilTexture),i.setRenderTarget(g))}let be=b[v];be===void 0&&(be=new t.PerspectiveCamera,be.layers.enable(v),be.viewport=new t.Vector4,b[v]=be),be.matrix.fromArray(Ke.transform.matrix),be.matrix.decompose(be.position,be.quaternion,be.scale),be.projectionMatrix.fromArray(Ke.projectionMatrix),be.projectionMatrixInverse.copy(be.projectionMatrix).invert(),be.viewport.set(De.x,De.y,De.width,De.height),v===0&&(H.matrix.copy(be.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),Le===!0&&H.cameras.push(be)}const Me=f.enabledFeatures;if(Me&&Me.includes("depth-sensing")&&f.depthUsage=="gpu-optimized"&&I){E=a.getBinding();const v=E.getDepthInformation(de[0]);v&&v.isValid&&v.texture&&d.init(v,f.renderState)}if(Me&&Me.includes("camera-access")&&I){i.state.unbindTexture(),E=a.getBinding();for(let v=0;v<de.length;v++){const Ke=de[v].camera;if(Ke){let De=o[Ke];De||(De=new t.ExternalTexture,o[Ke]=De);const be=E.getCameraImage(Ke);De.sourceTexture=be}}}}for(let de=0;de<O.length;de++){const Le=P[de],Me=O[de];Le!==null&&Me!==void 0&&Me.update(Le,Z,x||_)}Je&&Je(W,Z),Z.detectedPlanes&&a.dispatchEvent({type:"planesdetected",data:Z}),G=null}const ke=new Qt;ke.setAnimationLoop(Ze),this.setAnimationLoop=function(W){Je=W},this.dispose=function(){}}}const gt=new t.Euler,vs=new t.Matrix4;function gs(e,i){function n(d,o){d.matrixAutoUpdate===!0&&d.updateMatrix(),o.value.copy(d.matrix)}function a(d,o){o.color.getRGB(d.fogColor.value,(0,t.getUnlitUniformColorSpace)(e)),o.isFog?(d.fogNear.value=o.near,d.fogFar.value=o.far):o.isFogExp2&&(d.fogDensity.value=o.density)}function f(d,o,D,C,g){o.isMeshBasicMaterial||o.isMeshLambertMaterial?c(d,o):o.isMeshToonMaterial?(c(d,o),E(d,o)):o.isMeshPhongMaterial?(c(d,o),w(d,o)):o.isMeshStandardMaterial?(c(d,o),M(d,o),o.isMeshPhysicalMaterial&&R(d,o,g)):o.isMeshMatcapMaterial?(c(d,o),G(d,o)):o.isMeshDepthMaterial?c(d,o):o.isMeshDistanceMaterial?(c(d,o),I(d,o)):o.isMeshNormalMaterial?c(d,o):o.isLineBasicMaterial?(_(d,o),o.isLineDashedMaterial&&u(d,o)):o.isPointsMaterial?U(d,o,D,C):o.isSpriteMaterial?x(d,o):o.isShadowMaterial?(d.color.value.copy(o.color),d.opacity.value=o.opacity):o.isShaderMaterial&&(o.uniformsNeedUpdate=!1)}function c(d,o){d.opacity.value=o.opacity,o.color&&d.diffuse.value.copy(o.color),o.emissive&&d.emissive.value.copy(o.emissive).multiplyScalar(o.emissiveIntensity),o.map&&(d.map.value=o.map,n(o.map,d.mapTransform)),o.alphaMap&&(d.alphaMap.value=o.alphaMap,n(o.alphaMap,d.alphaMapTransform)),o.bumpMap&&(d.bumpMap.value=o.bumpMap,n(o.bumpMap,d.bumpMapTransform),d.bumpScale.value=o.bumpScale,o.side===t.BackSide&&(d.bumpScale.value*=-1)),o.normalMap&&(d.normalMap.value=o.normalMap,n(o.normalMap,d.normalMapTransform),d.normalScale.value.copy(o.normalScale),o.side===t.BackSide&&d.normalScale.value.negate()),o.displacementMap&&(d.displacementMap.value=o.displacementMap,n(o.displacementMap,d.displacementMapTransform),d.displacementScale.value=o.displacementScale,d.displacementBias.value=o.displacementBias),o.emissiveMap&&(d.emissiveMap.value=o.emissiveMap,n(o.emissiveMap,d.emissiveMapTransform)),o.specularMap&&(d.specularMap.value=o.specularMap,n(o.specularMap,d.specularMapTransform)),o.alphaTest>0&&(d.alphaTest.value=o.alphaTest);const D=i.get(o),C=D.envMap,g=D.envMapRotation;C&&(d.envMap.value=C,gt.copy(g),gt.x*=-1,gt.y*=-1,gt.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(gt.y*=-1,gt.z*=-1),d.envMapRotation.value.setFromMatrix4(vs.makeRotationFromEuler(gt)),d.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,d.reflectivity.value=o.reflectivity,d.ior.value=o.ior,d.refractionRatio.value=o.refractionRatio),o.lightMap&&(d.lightMap.value=o.lightMap,d.lightMapIntensity.value=o.lightMapIntensity,n(o.lightMap,d.lightMapTransform)),o.aoMap&&(d.aoMap.value=o.aoMap,d.aoMapIntensity.value=o.aoMapIntensity,n(o.aoMap,d.aoMapTransform))}function _(d,o){d.diffuse.value.copy(o.color),d.opacity.value=o.opacity,o.map&&(d.map.value=o.map,n(o.map,d.mapTransform))}function u(d,o){d.dashSize.value=o.dashSize,d.totalSize.value=o.dashSize+o.gapSize,d.scale.value=o.scale}function U(d,o,D,C){d.diffuse.value.copy(o.color),d.opacity.value=o.opacity,d.size.value=o.size*D,d.scale.value=C*.5,o.map&&(d.map.value=o.map,n(o.map,d.uvTransform)),o.alphaMap&&(d.alphaMap.value=o.alphaMap,n(o.alphaMap,d.alphaMapTransform)),o.alphaTest>0&&(d.alphaTest.value=o.alphaTest)}function x(d,o){d.diffuse.value.copy(o.color),d.opacity.value=o.opacity,d.rotation.value=o.rotation,o.map&&(d.map.value=o.map,n(o.map,d.mapTransform)),o.alphaMap&&(d.alphaMap.value=o.alphaMap,n(o.alphaMap,d.alphaMapTransform)),o.alphaTest>0&&(d.alphaTest.value=o.alphaTest)}function w(d,o){d.specular.value.copy(o.specular),d.shininess.value=Math.max(o.shininess,1e-4)}function E(d,o){o.gradientMap&&(d.gradientMap.value=o.gradientMap)}function M(d,o){d.metalness.value=o.metalness,o.metalnessMap&&(d.metalnessMap.value=o.metalnessMap,n(o.metalnessMap,d.metalnessMapTransform)),d.roughness.value=o.roughness,o.roughnessMap&&(d.roughnessMap.value=o.roughnessMap,n(o.roughnessMap,d.roughnessMapTransform)),o.envMap&&(d.envMapIntensity.value=o.envMapIntensity)}function R(d,o,D){d.ior.value=o.ior,o.sheen>0&&(d.sheenColor.value.copy(o.sheenColor).multiplyScalar(o.sheen),d.sheenRoughness.value=o.sheenRoughness,o.sheenColorMap&&(d.sheenColorMap.value=o.sheenColorMap,n(o.sheenColorMap,d.sheenColorMapTransform)),o.sheenRoughnessMap&&(d.sheenRoughnessMap.value=o.sheenRoughnessMap,n(o.sheenRoughnessMap,d.sheenRoughnessMapTransform))),o.clearcoat>0&&(d.clearcoat.value=o.clearcoat,d.clearcoatRoughness.value=o.clearcoatRoughness,o.clearcoatMap&&(d.clearcoatMap.value=o.clearcoatMap,n(o.clearcoatMap,d.clearcoatMapTransform)),o.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=o.clearcoatRoughnessMap,n(o.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),o.clearcoatNormalMap&&(d.clearcoatNormalMap.value=o.clearcoatNormalMap,n(o.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(o.clearcoatNormalScale),o.side===t.BackSide&&d.clearcoatNormalScale.value.negate())),o.dispersion>0&&(d.dispersion.value=o.dispersion),o.iridescence>0&&(d.iridescence.value=o.iridescence,d.iridescenceIOR.value=o.iridescenceIOR,d.iridescenceThicknessMinimum.value=o.iridescenceThicknessRange[0],d.iridescenceThicknessMaximum.value=o.iridescenceThicknessRange[1],o.iridescenceMap&&(d.iridescenceMap.value=o.iridescenceMap,n(o.iridescenceMap,d.iridescenceMapTransform)),o.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=o.iridescenceThicknessMap,n(o.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),o.transmission>0&&(d.transmission.value=o.transmission,d.transmissionSamplerMap.value=D.texture,d.transmissionSamplerSize.value.set(D.width,D.height),o.transmissionMap&&(d.transmissionMap.value=o.transmissionMap,n(o.transmissionMap,d.transmissionMapTransform)),d.thickness.value=o.thickness,o.thicknessMap&&(d.thicknessMap.value=o.thicknessMap,n(o.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=o.attenuationDistance,d.attenuationColor.value.copy(o.attenuationColor)),o.anisotropy>0&&(d.anisotropyVector.value.set(o.anisotropy*Math.cos(o.anisotropyRotation),o.anisotropy*Math.sin(o.anisotropyRotation)),o.anisotropyMap&&(d.anisotropyMap.value=o.anisotropyMap,n(o.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=o.specularIntensity,d.specularColor.value.copy(o.specularColor),o.specularColorMap&&(d.specularColorMap.value=o.specularColorMap,n(o.specularColorMap,d.specularColorMapTransform)),o.specularIntensityMap&&(d.specularIntensityMap.value=o.specularIntensityMap,n(o.specularIntensityMap,d.specularIntensityMapTransform))}function G(d,o){o.matcap&&(d.matcap.value=o.matcap)}function I(d,o){const D=i.get(o).light;d.referencePosition.value.setFromMatrixPosition(D.matrixWorld),d.nearDistance.value=D.shadow.camera.near,d.farDistance.value=D.shadow.camera.far}return{refreshFogUniforms:a,refreshMaterialUniforms:f}}function Ss(e,i,n,a){let f={},c={},_=[];const u=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function U(D,C){const g=C.program;a.uniformBlockBinding(D,g)}function x(D,C){let g=f[D.id];g===void 0&&(G(D),g=w(D),f[D.id]=g,D.addEventListener("dispose",d));const O=C.program;a.updateUBOMapping(D,O);const P=i.render.frame;c[D.id]!==P&&(M(D),c[D.id]=P)}function w(D){const C=E();D.__bindingPointIndex=C;const g=e.createBuffer(),O=D.__size,P=D.usage;return e.bindBuffer(e.UNIFORM_BUFFER,g),e.bufferData(e.UNIFORM_BUFFER,O,P),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,C,g),g}function E(){for(let D=0;D<u;D++)if(_.indexOf(D)===-1)return _.push(D),D;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function M(D){const C=f[D.id],g=D.uniforms,O=D.__cache;e.bindBuffer(e.UNIFORM_BUFFER,C);for(let P=0,F=g.length;P<F;P++){const X=Array.isArray(g[P])?g[P]:[g[P]];for(let m=0,p=X.length;m<p;m++){const b=X[m];if(R(b,P,m,O)===!0){const H=b.__offset,Y=Array.isArray(b.value)?b.value:[b.value];let q=0;for(let Q=0;Q<Y.length;Q++){const K=Y[Q],ae=I(K);typeof K=="number"||typeof K=="boolean"?(b.__data[0]=K,e.bufferSubData(e.UNIFORM_BUFFER,H+q,b.__data)):K.isMatrix3?(b.__data[0]=K.elements[0],b.__data[1]=K.elements[1],b.__data[2]=K.elements[2],b.__data[3]=0,b.__data[4]=K.elements[3],b.__data[5]=K.elements[4],b.__data[6]=K.elements[5],b.__data[7]=0,b.__data[8]=K.elements[6],b.__data[9]=K.elements[7],b.__data[10]=K.elements[8],b.__data[11]=0):(K.toArray(b.__data,q),q+=ae.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,H,b.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function R(D,C,g,O){const P=D.value,F=C+"_"+g;if(O[F]===void 0)return typeof P=="number"||typeof P=="boolean"?O[F]=P:O[F]=P.clone(),!0;{const X=O[F];if(typeof P=="number"||typeof P=="boolean"){if(X!==P)return O[F]=P,!0}else if(X.equals(P)===!1)return X.copy(P),!0}return!1}function G(D){const C=D.uniforms;let g=0;const O=16;for(let F=0,X=C.length;F<X;F++){const m=Array.isArray(C[F])?C[F]:[C[F]];for(let p=0,b=m.length;p<b;p++){const H=m[p],Y=Array.isArray(H.value)?H.value:[H.value];for(let q=0,Q=Y.length;q<Q;q++){const K=Y[q],ae=I(K),k=g%O,Se=k%ae.boundary,Ae=k+Se;g+=Se,Ae!==0&&O-Ae<ae.storage&&(g+=O-Ae),H.__data=new Float32Array(ae.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=g,g+=ae.storage}}}const P=g%O;return P>0&&(g+=O-P),D.__size=g,D.__cache={},this}function I(D){const C={boundary:0,storage:0};return typeof D=="number"||typeof D=="boolean"?(C.boundary=4,C.storage=4):D.isVector2?(C.boundary=8,C.storage=8):D.isVector3||D.isColor?(C.boundary=16,C.storage=12):D.isVector4?(C.boundary=16,C.storage=16):D.isMatrix3?(C.boundary=48,C.storage=48):D.isMatrix4?(C.boundary=64,C.storage=64):D.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",D),C}function d(D){const C=D.target;C.removeEventListener("dispose",d);const g=_.indexOf(C.__bindingPointIndex);_.splice(g,1),e.deleteBuffer(f[C.id]),delete f[C.id],delete c[C.id]}function o(){for(const D in f)e.deleteBuffer(f[D]);_=[],f={},c={}}return{bind:U,update:x,dispose:o}}class Cn{constructor(i={}){const{canvas:n=(0,t.createCanvasElement)(),context:a=null,depth:f=!0,stencil:c=!1,alpha:_=!1,antialias:u=!1,premultipliedAlpha:U=!0,preserveDrawingBuffer:x=!1,powerPreference:w="default",failIfMajorPerformanceCaveat:E=!1,reversedDepthBuffer:M=!1}=i;this.isWebGLRenderer=!0;let R;if(a!==null){if(typeof WebGLRenderingContext<"u"&&a instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");R=a.getContextAttributes().alpha}else R=_;const G=new Uint32Array(4),I=new Int32Array(4);let d=null,o=null;const D=[],C=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=t.NoToneMapping,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const g=this;let O=!1;this._outputColorSpace=t.SRGBColorSpace;let P=0,F=0,X=null,m=-1,p=null;const b=new t.Vector4,H=new t.Vector4;let Y=null;const q=new t.Color(0);let Q=0,K=n.width,ae=n.height,k=1,Se=null,Ae=null;const ye=new t.Vector4(0,0,K,ae),Ge=new t.Vector4(0,0,K,ae);let Je=!1;const Ze=new t.Frustum;let ke=!1,W=!1;const Z=new t.Matrix4,de=new t.Vector3,Le=new t.Vector4,Me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Oe=!1;function it(){return X===null?k:1}let v=a;function Ke(l,T){return n.getContext(l,T)}try{const l={alpha:!0,depth:f,stencil:c,antialias:u,premultipliedAlpha:U,preserveDrawingBuffer:x,powerPreference:w,failIfMajorPerformanceCaveat:E};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${t.REVISION}`),n.addEventListener("webglcontextlost",ie,!1),n.addEventListener("webglcontextrestored",fe,!1),n.addEventListener("webglcontextcreationerror",J,!1),v===null){const T="webgl2";if(v=Ke(T,l),v===null)throw Ke(T)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(l){throw console.error("THREE.WebGLRenderer: "+l.message),l}let De,be,he,Ye,me,Ne,nt,je,h,s,L,V,$,B,Ee,ne,_e,ve,ee,ce,Ce,ge,oe,Ie;function S(){De=new Ua(v),De.init(),ge=new zt(v,De),be=new xa(v,De,i,ge),he=new ds(v,De),be.reversedDepthBuffer&&M&&he.buffers.depth.setReversed(!0),Ye=new Ia(v),me=new Jo,Ne=new us(v,De,he,me,be,ge,Ye),nt=new Ra(g),je=new La(g),h=new Gn(v),oe=new Ma(v,h),s=new Da(v,h,Ye,oe),L=new Na(v,s,h,Ye),ee=new ya(v,be,Ne),ne=new Aa(me),V=new Qo(g,nt,je,De,be,oe,ne),$=new gs(g,me),B=new es,Ee=new os(De),ve=new Ea(g,nt,je,he,L,R,U),_e=new ls(g,L,be),Ie=new Ss(v,Ye,be,he),ce=new Ta(v,De,Ye),Ce=new wa(v,De,Ye),Ye.programs=V.programs,g.capabilities=be,g.extensions=De,g.properties=me,g.renderLists=B,g.shadowMap=_e,g.state=he,g.info=Ye}S();const te=new _s(g,v);this.xr=te,this.getContext=function(){return v},this.getContextAttributes=function(){return v.getContextAttributes()},this.forceContextLoss=function(){const l=De.get("WEBGL_lose_context");l&&l.loseContext()},this.forceContextRestore=function(){const l=De.get("WEBGL_lose_context");l&&l.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(l){l!==void 0&&(k=l,this.setSize(K,ae,!1))},this.getSize=function(l){return l.set(K,ae)},this.setSize=function(l,T,y=!0){if(te.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}K=l,ae=T,n.width=Math.floor(l*k),n.height=Math.floor(T*k),y===!0&&(n.style.width=l+"px",n.style.height=T+"px"),this.setViewport(0,0,l,T)},this.getDrawingBufferSize=function(l){return l.set(K*k,ae*k).floor()},this.setDrawingBufferSize=function(l,T,y){K=l,ae=T,k=y,n.width=Math.floor(l*y),n.height=Math.floor(T*y),this.setViewport(0,0,l,T)},this.getCurrentViewport=function(l){return l.copy(b)},this.getViewport=function(l){return l.copy(ye)},this.setViewport=function(l,T,y,N){l.isVector4?ye.set(l.x,l.y,l.z,l.w):ye.set(l,T,y,N),he.viewport(b.copy(ye).multiplyScalar(k).round())},this.getScissor=function(l){return l.copy(Ge)},this.setScissor=function(l,T,y,N){l.isVector4?Ge.set(l.x,l.y,l.z,l.w):Ge.set(l,T,y,N),he.scissor(H.copy(Ge).multiplyScalar(k).round())},this.getScissorTest=function(){return Je},this.setScissorTest=function(l){he.setScissorTest(Je=l)},this.setOpaqueSort=function(l){Se=l},this.setTransparentSort=function(l){Ae=l},this.getClearColor=function(l){return l.copy(ve.getClearColor())},this.setClearColor=function(){ve.setClearColor(...arguments)},this.getClearAlpha=function(){return ve.getClearAlpha()},this.setClearAlpha=function(){ve.setClearAlpha(...arguments)},this.clear=function(l=!0,T=!0,y=!0){let N=0;if(l){let A=!1;if(X!==null){const j=X.texture.format;A=j===t.RGBAIntegerFormat||j===t.RGIntegerFormat||j===t.RedIntegerFormat}if(A){const j=X.texture.type,se=j===t.UnsignedByteType||j===t.UnsignedIntType||j===t.UnsignedShortType||j===t.UnsignedInt248Type||j===t.UnsignedShort4444Type||j===t.UnsignedShort5551Type,ue=ve.getClearColor(),le=ve.getClearAlpha(),Re=ue.r,Pe=ue.g,Te=ue.b;se?(G[0]=Re,G[1]=Pe,G[2]=Te,G[3]=le,v.clearBufferuiv(v.COLOR,0,G)):(I[0]=Re,I[1]=Pe,I[2]=Te,I[3]=le,v.clearBufferiv(v.COLOR,0,I))}else N|=v.COLOR_BUFFER_BIT}T&&(N|=v.DEPTH_BUFFER_BIT),y&&(N|=v.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),v.clear(N)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",ie,!1),n.removeEventListener("webglcontextrestored",fe,!1),n.removeEventListener("webglcontextcreationerror",J,!1),ve.dispose(),B.dispose(),Ee.dispose(),me.dispose(),nt.dispose(),je.dispose(),L.dispose(),oe.dispose(),Ie.dispose(),V.dispose(),te.dispose(),te.removeEventListener("sessionstart",dt),te.removeEventListener("sessionend",Xt),pt.stop()};function ie(l){l.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),O=!0}function fe(){console.log("THREE.WebGLRenderer: Context Restored."),O=!1;const l=Ye.autoReset,T=_e.enabled,y=_e.autoUpdate,N=_e.needsUpdate,A=_e.type;S(),Ye.autoReset=l,_e.enabled=T,_e.autoUpdate=y,_e.needsUpdate=N,_e.type=A}function J(l){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",l.statusMessage)}function z(l){const T=l.target;T.removeEventListener("dispose",z),pe(T)}function pe(l){Ue(l),me.remove(l)}function Ue(l){const T=me.get(l).programs;T!==void 0&&(T.forEach(function(y){V.releaseProgram(y)}),l.isShaderMaterial&&V.releaseShaderCache(l))}this.renderBufferDirect=function(l,T,y,N,A,j){T===null&&(T=Me);const se=A.isMesh&&A.matrixWorld.determinant()<0,ue=bn(l,T,y,N,A);he.setMaterial(N,se);let le=y.index,Re=1;if(N.wireframe===!0){if(le=s.getWireframeAttribute(y),le===void 0)return;Re=2}const Pe=y.drawRange,Te=y.attributes.position;let Fe=Pe.start*Re,Ve=(Pe.start+Pe.count)*Re;j!==null&&(Fe=Math.max(Fe,j.start*Re),Ve=Math.min(Ve,(j.start+j.count)*Re)),le!==null?(Fe=Math.max(Fe,0),Ve=Math.min(Ve,le.count)):Te!=null&&(Fe=Math.max(Fe,0),Ve=Math.min(Ve,Te.count));const Qe=Ve-Fe;if(Qe<0||Qe===1/0)return;oe.setup(A,N,ue,y,le);let Xe,We=ce;if(le!==null&&(Xe=h.get(le),We=Ce,We.setIndex(Xe)),A.isMesh)N.wireframe===!0?(he.setLineWidth(N.wireframeLinewidth*it()),We.setMode(v.LINES)):We.setMode(v.TRIANGLES);else if(A.isLine){let xe=N.linewidth;xe===void 0&&(xe=1),he.setLineWidth(xe*it()),A.isLineSegments?We.setMode(v.LINES):A.isLineLoop?We.setMode(v.LINE_LOOP):We.setMode(v.LINE_STRIP)}else A.isPoints?We.setMode(v.POINTS):A.isSprite&&We.setMode(v.TRIANGLES);if(A.isBatchedMesh)if(A._multiDrawInstances!==null)(0,t.warnOnce)("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),We.renderMultiDrawInstances(A._multiDrawStarts,A._multiDrawCounts,A._multiDrawCount,A._multiDrawInstances);else if(De.get("WEBGL_multi_draw"))We.renderMultiDraw(A._multiDrawStarts,A._multiDrawCounts,A._multiDrawCount);else{const xe=A._multiDrawStarts,qe=A._multiDrawCounts,Be=A._multiDrawCount,ot=le?h.get(le).bytesPerElement:1,St=me.get(N).currentProgram.getUniforms();for(let st=0;st<Be;st++)St.setValue(v,"_gl_DrawID",st),We.render(xe[st]/ot,qe[st])}else if(A.isInstancedMesh)We.renderInstances(Fe,Qe,A.count);else if(y.isInstancedBufferGeometry){const xe=y._maxInstanceCount!==void 0?y._maxInstanceCount:1/0,qe=Math.min(y.instanceCount,xe);We.renderInstances(Fe,Qe,qe)}else We.render(Fe,Qe)};function ze(l,T,y){l.transparent===!0&&l.side===t.DoubleSide&&l.forceSinglePass===!1?(l.side=t.BackSide,l.needsUpdate=!0,Ct(l,T,y),l.side=t.FrontSide,l.needsUpdate=!0,Ct(l,T,y),l.side=t.DoubleSide):Ct(l,T,y)}this.compile=function(l,T,y=null){y===null&&(y=l),o=Ee.get(y),o.init(T),C.push(o),y.traverseVisible(function(A){A.isLight&&A.layers.test(T.layers)&&(o.pushLight(A),A.castShadow&&o.pushShadow(A))}),l!==y&&l.traverseVisible(function(A){A.isLight&&A.layers.test(T.layers)&&(o.pushLight(A),A.castShadow&&o.pushShadow(A))}),o.setupLights();const N=new Set;return l.traverse(function(A){if(!(A.isMesh||A.isPoints||A.isLine||A.isSprite))return;const j=A.material;if(j)if(Array.isArray(j))for(let se=0;se<j.length;se++){const ue=j[se];ze(ue,y,A),N.add(ue)}else ze(j,y,A),N.add(j)}),o=C.pop(),N},this.compileAsync=function(l,T,y=null){const N=this.compile(l,T,y);return new Promise(A=>{function j(){if(N.forEach(function(se){me.get(se).currentProgram.isReady()&&N.delete(se)}),N.size===0){A(l);return}setTimeout(j,10)}De.get("KHR_parallel_shader_compile")!==null?j():setTimeout(j,10)})};let He=null;function ut(l){He&&He(l)}function dt(){pt.stop()}function Xt(){pt.start()}const pt=new Qt;pt.setAnimationLoop(ut),typeof self<"u"&&pt.setContext(self),this.setAnimationLoop=function(l){He=l,te.setAnimationLoop(l),l===null?pt.stop():pt.start()},te.addEventListener("sessionstart",dt),te.addEventListener("sessionend",Xt),this.render=function(l,T){if(T!==void 0&&T.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;if(l.matrixWorldAutoUpdate===!0&&l.updateMatrixWorld(),T.parent===null&&T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),te.enabled===!0&&te.isPresenting===!0&&(te.cameraAutoUpdate===!0&&te.updateCamera(T),T=te.getCamera()),l.isScene===!0&&l.onBeforeRender(g,l,T,X),o=Ee.get(l,C.length),o.init(T),C.push(o),Z.multiplyMatrices(T.projectionMatrix,T.matrixWorldInverse),Ze.setFromProjectionMatrix(Z,t.WebGLCoordinateSystem,T.reversedDepth),W=this.localClippingEnabled,ke=ne.init(this.clippingPlanes,W),d=B.get(l,D.length),d.init(),D.push(d),te.enabled===!0&&te.isPresenting===!0){const j=g.xr.getDepthSensingMesh();j!==null&&It(j,T,-1/0,g.sortObjects)}It(l,T,0,g.sortObjects),d.finish(),g.sortObjects===!0&&d.sort(Se,Ae),Oe=te.enabled===!1||te.isPresenting===!1||te.hasDepthSensing()===!1,Oe&&ve.addToRenderList(d,l),this.info.render.frame++,ke===!0&&ne.beginShadows();const y=o.state.shadowsArray;_e.render(y,l,T),ke===!0&&ne.endShadows(),this.info.autoReset===!0&&this.info.reset();const N=d.opaque,A=d.transmissive;if(o.setupLights(),T.isArrayCamera){const j=T.cameras;if(A.length>0)for(let se=0,ue=j.length;se<ue;se++){const le=j[se];Yt(N,A,l,le)}Oe&&ve.render(l);for(let se=0,ue=j.length;se<ue;se++){const le=j[se];Kt(d,l,le,le.viewport)}}else A.length>0&&Yt(N,A,l,T),Oe&&ve.render(l),Kt(d,l,T);X!==null&&F===0&&(Ne.updateMultisampleRenderTarget(X),Ne.updateRenderTargetMipmap(X)),l.isScene===!0&&l.onAfterRender(g,l,T),oe.resetDefaultState(),m=-1,p=null,C.pop(),C.length>0?(o=C[C.length-1],ke===!0&&ne.setGlobalState(g.clippingPlanes,o.state.camera)):o=null,D.pop(),D.length>0?d=D[D.length-1]:d=null};function It(l,T,y,N){if(l.visible===!1)return;if(l.layers.test(T.layers)){if(l.isGroup)y=l.renderOrder;else if(l.isLOD)l.autoUpdate===!0&&l.update(T);else if(l.isLight)o.pushLight(l),l.castShadow&&o.pushShadow(l);else if(l.isSprite){if(!l.frustumCulled||Ze.intersectsSprite(l)){N&&Le.setFromMatrixPosition(l.matrixWorld).applyMatrix4(Z);const se=L.update(l),ue=l.material;ue.visible&&d.push(l,se,ue,y,Le.z,null)}}else if((l.isMesh||l.isLine||l.isPoints)&&(!l.frustumCulled||Ze.intersectsObject(l))){const se=L.update(l),ue=l.material;if(N&&(l.boundingSphere!==void 0?(l.boundingSphere===null&&l.computeBoundingSphere(),Le.copy(l.boundingSphere.center)):(se.boundingSphere===null&&se.computeBoundingSphere(),Le.copy(se.boundingSphere.center)),Le.applyMatrix4(l.matrixWorld).applyMatrix4(Z)),Array.isArray(ue)){const le=se.groups;for(let Re=0,Pe=le.length;Re<Pe;Re++){const Te=le[Re],Fe=ue[Te.materialIndex];Fe&&Fe.visible&&d.push(l,se,Fe,y,Le.z,Te)}}else ue.visible&&d.push(l,se,ue,y,Le.z,null)}}const j=l.children;for(let se=0,ue=j.length;se<ue;se++)It(j[se],T,y,N)}function Kt(l,T,y,N){const A=l.opaque,j=l.transmissive,se=l.transparent;o.setupLightsView(y),ke===!0&&ne.setGlobalState(g.clippingPlanes,y),N&&he.viewport(b.copy(N)),A.length>0&&Rt(A,T,y),j.length>0&&Rt(j,T,y),se.length>0&&Rt(se,T,y),he.buffers.depth.setTest(!0),he.buffers.depth.setMask(!0),he.buffers.color.setMask(!0),he.setPolygonOffset(!1)}function Yt(l,T,y,N){if((y.isScene===!0?y.overrideMaterial:null)!==null)return;o.state.transmissionRenderTarget[N.id]===void 0&&(o.state.transmissionRenderTarget[N.id]=new t.WebGLRenderTarget(1,1,{generateMipmaps:!0,type:De.has("EXT_color_buffer_half_float")||De.has("EXT_color_buffer_float")?t.HalfFloatType:t.UnsignedByteType,minFilter:t.LinearMipmapLinearFilter,samples:4,stencilBuffer:c,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:t.ColorManagement.workingColorSpace}));const j=o.state.transmissionRenderTarget[N.id],se=N.viewport||b;j.setSize(se.z*g.transmissionResolutionScale,se.w*g.transmissionResolutionScale);const ue=g.getRenderTarget(),le=g.getActiveCubeFace(),Re=g.getActiveMipmapLevel();g.setRenderTarget(j),g.getClearColor(q),Q=g.getClearAlpha(),Q<1&&g.setClearColor(16777215,.5),g.clear(),Oe&&ve.render(y);const Pe=g.toneMapping;g.toneMapping=t.NoToneMapping;const Te=N.viewport;if(N.viewport!==void 0&&(N.viewport=void 0),o.setupLightsView(N),ke===!0&&ne.setGlobalState(g.clippingPlanes,N),Rt(l,y,N),Ne.updateMultisampleRenderTarget(j),Ne.updateRenderTargetMipmap(j),De.has("WEBGL_multisampled_render_to_texture")===!1){let Fe=!1;for(let Ve=0,Qe=T.length;Ve<Qe;Ve++){const Xe=T[Ve],We=Xe.object,xe=Xe.geometry,qe=Xe.material,Be=Xe.group;if(qe.side===t.DoubleSide&&We.layers.test(N.layers)){const ot=qe.side;qe.side=t.BackSide,qe.needsUpdate=!0,qt(We,y,N,xe,qe,Be),qe.side=ot,qe.needsUpdate=!0,Fe=!0}}Fe===!0&&(Ne.updateMultisampleRenderTarget(j),Ne.updateRenderTargetMipmap(j))}g.setRenderTarget(ue,le,Re),g.setClearColor(q,Q),Te!==void 0&&(N.viewport=Te),g.toneMapping=Pe}function Rt(l,T,y){const N=T.isScene===!0?T.overrideMaterial:null;for(let A=0,j=l.length;A<j;A++){const se=l[A],ue=se.object,le=se.geometry,Re=se.group;let Pe=se.material;Pe.allowOverride===!0&&N!==null&&(Pe=N),ue.layers.test(y.layers)&&qt(ue,T,y,le,Pe,Re)}}function qt(l,T,y,N,A,j){l.onBeforeRender(g,T,y,N,A,j),l.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,l.matrixWorld),l.normalMatrix.getNormalMatrix(l.modelViewMatrix),A.onBeforeRender(g,T,y,N,l,j),A.transparent===!0&&A.side===t.DoubleSide&&A.forceSinglePass===!1?(A.side=t.BackSide,A.needsUpdate=!0,g.renderBufferDirect(y,T,N,A,l,j),A.side=t.FrontSide,A.needsUpdate=!0,g.renderBufferDirect(y,T,N,A,l,j),A.side=t.DoubleSide):g.renderBufferDirect(y,T,N,A,l,j),l.onAfterRender(g,T,y,N,A,j)}function Ct(l,T,y){T.isScene!==!0&&(T=Me);const N=me.get(l),A=o.state.lights,j=o.state.shadowsArray,se=A.state.version,ue=V.getParameters(l,A.state,j,T,y),le=V.getProgramCacheKey(ue);let Re=N.programs;N.environment=l.isMeshStandardMaterial?T.environment:null,N.fog=T.fog,N.envMap=(l.isMeshStandardMaterial?je:nt).get(l.envMap||N.environment),N.envMapRotation=N.environment!==null&&l.envMap===null?T.environmentRotation:l.envMapRotation,Re===void 0&&(l.addEventListener("dispose",z),Re=new Map,N.programs=Re);let Pe=Re.get(le);if(Pe!==void 0){if(N.currentProgram===Pe&&N.lightsStateVersion===se)return Zt(l,ue),Pe}else ue.uniforms=V.getUniforms(l),l.onBeforeCompile(ue,g),Pe=V.acquireProgram(ue,le),Re.set(le,Pe),N.uniforms=ue.uniforms;const Te=N.uniforms;return(!l.isShaderMaterial&&!l.isRawShaderMaterial||l.clipping===!0)&&(Te.clippingPlanes=ne.uniform),Zt(l,ue),N.needsLights=Ln(l),N.lightsStateVersion=se,N.needsLights&&(Te.ambientLightColor.value=A.state.ambient,Te.lightProbe.value=A.state.probe,Te.directionalLights.value=A.state.directional,Te.directionalLightShadows.value=A.state.directionalShadow,Te.spotLights.value=A.state.spot,Te.spotLightShadows.value=A.state.spotShadow,Te.rectAreaLights.value=A.state.rectArea,Te.ltc_1.value=A.state.rectAreaLTC1,Te.ltc_2.value=A.state.rectAreaLTC2,Te.pointLights.value=A.state.point,Te.pointLightShadows.value=A.state.pointShadow,Te.hemisphereLights.value=A.state.hemi,Te.directionalShadowMap.value=A.state.directionalShadowMap,Te.directionalShadowMatrix.value=A.state.directionalShadowMatrix,Te.spotShadowMap.value=A.state.spotShadowMap,Te.spotLightMatrix.value=A.state.spotLightMatrix,Te.spotLightMap.value=A.state.spotLightMap,Te.pointShadowMap.value=A.state.pointShadowMap,Te.pointShadowMatrix.value=A.state.pointShadowMatrix),N.currentProgram=Pe,N.uniformsList=null,Pe}function $t(l){if(l.uniformsList===null){const T=l.currentProgram.getUniforms();l.uniformsList=Ut.seqWithValue(T.seq,l.uniforms)}return l.uniformsList}function Zt(l,T){const y=me.get(l);y.outputColorSpace=T.outputColorSpace,y.batching=T.batching,y.batchingColor=T.batchingColor,y.instancing=T.instancing,y.instancingColor=T.instancingColor,y.instancingMorph=T.instancingMorph,y.skinning=T.skinning,y.morphTargets=T.morphTargets,y.morphNormals=T.morphNormals,y.morphColors=T.morphColors,y.morphTargetsCount=T.morphTargetsCount,y.numClippingPlanes=T.numClippingPlanes,y.numIntersection=T.numClipIntersection,y.vertexAlphas=T.vertexAlphas,y.vertexTangents=T.vertexTangents,y.toneMapping=T.toneMapping}function bn(l,T,y,N,A){T.isScene!==!0&&(T=Me),Ne.resetTextureUnits();const j=T.fog,se=N.isMeshStandardMaterial?T.environment:null,ue=X===null?g.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:t.LinearSRGBColorSpace,le=(N.isMeshStandardMaterial?je:nt).get(N.envMap||se),Re=N.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,Pe=!!y.attributes.tangent&&(!!N.normalMap||N.anisotropy>0),Te=!!y.morphAttributes.position,Fe=!!y.morphAttributes.normal,Ve=!!y.morphAttributes.color;let Qe=t.NoToneMapping;N.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(Qe=g.toneMapping);const Xe=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,We=Xe!==void 0?Xe.length:0,xe=me.get(N),qe=o.state.lights;if(ke===!0&&(W===!0||l!==p)){const rt=l===p&&N.id===m;ne.setState(N,l,rt)}let Be=!1;N.version===xe.__version?(xe.needsLights&&xe.lightsStateVersion!==qe.state.version||xe.outputColorSpace!==ue||A.isBatchedMesh&&xe.batching===!1||!A.isBatchedMesh&&xe.batching===!0||A.isBatchedMesh&&xe.batchingColor===!0&&A.colorTexture===null||A.isBatchedMesh&&xe.batchingColor===!1&&A.colorTexture!==null||A.isInstancedMesh&&xe.instancing===!1||!A.isInstancedMesh&&xe.instancing===!0||A.isSkinnedMesh&&xe.skinning===!1||!A.isSkinnedMesh&&xe.skinning===!0||A.isInstancedMesh&&xe.instancingColor===!0&&A.instanceColor===null||A.isInstancedMesh&&xe.instancingColor===!1&&A.instanceColor!==null||A.isInstancedMesh&&xe.instancingMorph===!0&&A.morphTexture===null||A.isInstancedMesh&&xe.instancingMorph===!1&&A.morphTexture!==null||xe.envMap!==le||N.fog===!0&&xe.fog!==j||xe.numClippingPlanes!==void 0&&(xe.numClippingPlanes!==ne.numPlanes||xe.numIntersection!==ne.numIntersection)||xe.vertexAlphas!==Re||xe.vertexTangents!==Pe||xe.morphTargets!==Te||xe.morphNormals!==Fe||xe.morphColors!==Ve||xe.toneMapping!==Qe||xe.morphTargetsCount!==We)&&(Be=!0):(Be=!0,xe.__version=N.version);let ot=xe.currentProgram;Be===!0&&(ot=Ct(N,T,A));let St=!1,st=!1,xt=!1;const $e=ot.getUniforms(),ct=xe.uniforms;if(he.useProgram(ot.program)&&(St=!0,st=!0,xt=!0),N.id!==m&&(m=N.id,st=!0),St||p!==l){he.buffers.depth.getReversed()&&l.reversedDepth!==!0&&(l._reversedDepth=!0,l.updateProjectionMatrix()),$e.setValue(v,"projectionMatrix",l.projectionMatrix),$e.setValue(v,"viewMatrix",l.matrixWorldInverse);const at=$e.map.cameraPosition;at!==void 0&&at.setValue(v,de.setFromMatrixPosition(l.matrixWorld)),be.logarithmicDepthBuffer&&$e.setValue(v,"logDepthBufFC",2/(Math.log(l.far+1)/Math.LN2)),(N.isMeshPhongMaterial||N.isMeshToonMaterial||N.isMeshLambertMaterial||N.isMeshBasicMaterial||N.isMeshStandardMaterial||N.isShaderMaterial)&&$e.setValue(v,"isOrthographic",l.isOrthographicCamera===!0),p!==l&&(p=l,st=!0,xt=!0)}if(A.isSkinnedMesh){$e.setOptional(v,A,"bindMatrix"),$e.setOptional(v,A,"bindMatrixInverse");const rt=A.skeleton;rt&&(rt.boneTexture===null&&rt.computeBoneTexture(),$e.setValue(v,"boneTexture",rt.boneTexture,Ne))}A.isBatchedMesh&&($e.setOptional(v,A,"batchingTexture"),$e.setValue(v,"batchingTexture",A._matricesTexture,Ne),$e.setOptional(v,A,"batchingIdTexture"),$e.setValue(v,"batchingIdTexture",A._indirectTexture,Ne),$e.setOptional(v,A,"batchingColorTexture"),A._colorsTexture!==null&&$e.setValue(v,"batchingColorTexture",A._colorsTexture,Ne));const lt=y.morphAttributes;if((lt.position!==void 0||lt.normal!==void 0||lt.color!==void 0)&&ee.update(A,y,ot),(st||xe.receiveShadow!==A.receiveShadow)&&(xe.receiveShadow=A.receiveShadow,$e.setValue(v,"receiveShadow",A.receiveShadow)),N.isMeshGouraudMaterial&&N.envMap!==null&&(ct.envMap.value=le,ct.flipEnvMap.value=le.isCubeTexture&&le.isRenderTargetTexture===!1?-1:1),N.isMeshStandardMaterial&&N.envMap===null&&T.environment!==null&&(ct.envMapIntensity.value=T.environmentIntensity),st&&($e.setValue(v,"toneMappingExposure",g.toneMappingExposure),xe.needsLights&&Pn(ct,xt),j&&N.fog===!0&&$.refreshFogUniforms(ct,j),$.refreshMaterialUniforms(ct,N,k,ae,o.state.transmissionRenderTarget[l.id]),Ut.upload(v,$t(xe),ct,Ne)),N.isShaderMaterial&&N.uniformsNeedUpdate===!0&&(Ut.upload(v,$t(xe),ct,Ne),N.uniformsNeedUpdate=!1),N.isSpriteMaterial&&$e.setValue(v,"center",A.center),$e.setValue(v,"modelViewMatrix",A.modelViewMatrix),$e.setValue(v,"normalMatrix",A.normalMatrix),$e.setValue(v,"modelMatrix",A.matrixWorld),N.isShaderMaterial||N.isRawShaderMaterial){const rt=N.uniformsGroups;for(let at=0,yt=rt.length;at<yt;at++){const ht=rt[at];Ie.update(ht,ot),Ie.bind(ht,ot)}}return ot}function Pn(l,T){l.ambientLightColor.needsUpdate=T,l.lightProbe.needsUpdate=T,l.directionalLights.needsUpdate=T,l.directionalLightShadows.needsUpdate=T,l.pointLights.needsUpdate=T,l.pointLightShadows.needsUpdate=T,l.spotLights.needsUpdate=T,l.spotLightShadows.needsUpdate=T,l.rectAreaLights.needsUpdate=T,l.hemisphereLights.needsUpdate=T}function Ln(l){return l.isMeshLambertMaterial||l.isMeshToonMaterial||l.isMeshPhongMaterial||l.isMeshStandardMaterial||l.isShadowMaterial||l.isShaderMaterial&&l.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(l,T,y){const N=me.get(l);N.__autoAllocateDepthBuffer=l.resolveDepthBuffer===!1,N.__autoAllocateDepthBuffer===!1&&(N.__useRenderToTexture=!1),me.get(l.texture).__webglTexture=T,me.get(l.depthTexture).__webglTexture=N.__autoAllocateDepthBuffer?void 0:y,N.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(l,T){const y=me.get(l);y.__webglFramebuffer=T,y.__useDefaultFramebuffer=T===void 0};const Un=v.createFramebuffer();this.setRenderTarget=function(l,T=0,y=0){X=l,P=T,F=y;let N=!0,A=null,j=!1,se=!1;if(l){const le=me.get(l);if(le.__useDefaultFramebuffer!==void 0)he.bindFramebuffer(v.FRAMEBUFFER,null),N=!1;else if(le.__webglFramebuffer===void 0)Ne.setupRenderTarget(l);else if(le.__hasExternalTextures)Ne.rebindTextures(l,me.get(l.texture).__webglTexture,me.get(l.depthTexture).__webglTexture);else if(l.depthBuffer){const Te=l.depthTexture;if(le.__boundDepthTexture!==Te){if(Te!==null&&me.has(Te)&&(l.width!==Te.image.width||l.height!==Te.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ne.setupDepthRenderbuffer(l)}}const Re=l.texture;(Re.isData3DTexture||Re.isDataArrayTexture||Re.isCompressedArrayTexture)&&(se=!0);const Pe=me.get(l).__webglFramebuffer;l.isWebGLCubeRenderTarget?(Array.isArray(Pe[T])?A=Pe[T][y]:A=Pe[T],j=!0):l.samples>0&&Ne.useMultisampledRTT(l)===!1?A=me.get(l).__webglMultisampledFramebuffer:Array.isArray(Pe)?A=Pe[y]:A=Pe,b.copy(l.viewport),H.copy(l.scissor),Y=l.scissorTest}else b.copy(ye).multiplyScalar(k).floor(),H.copy(Ge).multiplyScalar(k).floor(),Y=Je;if(y!==0&&(A=Un),he.bindFramebuffer(v.FRAMEBUFFER,A)&&N&&he.drawBuffers(l,A),he.viewport(b),he.scissor(H),he.setScissorTest(Y),j){const le=me.get(l.texture);v.framebufferTexture2D(v.FRAMEBUFFER,v.COLOR_ATTACHMENT0,v.TEXTURE_CUBE_MAP_POSITIVE_X+T,le.__webglTexture,y)}else if(se){const le=T;for(let Re=0;Re<l.textures.length;Re++){const Pe=me.get(l.textures[Re]);v.framebufferTextureLayer(v.FRAMEBUFFER,v.COLOR_ATTACHMENT0+Re,Pe.__webglTexture,y,le)}}else if(l!==null&&y!==0){const le=me.get(l.texture);v.framebufferTexture2D(v.FRAMEBUFFER,v.COLOR_ATTACHMENT0,v.TEXTURE_2D,le.__webglTexture,y)}m=-1},this.readRenderTargetPixels=function(l,T,y,N,A,j,se,ue=0){if(!(l&&l.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let le=me.get(l).__webglFramebuffer;if(l.isWebGLCubeRenderTarget&&se!==void 0&&(le=le[se]),le){he.bindFramebuffer(v.FRAMEBUFFER,le);try{const Re=l.textures[ue],Pe=Re.format,Te=Re.type;if(!be.textureFormatReadable(Pe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!be.textureTypeReadable(Te)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}T>=0&&T<=l.width-N&&y>=0&&y<=l.height-A&&(l.textures.length>1&&v.readBuffer(v.COLOR_ATTACHMENT0+ue),v.readPixels(T,y,N,A,ge.convert(Pe),ge.convert(Te),j))}finally{const Re=X!==null?me.get(X).__webglFramebuffer:null;he.bindFramebuffer(v.FRAMEBUFFER,Re)}}},this.readRenderTargetPixelsAsync=async function(l,T,y,N,A,j,se,ue=0){if(!(l&&l.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let le=me.get(l).__webglFramebuffer;if(l.isWebGLCubeRenderTarget&&se!==void 0&&(le=le[se]),le)if(T>=0&&T<=l.width-N&&y>=0&&y<=l.height-A){he.bindFramebuffer(v.FRAMEBUFFER,le);const Re=l.textures[ue],Pe=Re.format,Te=Re.type;if(!be.textureFormatReadable(Pe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!be.textureTypeReadable(Te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Fe=v.createBuffer();v.bindBuffer(v.PIXEL_PACK_BUFFER,Fe),v.bufferData(v.PIXEL_PACK_BUFFER,j.byteLength,v.STREAM_READ),l.textures.length>1&&v.readBuffer(v.COLOR_ATTACHMENT0+ue),v.readPixels(T,y,N,A,ge.convert(Pe),ge.convert(Te),0);const Ve=X!==null?me.get(X).__webglFramebuffer:null;he.bindFramebuffer(v.FRAMEBUFFER,Ve);const Qe=v.fenceSync(v.SYNC_GPU_COMMANDS_COMPLETE,0);return v.flush(),await(0,t.probeAsync)(v,Qe,4),v.bindBuffer(v.PIXEL_PACK_BUFFER,Fe),v.getBufferSubData(v.PIXEL_PACK_BUFFER,0,j),v.deleteBuffer(Fe),v.deleteSync(Qe),j}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(l,T=null,y=0){const N=Math.pow(2,-y),A=Math.floor(l.image.width*N),j=Math.floor(l.image.height*N),se=T!==null?T.x:0,ue=T!==null?T.y:0;Ne.setTexture2D(l,0),v.copyTexSubImage2D(v.TEXTURE_2D,y,0,0,se,ue,A,j),he.unbindTexture()};const Dn=v.createFramebuffer(),wn=v.createFramebuffer();this.copyTextureToTexture=function(l,T,y=null,N=null,A=0,j=null){j===null&&(A!==0?((0,t.warnOnce)("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),j=A,A=0):j=0);let se,ue,le,Re,Pe,Te,Fe,Ve,Qe;const Xe=l.isCompressedTexture?l.mipmaps[j]:l.image;if(y!==null)se=y.max.x-y.min.x,ue=y.max.y-y.min.y,le=y.isBox3?y.max.z-y.min.z:1,Re=y.min.x,Pe=y.min.y,Te=y.isBox3?y.min.z:0;else{const lt=Math.pow(2,-A);se=Math.floor(Xe.width*lt),ue=Math.floor(Xe.height*lt),l.isDataArrayTexture?le=Xe.depth:l.isData3DTexture?le=Math.floor(Xe.depth*lt):le=1,Re=0,Pe=0,Te=0}N!==null?(Fe=N.x,Ve=N.y,Qe=N.z):(Fe=0,Ve=0,Qe=0);const We=ge.convert(T.format),xe=ge.convert(T.type);let qe;T.isData3DTexture?(Ne.setTexture3D(T,0),qe=v.TEXTURE_3D):T.isDataArrayTexture||T.isCompressedArrayTexture?(Ne.setTexture2DArray(T,0),qe=v.TEXTURE_2D_ARRAY):(Ne.setTexture2D(T,0),qe=v.TEXTURE_2D),v.pixelStorei(v.UNPACK_FLIP_Y_WEBGL,T.flipY),v.pixelStorei(v.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),v.pixelStorei(v.UNPACK_ALIGNMENT,T.unpackAlignment);const Be=v.getParameter(v.UNPACK_ROW_LENGTH),ot=v.getParameter(v.UNPACK_IMAGE_HEIGHT),St=v.getParameter(v.UNPACK_SKIP_PIXELS),st=v.getParameter(v.UNPACK_SKIP_ROWS),xt=v.getParameter(v.UNPACK_SKIP_IMAGES);v.pixelStorei(v.UNPACK_ROW_LENGTH,Xe.width),v.pixelStorei(v.UNPACK_IMAGE_HEIGHT,Xe.height),v.pixelStorei(v.UNPACK_SKIP_PIXELS,Re),v.pixelStorei(v.UNPACK_SKIP_ROWS,Pe),v.pixelStorei(v.UNPACK_SKIP_IMAGES,Te);const $e=l.isDataArrayTexture||l.isData3DTexture,ct=T.isDataArrayTexture||T.isData3DTexture;if(l.isDepthTexture){const lt=me.get(l),rt=me.get(T),at=me.get(lt.__renderTarget),yt=me.get(rt.__renderTarget);he.bindFramebuffer(v.READ_FRAMEBUFFER,at.__webglFramebuffer),he.bindFramebuffer(v.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let ht=0;ht<le;ht++)$e&&(v.framebufferTextureLayer(v.READ_FRAMEBUFFER,v.COLOR_ATTACHMENT0,me.get(l).__webglTexture,A,Te+ht),v.framebufferTextureLayer(v.DRAW_FRAMEBUFFER,v.COLOR_ATTACHMENT0,me.get(T).__webglTexture,j,Qe+ht)),v.blitFramebuffer(Re,Pe,se,ue,Fe,Ve,se,ue,v.DEPTH_BUFFER_BIT,v.NEAREST);he.bindFramebuffer(v.READ_FRAMEBUFFER,null),he.bindFramebuffer(v.DRAW_FRAMEBUFFER,null)}else if(A!==0||l.isRenderTargetTexture||me.has(l)){const lt=me.get(l),rt=me.get(T);he.bindFramebuffer(v.READ_FRAMEBUFFER,Dn),he.bindFramebuffer(v.DRAW_FRAMEBUFFER,wn);for(let at=0;at<le;at++)$e?v.framebufferTextureLayer(v.READ_FRAMEBUFFER,v.COLOR_ATTACHMENT0,lt.__webglTexture,A,Te+at):v.framebufferTexture2D(v.READ_FRAMEBUFFER,v.COLOR_ATTACHMENT0,v.TEXTURE_2D,lt.__webglTexture,A),ct?v.framebufferTextureLayer(v.DRAW_FRAMEBUFFER,v.COLOR_ATTACHMENT0,rt.__webglTexture,j,Qe+at):v.framebufferTexture2D(v.DRAW_FRAMEBUFFER,v.COLOR_ATTACHMENT0,v.TEXTURE_2D,rt.__webglTexture,j),A!==0?v.blitFramebuffer(Re,Pe,se,ue,Fe,Ve,se,ue,v.COLOR_BUFFER_BIT,v.NEAREST):ct?v.copyTexSubImage3D(qe,j,Fe,Ve,Qe+at,Re,Pe,se,ue):v.copyTexSubImage2D(qe,j,Fe,Ve,Re,Pe,se,ue);he.bindFramebuffer(v.READ_FRAMEBUFFER,null),he.bindFramebuffer(v.DRAW_FRAMEBUFFER,null)}else ct?l.isDataTexture||l.isData3DTexture?v.texSubImage3D(qe,j,Fe,Ve,Qe,se,ue,le,We,xe,Xe.data):T.isCompressedArrayTexture?v.compressedTexSubImage3D(qe,j,Fe,Ve,Qe,se,ue,le,We,Xe.data):v.texSubImage3D(qe,j,Fe,Ve,Qe,se,ue,le,We,xe,Xe):l.isDataTexture?v.texSubImage2D(v.TEXTURE_2D,j,Fe,Ve,se,ue,We,xe,Xe.data):l.isCompressedTexture?v.compressedTexSubImage2D(v.TEXTURE_2D,j,Fe,Ve,Xe.width,Xe.height,We,Xe.data):v.texSubImage2D(v.TEXTURE_2D,j,Fe,Ve,se,ue,We,xe,Xe);v.pixelStorei(v.UNPACK_ROW_LENGTH,Be),v.pixelStorei(v.UNPACK_IMAGE_HEIGHT,ot),v.pixelStorei(v.UNPACK_SKIP_PIXELS,St),v.pixelStorei(v.UNPACK_SKIP_ROWS,st),v.pixelStorei(v.UNPACK_SKIP_IMAGES,xt),j===0&&T.generateMipmaps&&v.generateMipmap(qe),he.unbindTexture()},this.initRenderTarget=function(l){me.get(l).__webglFramebuffer===void 0&&Ne.setupRenderTarget(l)},this.initTexture=function(l){l.isCubeTexture?Ne.setTextureCube(l,0):l.isData3DTexture?Ne.setTexture3D(l,0):l.isDataArrayTexture||l.isCompressedArrayTexture?Ne.setTexture2DArray(l,0):Ne.setTexture2D(l,0),he.unbindTexture()},this.resetState=function(){P=0,F=0,X=null,he.reset(),oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return t.WebGLCoordinateSystem}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(i){this._outputColorSpace=i;const n=this.getContext();n.drawingBufferColorSpace=t.ColorManagement._getDrawingBufferColorSpace(i),n.unpackColorSpace=t.ColorManagement._getUnpackColorSpace()}}

})(webgl,()=>core.exports);
return {...core.exports,...webgl.exports};
})();
