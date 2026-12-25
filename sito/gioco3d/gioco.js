/* Sunser - Difendi la casa 3D. Include three.js r188 (MIT, threejs.org). */
(()=>{var zv=Object.defineProperty;var kv=(i,e)=>{for(var t in e)zv(i,t,{get:e[t],enumerable:!0})};var Nr={};kv(Nr,{ACESFilmicToneMapping:()=>Ya,AddEquation:()=>Us,AddOperation:()=>jd,AdditiveAnimationBlendMode:()=>of,AdditiveBlending:()=>li,AgXToneMapping:()=>Kh,AlphaFormat:()=>rf,AlwaysCompare:()=>uf,AlwaysDepth:()=>Fo,AlwaysStencilFunc:()=>ap,AmbientLight:()=>Tc,AnimationAction:()=>Uc,AnimationClip:()=>Is,AnimationLoader:()=>nh,AnimationMixer:()=>mh,AnimationObjectGroup:()=>ph,AnimationUtils:()=>th,ArcCurve:()=>Qo,ArrayCamera:()=>Pc,ArrowHelper:()=>Fh,AttachedBindMode:()=>Fu,Audio:()=>Dc,AudioAnalyser:()=>dh,AudioContext:()=>Va,AudioListener:()=>hh,AudioLoader:()=>lh,AxesHelper:()=>Oh,BackSide:()=>rn,BasicDepthPacking:()=>sp,BasicShadowMap:()=>Jg,BatchedMesh:()=>qo,BezierInterpolant:()=>Mc,Bone:()=>Ts,BooleanKeyframeTrack:()=>Oi,Box2:()=>Fc,Box3:()=>cn,Box3Helper:()=>Nh,BoxGeometry:()=>Yn,BoxHelper:()=>Dh,BufferAttribute:()=>je,BufferGeometry:()=>We,BufferGeometryLoader:()=>Ic,ByteType:()=>ef,Cache:()=>yi,Camera:()=>Tr,CameraHelper:()=>Lh,CanvasTexture:()=>ba,CapsuleGeometry:()=>$o,CatmullRomCurve3:()=>As,CineonToneMapping:()=>$h,CircleGeometry:()=>mr,ClampToEdgeWrapping:()=>On,Clock:()=>yh,Color:()=>he,ColorKeyframeTrack:()=>Ba,ColorManagement:()=>gt,Compatibility:()=>B0,CompressedArrayTexture:()=>Ku,CompressedCubeTexture:()=>Qu,CompressedTexture:()=>pr,CompressedTextureLoader:()=>ih,ConeGeometry:()=>wa,ConstantAlphaFactor:()=>Jd,ConstantColorFactor:()=>Zd,Controls:()=>zh,CubeCamera:()=>wr,CubeDepthTexture:()=>Ta,CubeReflectionMapping:()=>ui,CubeRefractionMapping:()=>zi,CubeTexture:()=>ws,CubeTextureLoader:()=>sh,CubicBezierCurve:()=>Aa,CubicBezierCurve3:()=>jo,CubicInterpolant:()=>_c,CullFaceBack:()=>Vh,CullFaceFront:()=>Nd,CullFaceFrontBack:()=>$g,CullFaceNone:()=>Dd,Curve:()=>Zn,CurvePath:()=>tc,CustomBlending:()=>Oc,CustomToneMapping:()=>Jh,CylinderGeometry:()=>oi,Cylindrical:()=>Sh,Data3DTexture:()=>rr,DataArrayTexture:()=>sr,DataTexture:()=>Bn,DataTextureLoader:()=>rh,DataUtils:()=>kh,DecrementStencilOp:()=>m0,DecrementWrapStencilOp:()=>x0,DefaultLoadingManager:()=>_p,DepthFormat:()=>Mi,DepthStencilFormat:()=>Ti,DepthTexture:()=>Ni,DetachedBindMode:()=>ep,DirectionalLight:()=>Ls,DirectionalLightHelper:()=>Ph,DiscreteInterpolant:()=>yc,DodecahedronGeometry:()=>Jo,DoubleSide:()=>gn,DstAlphaFactor:()=>Vd,DstColorFactor:()=>Xd,DynamicCopyUsage:()=>L0,DynamicDrawUsage:()=>w0,DynamicReadUsage:()=>C0,EdgesGeometry:()=>Ko,EllipseCurve:()=>gr,EqualCompare:()=>lp,EqualDepth:()=>Bo,EqualStencilFunc:()=>M0,EquirectangularReflectionMapping:()=>Cr,EquirectangularRefractionMapping:()=>Ir,Euler:()=>ri,EventDispatcher:()=>qn,ExternalTexture:()=>Ea,ExtrudeGeometry:()=>rc,FileLoader:()=>ci,Float16BufferAttribute:()=>qu,Float32BufferAttribute:()=>Ie,FloatType:()=>Mn,Fog:()=>Wo,FogExp2:()=>cr,FramebufferTexture:()=>Ju,FrontSide:()=>rs,Frustum:()=>Di,FrustumArray:()=>Sa,GLBufferAttribute:()=>_h,GLSL1:()=>N0,GLSL3:()=>hf,GreaterCompare:()=>up,GreaterDepth:()=>ko,GreaterEqualCompare:()=>lf,GreaterEqualDepth:()=>zo,GreaterEqualStencilFunc:()=>E0,GreaterStencilFunc:()=>b0,GridHelper:()=>Ch,Group:()=>Yt,HTMLTexture:()=>ju,HalfFloatType:()=>Vn,HemisphereLight:()=>Sr,HemisphereLightHelper:()=>Rh,IcosahedronGeometry:()=>vr,ImageBitmapLoader:()=>ch,ImageLoader:()=>Ps,ImageUtils:()=>Vo,IncrementStencilOp:()=>p0,IncrementWrapStencilOp:()=>g0,InstancedBufferAttribute:()=>es,InstancedBufferGeometry:()=>Rc,InstancedInterleavedBuffer:()=>Cc,InstancedMesh:()=>dr,Int16BufferAttribute:()=>Wu,Int32BufferAttribute:()=>Xu,Int8BufferAttribute:()=>Hu,IntType:()=>Hc,InterleavedBuffer:()=>lr,InterleavedBufferAttribute:()=>Ss,Interpolant:()=>is,InterpolateBezier:()=>Ou,InterpolateDiscrete:()=>da,InterpolateLinear:()=>Go,InterpolateSmooth:()=>Io,InterpolationSamplingMode:()=>O0,InterpolationSamplingType:()=>F0,InvertStencilOp:()=>v0,KeepStencilOp:()=>Po,KeyframeTrack:()=>Hn,LOD:()=>Xo,LatheGeometry:()=>ac,Layers:()=>ar,LessCompare:()=>cp,LessDepth:()=>Oo,LessEqualCompare:()=>cf,LessEqualDepth:()=>nr,LessEqualStencilFunc:()=>S0,LessStencilFunc:()=>y0,Light:()=>bi,LightProbe:()=>wc,LightShadow:()=>br,Line:()=>Si,Line3:()=>Th,LineBasicMaterial:()=>pn,LineCurve:()=>Ra,LineCurve3:()=>ec,LineDashedMaterial:()=>vc,LineLoop:()=>Yo,LineSegments:()=>kn,LinearFilter:()=>Ot,LinearInterpolant:()=>Oa,LinearMipMapLinearFilter:()=>t0,LinearMipMapNearestFilter:()=>e0,LinearMipmapLinearFilter:()=>ki,LinearMipmapNearestFilter:()=>jh,LinearSRGBColorSpace:()=>ma,LinearToneMapping:()=>Yh,LinearTransfer:()=>ga,Loader:()=>bn,LoaderUtils:()=>Ga,LoadingManager:()=>ka,LoopOnce:()=>tp,LoopPingPong:()=>ip,LoopRepeat:()=>np,MOUSE:()=>Yg,Material:()=>sn,MaterialBlending:()=>Kg,MaterialLoader:()=>Ac,MathUtils:()=>Y0,Matrix2:()=>bh,Matrix3:()=>st,Matrix4:()=>it,MaxEquation:()=>zd,Mesh:()=>tt,MeshBasicMaterial:()=>Bt,MeshDepthMaterial:()=>Ua,MeshDistanceMaterial:()=>Fa,MeshLambertMaterial:()=>gc,MeshMatcapMaterial:()=>xc,MeshNormalMaterial:()=>mc,MeshPhongMaterial:()=>dc,MeshPhysicalMaterial:()=>Fi,MeshStandardMaterial:()=>Sn,MeshToonMaterial:()=>pc,MinEquation:()=>Bd,MirroredRepeatWrapping:()=>fa,MixOperation:()=>Qd,MultiplyBlending:()=>Xh,MultiplyOperation:()=>qa,NearestFilter:()=>Pt,NearestMipMapLinearFilter:()=>jg,NearestMipMapNearestFilter:()=>Qg,NearestMipmapLinearFilter:()=>kc,NearestMipmapNearestFilter:()=>Za,NeutralToneMapping:()=>Qh,NeverCompare:()=>op,NeverDepth:()=>Uo,NeverStencilFunc:()=>_0,NoBlending:()=>Ns,NoColorSpace:()=>Gi,NoNormalPacking:()=>l0,NoToneMapping:()=>jn,NormalAnimationBlendMode:()=>bl,NormalBlending:()=>Rr,NormalGAPacking:()=>h0,NormalRGPacking:()=>u0,NotEqualCompare:()=>hp,NotEqualDepth:()=>Ho,NotEqualStencilFunc:()=>T0,NumberKeyframeTrack:()=>yr,Object3D:()=>Tt,ObjectLoader:()=>oh,ObjectSpaceNormalMap:()=>rp,OctahedronGeometry:()=>Da,OneFactor:()=>Bc,OneMinusConstantAlphaFactor:()=>Kd,OneMinusConstantColorFactor:()=>$d,OneMinusDstAlphaFactor:()=>Wd,OneMinusDstColorFactor:()=>qd,OneMinusSrcAlphaFactor:()=>Xa,OneMinusSrcColorFactor:()=>Gd,OrthographicCamera:()=>ss,PCFShadowMap:()=>Ds,PCFSoftShadowMap:()=>Ud,PMREMGenerator:()=>Dr,Path:()=>Rs,PerspectiveCamera:()=>Jt,Plane:()=>ii,PlaneGeometry:()=>mn,PlaneHelper:()=>Uh,PointLight:()=>bc,PointLightHelper:()=>Ah,Points:()=>ai,PointsMaterial:()=>Es,PolarGridHelper:()=>Ih,PolyhedronGeometry:()=>ts,PositionalAudio:()=>fh,PropertyBinding:()=>At,PropertyMixer:()=>Nc,QuadraticBezierCurve:()=>Ca,QuadraticBezierCurve3:()=>Ia,Quaternion:()=>dn,QuaternionKeyframeTrack:()=>Mr,QuaternionLinearInterpolant:()=>Sc,R11_EAC_Format:()=>el,RED_GREEN_RGTC2_Format:()=>to,RED_RGTC1_Format:()=>yl,REVISION:()=>Ld,RG11_EAC_Format:()=>eo,RGBADepthPacking:()=>a0,RGBAFormat:()=>zn,RGBAIntegerFormat:()=>qc,RGBA_ASTC_10x10_Format:()=>pl,RGBA_ASTC_10x5_Format:()=>hl,RGBA_ASTC_10x6_Format:()=>fl,RGBA_ASTC_10x8_Format:()=>dl,RGBA_ASTC_12x10_Format:()=>ml,RGBA_ASTC_12x12_Format:()=>gl,RGBA_ASTC_4x4_Format:()=>il,RGBA_ASTC_5x4_Format:()=>sl,RGBA_ASTC_5x5_Format:()=>rl,RGBA_ASTC_6x5_Format:()=>al,RGBA_ASTC_6x6_Format:()=>ol,RGBA_ASTC_8x5_Format:()=>cl,RGBA_ASTC_8x6_Format:()=>ll,RGBA_ASTC_8x8_Format:()=>ul,RGBA_BPTC_Format:()=>xl,RGBA_ETC2_EAC_Format:()=>jc,RGBA_PVRTC_2BPPV1_Format:()=>Jc,RGBA_PVRTC_4BPPV1_Format:()=>$c,RGBA_S3TC_DXT1_Format:()=>Ka,RGBA_S3TC_DXT3_Format:()=>Qa,RGBA_S3TC_DXT5_Format:()=>ja,RGBDepthPacking:()=>o0,RGBFormat:()=>af,RGBIntegerFormat:()=>n0,RGB_BPTC_SIGNED_Format:()=>vl,RGB_BPTC_UNSIGNED_Format:()=>_l,RGB_ETC1_Format:()=>Kc,RGB_ETC2_Format:()=>Qc,RGB_PVRTC_2BPPV1_Format:()=>Zc,RGB_PVRTC_4BPPV1_Format:()=>Yc,RGB_S3TC_DXT1_Format:()=>Ja,RGDepthPacking:()=>c0,RGFormat:()=>as,RGIntegerFormat:()=>Xc,RawShaderMaterial:()=>Na,Ray:()=>ji,Raycaster:()=>Wa,RectAreaLight:()=>Ec,RedFormat:()=>Wc,RedIntegerFormat:()=>$a,ReinhardToneMapping:()=>Zh,RenderObjectRefreshType:()=>z0,RenderTarget:()=>_a,RenderTarget3D:()=>gh,RepeatWrapping:()=>ha,ReplaceStencilOp:()=>d0,ReverseSubtractEquation:()=>Od,RingGeometry:()=>oc,SIGNED_R11_EAC_Format:()=>tl,SIGNED_RED_GREEN_RGTC2_Format:()=>Sl,SIGNED_RED_RGTC1_Format:()=>Ml,SIGNED_RG11_EAC_Format:()=>nl,SRGBColorSpace:()=>_n,SRGBTransfer:()=>wt,Scene:()=>Li,ShaderChunk:()=>ct,ShaderLib:()=>Ei,ShaderMaterial:()=>Vt,ShadowMaterial:()=>fc,Shape:()=>Ui,ShapeGeometry:()=>_r,ShapePath:()=>Bh,ShapeUtils:()=>si,ShortType:()=>tf,Skeleton:()=>fr,SkeletonHelper:()=>wh,SkinnedMesh:()=>hr,Source:()=>Bu,Sphere:()=>tn,SphereGeometry:()=>ns,Spherical:()=>Mh,SphericalHarmonics3:()=>Ha,SplineCurve:()=>Pa,SpotLight:()=>Er,SpotLightHelper:()=>Eh,Sprite:()=>ur,SpriteMaterial:()=>bs,SrcAlphaFactor:()=>qh,SrcAlphaSaturateFactor:()=>Yd,SrcColorFactor:()=>Hd,StaticCopyUsage:()=>P0,StaticDrawUsage:()=>Tl,StaticReadUsage:()=>R0,StereoCamera:()=>uh,StreamCopyUsage:()=>D0,StreamDrawUsage:()=>A0,StreamReadUsage:()=>I0,StringKeyframeTrack:()=>Bi,SubtractEquation:()=>Fd,SubtractiveBlending:()=>Wh,TOUCH:()=>Zg,TangentSpaceNormalMap:()=>Hi,TetrahedronGeometry:()=>cc,Texture:()=>Zt,TextureLoader:()=>ah,TextureSource:()=>Qn,TextureUtils:()=>Hh,Timer:()=>Lc,TimestampQuery:()=>U0,TorusGeometry:()=>lc,TorusKnotGeometry:()=>uc,Triangle:()=>Ms,TriangleFanDrawMode:()=>r0,TriangleStripDrawMode:()=>s0,TrianglesDrawMode:()=>i0,TubeGeometry:()=>Cs,UVMapping:()=>zc,Uint16BufferAttribute:()=>ya,Uint32BufferAttribute:()=>Ma,Uint8BufferAttribute:()=>Gu,Uint8ClampedBufferAttribute:()=>Vu,Uniform:()=>xh,UniformsGroup:()=>vh,UniformsLib:()=>Re,UniformsUtils:()=>vp,UnsignedByteType:()=>Gn,UnsignedInt101111Type:()=>sf,UnsignedInt248Type:()=>Fs,UnsignedInt5999Type:()=>nf,UnsignedIntType:()=>ei,UnsignedShort4444Type:()=>Gc,UnsignedShort5551Type:()=>Vc,UnsignedShortType:()=>Pr,VSMShadowMap:()=>Ar,Vector2:()=>se,Vector3:()=>P,Vector4:()=>St,VectorKeyframeTrack:()=>za,VideoFrameTexture:()=>$u,VideoTexture:()=>Zo,WebGL3DRenderTarget:()=>ku,WebGLArrayRenderTarget:()=>zu,WebGLCoordinateSystem:()=>Xn,WebGLCubeRenderTarget:()=>io,WebGLRenderTarget:()=>nn,WebGLRenderer:()=>Rl,WebGLUtils:()=>Ux,WebGPUCoordinateSystem:()=>_s,WebXRController:()=>or,WireframeGeometry:()=>hc,WrapAroundEnding:()=>pa,ZeroCurvatureEnding:()=>xs,ZeroFactor:()=>kd,ZeroSlopeEnding:()=>vs,ZeroStencilOp:()=>f0,createCanvasElement:()=>fp,error:()=>ze,getConsoleFunction:()=>V0,log:()=>va,setConsoleFunction:()=>G0,warn:()=>Ee,warnOnce:()=>yn});var Ld="188",Yg={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Zg={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Dd=0,Vh=1,Nd=2,$g=3,Jg=0,Ds=1,Ud=2,Ar=3,rs=0,rn=1,gn=2,Ns=0,Rr=1,li=2,Wh=3,Xh=4,Oc=5,Kg=6,Us=100,Fd=101,Od=102,Bd=103,zd=104,kd=200,Bc=201,Hd=202,Gd=203,qh=204,Xa=205,Vd=206,Wd=207,Xd=208,qd=209,Yd=210,Zd=211,$d=212,Jd=213,Kd=214,Uo=0,Fo=1,Oo=2,nr=3,Bo=4,zo=5,ko=6,Ho=7,qa=0,Qd=1,jd=2,jn=0,Yh=1,Zh=2,$h=3,Ya=4,Jh=5,Kh=6,Qh=7,Fu="attached",ep="detached",zc=300,ui=301,zi=302,Cr=303,Ir=304,ha=1e3,On=1001,fa=1002,Pt=1003,Za=1004,Qg=1004,kc=1005,jg=1005,Ot=1006,jh=1007,e0=1007,ki=1008,t0=1008,Gn=1009,ef=1010,tf=1011,Pr=1012,Hc=1013,ei=1014,Mn=1015,Vn=1016,Gc=1017,Vc=1018,Fs=1020,nf=35902,sf=35899,rf=1021,af=1022,zn=1023,Mi=1026,Ti=1027,Wc=1028,$a=1029,as=1030,Xc=1031,n0=1032,qc=1033,Ja=33776,Ka=33777,Qa=33778,ja=33779,Yc=35840,Zc=35841,$c=35842,Jc=35843,Kc=36196,Qc=37492,jc=37496,el=37488,tl=37489,eo=37490,nl=37491,il=37808,sl=37809,rl=37810,al=37811,ol=37812,cl=37813,ll=37814,ul=37815,hl=37816,fl=37817,dl=37818,pl=37819,ml=37820,gl=37821,xl=36492,vl=36494,_l=36495,yl=36283,Ml=36284,to=36285,Sl=36286,tp=2200,np=2201,ip=2202,da=2300,Go=2301,Io=2302,Ou=2303,xs=2400,vs=2401,pa=2402,bl=2500,of=2501,i0=0,s0=1,r0=2,sp=3200,a0=3201,o0=3202,c0=3203,Hi=0,rp=1,Gi="",_n="srgb",ma="srgb-linear",ga="linear",wt="srgb",l0="",u0="rg",h0="ga",f0=0,Po=7680,d0=7681,p0=7682,m0=7683,g0=34055,x0=34056,v0=5386,_0=512,y0=513,M0=514,S0=515,b0=516,T0=517,E0=518,ap=519,op=512,cp=513,lp=514,cf=515,up=516,hp=517,lf=518,uf=519,Tl=35044,w0=35048,A0=35040,R0=35045,C0=35049,I0=35041,P0=35046,L0=35050,D0=35042,N0="100",hf="300 es",Xn=2e3,_s=2001,U0={COMPUTE:"compute",RENDER:"render"},F0={PERSPECTIVE:"perspective",LINEAR:"linear",FLAT:"flat"},O0={NORMAL:"normal",CENTROID:"centroid",SAMPLE:"sample",FIRST:"first",EITHER:"either"},B0={TEXTURE_COMPARE:"depthTextureCompare"},z0={NONE:0,SHARED:1,FULL:2};function Hv(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Rm(i,e){let t=i.length;for(i.push(e);t>0;){let n=t-1>>1;if(i[n]<=e)break;i[t]=i[n],t=n}i[t]=e}function Cm(i){let e=i[0],t=i.pop(),n=i.length;if(n===0)return e;let s=0,r;for(;(r=2*s+1)<n&&(r+1<n&&i[r+1]<i[r]&&r++,!(i[r]>=t));)i[s]=i[r],s=r;return i[s]=t,e}var k0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(k0.Float16Array=Float16Array);function ca(i,e){return new k0[i](e)}function H0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function xa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function fp(){let i=xa("canvas");return i.style.display="block",i}var Im={},ys=null;function G0(i){ys=i}function V0(){return ys}function va(...i){let e="THREE."+i.shift();ys?ys("log",e,...i):console.log(e,...i)}function W0(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ee(...i){i=W0(i);let e="THREE."+i.shift();if(ys)ys("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ze(...i){i=W0(i);let e="THREE."+i.shift();if(ys)ys("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function yn(...i){let e=i.join(" ");e in Im||(Im[e]=!0,Ee(...i))}function X0(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var q0={[Uo]:Uo,[Oo]:ko,[Bo]:Bo,[nr]:zo,[Fo]:Fo,[ko]:Oo,[Ho]:Ho,[zo]:nr},qn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Pm=1234567,tr=Math.PI/180,ir=180/Math.PI;function hi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Cn[i&255]+Cn[i>>8&255]+Cn[i>>16&255]+Cn[i>>24&255]+"-"+Cn[e&255]+Cn[e>>8&255]+"-"+Cn[e>>16&15|64]+Cn[e>>24&255]+"-"+Cn[t&63|128]+Cn[t>>8&255]+"-"+Cn[t>>16&255]+Cn[t>>24&255]+Cn[n&255]+Cn[n>>8&255]+Cn[n>>16&255]+Cn[n>>24&255]).toLowerCase()}function Ke(i,e,t){return Math.max(e,Math.min(t,i))}function dp(i,e){return(i%e+e)%e}function Gv(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Vv(i,e,t){return i!==e?(t-i)/(e-i):0}function Lo(i,e,t){return(1-t)*i+t*e}function Wv(i,e,t,n){return Lo(i,e,1-Math.exp(-t*n))}function Xv(i,e=1){return e-Math.abs(dp(i,e*2)-e)}function qv(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Yv(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Zv(i,e){return i+Math.floor(Math.random()*(e-i+1))}function $v(i,e){return i+Math.random()*(e-i)}function Jv(i){return i*(.5-Math.random())}function Kv(i){i!==void 0&&(Pm=i);let e=Pm+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Qv(i){return i*tr}function jv(i){return i*ir}function e_(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function t_(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function El(i){return Math.pow(2,Math.floor(Math.log2(i)))}function n_(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),u=a((e+n)/2),f=r((e-n)/2),h=a((e-n)/2),d=r((n-e)/2),p=a((n-e)/2);switch(s){case"XYX":i.set(o*u,c*f,c*h,o*l);break;case"YZY":i.set(c*h,o*u,c*f,o*l);break;case"ZXZ":i.set(c*f,c*h,o*u,o*l);break;case"XZX":i.set(o*u,c*p,c*d,o*l);break;case"YXY":i.set(c*d,o*u,c*p,o*l);break;case"ZYZ":i.set(c*p,c*d,o*u,o*l);break;default:Ee("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ff(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function pp(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=ff(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function mp(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=ff(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Y0={DEG2RAD:tr,RAD2DEG:ir,generateUUID:hi,clamp:Ke,euclideanModulo:dp,mapLinear:Gv,inverseLerp:Vv,lerp:Lo,damp:Wv,pingpong:Xv,smoothstep:qv,smootherstep:Yv,randInt:Zv,randFloat:$v,randFloatSpread:Jv,seededRandom:Kv,degToRad:Qv,radToDeg:jv,isPowerOfTwo:e_,ceilPowerOfTwo:t_,floorPowerOfTwo:El,setQuaternionFromProperEuler:n_,normalize:mp,denormalize:pp},Sp=class Sp{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ke(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Sp.prototype.isVector2=!0;var se=Sp,dn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],u=n[s+2],f=n[s+3],h=r[a+0],d=r[a+1],p=r[a+2],v=r[a+3];if(f!==v||c!==h||l!==d||u!==p){let g=c*h+l*d+u*p+f*v;g<0&&(h=-h,d=-d,p=-p,v=-v,g=-g);let m=1-o;if(g<.9995){let _=Math.acos(g),b=Math.sin(_);m=Math.sin(m*_)/b,o=Math.sin(o*_)/b,c=c*m+h*o,l=l*m+d*o,u=u*m+p*o,f=f*m+v*o}else{c=c*m+h*o,l=l*m+d*o,u=u*m+p*o,f=f*m+v*o;let _=1/Math.sqrt(c*c+l*l+u*u+f*f);c*=_,l*=_,u*=_,f*=_}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],u=n[s+3],f=r[a],h=r[a+1],d=r[a+2],p=r[a+3];return e[t]=o*p+u*f+c*d-l*h,e[t+1]=c*p+u*h+l*f-o*d,e[t+2]=l*p+u*d+o*h-c*f,e[t+3]=u*p-o*f-c*h-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),u=o(s/2),f=o(r/2),h=c(n/2),d=c(s/2),p=c(r/2);switch(a){case"XYZ":this._x=h*u*f+l*d*p,this._y=l*d*f-h*u*p,this._z=l*u*p+h*d*f,this._w=l*u*f-h*d*p;break;case"YXZ":this._x=h*u*f+l*d*p,this._y=l*d*f-h*u*p,this._z=l*u*p-h*d*f,this._w=l*u*f+h*d*p;break;case"ZXY":this._x=h*u*f-l*d*p,this._y=l*d*f+h*u*p,this._z=l*u*p+h*d*f,this._w=l*u*f-h*d*p;break;case"ZYX":this._x=h*u*f-l*d*p,this._y=l*d*f+h*u*p,this._z=l*u*p-h*d*f,this._w=l*u*f+h*d*p;break;case"YZX":this._x=h*u*f+l*d*p,this._y=l*d*f+h*u*p,this._z=l*u*p-h*d*f,this._w=l*u*f-h*d*p;break;case"XZY":this._x=h*u*f-l*d*p,this._y=l*d*f-h*u*p,this._z=l*u*p+h*d*f,this._w=l*u*f+h*d*p;break;default:Ee("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],f=t[10],h=n+o+f;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(n>o&&n>f){let d=2*Math.sqrt(1+n-o-f);this._w=(u-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(o>f){let d=2*Math.sqrt(1+o-n-f);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+f-n-o);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ke(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+a*o+s*l-r*c,this._y=s*u+a*c+r*o-n*l,this._z=r*u+a*l+n*c-s*o,this._w=a*u-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},bp=class bp{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Lm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Lm.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),u=2*(o*t-r*s),f=2*(r*n-a*t);return this.x=t+c*l+a*f-o*u,this.y=n+c*u+o*l-r*f,this.z=s+c*f+r*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ff.copy(this).projectOnVector(e),this.sub(Ff)}reflect(e){return this.sub(Ff.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ke(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};bp.prototype.isVector3=!0;var P=bp,Ff=new P,Lm=new dn,Tp=class Tp{constructor(e,t,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],u=n[4],f=n[7],h=n[2],d=n[5],p=n[8],v=s[0],g=s[3],m=s[6],_=s[1],b=s[4],y=s[7],E=s[2],M=s[5],x=s[8];return r[0]=a*v+o*_+c*E,r[3]=a*g+o*b+c*M,r[6]=a*m+o*y+c*x,r[1]=l*v+u*_+f*E,r[4]=l*g+u*b+f*M,r[7]=l*m+u*y+f*x,r[2]=h*v+d*_+p*E,r[5]=h*g+d*b+p*M,r[8]=h*m+d*y+p*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-n*r*u+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],f=u*a-o*l,h=o*c-u*r,d=l*r-a*c,p=t*f+n*h+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return e[0]=f*v,e[1]=(s*l-u*n)*v,e[2]=(o*n-s*a)*v,e[3]=h*v,e[4]=(u*t-s*c)*v,e[5]=(s*r-o*t)*v,e[6]=d*v,e[7]=(n*c-l*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return yn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Of.makeScale(e,t)),this}rotate(e){return yn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Of.makeRotation(-e)),this}translate(e,t){return yn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Of.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Tp.prototype.isMatrix3=!0;var st=Tp,Of=new st,Dm=new st().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Nm=new st().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function i_(){let i={enabled:!0,workingColorSpace:ma,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===wt&&(s.r=Qi(s.r),s.g=Qi(s.g),s.b=Qi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===wt&&(s.r=ua(s.r),s.g=ua(s.g),s.b=ua(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Gi?ga:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ma]:{primaries:e,whitePoint:n,transfer:ga,toXYZ:Dm,fromXYZ:Nm,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:_n},outputColorSpaceConfig:{drawingBufferColorSpace:_n}},[_n]:{primaries:e,whitePoint:n,transfer:wt,toXYZ:Dm,fromXYZ:Nm,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:_n}}}),i}var gt=i_();function Qi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ua(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Gr,Vo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Gr===void 0&&(Gr=xa("canvas")),Gr.width=e.width,Gr.height=e.height;let s=Gr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Gr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=xa("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Qi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Qi(t[n]/255)*255):t[n]=Qi(t[n]);return{data:t,width:e.width,height:e.height}}else return Ee("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},s_=0,Qn=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:s_++}),this.uuid=hi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Bf(s[a].image)):r.push(Bf(s[a]))}else r=Bf(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Bf(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Vo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ee("Texture: Unable to serialize Texture."),{})}var Bu=class extends Qn{constructor(e=null){yn('Source: "Source" has been renamed to "TextureSource". Please update your code to use "THREE.TextureSource" instead.'),super(e),this.isSource=!0}},r_=0,zf=new P,Zt=class i extends qn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=On,s=On,r=Ot,a=ki,o=zn,c=Gn,l=i.DEFAULT_ANISOTROPY,u=Gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:r_++}),this.uuid=hi(),this.name="",this.source=new Qn(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new se(0,0),this.repeat=new se(1,1),this.center=new se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(zf).x}get height(){return this.source.getSize(zf).y}get depth(){return this.source.getSize(zf).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ee(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ee(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==zc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ha:e.x=e.x-Math.floor(e.x);break;case On:e.x=e.x<0?0:1;break;case fa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ha:e.y=e.y-Math.floor(e.y);break;case On:e.y=e.y<0?0:1;break;case fa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Zt.DEFAULT_IMAGE=null;Zt.DEFAULT_MAPPING=zc;Zt.DEFAULT_ANISOTROPY=1;var Ep=class Ep{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Ke(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],u=c[4],f=c[8],h=c[1],d=c[5],p=c[9],v=c[2],g=c[6],m=c[10];if(Math.abs(u-h)<.01&&Math.abs(f-v)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+v)<.1&&Math.abs(p+g)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(l+1)/2,y=(d+1)/2,E=(m+1)/2,M=(u+h)/4,x=(f+v)/4,T=(p+g)/4;return b>y&&b>E?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=M/n,r=x/n):y>E?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=M/s,r=T/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=x/r,s=T/r),this.set(n,s,r,t),this}let _=Math.sqrt((g-p)*(g-p)+(f-v)*(f-v)+(h-u)*(h-u));return Math.abs(_)<.001&&(_=1),this.x=(g-p)/_,this.y=(f-v)/_,this.z=(h-u)/_,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this.w=Ke(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this.w=Ke(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Ep.prototype.isVector4=!0;var St=Ep,_a=class extends qn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ot,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new St(0,0,e,t),this.scissorTest=!1,this.viewport=new St(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Zt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Ot,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=e,c.height=t,c.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Qn(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},nn=class extends _a{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},sr=class extends Zt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Pt,this.minFilter=Pt,this.wrapR=On,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},zu=class extends nn{constructor(e=1,t=1,n=1,s={}){super(e,t,s),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new sr(null,e,t,n),this._setTextureOptions(s),this.texture.isRenderTargetTexture=!0}},rr=class extends Zt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Pt,this.minFilter=Pt,this.wrapR=On,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},ku=class extends nn{constructor(e=1,t=1,n=1,s={}){super(e,t,s),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new rr(null,e,t,n),this._setTextureOptions(s),this.texture.isRenderTargetTexture=!0}},Gh=class Gh{constructor(e,t,n,s,r,a,o,c,l,u,f,h,d,p,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,u,f,h,d,p,v,g)}set(e,t,n,s,r,a,o,c,l,u,f,h,d,p,v,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=c,m[2]=l,m[6]=u,m[10]=f,m[14]=h,m[3]=d,m[7]=p,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Gh().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Vr.setFromMatrixColumn(e,0).length(),r=1/Vr.setFromMatrixColumn(e,1).length(),a=1/Vr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let h=a*u,d=a*f,p=o*u,v=o*f;t[0]=c*u,t[4]=-c*f,t[8]=l,t[1]=d+p*l,t[5]=h-v*l,t[9]=-o*c,t[2]=v-h*l,t[6]=p+d*l,t[10]=a*c}else if(e.order==="YXZ"){let h=c*u,d=c*f,p=l*u,v=l*f;t[0]=h+v*o,t[4]=p*o-d,t[8]=a*l,t[1]=a*f,t[5]=a*u,t[9]=-o,t[2]=d*o-p,t[6]=v+h*o,t[10]=a*c}else if(e.order==="ZXY"){let h=c*u,d=c*f,p=l*u,v=l*f;t[0]=h-v*o,t[4]=-a*f,t[8]=p+d*o,t[1]=d+p*o,t[5]=a*u,t[9]=v-h*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let h=a*u,d=a*f,p=o*u,v=o*f;t[0]=c*u,t[4]=p*l-d,t[8]=h*l+v,t[1]=c*f,t[5]=v*l+h,t[9]=d*l-p,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let h=a*c,d=a*l,p=o*c,v=o*l;t[0]=c*u,t[4]=v-h*f,t[8]=p*f+d,t[1]=f,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=d*f+p,t[10]=h-v*f}else if(e.order==="XZY"){let h=a*c,d=a*l,p=o*c,v=o*l;t[0]=c*u,t[4]=-f,t[8]=l*u,t[1]=h*f+v,t[5]=a*u,t[9]=d*f-p,t[2]=p*f-d,t[6]=o*u,t[10]=v*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(a_,e,o_)}lookAt(e,t,n){let s=this.elements;return Jn.subVectors(e,t),Jn.lengthSq()===0&&(Jn.z=1),Jn.normalize(),fs.crossVectors(n,Jn),fs.lengthSq()===0&&(Math.abs(n.z)===1?Jn.x+=1e-4:Jn.z+=1e-4,Jn.normalize(),fs.crossVectors(n,Jn)),fs.normalize(),Gl.crossVectors(Jn,fs),s[0]=fs.x,s[4]=Gl.x,s[8]=Jn.x,s[1]=fs.y,s[5]=Gl.y,s[9]=Jn.y,s[2]=fs.z,s[6]=Gl.z,s[10]=Jn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],u=n[1],f=n[5],h=n[9],d=n[13],p=n[2],v=n[6],g=n[10],m=n[14],_=n[3],b=n[7],y=n[11],E=n[15],M=s[0],x=s[4],T=s[8],I=s[12],R=s[1],L=s[5],D=s[9],U=s[13],z=s[2],N=s[6],B=s[10],V=s[14],J=s[3],W=s[7],K=s[11],ne=s[15];return r[0]=a*M+o*R+c*z+l*J,r[4]=a*x+o*L+c*N+l*W,r[8]=a*T+o*D+c*B+l*K,r[12]=a*I+o*U+c*V+l*ne,r[1]=u*M+f*R+h*z+d*J,r[5]=u*x+f*L+h*N+d*W,r[9]=u*T+f*D+h*B+d*K,r[13]=u*I+f*U+h*V+d*ne,r[2]=p*M+v*R+g*z+m*J,r[6]=p*x+v*L+g*N+m*W,r[10]=p*T+v*D+g*B+m*K,r[14]=p*I+v*U+g*V+m*ne,r[3]=_*M+b*R+y*z+E*J,r[7]=_*x+b*L+y*N+E*W,r[11]=_*T+b*D+y*B+E*K,r[15]=_*I+b*U+y*V+E*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],f=e[6],h=e[10],d=e[14],p=e[3],v=e[7],g=e[11],m=e[15],_=c*d-l*h,b=o*d-l*f,y=o*h-c*f,E=a*d-l*u,M=a*h-c*u,x=a*f-o*u;return t*(v*_-g*b+m*y)-n*(p*_-g*E+m*M)+s*(p*b-v*E+m*x)-r*(p*y-v*M+g*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],u=e[10];return t*(a*u-o*l)-n*(r*u-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],f=e[9],h=e[10],d=e[11],p=e[12],v=e[13],g=e[14],m=e[15],_=t*o-n*a,b=t*c-s*a,y=t*l-r*a,E=n*c-s*o,M=n*l-r*o,x=s*l-r*c,T=u*v-f*p,I=u*g-h*p,R=u*m-d*p,L=f*g-h*v,D=f*m-d*v,U=h*m-d*g,z=_*U-b*D+y*L+E*R-M*I+x*T;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/z;return e[0]=(o*U-c*D+l*L)*N,e[1]=(s*D-n*U-r*L)*N,e[2]=(v*x-g*M+m*E)*N,e[3]=(h*M-f*x-d*E)*N,e[4]=(c*R-a*U-l*I)*N,e[5]=(t*U-s*R+r*I)*N,e[6]=(g*y-p*x-m*b)*N,e[7]=(u*x-h*y+d*b)*N,e[8]=(a*D-o*R+l*T)*N,e[9]=(n*R-t*D-r*T)*N,e[10]=(p*M-v*y+m*_)*N,e[11]=(f*y-u*M-d*_)*N,e[12]=(o*I-a*L-c*T)*N,e[13]=(t*L-n*I+s*T)*N,e[14]=(v*b-p*E-g*_)*N,e[15]=(u*E-f*b+h*_)*N,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,u=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,u*o+n,u*c-s*a,0,l*c-s*o,u*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,u=a+a,f=o+o,h=r*l,d=r*u,p=r*f,v=a*u,g=a*f,m=o*f,_=c*l,b=c*u,y=c*f,E=n.x,M=n.y,x=n.z;return s[0]=(1-(v+m))*E,s[1]=(d+y)*E,s[2]=(p-b)*E,s[3]=0,s[4]=(d-y)*M,s[5]=(1-(h+m))*M,s[6]=(g+_)*M,s[7]=0,s[8]=(p+b)*x,s[9]=(g-_)*x,s[10]=(1-(h+v))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Vr.set(s[0],s[1],s[2]).length(),o=Vr.set(s[4],s[5],s[6]).length(),c=Vr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),mi.copy(this);let l=1/a,u=1/o,f=1/c;return mi.elements[0]*=l,mi.elements[1]*=l,mi.elements[2]*=l,mi.elements[4]*=u,mi.elements[5]*=u,mi.elements[6]*=u,mi.elements[8]*=f,mi.elements[9]*=f,mi.elements[10]*=f,t.setFromRotationMatrix(mi),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,r,a,o=Xn,c=!1){let l=this.elements,u=2*r/(t-e),f=2*r/(n-s),h=(t+e)/(t-e),d=(n+s)/(n-s),p,v;if(c)p=r/(a-r),v=a*r/(a-r);else if(o===Xn)p=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===_s)p=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=f,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Xn,c=!1){let l=this.elements,u=2/(t-e),f=2/(n-s),h=-(t+e)/(t-e),d=-(n+s)/(n-s),p,v;if(c)p=1/(a-r),v=a/(a-r);else if(o===Xn)p=-2/(a-r),v=-(a+r)/(a-r);else if(o===_s)p=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=f,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Gh.prototype.isMatrix4=!0;var it=Gh,Vr=new P,mi=new it,a_=new P(0,0,0),o_=new P(1,1,1),fs=new P,Gl=new P,Jn=new P,Um=new it,Fm=new dn,ri=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],u=s[9],f=s[2],h=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ke(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ke(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ke(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Ke(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:Ee("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Um.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Um,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Fm.setFromEuler(this),this.setFromQuaternion(Fm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ri.DEFAULT_ORDER="XYZ";var ar=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},c_=0,Om=new P,Wr=new dn,Xi=new it,Vl=new P,xo=new P,l_=new P,u_=new dn,Bm=new P(1,0,0),zm=new P(0,1,0),km=new P(0,0,1),Hm={type:"added"},h_={type:"removed"},Xr={type:"childadded",child:null},kf={type:"childremoved",child:null},Hf=!0,Gf=!0,Tt=class i extends qn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:c_++}),this.uuid=hi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new P,t=new ri,n=new dn,s=new P(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new it},normalMatrix:{value:new st}}),this.matrix=new it,this.matrixWorld=new it,this.matrixAutoUpdate=Hf,this.matrixWorldAutoUpdate=Gf,this.matrixWorldNeedsUpdate=!1,this.layers=new ar,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Wr.setFromAxisAngle(e,t),this.quaternion.multiply(Wr),this}rotateOnWorldAxis(e,t){return Wr.setFromAxisAngle(e,t),this.quaternion.premultiply(Wr),this}rotateX(e){return this.rotateOnAxis(Bm,e)}rotateY(e){return this.rotateOnAxis(zm,e)}rotateZ(e){return this.rotateOnAxis(km,e)}translateOnAxis(e,t){return Om.copy(e).applyQuaternion(this.quaternion),this.position.add(Om.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Bm,e)}translateY(e){return this.translateOnAxis(zm,e)}translateZ(e){return this.translateOnAxis(km,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Xi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Vl.copy(e):Vl.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),xo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xi.lookAt(xo,Vl,this.up):Xi.lookAt(Vl,xo,this.up),this.quaternion.setFromRotationMatrix(Xi),s&&(Xi.extractRotation(s.matrixWorld),Wr.setFromRotationMatrix(Xi),this.quaternion.premultiply(Wr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ze("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Hm),Xr.child=e,this.dispatchEvent(Xr),Xr.child=null):ze("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(h_),kf.child=e,this.dispatchEvent(kf),kf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Xi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Xi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Xi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Hm),Xr.child=e,this.dispatchEvent(Xr),Xr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xo,e,l_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xo,u_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let f=c[l];r(e.shapes,f)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),f=a(e.shapes),h=a(e.skeletons),d=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return yn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Hf}static set DEFAULT_MATRIX_AUTO_UPDATE(e){yn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Hf=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return yn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Gf}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){yn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Gf=e}};Tt.DEFAULT_UP=new P(0,1,0);var Yt=class extends Tt{constructor(){super(),this.isGroup=!0,this.type="Group"}},f_={type:"move"},or=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Yt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Yt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Yt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let v of e.hand.values()){let g=t.getJointPose(v,n),m=this._getHandJoint(l,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,p=.005;l.inputState.pinching&&h>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(f_)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Yt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Z0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gi={h:0,s:0,l:0},Ws={h:0,s:0,l:0};function Vf(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var he=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=_n){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,gt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=gt.workingColorSpace){return this.r=e,this.g=t,this.b=n,gt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=gt.workingColorSpace){if(e=dp(e,1),t=Ke(t,0,1),n=Ke(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Vf(a,r,e+1/3),this.g=Vf(a,r,e),this.b=Vf(a,r,e-1/3)}return gt.colorSpaceToWorking(this,s),this}setStyle(e,t=_n){function n(r){r!==void 0&&parseFloat(r)<1&&Ee("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ee("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ee("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=_n){let n=Z0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ee("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Qi(e.r),this.g=Qi(e.g),this.b=Qi(e.b),this}copyLinearToSRGB(e){return this.r=ua(e.r),this.g=ua(e.g),this.b=ua(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=_n){return gt.workingToColorSpace(In.copy(this),e),Math.round(Ke(In.r*255,0,255))*65536+Math.round(Ke(In.g*255,0,255))*256+Math.round(Ke(In.b*255,0,255))}getHexString(e=_n){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=gt.workingColorSpace){gt.workingToColorSpace(In.copy(this),t);let n=In.r,s=In.g,r=In.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let f=a-o;switch(l=u<=.5?f/(a+o):f/(2-a-o),a){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=gt.workingColorSpace){return gt.workingToColorSpace(In.copy(this),t),e.r=In.r,e.g=In.g,e.b=In.b,e}getStyle(e=_n){gt.workingToColorSpace(In.copy(this),e);let t=In.r,n=In.g,s=In.b;return e!==_n?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(gi),this.setHSL(gi.h+e,gi.s+t,gi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(gi),e.getHSL(Ws),gi.s===0&&(gi.h=Ws.h),Ws.s===0&&(Ws.h=gi.h);let n=Lo(gi.h,Ws.h,t),s=Lo(gi.s,Ws.s,t),r=Lo(gi.l,Ws.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},In=new he;he.NAMES=Z0;var cr=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new he(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Wo=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new he(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Li=class extends Tt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ri,this.environmentIntensity=1,this.environmentRotation=new ri,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},xi=new P,qi=new P,Wf=new P,Yi=new P,qr=new P,Yr=new P,Gm=new P,Xf=new P,qf=new P,Yf=new P,Zf=new St,$f=new St,Jf=new St,Ms=class i{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),xi.subVectors(e,t),s.cross(xi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){xi.subVectors(s,t),qi.subVectors(n,t),Wf.subVectors(e,t);let a=xi.dot(xi),o=xi.dot(qi),c=xi.dot(Wf),l=qi.dot(qi),u=qi.dot(Wf),f=a*l-o*o;if(f===0)return r.set(0,0,0),null;let h=1/f,d=(l*c-o*u)*h,p=(a*u-o*c)*h;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Yi)===null?!1:Yi.x>=0&&Yi.y>=0&&Yi.x+Yi.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,Yi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Yi.x),c.addScaledVector(a,Yi.y),c.addScaledVector(o,Yi.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return Zf.setScalar(0),$f.setScalar(0),Jf.setScalar(0),Zf.fromBufferAttribute(e,t),$f.fromBufferAttribute(e,n),Jf.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Zf,r.x),a.addScaledVector($f,r.y),a.addScaledVector(Jf,r.z),a}static isFrontFacing(e,t,n,s){return xi.subVectors(n,t),qi.subVectors(e,t),xi.cross(qi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return xi.subVectors(this.c,this.b),qi.subVectors(this.a,this.b),xi.cross(qi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;qr.subVectors(s,n),Yr.subVectors(r,n),Xf.subVectors(e,n);let c=qr.dot(Xf),l=Yr.dot(Xf);if(c<=0&&l<=0)return t.copy(n);qf.subVectors(e,s);let u=qr.dot(qf),f=Yr.dot(qf);if(u>=0&&f<=u)return t.copy(s);let h=c*f-u*l;if(h<=0&&c>=0&&u<=0&&c-u>0)return a=c/(c-u),t.copy(n).addScaledVector(qr,a);Yf.subVectors(e,r);let d=qr.dot(Yf),p=Yr.dot(Yf);if(p>=0&&d<=p)return t.copy(r);let v=d*l-c*p;if(v<=0&&l>=0&&p<=0)return o=l/(l-p),t.copy(n).addScaledVector(Yr,o);let g=u*p-d*f;if(g<=0&&f-u>=0&&d-p>=0)return Gm.subVectors(r,s),o=(f-u)/(f-u+(d-p)),t.copy(s).addScaledVector(Gm,o);let m=1/(g+v+h);return a=v*m,o=h*m,t.copy(n).addScaledVector(qr,a).addScaledVector(Yr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},cn=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(vi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(vi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=vi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,vi):vi.fromBufferAttribute(r,a),vi.applyMatrix4(e.matrixWorld),this.expandByPoint(vi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Wl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Wl.copy(n.boundingBox)),Wl.applyMatrix4(e.matrixWorld),this.union(Wl)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,vi),vi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(vo),Xl.subVectors(this.max,vo),Zr.subVectors(e.a,vo),$r.subVectors(e.b,vo),Jr.subVectors(e.c,vo),!Kf(d_,Zr,$r,Jr,Xl)))return!1;ds.subVectors($r,Zr),ps.subVectors(Jr,$r),Xs.subVectors(Zr,Jr);let t=[0,-ds.z,ds.y,0,-ps.z,ps.y,0,-Xs.z,Xs.y,ds.z,0,-ds.x,ps.z,0,-ps.x,Xs.z,0,-Xs.x,-ds.y,ds.x,0,-ps.y,ps.x,0,-Xs.y,Xs.x,0];return Kf(t,Zr,$r,Jr,Xl)?(ql.crossVectors(ds,ps),t=[ql.x,ql.y,ql.z],Kf(t,Zr,$r,Jr,Xl)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,vi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(vi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Zi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Zi=[new P,new P,new P,new P,new P,new P,new P,new P],vi=new P,Wl=new cn,Zr=new P,$r=new P,Jr=new P,ds=new P,ps=new P,Xs=new P,vo=new P,Xl=new P,ql=new P,qs=new P,d_=[1,0,0,0,1,0,0,0,1];function Kf(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){qs.fromArray(i,r);let o=s.x*Math.abs(qs.x)+s.y*Math.abs(qs.y)+s.z*Math.abs(qs.z),c=e.dot(qs),l=t.dot(qs),u=n.dot(qs);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var en=new P,Yl=new se,p_=0,je=class extends qn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:p_++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Tl,this.updateRanges=[],this.gpuType=Mn,this.version=0,this._normalizationScale=e!==void 0?ff(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Yl.fromBufferAttribute(this,t),Yl.applyMatrix3(e),this.setXY(t,Yl.x,Yl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyMatrix3(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyMatrix4(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyNormalMatrix(e),this.setXYZ(t,en.x,en.y,en.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.transformDirection(e),this.setXYZ(t,en.x,en.y,en.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):pp(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):mp(e,this.array)}},Hu=class extends je{constructor(e,t,n){super(new Int8Array(e),t,n)}},Gu=class extends je{constructor(e,t,n){super(new Uint8Array(e),t,n)}},Vu=class extends je{constructor(e,t,n){super(new Uint8ClampedArray(e),t,n)}},Wu=class extends je{constructor(e,t,n){super(new Int16Array(e),t,n)}},ya=class extends je{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Xu=class extends je{constructor(e,t,n){super(new Int32Array(e),t,n)}},Ma=class extends je{constructor(e,t,n){super(new Uint32Array(e),t,n)}},qu=class extends je{constructor(e,t,n){typeof Float16Array<"u"?super(new Float16Array(e),t,n):(yn("Float16BufferAttribute: Float16Array is not supported. Falling back to Float32Array."),super(new Float32Array(e),t,n)),this.isFloat16BufferAttribute=!0}},Ie=class extends je{constructor(e,t,n){super(new Float32Array(e),t,n)}},m_=new cn,_o=new P,Qf=new P,tn=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):m_.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;_o.subVectors(e,this.center);let t=_o.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(_o,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Qf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(_o.copy(e.center).add(Qf)),this.expandByPoint(_o.copy(e.center).sub(Qf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},g_=0,ni=new it,jf=new Tt,Kr=new P,Kn=new cn,yo=new cn,Ri=new P,Zl=new P,$l=new P,We=class i extends qn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:g_++}),this.uuid=hi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Hv(e)?Ma:ya)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new st().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ni.makeRotationFromQuaternion(e),this.applyMatrix4(ni),this}rotateX(e){return ni.makeRotationX(e),this.applyMatrix4(ni),this}rotateY(e){return ni.makeRotationY(e),this.applyMatrix4(ni),this}rotateZ(e){return ni.makeRotationZ(e),this.applyMatrix4(ni),this}translate(e,t,n){return ni.makeTranslation(e,t,n),this.applyMatrix4(ni),this}scale(e,t,n){return ni.makeScale(e,t,n),this.applyMatrix4(ni),this}lookAt(e){return jf.lookAt(e),jf.updateMatrix(),this.applyMatrix4(jf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Kr).negate(),this.translate(Kr.x,Kr.y,Kr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ie(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ee("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new cn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Kn.setFromBufferAttribute(r),this.morphTargetsRelative?(Zl.addVectors(this.boundingBox.min,Kn.min),$l.addVectors(this.boundingBox.max,Kn.max),this.boundingBox.expandByPoint(Zl),this.boundingBox.expandByPoint($l)):(this.boundingBox.expandByPoint(Kn.min),this.boundingBox.expandByPoint(Kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new tn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let n=this.boundingSphere.center;if(Kn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];yo.setFromBufferAttribute(o),this.morphTargetsRelative?(Zl.addVectors(Kn.min,yo.min),$l.addVectors(Kn.max,yo.max),Kn.expandByPoint(Zl),Kn.expandByPoint($l)):(Kn.expandByPoint(yo.min),Kn.expandByPoint(yo.max))}Kn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Ri.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ri));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)Ri.fromBufferAttribute(o,l),c&&(Kr.fromBufferAttribute(e,l),Ri.add(Kr)),s=Math.max(s,n.distanceToSquared(Ri))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new je(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new P,c[I]=new P;let u=new P,f=new P,h=new P,d=new se,p=new se,v=new se,g=new P,m=new P;function _(I,R,L){l[I]=l[R]=l[L]=1,u.fromBufferAttribute(n,I),f.fromBufferAttribute(n,R),h.fromBufferAttribute(n,L),d.fromBufferAttribute(r,I),p.fromBufferAttribute(r,R),v.fromBufferAttribute(r,L),f.sub(u),h.sub(u),p.sub(d),v.sub(d);let D=1/(p.x*v.y-v.x*p.y);isFinite(D)&&(g.copy(f).multiplyScalar(v.y).addScaledVector(h,-p.y).multiplyScalar(D),m.copy(h).multiplyScalar(p.x).addScaledVector(f,-v.x).multiplyScalar(D),o[I].add(g),o[R].add(g),o[L].add(g),c[I].add(m),c[R].add(m),c[L].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let I=0,R=b.length;I<R;++I){let L=b[I],D=L.start,U=L.count;for(let z=D,N=Math.min(e.count,D+U);z<N;z+=3)_(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let y=new P,E=new P,M=new P,x=new P;function T(I){M.fromBufferAttribute(s,I),x.copy(M);let R=o[I];y.copy(R),y.sub(M.multiplyScalar(M.dot(R))).normalize(),y.lengthSq()===0&&(Math.abs(x.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(x,y).normalize()),E.crossVectors(x,R);let D=E.dot(c[I])<0?-1:1;a.setXYZW(I,y.x,y.y,y.z,D)}for(let I=0,R=n.count;I<R;++I)l[I]&&T(I);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new je(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);let s=new P,r=new P,a=new P,o=new P,c=new P,l=new P,u=new P,f=new P;if(e)for(let h=0,d=e.count;h<d;h+=3){let p=e.getX(h+0),v=e.getX(h+1),g=e.getX(h+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,g),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),o.fromBufferAttribute(n,p),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,g),o.add(u),c.add(u),l.add(u),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let h=0,d=t.count;h<d;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ri.fromBufferAttribute(e,t),Ri.normalize(),e.setXYZ(t,Ri.x,Ri.y,Ri.z)}toNonIndexed(){function e(o,c){let l=o.array,u=o.itemSize,f=o.normalized,h=new l.constructor(c.length*u),d=0,p=0;for(let v=0,g=c.length;v<g;v++){o.isInterleavedBufferAttribute?d=c[v]*o.data.stride+o.offset:d=c[v]*u;for(let m=0;m<u;m++)h[p++]=l[d++]}return new je(h,u,f)}if(this.index===null)return Ee("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let u=0,f=l.length;u<f;u++){let h=l[u],d=e(h,n);c.push(d)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let f=0,h=l.length;f<h;f++){let d=l[f];u.push(d.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],f=r[l];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,u=a.length;l<u;l++){let f=a[l];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},lr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Tl,this.updateRanges=[],this.version=0,this.uuid=hi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Vm(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Vm(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Vm(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=hi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Fn=new P,Ss=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?ff(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Fn.fromBufferAttribute(this,t),Fn.applyMatrix4(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Fn.fromBufferAttribute(this,t),Fn.applyNormalMatrix(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Fn.fromBufferAttribute(this,t),Fn.transformDirection(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){va("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new je(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){va("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):pp(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):mp(e,this.data.array)}},ed=new P,x_=new P,v_=new st,ii=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=ed.subVectors(n,t).cross(x_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(ed),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||v_.getNormalMatrix(e),s=this.coplanarPoint(ed).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},__=0,sn=class extends qn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:__++}),this.uuid=hi(),this.name="",this.type="Material",this.blending=Rr,this.side=rs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=qh,this.blendDst=Xa,this.blendEquation=Us,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new he(0,0,0),this.blendAlpha=0,this.depthFunc=nr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ap,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Po,this.stencilZFail=Po,this.stencilZPass=Po,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ee(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ee(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new he().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new ii().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new se().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new se().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},bs=class extends sn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new he(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Qr,Mo=new P,jr=new P,ea=new P,ta=new se,So=new se,$0=new it,Jl=new P,bo=new P,Kl=new P,Wm=new se,td=new se,Xm=new se,ur=class extends Tt{constructor(e=new bs){if(super(),this.isSprite=!0,this.type="Sprite",Qr===void 0){Qr=new We;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new lr(t,5);Qr.setIndex([0,1,2,0,2,3]),Qr.setAttribute("position",new Ss(n,3,0,!1)),Qr.setAttribute("uv",new Ss(n,2,3,!1))}this.geometry=Qr,this.material=e,this.center=new se(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&ze('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),jr.setFromMatrixScale(this.matrixWorld),$0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ea.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&jr.multiplyScalar(-ea.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Ql(Jl.set(-.5,-.5,0),ea,a,jr,s,r),Ql(bo.set(.5,-.5,0),ea,a,jr,s,r),Ql(Kl.set(.5,.5,0),ea,a,jr,s,r),Wm.set(0,0),td.set(1,0),Xm.set(1,1);let o=e.ray.intersectTriangle(Jl,bo,Kl,!1,Mo);if(o===null&&(Ql(bo.set(-.5,.5,0),ea,a,jr,s,r),td.set(0,1),o=e.ray.intersectTriangle(Jl,Kl,bo,!1,Mo),o===null))return;let c=e.ray.origin.distanceTo(Mo);c<e.near||c>e.far||t.push({distance:c,point:Mo.clone(),uv:Ms.getInterpolation(Mo,Jl,bo,Kl,Wm,td,Xm,new se),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function Ql(i,e,t,n,s,r){ta.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(So.x=r*ta.x-s*ta.y,So.y=s*ta.x+r*ta.y):So.copy(ta),i.copy(e),i.x+=So.x,i.y+=So.y,i.applyMatrix4($0)}var jl=new P,qm=new P,Xo=class extends Tt{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this._transitionProgress=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0,this.transition=!1}copy(e){super.copy(e,!1);let t=e.levels;for(let n=0,s=t.length;n<s;n++){let r=t[n];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=e.autoUpdate,this.transition=e.transition,this}addLevel(e,t=0,n=0){t=Math.abs(t);let s=this.levels,r;for(r=0;r<s.length&&!(t<s[r].distance);r++);return s.splice(r,0,{distance:t,hysteresis:n,object:e}),this.add(e),this}removeLevel(e){let t=this.levels;for(let n=0;n<t.length;n++)if(t[n].distance===e){let s=t.splice(n,1);return this.remove(s[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getTransitionProgress(){return this._transitionProgress}getObjectForDistance(e){let t=this.levels;if(t.length>0){let n,s;for(n=1,s=t.length;n<s;n++){let r=t[n].distance;if(t[n].object.visible&&this.transition===!1&&(r-=r*t[n].hysteresis),e<r)break}return t[n-1].object}return null}raycast(e,t){if(this.levels.length>0){jl.setFromMatrixPosition(this.matrixWorld);let s=e.ray.origin.distanceTo(jl);this.getObjectForDistance(s).raycast(e,t)}}update(e){let t=this.levels;if(t.length>1){jl.setFromMatrixPosition(e.matrixWorld),qm.setFromMatrixPosition(this.matrixWorld);let n=jl.distanceTo(qm)/e.zoom;t[0].object.visible=!0;let s,r;for(s=1,r=t.length;s<r;s++){let a=t[s].distance;if(t[s].object.visible&&this.transition===!1&&(a-=a*t[s].hysteresis),n>=a)t[s-1].object.visible=!1,t[s].object.visible=!0;else break}if(this._currentLevel=s-1,this._transitionProgress=0,this.transition===!0&&s<r&&t[s].hysteresis>0){let a=t[s].distance,o=a*(1-Math.min(t[s].hysteresis,1));n>o&&(t[s].object.visible=!0,this._transitionProgress=(n-o)/(a-o),s++)}for(;s<r;s++)t[s].object.visible=!1}}toJSON(e){let t=super.toJSON(e);t.object.autoUpdate=this.autoUpdate,t.object.transition=this.transition,t.object.levels=[];let n=this.levels;for(let s=0,r=n.length;s<r;s++){let a=n[s];t.object.levels.push({object:a.object.uuid,distance:a.distance,hysteresis:a.hysteresis})}return t}},$i=new P,nd=new P,eu=new P,tu=new P,ji=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,$i)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=$i.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):($i.copy(this.origin).addScaledVector(this.direction,t),$i.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){nd.copy(e).add(t).multiplyScalar(.5),eu.copy(t).sub(e).normalize(),tu.copy(this.origin).sub(nd);let r=e.distanceTo(t)*.5,a=-this.direction.dot(eu),o=tu.dot(this.direction),c=-tu.dot(eu),l=tu.lengthSq(),u=Math.abs(1-a*a),f,h,d,p;if(u>0)if(f=a*c-o,h=a*o-c,p=r*u,f>=0)if(h>=-p)if(h<=p){let v=1/u;f*=v,h*=v,d=f*(f+a*h+2*o)+h*(a*f+h+2*c)+l}else h=r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*c)+l;else h=-r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*c)+l;else h<=-p?(f=Math.max(0,-(-a*r+o)),h=f>0?-r:Math.min(Math.max(-r,-c),r),d=-f*f+h*(h+2*c)+l):h<=p?(f=0,h=Math.min(Math.max(-r,-c),r),d=h*(h+2*c)+l):(f=Math.max(0,-(a*r+o)),h=f>0?r:Math.min(Math.max(-r,-c),r),d=-f*f+h*(h+2*c)+l);else h=a>0?-r:r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(nd).addScaledVector(eu,h),d}intersectSphere(e,t){if(e.radius<0)return null;$i.subVectors(e.center,this.origin);let n=$i.dot(this.direction),s=$i.dot($i)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return l>=0?(n=(e.min.x-h.x)*l,s=(e.max.x-h.x)*l):(n=(e.max.x-h.x)*l,s=(e.min.x-h.x)*l),u>=0?(r=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-h.z)*f,c=(e.max.z-h.z)*f):(o=(e.max.z-h.z)*f,c=(e.min.z-h.z)*f),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,$i)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,u=o.z,f=e.x-a.x,h=e.y-a.y,d=e.z-a.z,p=t.x-a.x,v=t.y-a.y,g=t.z-a.z,m=n.x-a.x,_=n.y-a.y,b=n.z-a.z,y=Math.abs(c),E=Math.abs(l),M=Math.abs(u),x,T,I,R,L,D,U,z,N,B,V,J;if(y>=E&&y>=M?(I=c,D=f,N=p,J=m,c>=0?(x=l,T=u,R=h,L=d,U=v,z=g,B=_,V=b):(x=u,T=l,R=d,L=h,U=g,z=v,B=b,V=_)):E>=M?(I=l,D=h,N=v,J=_,l>=0?(x=u,T=c,R=d,L=f,U=g,z=p,B=b,V=m):(x=c,T=u,R=f,L=d,U=p,z=g,B=m,V=b)):(I=u,D=d,N=g,J=b,u>=0?(x=c,T=l,R=f,L=h,U=p,z=v,B=m,V=_):(x=l,T=c,R=h,L=f,U=v,z=p,B=_,V=m)),I===0)return null;let W=x/I,K=T/I,ne=1/I,ae=R-W*D,Ne=L-K*D,G=U-W*N,Q=z-K*N,ue=B-W*J,Pe=V-K*J,_e=ue*Q-Pe*G,Ye=ae*Pe-Ne*ue,Ut=G*Ne-Q*ae;if(s){if(_e<0||Ye<0||Ut<0)return null}else if((_e<0||Ye<0||Ut<0)&&(_e>0||Ye>0||Ut>0))return null;let $e=_e+Ye+Ut;if($e===0)return null;let ut=ne*(_e*D+Ye*N+Ut*J);return($e>0?ut<0:ut>0)?null:this.at(ut/$e,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Bt=class extends sn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new he(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.combine=qa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ym=new it,Ys=new ji,nu=new tn,Zm=new P,iu=new P,su=new P,ru=new P,$m=new P,Jm=new P,Km=new P,au=new se,ou=new se,cu=new se,id=new St,lu=new St,Qm=new P,uu=new P,tt=class extends Tt{constructor(e=new We,t=new Bt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let c=this.morphTargetInfluences;if(a&&c){lu.setScalar(0);for(let l=0,u=a.length;l<u;l++){let f=c[l];f!==0&&(id.fromBufferAttribute(a[l],t),o?lu.addScaledVector(id,f):lu.addScaledVector(id.sub(n),f))}n.add(lu)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),nu.copy(n.boundingSphere),nu.applyMatrix4(r),Ys.copy(e.ray).recast(e.near),!(nu.containsPoint(Ys.origin)===!1&&(Ys.intersectSphere(nu,Zm)===null||Ys.origin.distanceToSquared(Zm)>(e.far-e.near)**2))&&(Ym.copy(r).invert(),Ys.copy(e.ray).applyMatrix4(Ym),!(n.boundingBox!==null&&Ys.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ys)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,v=h.length;p<v;p++){let g=h[p],m=a[g.materialIndex],_=Math.max(g.start,d.start),b=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let y=_,E=b;y<E;y+=3){let M=o.getX(y),x=o.getX(y+1),T=o.getX(y+2);s=hu(this,m,e,n,l,u,f,M,x,T),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){let _=o.getX(g),b=o.getX(g+1),y=o.getX(g+2);s=hu(this,a,e,n,l,u,f,_,b,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let p=0,v=h.length;p<v;p++){let g=h[p],m=a[g.materialIndex],_=Math.max(g.start,d.start),b=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let y=_,E=b;y<E;y+=3){let M=y,x=y+1,T=y+2;s=hu(this,m,e,n,l,u,f,M,x,T),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){let _=g,b=g+1,y=g+2;s=hu(this,a,e,n,l,u,f,_,b,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function y_(i,e,t,n,s,r,a,o){let c;if(e.side===rn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===rs,o),c===null)return null;uu.copy(o),uu.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(uu);return l<t.near||l>t.far?null:{distance:l,point:uu.clone(),object:i}}function hu(i,e,t,n,s,r,a,o,c,l){i.getVertexAttribute("position",o,iu),i.getVertexAttribute("position",c,su),i.getVertexAttribute("position",l,ru);let u=y_(i,e,t,n,iu,su,ru,Qm);if(u){let f=new P;Ms.getBarycoord(Qm,iu,su,ru,f),s&&(i.getVertexAttribute("uv",o,au),i.getVertexAttribute("uv",c,ou),i.getVertexAttribute("uv",l,cu),u.uv=new se().addScaledVector(au,f.x).addScaledVector(ou,f.y).addScaledVector(cu,f.z)),r&&(i.getVertexAttribute("uv1",o,au),i.getVertexAttribute("uv1",c,ou),i.getVertexAttribute("uv1",l,cu),u.uv1=new se().addScaledVector(au,f.x).addScaledVector(ou,f.y).addScaledVector(cu,f.z)),a&&(i.getVertexAttribute("normal",o,$m),i.getVertexAttribute("normal",c,Jm),i.getVertexAttribute("normal",l,Km),u.normal=new P().addScaledVector($m,f.x).addScaledVector(Jm,f.y).addScaledVector(Km,f.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:c,c:l,normal:new P,materialIndex:0};Ms.getNormal(iu,su,ru,h.normal),u.face=h,u.barycoord=f}return u}var To=new St,jm=new St,eg=new St,tg=new St,Eo=new St,fu=new P,sd=new tn,ng=new it,rd=new ji,hr=class extends tt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Fu,this.bindMatrix=new it,this.bindMatrixInverse=new it,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new cn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,fu),this.boundingBox.expandByPoint(fu)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new tn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,fu),this.boundingSphere.expandByPoint(fu)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),sd.copy(this.boundingSphere),sd.applyMatrix4(s),e.ray.intersectsSphere(sd)!==!1&&(ng.copy(s).invert(),rd.copy(e.ray).applyMatrix4(ng),!(this.boundingBox!==null&&rd.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,rd)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(Eo.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,Eo),n.x=Eo.x,n.y=Eo.y,n.z=Eo.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new St,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Fu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===ep?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ee("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;jm.fromBufferAttribute(s.attributes.skinIndex,e),eg.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(To.copy(t),t.set(0,0,0,0)):(To.set(t.x,t.y,t.z,1),t.set(0,0,0)),To.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=eg.getComponent(r);if(a!==0){let o=jm.getComponent(r);tg.copy(To).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),t.addScaledVector(tg,a)}}return t.isVector4&&(t.w=To.w),t.applyMatrix4(this.bindMatrixInverse)}},Ts=class extends Tt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Bn=class extends Zt{constructor(e=null,t=1,n=1,s,r,a,o,c,l=Pt,u=Pt,f,h){super(null,a,o,c,l,u,s,r,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ig=new it,M_=new it,fr=class i{constructor(e=[],t=[]){this.uuid=hi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ee("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new it)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new it;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:M_;ig.multiplyMatrices(o,t[r]),ig.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Bn(t,e,e,zn,Mn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(Ee("Skeleton: No bone found with UUID:",r),a=new Ts),this.bones.push(a),this.boneInverses.push(new it().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},es=class extends je{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},na=new it,sg=new it,du=[],rg=new cn,S_=new it,wo=new tt,Ao=new tn,dr=class extends tt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new es(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,S_)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new cn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,na),rg.copy(e.boundingBox).applyMatrix4(na),this.boundingBox.union(rg)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new tn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,na),Ao.copy(e.boundingSphere).applyMatrix4(na),this.boundingSphere.union(Ao)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(wo.geometry=this.geometry,wo.material=this.material,wo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ao.copy(this.boundingSphere),Ao.applyMatrix4(n),e.ray.intersectsSphere(Ao)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,na),sg.multiplyMatrices(n,na),wo.matrixWorld=sg,wo.raycast(e,du);for(let a=0,o=du.length;a<o;a++){let c=du[a];c.instanceId=r,c.object=this,t.push(c)}du.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new es(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Bn(new Float32Array(s*this.count),s,this.count,Wc,Mn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Zs=new tn,b_=new se(.5,.5),pu=new P,Di=class{constructor(e=new ii,t=new ii,n=new ii,s=new ii,r=new ii,a=new ii){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Xn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],u=r[4],f=r[5],h=r[6],d=r[7],p=r[8],v=r[9],g=r[10],m=r[11],_=r[12],b=r[13],y=r[14],E=r[15];if(s[0].setComponents(l-a,d-u,m-p,E-_).normalize(),s[1].setComponents(l+a,d+u,m+p,E+_).normalize(),s[2].setComponents(l+o,d+f,m+v,E+b).normalize(),s[3].setComponents(l-o,d-f,m-v,E-b).normalize(),n)s[4].setComponents(c,h,g,y).normalize(),s[5].setComponents(l-c,d-h,m-g,E-y).normalize();else if(s[4].setComponents(l-c,d-h,m-g,E-y).normalize(),t===Xn)s[5].setComponents(l+c,d+h,m+g,E+y).normalize();else if(t===_s)s[5].setComponents(c,h,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Zs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Zs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Zs)}intersectsSprite(e){Zs.center.set(0,0,0);let t=b_.distanceTo(e.center);return Zs.radius=.7071067811865476+t,Zs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Zs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(pu.x=s.normal.x>0?e.max.x:e.min.x,pu.y=s.normal.y>0?e.max.y:e.min.y,pu.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(pu)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ag=new it,Sa=class i{constructor(){this.coordinateSystem=Xn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];ag.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Di),n[s].setFromProjectionMatrix(ag,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Di),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};function T_(i,e){return i-e}function E_(i,e){return i.z-e.z}function w_(i,e){return e.z-i.z}var yd=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,s){let r=this.pool,a=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let o=r[this.index];a.push(o),this.index++,o.start=e,o.count=t,o.z=n,o.index=s}reset(){this.list.length=0,this.index=0}},Wn=new it,A_=new he(1,1,1),R_=new Di,C_=new Sa,mu=new cn,Ci=new tn,ad=new P,og=new P,cg=new P,I_=new P,od=new yd,Pn=new tt,gu=[];function P_(i,e,t=0){let n=e.itemSize;if(i.isInterleavedBufferAttribute||i.array.constructor!==e.array.constructor){let s=i.count;for(let r=0;r<s;r++)for(let a=0;a<n;a++)e.setComponent(r+t,a,i.getComponent(r,a))}else e.array.set(i.array,t*n);e.needsUpdate=!0}function Ii(i,e){if(i.constructor!==e.constructor){let t=Math.min(i.length,e.length);for(let n=0;n<t;n++)e[n]=i[n]}else{let t=Math.min(i.length,e.length);e.set(new i.constructor(i.buffer,0,t))}}var qo=class extends tt{constructor(e,t,n=t*2,s){super(new We,s),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=e,this._maxVertexCount=t,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(e),this._multiDrawStarts=new Int32Array(e),this._multiDrawCount=0,this._multiDrawBytesPerElement=1,this._mergedDrawCounts=new Int32Array(e),this._mergedDrawStarts=new Int32Array(e),this._mergedDrawInstanceCounts=new Int32Array(e),this._mergedDrawCount=0,this._matricesTexture=null,this._colorsTexture=null,this._indirectTexture=this._createIndirectTexture(),this._indirectTextures=[],this._previousMatricesTexture=null,this._initMatricesTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_getIndirectTexture(e){if(e===0)return this._indirectTexture;let t=this._indirectTextures,n=t[e-1];return n===void 0&&(n=this._createIndirectTexture(),t[e-1]=n),n}_createIndirectTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Uint32Array(e*e);return new Bn(t,e,e,$a,ei)}_initMatricesTexture(){let e=Math.sqrt(this._maxInstanceCount*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4),n=new Bn(t,e,e,zn,Mn);this._matricesTexture=n}_initColorsTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Float32Array(e*e*4).fill(1),n=new Bn(t,e,e,zn,Mn);n.colorSpace=gt.workingColorSpace,this._colorsTexture=n}_initializeGeometry(e){let t=this.geometry,n=this._maxVertexCount,s=this._maxIndexCount;if(this._geometryInitialized===!1){for(let r in e.attributes){let a=e.getAttribute(r),{array:o,itemSize:c,normalized:l}=a,u=new o.constructor(n*c),f=new je(u,c,l);t.setAttribute(r,f)}if(e.getIndex()!==null){let r=n>65535?new Uint32Array(s):new Uint16Array(s);t.setIndex(new je(r,1))}this._geometryInitialized=!0}}_validateGeometry(e){let t=this.geometry;if(!!e.getIndex()!=!!t.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let n in t.attributes){if(!e.hasAttribute(n))throw new Error(`THREE.BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);let s=e.getAttribute(n),r=t.getAttribute(n);if(s.itemSize!==r.itemSize||s.normalized!==r.normalized)throw new Error(`THREE.BatchedMesh: Added geometry attribute "${n}" has an inconsistent itemSize or normalized value.`)}}validateInstanceId(e){let t=this._instanceInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${e}. Instance is either out of range or has been deleted.`)}validateGeometryId(e){let t=this._geometryInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${e}. Geometry is either out of range or has been deleted.`)}setCustomSort(e){return this.customSort=e,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new cn);let e=this.boundingBox,t=this._instanceInfo;e.makeEmpty();for(let n=0,s=t.length;n<s;n++){if(t[n].active===!1)continue;let r=t[n].geometryIndex;this.getMatrixAt(n,Wn),this.getBoundingBoxAt(r,mu).applyMatrix4(Wn),e.union(mu)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new tn);let e=this.boundingSphere,t=this._instanceInfo;e.makeEmpty();for(let n=0,s=t.length;n<s;n++){if(t[n].active===!1)continue;let r=t[n].geometryIndex;this.getMatrixAt(n,Wn),this.getBoundingSphereAt(r,Ci).applyMatrix4(Wn),e.union(Ci)}}addInstance(e){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let n={visible:!0,active:!0,geometryIndex:e},s=null;this._availableInstanceIds.length>0?(s=Cm(this._availableInstanceIds),this._instanceInfo[s]=n):(s=this._instanceInfo.length,this._instanceInfo.push(n));let r=this._matricesTexture;Wn.identity().toArray(r.image.data,s*16),r.needsUpdate=!0;let a=this._colorsTexture;return a&&(A_.toArray(a.image.data,s*4),a.needsUpdate=!0),this._visibilityChanged=!0,s}addGeometry(e,t=-1,n=-1){this._initializeGeometry(e),this._validateGeometry(e);let s={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},r=this._geometryInfo;s.vertexStart=this._nextVertexStart,s.reservedVertexCount=t===-1?e.getAttribute("position").count:t;let a=e.getIndex();if(a!==null&&(s.indexStart=this._nextIndexStart,s.reservedIndexCount=n===-1?a.count:n),s.indexStart!==-1&&s.indexStart+s.reservedIndexCount>this._maxIndexCount||s.vertexStart+s.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let c;return this._availableGeometryIds.length>0?(c=Cm(this._availableGeometryIds),r[c]=s):(c=this._geometryCount,this._geometryCount++,r.push(s)),this.setGeometryAt(c,e),this._nextIndexStart=s.indexStart+s.reservedIndexCount,this._nextVertexStart=s.vertexStart+s.reservedVertexCount,c}setGeometryAt(e,t){if(e>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(t);let n=this.geometry,s=n.getIndex()!==null,r=n.getIndex(),a=t.getIndex(),o=this._geometryInfo[e];if(s&&a.count>o.reservedIndexCount||t.attributes.position.count>o.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let c=o.vertexStart,l=o.reservedVertexCount;o.vertexCount=t.getAttribute("position").count;for(let u in n.attributes){let f=t.getAttribute(u),h=n.getAttribute(u);P_(f,h,c);let d=f.itemSize;for(let p=f.count,v=l;p<v;p++){let g=c+p;for(let m=0;m<d;m++)h.setComponent(g,m,0)}h.needsUpdate=!0,h.addUpdateRange(c*d,l*d)}if(s){let u=o.indexStart,f=o.reservedIndexCount;o.indexCount=t.getIndex().count;for(let h=0;h<a.count;h++)r.setX(u+h,c+a.getX(h));for(let h=a.count,d=f;h<d;h++)r.setX(u+h,c);r.needsUpdate=!0,r.addUpdateRange(u,o.reservedIndexCount)}return o.start=s?o.indexStart:o.vertexStart,o.count=s?o.indexCount:o.vertexCount,o.boundingBox=null,t.boundingBox!==null&&(o.boundingBox=t.boundingBox.clone()),o.boundingSphere=null,t.boundingSphere!==null&&(o.boundingSphere=t.boundingSphere.clone()),this._visibilityChanged=!0,e}deleteGeometry(e){let t=this._geometryInfo;if(e>=t.length||t[e].active===!1)return this;let n=this._instanceInfo;for(let s=0,r=n.length;s<r;s++)n[s].active&&n[s].geometryIndex===e&&this.deleteInstance(s);return t[e].active=!1,Rm(this._availableGeometryIds,e),this._visibilityChanged=!0,this}deleteInstance(e){return this.validateInstanceId(e),this._instanceInfo[e].active=!1,Rm(this._availableInstanceIds,e),this._visibilityChanged=!0,this}optimize(){let e=0,t=0,n=this._geometryInfo,s=n.map((a,o)=>o).sort((a,o)=>n[a].vertexStart-n[o].vertexStart),r=this.geometry;for(let a=0,o=n.length;a<o;a++){let c=s[a],l=n[c];if(l.active!==!1){if(r.index!==null){if(l.indexStart!==t){let{indexStart:u,vertexStart:f,reservedIndexCount:h}=l,d=r.index,p=d.array,v=e-f;for(let g=u;g<u+h;g++)p[g]=p[g]+v;d.array.copyWithin(t,u,u+h),d.addUpdateRange(t,h),d.needsUpdate=!0,l.indexStart=t}t+=l.reservedIndexCount}if(l.vertexStart!==e){let{vertexStart:u,reservedVertexCount:f}=l,h=r.attributes;for(let d in h){let p=h[d],{array:v,itemSize:g}=p;v.copyWithin(e*g,u*g,(u+f)*g),p.addUpdateRange(e*g,f*g),p.needsUpdate=!0}l.vertexStart=e}e+=l.reservedVertexCount,l.start=r.index?l.indexStart:l.vertexStart}}return this._nextIndexStart=t,this._nextVertexStart=e,this._visibilityChanged=!0,this}getBoundingBoxAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,s=this._geometryInfo[e];if(s.boundingBox===null){let r=new cn,a=n.index,o=n.attributes.position;for(let c=s.start,l=s.start+s.count;c<l;c++){let u=c;a&&(u=a.getX(u)),r.expandByPoint(ad.fromBufferAttribute(o,u))}s.boundingBox=r}return t.copy(s.boundingBox),t}getBoundingSphereAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,s=this._geometryInfo[e];if(s.boundingSphere===null){let r=new tn;this.getBoundingBoxAt(e,mu),mu.getCenter(r.center);let a=n.index,o=n.attributes.position,c=0;for(let l=s.start,u=s.start+s.count;l<u;l++){let f=l;a&&(f=a.getX(f)),ad.fromBufferAttribute(o,f),c=Math.max(c,r.center.distanceToSquared(ad))}r.radius=Math.sqrt(c),s.boundingSphere=r}return t.copy(s.boundingSphere),t}setMatrixAt(e,t){this.validateInstanceId(e);let n=this._matricesTexture,s=this._matricesTexture.image.data;return t.toArray(s,e*16),n.needsUpdate=!0,this}getMatrixAt(e,t){return this.validateInstanceId(e),t.fromArray(this._matricesTexture.image.data,e*16)}setColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null&&this._initColorsTexture(),t.toArray(this._colorsTexture.image.data,e*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null?t.isVector4?t.set(1,1,1,1):t.setRGB(1,1,1):t.fromArray(this._colorsTexture.image.data,e*4)}setVisibleAt(e,t){return this.validateInstanceId(e),this._instanceInfo[e].visible===t?this:(this._instanceInfo[e].visible=t,this._visibilityChanged=!0,this)}getVisibleAt(e){return this.validateInstanceId(e),this._instanceInfo[e].visible}setGeometryIdAt(e,t){return this.validateInstanceId(e),this.validateGeometryId(t),this._instanceInfo[e].geometryIndex=t,this._visibilityChanged=!0,this}getGeometryIdAt(e){return this.validateInstanceId(e),this._instanceInfo[e].geometryIndex}getGeometryRangeAt(e,t={}){this.validateGeometryId(e);let n=this._geometryInfo[e];return t.vertexStart=n.vertexStart,t.vertexCount=n.vertexCount,t.reservedVertexCount=n.reservedVertexCount,t.indexStart=n.indexStart,t.indexCount=n.indexCount,t.reservedIndexCount=n.reservedIndexCount,t.start=n.start,t.count=n.count,t}setInstanceCount(e){let t=this._availableInstanceIds,n=this._instanceInfo;for(t.sort(T_);t[t.length-1]===n.length-1;)n.pop(),t.pop();if(e<n.length)throw new Error(`THREE.BatchedMesh: Instance ids outside the range ${e} are being used. Cannot shrink instance count.`);let s=new Int32Array(e),r=new Int32Array(e);Ii(this._multiDrawCounts,s),Ii(this._multiDrawStarts,r),this._multiDrawCounts=s,this._multiDrawStarts=r;let a=new Int32Array(e),o=new Int32Array(e),c=new Int32Array(e);Ii(this._mergedDrawCounts,a),Ii(this._mergedDrawStarts,o),Ii(this._mergedDrawInstanceCounts,c),this._mergedDrawCounts=a,this._mergedDrawStarts=o,this._mergedDrawInstanceCounts=c,this._maxInstanceCount=e;let l=this._indirectTexture,u=this._matricesTexture,f=this._colorsTexture;l.dispose(),this._indirectTexture=this._createIndirectTexture(),Ii(l.image.data,this._indirectTexture.image.data),this._disposeIndirectTextures(),u.dispose(),this._initMatricesTexture(),Ii(u.image.data,this._matricesTexture.image.data),f&&(f.dispose(),this._initColorsTexture(),Ii(f.image.data,this._colorsTexture.image.data)),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null)}setGeometrySize(e,t){let n=[...this._geometryInfo].filter(o=>o.active);if(Math.max(...n.map(o=>o.vertexStart+o.reservedVertexCount))>e)throw new Error(`THREE.BatchedMesh: Geometry vertex values are being used outside the range ${e}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(c=>c.indexStart+c.reservedIndexCount))>t)throw new Error(`THREE.BatchedMesh: Geometry index values are being used outside the range ${t}. Cannot shrink further.`);let r=this.geometry;r.dispose(),this._maxVertexCount=e,this._maxIndexCount=t,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new We,this._initializeGeometry(r));let a=this.geometry;r.index&&Ii(r.index.array,a.index.array);for(let o in r.attributes)Ii(r.attributes[o].array,a.attributes[o].array);this._visibilityChanged=!0}raycast(e,t){let n=this._instanceInfo,s=this._geometryInfo,r=this.matrixWorld,a=this.geometry;if(this.boundingSphere===null&&this.computeBoundingSphere(),Ci.copy(this.boundingSphere),Ci.applyMatrix4(r),e.ray.intersectsSphere(Ci)!==!1){Pn.material=this.material,Pn.geometry.index=a.index,Pn.geometry.attributes=a.attributes,Pn.geometry.boundingBox===null&&(Pn.geometry.boundingBox=new cn),Pn.geometry.boundingSphere===null&&(Pn.geometry.boundingSphere=new tn);for(let o=0,c=n.length;o<c;o++){if(!n[o].visible||!n[o].active)continue;let l=n[o].geometryIndex,u=s[l];Pn.geometry.setDrawRange(u.start,u.count),this.getMatrixAt(o,Pn.matrixWorld).premultiply(r),this.getBoundingBoxAt(l,Pn.geometry.boundingBox),this.getBoundingSphereAt(l,Pn.geometry.boundingSphere),Pn.raycast(e,gu);for(let f=0,h=gu.length;f<h;f++){let d=gu[f];d.object=this,d.batchId=o,t.push(d)}gu.length=0}Pn.material=null,Pn.geometry.index=null,Pn.geometry.attributes={},Pn.geometry.setDrawRange(0,1/0)}}copy(e,t){return super.copy(e,t),this.geometry=e.geometry.clone(),this.perObjectFrustumCulled=e.perObjectFrustumCulled,this.sortObjects=e.sortObjects,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this.customSort=e.customSort,this._geometryInfo=e._geometryInfo.map(n=>({...n,boundingBox:n.boundingBox!==null?n.boundingBox.clone():null,boundingSphere:n.boundingSphere!==null?n.boundingSphere.clone():null})),this._instanceInfo=e._instanceInfo.map(n=>({...n})),this._availableInstanceIds=e._availableInstanceIds.slice(),this._availableGeometryIds=e._availableGeometryIds.slice(),this._nextIndexStart=e._nextIndexStart,this._nextVertexStart=e._nextVertexStart,this._geometryCount=e._geometryCount,this._visibilityChanged=!0,this._maxInstanceCount=e._maxInstanceCount,this._maxVertexCount=e._maxVertexCount,this._maxIndexCount=e._maxIndexCount,this._geometryInitialized=e._geometryInitialized,this._multiDrawCounts=e._multiDrawCounts.slice(),this._multiDrawStarts=e._multiDrawStarts.slice(),this._multiDrawBytesPerElement=e._multiDrawBytesPerElement,this._mergedDrawCounts=e._mergedDrawCounts.slice(),this._mergedDrawStarts=e._mergedDrawStarts.slice(),this._mergedDrawInstanceCounts=e._mergedDrawInstanceCounts.slice(),this._multiDrawCount=e._multiDrawCount,this._mergedDrawCount=e._mergedDrawCount,this._indirectTexture=e._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=e._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),e._colorsTexture!==null?(this._colorsTexture=e._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()):this._colorsTexture=null,this}dispose(){super.dispose(),this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null),this._disposeIndirectTextures()}_disposeIndirectTextures(){for(let e of this._indirectTextures)e!==void 0&&e.dispose();this._indirectTextures=[]}_updateDrawParameters(e,t,n,s="multiDraw",r=this._indirectTexture){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let a=t.getIndex(),o=a===null?1:a.array.BYTES_PER_ELEMENT,c=1;n.wireframe&&(c=2,o=t.attributes.position.count>65535?4:2);let l=this._instanceInfo,u=this._multiDrawStarts,f=this._multiDrawCounts,h=this._mergedDrawStarts,d=this._mergedDrawCounts,p=this._mergedDrawInstanceCounts,v=this._geometryInfo,g=this.perObjectFrustumCulled,m=r.image.data,_=e.isArrayCamera?C_:R_;g&&(e.isArrayCamera?_.setFromArrayCamera(e):(Wn.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse).multiply(this.matrixWorld),_.setFromProjectionMatrix(Wn,e.coordinateSystem,e.reversedDepth)));let b=0,y=0;if(this.sortObjects){Wn.copy(this.matrixWorld).invert(),og.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Wn),cg.set(0,0,-1).transformDirection(e.matrixWorld).transformDirection(Wn);for(let x=0,T=l.length;x<T;x++)if(l[x].visible&&l[x].active){let I=l[x].geometryIndex;this.getMatrixAt(x,Wn),this.getBoundingSphereAt(I,Ci).applyMatrix4(Wn);let R=!1;if(g&&(R=!_.intersectsSphere(Ci)),!R){let L=v[I],D=I_.subVectors(Ci.center,og).dot(cg);od.push(L.start,L.count,D,x)}}let E=od.list,M=this.customSort;M===null?E.sort(n.transparent?w_:E_):M.call(this,E,e);for(let x=0,T=E.length;x<T;x++){let I=E[x],R=I.start*o*c,L=I.count*c;s==="merged"?y>0&&h[y-1]===R&&d[y-1]===L?p[y-1]++:(h[y]=R,d[y]=L,p[y]=1,y++):(u[b]=R,f[b]=L),m[b]=I.index,b++}od.reset()}else for(let E=0,M=l.length;E<M;E++)if(l[E].visible&&l[E].active){let x=l[E].geometryIndex,T=!1;if(g&&(this.getMatrixAt(E,Wn),this.getBoundingSphereAt(x,Ci).applyMatrix4(Wn),T=!_.intersectsSphere(Ci)),!T){let I=v[x],R=I.start*o*c,L=I.count*c;s==="merged"?y>0&&h[y-1]===R&&d[y-1]===L?p[y-1]++:(h[y]=R,d[y]=L,p[y]=1,y++):(u[b]=R,f[b]=L),m[b]=E,b++}}r.needsUpdate=!0,this._multiDrawCount=b,this._mergedDrawCount=y,this._multiDrawBytesPerElement=o,this._visibilityChanged=!1}onBeforeRender(e,t,n,s,r){e.isWebGPURenderer===!0?(this._visibilityChanged||this.perObjectFrustumCulled||this.sortObjects)&&(this._indirectTexture.needsUpdate=!0):this._updateDrawParameters(n,s,r)}onBeforeShadow(e,t,n,s,r,a){e.isWebGPURenderer!==!0&&this._updateDrawParameters(s,r,a)}},pn=class extends sn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new he(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Yu=new P,Zu=new P,lg=new it,Ro=new ji,xu=new tn,cd=new P,ug=new P,Si=class extends Tt{constructor(e=new We,t=new pn){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Yu.fromBufferAttribute(t,s-1),Zu.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Yu.distanceTo(Zu);e.setAttribute("lineDistance",new Ie(n,1))}else Ee("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),xu.copy(n.boundingSphere),xu.applyMatrix4(s),xu.radius+=r,e.ray.intersectsSphere(xu)===!1)return;lg.copy(s).invert(),Ro.copy(e.ray).applyMatrix4(lg);let o=r/s.getMaxScaleOnAxis(),c=o*o,l=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let v=d,g=p-1;v<g;v+=l){let m=u.getX(v),_=u.getX(v+1),b=vu(this,e,Ro,c,m,_,v);b&&t.push(b)}if(this.isLineLoop){let v=u.getX(p-1),g=u.getX(d),m=vu(this,e,Ro,c,v,g,p-1);m&&t.push(m)}}else{let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let v=d,g=p-1;v<g;v+=l){let m=vu(this,e,Ro,c,v,v+1,v);m&&t.push(m)}if(this.isLineLoop){let v=vu(this,e,Ro,c,p-1,d,p-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function vu(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(Yu.fromBufferAttribute(o,s),Zu.fromBufferAttribute(o,r),t.distanceSqToSegment(Yu,Zu,cd,ug)>n)return;cd.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(cd);if(!(l<e.near||l>e.far))return{distance:l,point:ug.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var hg=new P,fg=new P,kn=class extends Si{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)hg.fromBufferAttribute(t,s),fg.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+hg.distanceTo(fg);e.setAttribute("lineDistance",new Ie(n,1))}else Ee("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Yo=class extends Si{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Es=class extends sn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new he(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},dg=new it,Md=new ji,_u=new tn,yu=new P,ai=class extends Tt{constructor(e=new We,t=new Es){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_u.copy(n.boundingSphere),_u.applyMatrix4(s),_u.radius+=r,e.ray.intersectsSphere(_u)===!1)return;dg.copy(s).invert(),Md.copy(e.ray).applyMatrix4(dg);let o=r/s.getMaxScaleOnAxis(),c=o*o,l=n.index,f=n.attributes.position;if(l!==null){let h=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);for(let p=h,v=d;p<v;p++){let g=l.getX(p);yu.fromBufferAttribute(f,g),pg(yu,g,c,s,e,t,this)}}else{let h=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let p=h,v=d;p<v;p++)yu.fromBufferAttribute(f,p),pg(yu,p,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function pg(i,e,t,n,s,r,a){let o=Md.distanceSqToPoint(i);if(o<t){let c=new P;Md.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Zo=class extends Zt{constructor(e,t,n,s,r=Ot,a=Ot,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let u=this;function f(){u.needsUpdate=!0,u._requestVideoFrameCallbackId=e.requestVideoFrameCallback(f)}"requestVideoFrameCallback"in e&&(this._requestVideoFrameCallbackId=e.requestVideoFrameCallback(f))}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}},$u=class extends Zo{constructor(e,t,n,s,r,a,o,c){super({},e,t,n,s,r,a,o,c),this.isVideoFrameTexture=!0}update(){}clone(){return new this.constructor().copy(this)}setFrame(e){this.image=e,this.needsUpdate=!0}},Ju=class extends Zt{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=Pt,this.minFilter=Pt,this.generateMipmaps=!1,this.needsUpdate=!0}copy(e){return super.copy(e),this.source=new Qn(Object.assign({},e.image)),this}},pr=class extends Zt{constructor(e=[],t,n,s,r,a,o,c,l,u,f,h){super(null,a,o,c,l,u,s,r,f,h),this.isCompressedTexture=!0,this.image={width:t,height:n},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}},Ku=class extends pr{constructor(e,t,n,s,r,a){super(e,t,n,r,a),this.isCompressedArrayTexture=!0,this.image.depth=s,this.wrapR=On,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Qu=class extends pr{constructor(e,t,n){super(void 0,e[0].width,e[0].height,t,n,ui),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=e}},ws=class extends Zt{constructor(e=[],t=ui,n,s,r,a,o,c,l,u){super(e,t,n,s,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ba=class extends Zt{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},ju=class extends Zt{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isHTMLTexture=!0,this.generateMipmaps=!1,this.needsUpdate=!0;let u=e?e.parentNode:null;u!==null&&"requestPaint"in u&&(u.onpaint=()=>{this.needsUpdate=!0},u.requestPaint())}dispose(){let e=this.image?this.image.parentNode:null;e!==null&&"onpaint"in e&&(e.onpaint=null),super.dispose()}},Ni=class extends Zt{constructor(e,t,n=ei,s,r,a,o=Pt,c=Pt,l,u=Mi,f=1){if(u!==Mi&&u!==Ti)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:f};super(h,s,r,a,o,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Qn(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ta=class extends Ni{constructor(e,t=ei,n=ui,s,r,a=Pt,o=Pt,c,l=Mi){let u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,c,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ea=class extends Zt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Yn=class i extends We{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],u=[],f=[],h=0,d=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,s,a,2),p("x","z","y",1,-1,e,n,-t,s,a,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Ie(l,3)),this.setAttribute("normal",new Ie(u,3)),this.setAttribute("uv",new Ie(f,2));function p(v,g,m,_,b,y,E,M,x,T,I){let R=y/x,L=E/T,D=y/2,U=E/2,z=M/2,N=x+1,B=T+1,V=0,J=0,W=new P;for(let K=0;K<B;K++){let ne=K*L-U;for(let ae=0;ae<N;ae++){let Ne=ae*R-D;W[v]=Ne*_,W[g]=ne*b,W[m]=z,l.push(W.x,W.y,W.z),W[v]=0,W[g]=0,W[m]=M>0?1:-1,u.push(W.x,W.y,W.z),f.push(ae/x),f.push(1-K/T),V+=1}}for(let K=0;K<T;K++)for(let ne=0;ne<x;ne++){let ae=h+ne+N*K,Ne=h+ne+N*(K+1),G=h+(ne+1)+N*(K+1),Q=h+(ne+1)+N*K;c.push(ae,Ne,Q),c.push(Ne,G,Q),J+=6}o.addGroup(d,J,I),d+=J,h+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},$o=class i extends We{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],c=[],l=[],u=t/2,f=Math.PI/2*e,h=t,d=2*f+h,p=n*2+r,v=s+1,g=new P,m=new P;for(let _=0;_<=p;_++){let b=0,y=0,E=0,M=0;if(_<=n){let I=_/n,R=I*Math.PI/2;y=-u-e*Math.cos(R),E=e*Math.sin(R),M=-e*Math.cos(R),b=I*f}else if(_<=n+r){let I=(_-n)/r;y=-u+I*t,E=e,M=0,b=f+I*h}else{let I=(_-n-r)/n,R=I*Math.PI/2;y=u+e*Math.sin(R),E=e*Math.cos(R),M=e*Math.sin(R),b=f+h+I*f}let x=Math.max(0,Math.min(1,b/d)),T=0;_===0?T=-.5/s:_===p&&(T=.5/s);for(let I=0;I<=s;I++){let R=I/s,L=R*Math.PI*2,D=Math.sin(L),U=Math.cos(L);m.x=-E*U,m.y=y,m.z=E*D,o.push(m.x,m.y,m.z),g.set(-E*U,M,E*D),g.normalize(),c.push(g.x,g.y,g.z),l.push(R+T,x)}if(_>0){let I=(_-1)*v;for(let R=0;R<s;R++){let L=I+R,D=I+R+1,U=_*v+R,z=_*v+R+1;a.push(L,D,U),a.push(D,z,U)}}}this.setIndex(a),this.setAttribute("position",new Ie(o,3)),this.setAttribute("normal",new Ie(c,3)),this.setAttribute("uv",new Ie(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},mr=class i extends We{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new P,u=new se;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let f=0,h=3;f<=t;f++,h+=3){let d=n+f/t*s;l.x=e*Math.cos(d),l.y=e*Math.sin(d),a.push(l.x,l.y,l.z),o.push(0,0,1),u.x=(a[h]/e+1)/2,u.y=(a[h+1]/e+1)/2,c.push(u.x,u.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Ie(a,3)),this.setAttribute("normal",new Ie(o,3)),this.setAttribute("uv",new Ie(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},oi=class i extends We{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],h=[],d=[],p=0,v=[],g=n/2,m=0;_(),a===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new Ie(f,3)),this.setAttribute("normal",new Ie(h,3)),this.setAttribute("uv",new Ie(d,2));function _(){let y=new P,E=new P,M=0,x=(t-e)/n;for(let T=0;T<=r;T++){let I=[],R=T/r,L=R*(t-e)+e;for(let D=0;D<=s;D++){let U=D/s,z=U*c+o,N=Math.sin(z),B=Math.cos(z);E.x=L*N,E.y=-R*n+g,E.z=L*B,f.push(E.x,E.y,E.z),y.set(N,x,B).normalize(),h.push(y.x,y.y,y.z),d.push(U,1-R),I.push(p++)}v.push(I)}for(let T=0;T<s;T++)for(let I=0;I<r;I++){let R=v[I][T],L=v[I+1][T],D=v[I+1][T+1],U=v[I][T+1];(e>0||I!==0)&&(u.push(R,L,U),M+=3),(t>0||I!==r-1)&&(u.push(L,D,U),M+=3)}l.addGroup(m,M,0),m+=M}function b(y){let E=p,M=new se,x=new P,T=0,I=y===!0?e:t,R=y===!0?1:-1;for(let D=1;D<=s;D++)f.push(0,g*R,0),h.push(0,R,0),d.push(.5,.5),p++;let L=p;for(let D=0;D<=s;D++){let z=D/s*c+o,N=Math.cos(z),B=Math.sin(z);x.x=I*B,x.y=g*R,x.z=I*N,f.push(x.x,x.y,x.z),h.push(0,R,0),M.x=N*.5+.5,M.y=B*.5*R+.5,d.push(M.x,M.y),p++}for(let D=0;D<s;D++){let U=E+D,z=L+D;y===!0?u.push(z,z+1,U):u.push(z+1,z,U),T+=3}l.addGroup(m,T,y===!0?1:2),m+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},wa=class i extends oi{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ts=class i extends We{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),l(n),u(),this.setAttribute("position",new Ie(r,3)),this.setAttribute("normal",new Ie(r.slice(),3)),this.setAttribute("uv",new Ie(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let b=new P,y=new P,E=new P;for(let M=0;M<t.length;M+=3)d(t[M+0],b),d(t[M+1],y),d(t[M+2],E),c(b,y,E,_)}function c(_,b,y,E){let M=E+1,x=[];for(let T=0;T<=M;T++){x[T]=[];let I=_.clone().lerp(y,T/M),R=b.clone().lerp(y,T/M),L=M-T;for(let D=0;D<=L;D++)D===0&&T===M?x[T][D]=I:x[T][D]=I.clone().lerp(R,D/L)}for(let T=0;T<M;T++)for(let I=0;I<2*(M-T)-1;I++){let R=Math.floor(I/2);I%2===0?(h(x[T][R+1]),h(x[T+1][R]),h(x[T][R])):(h(x[T][R+1]),h(x[T+1][R+1]),h(x[T+1][R]))}}function l(_){let b=new P;for(let y=0;y<r.length;y+=3)b.x=r[y+0],b.y=r[y+1],b.z=r[y+2],b.normalize().multiplyScalar(_),r[y+0]=b.x,r[y+1]=b.y,r[y+2]=b.z}function u(){let _=new P;for(let b=0;b<r.length;b+=3){_.x=r[b+0],_.y=r[b+1],_.z=r[b+2];let y=g(_)/2/Math.PI+.5,E=m(_)/Math.PI+.5;a.push(y,1-E)}p(),f()}function f(){for(let _=0;_<a.length;_+=6){let b=a[_+0],y=a[_+2],E=a[_+4],M=Math.max(b,y,E),x=Math.min(b,y,E);M>.9&&x<.1&&(b<.2&&(a[_+0]+=1),y<.2&&(a[_+2]+=1),E<.2&&(a[_+4]+=1))}}function h(_){r.push(_.x,_.y,_.z)}function d(_,b){let y=_*3;b.x=e[y+0],b.y=e[y+1],b.z=e[y+2]}function p(){let _=new P,b=new P,y=new P,E=new P,M=new se,x=new se,T=new se;for(let I=0,R=0;I<r.length;I+=9,R+=6){_.set(r[I+0],r[I+1],r[I+2]),b.set(r[I+3],r[I+4],r[I+5]),y.set(r[I+6],r[I+7],r[I+8]),M.set(a[R+0],a[R+1]),x.set(a[R+2],a[R+3]),T.set(a[R+4],a[R+5]),E.copy(_).add(b).add(y).divideScalar(3);let L=g(E);v(M,R+0,_,L),v(x,R+2,b,L),v(T,R+4,y,L)}}function v(_,b,y,E){E<0&&_.x===1&&(a[b]=_.x-1),y.x===0&&y.z===0&&(a[b]=E/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},Jo=class i extends ts{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Mu=new P,Su=new P,ld=new P,bu=new Ms,Ko=class extends We{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(tr*t),a=e.getIndex(),o=e.getAttribute("position"),c=a?a.count:o.count,l=[0,0,0],u=["a","b","c"],f=new Array(3),h=new Map,d=[];for(let p=0;p<c;p+=3){a?(l[0]=a.getX(p),l[1]=a.getX(p+1),l[2]=a.getX(p+2)):(l[0]=p,l[1]=p+1,l[2]=p+2);let{a:v,b:g,c:m}=bu;if(v.fromBufferAttribute(o,l[0]),g.fromBufferAttribute(o,l[1]),m.fromBufferAttribute(o,l[2]),bu.getNormal(ld),f[0]=`${Math.round(v.x*s)},${Math.round(v.y*s)},${Math.round(v.z*s)}`,f[1]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,f[2]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,!(f[0]===f[1]||f[1]===f[2]||f[2]===f[0]))for(let _=0;_<3;_++){let b=(_+1)%3,y=f[_],E=f[b],M=bu[u[_]],x=bu[u[b]],T=`${y}_${E}`,I=`${E}_${y}`,R=h.get(I);R?(ld.dot(R.normal)<=r&&(d.push(M.x,M.y,M.z),d.push(x.x,x.y,x.z)),h.set(I,null)):h.has(T)||h.set(T,{index0:l[_],index1:l[b],normal:ld.clone()})}}for(let p of h.values())if(p){let{index0:v,index1:g}=p;Mu.fromBufferAttribute(o,v),Su.fromBufferAttribute(o,g),d.push(Mu.x,Mu.y,Mu.z),d.push(Su.x,Su.y,Su.z)}this.setAttribute("position",new Ie(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Zn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ee("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let u=n[s],h=n[s+1]-u,d=(a-u)/h;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new se:new P);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new P,s=[],r=[],a=[],o=new P,c=new it;for(let d=0;d<=e;d++){let p=d/e;s[d]=this.getTangentAt(p,new P)}r[0]=new P,a[0]=new P;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),h<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(Ke(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(o,p))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(Ke(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],d*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},gr=class extends Zn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new se){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=c-this.aX,d=l-this.aY;c=h*u-d*f+this.aX,l=h*f+d*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Qo=class extends gr{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function gp(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,u,f){let h=(a-r)/l-(o-r)/(l+u)+(o-a)/u,d=(o-a)/u-(c-a)/(u+f)+(c-o)/f;h*=u,d*=u,s(a,o,h,d)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var mg=new P,gg=new P,ud=new gp,hd=new gp,fd=new gp,As=class extends Zn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new P){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,u;this.closed||o>0?l=s[(o-1)%r]:(gg.subVectors(s[0],s[1]).add(s[0]),l=gg);let f=s[o%r],h=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(mg.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=mg),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(f),d),v=Math.pow(f.distanceToSquared(h),d),g=Math.pow(h.distanceToSquared(u),d);v<1e-4&&(v=1),p<1e-4&&(p=v),g<1e-4&&(g=v),ud.initNonuniformCatmullRom(l.x,f.x,h.x,u.x,p,v,g),hd.initNonuniformCatmullRom(l.y,f.y,h.y,u.y,p,v,g),fd.initNonuniformCatmullRom(l.z,f.z,h.z,u.z,p,v,g)}else this.curveType==="catmullrom"&&(ud.initCatmullRom(l.x,f.x,h.x,u.x,this.tension),hd.initCatmullRom(l.y,f.y,h.y,u.y,this.tension),fd.initCatmullRom(l.z,f.z,h.z,u.z,this.tension));return n.set(ud.calc(c),hd.calc(c),fd.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new P().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function xg(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,c=i*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*i+t}function L_(i,e){let t=1-i;return t*t*e}function D_(i,e){return 2*(1-i)*i*e}function N_(i,e){return i*i*e}function Do(i,e,t,n){return L_(i,e)+D_(i,t)+N_(i,n)}function U_(i,e){let t=1-i;return t*t*t*e}function F_(i,e){let t=1-i;return 3*t*t*i*e}function O_(i,e){return 3*(1-i)*i*i*e}function B_(i,e){return i*i*i*e}function No(i,e,t,n,s){return U_(i,e)+F_(i,t)+O_(i,n)+B_(i,s)}var Aa=class extends Zn{constructor(e=new se,t=new se,n=new se,s=new se){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new se){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(No(e,s.x,r.x,a.x,o.x),No(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},jo=class extends Zn{constructor(e=new P,t=new P,n=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new P){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(No(e,s.x,r.x,a.x,o.x),No(e,s.y,r.y,a.y,o.y),No(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ra=class extends Zn{constructor(e=new se,t=new se){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new se){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ec=class extends Zn{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ca=class extends Zn{constructor(e=new se,t=new se,n=new se){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new se){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Do(e,s.x,r.x,a.x),Do(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ia=class extends Zn{constructor(e=new P,t=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new P){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Do(e,s.x,r.x,a.x),Do(e,s.y,r.y,a.y),Do(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Pa=class extends Zn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new se){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],u=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(xg(o,c.x,l.x,u.x,f.x),xg(o,c.y,l.y,u.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new se().fromArray(s))}return this}},eh=Object.freeze({__proto__:null,ArcCurve:Qo,CatmullRomCurve3:As,CubicBezierCurve:Aa,CubicBezierCurve3:jo,EllipseCurve:gr,LineCurve:Ra,LineCurve3:ec,QuadraticBezierCurve:Ca,QuadraticBezierCurve3:Ia,SplineCurve:Pa}),tc=class extends Zn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new eh[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new eh[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Rs=class extends tc{constructor(e){super(),this.type="Path",this.currentPoint=new se,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ra(this.currentPoint.clone(),new se(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Ca(this.currentPoint.clone(),new se(e,t),new se(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new Aa(this.currentPoint.clone(),new se(e,t),new se(n,s),new se(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Pa(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,s,r,a,o,c),this}absellipse(e,t,n,s,r,a,o,c){let l=new gr(e,t,n,s,r,a,o,c);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ui=class extends Rs{constructor(e){super(e),this.uuid=hi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Rs().fromJSON(s))}return this}};function z_(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=J0(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=W_(i,e,r,t)),i.length>80*t){o=i[0],c=i[1];let u=o,f=c;for(let h=t;h<s;h+=t){let d=i[h],p=i[h+1];d<o&&(o=d),p<c&&(c=p),d>u&&(u=d),p>f&&(f=p)}l=Math.max(u-o,f-c),l=l!==0?32767/l:0}return nc(r,a,t,o,c,l,0),a}function J0(i,e,t,n,s){let r;if(s===ty(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=vg(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=vg(a/n|0,i[a],i[a+1],r);return r&&La(r,r.next)&&(sc(r),r=r.next),r}function xr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(La(t,t.next)||Gt(t.prev,t,t.next)===0)){if(sc(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function nc(i,e,t,n,s,r,a){if(!i)return;!a&&r&&$_(i,n,s,r);let o=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?H_(i,n,s,r):k_(i)){e.push(c.i,i.i,l.i),sc(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=G_(xr(i),e),nc(i,e,t,n,s,r,2)):a===2&&V_(i,e,t,n,s,r):nc(xr(i),e,t,n,s,r,1);break}}}function k_(i){let e=i.prev,t=i,n=i.next;if(Gt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,c=t.y,l=n.y,u=Math.min(s,r,a),f=Math.min(o,c,l),h=Math.max(s,r,a),d=Math.max(o,c,l),p=n.next;for(;p!==e;){if(p.x>=u&&p.x<=h&&p.y>=f&&p.y<=d&&Co(s,o,r,c,a,l,p.x,p.y)&&Gt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function H_(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Gt(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,u=s.y,f=r.y,h=a.y,d=Math.min(o,c,l),p=Math.min(u,f,h),v=Math.max(o,c,l),g=Math.max(u,f,h),m=Sd(d,p,e,t,n),_=Sd(v,g,e,t,n),b=i.prevZ,y=i.nextZ;for(;b&&b.z>=m&&y&&y.z<=_;){if(b.x>=d&&b.x<=v&&b.y>=p&&b.y<=g&&b!==s&&b!==a&&Co(o,u,c,f,l,h,b.x,b.y)&&Gt(b.prev,b,b.next)>=0||(b=b.prevZ,y.x>=d&&y.x<=v&&y.y>=p&&y.y<=g&&y!==s&&y!==a&&Co(o,u,c,f,l,h,y.x,y.y)&&Gt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;b&&b.z>=m;){if(b.x>=d&&b.x<=v&&b.y>=p&&b.y<=g&&b!==s&&b!==a&&Co(o,u,c,f,l,h,b.x,b.y)&&Gt(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;y&&y.z<=_;){if(y.x>=d&&y.x<=v&&y.y>=p&&y.y<=g&&y!==s&&y!==a&&Co(o,u,c,f,l,h,y.x,y.y)&&Gt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function G_(i,e){let t=i;do{let n=t.prev,s=t.next.next;!La(n,s)&&Q0(n,t,t.next,s)&&ic(n,s)&&ic(s,n)&&(e.push(n.i,t.i,s.i),sc(t),sc(t.next),t=i=s),t=t.next}while(t!==i);return xr(t)}function V_(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Q_(a,o)){let c=j0(a,o);a=xr(a,a.next),c=xr(c,c.next),nc(a,e,t,n,s,r,0),nc(c,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function W_(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,c=r<a-1?e[r+1]*n:i.length,l=J0(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push(K_(l))}s.sort(X_);for(let r=0;r<s.length;r++)t=q_(s[r],t);return t}function X_(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function q_(i,e){let t=Y_(i,e);if(!t)return e;let n=j0(t,i);return xr(n,n.next),xr(t,t.next)}function Y_(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(La(i,t))return t;do{if(La(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,a=t.x<t.next.x?t:t.next,f===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,c=a.x,l=a.y,u=1/0;t=a;do{if(n>=t.x&&t.x>=c&&n!==t.x&&K0(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let f=Math.abs(s-t.y)/(n-t.x);ic(t,i)&&(f<u||f===u&&(t.x>a.x||t.x===a.x&&Z_(a,t)))&&(a=t,u=f)}t=t.next}while(t!==o);return a}function Z_(i,e){return Gt(i.prev,i,e.prev)<0&&Gt(e.next,i,i.next)<0}function $_(i,e,t,n){let s=i;do s.z===0&&(s.z=Sd(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,J_(s)}function J_(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Sd(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function K_(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function K0(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Co(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&K0(i,e,t,n,s,r,a,o)}function Q_(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!j_(i,e)&&(ic(i,e)&&ic(e,i)&&ey(i,e)&&(Gt(i.prev,i,e.prev)||Gt(i,e.prev,e))||La(i,e)&&Gt(i.prev,i,i.next)>0&&Gt(e.prev,e,e.next)>0)}function Gt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function La(i,e){return i.x===e.x&&i.y===e.y}function Q0(i,e,t,n){let s=Eu(Gt(i,e,t)),r=Eu(Gt(i,e,n)),a=Eu(Gt(t,n,i)),o=Eu(Gt(t,n,e));return!!(s!==r&&a!==o||s===0&&Tu(i,t,e)||r===0&&Tu(i,n,e)||a===0&&Tu(t,i,n)||o===0&&Tu(t,e,n))}function Tu(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Eu(i){return i>0?1:i<0?-1:0}function j_(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Q0(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function ic(i,e){return Gt(i.prev,i,i.next)<0?Gt(i,e,i.next)>=0&&Gt(i,i.prev,e)>=0:Gt(i,e,i.prev)<0||Gt(i,i.next,e)<0}function ey(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function j0(i,e){let t=bd(i.i,i.x,i.y),n=bd(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function vg(i,e,t,n){let s=bd(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function sc(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function bd(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ty(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Td=class{static triangulate(e,t,n=2){return z_(e,t,n)}},si=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];_g(e),yg(n,e);let a=e.length;t.forEach(_g);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,yg(n,t[c]);let o=Td.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function _g(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function yg(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var rc=class i extends We{constructor(e=new Ui([new se(.5,.5),new se(-.5,.5),new se(-.5,-.5),new se(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,c=e.length;o<c;o++){let l=e[o];a(l)}this.setAttribute("position",new Ie(s,3)),this.setAttribute("uv",new Ie(r,2)),this.computeVertexNormals();function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:ny,b,y=!1,E,M,x,T;if(m){b=m.getSpacedPoints(u),y=!0,h=!1;let re=m.isCatmullRomCurve3?m.closed:!1;E=m.computeFrenetFrames(u,re),M=new P,x=new P,T=new P}h||(g=0,d=0,p=0,v=0);let I=o.extractPoints(l),R=I.shape,L=I.holes;!si.isClockWise(R)&&(R=R.reverse());for(let re=0,xe=L.length;re<xe;re++){let pe=L[re];si.isClockWise(pe)&&(L[re]=pe.reverse())}function U(re){let pe=10000000000000001e-36,Le=re[0];for(let be=1;be<=re.length;be++){let at=be%re.length,Ve=re[at],dt=Ve.x-Le.x,xt=Ve.y-Le.y,bt=dt*dt+xt*xt,H=Math.max(Math.abs(Ve.x),Math.abs(Ve.y),Math.abs(Le.x),Math.abs(Le.y)),Qt=pe*H*H;if(bt<=Qt){re.splice(at,1),be--;continue}Le=Ve}}U(R),L.forEach(U);let z=L.length,N=R;for(let re=0;re<z;re++){let xe=L[re];R=R.concat(xe)}function B(re,xe,pe){return xe||ze("ExtrudeGeometry: vec does not exist"),re.clone().addScaledVector(xe,pe)}let V=R.length;function J(re,xe,pe){let Le,be,at,Ve=re.x-xe.x,dt=re.y-xe.y,xt=pe.x-re.x,bt=pe.y-re.y,H=Ve*Ve+dt*dt,Qt=Ve*bt-dt*xt;if(Math.abs(Qt)>Number.EPSILON){let pt=Math.sqrt(H),Ct=Math.sqrt(xt*xt+bt*bt),me=xe.x-dt/pt,Wt=xe.y+Ve/pt,Je=pe.x-bt/Ct,nt=pe.y+xt/Ct,C=((Je-me)*bt-(nt-Wt)*xt)/(Ve*bt-dt*xt);Le=me+Ve*C-re.x,be=Wt+dt*C-re.y;let w=Le*Le+be*be;if(w<=2)return new se(Le,be);at=Math.sqrt(w/2)}else{let pt=!1;Ve>Number.EPSILON?xt>Number.EPSILON&&(pt=!0):Ve<-Number.EPSILON?xt<-Number.EPSILON&&(pt=!0):Math.sign(dt)===Math.sign(bt)&&(pt=!0),pt?(Le=-dt,be=Ve,at=Math.sqrt(H)):(Le=Ve,be=dt,at=Math.sqrt(H/2))}return new se(Le/at,be/at)}let W=[];for(let re=0,xe=N.length,pe=xe-1,Le=re+1;re<xe;re++,pe++,Le++)pe===xe&&(pe=0),Le===xe&&(Le=0),W[re]=J(N[re],N[pe],N[Le]);let K=[],ne,ae=W.concat();for(let re=0,xe=z;re<xe;re++){let pe=L[re];ne=[];for(let Le=0,be=pe.length,at=be-1,Ve=Le+1;Le<be;Le++,at++,Ve++)at===be&&(at=0),Ve===be&&(Ve=0),ne[Le]=J(pe[Le],pe[at],pe[Ve]);K.push(ne),ae=ae.concat(ne)}let Ne;if(g===0)Ne=si.triangulateShape(N,L);else{let re=[],xe=[];for(let pe=0;pe<g;pe++){let Le=pe/g,be=d*Math.cos(Le*Math.PI/2),at=p*Math.sin(Le*Math.PI/2)+v;for(let Ve=0,dt=N.length;Ve<dt;Ve++){let xt=B(N[Ve],W[Ve],at);Ye(xt.x,xt.y,-be),Le===0&&re.push(xt)}for(let Ve=0,dt=z;Ve<dt;Ve++){let xt=L[Ve];ne=K[Ve];let bt=[];for(let H=0,Qt=xt.length;H<Qt;H++){let pt=B(xt[H],ne[H],at);Ye(pt.x,pt.y,-be),Le===0&&bt.push(pt)}Le===0&&xe.push(bt)}}Ne=si.triangulateShape(re,xe)}let G=Ne.length,Q=p+v;for(let re=0;re<V;re++){let xe=h?B(R[re],ae[re],Q):R[re];y?(x.copy(E.normals[0]).multiplyScalar(xe.x),M.copy(E.binormals[0]).multiplyScalar(xe.y),T.copy(b[0]).add(x).add(M),Ye(T.x,T.y,T.z)):Ye(xe.x,xe.y,0)}for(let re=1;re<=u;re++)for(let xe=0;xe<V;xe++){let pe=h?B(R[xe],ae[xe],Q):R[xe];y?(x.copy(E.normals[re]).multiplyScalar(pe.x),M.copy(E.binormals[re]).multiplyScalar(pe.y),T.copy(b[re]).add(x).add(M),Ye(T.x,T.y,T.z)):Ye(pe.x,pe.y,f/u*re)}for(let re=g-1;re>=0;re--){let xe=re/g,pe=d*Math.cos(xe*Math.PI/2),Le=p*Math.sin(xe*Math.PI/2)+v;for(let be=0,at=N.length;be<at;be++){let Ve=B(N[be],W[be],Le);Ye(Ve.x,Ve.y,f+pe)}for(let be=0,at=L.length;be<at;be++){let Ve=L[be];ne=K[be];for(let dt=0,xt=Ve.length;dt<xt;dt++){let bt=B(Ve[dt],ne[dt],Le);y?Ye(bt.x,bt.y+b[u-1].y,b[u-1].x+pe):Ye(bt.x,bt.y,f+pe)}}}ue(),Pe();function ue(){let re=s.length/3;if(h){let xe=0,pe=V*xe;for(let Le=0;Le<G;Le++){let be=Ne[Le];Ut(be[2]+pe,be[1]+pe,be[0]+pe)}xe=u+g*2,pe=V*xe;for(let Le=0;Le<G;Le++){let be=Ne[Le];Ut(be[0]+pe,be[1]+pe,be[2]+pe)}}else{for(let xe=0;xe<G;xe++){let pe=Ne[xe];Ut(pe[2],pe[1],pe[0])}for(let xe=0;xe<G;xe++){let pe=Ne[xe];Ut(pe[0]+V*u,pe[1]+V*u,pe[2]+V*u)}}n.addGroup(re,s.length/3-re,0)}function Pe(){let re=s.length/3,xe=0;_e(N,xe),xe+=N.length;for(let pe=0,Le=L.length;pe<Le;pe++){let be=L[pe];_e(be,xe),xe+=be.length}n.addGroup(re,s.length/3-re,1)}function _e(re,xe){let pe=re.length;for(;--pe>=0;){let Le=pe,be=pe-1;be<0&&(be=re.length-1);for(let at=0,Ve=u+g*2;at<Ve;at++){let dt=V*at,xt=V*(at+1),bt=xe+Le+dt,H=xe+be+dt,Qt=xe+be+xt,pt=xe+Le+xt;$e(bt,H,Qt,pt)}}}function Ye(re,xe,pe){c.push(re),c.push(xe),c.push(pe)}function Ut(re,xe,pe){ut(re),ut(xe),ut(pe);let Le=s.length/3,be=_.generateTopUV(n,s,Le-3,Le-2,Le-1);_t(be[0]),_t(be[1]),_t(be[2])}function $e(re,xe,pe,Le){ut(re),ut(xe),ut(Le),ut(xe),ut(pe),ut(Le);let be=s.length/3,at=_.generateSideWallUV(n,s,be-6,be-3,be-2,be-1);_t(at[0]),_t(at[1]),_t(at[3]),_t(at[1]),_t(at[2]),_t(at[3])}function ut(re){s.push(c[re*3+0]),s.push(c[re*3+1]),s.push(c[re*3+2])}function _t(re){r.push(re.x),r.push(re.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return iy(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new eh[s.type]().fromJSON(s)),new i(n,e.options)}},ny={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],c=e[n*3+1],l=e[s*3],u=e[s*3+1];return[new se(r,a),new se(o,c),new se(l,u)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[n*3],u=e[n*3+1],f=e[n*3+2],h=e[s*3],d=e[s*3+1],p=e[s*3+2],v=e[r*3],g=e[r*3+1],m=e[r*3+2];return Math.abs(o-u)<Math.abs(a-l)?[new se(a,1-c),new se(l,1-f),new se(h,1-p),new se(v,1-m)]:[new se(o,1-c),new se(u,1-f),new se(d,1-p),new se(g,1-m)]}};function iy(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var vr=class i extends ts{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},ac=class i extends We{constructor(e=[new se(0,-.5),new se(.5,0),new se(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Ke(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],u=1/t,f=new P,h=new se,d=new P,p=new P,v=new P,g=0,m=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:g=e[_+1].x-e[_].x,m=e[_+1].y-e[_].y,d.x=m*1,d.y=-g,d.z=m*0,v.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:v.normalize(),c.push(v.x,v.y,v.z);break;default:g=e[_+1].x-e[_].x,m=e[_+1].y-e[_].y,d.x=m*1,d.y=-g,d.z=m*0,p.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),c.push(d.x,d.y,d.z),v.copy(p)}for(let _=0;_<=t;_++){let b=n+_*u*s,y=Math.sin(b),E=Math.cos(b);for(let M=0;M<=e.length-1;M++){f.x=e[M].x*y,f.y=e[M].y,f.z=e[M].x*E,a.push(f.x,f.y,f.z),h.x=_/t,h.y=M/(e.length-1),o.push(h.x,h.y);let x=c[3*M+0]*y,T=c[3*M+1],I=c[3*M+0]*E;l.push(x,T,I)}}for(let _=0;_<t;_++)for(let b=0;b<e.length-1;b++){let y=b+_*e.length,E=y,M=y+e.length,x=y+e.length+1,T=y+1;r.push(E,M,T),r.push(x,T,M)}this.setIndex(r),this.setAttribute("position",new Ie(a,3)),this.setAttribute("uv",new Ie(o,2)),this.setAttribute("normal",new Ie(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},Da=class i extends ts{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},mn=class i extends We{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,u=c+1,f=e/o,h=t/c,d=[],p=[],v=[],g=[];for(let m=0;m<u;m++){let _=m*h-a;for(let b=0;b<l;b++){let y=b*f-r;p.push(y,-_,0),v.push(0,0,1),g.push(b/o),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let _=0;_<o;_++){let b=_+l*m,y=_+l*(m+1),E=_+1+l*(m+1),M=_+1+l*m;d.push(b,y,M),d.push(y,E,M)}this.setIndex(d),this.setAttribute("position",new Ie(p,3)),this.setAttribute("normal",new Ie(v,3)),this.setAttribute("uv",new Ie(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},oc=class i extends We{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],c=[],l=[],u=[],f=e,h=(t-e)/s,d=new P,p=new se;for(let v=0;v<=s;v++){for(let g=0;g<=n;g++){let m=r+g/n*a;d.x=f*Math.cos(m),d.y=f*Math.sin(m),c.push(d.x,d.y,d.z),l.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,u.push(p.x,p.y)}f+=h}for(let v=0;v<s;v++){let g=v*(n+1);for(let m=0;m<n;m++){let _=m+g,b=_,y=_+n+1,E=_+n+2,M=_+1;o.push(b,y,M),o.push(y,E,M)}}this.setIndex(o),this.setAttribute("position",new Ie(c,3)),this.setAttribute("normal",new Ie(l,3)),this.setAttribute("uv",new Ie(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},_r=class i extends We{constructor(e=new Ui([new se(0,.5),new se(-.5,-.5),new se(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let u=0;u<e.length;u++)l(e[u]),this.addGroup(o,c,u),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new Ie(s,3)),this.setAttribute("normal",new Ie(r,3)),this.setAttribute("uv",new Ie(a,2));function l(u){let f=s.length/3,h=u.extractPoints(t),d=h.shape,p=h.holes;si.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,m=p.length;g<m;g++){let _=p[g];si.isClockWise(_)===!0&&(p[g]=_.reverse())}let v=si.triangulateShape(d,p);for(let g=0,m=p.length;g<m;g++){let _=p[g];d=d.concat(_)}for(let g=0,m=d.length;g<m;g++){let _=d[g];s.push(_.x,_.y,0),r.push(0,0,1),a.push(_.x,_.y)}for(let g=0,m=v.length;g<m;g++){let _=v[g],b=_[0]+f,y=_[1]+f,E=_[2]+f;n.push(b,y,E),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return sy(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};function sy(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var ns=class i extends We{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,u=[],f=new P,h=new P,d=[],p=[],v=[],g=[];for(let m=0;m<=n;m++){let _=[],b=m/n,y=a+b*o,E=e*Math.cos(y),M=Math.sqrt(e*e-E*E),x=0;m===0&&a===0?x=.5/t:m===n&&c===Math.PI&&(x=-.5/t);for(let T=0;T<=t;T++){let I=T/t,R=s+I*r;f.x=-M*Math.cos(R),f.y=E,f.z=M*Math.sin(R),p.push(f.x,f.y,f.z),h.copy(f).normalize(),v.push(h.x,h.y,h.z),g.push(I+x,1-b),_.push(l++)}u.push(_)}for(let m=0;m<n;m++)for(let _=0;_<t;_++){let b=u[m][_+1],y=u[m][_],E=u[m+1][_],M=u[m+1][_+1];(m!==0||a>0)&&d.push(b,y,M),(m!==n-1||c<Math.PI)&&d.push(y,E,M)}this.setIndex(d),this.setAttribute("position",new Ie(p,3)),this.setAttribute("normal",new Ie(v,3)),this.setAttribute("uv",new Ie(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},cc=class i extends ts{constructor(e=1,t=0){let n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],s=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,s,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},lc=class i extends We{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],u=[],f=[],h=new P,d=new P,p=new P;for(let v=0;v<=n;v++){let g=a+v/n*o;for(let m=0;m<=s;m++){let _=m/s*r;d.x=(e+t*Math.cos(g))*Math.cos(_),d.y=(e+t*Math.cos(g))*Math.sin(_),d.z=t*Math.sin(g),l.push(d.x,d.y,d.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),p.subVectors(d,h).normalize(),u.push(p.x,p.y,p.z),f.push(m/s),f.push(v/n)}}for(let v=1;v<=n;v++)for(let g=1;g<=s;g++){let m=(s+1)*v+g-1,_=(s+1)*(v-1)+g-1,b=(s+1)*(v-1)+g,y=(s+1)*v+g;c.push(m,_,y),c.push(_,b,y)}this.setIndex(c),this.setAttribute("position",new Ie(l,3)),this.setAttribute("normal",new Ie(u,3)),this.setAttribute("uv",new Ie(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}},uc=class i extends We{constructor(e=1,t=.4,n=64,s=8,r=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:s,p:r,q:a},n=Math.floor(n),s=Math.floor(s);let o=[],c=[],l=[],u=[],f=new P,h=new P,d=new P,p=new P,v=new P,g=new P,m=new P;for(let b=0;b<=n;++b){let y=b/n*r*Math.PI*2;_(y,r,a,e,d),_(y+.01,r,a,e,p),g.subVectors(p,d),m.addVectors(p,d),v.crossVectors(g,m),m.crossVectors(v,g),v.normalize(),m.normalize();for(let E=0;E<=s;++E){let M=E/s*Math.PI*2,x=-t*Math.cos(M),T=t*Math.sin(M);f.x=d.x+(x*m.x+T*v.x),f.y=d.y+(x*m.y+T*v.y),f.z=d.z+(x*m.z+T*v.z),c.push(f.x,f.y,f.z),h.subVectors(f,d).normalize(),l.push(h.x,h.y,h.z),u.push(b/n),u.push(E/s)}}for(let b=1;b<=n;b++)for(let y=1;y<=s;y++){let E=(s+1)*(b-1)+(y-1),M=(s+1)*b+(y-1),x=(s+1)*b+y,T=(s+1)*(b-1)+y;o.push(E,M,T),o.push(M,x,T)}this.setIndex(o),this.setAttribute("position",new Ie(c,3)),this.setAttribute("normal",new Ie(l,3)),this.setAttribute("uv",new Ie(u,2));function _(b,y,E,M,x){let T=Math.cos(b),I=Math.sin(b),R=E/y*b,L=Math.cos(R);x.x=M*(2+L)*.5*T,x.y=M*(2+L)*I*.5,x.z=M*Math.sin(R)*.5}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},Cs=class i extends We{constructor(e=new Ia(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new P,c=new P,l=new se,u=new P,f=[],h=[],d=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new Ie(f,3)),this.setAttribute("normal",new Ie(h,3)),this.setAttribute("uv",new Ie(d,2));function v(){for(let b=0;b<t;b++)g(b);g(r===!1?t:0),_(),m()}function g(b){u=e.getPointAt(b/t,u);let y=a.normals[b],E=a.binormals[b];for(let M=0;M<=s;M++){let x=M/s*Math.PI*2,T=Math.sin(x),I=-Math.cos(x);c.x=I*y.x+T*E.x,c.y=I*y.y+T*E.y,c.z=I*y.z+T*E.z,c.normalize(),h.push(c.x,c.y,c.z),o.x=u.x+n*c.x,o.y=u.y+n*c.y,o.z=u.z+n*c.z,f.push(o.x,o.y,o.z)}}function m(){for(let b=1;b<=t;b++)for(let y=1;y<=s;y++){let E=(s+1)*(b-1)+(y-1),M=(s+1)*b+(y-1),x=(s+1)*b+y,T=(s+1)*(b-1)+y;p.push(E,M,T),p.push(M,x,T)}}function _(){for(let b=0;b<=t;b++)for(let y=0;y<=s;y++)l.x=b/t,l.y=y/s,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new eh[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},hc=class extends We{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,s=new P,r=new P;if(e.index!==null){let a=e.attributes.position,o=e.index,c=e.groups;c.length===0&&(c=[{start:0,count:o.count,materialIndex:0}]);for(let l=0,u=c.length;l<u;++l){let f=c[l],h=f.start,d=f.count;for(let p=h,v=Math.min(o.count,h+d);p<v;p+=3)for(let g=0;g<3;g++){let m=o.getX(p+g),_=o.getX(p+(g+1)%3);s.fromBufferAttribute(a,m),r.fromBufferAttribute(a,_),Mg(s,r,n)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}}else{let a=e.attributes.position;for(let o=0,c=a.count/3;o<c;o++)for(let l=0;l<3;l++){let u=3*o+l,f=3*o+(l+1)%3;s.fromBufferAttribute(a,u),r.fromBufferAttribute(a,f),Mg(s,r,n)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new Ie(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function Mg(i,e,t){let n=`${i.x},${i.y},${i.z}-${e.x},${e.y},${e.z}`,s=`${e.x},${e.y},${e.z}-${i.x},${i.y},${i.z}`;return t.has(n)===!0||t.has(s)===!0?!1:(t.add(n),t.add(s),!0)}var Sg=Object.freeze({__proto__:null,BoxGeometry:Yn,CapsuleGeometry:$o,CircleGeometry:mr,ConeGeometry:wa,CylinderGeometry:oi,DodecahedronGeometry:Jo,EdgesGeometry:Ko,ExtrudeGeometry:rc,IcosahedronGeometry:vr,LatheGeometry:ac,OctahedronGeometry:Da,PlaneGeometry:mn,PolyhedronGeometry:ts,RingGeometry:oc,ShapeGeometry:_r,SphereGeometry:ns,TetrahedronGeometry:cc,TorusGeometry:lc,TorusKnotGeometry:uc,TubeGeometry:Cs,WireframeGeometry:hc}),fc=class extends sn{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new he(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function Lr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(bg(s))s.isRenderTargetTexture?(Ee("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(bg(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Ln(i){let e={};for(let t=0;t<i.length;t++){let n=Lr(i[t]);for(let s in n)e[s]=n[s]}return e}function bg(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function ry(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function xp(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:gt.workingColorSpace}var vp={clone:Lr,merge:Ln},ay=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,oy=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Vt=class extends sn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ay,this.fragmentShader=oy,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Lr(e.uniforms),this.uniformsGroups=ry(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new he().setHex(s.value);break;case"v2":this.uniforms[n].value=new se().fromArray(s.value);break;case"v3":this.uniforms[n].value=new P().fromArray(s.value);break;case"v4":this.uniforms[n].value=new St().fromArray(s.value);break;case"m3":this.uniforms[n].value=new st().fromArray(s.value);break;case"m4":this.uniforms[n].value=new it().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Na=class extends Vt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Sn=class extends sn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new he(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new he(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hi,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Fi=class extends Sn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new se(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new he(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new he(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new he(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return Ke(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return yn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){yn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},dc=class extends sn{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new he(16777215),this.specular=new he(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new he(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hi,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.combine=qa,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},pc=class extends sn{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new he(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new he(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hi,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},mc=class extends sn{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hi,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}},gc=class extends sn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new he(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new he(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hi,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.combine=qa,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ua=class extends sn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=sp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Fa=class extends sn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},xc=class extends sn{constructor(e){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new he(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hi,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={MATCAP:""},this.color.copy(e.color),this.matcap=e.matcap,this.map=e.map,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this.fog=e.fog,this}},vc=class extends pn{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}};function _i(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function la(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function ex(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Ed(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let c=0;c!==e;++c)s[a++]=i[o+c]}return s}function tx(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}function cy(i,e,t,n,s=30){let r=i.clone();r.name=e;let a=[];for(let c=0;c<r.tracks.length;++c){let l=r.tracks[c],u=l.getValueSize(),f=[],h=[];for(let d=0;d<l.times.length;++d){let p=l.times[d]*s;if(!(p<t||p>=n)){f.push(l.times[d]);for(let v=0;v<u;++v)h.push(l.values[d*u+v])}}f.length!==0&&(l.times=_i(f,l.times.constructor),l.values=_i(h,l.values.constructor),a.push(l))}r.tracks=a;let o=1/0;for(let c=0;c<r.tracks.length;++c)o>r.tracks[c].times[0]&&(o=r.tracks[c].times[0]);for(let c=0;c<r.tracks.length;++c)r.tracks[c].shift(-1*o);return r.resetDuration(),r}function ly(i,e=0,t=i,n=30){n<=0&&(n=30);let s=t.tracks.length,r=e/n;for(let a=0;a<s;++a){let o=t.tracks[a],c=o.ValueTypeName;if(c==="bool"||c==="string")continue;let l=i.tracks.find(function(m){return m.name===o.name&&m.ValueTypeName===c});if(l===void 0)continue;let u=0,f=o.getValueSize();o.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(u=f/3);let h=0,d=l.getValueSize();l.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(h=d/3);let p=o.times.length-1,v;if(r<=o.times[0]){let m=u,_=f-u;v=o.values.slice(m,_)}else if(r>=o.times[p]){let m=p*f+u,_=m+f-u;v=o.values.slice(m,_)}else{let m=o.createInterpolant();m.evaluate(r),v=m.resultBuffer.slice()}c==="quaternion"&&new dn().fromArray(v).normalize().conjugate().toArray(v);let g=l.times.length;for(let m=0;m<g;++m)if(c==="quaternion")for(let _=0;_<d;_+=4){let b=m*d+_;dn.multiplyQuaternionsFlat(l.values,b,v,0,l.values,b)}else{let _=m*d+h,b=d-h*2;for(let y=0;y<b;++y)l.values[_+y]-=v[y]}}return i.blendMode=of,i}var th=class{static convertArray(e,t){return _i(e,t)}static isTypedArray(e){return H0(e)}static hasTangents(e){return la(e)}static getKeyframeOrder(e){return ex(e)}static sortedArray(e,t,n){return Ed(e,t,n)}static flattenJSON(e,t,n,s){tx(e,t,n,s)}static subclip(e,t,n,s,r=30){return cy(e,t,n,s,r)}static makeClipAdditive(e,t=0,n=e,s=30){return ly(e,t,n,s)}},is=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let a;n:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break t}a=t.length;break n}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break t}a=n,n=0;break n}break e}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},_c=class extends is{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:xs,endingEnd:xs}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case vs:r=e,o=2*t-n;break;case pa:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case vs:a=e,c=2*n-t;break;case pa:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,d=this._weightNext,p=(n-t)/(s-t),v=p*p,g=v*p,m=-h*g+2*h*v-h*p,_=(1+h)*g+(-1.5-2*h)*v+(-.5+h)*p+1,b=(-1-d)*g+(1.5+d)*v+.5*p,y=d*g-d*v;for(let E=0;E!==o;++E)r[E]=m*a[u+E]+_*a[l+E]+b*a[c+E]+y*a[f+E];return r}},Oa=class extends is{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=(n-t)/(s-t),f=1-u;for(let h=0;h!==o;++h)r[h]=a[l+h]*f+a[c+h]*u;return r}},yc=class extends is{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Mc=class extends is{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this.inTangents,f=this.outTangents;if(!u||!f){let p=(n-t)/(s-t),v=1-p;for(let g=0;g!==o;++g)r[g]=a[l+g]*v+a[c+g]*p;return r}let h=o*2,d=e-1;for(let p=0;p!==o;++p){let v=a[l+p],g=a[c+p],m=d*h+p*2,_=f[m],b=f[m+1],y=e*h+p*2,E=u[y],M=u[y+1],x=hy(n,t,_,E,s);r[p]=nx(x,v,b,M,g)}return r}};function nx(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function uy(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function hy(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=nx(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let c=uy(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Hn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=_i(t,this.TimeBufferType),this.values=_i(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:_i(e.times,Array),values:_i(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),la(e.settings)&&(n.settings={inTangents:_i(e.settings.inTangents,Array),outTangents:_i(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new yc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Oa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new _c(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Mc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case da:t=this.InterpolantFactoryMethodDiscrete;break;case Go:t=this.InterpolantFactoryMethodLinear;break;case Io:t=this.InterpolantFactoryMethodSmooth;break;case Ou:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ee("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return da;case this.InterpolantFactoryMethodLinear:return Go;case this.InterpolantFactoryMethodSmooth:return Io;case this.InterpolantFactoryMethodBezier:return Ou}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;la(this.settings)&&(Tg(this.settings.inTangents,e),Tg(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;la(this.settings)&&(Eg(this.settings.inTangents,e),Eg(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ze("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ze("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){ze("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){ze("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&H0(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){ze("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Io,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],u=e[o+1];if(l!==u&&(o!==1||l!==e[0]))if(s)c=!0;else{let f=o*n,h=f-n,d=f+n;for(let p=0;p!==n;++p){let v=t[f+p];if(v!==t[h+p]||v!==t[d+p]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let f=o*n,h=a*n;for(let d=0;d!==n;++d)t[h+d]=t[f+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,la(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Tg(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Eg(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Hn.prototype.ValueTypeName="";Hn.prototype.TimeBufferType=Float32Array;Hn.prototype.ValueBufferType=Float32Array;Hn.prototype.DefaultInterpolation=Go;var Oi=class extends Hn{constructor(e,t,n){super(e,t,n)}};Oi.prototype.ValueTypeName="bool";Oi.prototype.ValueBufferType=Array;Oi.prototype.DefaultInterpolation=da;Oi.prototype.InterpolantFactoryMethodLinear=void 0;Oi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ba=class extends Hn{constructor(e,t,n,s){super(e,t,n,s)}};Ba.prototype.ValueTypeName="color";var yr=class extends Hn{constructor(e,t,n,s){super(e,t,n,s)}};yr.prototype.ValueTypeName="number";var Sc=class extends is{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let u=l+o;l!==u;l+=4)dn.slerpFlat(r,0,a,l-o,a,l,c);return r}},Mr=class extends Hn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Sc(this.times,this.values,this.getValueSize(),e)}};Mr.prototype.ValueTypeName="quaternion";Mr.prototype.InterpolantFactoryMethodSmooth=void 0;var Bi=class extends Hn{constructor(e,t,n){super(e,t,n)}};Bi.prototype.ValueTypeName="string";Bi.prototype.ValueBufferType=Array;Bi.prototype.DefaultInterpolation=da;Bi.prototype.InterpolantFactoryMethodLinear=void 0;Bi.prototype.InterpolantFactoryMethodSmooth=void 0;var za=class extends Hn{constructor(e,t,n,s){super(e,t,n,s)}};za.prototype.ValueTypeName="vector";var Is=class{constructor(e="",t=-1,n=[],s=bl){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=hi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(dy(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(Hn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);let u=ex(c);c=Ed(c,1,u),l=Ed(l,1,u),!s&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new yr(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],u=l.name.match(r);if(u&&u.length>1){let f=u[1],h=s[f];h||(s[f]=h=[]),h.push(l)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function fy(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return yr;case"vector":case"vector2":case"vector3":case"vector4":return za;case"color":return Ba;case"quaternion":return Mr;case"bool":case"boolean":return Oi;case"string":return Bi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function dy(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=fy(i.type);if(i.times===void 0){let n=[],s=[];tx(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),la(i.settings)&&(t.settings={inTangents:_i(i.settings.inTangents,Float32Array),outTangents:_i(i.settings.outTangents,Float32Array)}),t}var yi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(wg(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!wg(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function wg(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var ka=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,f){return l.push(u,f),this},this.removeHandler=function(u){let f=l.indexOf(u);return f!==-1&&l.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=l.length;f<h;f+=2){let d=l[f],p=l[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},_p=new ka,bn=class{constructor(e){this.manager=e!==void 0?e:_p,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};bn.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ji={},wd=class extends Error{constructor(e,t){super(e),this.response=t}},ci=class extends bn{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=yi.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Ji[e]!==void 0){Ji[e].push({onLoad:t,onProgress:n,onError:s});return}Ji[e]=[],Ji[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Ee("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=Ji[e],f=l.body.getReader(),h=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=h?parseInt(h):0,p=d!==0,v=0,g=new ReadableStream({start(m){_();function _(){f.read().then(({done:b,value:y})=>{if(b)m.close();else{v+=y.byteLength;let E=new ProgressEvent("progress",{lengthComputable:p,loaded:v,total:d});for(let M=0,x=u.length;M<x;M++){let T=u[M];T.onProgress&&T.onProgress(E)}m.enqueue(y),_()}},b=>{m.error(b)})}}});return new Response(g)}else throw new wd(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return l.json();default:if(o==="")return l.text();{let f=/charset="?([^;"\s]*)"?/i.exec(o),h=f&&f[1]?f[1].toLowerCase():void 0,d=new TextDecoder(h);return l.arrayBuffer().then(p=>d.decode(p))}}}).then(l=>{yi.add(`file:${e}`,l);let u=Ji[e];delete Ji[e];for(let f=0,h=u.length;f<h;f++){let d=u[f];d.onLoad&&d.onLoad(l)}}).catch(l=>{let u=Ji[e];if(u===void 0)throw this.manager.itemError(e),l;delete Ji[e];for(let f=0,h=u.length;f<h;f++){let d=u[f];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},nh=class extends bn{constructor(e){super(e)}load(e,t,n,s){let r=this,a=new ci(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(o){try{t(r.parse(JSON.parse(o)))}catch(c){s?s(c):ze(c),r.manager.itemError(e)}},n,s)}parse(e){let t=[];for(let n=0;n<e.length;n++){let s=Is.parse(e[n]);t.push(s)}return t}},ih=class extends bn{constructor(e){super(e)}load(e,t,n,s){let r=this,a=[],o=new pr,c=new ci(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(r.withCredentials);let l=0;function u(f){c.load(e[f],function(h){let d=r.parse(h,!0);a[f]={width:d.width,height:d.height,format:d.format,mipmaps:d.mipmaps},l+=1,l===6&&(d.mipmapCount===1&&(o.minFilter=Ot),o.image=a,o.format=d.format,o.needsUpdate=!0,t&&t(o))},n,s)}if(Array.isArray(e))for(let f=0,h=e.length;f<h;++f)u(f);else c.load(e,function(f){let h=r.parse(f,!0);if(h.isCubemap){let d=h.mipmaps.length/h.mipmapCount;for(let p=0;p<d;p++){a[p]={mipmaps:[]};for(let v=0;v<h.mipmapCount;v++)a[p].mipmaps.push(h.mipmaps[p*h.mipmapCount+v]),a[p].format=h.format,a[p].width=h.width,a[p].height=h.height}o.image=a}else o.image.width=h.width,o.image.height=h.height,o.mipmaps=h.mipmaps;h.mipmapCount===1&&(o.minFilter=Ot),o.format=h.format,o.needsUpdate=!0,t&&t(o)},n,s);return o}},ia=new WeakMap,Ps=class extends bn{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=yi.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let f=ia.get(a);f===void 0&&(f=[],ia.set(a,f)),f.push({onLoad:t,onError:s})}return a}let o=xa("img");function c(){u(),t&&t(this);let f=ia.get(this)||[];for(let h=0;h<f.length;h++){let d=f[h];d.onLoad&&d.onLoad(this)}ia.delete(this),r.manager.itemEnd(e)}function l(f){u(),s&&s(f),yi.remove(`image:${e}`);let h=ia.get(this)||[];for(let d=0;d<h.length;d++){let p=h[d];p.onError&&p.onError(f)}ia.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),yi.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},sh=class extends bn{constructor(e){super(e)}load(e,t,n,s){let r=new ws;r.colorSpace=_n;let a=new Ps(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path);let o=0;function c(l){a.load(e[l],function(u){r.images[l]=u,o++,o===6&&(r.needsUpdate=!0,t&&t(r))},void 0,s)}for(let l=0;l<e.length;++l)c(l);return r}},rh=class extends bn{constructor(e){super(e)}load(e,t,n,s){let r=this,a=new Bn,o=new ci(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(r.withCredentials),o.load(e,function(c){let l;try{l=r.parse(c)}catch(u){s!==void 0?s(u):ze(u);return}r._applyTexData(a,l),t&&t(a,l)},n,s),a}createDataTexture(e){let t=new Bn;return this._applyTexData(t,this.parse(e)),t}_applyTexData(e,t){t.image!==void 0?e.image=t.image:t.data!==void 0&&(e.image.width=t.width,e.image.height=t.height,e.image.data=t.data),e.wrapS=t.wrapS!==void 0?t.wrapS:On,e.wrapT=t.wrapT!==void 0?t.wrapT:On,e.magFilter=t.magFilter!==void 0?t.magFilter:Ot,e.minFilter=t.minFilter!==void 0?t.minFilter:Ot,e.anisotropy=t.anisotropy!==void 0?t.anisotropy:1,t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.mipmaps!==void 0&&(e.mipmaps=t.mipmaps,e.minFilter=ki),t.mipmapCount===1&&(e.minFilter=Ot),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),e.needsUpdate=!0}},ah=class extends bn{constructor(e){super(e)}load(e,t,n,s){let r=new Zt,a=new Ps(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},bi=class extends Tt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new he(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Sr=class extends bi{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new he(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},dd=new it,Ag=new P,Rg=new P,br=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new se(512,512),this.mapType=Gn,this.map=null,this.mapPass=null,this.matrix=new it,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Di,this._frameExtents=new se(1,1),this._viewportCount=1,this._viewports=[new St(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Ag.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ag),Rg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Rg),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){dd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(dd,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===_s||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(dd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},wu=new P,Au=new dn,Pi=new P,Tr=class extends Tt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new it,this.projectionMatrix=new it,this.projectionMatrixInverse=new it,this.coordinateSystem=Xn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(wu,Au,Pi),Pi.x===1&&Pi.y===1&&Pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wu,Au,Pi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(wu,Au,Pi),Pi.x===1&&Pi.y===1&&Pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wu,Au,Pi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ms=new P,Cg=new se,Ig=new se,Jt=class extends Tr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ir*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(tr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ir*2*Math.atan(Math.tan(tr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ms.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ms.x,ms.y).multiplyScalar(-e/ms.z),ms.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ms.x,ms.y).multiplyScalar(-e/ms.z)}getViewSize(e,t){return this.getViewBounds(e,Cg,Ig),t.subVectors(Ig,Cg)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(tr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ad=class extends br{constructor(){super(new Jt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=ir*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Er=class extends bi{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.target=new Tt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Ad}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Rd=class extends br{constructor(){super(new Jt(90,1,.5,500)),this.isPointLightShadow=!0}},bc=class extends bi{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Rd}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},ss=class extends Tr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Cd=class extends br{constructor(){super(new ss(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ls=class extends bi{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.target=new Tt,this.shadow=new Cd}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Tc=class extends bi{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}},Ec=class extends bi{constructor(e,t,n=10,s=10){super(e,t),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=n,this.height=s}get power(){return this.intensity*this.width*this.height*Math.PI}set power(e){this.intensity=e/(this.width*this.height*Math.PI)}copy(e,t){return super.copy(e,t),this.width=e.width,this.height=e.height,this}toJSON(e){let t=super.toJSON(e);return t.object.width=this.width,t.object.height=this.height,t}},Ha=class{constructor(){this.isSphericalHarmonics3=!0,this.coefficients=[];for(let e=0;e<9;e++)this.coefficients.push(new P)}set(e){for(let t=0;t<9;t++)this.coefficients[t].copy(e[t]);return this}zero(){for(let e=0;e<9;e++)this.coefficients[e].set(0,0,0);return this}getAt(e,t){let n=e.x,s=e.y,r=e.z,a=this.coefficients;return t.copy(a[0]).multiplyScalar(.282095),t.addScaledVector(a[1],.488603*s),t.addScaledVector(a[2],.488603*r),t.addScaledVector(a[3],.488603*n),t.addScaledVector(a[4],1.092548*(n*s)),t.addScaledVector(a[5],1.092548*(s*r)),t.addScaledVector(a[6],.315392*(3*r*r-1)),t.addScaledVector(a[7],1.092548*(n*r)),t.addScaledVector(a[8],.546274*(n*n-s*s)),t}getIrradianceAt(e,t){let n=e.x,s=e.y,r=e.z,a=this.coefficients;return t.copy(a[0]).multiplyScalar(.886227),t.addScaledVector(a[1],2*.511664*s),t.addScaledVector(a[2],2*.511664*r),t.addScaledVector(a[3],2*.511664*n),t.addScaledVector(a[4],2*.429043*n*s),t.addScaledVector(a[5],2*.429043*s*r),t.addScaledVector(a[6],.743125*r*r-.247708),t.addScaledVector(a[7],2*.429043*n*r),t.addScaledVector(a[8],.429043*(n*n-s*s)),t}add(e){for(let t=0;t<9;t++)this.coefficients[t].add(e.coefficients[t]);return this}addScaledSH(e,t){for(let n=0;n<9;n++)this.coefficients[n].addScaledVector(e.coefficients[n],t);return this}scale(e){for(let t=0;t<9;t++)this.coefficients[t].multiplyScalar(e);return this}lerp(e,t){for(let n=0;n<9;n++)this.coefficients[n].lerp(e.coefficients[n],t);return this}equals(e){for(let t=0;t<9;t++)if(!this.coefficients[t].equals(e.coefficients[t]))return!1;return!0}copy(e){return this.set(e.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(e,t=0){let n=this.coefficients;for(let s=0;s<9;s++)n[s].fromArray(e,t+s*3);return this}toArray(e=[],t=0){let n=this.coefficients;for(let s=0;s<9;s++)n[s].toArray(e,t+s*3);return e}static getBasisAt(e,t){let n=e.x,s=e.y,r=e.z;t[0]=.282095,t[1]=.488603*s,t[2]=.488603*r,t[3]=.488603*n,t[4]=1.092548*n*s,t[5]=1.092548*s*r,t[6]=.315392*(3*r*r-1),t[7]=1.092548*n*r,t[8]=.546274*(n*n-s*s)}},wc=class extends bi{constructor(e=new Ha,t=1){super(void 0,t),yn('LightProbe: "LightProbe" has been removed. Use "LightProbeGrid" or "Scene.environment" instead.'),this.isLightProbe=!0,this.type="LightProbe",this.sh=e}copy(e,t){return super.copy(e,t),this.sh.copy(e.sh),this}toJSON(e){let t=super.toJSON(e);return t.object.sh=this.sh.toArray(),t}},Pg={},Ac=class i extends bn{constructor(e){super(e),this.textures={}}load(e,t,n,s){let r=this,a=new ci(r.manager);a.setPriority(r.priority),a.setCache(r.cache),a.setPath(r.path),a.setRequestHeader(r.requestHeader),a.setWithCredentials(r.withCredentials),a.load(e,function(o){try{t(r.parse(JSON.parse(o)))}catch(c){s?s(c):ze(c),r.manager.itemError(e)}},n,s)}parse(e){let t=this.createMaterialFromType(e.type);return t.fromJSON(e,this.textures),t}setTextures(e){return this.textures=e,this}createMaterialFromType(e){return i.createMaterialFromType(e)}static createMaterialFromType(e){let n={ShadowMaterial:fc,SpriteMaterial:bs,RawShaderMaterial:Na,ShaderMaterial:Vt,PointsMaterial:Es,MeshPhysicalMaterial:Fi,MeshStandardMaterial:Sn,MeshPhongMaterial:dc,MeshToonMaterial:pc,MeshNormalMaterial:mc,MeshLambertMaterial:gc,MeshDepthMaterial:Ua,MeshDistanceMaterial:Fa,MeshBasicMaterial:Bt,MeshMatcapMaterial:xc,LineDashedMaterial:vc,LineBasicMaterial:pn,Material:sn,...Pg}[e],s;return n===void 0?(yn(`MaterialLoader: Unknown material type "${e}". Use .registerMaterial() before starting the deserialization process.`),s=new sn):s=new n,s}static registerMaterial(e,t){Pg[e]=t}},Ga=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Rc=class extends We{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},Cc=class extends lr{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}},Ic=class extends bn{constructor(e){super(e)}load(e,t,n,s){let r=this,a=new ci(r.manager);a.setPriority(r.priority),a.setCache(r.cache),a.setPath(r.path),a.setRequestHeader(r.requestHeader),a.setWithCredentials(r.withCredentials),a.load(e,function(o){try{t(r.parse(JSON.parse(o)))}catch(c){s?s(c):ze(c),r.manager.itemError(e)}},n,s)}parse(e){let t={},n={};function s(d,p){if(t[p]!==void 0)return t[p];let g=d.interleavedBuffers[p],m=r(d,g.buffer),_=ca(g.type,m),b;return g.isInstancedInterleavedBuffer?b=new Cc(_,g.stride,g.meshPerAttribute):b=new lr(_,g.stride),b.uuid=g.uuid,g.usage!==void 0&&b.setUsage(g.usage),t[p]=b,b}function r(d,p){if(n[p]!==void 0)return n[p];let g=d.arrayBuffers[p],m=new Uint32Array(g).buffer;return n[p]=m,m}let a=e.isInstancedBufferGeometry?new Rc:new We;e.isInstancedBufferGeometry&&typeof e.instanceCount=="number"&&(a.instanceCount=e.instanceCount);let o=e.data.index;if(o!==void 0){let d=ca(o.type,o.array);a.setIndex(new je(d,1))}let c=e.data.attributes;for(let d in c){let p=c[d],v;if(p.isInterleavedBufferAttribute){let g=s(e.data,p.data);v=new Ss(g,p.itemSize,p.offset,p.normalized)}else{let g=ca(p.type,p.array);p.isInstancedBufferAttribute?v=new es(g,p.itemSize,p.normalized,p.meshPerAttribute):v=new je(g,p.itemSize,p.normalized)}p.name!==void 0&&(v.name=p.name),p.usage!==void 0&&v.setUsage(p.usage),p.gpuType!==void 0&&(v.gpuType=p.gpuType),a.setAttribute(d,v)}let l=e.data.morphAttributes;if(l)for(let d in l){let p=l[d],v=[];for(let g=0,m=p.length;g<m;g++){let _=p[g],b;if(_.isInterleavedBufferAttribute){let y=s(e.data,_.data);b=new Ss(y,_.itemSize,_.offset,_.normalized)}else{let y=ca(_.type,_.array);b=new je(y,_.itemSize,_.normalized)}_.name!==void 0&&(b.name=_.name),_.usage!==void 0&&b.setUsage(_.usage),_.gpuType!==void 0&&(b.gpuType=_.gpuType),v.push(b)}a.morphAttributes[d]=v}e.data.morphTargetsRelative&&(a.morphTargetsRelative=!0);let f=e.data.groups||e.data.drawcalls||e.data.offsets;if(f!==void 0)for(let d=0,p=f.length;d!==p;++d){let v=f[d],g=v.count===null?1/0:v.count;a.addGroup(v.start,g,v.materialIndex)}let h=e.data.boundingSphere;return h!==void 0&&(a.boundingSphere=new tn().fromJSON(h)),e.name&&(a.name=e.name),e.userData&&(a.userData=e.userData),a}},pd={},oh=class extends bn{constructor(e){super(e)}load(e,t,n,s){let r=this,a=this.path===""?Ga.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||a;let o=new ci(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(c){let l=null;try{l=JSON.parse(c)}catch(f){s!==void 0&&s(f),ze("ObjectLoader: Can't parse "+e+".",f.message);return}let u=l.metadata;if(u===void 0||u.type===void 0||u.type.toLowerCase()==="geometry"){s!==void 0&&s(new Error("THREE.ObjectLoader: Can't load "+e)),ze("ObjectLoader: Can't load "+e);return}r.parse(l,t)},n,s)}async loadAsync(e,t){let n=this,s=this.path===""?Ga.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||s;let r=new ci(this.manager);r.setPriority(this.priority),r.setCache(this.cache),r.setPath(this.path),r.setRequestHeader(this.requestHeader),r.setWithCredentials(this.withCredentials);let a=await r.loadAsync(e,t),o;try{o=JSON.parse(a)}catch(l){throw new Error("THREE.ObjectLoader: Can't parse "+e+". "+l.message)}let c=o.metadata;if(c===void 0||c.type===void 0||c.type.toLowerCase()==="geometry")throw new Error("THREE.ObjectLoader: Can't load "+e);return await n.parseAsync(o)}parse(e,t){let n=this.parseAnimations(e.animations),s=this.parseShapes(e.shapes),r=this.parseGeometries(e.geometries,s),a=this.parseImages(e.images,function(){t!==void 0&&t(l)}),o=this.parseTextures(e.textures,a),c=this.parseMaterials(e.materials,o),l=this.parseObject(e.object,r,c,o,n),u=this.parseSkeletons(e.skeletons,l);if(this.bindSkeletons(l,u),this.bindLightTargets(l),t!==void 0){let f=!1;for(let h in a)if(a[h].data instanceof HTMLImageElement){f=!0;break}f===!1&&t(l)}return l}async parseAsync(e){let t=this.parseAnimations(e.animations),n=this.parseShapes(e.shapes),s=this.parseGeometries(e.geometries,n),r=await this.parseImagesAsync(e.images),a=this.parseTextures(e.textures,r),o=this.parseMaterials(e.materials,a),c=this.parseObject(e.object,s,o,a,t),l=this.parseSkeletons(e.skeletons,c);return this.bindSkeletons(c,l),this.bindLightTargets(c),c}static registerGeometry(e,t){pd[e]=t}parseShapes(e){let t={};if(e!==void 0)for(let n=0,s=e.length;n<s;n++){let r=new Ui().fromJSON(e[n]);t[r.uuid]=r}return t}parseSkeletons(e,t){let n={},s={};if(t.traverse(function(r){r.isBone&&(s[r.uuid]=r)}),e!==void 0)for(let r=0,a=e.length;r<a;r++){let o=new fr().fromJSON(e[r],s);n[o.uuid]=o}return n}parseGeometries(e,t){let n={};if(e!==void 0){let s=new Ic;for(let r=0,a=e.length;r<a;r++){let o,c=e[r];switch(c.type){case"BufferGeometry":case"InstancedBufferGeometry":o=s.parse(c);break;default:c.type in Sg?o=Sg[c.type].fromJSON(c,t):c.type in pd?o=pd[c.type].fromJSON(c,t):Ee(`ObjectLoader: Unknown geometry type "${c.type}". Use .registerGeometry() before starting the deserialization process.`)}o.uuid=c.uuid,c.name!==void 0&&(o.name=c.name),c.userData!==void 0&&(o.userData=c.userData),n[c.uuid]=o}}return n}parseMaterials(e,t){let n={},s={};if(e!==void 0){let r=new Ac;r.setTextures(t);for(let a=0,o=e.length;a<o;a++){let c=e[a];n[c.uuid]===void 0&&(n[c.uuid]=r.parse(c)),s[c.uuid]=n[c.uuid]}}return s}parseAnimations(e){let t={};if(e!==void 0)for(let n=0;n<e.length;n++){let s=e[n],r=Is.parse(s);t[r.uuid]=r}return t}parseImages(e,t){let n=this,s={},r;function a(c){return c=n.manager.resolveURL(c),n.manager.itemStart(c),r.load(c,function(){n.manager.itemEnd(c)},void 0,function(){n.manager.itemError(c),n.manager.itemEnd(c)})}function o(c){if(typeof c=="string"){let l=c,u=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(l)?l:n.resourcePath+l;return a(u)}else return c.data?{data:ca(c.type,c.data),width:c.width,height:c.height}:null}if(e!==void 0&&e.length>0){let c=new ka(t);r=new Ps(c),r.setPriority(this.priority),r.setCache(this.cache),r.setCrossOrigin(this.crossOrigin);for(let l=0,u=e.length;l<u;l++){let f=e[l],h=f.url;if(Array.isArray(h)){let d=[];for(let p=0,v=h.length;p<v;p++){let g=h[p],m=o(g);m!==null&&(m instanceof HTMLImageElement?d.push(m):d.push(new Bn(m.data,m.width,m.height)))}s[f.uuid]=new Qn(d)}else{let d=o(f.url);s[f.uuid]=new Qn(d)}}}return s}async parseImagesAsync(e){let t=this,n={},s;async function r(a){if(typeof a=="string"){let o=a,c=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(o)?o:t.resourcePath+o;return await s.loadAsync(c)}else return a.data?{data:ca(a.type,a.data),width:a.width,height:a.height}:null}if(e!==void 0&&e.length>0){s=new Ps(this.manager),s.setPriority(this.priority),s.setCache(this.cache),s.setCrossOrigin(this.crossOrigin);for(let a=0,o=e.length;a<o;a++){let c=e[a],l=c.url;if(Array.isArray(l)){let u=[];for(let f=0,h=l.length;f<h;f++){let d=l[f],p=await r(d);p!==null&&(p instanceof HTMLImageElement?u.push(p):u.push(new Bn(p.data,p.width,p.height)))}n[c.uuid]=new Qn(u)}else{let u=await r(c.url);n[c.uuid]=new Qn(u)}}}return n}parseTextures(e,t){function n(r,a){return typeof r=="number"?r:(Ee("ObjectLoader.parseTexture: Constant should be in numeric form.",r),a[r])}let s={};if(e!==void 0)for(let r=0,a=e.length;r<a;r++){let o=e[r];o.image===void 0&&Ee('ObjectLoader: No "image" specified for',o.uuid),t[o.image]===void 0&&Ee("ObjectLoader: Undefined image",o.image);let c=t[o.image],l=c.data,u;Array.isArray(l)?(u=new ws,l.length===6&&(u.needsUpdate=!0)):(l&&l.data?u=new Bn:u=new Zt,l&&(u.needsUpdate=!0)),u.source=c,u.uuid=o.uuid,o.name!==void 0&&(u.name=o.name),o.mapping!==void 0&&(u.mapping=n(o.mapping,py)),o.channel!==void 0&&(u.channel=o.channel),o.offset!==void 0&&u.offset.fromArray(o.offset),o.repeat!==void 0&&u.repeat.fromArray(o.repeat),o.center!==void 0&&u.center.fromArray(o.center),o.rotation!==void 0&&(u.rotation=o.rotation),o.wrap!==void 0&&(u.wrapS=n(o.wrap[0],Lg),u.wrapT=n(o.wrap[1],Lg)),o.format!==void 0&&(u.format=o.format),o.internalFormat!==void 0&&(u.internalFormat=o.internalFormat),o.type!==void 0&&(u.type=o.type),o.colorSpace!==void 0&&(u.colorSpace=o.colorSpace),o.minFilter!==void 0&&(u.minFilter=n(o.minFilter,Dg)),o.magFilter!==void 0&&(u.magFilter=n(o.magFilter,Dg)),o.anisotropy!==void 0&&(u.anisotropy=o.anisotropy),o.flipY!==void 0&&(u.flipY=o.flipY),o.generateMipmaps!==void 0&&(u.generateMipmaps=o.generateMipmaps),o.mipmapsAutoUpdate!==void 0&&(u.mipmapsAutoUpdate=o.mipmapsAutoUpdate),o.premultiplyAlpha!==void 0&&(u.premultiplyAlpha=o.premultiplyAlpha),o.unpackAlignment!==void 0&&(u.unpackAlignment=o.unpackAlignment),o.compareFunction!==void 0&&(u.compareFunction=o.compareFunction),o.normalized!==void 0&&(u.normalized=o.normalized),o.userData!==void 0&&(u.userData=o.userData),s[o.uuid]=u}return s}parseObject(e,t,n,s,r){let a;function o(h){return t[h]===void 0&&Ee("ObjectLoader: Undefined geometry",h),t[h]}function c(h){if(h!==void 0){if(Array.isArray(h)){let d=[];for(let p=0,v=h.length;p<v;p++){let g=h[p];n[g]===void 0&&Ee("ObjectLoader: Undefined material",g),d.push(n[g])}return d}return n[h]===void 0&&Ee("ObjectLoader: Undefined material",h),n[h]}}function l(h){return s[h]===void 0&&Ee("ObjectLoader: Undefined texture",h),s[h]}let u,f;switch(e.type){case"Scene":a=new Li,e.background!==void 0&&(Number.isInteger(e.background)?a.background=new he(e.background):a.background=l(e.background)),e.environment!==void 0&&(a.environment=l(e.environment)),e.fog!==void 0&&(e.fog.type==="Fog"?a.fog=new Wo(e.fog.color,e.fog.near,e.fog.far):e.fog.type==="FogExp2"&&(a.fog=new cr(e.fog.color,e.fog.density)),e.fog.name!==""&&(a.fog.name=e.fog.name)),e.backgroundBlurriness!==void 0&&(a.backgroundBlurriness=e.backgroundBlurriness),e.backgroundIntensity!==void 0&&(a.backgroundIntensity=e.backgroundIntensity),e.backgroundRotation!==void 0&&a.backgroundRotation.fromArray(e.backgroundRotation),e.environmentIntensity!==void 0&&(a.environmentIntensity=e.environmentIntensity),e.environmentRotation!==void 0&&a.environmentRotation.fromArray(e.environmentRotation);break;case"PerspectiveCamera":a=new Jt(e.fov,e.aspect,e.near,e.far),e.focus!==void 0&&(a.focus=e.focus),e.zoom!==void 0&&(a.zoom=e.zoom),e.filmGauge!==void 0&&(a.filmGauge=e.filmGauge),e.filmOffset!==void 0&&(a.filmOffset=e.filmOffset),e.view!==void 0&&(a.view=Object.assign({},e.view)),a.updateProjectionMatrix();break;case"OrthographicCamera":a=new ss(e.left,e.right,e.top,e.bottom,e.near,e.far),e.zoom!==void 0&&(a.zoom=e.zoom),e.view!==void 0&&(a.view=Object.assign({},e.view)),a.updateProjectionMatrix();break;case"AmbientLight":a=new Tc(e.color,e.intensity);break;case"DirectionalLight":a=new Ls(e.color,e.intensity),a.target=e.target||"";break;case"PointLight":a=new bc(e.color,e.intensity,e.distance,e.decay);break;case"RectAreaLight":a=new Ec(e.color,e.intensity,e.width,e.height);break;case"SpotLight":a=new Er(e.color,e.intensity,e.distance,e.angle,e.penumbra,e.decay),a.target=e.target||"",e.map!==void 0&&(a.map=l(e.map));break;case"HemisphereLight":a=new Sr(e.color,e.groundColor,e.intensity);break;case"LightProbe":let h=new Ha().fromArray(e.sh);a=new wc(h,e.intensity);break;case"SkinnedMesh":u=o(e.geometry),f=c(e.material),a=new hr(u,f),e.bindMode!==void 0&&(a.bindMode=e.bindMode),e.bindMatrix!==void 0&&a.bindMatrix.fromArray(e.bindMatrix),e.skeleton!==void 0&&(a.skeleton=e.skeleton);break;case"Mesh":u=o(e.geometry),f=c(e.material),a=new tt(u,f);break;case"InstancedMesh":u=o(e.geometry),f=c(e.material);let d=e.count,p=e.instanceMatrix,v=e.instanceColor;a=new dr(u,f,d),a.instanceMatrix=new es(new Float32Array(p.array),16),v!==void 0&&(a.instanceColor=new es(new Float32Array(v.array),v.itemSize)),e.morphTexture!==void 0&&(a.morphTexture=l(e.morphTexture.uuid));break;case"BatchedMesh":u=o(e.geometry),f=c(e.material),a=new qo(e.maxInstanceCount,e.maxVertexCount,e.maxIndexCount,f),a.geometry=u,a.perObjectFrustumCulled=e.perObjectFrustumCulled,a.sortObjects=e.sortObjects,a._drawRanges=e.drawRanges,a._reservedRanges=e.reservedRanges,a._geometryInfo=e.geometryInfo.map(g=>{let m=null,_=null;return g.boundingBox!==void 0&&(m=new cn().fromJSON(g.boundingBox)),g.boundingSphere!==void 0&&(_=new tn().fromJSON(g.boundingSphere)),{...g,boundingBox:m,boundingSphere:_}}),a._instanceInfo=e.instanceInfo,a._availableInstanceIds=e.availableInstanceIds.slice().sort((g,m)=>g-m),a._availableGeometryIds=e.availableGeometryIds.slice().sort((g,m)=>g-m),a._nextIndexStart=e.nextIndexStart,a._nextVertexStart=e.nextVertexStart,a._geometryCount=e.geometryCount,a._maxInstanceCount=e.maxInstanceCount,a._maxVertexCount=e.maxVertexCount,a._maxIndexCount=e.maxIndexCount,a._geometryInitialized=e.geometryInitialized,a._matricesTexture=l(e.matricesTexture.uuid),a._indirectTexture=l(e.indirectTexture.uuid),e.colorsTexture!==void 0&&(a._colorsTexture=l(e.colorsTexture.uuid)),e.boundingSphere!==void 0&&(a.boundingSphere=new tn().fromJSON(e.boundingSphere)),e.boundingBox!==void 0&&(a.boundingBox=new cn().fromJSON(e.boundingBox));break;case"LOD":a=new Xo;break;case"Line":a=new Si(o(e.geometry),c(e.material));break;case"LineLoop":a=new Yo(o(e.geometry),c(e.material));break;case"LineSegments":a=new kn(o(e.geometry),c(e.material));break;case"PointCloud":case"Points":a=new ai(o(e.geometry),c(e.material));break;case"Sprite":a=new ur(c(e.material)),e.center!==void 0&&a.center.fromArray(e.center);break;case"Group":a=new Yt;break;case"Bone":a=new Ts;break;default:a=new Tt}if(a.uuid=e.uuid,e.name!==void 0&&(a.name=e.name),e.pivot!==void 0&&(a.pivot=new P().fromArray(e.pivot)),e.matrix!==void 0?(a.matrix.fromArray(e.matrix),e.matrixAutoUpdate!==void 0&&(a.matrixAutoUpdate=e.matrixAutoUpdate),a.matrixAutoUpdate&&(a.matrix.decompose(a.position,a.quaternion,a.scale),a.pivot!==null&&a.position.copy(a.pivot).applyMatrix4(a.matrix).sub(a.pivot))):(e.position!==void 0&&a.position.fromArray(e.position),e.rotation!==void 0&&a.rotation.fromArray(e.rotation),e.quaternion!==void 0&&a.quaternion.fromArray(e.quaternion),e.scale!==void 0&&a.scale.fromArray(e.scale)),e.matrixWorldAutoUpdate!==void 0&&(a.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate),e.up!==void 0&&a.up.fromArray(e.up),e.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),e.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=e.morphTargetInfluences.slice()),e.castShadow!==void 0&&(a.castShadow=e.castShadow),e.receiveShadow!==void 0&&(a.receiveShadow=e.receiveShadow),e.shadow&&(e.shadow.intensity!==void 0&&(a.shadow.intensity=e.shadow.intensity),e.shadow.bias!==void 0&&(a.shadow.bias=e.shadow.bias),e.shadow.normalBias!==void 0&&(a.shadow.normalBias=e.shadow.normalBias),e.shadow.radius!==void 0&&(a.shadow.radius=e.shadow.radius),e.shadow.autoUpdate!==void 0&&(a.shadow.autoUpdate=e.shadow.autoUpdate),e.shadow.blurSamples!==void 0&&(a.shadow.blurSamples=e.shadow.blurSamples),e.shadow.focus!==void 0&&(a.shadow.focus=e.shadow.focus),e.shadow.aspect!==void 0&&(a.shadow.aspect=e.shadow.aspect),e.shadow.mapSize!==void 0&&a.shadow.mapSize.fromArray(e.shadow.mapSize),e.shadow.mapType!==void 0&&(a.shadow.mapType=e.shadow.mapType),e.shadow.camera!==void 0&&(a.shadow.camera=this.parseObject(e.shadow.camera))),e.visible!==void 0&&(a.visible=e.visible),e.frustumCulled!==void 0&&(a.frustumCulled=e.frustumCulled),e.renderOrder!==void 0&&(a.renderOrder=e.renderOrder),e.static!==void 0&&(a.static=e.static),e.count!==void 0&&(a.count=e.count),e.userData!==void 0&&(a.userData=e.userData),e.layers!==void 0&&(a.layers.mask=e.layers),e.children!==void 0){let h=e.children;for(let d=0;d<h.length;d++)a.add(this.parseObject(h[d],t,n,s,r))}if(e.animations!==void 0){let h=e.animations;for(let d=0;d<h.length;d++){let p=h[d];a.animations.push(r[p])}}if(e.type==="LOD"){e.autoUpdate!==void 0&&(a.autoUpdate=e.autoUpdate),e.transition!==void 0&&(a.transition=e.transition);let h=e.levels;for(let d=0;d<h.length;d++){let p=h[d],v=a.getObjectByProperty("uuid",p.object);v!==void 0&&a.addLevel(v,p.distance,p.hysteresis)}}return a}bindSkeletons(e,t){Object.keys(t).length!==0&&e.traverse(function(n){if(n.isSkinnedMesh===!0&&n.skeleton!==void 0){let s=t[n.skeleton];s===void 0?Ee("ObjectLoader: No skeleton found with UUID:",n.skeleton):n.bind(s,n.bindMatrix)}})}bindLightTargets(e){e.traverse(function(t){if(t.isDirectionalLight||t.isSpotLight){let n=t.target,s=e.getObjectByProperty("uuid",n);s!==void 0?t.target=s:t.target=new Tt}})}},py={UVMapping:zc,CubeReflectionMapping:ui,CubeRefractionMapping:zi,EquirectangularReflectionMapping:Cr,EquirectangularRefractionMapping:Ir},Lg={RepeatWrapping:ha,ClampToEdgeWrapping:On,MirroredRepeatWrapping:fa},Dg={NearestFilter:Pt,NearestMipmapNearestFilter:Za,NearestMipmapLinearFilter:kc,LinearFilter:Ot,LinearMipmapNearestFilter:jh,LinearMipmapLinearFilter:ki},md=new WeakMap,ch=class extends bn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ee("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ee("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=yi.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{md.has(a)===!0?(s&&s(md.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(l),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(l){return yi.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),md.set(c,l),yi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});yi.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Ru,Va=class{static getContext(){return Ru===void 0&&(Ru=new(window.AudioContext||window.webkitAudioContext)),Ru}static setContext(e){Ru=e}},lh=class extends bn{constructor(e){super(e)}load(e,t,n,s){let r=this,a=new ci(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setResponseType("arraybuffer"),a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(c){try{let l=c.slice(0),u=Va.getContext(),f=e+"#decode";r.manager.itemStart(f),u.decodeAudioData(l,function(h){t(h),r.manager.itemEnd(f)}).catch(function(h){o(h),r.manager.itemEnd(f)})}catch(l){o(l)}},n,s);function o(c){s?s(c):ze(c),r.manager.itemError(e)}}},Ng=new it,Ug=new it,$s=new it,uh=class{constructor(){this.type="StereoCamera",this.aspect=1,this.eyeSep=.064,this.cameraL=new Jt,this.cameraL.layers.enable(1),this.cameraL.matrixAutoUpdate=!1,this.cameraR=new Jt,this.cameraR.layers.enable(2),this.cameraR.matrixAutoUpdate=!1,this._cache={focus:null,fov:null,aspect:null,near:null,far:null,zoom:null,eyeSep:null}}update(e){let t=this._cache;if(t.focus!==e.focus||t.fov!==e.fov||t.aspect!==e.aspect*this.aspect||t.near!==e.near||t.far!==e.far||t.zoom!==e.zoom||t.eyeSep!==this.eyeSep){t.focus=e.focus,t.fov=e.fov,t.aspect=e.aspect*this.aspect,t.near=e.near,t.far=e.far,t.zoom=e.zoom,t.eyeSep=this.eyeSep,$s.copy(e.projectionMatrix);let s=t.eyeSep/2,r=s*t.near/t.focus,a=t.near*Math.tan(tr*t.fov*.5)/t.zoom,o,c;Ug.elements[12]=-s,Ng.elements[12]=s,o=-a*t.aspect+r,c=a*t.aspect+r,$s.elements[0]=2*t.near/(c-o),$s.elements[8]=(c+o)/(c-o),this.cameraL.projectionMatrix.copy($s),o=-a*t.aspect-r,c=a*t.aspect-r,$s.elements[0]=2*t.near/(c-o),$s.elements[8]=(c+o)/(c-o),this.cameraR.projectionMatrix.copy($s)}this.cameraL.matrix.copy(e.matrixWorld).multiply(Ug),this.cameraL.matrixWorldNeedsUpdate=!0,this.cameraR.matrix.copy(e.matrixWorld).multiply(Ng),this.cameraR.matrixWorldNeedsUpdate=!0}},sa=-90,ra=1,wr=class extends Tt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Jt(sa,ra,e,t);s.layers=this.layers,this.add(s);let r=new Jt(sa,ra,e,t);r.layers=this.layers,this.add(r);let a=new Jt(sa,ra,e,t);a.layers=this.layers,this.add(a);let o=new Jt(sa,ra,e,t);o.layers=this.layers,this.add(o);let c=new Jt(sa,ra,e,t);c.layers=this.layers,this.add(c);let l=new Jt(sa,ra,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===Xn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===_s)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,h,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Pc=class extends Jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Lc=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=my.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function my(){this._document.hidden===!1&&this.reset()}var Js=new P,gd=new dn,gy=new P,Ks=new P,Qs=new P,hh=class extends Tt{constructor(){super(),this.type="AudioListener",this.context=Va.getContext(),this.gain=this.context.createGain(),this.gain.connect(this.context.destination),this.filter=null,this.timeDelta=0,this._timer=new Lc}getInput(){return this.gain}removeFilter(){return this.filter!==null&&(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination),this.gain.connect(this.context.destination),this.filter=null),this}getFilter(){return this.filter}setFilter(e){return this.filter!==null?(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination)):this.gain.disconnect(this.context.destination),this.filter=e,this.gain.connect(this.filter),this.filter.connect(this.context.destination),this}getMasterVolume(){return this.gain.gain.value}setMasterVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}updateMatrixWorld(e){super.updateMatrixWorld(e),this._timer.update();let t=this.context.listener;if(this.timeDelta=this._timer.getDelta(),this.matrixWorld.decompose(Js,gd,gy),Ks.set(0,0,-1).applyQuaternion(gd),Qs.set(0,1,0).applyQuaternion(gd),t.positionX){let n=this.context.currentTime+this.timeDelta;t.positionX.linearRampToValueAtTime(Js.x,n),t.positionY.linearRampToValueAtTime(Js.y,n),t.positionZ.linearRampToValueAtTime(Js.z,n),t.forwardX.linearRampToValueAtTime(Ks.x,n),t.forwardY.linearRampToValueAtTime(Ks.y,n),t.forwardZ.linearRampToValueAtTime(Ks.z,n),t.upX.linearRampToValueAtTime(Qs.x,n),t.upY.linearRampToValueAtTime(Qs.y,n),t.upZ.linearRampToValueAtTime(Qs.z,n)}else t.setPosition(Js.x,Js.y,Js.z),t.setOrientation(Ks.x,Ks.y,Ks.z,Qs.x,Qs.y,Qs.z)}},Dc=class extends Tt{constructor(e){super(),this.type="Audio",this.listener=e,this.context=e.context,this.gain=this.context.createGain(),this.gain.connect(e.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(e){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=e,this.connect(),this}setMediaElementSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(e),this.connect(),this}setMediaStreamSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(e),this.connect(),this}setBuffer(e){return this.buffer=e,this.sourceType="buffer",this.autoplay&&this.play(),this}play(e=0){if(this.isPlaying===!0){Ee("Audio: Audio is already playing.");return}if(this.hasPlaybackControl===!1){Ee("Audio: this Audio has no playback control.");return}this._startedAt=this.context.currentTime+e;let t=this.context.createBufferSource();return t.buffer=this.buffer,t.loop=this.loop,t.loopStart=this.loopStart,t.loopEnd=this.loopEnd,t.onended=this.onEnded.bind(this),t.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=t,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(this.hasPlaybackControl===!1){Ee("Audio: this Audio has no playback control.");return}return this.isPlaying===!0&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,this.loop===!0&&(this._progress=this._progress%(this.duration||this.buffer.duration)),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this}stop(e=0){if(this.hasPlaybackControl===!1){Ee("Audio: this Audio has no playback control.");return}return this._progress=0,this.source!==null&&(this.source.stop(this.context.currentTime+e),this.source.onended=null),this.isPlaying=!1,this}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].connect(this.filters[e]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this._connected!==!1){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].disconnect(this.filters[e]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}}getFilters(){return this.filters}setFilters(e){return e||(e=[]),this._connected===!0?(this.disconnect(),this.filters=e.slice(),this.connect()):this.filters=e.slice(),this}setDetune(e){return this.detune=e,this.isPlaying===!0&&this.source.detune!==void 0&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(e){return this.setFilters(e?[e]:[])}setPlaybackRate(e){if(this.hasPlaybackControl===!1){Ee("Audio: this Audio has no playback control.");return}return this.playbackRate=e,this.isPlaying===!0&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1,this._progress=0}getLoop(){return this.hasPlaybackControl===!1?(Ee("Audio: this Audio has no playback control."),!1):this.loop}setLoop(e){if(this.hasPlaybackControl===!1){Ee("Audio: this Audio has no playback control.");return}return this.loop=e,this.isPlaying===!0&&(this.source.loop=this.loop),this}setLoopStart(e){return this.loopStart=e,this}setLoopEnd(e){return this.loopEnd=e,this}getVolume(){return this.gain.gain.value}setVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}copy(e,t){return super.copy(e,t),e.sourceType!=="buffer"?(Ee("Audio: Audio source type cannot be copied."),this):(this.autoplay=e.autoplay,this.buffer=e.buffer,this.detune=e.detune,this.loop=e.loop,this.loopStart=e.loopStart,this.loopEnd=e.loopEnd,this.offset=e.offset,this.duration=e.duration,this.playbackRate=e.playbackRate,this.hasPlaybackControl=e.hasPlaybackControl,this.sourceType=e.sourceType,this.filters=e.filters.slice(),this)}clone(e){return new this.constructor(this.listener).copy(this,e)}},js=new P,Fg=new dn,xy=new P,er=new P,fh=class extends Dc{constructor(e){super(e),this.panner=this.context.createPanner(),this.panner.panningModel="HRTF",this.panner.connect(this.gain)}connect(){return super.connect(),this.panner.connect(this.gain),this}disconnect(){return super.disconnect(),this.panner.disconnect(this.gain),this}getOutput(){return this.panner}getRefDistance(){return this.panner.refDistance}setRefDistance(e){return this.panner.refDistance=e,this}getRolloffFactor(){return this.panner.rolloffFactor}setRolloffFactor(e){return this.panner.rolloffFactor=e,this}getDistanceModel(){return this.panner.distanceModel}setDistanceModel(e){return this.panner.distanceModel=e,this}getMaxDistance(){return this.panner.maxDistance}setMaxDistance(e){return this.panner.maxDistance=e,this}setDirectionalCone(e,t,n){return this.panner.coneInnerAngle=e,this.panner.coneOuterAngle=t,this.panner.coneOuterGain=n,this}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.hasPlaybackControl===!0&&this.isPlaying===!1)return;this.matrixWorld.decompose(js,Fg,xy),er.set(0,0,1).applyQuaternion(Fg);let t=this.panner;if(t.positionX){let n=this.context.currentTime+this.listener.timeDelta;t.positionX.linearRampToValueAtTime(js.x,n),t.positionY.linearRampToValueAtTime(js.y,n),t.positionZ.linearRampToValueAtTime(js.z,n),t.orientationX.linearRampToValueAtTime(er.x,n),t.orientationY.linearRampToValueAtTime(er.y,n),t.orientationZ.linearRampToValueAtTime(er.z,n)}else t.setPosition(js.x,js.y,js.z),t.setOrientation(er.x,er.y,er.z)}},dh=class{constructor(e,t=2048){this.analyser=e.context.createAnalyser(),this.analyser.fftSize=t,this.data=new Uint8Array(this.analyser.frequencyBinCount),e.getOutput().connect(this.analyser)}getFrequencyData(){return this.analyser.getByteFrequencyData(this.data),this.data}getAverageFrequency(){let e=0,t=this.getFrequencyData();for(let n=0;n<t.length;n++)e+=t[n];return e/t.length}},Nc=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let s,r,a;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,s=this.valueSize,r=e*s+s,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==s;++o)n[r+o]=n[o];a=t}else{a+=t;let o=t/a;this._mixBufferRegion(n,r,0,o,s)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,s=e*t+t,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let c=t*this._origIndex;this._mixBufferRegion(n,s,c,1-r,t)}a>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*t,1,t);for(let c=t,l=t+t;c!==l;++c)if(n[c]!==n[c+t]){o.setValue(n,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,s=n*this._origIndex;e.getValue(t,s);for(let r=n,a=s;r!==a;++r)t[r]=t[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,s,r){if(s>=.5)for(let a=0;a!==r;++a)e[t+a]=e[n+a]}_slerp(e,t,n,s){dn.slerpFlat(e,t,e,t,e,n,s)}_slerpAdditive(e,t,n,s,r){let a=this._workIndex*r;dn.multiplyQuaternionsFlat(e,a,e,t,e,n),dn.slerpFlat(e,t,e,t,e,a,s)}_lerp(e,t,n,s,r){let a=1-s;for(let o=0;o!==r;++o){let c=t+o;e[c]=e[c]*a+e[n+o]*s}}_lerpAdditive(e,t,n,s,r){for(let a=0;a!==r;++a){let o=t+a;e[o]=e[o]+e[n+a]*s}}},yp="\\[\\]\\.:\\/",vy=new RegExp("["+yp+"]","g"),Mp="[^"+yp+"]",_y="[^"+yp.replace("\\.","")+"]",yy=/((?:WC+[\/:])*)/.source.replace("WC",Mp),My=/(WCOD+)?/.source.replace("WCOD",_y),Sy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Mp),by=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Mp),Ty=new RegExp("^"+yy+My+Sy+by+"$"),Ey=["material","materials","bones","map"],Cu=["__proto__","constructor","prototype"],Id=class{constructor(e,t,n){let s=n||At.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},At=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(vy,"")}static parseTrackName(e){let t=Ty.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Ey.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ee("PropertyBinding: No target node found for track: "+this.path+".");return}if(Cu.includes(n)||Cu.includes(t.objectIndex)||Cu.includes(s)||Cu.includes(r)){ze("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ze("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ze("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ze("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ze("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){ze("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;ze("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){ze("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};At.Composite=Id;At.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};At.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};At.prototype.GetterByBindingType=[At.prototype._getValue_direct,At.prototype._getValue_array,At.prototype._getValue_arrayElement,At.prototype._getValue_toArray];At.prototype.SetterByBindingTypeAndVersioning=[[At.prototype._setValue_direct,At.prototype._setValue_direct_setNeedsUpdate,At.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[At.prototype._setValue_array,At.prototype._setValue_array_setNeedsUpdate,At.prototype._setValue_array_setMatrixWorldNeedsUpdate],[At.prototype._setValue_arrayElement,At.prototype._setValue_arrayElement_setNeedsUpdate,At.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[At.prototype._setValue_fromArray,At.prototype._setValue_fromArray_setNeedsUpdate,At.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ph=class{constructor(){this.isAnimationObjectGroup=!0,this.uuid=hi(),this._objects=Array.prototype.slice.call(arguments),this.nCachedObjects_=0;let e={};this._indicesByUUID=e;for(let n=0,s=arguments.length;n!==s;++n)e[arguments[n].uuid]=n;this._paths=[],this._parsedPaths=[],this._bindings=[],this._bindingsIndicesByPath={};let t=this;this.stats={objects:{get total(){return t._objects.length},get inUse(){return this.total-t.nCachedObjects_}},get bindingsPerObject(){return t._bindings.length}}}add(){let e=this._objects,t=this._indicesByUUID,n=this._paths,s=this._parsedPaths,r=this._bindings,a=r.length,o,c=e.length,l=this.nCachedObjects_;for(let u=0,f=arguments.length;u!==f;++u){let h=arguments[u],d=h.uuid,p=t[d];if(p===void 0){p=c++,t[d]=p,e.push(h);for(let v=0,g=a;v!==g;++v)r[v].push(new At(h,n[v],s[v]))}else if(p<l){o=e[p];let v=--l,g=e[v];t[g.uuid]=p,e[p]=g,t[d]=v,e[v]=h;for(let m=0,_=a;m!==_;++m){let b=r[m],y=b[v],E=b[p];b[p]=y,E===void 0&&(E=new At(h,n[m],s[m])),b[v]=E}}else e[p]!==o&&ze("AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.")}this.nCachedObjects_=l}remove(){let e=this._objects,t=this._indicesByUUID,n=this._bindings,s=n.length,r=this.nCachedObjects_;for(let a=0,o=arguments.length;a!==o;++a){let c=arguments[a],l=c.uuid,u=t[l];if(u!==void 0&&u>=r){let f=r++,h=e[f];t[h.uuid]=u,e[u]=h,t[l]=f,e[f]=c;for(let d=0,p=s;d!==p;++d){let v=n[d],g=v[f],m=v[u];v[u]=g,v[f]=m}}}this.nCachedObjects_=r}uncache(){let e=this._objects,t=this._indicesByUUID,n=this._bindings,s=n.length,r=this.nCachedObjects_,a=e.length;for(let o=0,c=arguments.length;o!==c;++o){let l=arguments[o],u=l.uuid,f=t[u];if(f!==void 0)if(delete t[u],f<r){let h=--r,d=e[h],p=--a,v=e[p];f!==h&&(t[d.uuid]=f),e[f]=d,h!==p&&(t[v.uuid]=h),e[h]=v,e.pop();for(let g=0,m=s;g!==m;++g){let _=n[g],b=_[h],y=_[p];_[f]=b,_[h]=y,_.pop()}}else{let h=--a,d=e[h];f!==h&&(t[d.uuid]=f),e[f]=d,e.pop();for(let p=0,v=s;p!==v;++p){let g=n[p];g[f]=g[h],g.pop()}}}this.nCachedObjects_=r}subscribe_(e,t){let n=this._bindingsIndicesByPath,s=n[e],r=this._bindings;if(s!==void 0)return r[s];let a=this._paths,o=this._parsedPaths,c=this._objects,l=c.length,u=this.nCachedObjects_,f=new Array(l);s=r.length,n[e]=s,a.push(e),o.push(t),r.push(f);for(let h=u,d=c.length;h!==d;++h){let p=c[h];f[h]=new At(p,e,t)}return f}unsubscribe_(e){let t=this._bindingsIndicesByPath,n=t[e];if(n!==void 0){let s=this._paths,r=this._parsedPaths,a=this._bindings,o=a.length-1,c=a[o],l=s[o];t[l]=n,a[n]=c,a.pop(),r[n]=r[o],r.pop(),s[n]=s[o],s.pop()}}},Uc=class{constructor(e,t,n=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=s;let r=t.tracks,a=r.length,o=new Array(a),c={endingStart:xs,endingEnd:xs};for(let l=0;l!==a;++l){let u=r[l].createInterpolant(null);o[l]=u,u.settings=c}this._interpolantSettings=c,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=np,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let s=this._clip.duration,r=e._clip.duration,a=r/s,o=s/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let s=this._mixer,r=s.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=s._lendControlInterpolant(),this._timeScaleInterpolant=o);let c=o.parameterPositions,l=o.sampleValues;return c[0]=r,c[1]=r+n,l[0]=e/a,l[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let c=(e-r)*n;c<0||n===0?t=0:(this._startTime=null,t=n*c)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case of:for(let u=0,f=c.length;u!==f;++u)c[u].evaluate(a),l[u].accumulateAdditive(o);break;case bl:default:for(let u=0,f=c.length;u!==f;++u)c[u].evaluate(a),l[u].accumulate(s,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,s=this.time+e,r=this._loopCount,a=n===ip;if(e===0)return r===-1?s:a&&(r&1)===1?t-s:s;if(n===tp){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),s>=t||s<0){let o=Math.floor(s/t);s-=t*o,r+=Math.abs(o);let c=this.repetitions-r;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){let l=e<0;this._setEndings(l,!l,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this._loopCount=r,this.time=s;if(a&&(r&1)===1)return t-s}return s}_setEndings(e,t,n){let s=this._interpolantSettings,r=s.endingStart,a=s.endingEnd;if(n?(s.endingStart=vs,s.endingEnd=vs):(e?s.endingStart=this.zeroSlopeAtStart?vs:xs:s.endingStart=pa,t?s.endingEnd=this.zeroSlopeAtEnd?vs:xs:s.endingEnd=pa),s.endingStart!==r||s.endingEnd!==a){let o=this._interpolants;for(let c=0,l=o.length;c!==l;++c)o[c]._cachedIndex=0}}_scheduleFading(e,t,n){let s=this._mixer,r=s.time,a=this._weightInterpolant;a===null&&(a=s._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,c=a.sampleValues;return o[0]=r,c[0]=t,o[1]=r+e,c[1]=n,this}},wy=new Float32Array(1),mh=class extends qn{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,s=e._clip.tracks,r=s.length,a=e._propertyBindings,o=e._interpolants,c=n.uuid,l=this._bindingsByRootAndName,u=l.get(c);u===void 0&&(u=new Map,l.set(c,u));for(let f=0;f!==r;++f){let h=s[f],d=h.name,p=u.get(d);if(p!==void 0)++p.referenceCount,a[f]=p;else{if(p=a[f],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,c,d));continue}let v=t&&t._propertyBindings[f].binding.parsedPath;p=new Nc(At.create(n,d,v),h.ValueTypeName,h.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,c,d),a[f]=p}o[f].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip.get(s);this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,n)}let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip=new Map,this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName=new Map,this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let s=this._actions,r=this._actionsByClip,a=r.get(t);if(a===void 0)a={knownActions:[e],actionByRoot:new Map},e._byClipCacheIndex=0,r.set(t,a);else{let o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=s.length,s.push(e),a.actionByRoot.set(n,e)}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],s=e._cacheIndex;n._cacheIndex=s,t[s]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,a=this._actionsByClip,o=a.get(r),c=o.knownActions,l=c[c.length-1],u=e._byClipCacheIndex;l._byClipCacheIndex=u,c[u]=l,c.pop(),e._byClipCacheIndex=null;let f=o.actionByRoot,h=(e._localRoot||this._root).uuid;f.delete(h),c.length===0&&a.delete(r),this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let s=this._bindingsByRootAndName,r=this._bindings,a=s.get(t);a===void 0&&(a=new Map,s.set(t,a)),a.set(n,e),e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,s=n.rootNode.uuid,r=n.path,a=this._bindingsByRootAndName,o=a.get(s),c=t[t.length-1],l=e._cacheIndex;c._cacheIndex=l,t[l]=c,t.pop(),o.delete(r),o.size===0&&a.delete(s)}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new Oa(new Float32Array(2),new Float32Array(2),1,wy),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let s=t||this._root,r=s.uuid,a=typeof e=="string"?Is.findByName(s,e):e,o=a!==null?a.uuid:e,c=this._actionsByClip.get(o),l=null;if(n===void 0&&(a!==null?n=a.blendMode:n=bl),c!==void 0){let f=c.actionByRoot.get(r);if(f!==void 0&&f.blendMode===n)return f;l=c.knownActions[0],a===null&&(a=l._clip)}if(a===null)return null;let u=new Uc(this,a,t,n);return this._bindAction(u,l),this._addInactiveAction(u,o,r),u}existingAction(e,t){let n=t||this._root,s=n.uuid,r=typeof e=="string"?Is.findByName(n,e):e,a=r?r.uuid:e,o=this._actionsByClip.get(a);return o!==void 0&&o.actionByRoot.get(s)||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,s=this.time+=e,r=Math.sign(e),a=this._accuIndex^=1;for(let l=0;l!==n;++l)t[l]._update(s,e,r,a);let o=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)o[l].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0,this._actions[t]._loopCount=-1;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,s=this._actionsByClip,r=s.get(n);if(r!==void 0){let a=r.knownActions;for(let o=0,c=a.length;o!==c;++o){let l=a[o];this._deactivateAction(l);let u=l._cacheIndex,f=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,f._cacheIndex=u,t[u]=f,t.pop(),this._removeInactiveBindingsForAction(l)}s.delete(n)}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let a of n.values()){let o=a.actionByRoot.get(t);o!==void 0&&(this._deactivateAction(o),this._removeInactiveAction(o))}let s=this._bindingsByRootAndName,r=s.get(t);if(r!==void 0)for(let a of r.values())a.restoreOriginalState(),this._removeInactiveBinding(a)}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}},gh=class extends _a{constructor(e=1,t=1,n=1,s={}){super(e,t,s),this.isRenderTarget3D=!0,this.depth=n;for(let r=0;r<this.textures.length;r++){let a=new rr(null,e,t,n);a.isRenderTargetTexture=!0,a.renderTarget=this,this.textures[r]=a}this._setTextureOptions(s)}},xh=class i{constructor(e){this.value=e}clone(){return new i(this.value.clone===void 0?this.value:this.value.clone())}},Ay=0,vh=class extends qn{constructor(){super(),this.isUniformsGroup=!0,Object.defineProperty(this,"id",{value:Ay++}),this.name="",this.usage=Tl,this.uniforms=[]}add(e){return this.uniforms.push(e),this}remove(e){let t=this.uniforms.indexOf(e);return t!==-1&&this.uniforms.splice(t,1),this}setName(e){return this.name=e,this}setUsage(e){return this.usage=e,this}dispose(){this.dispatchEvent({type:"dispose"})}copy(e){this.name=e.name,this.usage=e.usage;let t=e.uniforms;this.uniforms.length=0;for(let n=0,s=t.length;n<s;n++){let r=t[n];Array.isArray(r)?this.uniforms.push(r.map(a=>a.clone())):this.uniforms.push(r.clone())}return this}clone(){return new this.constructor().copy(this)}},_h=class{constructor(e,t,n,s,r,a=!1){this.isGLBufferAttribute=!0,this.name="",this.buffer=e,this.type=t,this.itemSize=n,this.elementSize=s,this.count=r,this.normalized=a,this.version=0}set needsUpdate(e){e===!0&&this.version++}setBuffer(e){return this.buffer=e,this}setType(e,t){return this.type=e,this.elementSize=t,this}setItemSize(e){return this.itemSize=e,this}setCount(e){return this.count=e,this}},Og=new it,Wa=class{constructor(e,t,n=0,s=1/0){this.ray=new ji(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new ar,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):ze("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Og.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Og),this}intersectObject(e,t=!0,n=[]){return Pd(e,this,n,t),n.sort(Bg),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Pd(e[s],this,n,t);return n.sort(Bg),n}};function Bg(i,e){return i.distance-e.distance}function Pd(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Pd(r[a],e,t,!0)}}var yh=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Ee("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}},Mh=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Ke(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Ke(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},Sh=class{constructor(e=1,t=0,n=0){this.radius=e,this.theta=t,this.y=n}set(e,t,n){return this.radius=e,this.theta=t,this.y=n,this}copy(e){return this.radius=e.radius,this.theta=e.theta,this.y=e.y,this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+n*n),this.theta=Math.atan2(e,n),this.y=t,this}clone(){return new this.constructor().copy(this)}},wp=class wp{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};wp.prototype.isMatrix2=!0;var bh=wp,zg=new se,Fc=class{constructor(e=new se(1/0,1/0),t=new se(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=zg.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,zg).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},kg=new P,Iu=new P,aa=new P,oa=new P,xd=new P,Ry=new P,Cy=new P,Th=class{constructor(e=new P,t=new P){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){kg.subVectors(e,this.start),Iu.subVectors(this.end,this.start);let n=Iu.dot(Iu);if(n===0)return 0;let r=Iu.dot(kg)/n;return t&&(r=Ke(r,0,1)),r}closestPointToPoint(e,t,n){let s=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(s).add(this.start)}distanceSqToLine3(e,t=Ry,n=Cy){let s=10000000000000001e-32,r,a,o=this.start,c=e.start,l=this.end,u=e.end;aa.subVectors(l,o),oa.subVectors(u,c),xd.subVectors(o,c);let f=aa.dot(aa),h=oa.dot(oa),d=oa.dot(xd);if(f<=s&&h<=s)return t.copy(o),n.copy(c),t.distanceToSquared(n);if(f<=s)r=0,a=d/h,a=Ke(a,0,1);else{let p=aa.dot(xd);if(h<=s)a=0,r=Ke(-p/f,0,1);else{let v=aa.dot(oa),g=f*h-v*v;g!==0?r=Ke((v*d-p*h)/g,0,1):r=0,a=(v*r+d)/h,a<0?(a=0,r=Ke(-p/f,0,1)):a>1&&(a=1,r=Ke((v-p)/f,0,1))}}return t.copy(o).addScaledVector(aa,r),n.copy(c).addScaledVector(oa,a),t.distanceToSquared(n)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}},Hg=new P,Eh=class extends Tt{constructor(e,t){super(),this.light=e,this.matrixAutoUpdate=!1,this.color=t,this.type="SpotLightHelper";let n=new We,s=[0,0,0,0,0,1,0,0,0,1,0,1,0,0,0,-1,0,1,0,0,0,0,1,1,0,0,0,0,-1,1];for(let a=0,o=1,c=32;a<c;a++,o++){let l=a/c*Math.PI*2,u=o/c*Math.PI*2;s.push(Math.cos(l),Math.sin(l),1,Math.cos(u),Math.sin(u),1)}n.setAttribute("position",new Ie(s,3));let r=new pn({fog:!1,toneMapped:!1});this.cone=new kn(n,r),this.add(this.cone),this.update()}dispose(){super.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),this.parent?(this.parent.updateWorldMatrix(!0),this.matrix.copy(this.parent.matrixWorld).invert().multiply(this.light.matrixWorld)):this.matrix.copy(this.light.matrixWorld),this.matrixWorldNeedsUpdate=!0;let e=this.light.distance?this.light.distance:1e3,t=e*Math.tan(this.light.angle);this.cone.scale.set(t,t,e),Hg.setFromMatrixPosition(this.light.target.matrixWorld),this.cone.lookAt(Hg),this.color!==void 0?this.cone.material.color.set(this.color):this.cone.material.color.copy(this.light.color)}},gs=new P,Pu=new it,vd=new it,wh=class extends kn{constructor(e){let t=ix(e),n=new We,s=[],r=[];for(let l=0;l<t.length;l++){let u=t[l];u.parent&&u.parent.isBone&&(s.push(0,0,0),s.push(0,0,0),r.push(0,0,0),r.push(0,0,0))}n.setAttribute("position",new Ie(s,3)),n.setAttribute("color",new Ie(r,3));let a=new pn({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(n,a),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=e,this.bones=t,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1;let o=new he(255),c=new he(65280);this.setColors(o,c)}updateMatrixWorld(e){let t=this.bones,n=this.geometry,s=n.getAttribute("position");vd.copy(this.root.matrixWorld).invert();for(let r=0,a=0;r<t.length;r++){let o=t[r];o.parent&&o.parent.isBone&&(Pu.multiplyMatrices(vd,o.matrixWorld),gs.setFromMatrixPosition(Pu),s.setXYZ(a,gs.x,gs.y,gs.z),Pu.multiplyMatrices(vd,o.parent.matrixWorld),gs.setFromMatrixPosition(Pu),s.setXYZ(a+1,gs.x,gs.y,gs.z),a+=2)}n.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(e)}setColors(e,t){let s=this.geometry.getAttribute("color");for(let r=0;r<s.count;r+=2)s.setXYZ(r,e.r,e.g,e.b),s.setXYZ(r+1,t.r,t.g,t.b);return s.needsUpdate=!0,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function ix(i){let e=[];i.isBone===!0&&e.push(i);for(let t=0;t<i.children.length;t++)e.push(...ix(i.children[t]));return e}var Ah=class extends tt{constructor(e,t,n){let s=new ns(t,4,2),r=new Bt({wireframe:!0,fog:!1,toneMapped:!1});super(s,r),this.light=e,this.color=n,this.type="PointLightHelper",this.matrix=this.light.matrixWorld,this.matrixAutoUpdate=!1,this.update()}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}update(){this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),this.color!==void 0?this.material.color.set(this.color):this.material.color.copy(this.light.color)}},Iy=new P,Gg=new he,Vg=new he,Rh=class extends Tt{constructor(e,t,n){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="HemisphereLightHelper";let s=new Da(t);s.rotateY(Math.PI*.5),this.material=new Bt({wireframe:!0,fog:!1,toneMapped:!1}),this.color===void 0&&(this.material.vertexColors=!0);let r=s.getAttribute("position"),a=new Float32Array(r.count*3);s.setAttribute("color",new je(a,3)),this.add(new tt(s,this.material)),this.update()}dispose(){super.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}update(){let e=this.children[0];if(this.color!==void 0)this.material.color.set(this.color);else{let t=e.geometry.getAttribute("color");Gg.copy(this.light.color),Vg.copy(this.light.groundColor);for(let n=0,s=t.count;n<s;n++){let r=n<s/2?Gg:Vg;t.setXYZ(n,r.r,r.g,r.b)}t.needsUpdate=!0}this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),e.lookAt(Iy.setFromMatrixPosition(this.light.matrixWorld).negate())}},Ch=class extends kn{constructor(e=10,t=10,n=4473924,s=8947848){n=new he(n),s=new he(s);let r=t/2,a=e/t,o=e/2,c=[],l=[];for(let h=0,d=0,p=-o;h<=t;h++,p+=a){c.push(-o,0,p,o,0,p),c.push(p,0,-o,p,0,o);let v=h===r?n:s;v.toArray(l,d),d+=3,v.toArray(l,d),d+=3,v.toArray(l,d),d+=3,v.toArray(l,d),d+=3}let u=new We;u.setAttribute("position",new Ie(c,3)),u.setAttribute("color",new Ie(l,3));let f=new pn({vertexColors:!0,toneMapped:!1});super(u,f),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},Ih=class extends kn{constructor(e=10,t=16,n=8,s=64,r=4473924,a=8947848){r=new he(r),a=new he(a);let o=[],c=[];if(t>1)for(let f=0;f<t;f++){let h=f/t*(Math.PI*2),d=Math.sin(h)*e,p=Math.cos(h)*e;o.push(0,0,0),o.push(d,0,p);let v=f&1?r:a;c.push(v.r,v.g,v.b),c.push(v.r,v.g,v.b)}for(let f=0;f<n;f++){let h=f&1?r:a,d=e-e/n*f;for(let p=0;p<s;p++){let v=p/s*(Math.PI*2),g=Math.sin(v)*d,m=Math.cos(v)*d;o.push(g,0,m),c.push(h.r,h.g,h.b),v=(p+1)/s*(Math.PI*2),g=Math.sin(v)*d,m=Math.cos(v)*d,o.push(g,0,m),c.push(h.r,h.g,h.b)}}let l=new We;l.setAttribute("position",new Ie(o,3)),l.setAttribute("color",new Ie(c,3));let u=new pn({vertexColors:!0,toneMapped:!1});super(l,u),this.type="PolarGridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},Wg=new P,Lu=new P,Xg=new P,Ph=class extends Tt{constructor(e,t,n){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="DirectionalLightHelper",t===void 0&&(t=1);let s=new We;s.setAttribute("position",new Ie([-t,t,0,t,t,0,t,-t,0,-t,-t,0,-t,t,0],3));let r=new pn({fog:!1,toneMapped:!1});this.lightPlane=new Si(s,r),this.add(this.lightPlane),s=new We,s.setAttribute("position",new Ie([0,0,0,0,0,1],3)),this.targetLine=new Si(s,r),this.add(this.targetLine),this.update()}dispose(){super.dispose(),this.lightPlane.geometry.dispose(),this.lightPlane.material.dispose(),this.targetLine.geometry.dispose(),this.targetLine.material.dispose()}update(){this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),Wg.setFromMatrixPosition(this.light.matrixWorld),Lu.setFromMatrixPosition(this.light.target.matrixWorld),Xg.subVectors(Lu,Wg),this.lightPlane.lookAt(Lu),this.color!==void 0?(this.lightPlane.material.color.set(this.color),this.targetLine.material.color.set(this.color)):(this.lightPlane.material.color.copy(this.light.color),this.targetLine.material.color.copy(this.light.color)),this.targetLine.lookAt(Lu),this.targetLine.scale.z=Xg.length()}},Du=new P,qt=new Tr,Lh=class extends kn{constructor(e){let t=new We,n=new pn({color:16777215,vertexColors:!0,toneMapped:!1}),s=[],r=[],a={};o("n1","n2"),o("n2","n4"),o("n4","n3"),o("n3","n1"),o("f1","f2"),o("f2","f4"),o("f4","f3"),o("f3","f1"),o("n1","f1"),o("n2","f2"),o("n3","f3"),o("n4","f4"),o("p","n1"),o("p","n2"),o("p","n3"),o("p","n4"),o("u1","u2"),o("u2","u3"),o("u3","u1"),o("c","t"),o("p","c"),o("cn1","cn2"),o("cn3","cn4"),o("cf1","cf2"),o("cf3","cf4");function o(p,v){c(p),c(v)}function c(p){s.push(0,0,0),r.push(0,0,0),a[p]===void 0&&(a[p]=[]),a[p].push(s.length/3-1)}t.setAttribute("position",new Ie(s,3)),t.setAttribute("color",new Ie(r,3)),super(t,n),this.type="CameraHelper",this.camera=e,this.camera.updateProjectionMatrix&&this.camera.updateProjectionMatrix(),this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.pointMap=a,this.update();let l=new he(16755200),u=new he(16711680),f=new he(43775),h=new he(16777215),d=new he(3355443);this.setColors(l,u,f,h,d)}setColors(e,t,n,s,r){let o=this.geometry.getAttribute("color");return o.setXYZ(0,e.r,e.g,e.b),o.setXYZ(1,e.r,e.g,e.b),o.setXYZ(2,e.r,e.g,e.b),o.setXYZ(3,e.r,e.g,e.b),o.setXYZ(4,e.r,e.g,e.b),o.setXYZ(5,e.r,e.g,e.b),o.setXYZ(6,e.r,e.g,e.b),o.setXYZ(7,e.r,e.g,e.b),o.setXYZ(8,e.r,e.g,e.b),o.setXYZ(9,e.r,e.g,e.b),o.setXYZ(10,e.r,e.g,e.b),o.setXYZ(11,e.r,e.g,e.b),o.setXYZ(12,e.r,e.g,e.b),o.setXYZ(13,e.r,e.g,e.b),o.setXYZ(14,e.r,e.g,e.b),o.setXYZ(15,e.r,e.g,e.b),o.setXYZ(16,e.r,e.g,e.b),o.setXYZ(17,e.r,e.g,e.b),o.setXYZ(18,e.r,e.g,e.b),o.setXYZ(19,e.r,e.g,e.b),o.setXYZ(20,e.r,e.g,e.b),o.setXYZ(21,e.r,e.g,e.b),o.setXYZ(22,e.r,e.g,e.b),o.setXYZ(23,e.r,e.g,e.b),o.setXYZ(24,t.r,t.g,t.b),o.setXYZ(25,t.r,t.g,t.b),o.setXYZ(26,t.r,t.g,t.b),o.setXYZ(27,t.r,t.g,t.b),o.setXYZ(28,t.r,t.g,t.b),o.setXYZ(29,t.r,t.g,t.b),o.setXYZ(30,t.r,t.g,t.b),o.setXYZ(31,t.r,t.g,t.b),o.setXYZ(32,n.r,n.g,n.b),o.setXYZ(33,n.r,n.g,n.b),o.setXYZ(34,n.r,n.g,n.b),o.setXYZ(35,n.r,n.g,n.b),o.setXYZ(36,n.r,n.g,n.b),o.setXYZ(37,n.r,n.g,n.b),o.setXYZ(38,s.r,s.g,s.b),o.setXYZ(39,s.r,s.g,s.b),o.setXYZ(40,r.r,r.g,r.b),o.setXYZ(41,r.r,r.g,r.b),o.setXYZ(42,r.r,r.g,r.b),o.setXYZ(43,r.r,r.g,r.b),o.setXYZ(44,r.r,r.g,r.b),o.setXYZ(45,r.r,r.g,r.b),o.setXYZ(46,r.r,r.g,r.b),o.setXYZ(47,r.r,r.g,r.b),o.setXYZ(48,r.r,r.g,r.b),o.setXYZ(49,r.r,r.g,r.b),o.needsUpdate=!0,this}update(){let e=this.geometry,t=this.pointMap,n=1,s=1,r,a;if(qt.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse),this.camera.reversedDepth===!0)r=1,a=0;else if(this.camera.coordinateSystem===Xn)r=-1,a=1;else if(this.camera.coordinateSystem===_s)r=0,a=1;else throw new Error("THREE.CameraHelper.update(): Invalid coordinate system: "+this.camera.coordinateSystem);$t("c",t,e,qt,0,0,r),$t("t",t,e,qt,0,0,a),$t("n1",t,e,qt,-n,-s,r),$t("n2",t,e,qt,n,-s,r),$t("n3",t,e,qt,-n,s,r),$t("n4",t,e,qt,n,s,r),$t("f1",t,e,qt,-n,-s,a),$t("f2",t,e,qt,n,-s,a),$t("f3",t,e,qt,-n,s,a),$t("f4",t,e,qt,n,s,a),$t("u1",t,e,qt,n*.7,s*1.1,r),$t("u2",t,e,qt,-n*.7,s*1.1,r),$t("u3",t,e,qt,0,s*2,r),$t("cf1",t,e,qt,-n,0,a),$t("cf2",t,e,qt,n,0,a),$t("cf3",t,e,qt,0,-s,a),$t("cf4",t,e,qt,0,s,a),$t("cn1",t,e,qt,-n,0,r),$t("cn2",t,e,qt,n,0,r),$t("cn3",t,e,qt,0,-s,r),$t("cn4",t,e,qt,0,s,r),e.getAttribute("position").needsUpdate=!0}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function $t(i,e,t,n,s,r,a){Du.set(s,r,a).unproject(n);let o=e[i];if(o!==void 0){let c=t.getAttribute("position");for(let l=0,u=o.length;l<u;l++)c.setXYZ(o[l],Du.x,Du.y,Du.z)}}var Nu=new cn,Dh=class extends kn{constructor(e,t=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),s=new Float32Array(24),r=new We;r.setIndex(new je(n,1)),r.setAttribute("position",new je(s,3)),super(r,new pn({color:t,toneMapped:!1})),this.object=e,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&Nu.setFromObject(this.object),Nu.isEmpty())return;let e=Nu.min,t=Nu.max,n=this.geometry.attributes.position,s=n.array;s[0]=t.x,s[1]=t.y,s[2]=t.z,s[3]=e.x,s[4]=t.y,s[5]=t.z,s[6]=e.x,s[7]=e.y,s[8]=t.z,s[9]=t.x,s[10]=e.y,s[11]=t.z,s[12]=t.x,s[13]=t.y,s[14]=e.z,s[15]=e.x,s[16]=t.y,s[17]=e.z,s[18]=e.x,s[19]=e.y,s[20]=e.z,s[21]=t.x,s[22]=e.y,s[23]=e.z,n.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(e){return this.object=e,this.update(),this}copy(e,t){return super.copy(e,t),this.object=e.object,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},Nh=class extends kn{constructor(e,t=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),s=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],r=new We;r.setIndex(new je(n,1)),r.setAttribute("position",new Ie(s,3)),super(r,new pn({color:t,toneMapped:!1})),this.box=e,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(e){let t=this.box;t.isEmpty()||(t.getCenter(this.position),t.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(e))}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},Uh=class extends Si{constructor(e,t=1,n=16776960){let s=n,r=[1,-1,0,-1,1,0,-1,-1,0,1,1,0,-1,1,0,-1,-1,0,1,-1,0,1,1,0],a=new We;a.setAttribute("position",new Ie(r,3)),a.computeBoundingSphere(),super(a,new pn({color:s,toneMapped:!1})),this.type="PlaneHelper",this.plane=e,this.size=t;let o=[1,1,0,-1,1,0,-1,-1,0,1,1,0,-1,-1,0,1,-1,0],c=new We;c.setAttribute("position",new Ie(o,3)),c.computeBoundingSphere(),this.add(new tt(c,new Bt({color:s,opacity:.2,transparent:!0,depthWrite:!1,toneMapped:!1})))}updateMatrixWorld(e){this.position.set(0,0,0),this.scale.set(.5*this.size,.5*this.size,1),this.lookAt(this.plane.normal),this.translateZ(-this.plane.constant),super.updateMatrixWorld(e)}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}},qg=new P,Uu,_d,Fh=class extends Tt{constructor(e=new P(0,0,1),t=new P(0,0,0),n=1,s=16776960,r=n*.2,a=r*.2){super(),this.type="ArrowHelper",Uu===void 0&&(Uu=new We,Uu.setAttribute("position",new Ie([0,0,0,0,1,0],3)),_d=new wa(.5,1,5,1),_d.translate(0,-.5,0)),this.position.copy(t),this.line=new Si(Uu,new pn({color:s,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new tt(_d,new Bt({color:s,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(e),this.setLength(n,r,a)}setDirection(e){if(e.y>.99999)this.quaternion.set(0,0,0,1);else if(e.y<-.99999)this.quaternion.set(1,0,0,0);else{qg.set(e.z,0,-e.x).normalize();let t=Math.acos(e.y);this.quaternion.setFromAxisAngle(qg,t)}}setLength(e,t=e*.2,n=t*.2){this.line.scale.set(1,Math.max(1e-4,e-t),1),this.line.updateMatrix(),this.cone.scale.set(n,t,n),this.cone.position.y=e,this.cone.updateMatrix()}setColor(e){this.line.material.color.set(e),this.cone.material.color.set(e)}copy(e){return super.copy(e,!1),this.line.copy(e.line),this.cone.copy(e.cone),this}dispose(){super.dispose(),this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}},Oh=class extends kn{constructor(e=1){let t=[0,0,0,e,0,0,0,0,0,0,e,0,0,0,0,0,0,e],n=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],s=new We;s.setAttribute("position",new Ie(t,3)),s.setAttribute("color",new Ie(n,3));let r=new pn({vertexColors:!0,toneMapped:!1});super(s,r),this.type="AxesHelper"}setColors(e,t,n){let s=new he,r=this.geometry.attributes.color.array;return s.set(e),s.toArray(r,0),s.toArray(r,3),s.set(t),s.toArray(r,6),s.toArray(r,9),s.set(n),s.toArray(r,12),s.toArray(r,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},Bh=class{constructor(){this.type="ShapePath",this.color=new he,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(e,t){return this.currentPath=new Rs,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,n,s){return this.currentPath.quadraticCurveTo(e,t,n,s),this}bezierCurveTo(e,t,n,s,r,a){return this.currentPath.bezierCurveTo(e,t,n,s,r,a),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(){function e(c,l){let u=!1,f=l.length;for(let h=0,d=f-1;h<f;d=h++){let p=l[h],v=l[d];p.y>c.y!=v.y>c.y&&c.x<(v.x-p.x)*(c.y-p.y)/(v.y-p.y)+p.x&&(u=!u)}return u}function t(c,l){let u=l.getCenter(new se);if(e(u,c))return u;let f=u.y,h=[],d=c.length;for(let p=0;p<d;p++){let v=c[p],g=c[(p+1)%d];if(v.y>f!=g.y>f){let m=v.x+(f-v.y)*(g.x-v.x)/(g.y-v.y);h.push(m)}}return h.length>1&&(h.sort((p,v)=>p-v),u.x=(h[0]+h[1])/2),u}let n=this.userData.style&&this.userData.style.fillRule||"nonzero";n!=="nonzero"&&n!=="evenodd"&&(Ee('Fill-rule "'+n+'" is not supported, falling back to "nonzero".'),n="nonzero");let s=n==="nonzero"?(c=>c!==0):(c=>(c&1)!==0),r=[];for(let c of this.subPaths){let l=c.getPoints();if(l.length<3)continue;let u=si.area(l);if(u===0)continue;let f=new Fc;for(let h=0;h<l.length;h++)f.expandByPoint(l[h]);r.push({subPath:c,points:l,boundingBox:f,interiorPoint:t(l,f),absArea:Math.abs(u),winding:u<0?-1:1,container:null,exclude:!1,role:null})}r.sort((c,l)=>l.absArea-c.absArea);for(let c=0;c<r.length;c++){let l=r[c],u=0;for(let f=c-1;f>=0;f--){let h=r[f];if(h.boundingBox.containsBox(l.boundingBox)&&e(l.interiorPoint,h.points)){l.container=h.exclude?h.container:h,u=h.winding,l.winding+=u;break}}s(l.winding)===s(u)&&(l.exclude=!0)}for(let c of r)c.exclude||(c.role=c.container===null||c.container.role==="hole"?"outer":"hole");let a=[],o=new Map;for(let c of r){if(c.exclude||c.role!=="outer")continue;let l=new Ui;l.curves=c.subPath.curves,a.push(l),o.set(c,l)}for(let c of r){if(c.exclude||c.role!=="hole")continue;let l=o.get(c.container);if(!l)continue;let u=new Rs;u.curves=c.subPath.curves,l.holes.push(u)}return a}},zh=class extends qn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}},Ki=Py();function Py(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,s[c]=24,s[c|256]=24):(n[c]=31744,n[c|256]=64512,s[c]=13,s[c|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,u=0;for(;(l&8388608)===0;)l<<=1,u-=8388608;l&=-8388609,u+=947912704,r[c]=l|u}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function Ly(i){Math.abs(i)>65504&&Ee("DataUtils.toHalfFloat(): Value out of range."),i=Ke(i,-65504,65504),Ki.floatView[0]=i;let e=Ki.uint32View[0],t=e>>23&511;return Ki.baseTable[t]+((e&8388607)>>Ki.shiftTable[t])}function Dy(i){let e=i>>10;return Ki.uint32View[0]=Ki.mantissaTable[Ki.offsetTable[e]+(i&1023)]+Ki.exponentTable[e],Ki.floatView[0]}var kh=class{static toHalfFloat(e){return Ly(e)}static fromHalfFloat(e){return Dy(e)}};function Ny(i,e){let t=i.image&&i.image.width?i.image.width/i.image.height:1;return t>e?(i.repeat.x=1,i.repeat.y=t/e,i.offset.x=0,i.offset.y=(1-i.repeat.y)/2):(i.repeat.x=e/t,i.repeat.y=1,i.offset.x=(1-i.repeat.x)/2,i.offset.y=0),i}function Uy(i,e){let t=i.image&&i.image.width?i.image.width/i.image.height:1;return t>e?(i.repeat.x=e/t,i.repeat.y=1,i.offset.x=(1-i.repeat.x)/2,i.offset.y=0):(i.repeat.x=1,i.repeat.y=t/e,i.offset.x=0,i.offset.y=(1-i.repeat.y)/2),i}function Fy(i){return i.repeat.x=1,i.repeat.y=1,i.offset.x=0,i.offset.y=0,i}function df(i,e,t,n){let s=Oy(n);switch(t){case rf:return i*e;case Wc:return i*e/s.components*s.byteLength;case $a:return i*e/s.components*s.byteLength;case as:return i*e*2/s.components*s.byteLength;case Xc:return i*e*2/s.components*s.byteLength;case af:return i*e*3/s.components*s.byteLength;case zn:return i*e*4/s.components*s.byteLength;case qc:return i*e*4/s.components*s.byteLength;case Ja:case Ka:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Qa:case ja:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Zc:case Jc:return Math.max(i,16)*Math.max(e,8)/4;case Yc:case $c:return Math.max(i,8)*Math.max(e,8)/2;case Kc:case Qc:case el:case tl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case jc:case eo:case nl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case il:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case sl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case rl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case al:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ol:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case cl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ll:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ul:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case hl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case fl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case dl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case pl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ml:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case gl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case xl:case vl:case _l:return Math.ceil(i/4)*Math.ceil(e/4)*16;case yl:case Ml:return Math.ceil(i/4)*Math.ceil(e/4)*8;case to:case Sl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Oy(i){switch(i){case Gn:case ef:return{byteLength:1,components:1};case Pr:case tf:case Vn:return{byteLength:2,components:1};case Gc:case Vc:return{byteLength:2,components:4};case ei:case Hc:case Mn:return{byteLength:4,components:1};case nf:case sf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}var Hh=class{static contain(e,t){return Ny(e,t)}static cover(e,t){return Uy(e,t)}static fill(e){return Fy(e)}static getByteLength(e,t,n,s){return df(e,t,n,s)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ee("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Ex(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function By(i){let e=new WeakMap;function t(c,l){let u=c.array,f=c.usage,h=u.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,u,f),c.onUploadCallback();let p;if(u instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=i.HALF_FLOAT;else if(u instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=i.SHORT;else if(u instanceof Uint32Array)p=i.UNSIGNED_INT;else if(u instanceof Int32Array)p=i.INT;else if(u instanceof Int8Array)p=i.BYTE;else if(u instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:h}}function n(c,l,u){let f=l.array,h=l.updateRanges;if(i.bindBuffer(u,c),h.length===0)i.bufferSubData(u,0,f);else{h.sort(s);let d=0;for(let p=1;p<h.length;p++){let v=h[d],g=h[p];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++d,h[d]=g)}h.length=d+1;for(let p=0,v=h.length;p<v;p++){let g=h[p];i.bufferSubData(u,g.start*f.BYTES_PER_ELEMENT,f,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=e.get(c);l&&(i.deleteBuffer(l.buffer),e.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let f=e.get(c);(!f||f.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let u=e.get(c);if(u===void 0)e.set(c,t(c,l));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,c,l),u.version=c.version}}return{get:r,remove:a,update:o}}var zy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ky=`#ifdef USE_ALPHAHASH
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
#endif`,Hy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Gy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Vy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Wy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Xy=`#ifdef USE_AOMAP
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
#endif`,qy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Yy=`#ifdef USE_BATCHING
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
#endif`,Zy=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$y=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Jy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ky=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Qy=`#ifdef USE_IRIDESCENCE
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
#endif`,jy=`#ifdef USE_BUMPMAP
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
#endif`,e1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,t1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,n1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,i1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,s1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,r1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,a1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,o1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,c1=`#define PI 3.141592653589793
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
} // validated`,l1=`vec3 transformedNormal = objectNormal;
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
#endif`,u1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,h1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,f1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,d1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,p1="gl_FragColor = linearToOutputTexel( gl_FragColor );",m1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,g1=`#ifdef USE_ENVMAP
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
#endif`,x1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,v1=`#ifdef USE_ENVMAP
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
#endif`,_1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,y1=`#ifdef USE_ENVMAP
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
#endif`,M1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,S1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,b1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,T1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,E1=`#ifdef USE_GRADIENTMAP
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
}`,w1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,A1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,R1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,C1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,I1=`#ifdef USE_ANISOTROPY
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
#endif`,P1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,L1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,D1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,N1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,U1=`PhysicalMaterial material;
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
#endif`,F1=`uniform sampler2D dfgLUT;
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
}`,O1=`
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
#endif`,B1=`#if defined( RE_IndirectDiffuse )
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
#endif`,z1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,k1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,H1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,G1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,V1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,W1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,X1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,q1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Y1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Z1=`#if defined( USE_POINTS_UV )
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
#endif`,$1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,J1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,K1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Q1=`#if defined( USE_MORPHCOLORS )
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
#endif`,j1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,eM=`#ifdef USE_MORPHTARGETS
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
#endif`,tM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,iM=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,sM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,aM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,oM=`#ifdef USE_NORMALMAP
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
#endif`,cM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,lM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,uM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,hM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,fM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,dM=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,pM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,mM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,gM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,xM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,vM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_M=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,yM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,MM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,SM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,bM=`float getShadowMask() {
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
}`,TM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,EM=`#ifdef USE_SKINNING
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
#endif`,wM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,AM=`#ifdef USE_SKINNING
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
#endif`,RM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,CM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,IM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,PM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,LM=`#ifdef USE_TRANSMISSION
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
#endif`,DM=`#ifdef USE_TRANSMISSION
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
#endif`,NM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,UM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,FM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,OM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,BM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,zM=`uniform sampler2D t2D;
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
}`,kM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,HM=`uniform float backgroundBlurriness;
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
}`,GM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,VM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,WM=`#include <common>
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
}`,XM=`#if DEPTH_PACKING == 3200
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
}`,qM=`#define DISTANCE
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
}`,YM=`#define DISTANCE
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
}`,ZM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$M=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,JM=`uniform float scale;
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
}`,KM=`uniform vec3 diffuse;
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
}`,QM=`#include <common>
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
}`,jM=`uniform vec3 diffuse;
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
}`,eS=`#define LAMBERT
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
}`,tS=`#define LAMBERT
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
}`,nS=`#define MATCAP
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
}`,iS=`#define MATCAP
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
}`,sS=`#define NORMAL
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
}`,rS=`#define NORMAL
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
}`,aS=`#define PHONG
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
}`,oS=`#define PHONG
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
}`,cS=`#define STANDARD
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
}`,lS=`#define STANDARD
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
}`,uS=`#define TOON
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
}`,hS=`#define TOON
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
}`,fS=`uniform float size;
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
}`,dS=`uniform vec3 diffuse;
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
}`,pS=`#include <common>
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
}`,mS=`uniform vec3 color;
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
}`,gS=`uniform float rotation;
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
}`,xS=`uniform vec3 diffuse;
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
}`,ct={alphahash_fragment:zy,alphahash_pars_fragment:ky,alphamap_fragment:Hy,alphamap_pars_fragment:Gy,alphatest_fragment:Vy,alphatest_pars_fragment:Wy,aomap_fragment:Xy,aomap_pars_fragment:qy,batching_pars_vertex:Yy,batching_vertex:Zy,begin_vertex:$y,beginnormal_vertex:Jy,bsdfs:Ky,iridescence_fragment:Qy,bumpmap_pars_fragment:jy,clipping_planes_fragment:e1,clipping_planes_pars_fragment:t1,clipping_planes_pars_vertex:n1,clipping_planes_vertex:i1,color_fragment:s1,color_pars_fragment:r1,color_pars_vertex:a1,color_vertex:o1,common:c1,defaultnormal_vertex:l1,displacementmap_pars_vertex:u1,displacementmap_vertex:h1,emissivemap_fragment:f1,emissivemap_pars_fragment:d1,colorspace_fragment:p1,colorspace_pars_fragment:m1,envmap_fragment:g1,envmap_common_pars_fragment:x1,envmap_pars_fragment:v1,envmap_pars_vertex:_1,envmap_physical_pars_fragment:I1,envmap_vertex:y1,fog_vertex:M1,fog_pars_vertex:S1,fog_fragment:b1,fog_pars_fragment:T1,gradientmap_pars_fragment:E1,lightmap_pars_fragment:w1,lights_lambert_fragment:A1,lights_lambert_pars_fragment:R1,lights_pars_begin:C1,lights_toon_fragment:P1,lights_toon_pars_fragment:L1,lights_phong_fragment:D1,lights_phong_pars_fragment:N1,lights_physical_fragment:U1,lights_physical_pars_fragment:F1,lights_fragment_begin:O1,lights_fragment_maps:B1,lights_fragment_end:z1,lightprobes_pars_fragment:k1,logdepthbuf_fragment:H1,logdepthbuf_pars_fragment:G1,logdepthbuf_pars_vertex:V1,logdepthbuf_vertex:W1,map_fragment:X1,map_pars_fragment:q1,map_particle_fragment:Y1,map_particle_pars_fragment:Z1,metalnessmap_fragment:$1,metalnessmap_pars_fragment:J1,morphinstance_vertex:K1,morphcolor_vertex:Q1,morphnormal_vertex:j1,morphtarget_pars_vertex:eM,morphtarget_vertex:tM,normal_fragment_begin:nM,normal_fragment_maps:iM,normal_pars_fragment:sM,normal_pars_vertex:rM,normal_vertex:aM,normalmap_pars_fragment:oM,clearcoat_normal_fragment_begin:cM,clearcoat_normal_fragment_maps:lM,clearcoat_pars_fragment:uM,iridescence_pars_fragment:hM,opaque_fragment:fM,packing:dM,premultiplied_alpha_fragment:pM,project_vertex:mM,dithering_fragment:gM,dithering_pars_fragment:xM,roughnessmap_fragment:vM,roughnessmap_pars_fragment:_M,shadowmap_pars_fragment:yM,shadowmap_pars_vertex:MM,shadowmap_vertex:SM,shadowmask_pars_fragment:bM,skinbase_vertex:TM,skinning_pars_vertex:EM,skinning_vertex:wM,skinnormal_vertex:AM,specularmap_fragment:RM,specularmap_pars_fragment:CM,tonemapping_fragment:IM,tonemapping_pars_fragment:PM,transmission_fragment:LM,transmission_pars_fragment:DM,uv_pars_fragment:NM,uv_pars_vertex:UM,uv_vertex:FM,worldpos_vertex:OM,background_vert:BM,background_frag:zM,backgroundCube_vert:kM,backgroundCube_frag:HM,cube_vert:GM,cube_frag:VM,depth_vert:WM,depth_frag:XM,distance_vert:qM,distance_frag:YM,equirect_vert:ZM,equirect_frag:$M,linedashed_vert:JM,linedashed_frag:KM,meshbasic_vert:QM,meshbasic_frag:jM,meshlambert_vert:eS,meshlambert_frag:tS,meshmatcap_vert:nS,meshmatcap_frag:iS,meshnormal_vert:sS,meshnormal_frag:rS,meshphong_vert:aS,meshphong_frag:oS,meshphysical_vert:cS,meshphysical_frag:lS,meshtoon_vert:uS,meshtoon_frag:hS,points_vert:fS,points_frag:dS,shadow_vert:pS,shadow_frag:mS,sprite_vert:gS,sprite_frag:xS},io=class extends nn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ws(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Yn(5,5,5),r=new Vt({name:"CubemapFromEquirect",uniforms:Lr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:rn,blending:Ns});r.uniforms.tEquirect.value=t;let a=new tt(s,r),o=t.minFilter;return t.minFilter===ki&&(t.minFilter=Ot),new wr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},gf=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new wr(1,10,null),this._boxMesh=new tt(new Yn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===ui||e.mapping===zi?(this._cubemapMaterial===null&&(this._cubemapMaterial=rx(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=sx(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rx(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sx(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function xf(i,e,t){return new io(i,{minFilter:ki,generateMipmaps:e,type:Vn,colorSpace:ma,depthBuffer:t})}function so(i,e,t){return new Vt({name:i,uniforms:e,vertexShader:ct.cube_vert,fragmentShader:t,side:rn,blending:Ns,depthTest:!1,depthWrite:!1})}function sx(i){return so(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function rx(i){return so(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var vS=256,ax=256,_S=512,Cp=class{constructor(e){this._cubeMapGenerator=new gf(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(El(6/r),16),vS),o=Math.min(2*a,ax),c=2/o,l=2/a,u=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=xf(a,!1,!1),n.texture.minFilter=Ot);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=yS());let h=this._blurMaterial.uniforms;return h.envMap.value=f.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(f.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===ui||e.mapping===zi?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(El(s),ax),_S);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=xf(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function yS(){return so("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Re={common:{diffuse:{value:new he(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new he(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new he(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new he(16777215)},opacity:{value:1},center:{value:new se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},Ei={basic:{uniforms:Ln([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:ct.meshbasic_vert,fragmentShader:ct.meshbasic_frag},lambert:{uniforms:Ln([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new he(0)},envMapIntensity:{value:1}}]),vertexShader:ct.meshlambert_vert,fragmentShader:ct.meshlambert_frag},phong:{uniforms:Ln([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new he(0)},specular:{value:new he(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ct.meshphong_vert,fragmentShader:ct.meshphong_frag},standard:{uniforms:Ln([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new he(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag},toon:{uniforms:Ln([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new he(0)}}]),vertexShader:ct.meshtoon_vert,fragmentShader:ct.meshtoon_frag},matcap:{uniforms:Ln([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:ct.meshmatcap_vert,fragmentShader:ct.meshmatcap_frag},points:{uniforms:Ln([Re.points,Re.fog]),vertexShader:ct.points_vert,fragmentShader:ct.points_frag},dashed:{uniforms:Ln([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ct.linedashed_vert,fragmentShader:ct.linedashed_frag},depth:{uniforms:Ln([Re.common,Re.displacementmap]),vertexShader:ct.depth_vert,fragmentShader:ct.depth_frag},normal:{uniforms:Ln([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:ct.meshnormal_vert,fragmentShader:ct.meshnormal_frag},sprite:{uniforms:Ln([Re.sprite,Re.fog]),vertexShader:ct.sprite_vert,fragmentShader:ct.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ct.background_vert,fragmentShader:ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:ct.backgroundCube_vert,fragmentShader:ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ct.cube_vert,fragmentShader:ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ct.equirect_vert,fragmentShader:ct.equirect_frag},distance:{uniforms:Ln([Re.common,Re.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ct.distance_vert,fragmentShader:ct.distance_frag},shadow:{uniforms:Ln([Re.lights,Re.fog,{color:{value:new he(0)},opacity:{value:1}}]),vertexShader:ct.shadow_vert,fragmentShader:ct.shadow_frag}};Ei.physical={uniforms:Ln([Ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new st},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new he(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new he(0)},specularColor:{value:new he(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag};var pf={r:0,b:0,g:0},MS=new it,wx=new st;wx.set(-1,0,0,0,1,0,0,0,1);function SS(i,e,t,n,s,r){let a=new he(0),o=s===!0?0:1,c,l,u=null,f=0,h=null,d=new WeakMap,p=null;function v(E){let M=E.isScene===!0?E.background:null;if(M&&M.isTexture){let x=M.mapping;(x===ui||x===zi||x===Cr||x===Ir)&&E.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=g(E):M=e.get(M)}return M}function g(E){let M=E.background,x=d.get(E);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(E,x));let T=E.backgroundBlurriness;if(x.texture!==M||x.version!==M.pmremVersion||x.blurriness!==T){let I=M.image;if(!(I&&(M.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;p===null&&(p=new Cp(i)),x.renderTarget=p.fromTexture(M,T,x.renderTarget),x.texture!==M&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),M.addEventListener("dispose",x.onTextureDispose),x.texture=M),x.version=M.pmremVersion,x.blurriness=T}return x.renderTarget.texture}function m(E){let M=!1,x=v(E);x===null?b(a,o):x&&x.isColor&&(b(x,1),M=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(E,M){let x=v(M);x&&x.isCubeTexture?(l===void 0&&(l=new tt(new Yn(1,1,1),new Vt({name:"BackgroundCubeMaterial",uniforms:Lr(Ei.backgroundCube.uniforms),vertexShader:Ei.backgroundCube.vertexShader,fragmentShader:Ei.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(T,I,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=x,l.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(MS.makeRotationFromEuler(M.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(wx),l.material.toneMapped=gt.getTransfer(x.colorSpace)!==wt,(u!==x||f!==x.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=x,f=x.version,h=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new tt(new mn(2,2),new Vt({name:"BackgroundMaterial",uniforms:Lr(Ei.background.uniforms),vertexShader:Ei.background.vertexShader,fragmentShader:Ei.background.fragmentShader,side:rs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=gt.getTransfer(x.colorSpace)!==wt,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||f!==x.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=x,f=x.version,h=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function b(E,M){E.getRGB(pf,xp(i)),t.buffers.color.setClear(pf.r,pf.g,pf.b,M,r)}function y(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(E,M=1){a.set(E),o=M,b(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,b(a,o)},render:m,addToRenderList:_,dispose:y}}function bS(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function o(L,D,U,z,N){let B=!1,V=f(L,z,U,D);r!==V&&(r=V,l(r.object)),B=d(L,z,U,N),B&&p(L,z,U,N),N!==null&&e.update(N,i.ELEMENT_ARRAY_BUFFER),(B||a)&&(a=!1,y(L,D,U,z),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function c(){return i.createVertexArray()}function l(L){return i.bindVertexArray(L)}function u(L){return i.deleteVertexArray(L)}function f(L,D,U,z){let N=z.wireframe===!0,B=n[D.id];B===void 0&&(B={},n[D.id]=B);let V=L.isInstancedMesh===!0?L.id:0,J=B[V];J===void 0&&(J={},B[V]=J);let W=J[U.id];W===void 0&&(W={},J[U.id]=W);let K=W[N];return K===void 0&&(K=h(c()),W[N]=K),K}function h(L){let D=[],U=[],z=[];for(let N=0;N<t;N++)D[N]=0,U[N]=0,z[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:U,attributeDivisors:z,object:L,attributes:{},index:null}}function d(L,D,U,z){let N=r.attributes,B=D.attributes,V=0,J=U.getAttributes();for(let W in J)if(J[W].location>=0){let ne=N[W],ae=B[W];if(ae===void 0&&(W==="instanceMatrix"&&L.instanceMatrix&&(ae=L.instanceMatrix),W==="instanceColor"&&L.instanceColor&&(ae=L.instanceColor)),ne===void 0||ne.attribute!==ae||ae&&ne.data!==ae.data)return!0;V++}return r.attributesNum!==V||r.index!==z}function p(L,D,U,z){let N={},B=D.attributes,V=0,J=U.getAttributes();for(let W in J)if(J[W].location>=0){let ne=B[W];ne===void 0&&(W==="instanceMatrix"&&L.instanceMatrix&&(ne=L.instanceMatrix),W==="instanceColor"&&L.instanceColor&&(ne=L.instanceColor));let ae={};ae.attribute=ne,ne&&ne.data&&(ae.data=ne.data),N[W]=ae,V++}r.attributes=N,r.attributesNum=V,r.index=z}function v(){let L=r.newAttributes;for(let D=0,U=L.length;D<U;D++)L[D]=0}function g(L){m(L,0)}function m(L,D){let U=r.newAttributes,z=r.enabledAttributes,N=r.attributeDivisors;U[L]=1,z[L]===0&&(i.enableVertexAttribArray(L),z[L]=1),N[L]!==D&&(i.vertexAttribDivisor(L,D),N[L]=D)}function _(){let L=r.newAttributes,D=r.enabledAttributes;for(let U=0,z=D.length;U<z;U++)D[U]!==L[U]&&(i.disableVertexAttribArray(U),D[U]=0)}function b(L,D,U,z,N,B,V){V===!0?i.vertexAttribIPointer(L,D,U,N,B):i.vertexAttribPointer(L,D,U,z,N,B)}function y(L,D,U,z){v();let N=z.attributes,B=U.getAttributes(),V=D.defaultAttributeValues;for(let J in B){let W=B[J];if(W.location>=0){let K=N[J];if(K===void 0&&(J==="instanceMatrix"&&L.instanceMatrix&&(K=L.instanceMatrix),J==="instanceColor"&&L.instanceColor&&(K=L.instanceColor)),K!==void 0){let ne=K.normalized,ae=K.itemSize,Ne=e.get(K);if(Ne===void 0)continue;let G=Ne.buffer,Q=Ne.type,ue=Ne.bytesPerElement,Pe=Q===i.INT||Q===i.UNSIGNED_INT||K.gpuType===Hc;if(K.isInterleavedBufferAttribute){let _e=K.data,Ye=_e.isInterleavedBuffer===!0?_e.stride:_e.itemSize,Ut=K.offset;if(_e.isInstancedInterleavedBuffer||_e.isInstancedBufferAttribute){for(let $e=0;$e<W.locationSize;$e++)m(W.location+$e,_e.meshPerAttribute);L.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let $e=0;$e<W.locationSize;$e++)g(W.location+$e);i.bindBuffer(i.ARRAY_BUFFER,G);for(let $e=0;$e<W.locationSize;$e++)b(W.location+$e,ae/W.locationSize,Q,ne,Ye*ue,(Ut+ae/W.locationSize*$e)*ue,Pe)}else{if(K.isInstancedBufferAttribute){for(let _e=0;_e<W.locationSize;_e++)m(W.location+_e,K.meshPerAttribute);L.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let _e=0;_e<W.locationSize;_e++)g(W.location+_e);i.bindBuffer(i.ARRAY_BUFFER,G);for(let _e=0;_e<W.locationSize;_e++)b(W.location+_e,ae/W.locationSize,Q,ne,ae*ue,ae/W.locationSize*_e*ue,Pe)}}else if(V!==void 0){let ne=V[J];if(ne!==void 0)switch(ne.length){case 2:i.vertexAttrib2fv(W.location,ne);break;case 3:i.vertexAttrib3fv(W.location,ne);break;case 4:i.vertexAttrib4fv(W.location,ne);break;default:i.vertexAttrib1fv(W.location,ne)}}}}_()}function E(){I();for(let L in n){let D=n[L];for(let U in D){let z=D[U];for(let N in z){let B=z[N];for(let V in B)u(B[V].object),delete B[V];delete z[N]}}delete n[L]}}function M(L){if(n[L.id]===void 0)return;let D=n[L.id];for(let U in D){let z=D[U];for(let N in z){let B=z[N];for(let V in B)u(B[V].object),delete B[V];delete z[N]}}delete n[L.id]}function x(L){for(let D in n){let U=n[D];for(let z in U){let N=U[z];if(N[L.id]===void 0)continue;let B=N[L.id];for(let V in B)u(B[V].object),delete B[V];delete N[L.id]}}}function T(L){for(let D in n){let U=n[D],z=L.isInstancedMesh===!0?L.id:0,N=U[z];if(N!==void 0){for(let B in N){let V=N[B];for(let J in V)u(V[J].object),delete V[J];delete N[B]}delete U[z],Object.keys(U).length===0&&delete n[D]}}}function I(){R(),a=!0,r!==s&&(r=s,l(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:R,dispose:E,releaseStatesOfGeometry:M,releaseStatesOfObject:T,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:g,disableUnusedAttributes:_}}function TS(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,u){u!==0&&(i.drawArraysInstanced(n,c,l,u),t.update(l,n,u))}function o(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,u);let h=0;for(let d=0;d<u;d++)h+=l[d];t.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function ES(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==zn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let T=x===Vn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Gn&&x!==Mn&&!T&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(Ee("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&Ee("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&Ee("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:_,maxVaryings:b,maxFragmentUniforms:y,maxSamples:E,samples:M}}function wS(i){let e=this,t=null,n=0,s=!1,r=!1,a=new ii,o=new st,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let d=f.length!==0||h||n!==0||s;return s=h,n=f.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,d){let p=f.clippingPlanes,v=f.clipIntersection,g=f.clipShadows,m=i.get(f);if(!s||p===null||p.length===0||r&&!g)r?u(null):l();else{let _=r?0:n,b=_*4,y=m.clippingState||null;c.value=y,y=u(p,h,b,d);for(let E=0;E!==b;++E)y[E]=t[E];m.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,h,d,p){let v=f!==null?f.length:0,g=null;if(v!==0){if(g=c.value,p!==!0||g===null){let m=d+v*4,_=h.matrixWorldInverse;o.getNormalMatrix(_),(g===null||g.length<m)&&(g=new Float32Array(m));for(let b=0,y=d;b!==v;++b,y+=4)a.copy(f[b]).applyMatrix4(_,o),a.normal.toArray(g,y),g[y+3]=a.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}var ox=256,AS=3,RS=20,Ax=256,Rx=16,CS=3,IS=new P,PS=new he,Dr=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new gf(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=IS}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let f=c.autoClear,h=c.autoClearColor,d=c.autoClearDepth,p=c.autoClearStencil,v=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,v===null&&(e.background=c.getClearColor(PS));let g=new wr(n,s,u);return g.position.copy(o),g.update(c,e),c.autoClear=f,c.autoClearColor=h,c.autoClearDepth=d,c.autoClearStencil=p,e.background=v,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ox,El(e))}_fromTexture(e,t){e.mapping===ui||e.mapping===zi?this._setSize(e.image.length===0?ox:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=xf(e,!1,!1),n=Math.log2(e)-AS;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=xf(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=LS(),this._integrationMaterial=DS());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Rx);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-CS)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(Ax*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=NS());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function LS(){return so("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ax}u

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
	`)}function DS(){return so("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Rx}},`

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
	`)}function NS(){return so("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${RS}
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
	`)}function US(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,d=!1){return h==null?null:d?a(h):r(h)}function r(h){if(h&&h.isTexture){let d=h.mapping;if(d===Cr||d===Ir)if(e.has(h)){let p=e.get(h).texture;return o(p,h.mapping)}else{let p=h.image;if(p&&p.height>0){let v=new io(p.height);return v.fromEquirectangularTexture(i,h),e.set(h,v),h.addEventListener("dispose",l),o(v.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let d=h.mapping,p=d===Cr||d===Ir,v=d===ui||d===zi;if(p||v){let g=t.get(h),m=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==m)return n===null&&(n=new Dr(i)),g=p?n.fromEquirectangular(h,g):n.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),g.texture;if(g!==void 0)return g.texture;{let _=h.image;return p&&_&&_.height>0||v&&_&&c(_)?(n===null&&(n=new Dr(i)),g=p?n.fromEquirectangular(h):n.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),h.addEventListener("dispose",u),g.texture):null}}}return h}function o(h,d){return d===Cr?h.mapping=ui:d===Ir&&(h.mapping=zi),h}function c(h){let d=0,p=6;for(let v=0;v<p;v++)h[v]!==void 0&&d++;return d===p}function l(h){let d=h.target;d.removeEventListener("dispose",l);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(h){let d=h.target;d.removeEventListener("dispose",u);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function FS(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&yn("WebGLRenderer: "+n+" extension not supported."),s}}}function OS(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){c(p.target)}function c(p){p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let v=r.get(p);v&&(e.remove(v),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function l(p,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),t.memory.geometries++),v}function u(p){let v=p.attributes;for(let g in v)e.update(v[g],i.ARRAY_BUFFER)}function f(p){let v=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let _=v!==null?v.count:g.count-1,b=g.count>=65535?Ma:ya,y=new b(Math.ceil(_/3)*6,1),E=y.array;if(v!==null){let x=v.array;m=v.version;for(let T=0,I=0;T<_;T+=3){let R=x[T+0],L=x[T+1],D=x[T+2];E[I++]=R,E[I++]=L,E[I++]=L,E[I++]=D,E[I++]=D,E[I++]=R}}else{m=g.version;for(let x=0,T=0;x<_;x+=3){let I=x+0,R=x+1,L=x+2;E[T++]=I,E[T++]=R,E[T++]=R,E[T++]=L,E[T++]=L,E[T++]=I}}y.version=m;let M=r.get(p);M&&e.remove(M),r.set(p,y)}function h(p){let v=r.get(p);if(v){let g=p.index;g!==null&&v.version<g.version&&f(p)}else f(p);return r.get(p)}function d(){for(let p in s){let v=s[p].deref();v!==void 0&&c(v)}}return{get:l,update:u,getWireframeAttribute:h,dispose:d}}function BS(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,h){i.drawElements(n,h,r,f*a),t.update(h,n,1)}function l(f,h,d){d!==0&&(i.drawElementsInstanced(n,h,r,f*a,d),t.update(h,n,d))}function u(f,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,f,0,d);let v=0;for(let g=0;g<d;g++)v+=h[g];t.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function zS(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:ze("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function kS(i,e,t){let n=new WeakMap,s=new St;function r(a,o,c){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,h=n.get(o);if(h===void 0||h.count!==f){let I=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",I)};h!==void 0&&h.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],b=0;d===!0&&(b=1),p===!0&&(b=2),v===!0&&(b=3);let y=o.attributes.position.count*b,E=1;y>e.maxTextureSize&&(E=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let M=new Float32Array(y*E*4*f),x=new sr(M,y,E,f);x.type=Mn,x.needsUpdate=!0;let T=b*4;for(let R=0;R<f;R++){let L=g[R],D=m[R],U=_[R],z=y*E*4*R;for(let N=0;N<L.count;N++){let B=N*T;d===!0&&(s.fromBufferAttribute(L,N),M[z+B+0]=s.x,M[z+B+1]=s.y,M[z+B+2]=s.z,M[z+B+3]=0),p===!0&&(s.fromBufferAttribute(D,N),M[z+B+4]=s.x,M[z+B+5]=s.y,M[z+B+6]=s.z,M[z+B+7]=0),v===!0&&(s.fromBufferAttribute(U,N),M[z+B+8]=s.x,M[z+B+9]=s.y,M[z+B+10]=s.z,M[z+B+11]=U.itemSize===4?s.w:1)}}h={count:f,texture:x,size:new se(y,E)},n.set(o,h),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let v=0;v<l.length;v++)d+=l[v];let p=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function HS(i,e,t,n,s){let r=new WeakMap;function a(l){let u=s.render.frame,f=l.geometry,h=e.get(l,f);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return h}function o(){r=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var GS={[Yh]:"LINEAR_TONE_MAPPING",[Zh]:"REINHARD_TONE_MAPPING",[$h]:"CINEON_TONE_MAPPING",[Ya]:"ACES_FILMIC_TONE_MAPPING",[Kh]:"AGX_TONE_MAPPING",[Qh]:"NEUTRAL_TONE_MAPPING",[Jh]:"CUSTOM_TONE_MAPPING"};function VS(i,e,t,n,s,r){let a=new nn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,u=new We;u.setAttribute("position",new Ie([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Ie([0,2,0,0,2,0],2));let f=new Na({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new tt(u,f),d=new ss(-1,1,1,-1,0,1),p=null,v=null,g=!1,m,_=null,b=[],y=!1,E=performance.now();this.setSize=function(M,x){a.setSize(M,x),o!==null&&o.setSize(M,x),c!==null&&c.setSize(M,x);for(let T=0;T<b.length;T++){let I=b[T];I.setSize&&I.setSize(M,x)}},this.setEffects=function(M){b=M,y=b.length>0&&b[0].isRenderPass===!0;let x=a.width,T=a.height;b.length>0&&o===null&&(o=new nn(x,T,{type:Vn,depthBuffer:!1,stencilBuffer:!1}),c=new nn(x,T,{type:Vn,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&b.some(R=>R.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&l===null&&(l=new Ni(x,T),r===!0&&(l.format=Ti,l.type=Fs)),a.dispose(),a.depthTexture=I?l:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let R=0;R<b.length;R++){let L=b[R];L.setSize&&L.setSize(x,T),I&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(l)}},this.begin=function(M,x){if(g||M.toneMapping===jn&&b.length===0)return!1;if(_=x,x!==null){let T=x.width,I=x.height;(a.width!==T||a.height!==I)&&this.setSize(T,I)}return y===!1&&M.setRenderTarget(a),m=M.toneMapping,M.toneMapping=jn,!0},this.hasRenderPass=function(){return y},this.end=function(M){M.toneMapping=m,g=!0;let x=performance.now(),T=(x-E)/1e3;E=x;let I=a,R=o;for(let L=0;L<b.length;L++){let D=b[L];D.enabled!==!1&&(D.render(M,R,I,T),D.needsSwap!==!1&&(I=R,R=R===o?c:o))}if(p!==M.outputColorSpace||v!==M.toneMapping){p=M.outputColorSpace,v=M.toneMapping,f.defines={},gt.getTransfer(p)===wt&&(f.defines.SRGB_TRANSFER="");let L=GS[v];L&&(f.defines[L]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=I.texture,M.setRenderTarget(_),M.render(h,d),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),f.dispose()}}var Cx=new Zt,Ix=new Ni(1,1),Px=new Ta(1),Lx=new sr,Dx=new rr,Nx=new ws,cx=[],lx=[],ux=new Float32Array(16),hx=new Float32Array(9),fx=new Float32Array(4);function ro(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=cx[s];if(r===void 0&&(r=new Float32Array(s),cx[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function ln(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function un(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function vf(i,e){let t=lx[e];t===void 0&&(t=new Int32Array(e),lx[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function WS(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function XS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;i.uniform2fv(this.addr,e),un(t,e)}}function qS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(ln(t,e))return;i.uniform3fv(this.addr,e),un(t,e)}}function YS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;i.uniform4fv(this.addr,e),un(t,e)}}function ZS(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ln(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),un(t,e)}else{if(ln(t,n))return;fx.set(n),i.uniformMatrix2fv(this.addr,!1,fx),un(t,n)}}function $S(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ln(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),un(t,e)}else{if(ln(t,n))return;hx.set(n),i.uniformMatrix3fv(this.addr,!1,hx),un(t,n)}}function JS(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ln(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),un(t,e)}else{if(ln(t,n))return;ux.set(n),i.uniformMatrix4fv(this.addr,!1,ux),un(t,n)}}function KS(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function QS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;i.uniform2iv(this.addr,e),un(t,e)}}function jS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ln(t,e))return;i.uniform3iv(this.addr,e),un(t,e)}}function eb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;i.uniform4iv(this.addr,e),un(t,e)}}function tb(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function nb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;i.uniform2uiv(this.addr,e),un(t,e)}}function ib(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ln(t,e))return;i.uniform3uiv(this.addr,e),un(t,e)}}function sb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;i.uniform4uiv(this.addr,e),un(t,e)}}function _f(i){return i.version===0&&(i.compareFunction=uf,i.needsUpdate=!0),i}function rb(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=_f(Ix):r=Cx,t.setTexture2D(e||r,s)}function ab(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Dx,s)}function ob(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=_f(Px):r=Nx,t.setTextureCube(e||r,s)}function cb(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Lx,s)}function lb(i){switch(i){case 5126:return WS;case 35664:return XS;case 35665:return qS;case 35666:return YS;case 35674:return ZS;case 35675:return $S;case 35676:return JS;case 5124:case 35670:return KS;case 35667:case 35671:return QS;case 35668:case 35672:return jS;case 35669:case 35673:return eb;case 5125:return tb;case 36294:return nb;case 36295:return ib;case 36296:return sb;case 35678:case 36198:case 36298:case 36306:case 35682:return rb;case 35679:case 36299:case 36307:return ab;case 35680:case 36300:case 36308:case 36293:return ob;case 36289:case 36303:case 36311:case 36292:return cb}}function ub(i,e){i.uniform1fv(this.addr,e)}function hb(i,e){let t=ro(e,this.size,2);i.uniform2fv(this.addr,t)}function fb(i,e){let t=ro(e,this.size,3);i.uniform3fv(this.addr,t)}function db(i,e){let t=ro(e,this.size,4);i.uniform4fv(this.addr,t)}function pb(i,e){let t=ro(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function mb(i,e){let t=ro(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function gb(i,e){let t=ro(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function xb(i,e){i.uniform1iv(this.addr,e)}function vb(i,e){i.uniform2iv(this.addr,e)}function _b(i,e){i.uniform3iv(this.addr,e)}function yb(i,e){i.uniform4iv(this.addr,e)}function Mb(i,e){i.uniform1uiv(this.addr,e)}function Sb(i,e){i.uniform2uiv(this.addr,e)}function bb(i,e){i.uniform3uiv(this.addr,e)}function Tb(i,e){i.uniform4uiv(this.addr,e)}function Eb(i,e,t){let n=this.cache,s=e.length,r=vf(t,s);ln(n,r)||(i.uniform1iv(this.addr,r),un(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=_f(Ix):a=Cx;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function wb(i,e,t){let n=this.cache,s=e.length,r=vf(t,s);ln(n,r)||(i.uniform1iv(this.addr,r),un(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Dx,r[a])}function Ab(i,e,t){let n=this.cache,s=e.length,r=vf(t,s);ln(n,r)||(i.uniform1iv(this.addr,r),un(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=_f(Px):a=Nx;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Rb(i,e,t){let n=this.cache,s=e.length,r=vf(t,s);ln(n,r)||(i.uniform1iv(this.addr,r),un(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Lx,r[a])}function Cb(i){switch(i){case 5126:return ub;case 35664:return hb;case 35665:return fb;case 35666:return db;case 35674:return pb;case 35675:return mb;case 35676:return gb;case 5124:case 35670:return xb;case 35667:case 35671:return vb;case 35668:case 35672:return _b;case 35669:case 35673:return yb;case 5125:return Mb;case 36294:return Sb;case 36295:return bb;case 36296:return Tb;case 35678:case 36198:case 36298:case 36306:case 35682:return Eb;case 35679:case 36299:case 36307:return wb;case 35680:case 36300:case 36308:case 36293:return Ab;case 36289:case 36303:case 36311:case 36292:return Rb}}var Ip=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=lb(t.type)}},Pp=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Cb(t.type)}},Lp=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Ap=/(\w+)(\])?(\[|\.)?/g;function dx(i,e){i.seq.push(e),i.map[e.id]=e}function Ib(i,e,t){let n=i.name,s=n.length;for(Ap.lastIndex=0;;){let r=Ap.exec(n),a=Ap.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){dx(t,l===void 0?new Ip(o,i,e):new Pp(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new Lp(o),dx(t,f)),t=f}}}var no=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);Ib(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function px(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Pb=37297,Lb=0;function Db(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var mx=new st;function Nb(i){gt._getMatrix(mx,gt.workingColorSpace,i);let e=`mat3( ${mx.elements.map(t=>t.toFixed(4))} )`;switch(gt.getTransfer(i)){case ga:return[e,"LinearTransferOETF"];case wt:return[e,"sRGBTransferOETF"];default:return Ee("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function gx(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Db(i.getShaderSource(e),o)}else return r}function Ub(i,e){let t=Nb(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Fb={[Yh]:"Linear",[Zh]:"Reinhard",[$h]:"Cineon",[Ya]:"ACESFilmic",[Kh]:"AgX",[Qh]:"Neutral",[Jh]:"Custom"};function Ob(i,e){let t=Fb[e];return t===void 0?(Ee("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var mf=new P;function Bb(){gt.getLuminanceCoefficients(mf);let i=mf.x.toFixed(4),e=mf.y.toFixed(4),t=mf.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function zb(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Al).join(`
`)}function kb(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Hb(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Al(i){return i!==""}function xx(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function vx(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Gb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Dp(i){return i.replace(Gb,Vb)}function Vb(i,e){let t=ct[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Dp(t)}var Wb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _x(i){return i.replace(Wb,Xb)}function Xb(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function yx(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var qb={[Ds]:"SHADOWMAP_TYPE_PCF",[Ar]:"SHADOWMAP_TYPE_VSM"};function Yb(i){return qb[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Zb={[zi]:"ENVMAP_MODE_REFRACTION"};function $b(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Zb[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Jb={[qa]:"ENVMAP_BLENDING_MULTIPLY",[Qd]:"ENVMAP_BLENDING_MIX",[jd]:"ENVMAP_BLENDING_ADD"};function Kb(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Jb[i.combine]||"ENVMAP_BLENDING_NONE"}function Qb(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=Yb(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=$b(t),f=Kb(t),h=zb(t),d=kb(r),p=s.createProgram(),v,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Al).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Al).join(`
`),g.length>0&&(g+=`
`)):(v=[yx(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Al).join(`
`),g=[yx(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==jn?"#define TONE_MAPPING":"",t.toneMapping!==jn?ct.tonemapping_pars_fragment:"",t.toneMapping!==jn?Ob("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ct.colorspace_pars_fragment,Ub("linearToOutputTexel",t.outputColorSpace),Bb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Al).join(`
`)),a=Dp(a),a=xx(a,t),a=vx(a,t),o=Dp(o),o=xx(o,t),o=vx(o,t),a=_x(a),o=_x(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",t.glslVersion===hf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===hf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=m+v+a,b=m+g+o,y=px(s,s.VERTEX_SHADER,_),E=px(s,s.FRAGMENT_SHADER,b);s.attachShader(p,y),s.attachShader(p,E),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function M(R){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(p)||"",D=s.getShaderInfoLog(y)||"",U=s.getShaderInfoLog(E)||"",z=L.trim(),N=D.trim(),B=U.trim(),V=!0,J=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,y,E);else{let W=gx(s,y,"vertex"),K=gx(s,E,"fragment");ze("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+z+`
`+W+`
`+K)}else z!==""?Ee("WebGLProgram: Program Info Log:",z):(N===""||B==="")&&(J=!1);J&&(R.diagnostics={runnable:V,programLog:z,vertexShader:{log:N,prefix:v},fragmentShader:{log:B,prefix:g}})}s.deleteShader(y),s.deleteShader(E),x=new no(s,p),T=Hb(s,p)}let x;this.getUniforms=function(){return x===void 0&&M(this),x};let T;this.getAttributes=function(){return T===void 0&&M(this),T};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(p,Pb)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Lb++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=E,this}var jb=0,Np=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Up(e),t.set(e,n)),n}},Up=class{constructor(e){this.id=jb++,this.code=e,this.usedTimes=0}};function eT(i){return i===as||i===eo||i===to}function tT(i,e,t,n,s,r){let a=new ar,o=new Np,c=new Set,l=[],u=new Map,f=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return c.add(x),x===0?"uv":`uv${x}`}function p(x,T,I,R,L,D){let U=R.fog,z=L.geometry,N=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,B=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,V=e.get(x.envMap||N,B),J=h[x.type],W=n.precision;x.precision!==null&&(W=n.getMaxPrecision(x.precision),W!==x.precision&&Ee("WebGLProgram.getParameters:",x.precision,"not supported, using",W,"instead."));let K=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,ne=K!==void 0?K.length:0,ae=0;z.morphAttributes.position!==void 0&&(ae=1),z.morphAttributes.normal!==void 0&&(ae=2),z.morphAttributes.color!==void 0&&(ae=3);let Ne,G,Q,ue;if(J){let Ae=Ei[J];Ne=Ae.vertexShader,G=Ae.fragmentShader}else{Ne=x.vertexShader,G=x.fragmentShader;let Ae=o.getVertexShaderStage(x),lt=o.getFragmentShaderStage(x);o.update(x,Ae,lt),Q=Ae.id,ue=lt.id}let Pe=i.getRenderTarget(),_e=i.state.buffers.depth.getReversed(),Ye=L.isInstancedMesh===!0,Ut=L.isBatchedMesh===!0,$e=!!x.map,ut=!!x.matcap,_t=!!V,re=_t&&V.isPMREMTexture===!0,xe=!!x.aoMap,pe=!!x.lightMap,Le=!!x.bumpMap&&x.wireframe===!1,be=!!x.normalMap,at=!!x.displacementMap,Ve=!!x.emissiveMap,dt=!!x.metalnessMap,xt=!!x.roughnessMap,bt=x.anisotropy>0,H=x.clearcoat>0,Qt=x.diffuseRoughness>0,pt=x.dispersion>0,Ct=x.retroreflectivity>0,me=x.iridescence>0,Wt=x.sheen>0,Je=x.transmission>0,nt=bt&&!!x.anisotropyMap,C=H&&!!x.clearcoatMap,w=H&&!!x.clearcoatNormalMap,X=H&&!!x.clearcoatRoughnessMap,oe=Qt&&!!x.diffuseRoughnessMap,ie=me&&!!x.iridescenceMap,ge=me&&!!x.iridescenceThicknessMap,ye=Wt&&!!x.sheenColorMap,ee=Wt&&!!x.sheenRoughnessMap,te=!!x.specularMap,ve=!!x.specularColorMap,Ue=!!x.specularIntensityMap,O=Je&&!!x.transmissionMap,j=Je&&!!x.thicknessMap,ce=!!x.gradientMap,de=!!x.alphaMap,Te=x.alphaTest>0,we=!!x.alphaHash,Qe=!!x.extensions,le=jn;x.toneMapped&&(Pe===null||Pe.isXRRenderTarget===!0)&&(le=i.toneMapping);let ot=re?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,Ge={shaderID:J,shaderType:x.type,shaderName:x.name,vertexShader:Ne,fragmentShader:G,defines:x.defines,customVertexShaderID:Q,customFragmentShaderID:ue,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:W,batching:Ut,batchingColor:Ut&&L._colorsTexture!==null,instancing:Ye,instancingColor:Ye&&L.instanceColor!==null,instancingMorph:Ye&&L.morphTexture!==null,outputColorSpace:Pe===null?i.outputColorSpace:Pe.isXRRenderTarget===!0?Pe.texture.colorSpace:gt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:$e,matcap:ut,envMap:_t,envMapMode:_t&&V.mapping,envMapPMREM:re,envMapMaxLod:re?ot.length-1:null,envMapSize:re?ot[0].width:null,aoMap:xe,lightMap:pe,bumpMap:Le,normalMap:be,displacementMap:at,emissiveMap:Ve,normalMapObjectSpace:be&&x.normalMapType===rp,normalMapTangentSpace:be&&x.normalMapType===Hi,packedNormalMap:be&&x.normalMapType===Hi&&eT(x.normalMap.format),metalnessMap:dt,roughnessMap:xt,anisotropy:bt,anisotropyMap:nt,clearcoat:H,clearcoatMap:C,clearcoatNormalMap:w,clearcoatRoughnessMap:X,diffuseRoughness:Qt,diffuseRoughnessMap:oe,dispersion:pt,retroreflection:Ct,iridescence:me,iridescenceMap:ie,iridescenceThicknessMap:ge,sheen:Wt,sheenColorMap:ye,sheenRoughnessMap:ee,specularMap:te,specularColorMap:ve,specularIntensityMap:Ue,transmission:Je,transmissionMap:O,thicknessMap:j,gradientMap:ce,opaque:x.transparent===!1&&x.blending===Rr&&x.alphaToCoverage===!1,alphaMap:de,alphaTest:Te,alphaHash:we,combine:x.combine,mapUv:$e&&d(x.map.channel),aoMapUv:xe&&d(x.aoMap.channel),lightMapUv:pe&&d(x.lightMap.channel),bumpMapUv:Le&&d(x.bumpMap.channel),normalMapUv:be&&d(x.normalMap.channel),displacementMapUv:at&&d(x.displacementMap.channel),emissiveMapUv:Ve&&d(x.emissiveMap.channel),metalnessMapUv:dt&&d(x.metalnessMap.channel),roughnessMapUv:xt&&d(x.roughnessMap.channel),anisotropyMapUv:nt&&d(x.anisotropyMap.channel),clearcoatMapUv:C&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:w&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:oe&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:ie&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:ge&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:ee&&d(x.sheenRoughnessMap.channel),specularMapUv:te&&d(x.specularMap.channel),specularColorMapUv:ve&&d(x.specularColorMap.channel),specularIntensityMapUv:Ue&&d(x.specularIntensityMap.channel),transmissionMapUv:O&&d(x.transmissionMap.channel),thicknessMapUv:j&&d(x.thicknessMap.channel),alphaMapUv:de&&d(x.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(be||bt),vertexNormals:!!z.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!z.attributes.uv&&($e||de),fog:!!U,useFog:x.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||z.attributes.normal===void 0&&be===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:_e,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:ne,morphTextureStride:ae,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:D.filter(Ae=>Ae.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:le,decodeVideoTexture:$e&&x.map.isVideoTexture===!0&&gt.getTransfer(x.map.colorSpace)===wt,decodeVideoTextureEmissive:Ve&&x.emissiveMap.isVideoTexture===!0&&gt.getTransfer(x.emissiveMap.colorSpace)===wt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===gn,flipSided:x.side===rn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Qe&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qe&&x.extensions.multiDraw===!0||Ut)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ge.vertexUv1s=c.has(1),Ge.vertexUv2s=c.has(2),Ge.vertexUv3s=c.has(3),c.clear(),Ge}function v(x){let T=[];if(x.shaderID?T.push(x.shaderID):(T.push(x.customVertexShaderID),T.push(x.customFragmentShaderID)),x.defines!==void 0)for(let I in x.defines)T.push(I),T.push(x.defines[I]);return x.isRawShaderMaterial===!1&&(g(T,x),m(T,x)),T.push(x.customProgramCacheKey),T.join()}function g(x,T){x.push(T.precision),x.push(T.outputColorSpace),x.push(T.envMapMode),x.push(T.envMapPMREM),x.push(T.envMapMaxLod),x.push(T.envMapSize),x.push(T.mapUv),x.push(T.alphaMapUv),x.push(T.lightMapUv),x.push(T.aoMapUv),x.push(T.bumpMapUv),x.push(T.normalMapUv),x.push(T.displacementMapUv),x.push(T.emissiveMapUv),x.push(T.metalnessMapUv),x.push(T.roughnessMapUv),x.push(T.anisotropyMapUv),x.push(T.clearcoatMapUv),x.push(T.clearcoatNormalMapUv),x.push(T.clearcoatRoughnessMapUv),x.push(T.diffuseRoughnessMapUv),x.push(T.iridescenceMapUv),x.push(T.iridescenceThicknessMapUv),x.push(T.sheenColorMapUv),x.push(T.sheenRoughnessMapUv),x.push(T.specularMapUv),x.push(T.specularColorMapUv),x.push(T.specularIntensityMapUv),x.push(T.transmissionMapUv),x.push(T.thicknessMapUv),x.push(T.combine),x.push(T.fogExp2),x.push(T.sizeAttenuation),x.push(T.morphTargetsCount),x.push(T.numSunLights),x.push(T.numDirLights),x.push(T.numPointLights),x.push(T.numSpotLights),x.push(T.numSpotLightMaps),x.push(T.numHemiLights),x.push(T.numRectAreaLights),x.push(T.numSunLightShadows),x.push(T.numDirLightShadows),x.push(T.numPointLightShadows),x.push(T.numSpotLightShadows),x.push(T.numSpotLightShadowsWithMaps),x.push(T.numLightProbeGrids),x.push(T.shadowMapType),x.push(T.toneMapping),x.push(T.numClippingPlanes),x.push(T.numClipIntersection),x.push(T.depthPacking)}function m(x,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.diffuseRoughness&&a.enable(25),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function _(x){let T=h[x.type],I;if(T){let R=Ei[T];I=vp.clone(R.uniforms)}else I=x.uniforms;return I}function b(x,T){let I=u.get(T);return I!==void 0?++I.usedTimes:(I=new Qb(i,T,x,s),l.push(I),u.set(T,I)),I}function y(x){if(--x.usedTimes===0){let T=l.indexOf(x);l[T]=l[l.length-1],l.pop(),u.delete(x.cacheKey),x.destroy()}}function E(x){o.remove(x)}function M(){o.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:_,acquireProgram:b,releaseProgram:y,releaseShaderCache:E,programs:l,dispose:M}}function nT(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function iT(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Mx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Sx(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function o(h,d,p,v,g,m){let _=i[e];return _===void 0?(_={id:h.id,object:h,geometry:d,material:p,materialVariant:a(h),groupOrder:v,renderOrder:h.renderOrder,z:g,group:m},i[e]=_):(_.id=h.id,_.object=h,_.geometry=d,_.material=p,_.materialVariant=a(h),_.groupOrder=v,_.renderOrder=h.renderOrder,_.z=g,_.group=m),e++,_}function c(h,d,p,v,g,m,_){_.reversedDepth===!0&&(g=-g);let b=o(h,d,p,v,g,m);p.transmission>0?n.push(b):p.transparent===!0?s.push(b):t.push(b)}function l(h,d,p,v,g,m){let _=o(h,d,p,v,g,m);p.transmission>0?n.unshift(_):p.transparent===!0?s.unshift(_):t.unshift(_)}function u(h,d){t.length>1&&t.sort(h||iT),n.length>1&&n.sort(d||Mx),s.length>1&&s.sort(d||Mx)}function f(){for(let h=e,d=i.length;h<d;h++){let p=i[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:f,sort:u}}function sT(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Sx,i.set(n,[a])):s>=r.length?(a=new Sx,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function rT(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new P,color:new he};break;case"SpotLight":t={position:new P,direction:new P,color:new he,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new he,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new he,groundColor:new he};break;case"RectAreaLight":t={color:new he,position:new P,halfWidth:new P,halfHeight:new P};break}return i[e.id]=t,t}}}function aT(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var oT=0;function cT(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function lT(i){let e=new rT,t=aT(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new P,r=new it,a=new it;function o(l){let u=0,f=0,h=0,d=0,p=0,v=0,g=0,m=0,_=0,b=0,y=0,E=0,M=0,x=0,T=0,I=0;l.sort(cT);for(let L=0,D=l.length;L<D;L++){let U=l[L],z=U.color,N=U.intensity,B=U.distance,V=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===as?V=U.shadow.map.texture:V=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)u+=z.r*N,f+=z.g*N,h+=z.b*N;else if(U.isSunLight){let J=e.get(U);if(J.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let W=U.shadow,K=t.get(U);K.shadowIntensity=W.intensity,K.shadowBias=W.bias,K.shadowNormalBias=W.normalBias,K.shadowRadius=W.radius,K.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[p]=K,n.sunShadowMap[p]=V;let ne=W.getViewportCount();for(let ae=0;ae<ne;ae++)n.sunShadowMatrix[v+ae]=W.getMatrix(ae),n.sunShadowCascade[v+ae]=W._cascadeData[ae];v+=ne,p++}n.sun[d]=J,d++}else if(U.isDirectionalLight){let J=e.get(U);if(J.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let W=U.shadow,K=t.get(U);K.shadowIntensity=W.intensity,K.shadowBias=W.bias,K.shadowNormalBias=W.normalBias,K.shadowRadius=W.radius,K.shadowMapSize=W.mapSize,n.directionalShadow[g]=K,n.directionalShadowMap[g]=V,n.directionalShadowMatrix[g]=U.shadow.matrix,E++}n.directional[g]=J,g++}else if(U.isSpotLight){let J=e.get(U);J.position.setFromMatrixPosition(U.matrixWorld),J.color.copy(z).multiplyScalar(N),J.distance=B,J.coneCos=Math.cos(U.angle),J.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),J.decay=U.decay,n.spot[_]=J;let W=U.shadow;if(U.map&&(n.spotLightMap[T]=U.map,T++,W.updateMatrices(U),U.castShadow&&I++),n.spotLightMatrix[_]=W.matrix,U.castShadow){let K=t.get(U);K.shadowIntensity=W.intensity,K.shadowBias=W.bias,K.shadowNormalBias=W.normalBias,K.shadowRadius=W.radius,K.shadowMapSize=W.mapSize,n.spotShadow[_]=K,n.spotShadowMap[_]=V,x++}_++}else if(U.isRectAreaLight){let J=e.get(U);J.color.copy(z).multiplyScalar(N),J.halfWidth.set(U.width*.5,0,0),J.halfHeight.set(0,U.height*.5,0),n.rectArea[b]=J,b++}else if(U.isPointLight){let J=e.get(U);if(J.color.copy(U.color).multiplyScalar(U.intensity),J.distance=U.distance,J.decay=U.decay,U.castShadow){let W=U.shadow,K=t.get(U);K.shadowIntensity=W.intensity,K.shadowBias=W.bias,K.shadowNormalBias=W.normalBias,K.shadowRadius=W.radius,K.shadowMapSize=W.mapSize,K.shadowCameraNear=W.camera.near,K.shadowCameraFar=W.camera.far,n.pointShadow[m]=K,n.pointShadowMap[m]=V,n.pointShadowMatrix[m]=U.shadow.matrix,M++}n.point[m]=J,m++}else if(U.isHemisphereLight){let J=e.get(U);J.skyColor.copy(U.color).multiplyScalar(N),J.groundColor.copy(U.groundColor).multiplyScalar(N),n.hemi[y]=J,y++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Re.LTC_FLOAT_1,n.rectAreaLTC2=Re.LTC_FLOAT_2):(n.rectAreaLTC1=Re.LTC_HALF_1,n.rectAreaLTC2=Re.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;let R=n.hash;(R.sunLength!==d||R.directionalLength!==g||R.pointLength!==m||R.spotLength!==_||R.rectAreaLength!==b||R.hemiLength!==y||R.numSunShadows!==p||R.numDirectionalShadows!==E||R.numPointShadows!==M||R.numSpotShadows!==x||R.numSpotMaps!==T)&&(n.sun.length=d,n.directional.length=g,n.spot.length=_,n.rectArea.length=b,n.point.length=m,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+T-I,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=I,R.sunLength=d,R.directionalLength=g,R.pointLength=m,R.spotLength=_,R.rectAreaLength=b,R.hemiLength=y,R.numSunShadows=p,R.numDirectionalShadows=E,R.numPointShadows=M,R.numSpotShadows=x,R.numSpotMaps=T,n.version=oT++)}function c(l,u){let f=0,h=0,d=0,p=0,v=0,g=0,m=u.matrixWorldInverse;for(let _=0,b=l.length;_<b;_++){let y=l[_];if(y.isSunLight){let E=n.sun[f];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(m),f++}else if(y.isDirectionalLight){let E=n.directional[h];E.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),h++}else if(y.isSpotLight){let E=n.spot[p];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(m),E.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),p++}else if(y.isRectAreaLight){let E=n.rectArea[v];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),E.halfWidth.set(y.width*.5,0,0),E.halfHeight.set(0,y.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),v++}else if(y.isPointLight){let E=n.point[d];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){let E=n.hemi[g];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(m),g++}}}return{setup:o,setupView:c,state:n}}function bx(i){let e=new lT(i),t=[],n=[],s=[];function r(f){u.camera=f,t.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):t.push(f)}function o(f){n.push(f)}function c(){e.setup(t),s.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function l(f){e.setupView(t,f)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function uT(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new bx(i),e.set(s,[o])):r>=a.length?(o=new bx(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var hT=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fT=`uniform sampler2D shadow_pass;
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
}`,dT=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],pT=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],Tx=new it,wl=new P,Rp=new P;function mT(i,e,t){let n=new Di,s=new se,r=new se,a=new St,o=new Ua,c=new Fa,l={},u=t.maxTextureSize,f={[rs]:rn,[rn]:rs,[gn]:gn},h=new Vt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new se},radius:{value:4}},vertexShader:hT,fragmentShader:fT}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let p=new We;p.setAttribute("position",new je(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new tt(p,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ds;let m=this.type;this.render=function(M,x,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===Ud&&(Ee("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ds);let I=i.getRenderTarget(),R=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),D=i.state;D.setBlending(Ns),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let U=m!==this.type;U&&x.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(N=>N.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,N=M.length;z<N;z++){let B=M[z],V=B.shadow;if(V===void 0){Ee("WebGLShadowMap:",B,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let J=V.getFrameExtents();s.multiply(J),r.copy(V.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/J.x),s.x=r.x*J.x,V.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/J.y),s.y=r.y*J.y,V.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(V.camera._reversedDepth=W,V.map===null||U===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===Ar){if(B.isPointLight){Ee("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new nn(s.x,s.y,{format:as,type:Vn,minFilter:Ot,magFilter:Ot,generateMipmaps:!1}),V.map.texture.name=B.name+".shadowMap",V.map.depthTexture=new Ni(s.x,s.y,Mn),V.map.depthTexture.name=B.name+".shadowMapDepth",V.map.depthTexture.format=Mi,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Pt,V.map.depthTexture.magFilter=Pt}else B.isPointLight?(V.map=new io(s.x),V.map.depthTexture=new Ta(s.x,ei)):(V.map=new nn(s.x,s.y),V.map.depthTexture=new Ni(s.x,s.y,ei)),V.map.depthTexture.name=B.name+".shadowMap",V.map.depthTexture.format=Mi,this.type===Ds?(V.map.depthTexture.compareFunction=W?lf:cf,V.map.depthTexture.minFilter=Ot,V.map.depthTexture.magFilter=Ot):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Pt,V.map.depthTexture.magFilter=Pt);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let K=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();B.isPointLight!==!0&&V.updateMatrices(B,T);let ne=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:T.layers;for(let ae=0;ae<K;ae++){let Ne=V.getCamera(ae);if(B.isPointLight){let G=V.camera,Q=V.matrix,ue=B.distance||G.far;ue!==G.far&&(G.far=ue,G.updateProjectionMatrix()),wl.setFromMatrixPosition(B.matrixWorld),G.position.copy(wl),Rp.copy(G.position),Rp.add(dT[ae]),G.up.copy(pT[ae]),G.lookAt(Rp),G.updateMatrixWorld(),Q.makeTranslation(-wl.x,-wl.y,-wl.z),Tx.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),V._frustum.setFromProjectionMatrix(Tx,G.coordinateSystem,G.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)i.setRenderTarget(V.map,ae),i.clear();else{ae===0&&(i.setRenderTarget(V.map),i.clear());let G=V.getViewport(ae);a.set(r.x*G.x,r.y*G.y,r.x*G.z,r.y*G.w),D.viewport(a)}n=V.getFrustum(ae),y(x,T,Ne,B,ne,this.type)}V.isPointLightShadow!==!0&&this.type===Ar&&_(V,T),V.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(I,R,L)};function _(M,x){let T=e.update(v);h.defines.VSM_SAMPLES!==M.blurSamples&&(h.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null?M.mapPass=new nn(s.x,s.y,{format:as,type:Vn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),h.uniforms.shadow_pass.value=M.map.depthTexture,h.uniforms.resolution.value.set(M.map.width,M.map.height),h.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(x,null,T,h,v,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(x,null,T,d,v,null)}function b(M,x,T,I){let R=null,L=T.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(L!==void 0)R=L;else if(R=T.isPointLight===!0?c:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let D=R.uuid,U=x.uuid,z=l[D];z===void 0&&(z={},l[D]=z);let N=z[U];N===void 0&&(N=R.clone(),z[U]=N,x.addEventListener("dispose",E)),R=N}if(R.visible=x.visible,R.wireframe=x.wireframe,I===Ar?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:f[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,T.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let D=i.properties.get(R);D.light=T}return R}function y(M,x,T,I,R,L){if(M.visible===!1)return;if(M.layers.test(R)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&L===Ar)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,M.matrixWorld);let z=e.update(M),N=M.material;if(Array.isArray(N)){let B=z.groups;for(let V=0,J=B.length;V<J;V++){let W=B[V],K=N[W.materialIndex];if(K&&K.visible){let ne=b(M,K,I,L);M.onBeforeShadow(i,M,x,T,z,ne,W),i.renderBufferDirect(T,null,z,ne,M,W),M.onAfterShadow(i,M,x,T,z,ne,W)}}}else if(N.visible){let B=b(M,N,I,L);M.onBeforeShadow(i,M,x,T,z,B,null),i.renderBufferDirect(T,null,z,B,M,null),M.onAfterShadow(i,M,x,T,z,B,null)}}let U=M.children;for(let z=0,N=U.length;z<N;z++)y(U[z],x,T,I,R,L)}function E(M){M.target.removeEventListener("dispose",E);for(let T in l){let I=l[T],R=M.target.uuid;R in I&&(I[R].dispose(),delete I[R])}}}function gT(i,e){function t(){let O=!1,j=new St,ce=null,de=new St(0,0,0,0);return{setMask:function(Te){ce!==Te&&!O&&(i.colorMask(Te,Te,Te,Te),ce=Te)},setLocked:function(Te){O=Te},setClear:function(Te,we,Qe,le,ot){ot===!0&&(Te*=le,we*=le,Qe*=le),j.set(Te,we,Qe,le),de.equals(j)===!1&&(i.clearColor(Te,we,Qe,le),de.copy(j))},reset:function(){O=!1,ce=null,de.set(-1,0,0,0)}}}function n(){let O=!1,j=!1,ce=null,de=null,Te=null;return{setReversed:function(we){if(j!==we){let Qe=e.get("EXT_clip_control");we?Qe.clipControlEXT(Qe.LOWER_LEFT_EXT,Qe.ZERO_TO_ONE_EXT):Qe.clipControlEXT(Qe.LOWER_LEFT_EXT,Qe.NEGATIVE_ONE_TO_ONE_EXT),j=we;let le=Te;Te=null,this.setClear(le)}},getReversed:function(){return j},setTest:function(we){we?_e(i.DEPTH_TEST):Ye(i.DEPTH_TEST)},setMask:function(we){ce!==we&&!O&&(i.depthMask(we),ce=we)},setFunc:function(we){if(j&&(we=q0[we]),de!==we){switch(we){case Uo:i.depthFunc(i.NEVER);break;case Fo:i.depthFunc(i.ALWAYS);break;case Oo:i.depthFunc(i.LESS);break;case nr:i.depthFunc(i.LEQUAL);break;case Bo:i.depthFunc(i.EQUAL);break;case zo:i.depthFunc(i.GEQUAL);break;case ko:i.depthFunc(i.GREATER);break;case Ho:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}de=we}},setLocked:function(we){O=we},setClear:function(we){Te!==we&&(Te=we,j&&(we=1-we),i.clearDepth(we))},reset:function(){O=!1,ce=null,de=null,Te=null,j=!1}}}function s(){let O=!1,j=null,ce=null,de=null,Te=null,we=null,Qe=null,le=null,ot=null;return{setTest:function(Ge){O||(Ge?_e(i.STENCIL_TEST):Ye(i.STENCIL_TEST))},setMask:function(Ge){j!==Ge&&!O&&(i.stencilMask(Ge),j=Ge)},setFunc:function(Ge,Ae,lt){(ce!==Ge||de!==Ae||Te!==lt)&&(i.stencilFunc(Ge,Ae,lt),ce=Ge,de=Ae,Te=lt)},setOp:function(Ge,Ae,lt){(we!==Ge||Qe!==Ae||le!==lt)&&(i.stencilOp(Ge,Ae,lt),we=Ge,Qe=Ae,le=lt)},setLocked:function(Ge){O=Ge},setClear:function(Ge){ot!==Ge&&(i.clearStencil(Ge),ot=Ge)},reset:function(){O=!1,j=null,ce=null,de=null,Te=null,we=null,Qe=null,le=null,ot=null}}}let r=new t,a=new n,o=new s,c={},l=new WeakMap,u={},f={},h={},d=new WeakMap,p=[],v=null,g=!1,m=null,_=null,b=null,y=null,E=null,M=null,x=null,T=new he(0,0,0),I=0,R=!1,L=null,D=null,U=null,z=null,N=null,B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,J=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(W)[1]),V=J>=1):W.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),V=J>=2);let K=null,ne={},ae=i.getParameter(i.SCISSOR_BOX),Ne=i.getParameter(i.VIEWPORT),G=new St().fromArray(ae),Q=new St().fromArray(Ne);function ue(O,j,ce,de){let Te=new Uint8Array(4),we=i.createTexture();i.bindTexture(O,we),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Qe=0;Qe<ce;Qe++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(j,0,i.RGBA,1,1,de,0,i.RGBA,i.UNSIGNED_BYTE,Te):i.texImage2D(j+Qe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Te);return we}let Pe={};Pe[i.TEXTURE_2D]=ue(i.TEXTURE_2D,i.TEXTURE_2D,1),Pe[i.TEXTURE_CUBE_MAP]=ue(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pe[i.TEXTURE_2D_ARRAY]=ue(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Pe[i.TEXTURE_3D]=ue(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),_e(i.DEPTH_TEST),a.setFunc(nr),be(!1),at(Vh),_e(i.CULL_FACE),pe(Ns);function _e(O){u[O]!==!0&&(i.enable(O),u[O]=!0)}function Ye(O){u[O]!==!1&&(i.disable(O),u[O]=!1)}function Ut(O,j){return O===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===j&&h[i.READ_FRAMEBUFFER]===j?!1:(i.bindFramebuffer(i.FRAMEBUFFER,j),h[i.DRAW_FRAMEBUFFER]=j,h[i.READ_FRAMEBUFFER]=j,!0):h[O]===j?!1:(i.bindFramebuffer(O,j),h[O]=j,!0)}function $e(O){return O===i.FRAMEBUFFER&&(O=i.DRAW_FRAMEBUFFER),h[O]||null}function ut(O,j){let ce=p,de=!1;if(O){ce=d.get(j),ce===void 0&&(ce=[],d.set(j,ce));let Te=O.textures;if(ce.length!==Te.length||ce[0]!==i.COLOR_ATTACHMENT0){for(let we=0,Qe=Te.length;we<Qe;we++)ce[we]=i.COLOR_ATTACHMENT0+we;ce.length=Te.length,de=!0}}else ce[0]!==i.BACK&&(ce[0]=i.BACK,de=!0);de&&i.drawBuffers(ce)}function _t(O){return v!==O?(i.useProgram(O),v=O,!0):!1}let re={[Us]:i.FUNC_ADD,[Fd]:i.FUNC_SUBTRACT,[Od]:i.FUNC_REVERSE_SUBTRACT};re[Bd]=i.MIN,re[zd]=i.MAX;let xe={[kd]:i.ZERO,[Bc]:i.ONE,[Hd]:i.SRC_COLOR,[qh]:i.SRC_ALPHA,[Yd]:i.SRC_ALPHA_SATURATE,[Xd]:i.DST_COLOR,[Vd]:i.DST_ALPHA,[Gd]:i.ONE_MINUS_SRC_COLOR,[Xa]:i.ONE_MINUS_SRC_ALPHA,[qd]:i.ONE_MINUS_DST_COLOR,[Wd]:i.ONE_MINUS_DST_ALPHA,[Zd]:i.CONSTANT_COLOR,[$d]:i.ONE_MINUS_CONSTANT_COLOR,[Jd]:i.CONSTANT_ALPHA,[Kd]:i.ONE_MINUS_CONSTANT_ALPHA};function pe(O,j,ce,de,Te,we,Qe,le,ot,Ge){if(O===Ns){g===!0&&(Ye(i.BLEND),g=!1);return}if(g===!1&&(_e(i.BLEND),g=!0),O!==Oc){if(O!==m||Ge!==R){if((_!==Us||E!==Us)&&(i.blendEquation(i.FUNC_ADD),_=Us,E=Us),Ge)switch(O){case Rr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case li:i.blendFunc(i.ONE,i.ONE);break;case Wh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Xh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ze("WebGLState: Invalid blending: ",O);break}else switch(O){case Rr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case li:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Wh:ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Xh:ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ze("WebGLState: Invalid blending: ",O);break}b=null,y=null,M=null,x=null,T.set(0,0,0),I=0,m=O,R=Ge}return}Te=Te||j,we=we||ce,Qe=Qe||de,(j!==_||Te!==E)&&(i.blendEquationSeparate(re[j],re[Te]),_=j,E=Te),(ce!==b||de!==y||we!==M||Qe!==x)&&(i.blendFuncSeparate(xe[ce],xe[de],xe[we],xe[Qe]),b=ce,y=de,M=we,x=Qe),(le.equals(T)===!1||ot!==I)&&(i.blendColor(le.r,le.g,le.b,ot),T.copy(le),I=ot),m=O,R=!1}function Le(O,j){O.side===gn?Ye(i.CULL_FACE):_e(i.CULL_FACE);let ce=O.side===rn;j&&(ce=!ce),be(ce),O.blending===Rr&&O.transparent===!1?pe(Ns):pe(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);let de=O.stencilWrite;o.setTest(de),de&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),dt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?_e(i.SAMPLE_ALPHA_TO_COVERAGE):Ye(i.SAMPLE_ALPHA_TO_COVERAGE)}function be(O){L!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),L=O)}function at(O){O!==Dd?(_e(i.CULL_FACE),O!==D&&(O===Vh?i.cullFace(i.BACK):O===Nd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ye(i.CULL_FACE),D=O}function Ve(O){O!==U&&(V&&i.lineWidth(O),U=O)}function dt(O,j,ce){O?(_e(i.POLYGON_OFFSET_FILL),(z!==j||N!==ce)&&(z=j,N=ce,a.getReversed()&&(j=-j,ce=-ce),i.polygonOffset(j,ce))):Ye(i.POLYGON_OFFSET_FILL)}function xt(O){O?_e(i.SCISSOR_TEST):Ye(i.SCISSOR_TEST)}function bt(O){O===void 0&&(O=i.TEXTURE0+B-1),K!==O&&(i.activeTexture(O),K=O)}function H(O,j,ce){ce===void 0&&(K===null?ce=i.TEXTURE0+B-1:ce=K);let de=ne[ce];de===void 0&&(de={type:void 0,texture:void 0},ne[ce]=de),(de.type!==O||de.texture!==j)&&(K!==ce&&(i.activeTexture(ce),K=ce),i.bindTexture(O,j||Pe[O]),de.type=O,de.texture=j)}function Qt(){let O=ne[K];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function pt(){try{i.compressedTexImage2D(...arguments)}catch(O){ze("WebGLState:",O)}}function Ct(){try{i.compressedTexImage3D(...arguments)}catch(O){ze("WebGLState:",O)}}function me(){try{i.texSubImage2D(...arguments)}catch(O){ze("WebGLState:",O)}}function Wt(){try{i.texSubImage3D(...arguments)}catch(O){ze("WebGLState:",O)}}function Je(){try{i.compressedTexSubImage2D(...arguments)}catch(O){ze("WebGLState:",O)}}function nt(){try{i.compressedTexSubImage3D(...arguments)}catch(O){ze("WebGLState:",O)}}function C(){try{i.texStorage2D(...arguments)}catch(O){ze("WebGLState:",O)}}function w(){try{i.texStorage3D(...arguments)}catch(O){ze("WebGLState:",O)}}function X(){try{i.texImage2D(...arguments)}catch(O){ze("WebGLState:",O)}}function oe(){try{i.texImage3D(...arguments)}catch(O){ze("WebGLState:",O)}}function ie(O){return f[O]!==void 0?f[O]:i.getParameter(O)}function ge(O,j){f[O]!==j&&(i.pixelStorei(O,j),f[O]=j)}function ye(O){G.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),G.copy(O))}function ee(O){Q.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),Q.copy(O))}function te(O,j){let ce=l.get(j);ce===void 0&&(ce=new WeakMap,l.set(j,ce));let de=ce.get(O);de===void 0&&(de=i.getUniformBlockIndex(j,O.name),i.uniformBlockBinding(j,de,de),ce.set(O,de))}function ve(O,j,ce){let Te=l.get(j).get(O);c[Te]!==ce&&(i.bindBufferBase(i.UNIFORM_BUFFER,Te,ce),c[Te]=ce)}function Ue(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},K=null,ne={},h={},c={},d=new WeakMap,p=[],v=null,g=!1,m=null,_=null,b=null,y=null,E=null,M=null,x=null,T=new he(0,0,0),I=0,R=!1,L=null,D=null,U=null,z=null,N=null,G.set(0,0,i.canvas.width,i.canvas.height),Q.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:_e,disable:Ye,bindFramebuffer:Ut,getBoundFramebuffer:$e,drawBuffers:ut,useProgram:_t,setBlending:pe,setMaterial:Le,setFlipSided:be,setCullFace:at,setLineWidth:Ve,setPolygonOffset:dt,setScissorTest:xt,activeTexture:bt,bindTexture:H,unbindTexture:Qt,compressedTexImage2D:pt,compressedTexImage3D:Ct,texImage2D:X,texImage3D:oe,pixelStorei:ge,getParameter:ie,updateUBOMapping:te,uniformBlockBinding:ve,texStorage2D:C,texStorage3D:w,texSubImage2D:me,texSubImage3D:Wt,compressedTexSubImage2D:Je,compressedTexSubImage3D:nt,scissor:ye,viewport:ee,reset:Ue}}function xT(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new se,u=new WeakMap,f=new Set,h,d=new WeakMap,p=new Set,v=new FinalizationRegistry(C=>p.delete(C)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,w){return g?new OffscreenCanvas(C,w):xa("canvas")}function _(C,w,X){let oe=1,ie=nt(C);if((ie.width>X||ie.height>X)&&(oe=X/Math.max(ie.width,ie.height)),oe<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let ge=Math.floor(oe*ie.width),ye=Math.floor(oe*ie.height);h===void 0&&(h=m(ge,ye));let ee=w?m(ge,ye):h;return ee.width=ge,ee.height=ye,ee.getContext("2d").drawImage(C,0,0,ge,ye),Ee("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+ge+"x"+ye+")."),ee}else return"data"in C&&Ee("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),C;return C}function b(C){return C.type===Mn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function y(C){i.generateMipmap(C)}function E(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(C,w,X,oe,ie,ge=!1){if(C!==null){if(i[C]!==void 0)return i[C];Ee("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ye;oe&&(ye=e.get("EXT_texture_norm16"),ye||Ee("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ee=w;if(w===i.RED&&(X===i.FLOAT&&(ee=i.R32F),X===i.HALF_FLOAT&&(ee=i.R16F),X===i.UNSIGNED_BYTE&&(ee=i.R8),X===i.UNSIGNED_SHORT&&ye&&(ee=ye.R16_EXT),X===i.SHORT&&ye&&(ee=ye.R16_SNORM_EXT)),w===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(ee=i.R8UI),X===i.UNSIGNED_SHORT&&(ee=i.R16UI),X===i.UNSIGNED_INT&&(ee=i.R32UI),X===i.BYTE&&(ee=i.R8I),X===i.SHORT&&(ee=i.R16I),X===i.INT&&(ee=i.R32I)),w===i.RG&&(X===i.FLOAT&&(ee=i.RG32F),X===i.HALF_FLOAT&&(ee=i.RG16F),X===i.UNSIGNED_BYTE&&(ee=i.RG8),X===i.UNSIGNED_SHORT&&ye&&(ee=ye.RG16_EXT),X===i.SHORT&&ye&&(ee=ye.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(ee=i.RG8UI),X===i.UNSIGNED_SHORT&&(ee=i.RG16UI),X===i.UNSIGNED_INT&&(ee=i.RG32UI),X===i.BYTE&&(ee=i.RG8I),X===i.SHORT&&(ee=i.RG16I),X===i.INT&&(ee=i.RG32I)),w===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(ee=i.RGB8UI),X===i.UNSIGNED_SHORT&&(ee=i.RGB16UI),X===i.UNSIGNED_INT&&(ee=i.RGB32UI),X===i.BYTE&&(ee=i.RGB8I),X===i.SHORT&&(ee=i.RGB16I),X===i.INT&&(ee=i.RGB32I)),w===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(ee=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(ee=i.RGBA16UI),X===i.UNSIGNED_INT&&(ee=i.RGBA32UI),X===i.BYTE&&(ee=i.RGBA8I),X===i.SHORT&&(ee=i.RGBA16I),X===i.INT&&(ee=i.RGBA32I)),w===i.RGB&&(X===i.UNSIGNED_SHORT&&ye&&(ee=ye.RGB16_EXT),X===i.SHORT&&ye&&(ee=ye.RGB16_SNORM_EXT),X===i.UNSIGNED_INT_5_9_9_9_REV&&(ee=i.RGB9_E5),X===i.UNSIGNED_INT_10F_11F_11F_REV&&(ee=i.R11F_G11F_B10F)),w===i.RGBA){let te=ge?ga:gt.getTransfer(ie);X===i.FLOAT&&(ee=i.RGBA32F),X===i.HALF_FLOAT&&(ee=i.RGBA16F),X===i.UNSIGNED_BYTE&&(ee=te===wt?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT&&ye&&(ee=ye.RGBA16_EXT),X===i.SHORT&&ye&&(ee=ye.RGBA16_SNORM_EXT),X===i.UNSIGNED_SHORT_4_4_4_4&&(ee=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(ee=i.RGB5_A1)}return(ee===i.R16F||ee===i.R32F||ee===i.RG16F||ee===i.RG32F||ee===i.RGBA16F||ee===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function x(C,w){let X;return C?w===null||w===ei||w===Fs?X=i.DEPTH24_STENCIL8:w===Mn?X=i.DEPTH32F_STENCIL8:w===Pr&&(X=i.DEPTH24_STENCIL8,Ee("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===ei||w===Fs?X=i.DEPTH_COMPONENT24:w===Mn?X=i.DEPTH_COMPONENT32F:w===Pr&&(X=i.DEPTH_COMPONENT16),X}function T(C,w){return b(C)===!0||C.isFramebufferTexture&&C.minFilter!==Pt&&C.minFilter!==Ot?Math.log2(Math.max(w.width,w.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?w.mipmaps.length:1}function I(C){let w=new WeakRef(C);n.get(C).__ref=w,p.add(w),v.register(C,w,w)}function R(C){let w=n.get(C).__ref;w!==void 0&&(p.delete(w),v.unregister(w))}function L(C){U(C.target)}function D(C){z(C.target)}function U(C){C.removeEventListener("dispose",L),R(C),B(C),C.isVideoTexture&&u.delete(C),C.isHTMLTexture&&f.delete(C)}function z(C){C.removeEventListener("dispose",D),R(C),J(C)}function N(){for(let C of p){let w=C.deref();w!==void 0&&(w.isRenderTarget===!0?z(w):U(w))}p.clear(),f.clear()}function B(C){let w=n.get(C);if(w.__webglInit===void 0)return;let X=C.source,oe=d.get(X);if(oe){let ie=oe[w.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&V(C),Object.keys(oe).length===0&&d.delete(X)}n.remove(C)}function V(C){let w=n.get(C);i.deleteTexture(w.__webglTexture);let X=C.source,oe=d.get(X);delete oe[w.__cacheKey],a.memory.textures--}function J(C){let w=n.get(C);w.__depthDisposeCallback&&w.__depthDisposeCallback();let X=C.depthTexture;if(X&&X.renderTarget===C&&U(X),C.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(w.__webglFramebuffer[ie]))for(let ge=0;ge<w.__webglFramebuffer[ie].length;ge++)i.deleteFramebuffer(w.__webglFramebuffer[ie][ge]);else i.deleteFramebuffer(w.__webglFramebuffer[ie]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[ie])}else{if(Array.isArray(w.__webglFramebuffer))for(let ie=0;ie<w.__webglFramebuffer.length;ie++)i.deleteFramebuffer(w.__webglFramebuffer[ie]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ie=0;ie<w.__webglColorRenderbuffer.length;ie++)w.__webglColorRenderbuffer[ie]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[ie]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let oe=C.textures;for(let ie=0,ge=oe.length;ie<ge;ie++){let ye=n.get(oe[ie]);ye.__webglTexture&&(i.deleteTexture(ye.__webglTexture),a.memory.textures--),n.remove(oe[ie])}n.remove(C)}let W=0;function K(){W=0}function ne(){return W}function ae(C){W=C}function Ne(){let C=W;return C>=s.maxTextures&&Ee("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,C}function G(C){let w=[];return w.push(C.wrapS),w.push(C.wrapT),w.push(C.wrapR||0),w.push(C.magFilter),w.push(C.minFilter),w.push(C.anisotropy),w.push(C.internalFormat),w.push(C.format),w.push(C.type),w.push(C.generateMipmaps),w.push(C.mipmapsAutoUpdate),w.push(C.premultiplyAlpha),w.push(C.flipY),w.push(C.unpackAlignment),w.push(C.colorSpace),w.join()}function Q(C,w){let X=n.get(C);if(C.isVideoTexture&&Wt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&X.__version!==C.version){let oe=C.image;if(oe===null)Ee("WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)Ee("WebGLRenderer: Texture marked for update but image is incomplete");else{pe(X,C,w);return}}else C.isExternalTexture&&(X.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+w)}function ue(C,w){let X=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&X.__version!==C.version){pe(X,C,w);return}else C.isExternalTexture&&(X.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+w)}function Pe(C,w){let X=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&X.__version!==C.version){pe(X,C,w);return}t.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+w)}function _e(C,w){let X=n.get(C);if(C.version>0&&X.__version!==C.version){Le(X,C,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+w)}let Ye={[ha]:i.REPEAT,[On]:i.CLAMP_TO_EDGE,[fa]:i.MIRRORED_REPEAT},Ut={[Pt]:i.NEAREST,[Za]:i.NEAREST_MIPMAP_NEAREST,[kc]:i.NEAREST_MIPMAP_LINEAR,[Ot]:i.LINEAR,[jh]:i.LINEAR_MIPMAP_NEAREST,[ki]:i.LINEAR_MIPMAP_LINEAR},$e={[op]:i.NEVER,[uf]:i.ALWAYS,[cp]:i.LESS,[cf]:i.LEQUAL,[lp]:i.EQUAL,[lf]:i.GEQUAL,[up]:i.GREATER,[hp]:i.NOTEQUAL};function ut(C,w){let X=w.magFilter,oe=w.minFilter;if(w.type===Mn&&w.format!==Mi&&w.format!==Ti&&e.has("OES_texture_float_linear")===!1&&((X!==Pt||oe!==Pt&&oe!==Za)&&yn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),X=Pt,oe=oe!==Pt&&oe!==Ot&&w.mipmaps.length>0?Za:Pt),i.texParameteri(C,i.TEXTURE_WRAP_S,Ye[w.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Ye[w.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Ye[w.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,Ut[X]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,Ut[oe]),w.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,$e[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Pt||w.minFilter!==kc&&w.minFilter!==ki||w.type===Mn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let ie=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,ie.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function _t(C,w){let X=!1;C.__webglInit===void 0&&(C.__webglInit=!0,w.addEventListener("dispose",L),I(w));let oe=w.source,ie=d.get(oe);ie===void 0&&(ie={},d.set(oe,ie));let ge=G(w);if(ge!==C.__cacheKey){ie[ge]===void 0&&(ie[ge]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,X=!0),ie[ge].usedTimes++;let ye=ie[C.__cacheKey];ye!==void 0&&(ie[C.__cacheKey].usedTimes--,ye.usedTimes===0&&V(w)),C.__cacheKey=ge,C.__webglTexture=ie[ge].texture}return X}function re(C,w,X){return Math.floor(Math.floor(C/X)/w)}function xe(C,w,X,oe){let ge=C.updateRanges;if(ge.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,X,oe,w.data);else{ge.sort((Ue,O)=>Ue.start-O.start);let ye=0;for(let Ue=1;Ue<ge.length;Ue++){let O=ge[ye],j=ge[Ue],ce=O.start+O.count,de=re(j.start,w.width,4),Te=re(O.start,w.width,4);j.start<=ce+1&&de===Te&&re(j.start+j.count-1,w.width,4)===de?O.count=Math.max(O.count,j.start+j.count-O.start):(++ye,ge[ye]=j)}ge.length=ye+1;let ee=t.getParameter(i.UNPACK_ROW_LENGTH),te=t.getParameter(i.UNPACK_SKIP_PIXELS),ve=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let Ue=0,O=ge.length;Ue<O;Ue++){let j=ge[Ue],ce=Math.floor(j.start/4),de=Math.ceil(j.count/4),Te=ce%w.width,we=Math.floor(ce/w.width),Qe=de,le=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Te),t.pixelStorei(i.UNPACK_SKIP_ROWS,we),t.texSubImage2D(i.TEXTURE_2D,0,Te,we,Qe,le,X,oe,w.data)}C.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ee),t.pixelStorei(i.UNPACK_SKIP_PIXELS,te),t.pixelStorei(i.UNPACK_SKIP_ROWS,ve)}}function pe(C,w,X){let oe=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(oe=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(oe=i.TEXTURE_3D);let ie=_t(C,w),ge=w.source;t.bindTexture(oe,C.__webglTexture,i.TEXTURE0+X);let ye=n.get(ge);if(ge.version!==ye.__version||ie===!0){if(t.activeTexture(i.TEXTURE0+X),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let le=gt.getPrimaries(gt.workingColorSpace),ot=w.colorSpace===Gi?null:gt.getPrimaries(w.colorSpace),Ge=w.colorSpace===Gi||le===ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ge)}t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let te=_(w.image,!1,s.maxTextureSize);te=Je(w,te);let ve=r.convert(w.format,w.colorSpace),Ue=r.convert(w.type),O=M(w.internalFormat,ve,Ue,w.normalized,w.colorSpace,w.isVideoTexture);ut(oe,w);let j,ce=w.mipmaps,de=w.isVideoTexture!==!0,Te=ye.__version===void 0||ie===!0,we=ge.dataReady,Qe=T(w,te);if(w.isDepthTexture)O=x(w.format===Ti,w.type),Te&&(de?t.texStorage2D(i.TEXTURE_2D,1,O,te.width,te.height):t.texImage2D(i.TEXTURE_2D,0,O,te.width,te.height,0,ve,Ue,null));else if(w.isDataTexture)if(ce.length>0){de&&Te&&t.texStorage2D(i.TEXTURE_2D,Qe,O,ce[0].width,ce[0].height);for(let le=0,ot=ce.length;le<ot;le++)j=ce[le],de?we&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,j.width,j.height,ve,Ue,j.data):t.texImage2D(i.TEXTURE_2D,le,O,j.width,j.height,0,ve,Ue,j.data);w.generateMipmaps=!1}else de?(Te&&t.texStorage2D(i.TEXTURE_2D,Qe,O,te.width,te.height),we&&xe(w,te,ve,Ue)):t.texImage2D(i.TEXTURE_2D,0,O,te.width,te.height,0,ve,Ue,te.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){de&&Te&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Qe,O,ce[0].width,ce[0].height,te.depth);for(let le=0,ot=ce.length;le<ot;le++)if(j=ce[le],w.format!==zn)if(ve!==null)if(de){if(we)if(w.layerUpdates.size>0){let Ge=df(j.width,j.height,w.format,w.type);for(let Ae of w.layerUpdates){let lt=j.data.subarray(Ae*Ge/j.data.BYTES_PER_ELEMENT,(Ae+1)*Ge/j.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,Ae,j.width,j.height,1,ve,lt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,j.width,j.height,te.depth,ve,j.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,le,O,j.width,j.height,te.depth,0,j.data,0,0);else Ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else de?we&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,j.width,j.height,te.depth,ve,Ue,j.data):t.texImage3D(i.TEXTURE_2D_ARRAY,le,O,j.width,j.height,te.depth,0,ve,Ue,j.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{de&&Te&&t.texStorage2D(i.TEXTURE_2D,Qe,O,ce[0].width,ce[0].height);for(let le=0,ot=ce.length;le<ot;le++)j=ce[le],w.format!==zn?ve!==null?de?we&&t.compressedTexSubImage2D(i.TEXTURE_2D,le,0,0,j.width,j.height,ve,j.data):t.compressedTexImage2D(i.TEXTURE_2D,le,O,j.width,j.height,0,j.data):Ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):de?we&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,j.width,j.height,ve,Ue,j.data):t.texImage2D(i.TEXTURE_2D,le,O,j.width,j.height,0,ve,Ue,j.data)}else if(w.isDataArrayTexture)if(de){if(Te&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Qe,O,te.width,te.height,te.depth),we)if(w.layerUpdates.size>0){let le=df(te.width,te.height,w.format,w.type);for(let ot of w.layerUpdates){let Ge=te.data.subarray(ot*le/te.data.BYTES_PER_ELEMENT,(ot+1)*le/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ot,te.width,te.height,1,ve,Ue,Ge)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,ve,Ue,te.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,O,te.width,te.height,te.depth,0,ve,Ue,te.data);else if(w.isData3DTexture)de?(Te&&t.texStorage3D(i.TEXTURE_3D,Qe,O,te.width,te.height,te.depth),we&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,ve,Ue,te.data)):t.texImage3D(i.TEXTURE_3D,0,O,te.width,te.height,te.depth,0,ve,Ue,te.data);else if(w.isFramebufferTexture){if(Te)if(de)t.texStorage2D(i.TEXTURE_2D,Qe,O,te.width,te.height);else{let le=te.width,ot=te.height;for(let Ge=0;Ge<Qe;Ge++)t.texImage2D(i.TEXTURE_2D,Ge,O,le,ot,0,ve,Ue,null),le>>=1,ot>>=1}}else if(w.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let le=i.canvas;if(le.getAttribute("content")!=="drawable"&&le.setAttribute("content","drawable"),te.hasAttribute("drawable")||te.setAttribute("drawable",""),te.parentNode!==le){le.appendChild(te),f.add(w),le.onpaint=lt=>{let jt=lt.changedElements;for(let di of f)jt.includes(di.image)&&(di.needsUpdate=!0)},le.requestPaint();return}let ot;try{ot=le.getElementImageDefaultSize(te)}catch(lt){if(lt.name!=="InvalidStateError")throw lt;le.requestPaint();return}let Ge=Math.ceil(ot.width),Ae=Math.ceil(ot.height);if(Ge===0||Ae===0)return;(Te||C.__width!==Ge||C.__height!==Ae)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ge,Ae,0,i.RGBA,i.UNSIGNED_BYTE,null),C.__width=Ge,C.__height=Ae),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,te,{width:Ge,height:Ae}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ce.length>0){if(de&&Te){let le=nt(ce[0]);t.texStorage2D(i.TEXTURE_2D,Qe,O,le.width,le.height)}for(let le=0,ot=ce.length;le<ot;le++)j=ce[le],de?we&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,ve,Ue,j):t.texImage2D(i.TEXTURE_2D,le,O,ve,Ue,j);w.generateMipmaps=!1}else if(de){if(Te){let le=nt(te);t.texStorage2D(i.TEXTURE_2D,Qe,O,le.width,le.height)}we&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ve,Ue,te)}else t.texImage2D(i.TEXTURE_2D,0,O,ve,Ue,te);b(w)&&w.mipmapsAutoUpdate===!0&&y(oe),ye.__version=ge.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function Le(C,w,X){if(w.image.length!==6)return;let oe=_t(C,w),ie=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+X);let ge=n.get(ie);if(ie.version!==ge.__version||oe===!0){t.activeTexture(i.TEXTURE0+X);let ye=gt.getPrimaries(gt.workingColorSpace),ee=w.colorSpace===Gi?null:gt.getPrimaries(w.colorSpace),te=w.colorSpace===Gi||ye===ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let ve=w.isCompressedTexture||w.image[0].isCompressedTexture,Ue=w.image[0]&&w.image[0].isDataTexture,O=[];for(let Ae=0;Ae<6;Ae++)!ve&&!Ue?O[Ae]=_(w.image[Ae],!0,s.maxCubemapSize):O[Ae]=Ue?w.image[Ae].image:w.image[Ae],O[Ae]=Je(w,O[Ae]);let j=O[0],ce=r.convert(w.format,w.colorSpace),de=r.convert(w.type),Te=M(w.internalFormat,ce,de,w.normalized,w.colorSpace),we=w.isVideoTexture!==!0,Qe=ge.__version===void 0||oe===!0,le=ie.dataReady,ot=T(w,j);ut(i.TEXTURE_CUBE_MAP,w);let Ge;if(w.isDepthTexture){if(Te=x(w.format===Ti,w.type),Qe)if(we)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Te,j.width,j.height);else for(let Ae=0;Ae<6;Ae++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,Te,j.width,j.height,0,ce,de,null)}else if(ve){we&&Qe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ot,Te,j.width,j.height);for(let Ae=0;Ae<6;Ae++){Ge=O[Ae].mipmaps;for(let lt=0;lt<Ge.length;lt++){let jt=Ge[lt];w.format!==zn?ce!==null?we?le&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,lt,0,0,jt.width,jt.height,ce,jt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,lt,Te,jt.width,jt.height,0,jt.data):Ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):we?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,lt,0,0,jt.width,jt.height,ce,de,jt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,lt,Te,jt.width,jt.height,0,ce,de,jt.data)}}}else{if(Ge=w.mipmaps,we&&Qe){Ge.length>0&&ot++;let Ae=nt(O[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ot,Te,Ae.width,Ae.height)}for(let Ae=0;Ae<6;Ae++)if(Ue){we?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,O[Ae].width,O[Ae].height,ce,de,O[Ae].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,Te,O[Ae].width,O[Ae].height,0,ce,de,O[Ae].data);for(let lt=0;lt<Ge.length;lt++){let di=Ge[lt].image[Ae].image;we?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,lt+1,0,0,di.width,di.height,ce,de,di.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,lt+1,Te,di.width,di.height,0,ce,de,di.data)}}else{we?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,ce,de,O[Ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,Te,ce,de,O[Ae]);for(let lt=0;lt<Ge.length;lt++){let jt=Ge[lt];we?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,lt+1,0,0,ce,de,jt.image[Ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,lt+1,Te,ce,de,jt.image[Ae])}}}b(w)&&w.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),ge.__version=ie.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function be(C,w,X,oe,ie,ge){let ye=r.convert(X.format,X.colorSpace),ee=r.convert(X.type),te=M(X.internalFormat,ye,ee,X.normalized,X.colorSpace),ve=n.get(w),Ue=n.get(X);if(Ue.__renderTarget=w,!ve.__hasExternalTextures){let O=Math.max(1,w.width>>ge),j=Math.max(1,w.height>>ge);ie===i.TEXTURE_3D||ie===i.TEXTURE_2D_ARRAY?t.texImage3D(ie,ge,te,O,j,w.depth,0,ye,ee,null):t.texImage2D(ie,ge,te,O,j,0,ye,ee,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),me(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,oe,ie,Ue.__webglTexture,0,Ct(w)):(ie===i.TEXTURE_2D||ie>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,oe,ie,Ue.__webglTexture,ge),t.bindFramebuffer(i.FRAMEBUFFER,null)}function at(C,w,X){if(i.bindRenderbuffer(i.RENDERBUFFER,C),w.depthBuffer){let oe=w.depthTexture,ie=oe&&oe.isDepthTexture?oe.type:null,ge=x(w.stencilBuffer,ie),ye=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;me(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ct(w),ge,w.width,w.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ct(w),ge,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,ge,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ye,i.RENDERBUFFER,C)}else{let oe=w.textures;for(let ie=0;ie<oe.length;ie++){let ge=oe[ie],ye=r.convert(ge.format,ge.colorSpace),ee=r.convert(ge.type),te=M(ge.internalFormat,ye,ee,ge.normalized,ge.colorSpace);me(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ct(w),te,w.width,w.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ct(w),te,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,te,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ve(C,w,X){let oe=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ie=n.get(w.depthTexture);ie.__renderTarget=w;let ge=oe?w.depthTexture.image[0]:w.depthTexture.image;(!ie.__webglTexture||ge.width!==w.width||ge.height!==w.height)&&(ge.width=w.width,ge.height=w.height,w.depthTexture.needsUpdate=!0),oe?_e(w.depthTexture,0):Q(w.depthTexture,0);let ye=ie.__webglTexture,ee=Ct(w),te=oe?i.TEXTURE_CUBE_MAP_POSITIVE_X+X:i.TEXTURE_2D,ve=w.depthTexture.format===Ti?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===Mi)me(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ve,te,ye,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,ve,te,ye,0);else if(w.depthTexture.format===Ti)me(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ve,te,ye,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,ve,te,ye,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function dt(C){let w=n.get(C),X=C.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==C.depthTexture){let oe=C.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),oe){let ie=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,oe.removeEventListener("dispose",ie)};oe.addEventListener("dispose",ie),w.__depthDisposeCallback=ie}w.__boundDepthTexture=oe}if(C.depthTexture&&!w.__autoAllocateDepthBuffer)if(X)for(let oe=0;oe<6;oe++)Ve(w.__webglFramebuffer[oe],C,oe);else C.texture.mipmaps.length>0?Ve(w.__webglFramebuffer[0],C,0):Ve(w.__webglFramebuffer,C,0);else if(X){w.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[oe]),w.__webglDepthbuffer[oe]===void 0)w.__webglDepthbuffer[oe]=i.createRenderbuffer(),at(w.__webglDepthbuffer[oe],C,!1);else{let ie=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=w.__webglDepthbuffer[oe];i.bindRenderbuffer(i.RENDERBUFFER,ge),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,ge)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),at(w.__webglDepthbuffer,C,!1);else{let ie=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ge),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,ge)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function xt(C,w,X){let oe=n.get(C);w!==void 0&&be(oe.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&dt(C)}function bt(C){let w=C.texture,X=n.get(C),oe=n.get(w);C.addEventListener("dispose",D),I(C);let ie=C.textures,ge=C.isWebGLCubeRenderTarget===!0,ye=ie.length>1;if(ye||(oe.__webglTexture===void 0&&(oe.__webglTexture=i.createTexture()),oe.__version=w.version,a.memory.textures++),ge){X.__webglFramebuffer=[];for(let ee=0;ee<6;ee++)if(w.mipmaps.length>0){X.__webglFramebuffer[ee]=[];for(let te=0;te<w.mipmaps.length;te++)X.__webglFramebuffer[ee][te]=i.createFramebuffer()}else X.__webglFramebuffer[ee]=i.createFramebuffer()}else{if(w.mipmaps.length>0){X.__webglFramebuffer=[];for(let ee=0;ee<w.mipmaps.length;ee++)X.__webglFramebuffer[ee]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(ye)for(let ee=0,te=ie.length;ee<te;ee++){let ve=n.get(ie[ee]);ve.__webglTexture===void 0&&(ve.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&me(C)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let ee=0;ee<ie.length;ee++){let te=ie[ee];X.__webglColorRenderbuffer[ee]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[ee]);let ve=r.convert(te.format,te.colorSpace),Ue=r.convert(te.type),O=M(te.internalFormat,ve,Ue,te.normalized,te.colorSpace,C.isXRRenderTarget===!0),j=Ct(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,j,O,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ee,i.RENDERBUFFER,X.__webglColorRenderbuffer[ee])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),at(X.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ge){t.bindTexture(i.TEXTURE_CUBE_MAP,oe.__webglTexture),ut(i.TEXTURE_CUBE_MAP,w);for(let ee=0;ee<6;ee++)if(w.mipmaps.length>0)for(let te=0;te<w.mipmaps.length;te++)be(X.__webglFramebuffer[ee][te],C,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,te);else be(X.__webglFramebuffer[ee],C,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0);b(w)?y(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(ye){for(let ee=0,te=ie.length;ee<te;ee++){let ve=ie[ee],Ue=n.get(ve),O=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(O=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(O,Ue.__webglTexture),ut(O,ve),be(X.__webglFramebuffer,C,ve,i.COLOR_ATTACHMENT0+ee,O,0),b(ve)&&y(O)}t.unbindTexture()}else{let ee=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ee=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ee,oe.__webglTexture),ut(ee,w),w.mipmaps.length>0)for(let te=0;te<w.mipmaps.length;te++)be(X.__webglFramebuffer[te],C,w,i.COLOR_ATTACHMENT0,ee,te);else be(X.__webglFramebuffer,C,w,i.COLOR_ATTACHMENT0,ee,0);b(w)?y(ee):w.mipmaps.length>0&&i.texParameteri(ee,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&dt(C)}function H(C){let w=C.textures;for(let X=0,oe=w.length;X<oe;X++){let ie=w[X];if(b(ie)&&ie.mipmapsAutoUpdate===!0){let ge=E(C),ye=n.get(ie).__webglTexture;t.bindTexture(ge,ye),y(ge),t.unbindTexture()}}}let Qt=[];function pt(C){if(C.samples>0){if(me(C)===!1){let w=C.textures,X=C.width,oe=C.height,ie=i.COLOR_BUFFER_BIT,ge=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=n.get(C),ee=w.length>1;if(ee)for(let ve=0;ve<w.length;ve++)t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ye.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let ve=0;ve<w.length;ve++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ie|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ie|=i.STENCIL_BUFFER_BIT)),ee){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ye.__webglColorRenderbuffer[ve]);let Ue=n.get(w[ve]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ue,0)}i.blitFramebuffer(0,0,X,oe,0,0,X,oe,ie,i.NEAREST),c===!0&&(Qt.length=0,Qt.push(i.COLOR_ATTACHMENT0+ve),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Qt.push(ge),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Qt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ee)for(let ve=0;ve<w.length;ve++){t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,ye.__webglColorRenderbuffer[ve]);let Ue=n.get(w[ve]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,Ue,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&c){let w=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function Ct(C){return Math.min(s.maxSamples,C.samples)}function me(C){let w=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Wt(C){let w=a.render.frame;u.get(C)!==w&&(u.set(C,w),C.update())}function Je(C,w){let X=C.colorSpace,oe=C.format,ie=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||X!==ma&&X!==Gi&&(gt.getTransfer(X)===wt?(oe!==zn||ie!==Gn)&&Ee("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ze("WebGLTextures: Unsupported texture color space:",X)),w}function nt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=Ne,this.resetTextureUnits=K,this.getTextureUnits=ne,this.setTextureUnits=ae,this.setTexture2D=Q,this.setTexture2DArray=ue,this.setTexture3D=Pe,this.setTextureCube=_e,this.rebindTextures=xt,this.setupRenderTarget=bt,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=pt,this.setupDepthRenderbuffer=dt,this.setupFrameBufferTexture=be,this.useMultisampledRTT=me,this.dispose=N}function Ux(i,e){function t(n,s=Gi){let r,a=gt.getTransfer(s);if(n===Gn)return i.UNSIGNED_BYTE;if(n===Gc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Vc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===nf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===sf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ef)return i.BYTE;if(n===tf)return i.SHORT;if(n===Pr)return i.UNSIGNED_SHORT;if(n===Hc)return i.INT;if(n===ei)return i.UNSIGNED_INT;if(n===Mn)return i.FLOAT;if(n===Vn)return i.HALF_FLOAT;if(n===rf)return i.ALPHA;if(n===af)return i.RGB;if(n===zn)return i.RGBA;if(n===Mi)return i.DEPTH_COMPONENT;if(n===Ti)return i.DEPTH_STENCIL;if(n===Wc)return i.RED;if(n===$a)return i.RED_INTEGER;if(n===as)return i.RG;if(n===Xc)return i.RG_INTEGER;if(n===qc)return i.RGBA_INTEGER;if(n===Ja||n===Ka||n===Qa||n===ja)if(a===wt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ja)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ja)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ka)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Qa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ja)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Yc||n===Zc||n===$c||n===Jc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Yc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Zc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===$c)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Jc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Kc||n===Qc||n===jc||n===el||n===tl||n===eo||n===nl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Kc||n===Qc)return a===wt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===jc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===el)return r.COMPRESSED_R11_EAC;if(n===tl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===eo)return r.COMPRESSED_RG11_EAC;if(n===nl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===il||n===sl||n===rl||n===al||n===ol||n===cl||n===ll||n===ul||n===hl||n===fl||n===dl||n===pl||n===ml||n===gl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===il)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===sl)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===rl)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===al)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ol)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===cl)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ll)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ul)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===hl)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===fl)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===dl)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===pl)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ml)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===gl)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===xl||n===vl||n===_l)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===xl)return a===wt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===vl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===_l)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===yl||n===Ml||n===to||n===Sl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===yl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ml)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===to)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Sl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Fs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var vT=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_T=`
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

}`,Fp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ea(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Vt({vertexShader:vT,fragmentShader:_T,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new tt(new mn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Op=class extends qn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,f=null,h=null,d=null,p=null,v=typeof XRWebGLBinding<"u",g=new Fp,m={},_=t.getContextAttributes(),b=null,y=null,E=[],M=[],x=new se,T=null,I=null,R=new Jt;R.viewport=new St;let L=new Jt;L.viewport=new St;let D=[R,L],U=new Pc,z=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let Q=E[G];return Q===void 0&&(Q=new or,E[G]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(G){let Q=E[G];return Q===void 0&&(Q=new or,E[G]=Q),Q.getGripSpace()},this.getHand=function(G){let Q=E[G];return Q===void 0&&(Q=new or,E[G]=Q),Q.getHandSpace()};function B(G){let Q=M.indexOf(G.inputSource);if(Q===-1)return;let ue=E[Q];ue!==void 0&&(ue.update(G.inputSource,G.frame,l||a),ue.dispatchEvent({type:G.type,data:G.inputSource}))}function V(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",J);for(let G=0;G<E.length;G++){let Q=M[G];Q!==null&&(M[G]=null,E[G].disconnect(Q))}z=null,N=null,g.reset();for(let G in m)delete m[G];if(e.setRenderTarget(b),d=null,h=null,f=null,s=null,y=null,Ne.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(x.width,x.height,!1),I!==null){let G=I.camera;G.fov=I.fov,G.zoom=I.zoom,G.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,n.isPresenting===!0&&Ee("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){o=G,n.isPresenting===!0&&Ee("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(G){l=G},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",V),s.addEventListener("inputsourceschange",J),_.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ue=null,Pe=null,_e=null;_.depth&&(_e=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ue=_.stencil?Ti:Mi,Pe=_.stencil?Fs:ei);let Ye={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer(Ye),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),y=new nn(h.textureWidth,h.textureHeight,{format:zn,type:Gn,depthTexture:new Ni(h.textureWidth,h.textureHeight,Pe,void 0,void 0,void 0,void 0,void 0,void 0,ue),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let ue={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,ue),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new nn(d.framebufferWidth,d.framebufferHeight,{format:zn,type:Gn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Ne.setContext(s),Ne.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function J(G){for(let Q=0;Q<G.removed.length;Q++){let ue=G.removed[Q],Pe=M.indexOf(ue);Pe>=0&&(M[Pe]=null,E[Pe].disconnect(ue))}for(let Q=0;Q<G.added.length;Q++){let ue=G.added[Q],Pe=M.indexOf(ue);if(Pe===-1){for(let Ye=0;Ye<E.length;Ye++)if(Ye>=M.length){M.push(ue),Pe=Ye;break}else if(M[Ye]===null){M[Ye]=ue,Pe=Ye;break}if(Pe===-1)break}let _e=E[Pe];_e&&_e.connect(ue)}}function W(G,Q){Q===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(Q.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;let Q=G.near,ue=G.far;g.texture!==null&&(g.depthNear>0&&(Q=g.depthNear),g.depthFar>0&&(ue=g.depthFar)),U.near=L.near=R.near=Q,U.far=L.far=R.far=ue,(z!==U.near||N!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),z=U.near,N=U.far),U.layers.mask=G.layers.mask|6,R.layers.mask=U.layers.mask&-5,L.layers.mask=U.layers.mask&-3;let Pe=G.parent,_e=U.cameras;W(U,Pe);for(let Ye=0;Ye<_e.length;Ye++)W(_e[Ye],Pe);U.projectionMatrix.copy(R.projectionMatrix),U.projectionMatrixInverse.copy(R.projectionMatrixInverse),I===null&&G.isPerspectiveCamera&&(I={camera:G,fov:G.fov,zoom:G.zoom}),K(G,U,Pe)};function K(G,Q,ue){ue===null?G.matrix.copy(Q.matrixWorld):(G.matrix.copy(ue.matrixWorld),G.matrix.invert(),G.matrix.multiply(Q.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(Q.projectionMatrix),G.projectionMatrixInverse.copy(Q.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=ir*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(h===null&&d===null))return c},this.setFoveation=function(G){c=G,h!==null&&(h.fixedFoveation=G),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=G)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(U)},this.getCameraTexture=function(G){return m[G]};let ne=null;function ae(G,Q){if(u=Q.getViewerPose(l||a),p=Q,u!==null){let ue=u.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let Pe=!1;ue.length!==U.cameras.length&&(U.cameras.length=0,Pe=!0);for(let $e=0;$e<ue.length;$e++){let ut=ue[$e],_t=null;if(d!==null)_t=d.getViewport(ut);else{let xe=f.getViewSubImage(h,ut);_t=xe.viewport,$e===0&&(e.setRenderTargetTextures(y,xe.colorTexture,xe.depthStencilTexture),e.setRenderTarget(y))}let re=D[$e];re===void 0&&(re=new Jt,re.layers.enable($e),re.viewport=new St,D[$e]=re),re.matrix.fromArray(ut.transform.matrix),re.matrix.decompose(re.position,re.quaternion,re.scale),re.projectionMatrix.fromArray(ut.projectionMatrix),re.projectionMatrixInverse.copy(re.projectionMatrix).invert(),re.viewport.set(_t.x,_t.y,_t.width,_t.height),$e===0&&(U.matrix.copy(re.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Pe===!0&&U.cameras.push(re)}let _e=s.enabledFeatures;if(_e&&_e.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=n.getBinding();let $e=f.getDepthInformation(ue[0]);$e&&$e.isValid&&$e.texture&&g.init($e,s.renderState)}if(_e&&_e.includes("camera-access")&&v){e.state.unbindTexture(),f=n.getBinding();for(let $e=0;$e<ue.length;$e++){let ut=ue[$e].camera;if(ut){let _t=m[ut];_t||(_t=new Ea,m[ut]=_t);let re=f.getCameraImage(ut);_t.sourceTexture=re}}}}for(let ue=0;ue<E.length;ue++){let Pe=M[ue],_e=E[ue];Pe!==null&&_e!==void 0&&_e.update(Pe,Q,l||a)}ne&&ne(G,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),p=null}let Ne=new Ex;Ne.setAnimationLoop(ae),this.setAnimationLoop=function(G){ne=G},this.dispose=function(){}}},yT=new it,Fx=new st;Fx.set(-1,0,0,0,1,0,0,0,1);function MT(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,xp(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,_,b,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),f(g,m)):m.isMeshPhongMaterial?(r(g,m),u(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),h(g,m),m.isMeshPhysicalMaterial&&d(g,m,y)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),v(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?c(g,m,_,b):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===rn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===rn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let _=e.get(m),b=_.envMap,y=_.envMapRotation;b&&(g.envMap.value=b,g.envMapRotation.value.setFromMatrix4(yT.makeRotationFromEuler(y)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Fx),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,_,b){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*_,g.scale.value=b*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function f(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function h(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,_){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===rn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){let _=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ST(i,e,t,n){let s={},r={};function a(_,b){let y=b.program;n.uniformBlockBinding(_,y,s[_.id])}function o(_,b){let y=s[_.id];y===void 0&&(p(_),y=c(_),s[_.id]=y,_.addEventListener("dispose",g));let E=b.program;n.updateUBOMapping(_,E);let M=e.render.frame;r[_.id]!==M&&(l(_),r[_.id]=M)}function c(_){let b=i.createBuffer(),y=_.__size,E=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,y,E),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function l(_){let b=s[_.id],y=_.uniforms,E=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let M=0,x=y.length;M<x;M++){let T=y[M];if(Array.isArray(T))for(let I=0,R=T.length;I<R;I++)u(T[I],M,I,E);else u(T,M,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(_,b,y,E){if(h(_,b,y,E)===!0){let M=_.__offset,x=_.value;if(Array.isArray(x)){let T=0;for(let I=0;I<x.length;I++){let R=x[I],L=v(R,!0);f(R,_.__data,T),T+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,_.__data)}}function f(_,b,y){typeof _=="number"||typeof _=="boolean"?b[y]=_:_.isMatrix3?(b[y]=_.elements[0],b[y+1]=_.elements[1],b[y+2]=_.elements[2],b[y+3]=0,b[y+4]=_.elements[3],b[y+5]=_.elements[4],b[y+6]=_.elements[5],b[y+7]=0,b[y+8]=_.elements[6],b[y+9]=_.elements[7],b[y+10]=_.elements[8],b[y+11]=0):ArrayBuffer.isView(_)?b.set(_.subarray(0,b.length-y),y):_.toArray(b,y)}function h(_,b,y,E){let M=_.value,x=b+"_"+y;if(Array.isArray(M)){E[x]===void 0&&(E[x]=[]);let T=E[x],I=!1;for(let R=0;R<M.length;R++)d(M[R],T,R)===!0&&(I=!0);return I}return d(M,E,x)}function d(_,b,y){if(b[y]===void 0)return typeof _=="number"||typeof _=="boolean"?b[y]=_:ArrayBuffer.isView(_)?b[y]=_.slice():b[y]=_.clone(),!0;{let E=b[y];if(typeof _=="number"||typeof _=="boolean"){if(E!==_)return b[y]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(E.equals(_)===!1)return E.copy(_),!0}}return!1}function p(_){let b=_.uniforms,y=0,E=16;for(let x=0,T=b.length;x<T;x++){let I=Array.isArray(b[x])?b[x]:[b[x]];for(let R=0,L=I.length;R<L;R++){let D=I[R],U=Array.isArray(D.value)?D.value:[D.value],z=Array.isArray(b[x])||Array.isArray(D.value),N=y;for(let V=0,J=U.length;V<J;V++){let W=U[V],K=v(W,z),ne=y%E,ae=ne%K.boundary,Ne=ne+ae;y+=ae,Ne!==0&&E-Ne<K.storage&&(y+=E-Ne),V===0&&(N=y),y+=K.storage}let B=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new B((y-N)/Float32Array.BYTES_PER_ELEMENT),D.__offset=N}}let M=y%E;return M>0&&(y+=E-M),_.__size=y,_.__cache={},this}function v(_,b){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=16,y.storage=48):_.isMatrix4?(y.boundary=16,y.storage=64):_.isTexture?Ee("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(y.boundary=16,y.storage=_.byteLength):Ee("WebGLRenderer: Unsupported uniform value type.",_),b===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function g(_){let b=_.target;b.removeEventListener("dispose",g),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function m(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:m}}var bT=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Vi=null;function TT(){return Vi===null&&(Vi=new Bn(bT,16,16,as,Vn),Vi.name="DFG_LUT",Vi.minFilter=Ot,Vi.magFilter=Ot,Vi.wrapS=On,Vi.wrapT=On,Vi.generateMipmaps=!1,Vi.needsUpdate=!0),Vi}var Rl=class{constructor(e={}){let{canvas:t=fp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:d=Gn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let v=d,g=new Set([qc,Xc,$a]),m=new Set([Gn,ei,Pr,Fs,Gc,Vc]),_=new Uint32Array(4),b=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,M=null,x=[],T=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=jn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,L=!1,D=null,U=null,z=null,N=null;this._outputColorSpace=_n;let B=0,V=0,J=null,W=-1,K=null,ne=new St,ae=new St,Ne=null,G=new he(0),Q=0,ue=t.width,Pe=t.height,_e=1,Ye=null,Ut=null,$e=new St(0,0,ue,Pe),ut=new St(0,0,ue,Pe),_t=!1,re=new Di,xe=new Sa,pe=!1,Le=!1,be=new it,at=new P,Ve=new St,dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},xt=!1;function bt(){return J===null?_e:1}let H=n;function Qt(A,k){return t.getContext(A,k)}let pt,Ct,me,Wt,Je,nt,C,w,X,oe,ie,ge,ye,ee,te,ve,Ue,O,j,ce,de,Te,we;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ot,!1),t.addEventListener("webglcontextrestored",Ge,!1),t.addEventListener("webglcontextcreationerror",Ae,!1),H===null){let k="webgl2";if(H=Qt(k,A),H===null)throw Qt(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Qe()}catch(A){throw t.removeEventListener("webglcontextlost",ot,!1),t.removeEventListener("webglcontextrestored",Ge,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),ze("WebGLRenderer: "+A.message),A}function Qe(){pt=new FS(H),pt.init(),de=new Ux(H,pt),Ct=new ES(H,pt,e,de),me=new gT(H,pt),Ct.reversedDepthBuffer&&h&&me.buffers.depth.setReversed(!0),U=H.createFramebuffer(),z=H.createFramebuffer(),N=H.createFramebuffer(),Wt=new zS(H),Je=new nT,nt=new xT(H,pt,me,Je,Ct,de,Wt),C=new US(R),w=new By(H),Te=new bS(H,w),X=new OS(H,w,Wt,Te),oe=new HS(H,X,w,Te,Wt),O=new kS(H,Ct,nt),te=new wS(Je),ie=new tT(R,C,pt,Ct,Te,te),ge=new MT(R,Je),ye=new sT,ee=new uT(pt),Ue=new SS(R,C,me,oe,p,c),ve=new mT(R,oe,Ct),we=new ST(H,Wt,Ct,me),j=new TS(H,pt,Wt),ce=new BS(H,pt,Wt),Wt.programs=ie.programs,R.capabilities=Ct,R.extensions=pt,R.properties=Je,R.renderLists=ye,R.shadowMap=ve,R.state=me,R.info=Wt}v!==Gn&&(I=new VS(v,t.width,t.height,o,s,r));let le=new Op(R,H);this.xr=le,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let A=pt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=pt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(A){A===void 0||A===_e||(_e=A,this.setSize(ue,Pe,!1))},this.getSize=function(A){return A.set(ue,Pe)},this.setSize=function(A,k,$=!0){if(le.isPresenting){Ee("WebGLRenderer: Can't change size while VR device is presenting.");return}ue=A,Pe=k,t.width=Math.floor(A*_e),t.height=Math.floor(k*_e),$===!0&&(t.style.width=A+"px",t.style.height=k+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,A,k)},this.getDrawingBufferSize=function(A){return A.set(ue*_e,Pe*_e).floor()},this.setDrawingBufferSize=function(A,k,$){ue=A,Pe=k,_e=$,t.width=Math.floor(A*$),t.height=Math.floor(k*$),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,A,k)},this.setEffects=function(A){if(v===Gn){ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let k=0;k<A.length;k++)if(A[k].isOutputPass===!0){Ee("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(ne)},this.getViewport=function(A){return A.copy($e)},this.setViewport=function(A,k,$,q){A.isVector4?$e.set(A.x,A.y,A.z,A.w):$e.set(A,k,$,q),me.viewport(ne.copy($e).multiplyScalar(bt()).round())},this.getScissor=function(A){return A.copy(ut)},this.setScissor=function(A,k,$,q){A.isVector4?ut.set(A.x,A.y,A.z,A.w):ut.set(A,k,$,q),me.scissor(ae.copy(ut).multiplyScalar(bt()).round())},this.getScissorTest=function(){return _t},this.setScissorTest=function(A){me.setScissorTest(_t=A)},this.setOpaqueSort=function(A){Ye=A},this.setTransparentSort=function(A){Ut=A},this.getClearColor=function(A){return A.copy(Ue.getClearColor())},this.setClearColor=function(){Ue.setClearColor(...arguments)},this.getClearAlpha=function(){return Ue.getClearAlpha()},this.setClearAlpha=function(){Ue.setClearAlpha(...arguments)},this.clear=function(A=!0,k=!0,$=!0){let q=0;if(A){let Z=!1;if(J!==null){let Me=J.texture.format;Z=g.has(Me)}if(Z){let Me=J.texture.type,Fe=m.has(Me),Se=Ue.getClearColor(),Ce=Ue.getClearAlpha(),Xe=Se.r,et=Se.g,vt=Se.b;Fe?(_[0]=Xe,_[1]=et,_[2]=vt,_[3]=Ce,H.clearBufferuiv(H.COLOR,0,_)):(b[0]=Xe,b[1]=et,b[2]=vt,b[3]=Ce,H.clearBufferiv(H.COLOR,0,b))}else q|=H.COLOR_BUFFER_BIT}k&&(q|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(q|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&H.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),D=A},this.dispose=function(){t.removeEventListener("webglcontextlost",ot,!1),t.removeEventListener("webglcontextrestored",Ge,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),I!==null&&I.dispose(),Ue.dispose(),ye.dispose(),ee.dispose(),nt.dispose(),Je.dispose(),C.dispose(),oe.dispose(),X.dispose(),Te.dispose(),we.dispose(),ie.dispose(),le.dispose(),le.removeEventListener("sessionstart",vm),le.removeEventListener("sessionend",_m),Hs.stop()};function ot(A){A.preventDefault(),va("WebGLRenderer: Context Lost."),L=!0}function Ge(){va("WebGLRenderer: Context Restored."),L=!1;let A=Wt.autoReset,k=ve.enabled,$=ve.autoUpdate,q=ve.needsUpdate,Z=ve.type;Qe(),Wt.autoReset=A,ve.enabled=k,ve.autoUpdate=$,ve.needsUpdate=q,ve.type=Z}function Ae(A){ze("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function lt(A){let k=A.target;k.removeEventListener("dispose",lt),jt(k)}function jt(A){di(A),Je.remove(A)}function di(A){let k=Je.get(A).programs;k!==void 0&&(k.forEach(function($){ie.releaseProgram($)}),(A.isShaderMaterial||A.isNodeMaterial)&&ie.releaseShaderCache(A))}this.renderBufferDirect=function(A,k,$,q,Z,Me){k===null&&(k=dt);let Fe=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,Se=Fv(A,k,$,q,Z);me.setMaterial(q,Fe);let Ce=$.index,Xe=1;if(q.wireframe===!0){if(Ce=X.getWireframeAttribute($),Ce===void 0)return;Xe=2}let et=$.drawRange,vt=$.attributes.position,ke=et.start*Xe,mt=(et.start+et.count)*Xe;Me!==null&&(ke=Math.max(ke,Me.start*Xe),mt=Math.min(mt,(Me.start+Me.count)*Xe)),Ce!==null?(ke=Math.max(ke,0),mt=Math.min(mt,Ce.count)):vt!=null&&(ke=Math.max(ke,0),mt=Math.min(mt,vt.count));let Xt=mt-ke;if(Xt<0||Xt===1/0)return;Te.setup(Z,q,Se,$,Ce);let Nt,It=j;if(Ce!==null&&(Nt=w.get(Ce),It=ce,It.setIndex(Nt)),Z.isMesh)q.wireframe===!0?(me.setLineWidth(q.wireframeLinewidth*bt()),It.setMode(H.LINES)):It.setMode(H.TRIANGLES);else if(Z.isLine){let An=q.linewidth;An===void 0&&(An=1),me.setLineWidth(An*bt()),Z.isLineSegments?It.setMode(H.LINES):Z.isLineLoop?It.setMode(H.LINE_LOOP):It.setMode(H.LINE_STRIP)}else Z.isPoints?It.setMode(H.POINTS):Z.isSprite&&It.setMode(H.TRIANGLES);if(Z.isBatchedMesh)if(pt.get("WEBGL_multi_draw"))It.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let An=Z._multiDrawStarts,Oe=Z._multiDrawCounts,Un=Z._multiDrawCount,Et=Ce?w.get(Ce).bytesPerElement:1,Gs=Je.get(q).currentProgram.getUniforms();for(let Rn=0;Rn<Un;Rn++)Gs.setValue(H,"_gl_DrawID",Rn),It.render(An[Rn]/Et,Oe[Rn])}else if(Z.isInstancedMesh)It.renderInstances(ke,Xt,Z.count);else if($.isInstancedBufferGeometry){let An=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Oe=Math.min($.instanceCount,An);It.renderInstances(ke,Xt,Oe)}else It.render(ke,Xt)};function xm(A,k,$,q){D!==null&&A.isNodeMaterial&&D.setObject(q,A),pe===!0&&te.setState(A,$,!1),A.transparent===!0&&A.side===gn&&A.forceSinglePass===!1?(A.side=rn,A.needsUpdate=!0,go(A,k,q),A.side=rs,A.needsUpdate=!0,go(A,k,q),A.side=gn):go(A,k,q)}this.compile=function(A,k,$=null){$===null&&($=A),D!==null&&D.renderStart(A,k,$),M=ee.get($),M.init(k),T.push(M),$.traverseVisible(function(Z){Z.isLight&&Z.layers.test(k.layers)&&(M.pushLight(Z),Z.castShadow&&M.pushShadow(Z))}),A!==$&&A.traverseVisible(function(Z){Z.isLight&&Z.layers.test(k.layers)&&(M.pushLight(Z),Z.castShadow&&M.pushShadow(Z))}),M.setupLights(),D!==null&&D.updateLights(M.state.lightsArray),Le=this.localClippingEnabled,pe=te.init(this.clippingPlanes,Le),pe===!0&&te.setGlobalState(this.clippingPlanes,k),D!==null&&ve.render(M.state.shadowsArray,$,k);let q=new Set;return A.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let Me=Z.material;if(Me)if(Array.isArray(Me))for(let Fe=0;Fe<Me.length;Fe++){let Se=Me[Fe];xm(Se,$,k,Z),q.add(Se)}else xm(Me,$,k,Z),q.add(Me)}),M=T.pop(),D!==null&&D.renderEnd(),q},this.compileAsync=function(A,k,$=null){let q=this.compile(A,k,$);return new Promise(Z=>{function Me(){if(q.forEach(function(Fe){let Ce=Je.get(Fe).currentProgram;(Ce===void 0||Ce.isReady())&&q.delete(Fe)}),q.size===0){Z(A);return}setTimeout(Me,10)}pt.get("KHR_parallel_shader_compile")!==null?Me():setTimeout(Me,10)})};let Nf=null;function Nv(A){Nf&&Nf(A)}function vm(){Hs.stop()}function _m(){Hs.start()}let Hs=new Ex;Hs.setAnimationLoop(Nv),typeof self<"u"&&Hs.setContext(self),this.setAnimationLoop=function(A){Nf=A,le.setAnimationLoop(A),A===null?Hs.stop():Hs.start()},le.addEventListener("sessionstart",vm),le.addEventListener("sessionend",_m),this.render=function(A,k){if(k!==void 0&&k.isCamera!==!0){ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;D!==null&&D.renderStart(A,k);let $=le.enabled===!0&&le.isPresenting===!0,q=I!==null&&(J===null||$)&&I.begin(R,J);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(le.cameraAutoUpdate===!0&&le.updateCamera(k),k=le.getCamera()),A.isScene===!0&&A.onBeforeRender(R,A,k,J),M=ee.get(A,T.length),M.init(k),M.state.textureUnits=nt.getTextureUnits(),T.push(M),be.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?xe.setFromArrayCamera(k):re.setFromProjectionMatrix(be,Xn,k.reversedDepth),Le=this.localClippingEnabled,pe=te.init(this.clippingPlanes,Le),E=ye.get(A,x.length),E.init(),x.push(E),this.info.render.frame++,le.enabled===!0&&le.isPresenting===!0){let Fe=R.xr.getDepthSensingMesh();Fe!==null&&Uf(Fe,k,-1/0,R.sortObjects)}Uf(A,k,0,R.sortObjects),E.finish(),D!==null&&D.updateLights(M.state.lightsArray),R.sortObjects===!0&&E.sort(Ye,Ut),xt=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,xt&&Ue.addToRenderList(E,A),this.info.autoReset===!0&&this.info.reset(),pe===!0&&te.beginShadows();let Z=M.state.shadowsArray;if(ve.render(Z,A,k),pe===!0&&te.endShadows(),(q&&I.hasRenderPass())===!1){let Fe=E.opaque,Se=E.transmissive;if(M.setupLights(),k.isArrayCamera){let Ce=k.cameras;if(Se.length>0)for(let Xe=0,et=Ce.length;Xe<et;Xe++){let vt=Ce[Xe];Mm(Fe,Se,A,vt)}xt&&Ue.render(A);for(let Xe=0,et=Ce.length;Xe<et;Xe++){let vt=Ce[Xe];ym(E,A,vt,vt.viewport)}}else Se.length>0&&Mm(Fe,Se,A,k),xt&&Ue.render(A),ym(E,A,k)}J!==null&&V===0&&(nt.updateMultisampleRenderTarget(J),nt.updateRenderTargetMipmap(J)),q&&I.end(R),A.isScene===!0&&A.onAfterRender(R,A,k),Te.resetDefaultState(),W=-1,K=null,T.pop(),T.length>0?(M=T[T.length-1],nt.setTextureUnits(M.state.textureUnits),pe===!0&&te.setGlobalState(R.clippingPlanes,M.state.camera)):M=null,x.pop(),x.length>0?E=x[x.length-1]:E=null,D!==null&&D.renderEnd()};function Uf(A,k,$,q){if(A.visible===!1)return;if(A.layers.test(k.layers)){if(A.isGroup)$=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(k);else if(A.isLight)M.pushLight(A),A.castShadow&&M.pushShadow(A);else if(A.isSprite){let Fe=k.isArrayCamera?xe:re;if(!A.frustumCulled||A.intersectsFrustum(Fe)){q&&Ve.setFromMatrixPosition(A.matrixWorld).applyMatrix4(be);let Se=oe.update(A),Ce=A.material;Ce.visible&&E.push(A,Se,Ce,$,Ve.z,null,k)}}else if(A.isMesh||A.isLine||A.isPoints){let Fe=k.isArrayCamera?xe:re;if(!A.frustumCulled||A.intersectsFrustum(Fe)){let Se=oe.update(A),Ce=A.material;if(q&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ve.copy(A.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),Ve.copy(Se.boundingSphere.center)),Ve.applyMatrix4(A.matrixWorld).applyMatrix4(be)),Array.isArray(Ce)){let Xe=Se.groups;for(let et=0,vt=Xe.length;et<vt;et++){let ke=Xe[et],mt=Ce[ke.materialIndex];mt&&mt.visible&&E.push(A,Se,mt,$,Ve.z,ke,k)}}else Ce.visible&&E.push(A,Se,Ce,$,Ve.z,null,k)}}}let Me=A.children;for(let Fe=0,Se=Me.length;Fe<Se;Fe++)Uf(Me[Fe],k,$,q)}function ym(A,k,$,q){let{opaque:Z,transmissive:Me,transparent:Fe}=A;M.setupLightsView($),pe===!0&&te.setGlobalState(R.clippingPlanes,$),q&&me.viewport(ne.copy(q)),Z.length>0&&kl(Z,k,$),Me.length>0&&kl(Me,k,$),Fe.length>0&&kl(Fe,k,$),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function Mm(A,k,$,q){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[q.id]===void 0){let ke=pt.has("EXT_color_buffer_half_float")||pt.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[q.id]=new nn(1,1,{generateMipmaps:!0,type:ke?Vn:Gn,minFilter:ki,samples:Math.max(4,Ct.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:gt.workingColorSpace})}let Me=M.state.transmissionRenderTarget[q.id],Fe=q.viewport||ne;Me.setSize(Fe.z*R.transmissionResolutionScale,Fe.w*R.transmissionResolutionScale);let Se=R.getRenderTarget(),Ce=R.getActiveCubeFace(),Xe=R.getActiveMipmapLevel();R.setRenderTarget(Me),R.getClearColor(G),Q=R.getClearAlpha(),Q<1&&R.setClearColor(16777215,.5),R.clear(),xt&&Ue.render($);let et=R.toneMapping;R.toneMapping=jn;let vt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),M.setupLightsView(q),pe===!0&&te.setGlobalState(R.clippingPlanes,q),kl(A,$,q),nt.updateMultisampleRenderTarget(Me),nt.updateRenderTargetMipmap(Me),pt.has("WEBGL_multisampled_render_to_texture")===!1){let ke=!1;for(let mt=0,Xt=k.length;mt<Xt;mt++){let Nt=k[mt],{object:It,geometry:An,material:Oe,group:Un}=Nt;if(Oe.side===gn&&It.layers.test(q.layers)){let Et=Oe.side;Oe.side=rn,Oe.needsUpdate=!0,Sm(It,$,q,An,Oe,Un),Oe.side=Et,Oe.needsUpdate=!0,ke=!0}}ke===!0&&(nt.updateMultisampleRenderTarget(Me),nt.updateRenderTargetMipmap(Me))}R.setRenderTarget(Se,Ce,Xe),R.setClearColor(G,Q),vt!==void 0&&(q.viewport=vt),R.toneMapping=et}function kl(A,k,$){let q=k.isScene===!0?k.overrideMaterial:null;for(let Z=0,Me=A.length;Z<Me;Z++){let Fe=A[Z],{object:Se,geometry:Ce,group:Xe}=Fe,et=Fe.material;et.allowOverride===!0&&q!==null&&(et=q),Se.layers.test($.layers)&&Sm(Se,k,$,Ce,et,Xe)}}function Sm(A,k,$,q,Z,Me){D!==null&&Z.isNodeMaterial&&D.setObject(A,Z),A.onBeforeRender(R,k,$,q,Z,Me),A.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),Z.onBeforeRender(R,k,$,q,A,Me),Z.transparent===!0&&Z.side===gn&&Z.forceSinglePass===!1?(Z.side=rn,Z.needsUpdate=!0,R.renderBufferDirect($,k,q,Z,A,Me),Z.side=rs,Z.needsUpdate=!0,R.renderBufferDirect($,k,q,Z,A,Me),Z.side=gn):R.renderBufferDirect($,k,q,Z,A,Me),A.onAfterRender(R,k,$,q,Z,Me)}function bm(A){let k=0;for(let $ of A)$.texture!==null&&k++;return k}function go(A,k,$){k.isScene!==!0&&(k=dt);let q=Je.get(A),Z=M.state.lights,Me=M.state.shadowsArray,Fe=Z.state.version,Se=ie.getParameters(A,Z.state,Me,k,$,M.state.lightProbeGridArray),Ce=ie.getProgramCacheKey(Se),Xe=q.programs;q.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?k.environment:null,q.fog=k.fog;let et=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;q.envMap=C.get(A.envMap||q.environment,et),q.envMapRotation=q.environment!==null&&A.envMap===null?k.environmentRotation:A.envMapRotation,Xe===void 0&&(A.addEventListener("dispose",lt),Xe=new Map,q.programs=Xe,q.programVariants=new Map);let vt=Xe.get(Ce);if(vt!==void 0){if(q.currentProgram===vt&&q.lightsStateVersion===Fe)return Em(A,Se),vt}else Se.uniforms=ie.getUniforms(A),D!==null&&A.isNodeMaterial&&D.build(A,$,Se),A.onBeforeCompile(Se,R),vt=ie.acquireProgram(Se,Ce),Xe.set(Ce,vt),q.uniforms=Se.uniforms;let ke=q.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(ke.clippingPlanes=te.uniform),Em(A,Se),q.needsLights=Bv(A),q.lightsStateVersion=Fe,q.needsLights&&(ke.ambientLightColor.value=Z.state.ambient,ke.sunLights.value=Z.state.sun,ke.sunLightShadows.value=Z.state.sunShadow,ke.directionalLights.value=Z.state.directional,ke.directionalLightShadows.value=Z.state.directionalShadow,ke.spotLights.value=Z.state.spot,ke.spotLightShadows.value=Z.state.spotShadow,ke.rectAreaLights.value=Z.state.rectArea,ke.ltc_1.value=Z.state.rectAreaLTC1,ke.ltc_2.value=Z.state.rectAreaLTC2,ke.pointLights.value=Z.state.point,ke.pointLightShadows.value=Z.state.pointShadow,ke.hemisphereLights.value=Z.state.hemi,ke.sunShadowMatrix.value=Z.state.sunShadowMatrix,ke.sunShadowCascade.value=Z.state.sunShadowCascade,ke.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,ke.spotLightMatrix.value=Z.state.spotLightMatrix,ke.spotLightMap.value=Z.state.spotLightMap,ke.pointShadowMatrix.value=Z.state.pointShadowMatrix),q.numLightProbeGrids=bm(M.state.lightProbeGridArray),q.currentProgram=vt,q.uniformsList=null,vt}function Uv(A,k,$,q,Z){let Me=Je.get(A),Fe=Me.currentProgram.id+","+q+","+Z,Se=Me.programVariants.get(Fe);return Se===void 0?(Se=go(A,k,$),Me.programVariants.set(Fe,Se)):(Me.currentProgram=Se,Me.uniformsList=null,Me.outputColorSpace=q,Me.toneMapping=Z),Se}function Tm(A){if(A.uniformsList===null){let k=A.currentProgram.getUniforms();A.uniformsList=no.seqWithValue(k.seq,A.uniforms)}return A.uniformsList}function Em(A,k){let $=Je.get(A);$.outputColorSpace=k.outputColorSpace,$.batching=k.batching,$.batchingColor=k.batchingColor,$.instancing=k.instancing,$.instancingColor=k.instancingColor,$.instancingMorph=k.instancingMorph,$.skinning=k.skinning,$.morphTargets=k.morphTargets,$.morphNormals=k.morphNormals,$.morphColors=k.morphColors,$.morphTargetsCount=k.morphTargetsCount,$.numClippingPlanes=k.numClippingPlanes,$.numIntersection=k.numClipIntersection,$.vertexAlphas=k.vertexAlphas,$.vertexTangents=k.vertexTangents,$.toneMapping=k.toneMapping}function Fv(A,k,$,q,Z){k.isScene!==!0&&(k=dt),nt.resetTextureUnits();let Me=k.fog,Fe=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?k.environment:null,Se=J===null?R.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:gt.workingColorSpace,Ce=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Xe=C.get(q.envMap||Fe,Ce),et=q.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,vt=!!$.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),ke=!!$.morphAttributes.position,mt=!!$.morphAttributes.normal,Xt=!!$.morphAttributes.color,Nt=jn;q.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Nt=R.toneMapping);let It=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,An=It!==void 0?It.length:0,Oe=Je.get(q),Un=M.state.lights;if(pe===!0&&(Le===!0||A!==K)){let Ft=A===K&&q.id===W;te.setState(q,A,Ft)}let Et=!1,Gs=!1;q.version===Oe.__version?Oe.needsLights&&Oe.lightsStateVersion!==Un.state.version||Z.isBatchedMesh&&Oe.batching===!1||!Z.isBatchedMesh&&Oe.batching===!0||Z.isBatchedMesh&&Oe.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&Oe.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&Oe.instancing===!1||!Z.isInstancedMesh&&Oe.instancing===!0||Z.isSkinnedMesh&&Oe.skinning===!1||!Z.isSkinnedMesh&&Oe.skinning===!0||Z.isInstancedMesh&&Oe.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Oe.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Oe.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Oe.instancingMorph===!1&&Z.morphTexture!==null||Oe.envMap!==Xe||q.fog===!0&&Oe.fog!==Me||Oe.numClippingPlanes!==void 0&&(Oe.numClippingPlanes!==te.numPlanes||Oe.numIntersection!==te.numIntersection)||Oe.vertexAlphas!==et||Oe.vertexTangents!==vt||Oe.morphTargets!==ke||Oe.morphNormals!==mt||Oe.morphColors!==Xt||Oe.morphTargetsCount!==An||Oe.numLightProbeGrids!==bm(M.state.lightProbeGridArray)?Et=!0:(Oe.outputColorSpace!==Se||Oe.toneMapping!==Nt)&&(Gs=!0):(Et=!0,Oe.__version=q.version);let Rn=Oe.currentProgram;(Et===!0||Gs===!0)&&(Rn=Gs===!0?Uv(q,k,Z,Se,Nt):go(q,k,Z),D&&q.isNodeMaterial&&D.onUpdateProgram(q,Rn,Oe));let Hl=!1,hs=!1,Vs=!1,Mt=Rn.getUniforms(),fn=Oe.uniforms;if(me.useProgram(Rn.program)&&(Hl=!0,hs=!0,Vs=!0),q.id!==W&&(W=q.id,hs=!0),Hl||K!==A){me.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Mt.setValue(H,"projectionMatrix",A.projectionMatrix),Mt.setValue(H,"viewMatrix",A.matrixWorldInverse);let on=Mt.map.cameraPosition;on!==void 0&&on.setValue(H,at.setFromMatrixPosition(A.matrixWorld)),Ct.logarithmicDepthBuffer&&Mt.setValue(H,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Mt.setValue(H,"isOrthographic",A.isOrthographicCamera===!0),K!==A&&(K=A,hs=!0,Vs=!0)}if(Oe.needsLights&&(Un.state.sunShadowMap.length>0&&Mt.setValue(H,"sunShadowMap",Un.state.sunShadowMap,nt),Un.state.directionalShadowMap.length>0&&Mt.setValue(H,"directionalShadowMap",Un.state.directionalShadowMap,nt),Un.state.spotShadowMap.length>0&&Mt.setValue(H,"spotShadowMap",Un.state.spotShadowMap,nt),Un.state.pointShadowMap.length>0&&Mt.setValue(H,"pointShadowMap",Un.state.pointShadowMap,nt)),Z.isSkinnedMesh){Mt.setOptional(H,Z,"bindMatrix"),Mt.setOptional(H,Z,"bindMatrixInverse");let Ft=Z.skeleton;Ft&&(Ft.boneTexture===null&&Ft.computeBoneTexture(),Mt.setValue(H,"boneTexture",Ft.boneTexture,nt))}Z.isBatchedMesh&&(Mt.setOptional(H,Z,"batchingTexture"),Mt.setValue(H,"batchingTexture",Z._matricesTexture,nt),Mt.setOptional(H,Z,"batchingIdTexture"),Mt.setValue(H,"batchingIdTexture",Z._indirectTexture,nt),Mt.setOptional(H,Z,"batchingColorTexture"),Z._colorsTexture!==null&&Mt.setValue(H,"batchingColorTexture",Z._colorsTexture,nt));let pi=$.morphAttributes;if((pi.position!==void 0||pi.normal!==void 0||pi.color!==void 0)&&O.update(Z,$,Rn),(hs||Oe.receiveShadow!==Z.receiveShadow)&&(Oe.receiveShadow=Z.receiveShadow,Mt.setValue(H,"receiveShadow",Z.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&k.environment!==null&&(fn.envMapIntensity.value=k.environmentIntensity),fn.dfgLUT!==void 0&&(fn.dfgLUT.value=TT()),hs){if(Mt.setValue(H,"toneMappingExposure",R.toneMappingExposure),Oe.needsLights&&Ov(fn,Vs),Me&&q.fog===!0&&ge.refreshFogUniforms(fn,Me),ge.refreshMaterialUniforms(fn,q,_e,Pe,M.state.transmissionRenderTarget[A.id]),Oe.needsLights&&Oe.numLightProbeGrids>0){let Ft=y,on=0;for(let Ai of M.state.lightProbeGridArray)Ai.texture!==null&&(Ft.textures[on]=Ai.texture,Ft.min[on]=Ai.boundingBox.min,Ft.max[on]=Ai.boundingBox.max,Ft.resolution[on]=Ai.resolution,Ft.intensity[on]=Ai.intensity,on++);for(let Ai in Ft)Ft[Ai].length=on;fn.probesSH.value=Ft.textures,fn.probesMin.value=Ft.min,fn.probesMax.value=Ft.max,fn.probesResolution.value=Ft.resolution,fn.probesIntensity.value=Ft.intensity}no.upload(H,Tm(Oe),fn,nt)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(no.upload(H,Tm(Oe),fn,nt),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Mt.setValue(H,"center",Z.center),Mt.setValue(H,"modelViewMatrix",Z.modelViewMatrix),Mt.setValue(H,"normalMatrix",Z.normalMatrix),Mt.setValue(H,"modelMatrix",Z.matrixWorld),q.uniformsGroups!==void 0){let Ft=q.uniformsGroups;for(let on=0,Ai=Ft.length;on<Ai;on++){let Am=Ft[on];we.update(Am,Rn),we.bind(Am,Rn)}}return Rn}function Ov(A,k){A.ambientLightColor.needsUpdate=k,A.sunLights.needsUpdate=k,A.sunLightShadows.needsUpdate=k,A.directionalLights.needsUpdate=k,A.directionalLightShadows.needsUpdate=k,A.pointLights.needsUpdate=k,A.pointLightShadows.needsUpdate=k,A.spotLights.needsUpdate=k,A.spotLightShadows.needsUpdate=k,A.rectAreaLights.needsUpdate=k,A.hemisphereLights.needsUpdate=k}function Bv(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(A,k,$){let q=Je.get(A);q.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),Je.get(A.texture).__webglTexture=k,Je.get(A.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:$,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,k){let $=Je.get(A);$.__webglFramebuffer=k,$.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(A,k=0,$=0){J=A,B=k,V=$;let q=null,Z=!1,Me=!1;if(A){let Se=Je.get(A);if(Se.__useDefaultFramebuffer!==void 0){me.bindFramebuffer(H.FRAMEBUFFER,Se.__webglFramebuffer),ne.copy(A.viewport),ae.copy(A.scissor),Ne=A.scissorTest,me.viewport(ne),me.scissor(ae),me.setScissorTest(Ne),W=-1;return}else if(Se.__webglFramebuffer===void 0)nt.setupRenderTarget(A);else if(Se.__hasExternalTextures)nt.rebindTextures(A,Je.get(A.texture).__webglTexture,Je.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let et=A.depthTexture;if(Se.__boundDepthTexture!==et){if(et!==null&&Je.has(et)&&(A.width!==et.image.width||A.height!==et.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");nt.setupDepthRenderbuffer(A)}}let Ce=A.texture;(Ce.isData3DTexture||Ce.isDataArrayTexture||Ce.isCompressedArrayTexture)&&(Me=!0);let Xe=Je.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Xe[k])?q=Xe[k][$]:q=Xe[k],Z=!0):A.samples>0&&nt.useMultisampledRTT(A)===!1?q=Je.get(A).__webglMultisampledFramebuffer:Array.isArray(Xe)?q=Xe[$]:q=Xe,ne.copy(A.viewport),ae.copy(A.scissor),Ne=A.scissorTest}else ne.copy($e).multiplyScalar(_e).round(),ae.copy(ut).multiplyScalar(_e).round(),Ne=_t;if($!==0&&(q=U),me.bindFramebuffer(H.FRAMEBUFFER,q)&&me.drawBuffers(A,q),me.viewport(ne),me.scissor(ae),me.setScissorTest(Ne),Z){let Se=Je.get(A.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+k,Se.__webglTexture,$)}else if(Me){let Se=k;for(let Ce=0;Ce<A.textures.length;Ce++){let Xe=Je.get(A.textures[Ce]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Ce,Xe.__webglTexture,$,Se)}}else if(A!==null&&$!==0){let Se=Je.get(A.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Se.__webglTexture,$)}W=-1};function wm(A){let k=Je.get(A);return(k.__readFormat!==A.format||k.__readType!==A.type)&&(k.__readFormat=A.format,k.__readType=A.type,k.__formatReadable=Ct.textureFormatReadable(A.format),k.__typeReadable=Ct.textureTypeReadable(A.type)),k}this.readRenderTargetPixels=function(A,k,$,q,Z,Me,Fe,Se=0){if(!(A&&A.isWebGLRenderTarget)){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=Je.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Fe!==void 0&&(Ce=Ce[Fe]),Array.isArray(Ce)&&(Ce=Ce[0]),Ce){let Xe=me.getBoundFramebuffer(H.READ_FRAMEBUFFER);me.bindFramebuffer(H.READ_FRAMEBUFFER,Ce);try{let et=A.textures[Se],vt=et.format,ke=et.type;A.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Se);let mt=wm(et);if(mt.__formatReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(mt.__typeReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=A.width-q&&$>=0&&$<=A.height-Z&&H.readPixels(k,$,q,Z,de.convert(vt),de.convert(ke),Me)}finally{me.bindFramebuffer(H.READ_FRAMEBUFFER,Xe)}}},this.readRenderTargetPixelsAsync=async function(A,k,$,q,Z,Me,Fe,Se=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=Je.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Fe!==void 0&&(Ce=Ce[Fe]),Array.isArray(Ce)&&(Ce=Ce[0]),Ce)if(k>=0&&k<=A.width-q&&$>=0&&$<=A.height-Z){let Xe=me.getBoundFramebuffer(H.READ_FRAMEBUFFER);me.bindFramebuffer(H.READ_FRAMEBUFFER,Ce);let et=A.textures[Se],vt=et.format,ke=et.type;A.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Se);let mt=wm(et);if(mt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(mt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Xt=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,Xt),H.bufferData(H.PIXEL_PACK_BUFFER,Me.byteLength,H.STREAM_READ),H.readPixels(k,$,q,Z,de.convert(vt),de.convert(ke),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),me.bindFramebuffer(H.READ_FRAMEBUFFER,Xe);let Nt=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await X0(H,Nt,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,Xt),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Me),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(Xt),H.deleteSync(Nt),Me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,k=null,$=0){let q=Math.pow(2,-$),Z=Math.floor(A.image.width*q),Me=Math.floor(A.image.height*q),Fe=k!==null?k.x:0,Se=k!==null?k.y:0;nt.setTexture2D(A,0),me.activeTexture(H.TEXTURE0),H.copyTexSubImage2D(H.TEXTURE_2D,$,0,0,Fe,Se,Z,Me),me.unbindTexture()},this.copyTextureToTexture=function(A,k,$=null,q=null,Z=0,Me=0){let Fe,Se,Ce,Xe,et,vt,ke,mt,Xt,Nt=A.isCompressedTexture?A.mipmaps[Me]:A.image;if($!==null)Fe=$.max.x-$.min.x,Se=$.max.y-$.min.y,Ce=$.isBox3?$.max.z-$.min.z:1,Xe=$.min.x,et=$.min.y,vt=$.isBox3?$.min.z:0;else{let Mt=Math.pow(2,-Z);Fe=Math.floor(A.width*Mt),Se=Math.floor(A.height*Mt),A.isDataArrayTexture?Ce=Nt.depth:A.isData3DTexture?Ce=Math.floor(Nt.depth*Mt):Ce=1,Xe=0,et=0,vt=0}q!==null?(ke=q.x,mt=q.y,Xt=q.z):(ke=0,mt=0,Xt=0);let It=de.convert(k.format),An=de.convert(k.type),Oe;k.isData3DTexture?(nt.setTexture3D(k,0),Oe=H.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(nt.setTexture2DArray(k,0),Oe=H.TEXTURE_2D_ARRAY):(nt.setTexture2D(k,0),Oe=H.TEXTURE_2D),me.activeTexture(H.TEXTURE0),me.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,k.flipY),me.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),me.pixelStorei(H.UNPACK_ALIGNMENT,k.unpackAlignment);let Un=me.getParameter(H.UNPACK_ROW_LENGTH),Et=me.getParameter(H.UNPACK_IMAGE_HEIGHT),Gs=me.getParameter(H.UNPACK_SKIP_PIXELS),Rn=me.getParameter(H.UNPACK_SKIP_ROWS),Hl=me.getParameter(H.UNPACK_SKIP_IMAGES);me.pixelStorei(H.UNPACK_ROW_LENGTH,Nt.width),me.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Nt.height),me.pixelStorei(H.UNPACK_SKIP_PIXELS,Xe),me.pixelStorei(H.UNPACK_SKIP_ROWS,et),me.pixelStorei(H.UNPACK_SKIP_IMAGES,vt);let hs=A.isDataArrayTexture||A.isData3DTexture,Vs=k.isDataArrayTexture||k.isData3DTexture;if(A.isDepthTexture){let Mt=Je.get(A),fn=Je.get(k),pi=Je.get(Mt.__renderTarget),Ft=Je.get(fn.__renderTarget);me.bindFramebuffer(H.READ_FRAMEBUFFER,pi.__webglFramebuffer),me.bindFramebuffer(H.DRAW_FRAMEBUFFER,Ft.__webglFramebuffer);for(let on=0;on<Ce;on++)hs&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Je.get(A).__webglTexture,Z,vt+on),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Je.get(k).__webglTexture,Me,Xt+on)),H.blitFramebuffer(Xe,et,Xe+Fe,et+Se,ke,mt,ke+Fe,mt+Se,H.DEPTH_BUFFER_BIT,H.NEAREST);me.bindFramebuffer(H.READ_FRAMEBUFFER,null),me.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(Z!==0||A.isRenderTargetTexture||Je.has(A)){let Mt=Je.get(A),fn=Je.get(k);me.bindFramebuffer(H.READ_FRAMEBUFFER,z),me.bindFramebuffer(H.DRAW_FRAMEBUFFER,N);for(let pi=0;pi<Ce;pi++)hs?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Mt.__webglTexture,Z,vt+pi):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Mt.__webglTexture,Z),Vs?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,fn.__webglTexture,Me,Xt+pi):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,fn.__webglTexture,Me),Z!==0?H.blitFramebuffer(Xe,et,Xe+Fe,et+Se,ke,mt,ke+Fe,mt+Se,H.COLOR_BUFFER_BIT,H.NEAREST):Vs?H.copyTexSubImage3D(Oe,Me,ke,mt,Xt+pi,Xe,et,Fe,Se):H.copyTexSubImage2D(Oe,Me,ke,mt,Xe,et,Fe,Se);me.bindFramebuffer(H.READ_FRAMEBUFFER,null),me.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Vs?A.isDataTexture||A.isData3DTexture?H.texSubImage3D(Oe,Me,ke,mt,Xt,Fe,Se,Ce,It,An,Nt.data):k.isCompressedArrayTexture?H.compressedTexSubImage3D(Oe,Me,ke,mt,Xt,Nt.width,Nt.height,Ce,It,Nt.data):H.texSubImage3D(Oe,Me,ke,mt,Xt,Fe,Se,Ce,It,An,Nt):A.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Me,ke,mt,Fe,Se,It,An,Nt.data):A.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Me,ke,mt,Nt.width,Nt.height,It,Nt.data):H.texSubImage2D(H.TEXTURE_2D,Me,ke,mt,Fe,Se,It,An,Nt);me.pixelStorei(H.UNPACK_ROW_LENGTH,Un),me.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Et),me.pixelStorei(H.UNPACK_SKIP_PIXELS,Gs),me.pixelStorei(H.UNPACK_SKIP_ROWS,Rn),me.pixelStorei(H.UNPACK_SKIP_IMAGES,Hl),Me===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&H.generateMipmap(Oe),me.unbindTexture()},this.initRenderTarget=function(A){Je.get(A).__webglFramebuffer===void 0&&nt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?nt.setTextureCube(A,0):A.isData3DTexture?nt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?nt.setTexture2DArray(A,0):nt.setTexture2D(A,0),me.unbindTexture()},this.resetState=function(){B=0,V=0,J=null,me.reset(),Te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=gt._getDrawingBufferColorSpace(e),t.unpackColorSpace=gt._getUnpackColorSpace()}};var Ox={notte0:33.68421,notte1:33.68421,tempesta:28.65672,boss:25.94595,alba:30};var wT=i=>440*2**((i-69)/12),yf=class{constructor(){this.on=!0;try{this.on=localStorage.getItem("sunser3d-audio")!=="0"}catch{}this.forza=0,this.cicli=Ox,this.file={},this.buf={},this.su=[],this.att=null}sblocca(){if(this.c){this.c.state==="suspended"&&this.c.resume();return}let e=window.AudioContext||window.webkitAudioContext;if(e&&(this.monta(new e),this.c.resume?.(),this.att&&this.att!=="intro")){let t=this.att;this.att=null,this.brano(t)}}monta(e){this.c=e;let t=this.m=e.createGain();t.gain.value=this.on?1.25:0;let n=e.createDynamicsCompressor();n.threshold.value=-16,n.ratio.value=5,n.release.value=.18,t.connect(n),n.connect(e.destination),this.fx=e.createGain(),this.fx.gain.value=1.5,this.fx.connect(t),this.mu=e.createGain(),this.mu.gain.value=.62,this.mu.connect(t);let s=e.sampleRate*1.3|0,r=e.createBuffer(2,s,e.sampleRate);for(let y=0;y<2;y++){let E=r.getChannelData(y);for(let M=0;M<s;M++)E[M]=(Math.random()*2-1)*(1-M/s)**3.2}let a=this.rv=e.createConvolver();a.buffer=r;let o=e.createGain();o.gain.value=.22,a.connect(o),o.connect(t);let c=e.sampleRate*2,l=this.nb=e.createBuffer(1,c,e.sampleRate),u=l.getChannelData(0);for(let y=0;y<c;y++)u[y]=Math.random()*2-1;let f=e.createBufferSource();f.buffer=l,f.loop=!0;let h=e.createBiquadFilter();h.type="bandpass",h.frequency.value=2600,h.Q.value=.35,this.pg=e.createGain(),this.pg.gain.value=.05,f.connect(h),h.connect(this.pg),this.pg.connect(t),f.start();let d=e.createBufferSource();d.buffer=l,d.loop=!0,d.playbackRate.value=.5;let p=this.wf=e.createBiquadFilter();p.type="bandpass",p.frequency.value=380,p.Q.value=1.6,this.wg=e.createGain(),this.wg.gain.value=0,d.connect(p),p.connect(this.wg),this.wg.connect(t),d.start();let v=e.createOscillator(),g=e.createGain();v.frequency.value=.23,g.gain.value=190,v.connect(g),g.connect(p.frequency),v.start();let m=e.createOscillator(),_=e.createOscillator();m.type="sawtooth",m.frequency.value=98,_.type="sine",_.frequency.value=196.6;let b=this.hf=e.createBiquadFilter();b.type="lowpass",b.frequency.value=420,this.hg=e.createGain(),this.hg.gain.value=0,m.connect(b),_.connect(b),b.connect(this.hg),this.hg.connect(t),m.start(),_.start()}attiva(e){this.on=e;try{localStorage.setItem("sunser3d-audio",e?"1":"0")}catch{}this.c&&this.m.gain.setTargetAtTime(e?1.25:0,this.c.currentTime,.04)}sospendi(e){this.c&&(e?this.c.suspend():this.c.resume())}pioggia(e){this.c&&this.pg.gain.setTargetAtTime(e,this.c.currentTime,.8)}vento(e){this.c&&this.wg.gain.setTargetAtTime(e,this.c.currentTime,.7)}faro(e,t){if(!this.c)return;let n=this.c.currentTime;this.hg.gain.setTargetAtTime(e*.055,n,.05),this.hf.frequency.setTargetAtTime(260+700*e*t,n,.06)}nota(e,t,n,s,r="triangle",a=2400,o=this.mu,c=.004){let l=this.c,u=l.createOscillator(),f=l.createGain(),h=l.createBiquadFilter();u.type=r,u.frequency.value=wT(t),h.type="lowpass",h.frequency.setValueAtTime(a,e),h.frequency.exponentialRampToValueAtTime(Math.max(120,a*.25),e+n),f.gain.setValueAtTime(0,e),f.gain.linearRampToValueAtTime(s,e+c),f.gain.exponentialRampToValueAtTime(6e-4,e+n),u.connect(h),h.connect(f),f.connect(o),f.connect(this.rv),u.start(e),u.stop(e+n+.03)}soffio(e,t,n,s,r=1,a="bandpass",o=s,c=this.fx,l=.003){let u=this.c,f=u.createBufferSource(),h=u.createBiquadFilter(),d=u.createGain();f.buffer=this.nb,f.loop=!0,h.type=a,h.Q.value=r,h.frequency.setValueAtTime(s,e),h.frequency.exponentialRampToValueAtTime(Math.max(30,o),e+t),d.gain.setValueAtTime(0,e),d.gain.linearRampToValueAtTime(n,e+l),d.gain.exponentialRampToValueAtTime(6e-4,e+t),f.connect(h),h.connect(d),d.connect(c),c===this.fx&&d.connect(this.rv),f.start(e,Math.random()*1.5),f.stop(e+t+.03)}scivola(e,t,n,s,r,a="sine",o=0){let c=this.c,l=c.createOscillator(),u=c.createGain();if(l.type=a,l.frequency.setValueAtTime(t,e),l.frequency.exponentialRampToValueAtTime(n,e+s),o){let f=c.createOscillator(),h=c.createGain();f.frequency.value=o,h.gain.value=t*.07,f.connect(h),h.connect(l.frequency),f.start(e),f.stop(e+s)}u.gain.setValueAtTime(0,e),u.gain.linearRampToValueAtTime(r,e+.01),u.gain.setValueAtTime(r,e+s*.6),u.gain.exponentialRampToValueAtTime(6e-4,e+s),l.connect(u),u.connect(this.fx),u.connect(this.rv),l.start(e),l.stop(e+s+.03)}suona(e,t=1){if(!this.c||this.c.state!=="running"&&!this.off)return;let n=this.c.currentTime+.005,s=this;({tuono(){s.soffio(n,.12,.5*t,1800,.5,"lowpass",500),s.soffio(n+.05,2.6,.95*t,240,.4,"lowpass",45,s.fx,.03),s.soffio(n+.5,1.8,.4*t,130,.4,"lowpass",40,s.fx,.2)},sbam(){s.soffio(n,.07,.7,900,.7),s.nota(n,45,.22,.8,"triangle",900,s.fx),s.soffio(n+.012,.16,.4,2600,1.5),s.nota(n+.01,81,.12,.12,"square",3e3,s.fx)},serranda(){for(let r=0;r<5;r++)s.soffio(n+r*.019,.03,.22,1500+r*160,2)},parata(){s.nota(n,88,.5,.34,"triangle",7e3,s.fx),s.nota(n+.05,95,.7,.3,"sine",8e3,s.fx),s.soffio(n,.1,.6,1700,1),s.scivola(n+.02,300,1300,.2,.12,"triangle")},urlo(){let r=560*t*(.9+Math.random()*.25);s.scivola(n,r,r*1.7,.13,.13,"triangle",0),s.scivola(n+.12,r*1.7,r*.6,.34,.12,"triangle",11)},moneta(){s.nota(n,83+(t|0),.09,.16,"square",5e3,s.fx),s.nota(n+.06,88+(t|0),.26,.16,"square",5e3,s.fx)},vetro(){s.soffio(n,.09,.6,4200,.8,"highpass");for(let r=0;r<8;r++)s.nota(n+.02+Math.random()*.24,92+Math.random()*18,.14,.09,"sine",9e3,s.fx)},scava(){s.soffio(n,.22,.3*t,240,.9,"lowpass",110,s.fx,.04),s.soffio(n+.05,.08,.12*t,900,1)},toc(){s.nota(n,62,.12,.7,"triangle",1500,s.fx),s.scivola(n,520,170,.16,.4,"triangle"),s.soffio(n,.05,.5,800,1),s.nota(n+.09,86,.25,.12,"sine",7e3,s.fx)},fischio(){s.scivola(n,1500,2500,.13,.16,"sine"),s.scivola(n+.17,1700,2900,.26,.18,"sine",9)},scasso(){s.soffio(n,.05,.24,620+Math.random()*300,3),s.nota(n,52+Math.random()*3,.06,.13,"square",900,s.fx)},lancio(){s.soffio(n,.32,.3,500,1.2,"bandpass",1500,s.fx,.08)},lampo(){s.soffio(n,.5,.8,5200,.4,"highpass",900),s.scivola(n,1700,160,.55,.22,"sawtooth"),s.nota(n,40,.8,.8,"sine",900,s.fx)},klang(){s.soffio(n,.05,.9,700,.8),s.nota(n,38,.7,.9,"square",480,s.fx),s.nota(n,57,1.2,.24,"triangle",3e3,s.fx),s.nota(n+.004,64.4,1.4,.17,"triangle",4e3,s.fx),s.scivola(n+.04,70,196,.7,.18,"sawtooth")},clic(){s.soffio(n,.04,.55,900,1.2),s.nota(n,43,.16,.5,"triangle",500,s.fx)},scarico(){s.scivola(n,220,55,.5,.2,"sawtooth"),s.soffio(n+.1,.3,.24,3e3,1,"highpass")},vuoto(){s.nota(n,50,.08,.2,"square",700,s.fx)},scelta(){[72,76,79,84].forEach((r,a)=>s.nota(n+a*.055,r,.4,.2,"triangle",6e3,s.fx))},montaggio(){for(let r=0;r<4;r++)s.soffio(n+r*.1,.05,.45,1300+r*220,1.6);[67,74,79,86].forEach((r,a)=>s.nota(n+.42+a*.045,r,.7,.17,"triangle",7e3,s.fx))},passo(){s.soffio(n,.09,.5*t,160,.8,"lowpass",60),s.nota(n,28,.2,.6*t,"sine",300,s.fx)},perso(){[64,60,57,52].forEach((r,a)=>s.nota(n+a*.17,r,.4,.24,"triangle",1800,s.fx))},vinto(){[60,64,67,72,76,79,84].forEach((r,a)=>s.nota(n+a*.09,r,.9,.24,"triangle",6e3,s.fx)),[60,64,67,72].forEach(r=>s.nota(n+.75,r,2.2,.16,"sawtooth",2200,s.fx,.03))},ruggito(){s.scivola(n,150,62,.9,.4,"sawtooth",17),s.soffio(n,.8,.4,380,.7,"lowpass",120,s.fx,.05)},stordito(){[84,88,84,88,84].forEach((r,a)=>s.nota(n+a*.09,r,.08,.07,"sine",6e3,s.fx))},scossa(){for(let r=0;r<9;r++){let a=n+Math.random()*.55;s.soffio(a,.03+Math.random()*.06,.5*t,2600+Math.random()*3500,1.2,"bandpass",900)}s.nota(n,38,.6,.3*t,"sawtooth",900,s.fx),s.nota(n+.01,38.2,.6,.3*t,"sawtooth",1100,s.fx)},scoppio(){s.soffio(n,1.5,1,900,.5,"lowpass",50),s.nota(n,30,1.3,.95,"sine",220,s.fx),s.soffio(n,.12,.9,3e3,.6)},frusta(){s.soffio(n,.24,.6,700,2.2,"bandpass",4200,s.fx,.14),s.soffio(n+.22,.05,.8,5200,.8,"highpass")},gelo(){for(let r=0;r<12;r++)s.nota(n+r*.09+Math.random()*.05,88+Math.random()*14,.5,.06,"sine",9e3,s.fx);s.soffio(n,1.8,.18,5200,2,"bandpass",7800,s.fx,.6)},energia(){s.scivola(n,110,440,1.1,.14,"sawtooth"),[62,69,74,78,81].forEach((r,a)=>s.nota(n+.15+a*.13,r,.7,.13,"triangle",6e3,s.fx))},martello(){s.soffio(n,.16,1,420,.6,"lowpass",90),s.nota(n,33,.5,.95,"triangle",420,s.fx),s.nota(n+.005,69.3,.6,.16,"square",2600,s.fx)},scivolone(){s.scivola(n,900,260,.42,.13,"sine",0),s.soffio(n+.4,.14,.5,300,.8,"lowpass",90)},uccelli(){for(let r=0;r<9;r++){let a=n+r*.3+Math.random()*.2;s.scivola(a,2300+Math.random()*900,3300+Math.random()*700,.08,.035),s.scivola(a+.1,3100,2400,.07,.03)}}})[e]?.()}prepara(e,t){this.base=e;for(let n of t)this.file[n]??=fetch(e+n+".m4a").then(s=>s.ok?s.arrayBuffer():Promise.reject(s.status)).then(s=>{let r=window.OfflineAudioContext||window.webkitOfflineAudioContext;return new Promise((a,o)=>new r(2,1,44100).decodeAudioData(s,a,o))}).then(s=>this.buf[n]=s).catch(s=>console.warn("musica",n,s))}avviaBuf(e,t,n){let s=this.c,r=s.createBufferSource(),a=s.createGain();return r.buffer=this.buf[e],a.gain.value=0,r.connect(a),a.connect(this.mu),n?(r.loop=!0,r.loopStart=.5,r.loopEnd=.5+this.cicli[e],r.start(t,.5)):r.start(t),{n:e,s:r,g:a,t0:t}}brano(e,t=1.1,n=0){this.att!==e&&(this.att=e,this.c&&this.mettiBrano(e,t,n))}async mettiBrano(e,t,n){let s=e==="notte"?["notte0","notte1"]:e?[e]:[];if(s.length&&(this.prepara(this.base,s),await Promise.all(s.map(a=>this.file[a])),this.att!==e||s.some(a=>!this.buf[a])))return;let r=this.c.currentTime+.03+n;for(let a of this.su)a.g.gain.cancelScheduledValues(r),a.g.gain.setTargetAtTime(0,r,t/3.5),a.s.stop(r+t*2);this.su=s.map(a=>this.avviaBuf(a,r,!0)),this.su.forEach((a,o)=>a.g.gain.setTargetAtTime(o?this.liv(this.forza):1,r,n?.02:t/4))}liv(e){return[0,.45,.75,1][Math.max(0,Math.min(3,Math.round(e)))]}tensione(e){if(this.forza===e)return;this.forza=e;let t=this.su[1];t&&this.c&&t.g.gain.setTargetAtTime(this.liv(e),this.c.currentTime,.9)}intro(){if(this.att="intro",!this.c||!this.buf.intro||this.c.state!=="running")return!1;let e=this.avviaBuf("intro",this.c.currentTime+.05,!1);return e.g.gain.value=1,this.su=[e],this.t0=e.t0,!0}orologio(){return this.c&&this.t0!=null?this.c.currentTime-this.t0-(this.c.outputLatency||0):null}abbassa(e,t=.3){this.c&&this.mu.gain.setTargetAtTime(.62*e,this.c.currentTime,t)}};var Bp=`float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<3;i++){s+=a*vn(p);p=p*2.03+17.1;a*=.5;}return s;}`,Bx=()=>new Vt({side:rn,depthWrite:!1,fog:!1,uniforms:{t:{value:0},alba:{value:0},lampo:{value:0},caldo:{value:0},velo:{value:0}},vertexShader:"varying vec3 d;void main(){d=normalize(position);vec4 q=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position=q.xyww;gl_Position.z=q.w*.99999;}",fragmentShader:`varying vec3 d;uniform float t,alba,lampo,caldo,velo;${Bp}
 void main(){vec3 v=normalize(d);float y=max(v.y,0.);
 vec3 n=mix(vec3(.055,.125,.23),vec3(.008,.017,.055),pow(min(1.,y*1.9),.65));
 vec3 g=mix(vec3(1.5,.52,.16),vec3(1.15,.50,.38),smoothstep(0.,.15,y));g=mix(g,vec3(.16,.34,.74),smoothstep(.08,.5,y));
 n=mix(n,mix(vec3(.30,.13,.07),vec3(.05,.022,.035),pow(min(1.,y*1.7),.6)),caldo*.85);vec3 c=mix(n,g,alba);
 vec2 sp=v.xy/(abs(v.z)+.25)*46.;vec2 id=floor(sp);float s=h21(id);vec2 o=fract(sp)-.5-(vec2(h21(id+3.),h21(id+7.))-.5)*.6;
 c+=(1.-alba)*step(.955,s)*smoothstep(.09,.0,length(o))*(.5+.5*sin(t*2.+s*90.))*vec3(.8,.9,1.)*smoothstep(.02,.25,y);
 vec3 md=normalize(vec3(-.40,.46,-1.));float m=distance(v,md);
 float disc=smoothstep(.066,.0635,m);float cr=fbm((v.xy-md.xy)*34.);
 c+=(1.-alba)*(disc*mix(vec3(1.55,1.5,1.32),vec3(1.9,.85,.42),caldo)*(.72+.45*cr)+vec3(.30,.42,.62)*.34*exp(-m*7.)+vec3(.8,.85,.9)*.22*exp(-m*26.));
 vec3 sd=normalize(vec3(-.55,.17,-1.));float sm=distance(v,sd);c+=alba*(smoothstep(.058,.05,sm)*vec3(5.,3.6,1.9)+vec3(1.5,.62,.2)*.9*exp(-sm*3.4));
 vec2 q=v.xz/(y+.13);float cl=smoothstep(.45,.95,fbm(q*.62+vec2(t*.012,t*.005))+.16*fbm(q*2.1-t*.01));
 vec3 cc=mix(vec3(.05,.085,.15)+vec3(.24,.30,.40)*.5*exp(-m*3.2),vec3(1.3,.62,.46),alba);cc+=lampo*vec3(.75,.82,1.15)*(.5+cl);
 c=mix(c,cc,cl*smoothstep(.0,.12,y)*mix(.86,.42,alba));c+=lampo*.25*vec3(.5,.6,1.);c=mix(c,vec3(.075,.12,.19)+lampo*vec3(.35,.42,.6),velo*(1.-.55*y)*(1.-alba)*.9);
 gl_FragColor=vec4(c,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`}),zx=i=>{let e=new We,t=new Float32Array(i*6),n=new Float32Array(i*2);for(let a=0;a<i;a++){let o=Math.random()*34-17,c=Math.random()*15,l=Math.random()*24-6;for(let u=0;u<2;u++)t.set([o,c,l],a*6+u*3),n[a*2+u]=u}e.setAttribute("position",new je(t,3)),e.setAttribute("e",new je(n,1));let s=new Vt({transparent:!0,depthWrite:!1,blending:li,fog:!1,uniforms:{t:{value:0},k:{value:1},L:{value:new P},D:{value:new P(0,0,-1)},ca:{value:.99},fa:{value:0},v:{value:.3}},vertexShader:`attribute float e;uniform float t,ca,fa,k,v;uniform vec3 L,D;varying float a;void main(){vec3 p=position;float w=15.+fract(p.x*7.3)*5.;p.y=mod(p.y-t*w,15.);float sl=.05+.42*v;p.x+=(p.y-5.)*sl;p.y+=e*(.55+.22*v);p.x+=e*(.55+.22*v)*sl;
 vec3 q=p-L;float c=dot(normalize(q),D);float b=smoothstep(ca-.004,ca+.004,c)*fa;a=(.085+b*1.0)*k*(1.-e*.7);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:"varying float a;void main(){gl_FragColor=vec4(vec3(.72,.86,1.)*a,1.);}"}),r=new kn(e,s);return r.frustumCulled=!1,r},kx=i=>{let e=new We,t=new Float32Array(i*3);for(let r=0;r<i;r++)t.set([Math.random()*22-11,Math.random(),Math.random()*13],r*3);e.setAttribute("position",new je(t,3));let n=new Vt({transparent:!0,depthWrite:!1,blending:li,uniforms:{t:{value:0},k:{value:1},px:{value:600}},vertexShader:"uniform float t,px;varying float a;void main(){float s=position.y;float c=t*2.6+s*19.;float i=floor(c);a=fract(c);vec3 p=vec3(position.x+sin(i*12.9+s*40.)*3.,.05,position.z+cos(i*7.7+s*31.)*2.);vec4 mv=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;gl_PointSize=px*(.05+.13*a)/-mv.z;}",fragmentShader:"varying float a;uniform float k;void main(){vec2 q=gl_PointCoord*2.-1.;q.y*=2.4;float d=length(q);float r=smoothstep(.75,.9,d)*smoothstep(1.,.92,d);gl_FragColor=vec4(vec3(.6,.75,.95)*r*(1.-a)*.34*k,1.);}"}),s=new ai(e,n);return s.frustumCulled=!1,s},Hx=()=>{let i=new mn(2,1,6,20),e=new Vt({transparent:!0,depthWrite:!1,side:gn,blending:li,fog:!1,uniforms:{t:{value:0},k:{value:0},c:{value:new he(1,.8,.46)},r0:{value:.4},r1:{value:2},A:{value:new P},B:{value:new P}},vertexShader:"uniform float r0,r1;uniform vec3 A,B;varying float u,s,L;void main(){u=position.y+.5;s=position.x;vec3 p=mix(A,B,u),d=normalize(B-A);vec3 w=normalize(cross(d,cameraPosition-p));L=length(B-A);p+=w*s*mix(r0,r1,u);vec4 v=viewMatrix*vec4(p,1.);v.z+=.35*u;gl_Position=projectionMatrix*v;}",fragmentShader:`uniform float t,k;uniform vec3 c;varying float u,s,L;${Bp}void main(){float e=1.-s*s;float a=e*e*(1.-.45*u)*smoothstep(1.,.80,u)*smoothstep(0.,.03,u);float w=fbm(vec2(s*2.6+3.,u*L*.5-t*.9))*.8+fbm(vec2(s*7.,u*L*.25-t*.4))*.5;a*=.45+.85*w;gl_FragColor=vec4(c*a*k*.52,1.);}`}),t=new tt(i,e);return t.frustumCulled=!1,t},AT="varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",Mf=class{constructor(e){this.r=e;let t=new mn(2,2);this.cam=new ss(-1,1,1,-1,0,1),this.s=new Li,this.q=new tt(t),this.q.frustumCulled=!1,this.s.add(this.q);let n=(s,r)=>new Vt({depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:r,vertexShader:AT,fragmentShader:s});this.giu=n("varying vec2 u;uniform sampler2D a;uniform vec2 p;uniform float s;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(i<2?-1.:1.,(i==0||i==2)?-1.:1.);c+=min(texture2D(a,u+o*p).rgb,vec3(24.));}c*=.25;float l=max(c.r,max(c.g,c.b));c*=s>0.?smoothstep(s,s*2.4,l):1.;gl_FragColor=vec4(c,1.);}",{a:{value:null},p:{value:new se},s:{value:0}}),this.sf=n("varying vec2 u;uniform sampler2D a;uniform vec2 d;void main(){vec3 c=texture2D(a,u).rgb*.227;c+=(texture2D(a,u+d*1.385).rgb+texture2D(a,u-d*1.385).rgb)*.316;c+=(texture2D(a,u+d*3.231).rgb+texture2D(a,u-d*3.231).rgb)*.0703;gl_FragColor=vec4(c,1.);}",{a:{value:null},d:{value:new se}}),this.fin=n(`varying vec2 u;uniform sampler2D a,b1,b2,b3;uniform float t,vg,fl,ab,cal;uniform vec2 w;${Bp}
   vec3 RRT(vec3 v){vec3 a=v*(v+.0245786)-.000090537;vec3 b=v*(.983729*v+.4329510)+.238081;return a/b;}
   vec3 aces(vec3 c){const mat3 A=mat3(vec3(.59719,.07600,.02840),vec3(.35458,.90834,.13383),vec3(.04823,.01566,.83777));const mat3 B=mat3(vec3(1.60475,-.10208,-.00327),vec3(-.53108,1.10813,-.07276),vec3(-.07367,-.00605,1.07602));c*=1./.6;return clamp(B*RRT(A*c),0.,1.);}
   void main(){vec2 q=u-.5,o=u;float hz=cal*smoothstep(.8,.25,o.y);o.x+=hz*(sin(o.y*70.+t*5.)*.0011+sin(o.y*31.-t*3.3)*.0012);vec3 c=texture2D(a,o).rgb;if(ab>0.){c.r=texture2D(a,u+q*ab).r;c.b=texture2D(a,u-q*ab).b;}
   c+=texture2D(b1,u).rgb*.42+texture2D(b2,u).rgb*.40+texture2D(b3,u).rgb*.34;c+=fl;c*=1.12*mix(vec3(1.),vec3(1.16,1.0,.82),cal);c=aces(c);
   float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,1.12);c=mix(c,c*c*(3.-2.*c),.22);
   c*=1.-vg*dot(q*vec2(1.,1.1),q*vec2(1.,1.1))*1.35;c=mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c));c+=(h21(u*w+fract(t)*91.)-.5)*.022;gl_FragColor=vec4(c,1.);}`,{a:{value:null},b1:{value:null},b2:{value:null},b3:{value:null},t:{value:0},vg:{value:1},fl:{value:0},ab:{value:0},cal:{value:0},w:{value:new se}})}misura(e,t,n){this.libera();let s={type:Vn,depthBuffer:!1};this.A=new nn(e,t,{type:Vn,samples:n}),this.L=[4,8,16].map(r=>{let a=[Math.max(2,e/r|0),Math.max(2,t/r|0)];return[new nn(...a,s),new nn(...a,s)]}),this.w=e,this.h=t}libera(){this.A?.dispose(),this.L?.forEach(e=>e.forEach(t=>t.dispose())),this.A=null}p(e,t){this.q.material=e,this.r.setRenderTarget(t),this.r.render(this.s,this.cam)}disegna(e,t,n=null){let s=this.r;s.setRenderTarget(this.A),s.clear(),s.render(e,t);let r=this.A.texture,a=this.w,o=this.h;this.L.forEach(([l,u],f)=>{this.giu.uniforms.a.value=r,this.giu.uniforms.p.value.set((f?.5:1)/a,(f?.5:1)/o),this.giu.uniforms.s.value=f?0:.85,this.p(this.giu,l),this.sf.uniforms.a.value=l.texture,this.sf.uniforms.d.value.set(1/l.width,0),this.p(this.sf,u),this.sf.uniforms.a.value=u.texture,this.sf.uniforms.d.value.set(0,1/l.height),this.p(this.sf,l),r=l.texture,a=l.width,o=l.height});let c=this.fin.uniforms;c.a.value=this.A.texture,c.b1.value=this.L[0][0].texture,c.b2.value=this.L[1][0].texture,c.b3.value=this.L[2][0].texture,c.w.value.set(this.w,this.h),this.p(this.fin,n)}};var Y=(i,e,t)=>new P(i,e,t),ht=(i,e,t)=>i+(e-i)*t,Fr=(i,e,t)=>(t=Math.min(1,Math.max(0,(t-i)/(e-i))),t*t*(3-2*t)),qe=(i,e)=>i+Math.random()*(e-i),Wi=i=>i[Math.random()*i.length|0],Gx,Ur,Hp,zp={};async function Vx(i,e){let t=await fetch(i);if(!t.ok)throw new Error("modelli "+t.status);let n=await t.arrayBuffer();e?.(.6);let s=new Uint8Array(n,0,2);s[0]===31&&s[1]===139&&(n=await new Response(new Blob([n]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());let r=new DataView(n).getUint32(0,!0);Hp=JSON.parse(new TextDecoder().decode(new Uint8Array(n,4,r))),Ur=n,Gx=4+r,e?.(.8)}var RT=new Uint16Array(256).map((i,e)=>Math.round((e/255)**2.2*65535));function Gp(i){if(zp[i])return zp[i];let e=Hp.g[i],t=Gx+e.o,n=d=>d+3&-4,s=e.v*3,r=new Uint16Array(Ur,t,s);t+=n(s*2);let a=new Int8Array(Ur,t,s).slice();t+=n(s);let o=new Uint8Array(Ur,t,s);t+=n(s);let c;e.s&&(c=new Uint8Array(Ur,t,s),t+=n(s));let l=e.v<65536?new Uint16Array(Ur,t,e.i).slice():new Uint32Array(Ur,t,e.i).slice(),u=new Float32Array(s),f=new Uint16Array(s);for(let d=0;d<s;d++){let p=d%3;u[d]=e.lo[p]+r[d]/65535*(e.hi[p]-e.lo[p]),f[d]=RT[o[d]]}let h=new We;if(h.setAttribute("position",new je(u,3)),h.setAttribute("normal",new je(a,3,!0)),h.setAttribute("color",new je(f,3,!0)),c){let d=new Uint8Array(e.v*4),p=new Uint8Array(e.v*4);for(let v=0;v<e.v;v++)d[v*4]=c[v*3],d[v*4+1]=c[v*3+1],p[v*4]=c[v*3+2],p[v*4+1]=255-c[v*3+2];h.setAttribute("skinIndex",new je(d,4)),h.setAttribute("skinWeight",new je(p,4,!0))}return h.setIndex(new je(l,1)),h.computeBoundingSphere(),zp[i]=h}var os={neve:{value:0},vento:{value:.3},t:{value:0}},bf={v:{value:[Y(0,2.5,1.5),Y(-6.35,3.2,1.5),Y(6.35,3.2,1.5)]},k:{value:1}};function ao(i,e=1){i.uniforms.nevica=os.neve,i.uniforms.lampP=bf.v,i.uniforms.lampK=bf.k,i.vertexShader=`uniform vec3 lampP[3];uniform float lampK;varying float vLume,vSu;
`+i.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
  {vec3 lp=(modelMatrix*vec4(transformed,1.)).xyz,ln=normalize(mat3(modelMatrix)*objectNormal);vSu=ln.y+.10*sin(lp.x*3.1+lp.z*2.3)*sin(lp.z*4.7-lp.x*1.3);vLume=0.;for(int i=0;i<3;i++){vec3 q=lampP[i]-lp;float d=max(length(q),.25);float R=i==0?8.:9.;float w=clamp(1.-pow(d/R,4.),0.,1.);vLume+=max(0.,dot(ln,q/d)*.88+.12)*pow(d,-1.7)*w*w*(i==0?13.:15.);}vLume*=lampK*.318;}`),i.fragmentShader=`uniform float nevica;varying float vLume,vSu;
`+i.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.70,.80,.95),`+e.toFixed(2)+"*smoothstep(1.02-nevica*.72,1.12-nevica*.5,vSu)*min(1.,nevica*3.));").replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.456,.133)*vLume;`)}var xn=(i={})=>{let e=new Sn({vertexColors:!0,roughness:.82,metalness:0,...i});return e.onBeforeCompile=t=>ao(t),e},Rt=(i,e)=>new tt(Gp(i),e);function Sf(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let s=new ba(n);return s.colorSpace=_n,s.anisotropy=4,s}var kp=1.5,Cl=1.66,oo=1.3;function Wx(i){let e=new Li,t={sc:e};e.fog=new cr(924723,.0135),t.cielo=new tt(new ns(150,40,24),Bx()),t.cielo.renderOrder=1,t.cielo.frustumCulled=!1,e.add(t.cielo);{let m=new Li,_=new tt(new ns(20,24,16),new Vt({side:rn,vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 d;void main(){vec3 v=normalize(d);vec3 c=mix(vec3(.10,.17,.30),vec3(.02,.04,.10),max(0.,v.y));c=mix(c,vec3(.03,.045,.035),step(v.y,0.));c+=vec3(2.4,2.6,3.)*smoothstep(.985,.995,dot(v,normalize(vec3(-.4,.5,.8))));c+=vec3(2.2,1.3,.55)*smoothstep(.96,1.,dot(v,normalize(vec3(.2,.1,-1.))));gl_FragColor=vec4(c,1.);}"}));m.add(_);let b=new Dr(i);e.environment=b.fromScene(m,.03).texture,e.environmentIntensity=.55}t.luna=new Ls(10337535,1.55),t.luna.position.set(-11,17,13),t.luna.castShadow=!0;let n=t.luna.shadow;n.mapSize.set(2048,2048),n.camera.left=-15,n.camera.right=15,n.camera.top=15,n.camera.bottom=-12,n.camera.near=1,n.camera.far=50,n.bias=-6e-4,n.normalBias=.05,n.radius=3,e.add(t.luna,t.luna.target),t.emi=new Sr(5601208,2503199,.62),e.add(t.emi),t.controluce=new Ls(8368383,.3),t.controluce.position.set(-10,9,-15),e.add(t.controluce),t.bagnato={value:1};let s=xn({roughness:.86});s.onBeforeCompile=m=>{ao(m),m.uniforms.bagnato=t.bagnato,m.vertexShader=`varying vec3 wq;
`+m.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
wq=position;`),m.fragmentShader=`varying vec3 wq;uniform float bagnato;
`+m.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
roughnessFactor=mix(roughnessFactor,.46,bagnato*(1.-smoothstep(7.,9.5,abs(wq.x)))*step(-1.,wq.z)*smoothstep(.55,.95,inverseTransformDirection(normal,viewMatrix).y));diffuseColor.rgb*=1.-.22*bagnato;`)},t.scena=Rt("scena",s),t.scena.castShadow=t.scena.receiveShadow=!0,e.add(t.scena);let r=new Sn({vertexColors:!0,roughness:.9});r.onBeforeCompile=m=>{ao(m),m.uniforms.vento=os.vento,m.uniforms.tv=os.t,m.vertexShader=`uniform float vento,tv;
`+m.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
{float a=pow(max(0.,position.y-.4),1.35)*.055*vento;transformed.x-=a*(.75+.55*sin(tv*2.3+position.x*.5)+.28*sin(tv*6.1+position.z*1.7+position.x));transformed.z+=a*.3*sin(tv*1.9+position.x*.8);transformed.y+=.05*vento*sin(tv*9.+position.x*5.+position.z*4.)*step(1.5,position.y);}`)},t.alberi=Rt("alberi",r),t.alberi.castShadow=t.alberi.receiveShadow=!0,t.alberi.frustumCulled=!1,e.add(t.alberi);let a=new Sn({color:1915420,roughness:.95});a.onBeforeCompile=m=>ao(m);let o=new tt(new mn(260,200),a);o.rotation.x=-Math.PI/2,o.position.set(0,-.14,-20),o.receiveShadow=!1,e.add(o),t.colline=Rt("colline",new Bt({vertexColors:!0})),t.colline.material.color.setScalar(.62),e.add(t.colline);{let m=new We;m.setAttribute("position",new Ie(Hp.luci.flat(),3)),t.paese=new ai(m,new Es({color:new he(3.2,1.9,.7),size:.42,fog:!1})),e.add(t.paese)}t.mLamp=new Bt({color:new he(5,2.9,1.1)});let c=(m,_,b,y)=>{let E=new tt(new oi(.13*y,.09*y,.32*y,6),t.mLamp);E.position.set(m,_,b),e.add(E)};c(-6.35,3.29,1.2,1),c(6.35,3.29,1.2,1),c(-1.18,2.27,.22,.62),c(1.18,2.27,.22,.62),t.mAlone=new bs({map:Sf(128,128,m=>{let _=m.createRadialGradient(64,64,2,64,64,63);_.addColorStop(0,"rgba(255,205,130,1)"),_.addColorStop(.25,"rgba(255,170,80,.42)"),_.addColorStop(1,"rgba(255,140,50,0)"),m.fillStyle=_,m.fillRect(0,0,128,128)}),transparent:!0,depthWrite:!1,blending:li}),t.aloni=new Yt;for(let[m,_,b,y]of[[-6.35,3.3,1.35,3],[6.35,3.3,1.35,3],[-1.18,2.27,.4,1.7],[1.18,2.27,.4,1.7]]){let E=new ur(t.mAlone);E.position.set(m,_,b),E.scale.setScalar(y),t.aloni.add(E)}e.add(t.aloni);let l=Sf(256,280,(m,_,b)=>{let y=m.createLinearGradient(0,0,0,b);y.addColorStop(0,"#ffdf9e"),y.addColorStop(.6,"#ffb95c"),y.addColorStop(1,"#d97a2b"),m.fillStyle=y,m.fillRect(0,0,_,b);let E=m.createRadialGradient(_*.5,b*.22,4,_*.5,b*.22,_*.5);E.addColorStop(0,"rgba(255,255,230,.95)"),E.addColorStop(1,"rgba(255,230,160,0)"),m.fillStyle=E,m.fillRect(0,0,_,b),m.fillStyle="#a65a25",m.fillRect(_*.32,b*.4,_*.36,b*.24),m.fillStyle="#e8c98d",m.fillRect(_*.35,b*.43,_*.3,b*.18),m.fillStyle="#7f9d62",m.beginPath(),m.arc(_*.46,b*.6,18,Math.PI,0),m.fill(),m.fillStyle="#8b4a20",m.fillRect(0,b*.8,_,b*.2);for(let M of[0,1]){m.save(),M&&(m.translate(_,0),m.scale(-1,1)),m.fillStyle="rgba(196,72,48,.92)",m.beginPath(),m.moveTo(0,0),m.lineTo(_*.36,0),m.quadraticCurveTo(_*.3,b*.42,_*.1,b*.58),m.quadraticCurveTo(_*.17,b*.8,_*.15,b),m.lineTo(0,b),m.fill(),m.strokeStyle="rgba(90,20,14,.35)",m.lineWidth=5;for(let x=1;x<4;x++)m.beginPath(),m.moveTo(_*.085*x,0),m.quadraticCurveTo(_*.07*x,b*.4,_*.03*x,b*.6),m.stroke();m.restore()}});t.tCrepe=Sf(256,280,(m,_,b)=>{m.strokeStyle="rgba(235,248,255,.95)";for(let y=0;y<13;y++){let E=y/13*6.28,M=_*.55,x=b*.42;m.lineWidth=3,m.beginPath(),m.moveTo(M,x);for(let T=0;T<6;T++)E+=Math.sin(y*7+T*3)*.35,M+=Math.cos(E)*30,x+=Math.sin(E)*30,m.lineTo(M,x);m.stroke()}m.lineWidth=2;for(let y of[26,58]){m.beginPath();for(let E=0;E<=14;E++){let M=E/14*6.28,x=y*(1+.18*Math.sin(E*5));m[E?"lineTo":"moveTo"](_*.55+Math.cos(M)*x,b*.42+Math.sin(M)*x)}m.stroke()}});let u=new Fi({color:10274024,roughness:.06,metalness:0,transparent:!0,opacity:.17,envMapIntensity:3}),f=xn(),h=xn({roughness:.38,metalness:.25}),d=xn({roughness:.55}),p=m=>(m.traverse(_=>{_.isMesh&&(_.castShadow=_.receiveShadow=!0)}),m);t.ap=[["gl",-2.35,1.72],["gr",2.35,1.72],["ul",-2.35,4.42],["ur",2.35,4.42],["porta",0,1.48]].map(([m,_,b],y)=>{let E=new Yt,M={id:m,i:y,g:E,p:Y(_,b,0),porta:m==="porta",alto:b>3,s:0};return E.position.set(_,b,0),e.add(E),M.luce=new tt(new mn(M.porta?1.4:kp,M.porta?2.4:Cl),new Bt({map:M.porta?null:l,color:M.porta?new he(1.5,.8,.3):16777215})),M.luce.position.z=-.41,M.k=M.kt=oo,M.base=M.luce.material.color.clone(),E.add(M.luce),M.porta?(M.perno=new Yt,M.perno.position.set(-.68,-1.18,-.12),M.v0=p(Rt("porta_base",f)),M.v1=p(Rt("porta_top",h)),M.v1.visible=!1,M.perno.add(M.v0,M.v1),E.add(M.perno)):(M.v0=p(Rt("fin_base",f)),M.v1=p(Rt("fin_top",h)),M.v1.visible=!1,M.v0.position.z=M.v1.position.z=-.2,E.add(M.v0,M.v1),M.vetro=new tt(new mn(kp-.1,Cl-.1),u),M.vetro.position.z=-.2,E.add(M.vetro),M.crepe=new tt(new mn(kp-.1,Cl-.1),new Bt({map:t.tCrepe,transparent:!0,opacity:0,depthWrite:!1})),M.crepe.position.z=-.185,E.add(M.crepe),M.telo=p(Rt("tapparella",d)),M.telo.position.set(0,Cl/2+.02,-.03),M.telo.scale.y=.03,E.add(M.telo),M.c0=p(Rt("cassonetto",f)),M.c1=p(Rt("cassonetto_top",h)),M.c1.visible=!1,M.c0.position.set(0,Cl/2+.1,.13),M.c1.position.copy(M.c0.position),E.add(M.c0,M.c1),M.alto||(M.grata=p(Rt("inferriata",h)),M.grata.visible=!1,E.add(M.grata))),M}),t.occhio=new tt(new mr(.44,28),new Bt({color:new he(1.5,.85,.36)})),t.occhio.position.set(0,4.5,.045),e.add(t.occhio),t.pannelli=p(Rt("pannelli",xn({roughness:.16,metalness:.35,envMapIntensity:2.2}))),t.pannelli.position.set(-.6,7.24,-.83),t.pannelli.rotation.x=-Math.atan2(3.47,2.8),t.pannelli.visible=!1,e.add(t.pannelli),t.batteria=p(Rt("batteria",xn({roughness:.35}))),t.batteria.position.set(1.12,1.05,.02),t.batteria.visible=!1,t.led=[];for(let m=0;m<4;m++){let _=new tt(new Yn(.055,.15,.01),new Bt({color:new he(.6,3,.4)}));_.position.set(-.12+m*.08,.12,.246),t.batteria.add(_),t.led.push(_)}e.add(t.batteria),t.cancelli=[-1,1].map(m=>{let _=p(Rt("cancello",h));return _.position.set(m*7.4,0,3.5),_.visible=!1,e.add(_),_});let v=new Sn({color:791584,roughness:.04,metalness:0,transparent:!0,opacity:.62,envMapIntensity:2.6,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2});t.mAcqua=v,v.onBeforeCompile=m=>{m.uniforms.t=t.cielo.material.uniforms.t,m.vertexShader=`varying vec3 wp;
`+m.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
wp=(modelMatrix*vec4(position,1.)).xyz;`),m.fragmentShader=`uniform float t;varying vec3 wp;
`+m.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
normal=normalize(normal+.035*vec3(sin(wp.x*9.+wp.z*5.+t*5.)+sin(wp.z*15.-wp.x*7.-t*6.),sin(wp.z*11.+wp.x*6.+t*4.)+sin(wp.x*17.-wp.z*8.-t*7.),0.));`)};for(let[m,_,b,y]of[[-3.6,4.7,1.25,.6],[3.1,6.3,1.5,.62],[-1.6,8.4,1.1,.5],[5.2,3.6,.9,.42],[-5.8,6.6,1.2,.55],[1.7,3.2,.6,.3]]){let E=new Ui;for(let x=0;x<=30;x++){let T=x/30*6.283,I=1+.16*Math.sin(T*3+m)+.1*Math.sin(T*5+_);E[x?"lineTo":"moveTo"](Math.cos(T)*b*I,Math.sin(T)*y*I)}let M=new tt(new _r(E),v);M.rotation.x=-Math.PI/2,M.position.set(m,.034,_),M.receiveShadow=!0,e.add(M)}t.pioggia=zx(2600),t.spruzzi=kx(260),e.add(t.pioggia,t.spruzzi);let g=t.faro=new Yt;g.g=new Yt,t.mFaro=xn({roughness:.42,metalness:.15}),g.testa=new Yt,g.testa.add(Rt("faro_testa",t.mFaro)),t.mVetro=new Bt({color:1118481,side:gn}),g.testa.add(Rt("faro_vetro",t.mVetro)),g.add(g.testa,Rt("faro_base",t.mFaro)),e.add(g),t.spot=new Er(16772802,0,60,.13,.45,.9),t.spot.castShadow=!0,t.spot.shadow.mapSize.set(1024,1024),t.spot.shadow.camera.near=2.5,t.spot.shadow.bias=-.0012,t.spot.shadow.normalBias=.03,t.spot.shadow.radius=2.5,e.add(t.spot,t.spot.target),t.cono=Hx(),e.add(t.cono),t.tOmbra=Sf(64,64,m=>{let _=m.createRadialGradient(32,32,2,32,32,31);_.addColorStop(0,"rgba(0,0,0,.75)"),_.addColorStop(1,"rgba(0,0,0,0)"),m.fillStyle=_,m.fillRect(0,0,64,64)}),t.mOmbra=new Bt({map:t.tOmbra,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3}),t.gOmbra=new mn(1,1).rotateX(-Math.PI/2);{let _=new We,b=new Float32Array(420*3),y=new Float32Array(420*4),E=new Float32Array(420);_.setAttribute("position",new je(b,3)),_.setAttribute("c",new je(y,4)),_.setAttribute("s",new je(E,1));let M=new Vt({transparent:!0,depthWrite:!1,blending:Oc,blendSrc:Bc,blendDst:Xa,uniforms:{px:{value:700}},vertexShader:"attribute vec4 c;attribute float s;uniform float px;varying vec4 k;varying float f;void main(){k=c;f=step(9.5,s);float z=s-10.*f;vec4 mv=viewMatrix*vec4(position,1.);gl_Position=projectionMatrix*mv;gl_PointSize=max(0.,z*px/-mv.z);}",fragmentShader:"varying vec4 k;varying float f;void main(){vec2 q=gl_PointCoord*2.-1.;float d=length(q);float a=smoothstep(1.,.2,d);if(f>.5){float st=max(0.,1.-abs(q.x)*3.2)*max(0.,1.-abs(q.y))+max(0.,1.-abs(q.y)*3.2)*max(0.,1.-abs(q.x));a=min(1.,st*1.6);gl_FragColor=vec4(k.rgb*a*k.a,0.);}else gl_FragColor=vec4(k.rgb,1.)*a*k.a;}"}),x=new ai(_,M);x.frustumCulled=!1,x.renderOrder=5,e.add(x);let T=[],I=0;for(let R=0;R<420;R++)T.push({t:0});t.part=x,t.sbuffo=(R,L,D={})=>{for(let U=0;U<L;U++){let z=T[I=(I+1)%420],N=D.v??2;Object.assign(z,{x:R.x+qe(-1,1)*(D.r??.2),y:R.y+qe(-1,1)*(D.r??.2),z:R.z+qe(-1,1)*(D.r??.2),vx:qe(-1,1)*N+(D.vx||0),vy:qe(-.4,1)*N+(D.vy||0),vz:qe(-1,1)*N+(D.vz||0),g:D.g??0,a:D.a??2,t:0,d:qe(.6,1.2)*(D.d??.7),s:qe(.6,1.3)*(D.s??.3),c:D.c?Wi(D.c):[.7,.72,.75],l:!!D.luce,o:D.o??.6,cr:D.cr??1.6})}},t.aggPart=R=>{for(let L=0;L<420;L++){let D=T[L];if(!D.d){E[L]=0;continue}D.t+=R;let U=D.t/D.d;if(U>=1){D.d=0,E[L]=0;continue}let z=Math.exp(-D.a*R);D.vx*=z,D.vz*=z,D.vy=D.vy*z-D.g*R,D.x+=D.vx*R,D.y+=D.vy*R,D.z+=D.vz*R,D.y<.05&&D.g&&(D.y=.05,D.vy*=-.4),b.set([D.x,D.y,D.z],L*3),y.set([...D.c,(1-U)*(D.l?1:D.o)],L*4),E[L]=(D.l?10:0)+D.s*(D.l?1-U*.6:1+U*D.cr)}_.attributes.position.needsUpdate=_.attributes.c.needsUpdate=_.attributes.s.needsUpdate=!0}}return t}var CT={demolitore:1.5,ladro:1,corridore:.82,talpa:1.2,scalatore:.92,re:1.42},Xx={},Vp,IT=()=>{if(Vp)return Vp;let i=Vp=new vr(.62,2),e=i.attributes.position,t=new Float32Array(e.count*3);for(let n=0;n<e.count;n++){let s=e.getX(n),r=e.getY(n),a=e.getZ(n),o=1+.16*Math.sin(s*9+1)*Math.sin(a*8+2)+.1*Math.sin(r*13+s*5);e.setXYZ(n,s*o,Math.max(-.1,r*.62*o),a*o);let c=.75+.5*Math.abs(Math.sin(s*23+a*17+r*9));t.set([.36*c,.215*c,.11*c],n*3)}return i.setAttribute("color",new je(t,3)),i.computeVertexNormals(),i};function lo(i,e){let t=Xx[i]?.pop();if(t)return t.g.visible=!0,t.reset(),t;let n=CT[i],s=.235*n+.055,r=.125*n,a={root:[0,0,0],hips:[0,.42,0],chest:[0,.72,0],head:[0,1,0],armL:[s,.84,0],foreL:[s+.045,.65,0],armR:[-s,.84,0],foreR:[-s-.045,.65,0],legL:[r,.42,0],shinL:[r,.24,0],legR:[-r,.42,0],shinR:[-r,.24,0],eyes:[0,1.365,.3],mouth:[0,1.115,.29],sack:[0,1,-.3],brow:[0,1.495,.315]},o={hips:"root",chest:"hips",head:"chest",armL:"chest",foreL:"armL",armR:"chest",foreR:"armR",legL:"hips",shinL:"legL",legR:"hips",shinR:"legR",eyes:"head",mouth:"head",sack:"chest",brow:"head"},c={},l=[];for(let g in a){let m=c[g]=new Ts;l.push(m);let _=o[g];_&&(m.position.set(...a[g].map((b,y)=>b-a[_][y])),c[_].add(m))}let u=xn({roughness:.72}),f={luce:{value:0},colpo:{value:0}};u.onBeforeCompile=g=>{ao(g,0),Object.assign(g.uniforms,f),g.fragmentShader=`uniform float luce,colpo;
`+g.fragmentShader.replace("#include <opaque_fragment>",`float rim=pow(1.-saturate(dot(normal,normalize(vViewPosition))),2.6);outgoingLight+=rim*(vec3(.20,.34,.62)*.75+vec3(1.,.8,.45)*luce*.5)*(.35+diffuseColor.rgb);outgoingLight=mix(outgoingLight,vec3(3.2),colpo);
#include <opaque_fragment>`)};let h=new hr(Gp(i==="talpa"?"lanciatore":i),u);h.frustumCulled=!1,h.castShadow=h.receiveShadow=!0,h.add(c.root),h.updateMatrixWorld(!0),h.bind(new fr(l));let d=new Yt;d.add(h);let p=new tt(e.gOmbra,e.mOmbra);p.renderOrder=1,e.sc.add(d,p),d.rotation.order="YXZ";let v={tipo:i,g:d,k:h,b:c,u:f,om:p,p:null,ry:0,sq:1,reset(){this.fase=Math.random()*6,this.p=null,this.sq=1,f.luce.value=f.colpo.value=0,d.scale.setScalar(this.taglia=i==="re"?2.05:i==="demolitore"?1.72:i==="talpa"?1.12:1),d.rotation.set(0,0,0),this.piede&&(this.piede.visible=!1),p.visible=!0,this.occ&&(this.occ.visible=!0),this.cor&&(this.cor.visible=!0),this.mazza&&(this.mazza.visible=!0,this.masc.rotation.x=0),c.sack.visible=!0},via(){d.visible=p.visible=!1,this.terra&&(this.terra.visible=!1),(Xx[i]??=[]).push(this)},arnese(g){this.piede||(this.piede=Rt("piedeporco",new Sn({vertexColors:!0,roughness:.4,metalness:.4})),this.piede.position.set(-.005,-.225,.03),this.piede.rotation.x=1.35,c.foreR.add(this.piede)),this.piede.visible=g},mucchio(g){this.terra||(this.terra=new tt(IT(),xn({roughness:1,flatShading:!0})),this.terra.castShadow=this.terra.receiveShadow=!0,e.sc.add(this.terra)),this.terra.visible=g},bottino(g){this.bot||(this.bot=Rt("refurtiva",xn({roughness:.6})),this.bot.position.set(0,-.32,-.36),this.bot.scale.setScalar(.95),this.bot.castShadow=!0,c.chest.add(this.bot)),this.bot.visible=g}};return i==="re"&&(v.occ=Rt("occhiali",new Fi({vertexColors:!0,roughness:.08,clearcoat:1,envMapIntensity:3})),v.occ.position.y=-1,c.head.add(v.occ),v.cor=Rt("corona",new Sn({vertexColors:!0,roughness:.22,metalness:.75,envMapIntensity:3})),v.cor.position.set(0,.62,-.02),v.cor.rotation.x=-.08,v.cor.castShadow=!0,c.head.add(v.cor)),i==="demolitore"&&(v.masc=Rt("maschera",new Fi({vertexColors:!0,roughness:.35,metalness:.4,envMapIntensity:2})),v.masc.position.set(0,.33,0),v.masc.castShadow=!0,c.head.add(v.masc),v.mazza=Rt("mazza",xn({roughness:.45,metalness:.3})),v.mazza.position.set(0,-.25,.06),v.mazza.rotation.x=1.5,v.mazza.castShadow=!0,c.foreR.add(v.mazza),v.occ=v.masc),v.reset(),v}var vn=()=>({y:0,rx:0,rz:0,hx:0,cx:0,cy:0,cz:0,kx:0,ky:0,kz:0,ax:0,az:.12,ex:-.25,bx:0,bz:.12,fx:-.25,lx:0,sx:0,mx:0,tx:0,oc:1,bo:.5,br:0,sk:0}),{sin:zt,cos:Or,abs:co,PI:qE,max:$n,min:qx}=Math,PT={furtivo(i,e){let t=vn(),n=zt(i),s=Or(i);return t.y=.035*co(n)-.05,t.cx=.34,t.kx=-.26,t.ky=.35*zt(i*.31),t.lx=-.75*$n(0,n)+.3*qx(0,n)*-1*.9,t.lx=n>0?-.95*n:-.55*n,t.sx=n>0?1.25*n:.1,t.mx=n<0?.95*n:-(-.55*n)*1,t.mx=n<0?.95*n:.55*n,t.tx=n<0?-1.25*n:.1,t.ax=-.95-.18*s,t.ex=-1.35,t.az=.3,t.bx=-.95+.18*s,t.fx=-1.35,t.bz=.3,t.cz=.07*s,t.br=.1,t.sk=.12*s,t},corsa(i){let e=vn(),t=zt(i);return e.y=.1*co(Or(i)),e.cx=.42,e.kx=-.3,e.lx=-1.15*t,e.sx=.35+.95*$n(0,-t),e.mx=1.15*t,e.tx=.35+.95*$n(0,t),e.ax=1.1*t,e.ex=-1.5,e.bx=-1.1*t,e.fx=-1.5,e.cy=.22*t,e.sk=.2*t,e},panico(i){let e=vn(),t=zt(i);return e.y=.13*co(Or(i)),e.cx=-.05,e.kx=-.12,e.kz=.15*t,e.lx=-1.2*t,e.sx=.4+1.1*$n(0,-t),e.mx=1.2*t,e.tx=.4+1.1*$n(0,t),e.az=2.55+.28*zt(i*1.6),e.bz=2.55+.28*Or(i*1.6),e.ex=e.fx=-.35,e.oc=1.42,e.bo=2.6,e.br=-.8,e.sk=.3*t,e},scassa(i){let e=vn(),t=zt(i),n=$n(0,t);return e.cx=.3+.1*t,e.kx=-.15,e.kz=.13*zt(i*.5),e.lx=-.35,e.sx=.35,e.mx=.4,e.tx=.12,e.ax=-1.35-.28*n,e.ex=-.55,e.bx=-1.35-.28*n,e.fx=-.55+.3*n,e.az=.05,e.bz=.05,e.cz=.05*t,e.br=.55,e.bo=.35,e.y=-.03+.02*t,e},sale(i){let e=vn(),t=zt(i);return e.ax=-2.55+.4*t,e.bx=-2.55-.4*t,e.ex=e.fx=-.45,e.lx=-.85+.5*t,e.sx=1.15-.4*t,e.mx=-.85-.5*t,e.tx=1.15+.4*t,e.az=.22,e.bz=.22,e.cz=.1*t,e.kx=-.45,e},abbaglia(i){let e=vn(),t=zt(i*2.2);return e.cx=-.22,e.kx=.12,e.ky=.12*zt(i),e.ax=-2.05,e.az=-.12,e.ex=-1.15,e.bx=-1.85,e.bz=.02,e.fx=-1.25,e.lx=-.25+.12*t,e.sx=.35,e.mx=.25-.12*t,e.tx=.25,e.oc=1.3,e.bo=1.9,e.br=-.75,e.cz=.05*t,e},stordito(i){let e=vn();return e.cz=.16*zt(i*1.3),e.cx=.12*Or(i*1.3),e.kz=.3*zt(i*1.3+.6),e.kx=.12,e.ax=.1,e.bx=.1,e.az=.3,e.bz=.3,e.lx=-.1,e.mx=.1,e.oc=.62,e.bo=1.3,e.br=-.4,e},carica(i,e=1){let t=vn();return t.cx=-.3*e,t.cy=-.45*e,t.bx=.75*e-.2,t.bz=.55,t.fx=-1.75*e,t.ax=-1.25,t.ex=-.2,t.az=.1,t.lx=-.5*e,t.sx=.35*e,t.mx=.4*e,t.tx=.1,t.kx=-.1,t.br=.6,t},lancia(){let i=vn();return i.cx=.55,i.cy=.55,i.bx=-1.75,i.bz=.05,i.fx=-.1,i.ax=.7,i.ex=-.6,i.lx=-.65,i.sx=.45,i.mx=.55,i.tx=.2,i.bo=1.6,i.br=.5,i},fermo(i){let e=vn(),t=zt(i*.5);return e.y=-.01+.008*t,e.cx=.02*t,e.ky=.4*zt(i*.21),e.az=.2,e.bz=.2,e.ex=e.fx=-.4,e},sfida(i){let e=vn(),t=zt(i*.8);return e.az=.75,e.ex=-1.9,e.ax=.35,e.bz=.75,e.fx=-1.9,e.bx=.35,e.cx=-.14+.05*t,e.kx=.02+.1*t,e.kz=.06*t,e.lx=-.12,e.mx=.12,e.br=.55,e.bo=1+1.2*$n(0,zt(i*2.4)),e.y=.01*t,e},marcia(i){let e=vn(),t=zt(i),n=Or(i);return e.y=.05*co(n),e.cx=-.1,e.cz=.09*t,e.lx=-.85*$n(0,t)+.35*$n(0,-t),e.sx=.9*$n(0,t),e.mx=-.85*$n(0,-t)+.35*$n(0,t),e.tx=.9*$n(0,-t),e.ax=.55*t,e.bx=-.55*t,e.ex=e.fx=-.7,e.az=e.bz=.35,e.br=.5,e.sk=.1*t,e},alza(i,e=1){let t=vn();return t.cx=-.32*e,t.bx=-2.9*e,t.fx=-.5,t.ax=-2.7*e,t.ex=-.7,t.az=-.12,t.bz=-.12,t.lx=-.45*e,t.sx=.3*e,t.mx=.4*e,t.kx=-.3*e,t.br=.6,t},batte(i){let e=vn();return e.cx=.8,e.bx=-1.15,e.fx=-.1,e.ax=-1.1,e.ex=-.35,e.az=-.12,e.bz=-.12,e.lx=-.7,e.sx=.6,e.mx=.5,e.tx=.2,e.kx=-.5,e.bo=1.5,e},sbircia(i){let e=vn();return e.cx=.12,e.kx=-.1,e.ky=.5*zt(i*.9),e.kz=.14*zt(i*1.7),e.ax=-1.5,e.bx=-1.5,e.ex=e.fx=-1.2,e.oc=1.12,e.bo=.6,e},scavalca(i){let e=vn();return e.cx=.9,e.ax=-2.3,e.bx=-2.3,e.lx=.5,e.mx=-1,e.tx=1.2,e.kx=-.4,e},sbuca(i){let e=vn();return e.cx=.1,e.ky=.75*zt(i*1.5),e.kz=.1*zt(i*2.3),e.kx=-.12,e.ax=e.bx=-1.15,e.az=e.bz=.75,e.ex=e.fx=-.5,e.oc=1.2,e.bo=.7,e},volo(i){let e=vn();return e.az=2+.3*zt(i*3),e.bz=2+.3*Or(i*3),e.lx=-.8+.3*zt(i*3),e.mx=-.8-.3*zt(i*3),e.sx=e.tx=.6,e.oc=1.45,e.bo=2.7,e.br=-.8,e}};function Os(i,e,t,n){let s=PT[e](i.fase,n),r=i.p||(i.p={...s}),a=1-Math.exp(-t*(e==="lancia"?30:16));for(let u in s)r[u]+=(s[u]-r[u])*a;let o=i.b;o.hips.position.y=.42+r.y,o.hips.rotation.set(r.hx,0,0),o.chest.rotation.set(r.cx,r.cy,r.cz),o.head.rotation.set(r.kx,r.ky,r.kz),o.armL.rotation.set(r.ax,0,r.az),o.foreL.rotation.set(r.ex,0,0),o.armR.rotation.set(r.bx,0,-r.bz),o.foreR.rotation.set(r.fx,0,0),o.legL.rotation.x=r.lx-r.hx,o.shinL.rotation.x=r.sx,o.legR.rotation.x=r.mx-r.hx,o.shinR.rotation.x=r.tx,i.bat=(i.bat??Math.random()*4)-t;let c=i.bat<.12?.12:1;i.bat<0&&(i.bat=1.5+Math.random()*3.5),o.eyes.scale.set(r.oc,r.oc*c,1),o.mouth.scale.set(.75+r.bo*.18,r.bo,1),o.brow.position.y=.495+r.br*-.035+(r.oc-1)*.06,o.brow.rotation.x=0,o.brow.scale.y=1+co(r.br)*.1,o.sack.rotation.x=r.sk;let l=i.taglia;i.g.scale.set(l*(2-i.sq)**.6,l*i.sq,l*(2-i.sq)**.6),i.sq+=(1-i.sq)*qx(1,t*11)}function Tf(i){let e=i.g.position,t=$n(0,e.y),n=i.taglia*1.25/(1+t*.5);i.om.position.set(e.x,.045+(e.z<1.15&&co(e.x)<1.2?.24:0),e.z),i.om.scale.set(n,1,n*.8)}var{sin:Wp,cos:JE,min:Ef,max:wf,PI:KE,random:Il,abs:LT}=Math,DT={pioggia:{pioggia:1,vento:.35},gelo:{fiocchi:1,neve:1,vento:.45},tempesta:{pioggia:1.75,vento:2.1,nebbia:.12},caldo:{calore:1,vento:.06},nebbia:{pioggia:.12,nebbia:1,vento:.12},finale:{pioggia:1.5,vento:1.25,nebbia:.22},sereno:{vento:.15}};function Yx(i){let e=i.sc,t=i.M={pioggia:1,vento:.35,fiocchi:0,neve:0,calore:0,nebbia:0};i.Mt={...t},i.tempo=(y,E)=>{i.tempoN=y;for(let M in t)i.Mt[M]=DT[y][M]||0,E&&(t[M]=i.Mt[M])};{let E=new We,M=new Float32Array(900*3);for(let T=0;T<900;T++)M.set([Il()*34-17,Il()*14,Il()*24-6],T*3);E.setAttribute("position",new je(M,3));let x=new Vt({transparent:!0,depthWrite:!1,uniforms:{t:os.t,k:{value:0},px:{value:700},v:os.vento},vertexShader:"uniform float t,px,v;varying float a;void main(){vec3 p=position;float s=1.1+fract(p.x*7.7)*1.1;p.y=mod(p.y-t*s,14.);p.x+=sin(t*.9+p.z*3.+p.y)*.5;p.x=mod(p.x-t*(1.+3.*v)+17.,34.)-17.;p.z+=cos(t*.7+p.x)*.4;vec4 q=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*q;gl_PointSize=min(26.,px*(.05+.05*fract(p.z*5.3))/-q.z);a=smoothstep(.6,2.5,-q.z);}",fragmentShader:"varying float a;uniform float k;void main(){float d=length(gl_PointCoord*2.-1.);gl_FragColor=vec4(vec3(.85,.92,1.05),smoothstep(1.,.35,d)*.85*k*a);}"});i.neve=new ai(E,x),i.neve.frustumCulled=!1,i.neve.renderOrder=4,e.add(i.neve)}{let E=new mn(.2,.12),M=new Sn({color:7043637,side:gn,roughness:.9}),x=i.foglie=new dr(E,M,46);x.frustumCulled=!1,e.add(x);let T=Array.from({length:46},()=>({x:qe(-14,14),y:qe(.2,6),z:qe(-2,10),a:Il()*6,s:qe(.6,1.5)})),I=new Tt;i.aggFoglie=(R,L)=>{let D=wf(0,t.vento-.8);x.visible=D>.05,x.visible&&(T.forEach((U,z)=>{U.x-=R*(5+7*U.s)*(.5+D),U.y+=R*Wp(L*3+U.a)*1.8,U.a+=R*7*U.s,U.x<-15&&(U.x=15,U.y=qe(.2,6.5)),U.y<.1&&(U.y=.2),I.position.set(U.x,U.y,U.z),I.rotation.set(U.a,U.a*1.3,U.a*.7),I.scale.setScalar(U.s*Ef(1,D*3)),I.updateMatrix(),x.setMatrixAt(z,I.matrix)}),x.instanceMatrix.needsUpdate=!0)}}let n=()=>new Bt({color:new he(7,8.5,13),transparent:!0,blending:li,depthWrite:!1,side:gn,fog:!1}),s=Array.from({length:4},()=>{let y=new tt(new We,n());return y.visible=!1,y.frustumCulled=!1,y.renderOrder=6,e.add(y),y}),r=0,a=(y,E,M,x)=>{let T=[y,E];for(let I=0;I<x;I++){let R=[T[0]];for(let L=1;L<T.length;L++){let D=T[L-1].clone().lerp(T[L],.5);D.x+=qe(-M,M),D.y+=qe(-M,M)*.4,D.z+=qe(-M,M)*.5,R.push(D,T[L])}T=R,M*=.52}return T};i.saetta=(y,E,M={})=>{let x=i.cam,T=[],I=(z,N,B)=>{for(let V=0;V<z.length-1;V++){let J=z[V],W=z[V+1],K=V/(z.length-1),ne=W.clone().sub(J),ae=ne.cross(x.position.clone().sub(J)).normalize(),Ne=ht(N,B,K),G=J.clone().addScaledVector(ae,Ne),Q=J.clone().addScaledVector(ae,-Ne),ue=W.clone().addScaledVector(ae,Ne),Pe=W.clone().addScaledVector(ae,-Ne);for(let _e of[G,Q,ue,Q,Pe,ue])T.push(_e.x,_e.y,_e.z)}},R=y.distanceTo(E),L=(M.w||.09)*(1+R*.02),D=a(y,E,R*.11,6);I(D,L,L*.6);for(let z=0;z<(M.rami??4);z++){let N=qe(.15,.8)*D.length|0,B=D[N].clone().add(Y(qe(-1,1)*R*.25,-R*qe(.1,.28),qe(-.5,.5)*R*.15));I(a(D[N],B,R*.05,4),L*.5,L*.08)}let U=s[r=(r+1)%4];U.geometry.dispose(),U.geometry=new We,U.geometry.setAttribute("position",new Ie(T,3)),U.visible=!0,U.userData.t=M.d||.32,U.userData.d=M.d||.32,i.lampo=wf(i.lampo,M.k??1)},i.spegniSaette=()=>s.forEach(y=>y.visible=!1),i.aggSaette=(y,E)=>{for(let M of s){if(!M.visible)continue;M.userData.t-=y;let x=M.userData.t/M.userData.d;if(x<=0){M.visible=!1;continue}M.material.opacity=(x>.75||x<.55&&x>.42||x<.3?1:.25)*Ef(1,x*2.4)}};let o=xn({roughness:.8}),c=[[11.6,-3.4,.25],[17.5,-16,.2],[20,-32,.1]];i.pali=c.map(([y,E,M],x)=>{let T=new Yt,I=Rt("palo",o);return I.castShadow=x===0,I.receiveShadow=!0,T.add(I),T.position.set(y,0,E),T.rotation.y=M,e.add(T),T}),i.trafo=Rt("trafo",xn({roughness:.5,metalness:.25})),i.trafo.position.set(0,6.05,.78),i.trafo.castShadow=!0,i.pali[0].add(i.trafo);let l=new Sn({color:1119771,roughness:.6}),u=(y,E)=>i.pali[y].localToWorld(Y([-1.1,0,1.1][E],8.46,.1));i.sc.updateMatrixWorld(!0);let f=(y,E,M,x=.028)=>{let T=[];for(let I=0;I<=14;I++){let R=I/14,L=y.clone().lerp(E,R);L.y-=M*4*R*(1-R),T.push(L)}return new Cs(new As(T),22,x,5)};for(let y=0;y<2;y++)for(let E=0;E<3;E++){let M=new tt(f(u(y,E),u(y+1,E),1.1),l);e.add(M)}let h=[Y(3.95,5.5,-.9),Y(3.95,5.35,-1.2),Y(3.95,5.2,-1.5)];i.cavi=h.map((y,E)=>{let M=new tt(f(u(0,E),y,.7),l);return e.add(M),M});let d=[];i.spezzaCavi=()=>{d.length||i.cavi.forEach((y,E)=>{y.visible=!1;let M=u(0,E),x=h[E],T=[];for(let L=0;L<=16;L++){let D=L/16*.82,U=M.clone().lerp(x,D);U.y-=2.8*D*(1-D),T.push({p:U,o:U.clone()})}let I=T[0].p.distanceTo(T[1].p),R=new tt(new We,l);R.frustumCulled=!1,e.add(R),d.push({P:T,l:I,q:R,k:E,t:0});for(let L=9;L<=16;L++)T[L].o.sub(Y(qe(.1,.3)*(L-8)*.3,qe(.05,.3),qe(-.12,.25)))})},i.aggCavi=(y,E)=>{if(!d.length)return;let M=wf(1,Math.ceil(y/.012)),x=Ef(.016,y/M);for(let T of d){T.t+=y;let I=u(0,T.k);for(let L=0;L<M;L++){let D=T.P;for(let U=1;U<D.length;U++){let z=D[U],N=(z.p.x-z.o.x)*.992,B=(z.p.y-z.o.y)*.992,V=(z.p.z-z.o.z)*.992;z.o.copy(z.p),z.p.x+=N-t.vento*(2.2+1.6*Wp(E*2.7+U*.4))*x*x,z.p.y+=B-9.8*x*x,z.p.z+=V+t.vento*Wp(E*3.3+T.k)*x*x*2,z.p.y<.06&&(z.p.y=.06,z.o.x=ht(z.o.x,z.p.x,.5))}for(let U=0;U<7;U++){D[0].p.copy(I);for(let z=1;z<D.length;z++){let N=D[z-1].p,B=D[z].p,V=B.x-N.x,J=B.y-N.y,W=B.z-N.z,K=Math.hypot(V,J,W)||1e-4,ne=(K-T.l)/K*(z===1?1:.5);B.x-=V*ne,B.y-=J*ne,B.z-=W*ne,z>1&&(N.x+=V*ne,N.y+=J*ne,N.z+=W*ne)}}}T.fr=(T.fr||0)+1,(T.t<6||T.fr%2===0)&&(T.q.geometry.dispose(),T.q.geometry=new Cs(new As(T.P.map(L=>L.p)),26,.03,5));let R=T.P[16].p;Il()<y*(T.t<4?26:.55)&&(i.sbuffo(R,T.t<4?4:9,{c:[[1.6,2.4,4.5],[4,3,1.4],[4,4,4.6]],luce:1,v:T.t<4?3.4:2.6,g:9,s:.2,d:.6,r:.05}),T.t>=4&&i.scintilla?.())}},i.rete=1,i.reteT=1;let p=i.paese.geometry.attributes.position,v=new Float32Array(p.count*3);i.paese.geometry.setAttribute("color",new je(v,3)),i.paese.material.vertexColors=!0,i.paese.material.size=.55;let g=Array.from({length:p.count},(y,E)=>p.getX(E)),m=Ef(...g),_=wf(...g),b=-1;i.aggRete=()=>{if(!(LT(i.rete-b)<.001)){b=i.rete;for(let y=0;y<p.count;y++){let E=(g[y]-m)/(_-m),M=E<i.rete*1.05-.02?1:0;v.fill(M?1:.02,y*3,y*3+3)}i.paese.geometry.attributes.color.needsUpdate=!0}},i.aggRete(),i.guastaRete=()=>{i.rotta=!0,i.rete=0,i.pali[0].rotation.z=-.3,i.pali[0].updateMatrixWorld(!0),i.trafo.position.set(.6,.55,1.9),i.trafo.rotation.set(1.35,0,.5),i.spezzaCavi()},i.riparaRete=()=>{i.rotta=!1,i.rete=1,i.pali[0].rotation.z=0,i.pali[0].updateMatrixWorld(!0),i.trafo.rotation.set(0,0,0),i.trafo.position.set(0,6.05,.78),i.cavi.forEach(y=>y.visible=!0),d.forEach(y=>{e.remove(y.q),y.q.geometry.dispose()}),d.length=0},i.accu2=Rt("batteria",xn({roughness:.35})),i.accu2.position.set(-1.12,1.05,.02),i.accu2.castShadow=!0,i.accu2.visible=!1,e.add(i.accu2),i.led2=[];for(let y=0;y<4;y++){let E=new tt(new Yn(.055,.15,.01),new Bt({color:new he(.6,3,.4)}));E.position.set(-.12+y*.08,.12,.246),i.accu2.add(E),i.led2.push(E)}i.aggMeteo=(y,E)=>{let M=1-Math.exp(-y*(i.rapido||.9));for(let x in t)t[x]+=(i.Mt[x]-t[x])*M;os.t.value=E,os.vento.value=t.vento,os.neve.value=t.neve,i.neve.material.uniforms.k.value=t.fiocchi,i.neve.visible=t.fiocchi>.02,i.aggFoglie(y,E),i.aggSaette(y,E),i.aggCavi(y,E),i.aggRete()}}var{sin:Xp,cos:NT,min:cs,max:Zx,PI:Tn,abs:tw}=Math,$x=i=>i<.5?4*i*i*i:1-(-2*i+2)**3/2,Jx=i=>1-(1-i)**3,uo=(i,e,t)=>i.clone().lerp(e,t);function Kx(i){let{W:e,Q:t,suono:n,inq:s,regia:r,$:a,st:o}=i,c=()=>i.S,l=()=>{},u=(N,B=1)=>{let V=e.ap.find(J=>J.id===N);V.kt=0,V.scatto=1,B&&n.suona("clic")},f=N=>{let B=e.ap.find(V=>V.id===N);B.kt=i.KF,B.scatto=1},h=(N,B="")=>{let V=a("#dida");V.className=B,V.innerHTML=N,V.offsetWidth,N&&V.classList.add("on")};function d(N,B,V,J,W="fermo",K=2.2){let ne=lo(N,e);return ne.g.position.set(B,0,V),ne.ry=J,ne.g.rotation.y=J,ne.posa=W,ne.vf=K,ne.vx=ne.vz=0,ne.fase=qe(0,6),c().comparse.push(ne),ne}let p=(N,B,V,J,W,K=2.2,ne=0,ae=0)=>{N.g.visible=N.om.visible=!0,N.g.position.set(B,0,V),N.ry=J,N.g.rotation.y=J,N.posa=W,N.vf=K,N.vx=ne,N.vz=ae,N.p=null,N.salto=0},v=N=>{N.g.visible=N.om.visible=!1,N.vx=N.vz=0};function g(N){for(let B of c().comparse){if(!B.g.visible)continue;B.fase+=N*B.vf;let V=B.g.position;V.x+=B.vx*N,V.z+=B.vz*N,B.salto>0?(B.salto=Zx(0,B.salto-N),V.y=Xp((1-B.salto/.45)*Tn)*.75):B.alt!=null&&(V.y=B.alt),B.g.rotation.y=B.ry,B.lit=ht(B.lit||0,B.luce||0,cs(1,N*9)),B.u.luce.value=B.lit,Os(B,B.posa||"fermo",N),Tf(B),B.alt!=null&&(B.om.visible=!1)}}let m=()=>{for(let N of c().comparse)N.posa=null,N.alt=null,N.salto=N.luce=0,N.g.visible=!0,N.via();c().comparse=[]},_=(N,B,V=6.2)=>{N.posa="volo",N.vf=9,N.salto=.45,N.sq=1.35,N.luce=1,N.vx=N.vz=0,N.ry=Math.atan2(e.faro.position.x-N.g.position.x,e.faro.position.z-N.g.position.z),N.dopo=()=>{N.posa="panico",N.vf=14,N.ry=B*Tn/2,N.vx=B*V}},b=()=>{let N=t.base;return y()<E()?2*Math.atan(Math.tan(N.fov*Tn/360)/cs(1.7,.8*E()/y()))*180/Tn:N.fov},y=()=>innerWidth,E=()=>innerHeight;function M(N){let B=c();B.comparse=[],e.tempo("pioggia",!0),e.buio=e.buioT=1,B.accendi=0,e.scuro=0,e.faro.visible=!1;let[V,J,W,K]=["ladro","corridore","scalatore","talpa"].map(G=>d(G,0,-40,0)),ne=d("re",0,-40,0),ae=[V,J,W,K];[...ae,ne].forEach(v);let Ne=[];r([{d:4,agg(G){let Q=$x(G);s(uo(Y(-3.4,7.8,25),Y(-1.1,3.1,18.4),Q),uo(Y(-24,30,-27),Y(0,3.2,0),Q),ht(38,41,Q))},ev:[[.7,()=>h("Castelli Romani, ore 3.07","luogo")],[2.5,()=>{e.saetta(Y(-34,46,-62),Y(-27,9,-62),{w:.16,k:.8}),setTimeout(()=>n.suona("tuono",.6),350)}],[3.6,()=>h("")]]},{d:2,prima(){ae.forEach((G,Q)=>{p(G,-7-Q*1.35,2.15+Q%2*.4,Tn/2,"furtivo",2*Tn,1.55),G.fase=Q%2?Tn/2:-Tn/2})},agg(G){s(Y(-3.5+.2*G,.48,5.3),Y(-4.95+.25*G,.72,2.6),40)}},{d:2,prima(){e.scuro=-.55,ae.forEach((G,Q)=>{p(G,-8.12,8.5-Q*.98,Tn/2,"sbircia",3.2),G.alt=-1.5,G.sale=Q*.5})},agg(G,Q,ue){s(Y(-3.9-.2*G,1.5,5),Y(-8,1.75,7.9),38),ae.forEach((Pe,_e)=>{Q>=Pe.sale&&!Pe.su&&(Pe.su=1,Pe.sq=1.25),Pe.su&&(Pe.vy=(Pe.vy??5.2)-0,Pe.alt=cs(.12,Pe.alt+ue*9))})},dopo(){e.scuro=0,ae.forEach(G=>{G.alt=null,G.su=0,v(G)})}},{d:2,prima(){p(ne,4.5,3.2,.12,"marcia",Tn,0,1.25),ne.fase=-Tn/2},agg(G){s(Y(3.6,.26,7.9),Y(4.5,.55+.55*G,4.6),46)},ev:[[.02,x],[1,x]]},{d:2,prima(){p(ne,3.6,6.6,.12,"sfida",2),ne.fase=1.2,e.scuro=.72},agg(G){let Q=Jx(G);s(Y(2.8+.5*Q,2.1,11.7-1.5*Q),Y(3.62,2.72,6.6),34)},ev:[[.95,()=>{e.scuro=0,e.saetta(Y(9,30,-24),Y(13,3,-26),{w:.14}),i.scossa(.09),n.suona("tuono",1)}],[1.15,()=>n.suona("ruggito")]]},{d:.5,prima(){v(ne),p(J,-1.4,4.6,-.05,"corsa",13,0,8)},agg(G){s(Y(-.9,.75,9.2),Y(-1.4,1.05,4),46)}},{d:.5,prima(){v(J),p(W,-3.36,.5,Tn,"sale",11),W.alt=2},agg(G,Q,ue){W.alt=2+Q*2.6,s(Y(-5.4,2.5,3.6),Y(-3.2,3.6+Q,0),42)},dopo(){W.alt=null,v(W)}},{d:.5,prima(){p(V,2.35,1.15,Tn,"scassa",15),V.arnese(!0)},agg(G){s(Y(4,1.75,3),Y(2.4,1.5,.3),40)},ev:[[.08,()=>T(Y(2.35,1.5,.35))],[.3,()=>T(Y(2.35,1.4,.35))]]},{d:.5,prima(){v(V),V.arnese(!1),p(K,.1,6.2,.05,"sbuca",3),K.mucchio(!0),K.terra.position.set(.1,0,6.3),K.terra.scale.setScalar(1.35),e.sbuffo(Y(.1,.2,6.3),26,{c:[[.2,.11,.06],[.32,.2,.1]],v:3.4,vy:2.6,g:11,s:.2,d:.9}),n.suona("scava",1.6)},agg(G){K.alt=-1.15+.72*(1-(1-cs(1,G*2.4))**3),s(Y(.75,.62,9),Y(.1,.62,6.2),40)},dopo(){K.alt=null,K.mucchio(!1),K.terra.scale.setScalar(1),e.flash=.35}},{d:2.9,prima(){let G=[-3.3,-1.35,1.3,3.4];ae.forEach((Q,ue)=>{p(Q,G[ue],9.3+ue%2*.4,Tn,"furtivo",2*Tn,0,-.75),Q.arnese(ue!==3),Q.fase=ue*1.5}),p(ne,5.7,8.8,Tn*.96,"marcia",Tn,0,-.7)},agg(G,Q){s(Y(.7-.7*G,1.5+.3*G,14.3-1.1*G),Y(.1,2.75,0),43),Q>2&&[...ae,ne].forEach(ue=>{ue.vz=0,ue.vf=1.4,ue.posa=ue===ne?"sfida":"fermo"})},ev:[[.5,()=>{u("ul"),i.scossa(.05)}],[1,()=>{u("ur"),i.scossa(.06)}],[1.5,()=>{u("gl"),u("gr",0),i.scossa(.07)}],[2,()=>{u("porta"),e.buioT=0,i.scossa(.16),n.suona("scarico")}]]},{d:1.1,prima(){e.buio=e.buioT=0,B.fp=0,e.faro.visible=!0},agg(G){let Q=e.faro.position,ue=e.faro.scale.x;s(Q.clone().add(Y(1.05*ue,-.55*ue,-(2.8-.55*G)*ue)),Q.clone().add(Y(0,.06*ue,0)),38),B.mira.set(Q.x+.5,Q.y,Q.z-8),B.mt.copy(B.mira)}},{d:2,prima(){e.faro.visible=!1,B.accendi=1,B.fp=1,e.flash=1,i.scossa(.14),n.suona("klang"),e.buioT=1,e.ap.forEach(G=>{G.kt=i.KF,G.scatto=1}),e.saetta(Y(-22,34,-40),Y(-17,4,-42),{w:.13}),ae.forEach((G,Q)=>{G.quando=.12+Q*.26,G.vf=1.2}),ne.quando=1.25},agg(G,Q){s(Y(0,2.15-.1*G,14.1-.5*G),Y(0,2.35,0),46),B.mt.set(-5.6+cs(1,Q/1.25)*11.4,1.15,8.2),[...ae,ne].forEach((ue,Pe)=>{Q>ue.quando&&!ue.spav&&(ue.spav=1,_(ue,ue===ne?1:ue.g.position.x<0?-1:1),ue!==ne&&n.suona("urlo",1.15-Pe*.09)),ue.dopo&&ue.salto<=0&&(ue.dopo(),ue.dopo=null)})}},{d:2.2,prima(){e.faro.visible=!1,a("#titolo").classList.add("on"),i.scossa(.13),ae.forEach((G,Q)=>{p(G,[-2.5,-.75,1.1,2.7][Q],[3.2,5,2.2,4.2][Q],0,"panico",14),G.vz=4.7,G.vx=[-.75,-.35,.45,.8][Q],G.ry=Math.atan2(G.vx,G.vz),G.luce=.8,G.lit=.8}),p(ne,.2,.9,0,"panico",11),ne.vz=3.6,ne.luce=.7},agg(G,Q){s(Y(.5*Xp(Q*.5),.95,14.2-.5*G),Y(0,3.25,0),50),B.mt.set(3.4*Xp(Q*2.4-1.2),1.1,6)}},{d:2.8,prima(){e.faro.visible=!0,[...ae,ne].forEach(v),a("#titolo").classList.remove("on")},agg(G,Q){let ue=t.base,Pe=1-(1-G)**3.2;s(uo(Y(8.5,8.6,12.5),ue.p,Pe),uo(Y(-1,2,1),ue.l,Pe),ht(48,b(),Pe)),B.mt.set(4.5*NT(Q*1.3),1.4+Q*.4,3.4)}}],()=>{m(),N()})}function x(){i.scossa(.17),n.suona("passo",1.1),e.sbuffo(Y(4.4,.1,5.6),16,{v:2.8,g:8,c:[[.5,.62,.8]],s:.16,d:.6,o:.7,r:.5})}function T(N){n.suona("scasso"),e.sbuffo(N,14,{c:[[3,2,.6],[3,2.6,1.6]],luce:1,v:3.4,g:7,s:.2})}function I(N,B,V=[[.8,3.4,.6],[2.4,3,1]]){let J=cs(N.length-1.001,B*(N.length-1)),W=J|0,K=N[W].clone().lerp(N[W+1],J-W);e.sbuffo(K,2,{c:V,luce:1,v:.1,s:.2,d:.42,r:.03})}function R(N){let B=c(),V=Y(11.6,8.3,-3.4),J=Y(11.8,6.1,-2.6);e.tempo("tempesta",!0),e.tempo("tempesta"),e.riparaRete(),B.ledK=0,n.vento(.5),n.pioggia(.2);let W=0,K=[Y(1.1,2.9,.2),Y(1.12,2.1,.2),Y(1.12,1.5,.3)],ne=[Y(1.12,.6,.3),Y(1.1,.1,1),Y(.7,.1,4),Y(.2,.4,9),e.faro.position.clone()];r([{d:1.2,agg(ae){e.scossa=Zx(e.scossa,.012),s(Y(-9.2+.9*ae,1,12.8-.7*ae),Y(2.6,4.3,-2),50)},ev:[[.12,()=>e.saetta(Y(-13,36,-34),Y(-9,5,-36),{w:.17,d:.42})],[.25,()=>n.suona("tuono",1)],[.6,()=>e.saetta(Y(9,40,-50),Y(4,9,-52),{w:.15})],[.95,()=>{e.saetta(Y(26,40,-44),Y(19,8,-46),{w:.2,d:.45,rami:6}),i.scossa(.07)}],[1.05,()=>n.suona("tuono",.8)]]},{d:1.15,agg(ae){s(Y(7.3+.25*ae,6.4,4),Y(11.6,7,-3),40)},ev:[[.42,()=>{e.saetta(Y(8,30,-10),V,{w:.2,rami:6,d:.5,k:1.6}),e.flash=.8,i.scossa(.2),n.suona("tuono",1.2)}],[.5,()=>{n.suona("scoppio"),e.sbuffo(J,90,{c:[[6,4.4,1.6],[3,4,7],[5,2,.6]],luce:1,v:7.5,g:8,s:.34,d:1.2,r:.4}),e.sbuffo(J,22,{c:[[.03,.03,.035],[.07,.055,.045]],v:2,vy:1.8,s:1.1,d:1.6,o:.75,r:.5,cr:2})}],[.75,()=>n.suona("scossa")],[1,()=>e.sbuffo(J,30,{c:[[5,3,1],[3,4,7]],luce:1,v:4,g:9,s:.26})]]},{d:1.6,prima(){e.spezzaCavi(),e.rotta=!0,B.tY=e.trafo.position.y,B.tV=0,B.tG=0,n.suona("frusta"),h("La rete elettrica non regge","film")},agg(ae,Ne,G){if(s(Y(6.1-.2*ae,1.15,4.9),Y(10.9,5-1.6*Fr(.3,.8,ae),-3),60),W=ht(0,-.3,Jx(cs(1,Ne/.8))),e.pali[0].rotation.z=W,e.pali[0].updateMatrixWorld(!0),Ne>.3&&B.tG<3&&(B.tV-=15*G,e.trafo.position.y+=B.tV*G,e.trafo.position.z+=G*1.1,e.trafo.rotation.x+=G*1.5,e.trafo.rotation.z+=G*1.1,e.trafo.position.y<.55&&(e.trafo.position.y=.55,B.tV*=-.32,B.tG++,B.tG===1))){let Q=e.trafo.getWorldPosition(Y(0,0,0));i.scossa(.24),e.flash=.35,n.suona("scoppio"),e.sbuffo(Q,90,{c:[[6,4.4,1.6],[5,2,.6],[3,4,7]],luce:1,v:7,vy:3,g:9,s:.32,d:1.1,r:.3}),e.sbuffo(Q,20,{c:[[.03,.03,.035],[.07,.055,.045]],v:1.8,vy:1.6,s:1,d:1.7,o:.75,r:.5,cr:2})}},ev:[[.2,()=>n.suona("scossa")],[.5,()=>{i.scossa(.08),n.suona("passo",1.4),e.sbuffo(Y(17.6,8.4,-16),24,{c:[[3,4,7],[5,4,2]],luce:1,v:5,g:7,s:.5})}],[.9,()=>n.suona("scossa",.7)]]},{d:1.05,agg(ae,Ne){s(Y(-3+.8*ae,10.8,10.5),Y(10.5,6.2,-46),36),e.rete=1-Fr(0,.72,ae),Ne>.98&&!B.casaGiu&&(B.casaGiu=1,e.ap.forEach(G=>{G.kt=0,G.scatto=1}),e.buioT=0,n.suona("scarico"))},ev:[[.1,()=>n.suona("clic")],[.35,()=>n.suona("clic")],[.6,()=>n.suona("clic")]]},{d:1.6,prima(){B.casaGiu=0,e.rete=0,e.buio=e.buioT=0,e.ap.forEach(ae=>ae.k=ae.kt=0),n.suona("energia"),h("Con fotovoltaico, batteria e funzione di backup la casa ha corrente anche senza rete","film verde")},agg(ae,Ne){s(Y(-.35+.2*ae,1.75,4.1-.6*ae),Y(1,1.42,0),40),B.ledK=cs(1,Ne/.8),Ne<1.2&&(I(K,Ne*1.5%1),Ne>.5&&I(ne,cs(1,(Ne-.5)*1.3)))},ev:[[.9,()=>f("gr")],[1.05,()=>{f("porta"),e.buioT=1}],[1.2,()=>f("gl")],[1.35,()=>{f("ur"),f("ul")}]]},{d:1.7,prima(){e.faro.visible=!0,B.accendi=1,B.fp=1,e.flash=.6,i.scossa(.1),n.suona("klang"),e.saetta(Y(-26,38,-42),Y(-19,6,-44),{w:.14})},agg(ae,Ne){let G=t.base,Q=$x(ae);e.faro.visible=ae>.6,s(uo(Y(-3.4,2.3,15),G.p,Q),uo(Y(-.4,3.3,0),G.l,Q),ht(44,b(),Q)),B.mt.set(-5+Ne*4.6,1.6,4)}}],()=>{h(""),e.guastaRete(),B.ledK=null,B.accendi=0,N()})}let L=(N,B,V,J,W,K)=>ne=>{r([{d:B,prima(){e.rapido=2.4,e.tempo(N),h(W,"film "+K)},agg:V,ev:J}],()=>{e.rapido=0,h(""),i.sfuma(.9),ne()})},D=L("gelo",3.8,N=>s(Y(-.3-.5*N,2.5,5.6-.9*N),Y(-2.35,1.85,0),38),[[.1,()=>n.suona("gelo")],[1.5,()=>n.suona("gelo")]],"Gelata: il faro si ricarica piano.<br>Gli infissi isolanti tengono il caldo in casa e gli lasciano pi\xF9 energia","azzurro"),U=L("caldo",3.8,N=>s(Y(5.6-.8*N,1.1,13.2),Y(-3.4,7.2-1.2*N,-12),46),[],"Notte torrida: il faro consuma di pi\xF9.<br>Infissi isolanti e tapparelle tengono fresca la casa","arancio"),z=L("nebbia",3,N=>s(Y(-1.5+1.2*N,1.5,15.2),Y(0,2.6,0),44),[],"Nebbia: i ladri li vedi solo con il faro","");return{intro:M,tempesta:R,gelo:D,caldo:U,nebbia:z,attori:g,congeda:m,didascalia:h}}var He=i=>document.querySelector(i),{sin:Ht,cos:im,abs:hn,min:Be,max:rt,PI:Lt,hypot:sm,tan:mo,atan:Cf}=Math,hv=!1,Pf=(i,e="")=>{let t=document.createElement("div");return t.className=i,t.innerHTML=e,t},Ul=new URLSearchParams(location.search),fo=Be(999999,parseInt(Ul.get("sfida"))||0),Bs=matchMedia("(pointer:coarse)").matches,$p=matchMedia("(prefers-reduced-motion:reduce)").matches,De={tipi:{ladro:{c:62,v:1.7,s:15,pt:100},corridore:{c:36,v:3.3,s:12,pt:120},talpa:{c:66,v:2.1,s:15,pt:180},scalatore:{c:58,v:2,s:15,pt:140}},faro:{danno:44,angolo:.105,largo:.155,consumo:21,ricarica:17,energia:100,vuoto:1.1,premio:6},tapp:{chiusa:.95,attesa:2.4,attesaMot:1.1,colpo:42},talpa:{v:2.5,testa:[2.6,2.2],giri:2},strike:30,ap:{hp:100,top:300,grata:.5},lampo:{carica:5,danno:80},combo:2.8,vite:5,ruba:{v:3.1,c:44,dentro:1.2},re:{hp:120,abbagliato:6.5,danno:46,attesa:[2.6,2.3,2],banda:[2.4,2.1,1.8],carica:[34,34,26],complici:[2,3,4]},dem:{hp:100,stordito:5.6,danno:46,botta:30,bottaTop:14,carica:2.1,banda:[6,5],complici:[1,2]},tappe:[0,1,2,3,"dem",4,5,6,7,"re"],ritmo:[.95,.8,.74],coraggio:[1,1.05,1.1,1.18,1.26,1.36,1.4,1.55,1.2],forza:[1,1,1.1,1.35,1.65,2,2.2,2.7,1.8],insieme:[4,4,5,6,7,8,8,10],aiuto:{coraggio:.88,forza:.82,max:3},tempo:["pioggia","pioggia","pioggia","gelo","tempesta","caldo","nebbia","finale"],tensione:[0,1,2,3,3,2,1,3],gelo:{base:.72,infisso:.08},caldo:{base:1.28,infisso:.05,tapp:.1},notte:{coraggio:.38,ritmo:.88,forza:.3},onde:[[[.4,"ladro",-1,"gl"],["W",.5,"ladro",1,"gr"],["W",.7,"ladro",-1],[.9,"ladro",1],[2.6,"corridore",-1],[1.2,"ladro",1],[1.5,"ladro",-1],[1.7,"corridore",1],[.5,"corridore",-1],[1.8,"ladro",1],[.9,"ladro",-1]],[[.5,"corridore",1],[.8,"corridore",-1],[1.8,"talpa",1],[2.4,"ladro",-1],[1.3,"ladro",1],[1.6,"corridore",-1],[1.7,"talpa",-1],[1.3,"ladro",1],[1,"ladro",1],[1.8,"corridore",-1],[.5,"corridore",1],[1.6,"ladro",-1],[1.1,"talpa",1],[1.5,"ladro",-1],[1.1,"corridore",1],[1.2,"ladro",1],[.7,"corridore",-1]],[[.5,"scalatore",-1],[1.6,"ladro",1],[1.2,"scalatore",1],[1.6,"corridore",-1],[1.5,"talpa",-1],[1.2,"corridore",1],[1.4,"ladro",-1],[1.3,"scalatore",1],[1.2,"ladro",-1],[.7,"corridore",1],[1.3,"scalatore",-1],[1.2,"talpa",1],[1.2,"ladro",1],[.7,"ladro",-1],[1.4,"scalatore",1],[1,"corridore",-1],[.5,"corridore",1]],{n:19,ogni:1.35,coppia:.18,tipi:{ladro:5,corridore:3,scalatore:3,talpa:2}},{n:23,ogni:1.2,coppia:.2,tipi:{ladro:4,corridore:5,scalatore:3,talpa:3}},{n:24,ogni:1.15,coppia:.2,tipi:{ladro:4,corridore:3,scalatore:4,talpa:3}},{n:23,ogni:1.25,coppia:.24,tipi:{ladro:6,corridore:3,scalatore:3,talpa:2}},{n:34,ogni:.98,coppia:.28,tipi:{ladro:4,corridore:5,scalatore:4,talpa:3}}]},UT=[["Ondata 1",""],["Ondata 2","Occhio al prato"],["Ondata 3","Occhio al piano di sopra"],["Ondata 4","Gelata"],["Ondata 5","Tempesta"],["Ondata 6","Notte torrida"],["Ondata 7","Nebbia"],["Ondata 8","Assalto finale"]],FT={finestra:'<rect x="7" y="6" width="34" height="36" rx="3"/><path d="M24 6v36M7 24h34"/><path d="M12 19l6-8M29 38l7-9" opacity=".6"/>',porta:'<rect x="11" y="4" width="26" height="40" rx="2"/><path d="M31 14v18" stroke-width="4"/><path d="M15 12h9M15 20h9M15 28h9M15 36h9" opacity=".6"/>',grata:'<rect x="6" y="7" width="36" height="34" rx="2"/><path d="M14 7v34M24 7v34M34 7v34M6 18h36M6 30h36"/>',cancello:'<path d="M5 44V14M43 44V14M5 38h38M5 24h38M14 44V13M24 44V9M34 44V13"/><circle cx="5" cy="10" r="3"/><circle cx="43" cy="10" r="3"/>',tapparella:'<rect x="6" y="5" width="36" height="8" rx="2"/><path d="M9 18h30M9 23h30M9 28h30"/><path d="M24 32v11m-5-5l5 5 5-5"/>',sole:'<path d="M6 40l7-20h22l7 20zM10 30h28M24 20v20"/><circle cx="24" cy="9" r="4"/><path d="M14 9h2M32 9h2M17 3l1 1M31 3l-1 1"/>',batteria:'<rect x="11" y="9" width="26" height="34" rx="4"/><path d="M19 9V5h10v4"/><path d="M26 16l-7 11h9l-6 10"/>',lente:'<path d="M8 20h10l22-13v34L18 28H8z"/><path d="M8 17v14"/>',lampo:'<path d="M27 4L10 27h12l-3 17 19-25H25z" fill="currentColor"/>',casa:'<path d="M6 23L24 7l18 16M11 20v21h26V20"/><path d="M20 41V29h8v12"/>',infissi:'<rect x="4" y="5" width="18" height="17" rx="2"/><path d="M13 5v17"/><rect x="26" y="5" width="18" height="17" rx="2"/><path d="M35 5v17"/><rect x="4" y="26" width="18" height="17" rx="2"/><path d="M13 26v17"/><rect x="26" y="26" width="18" height="17" rx="2"/><path d="M35 26v17"/>',suona:'<path d="M8 18h8l11-9v30l-11-9H8z"/><path d="M33 17c4 4 4 10 0 14M37 12c7 7 7 17 0 24"/>',muto:'<path d="M8 18h8l11-9v30l-11-9H8z"/><path d="M33 19l10 10M43 19L33 29"/>',pausa:'<path d="M17 10v28M31 10v28" stroke-width="6"/>'},rm=(i,e="")=>`<svg class="ico ${e}" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${FT[i]}</svg>`,Nl={infisso:{i:"finestra",n:"Infisso Sch\xFCco",t:"Scegli tu la finestra: resiste il triplo e isola da caldo e freddo.",v:"Dal vero: esistono versioni antieffrazione certificate."},infissi:{i:"infissi",n:"Infissi Sch\xFCco ovunque",t:"Anche le altre tre finestre diventano come la prima.",v:"Dal vero: meno spifferi e meno spesa per riscaldare.",serve:"infisso"},porta:{i:"porta",n:"Porta blindata",t:"I ladri ci mettono il triplo a forzare l\u2019ingresso.",v:"Dal vero: \xE8 uno dei punti pi\xF9 presi di mira."},inferriate:{i:"grata",n:"Inferriate su misura",t:"Le finestre a terra resistono il doppio.",v:"Dal vero: le costruiamo nella nostra officina."},cancello:{i:"cancello",n:"Cancello in ferro",t:"Per entrare in giardino bisogna scavalcare: pi\xF9 tempo per puntarli.",v:"Dal vero: disegnato e realizzato su misura."},tapparelle:{i:"tapparella",n:"Tapparelle motorizzate",t:"Tornano pronte in met\xE0 tempo.",v:"Dal vero: puoi chiuderle tutte con un tasto."},solare:{i:"sole",n:"Fotovoltaico con batteria",t:"Il faro dura il 60% in pi\xF9 e non teme i blackout.",v:"Dal vero: con la funzione di backup le luci restano accese anche senza rete."},accumulo:{i:"batteria",n:"Seconda batteria",t:"Il faro si ricarica quasi al doppio della velocit\xE0.",v:"Dal vero: di sera usi l\u2019energia prodotta di giorno.",serve:"solare"},lente:{i:"lente",n:"Faro pi\xF9 largo",t:"Con un colpo di luce ne prendi due o tre insieme.",v:""}},OT=["La luce!","Scappaaa!","Mamma mia!","Oh no!","Via via via!","Aiuto!","I miei occhi!"],po=He("#c"),Lf=He("#ui"),fe=new yf,zr,wn,F,Bl,yt,S,ft={},kt=0,En=1,Dn=1,Ze={},fv={3:{d:2,ms:4},2:{d:1.5,ms:4},1:{d:1,ms:2},0:{d:1},"-1":{d:.72}};function Fl(i){ft.n=i,document.documentElement.dataset.q=i+" "+JSON.stringify(ft.prove||[]);let e=fv[i],t=devicePixelRatio||1;ft.dpr=Be(t,e.d*(Bs&&i>=0?1.25:1)),ft.post=i>0,F.spot.castShadow=i>0,F.controluce.visible=i>0,F.aloni.visible=i<1,ft.gocce=i>=2?3e3:i===1?2e3:1100,am()}function BT(i){Fl(i);let e=wn.getContext(),t=new Uint8Array(4),n=()=>{Ol(),e.readPixels(0,0,1,1,e.RGBA,e.UNSIGNED_BYTE,t)};n(),n();let s=performance.now(),r=0;do n(),r++;while(r<6&&performance.now()-s<160);return(performance.now()-s)/r}function zT(){Ze.regia={},us(Y(.4,1.7,13.4),Y(.1,2.75,0),43),pv(.016);let i=Bs?2:3;for(;i>-1;i--){let e=BT(i);if((ft.prove??=[]).push([i,+e.toFixed(1)]),e<(i>1?13:20))break}Ze.regia=null,ft.n!==i&&Fl(i)}function am(){En=innerWidth,Dn=innerHeight,wn.setPixelRatio(ft.dpr),wn.setSize(En,Dn,!1);let i=En*ft.dpr|0,e=Dn*ft.dpr|0;ft.post&&Bl.misura(i,e,fv[ft.n].ms),wn.toneMapping=ft.post?jn:Ya,wn.toneMappingExposure=1.15,F.sc.traverse(h=>{h.material&&(h.material.needsUpdate=!0)});let t=En/Dn,n=t<1;yt.aspect=t;let s=n?5.75:t<1.5?7.6:8.7,r=n?21.5:15.6,a=Cf(s/((r-2.5)*t));a=rt(a,n?.3:.365),ft.base={p:Y(0,n?7.2:5,r),l:Y(0,n?2:3.35,0),fov:a*2*180/Lt},ft.vert=n;let o=ft.base.l.clone().sub(ft.base.p).normalize(),c=Y(0,1,0).addScaledVector(o,-o.y).normalize(),l=3.6,u=mo(a)*l;F.faro.scale.setScalar(u*(n?.34:.4)),F.faro.position.copy(ft.base.p).addScaledVector(o,l).addScaledVector(c,-u*(n?.8:.82));let f=e/(2*mo(a));F.part.material.uniforms.px.value=f,F.spruzzi.material.uniforms.px.value=f,F.neve.material.uniforms.px.value=f,document.body.classList.toggle("vert",n)}async function kT(){try{wn=new Rl({canvas:po,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!1})}catch{return Qx("Il tuo browser non riesce ad avviare la grafica 3D.")}wn.shadowMap.type=Ds,wn.info.autoReset=!1;let i=He("#barra i");i.style.width="15%";try{await Vx(document.currentScript?.dataset?.m||"/gioco3d/modelli.dat",e=>i.style.width=e*100+"%")}catch(e){return console.error(e),Qx("Non riesco a caricare il gioco. Controlla la connessione e ricarica la pagina.")}yt=new Jt(40,1,.08,400),F=Wx(wn),F.cam=yt,Yx(F),F.scintilla=()=>{S.fase==="gioco"&&fe.suona("scossa",.35)},Bl=new Mf(wn),F.lampo=0,F.scossa=0,F.alba=0,F.albaT=0,F.buio=1,F.buioT=1,Fl(Ul.has("q")?+Ul.get("q"):Bs?1:2),i.style.width="100%";for(let e of["ladro","corridore","talpa","scalatore","re"])lo(e,F).via();F.luna.shadow.autoUpdate=!1,F.luna.shadow.needsUpdate=!0,om(),wn.compile(F.sc,yt),Ol(),F.scena.castShadow=F.alberi.castShadow=!1,HT(),Ul.has("q")||zT(),addEventListener("resize",am),zr=Kx({W:F,Q:ft,st:Ze,suono:fe,inq:us,regia:zl,$:He,KF:oo,sfuma:kr,get S(){return S},scossa:e=>{F.scossa=rt(F.scossa,e)}}),He("#carica").classList.add("via"),VT(),hv&&(window.G={get S(){return S},W:F,Q:ft,R:De,cam:yt,passo:(e,t=1)=>{for(let n=0;n<t;n++)Lv(e)},disegna:Ol,premi:dv,lascia:Jp,punta:cm,tocca:dm,lampo:jp,scegli:Cv,ondata:xv,salta:Qp,THREE:Nr,vinci:Tv,perdi:mm,boss:em,suono:fe,r:wn,schermo:ti,fermo:0,film:zr,prossimo:zs,altraNotte:Av,inizia:Kp,attesa:nv,nasci:um}),nv(),fe.prepara("/gioco3d/musica/",["intro"]),requestAnimationFrame(Dv)}function HT(){let i=new Bt({colorWrite:!1,depthWrite:!1}),e=(t,n,s,r,a,o)=>{let c=new tt(new Yn(r,a,o),i);c.position.set(t,n,s),c.castShadow=!0,F.sc.add(c)};for(let t of[-7.4,7.4])e(t,.6,-1.5,.6,1.3,6.6),e(t,.6,7.2,.6,1.3,4);for(let t of[-6.35,6.35])e(t,1.6,1.2,.1,3.1,.1);for(let t of[-1.42,1.42])e(t,.25,1.35,.5,.5,.5),e(t,1.1,1.35,.5,.6,.5);e(-4.7,.4,3,.3,.8,.3)}function Qx(i){He("#carica").classList.remove("via"),He("#carica p").textContent=i,He("#barra").style.display="none"}function om(){S?.ladri?.forEach(i=>i.via()),S?.martelli?.forEach(i=>F.sc.remove(i.o)),S?.colpo?.an.remove(),S={fase:"intro",t:0,pausa:!1,vel:1,ladri:[],martelli:[],colpo:null,aiuto:0,onda:-1,punti:0,vite:De.vite,combo:0,comboT:0,comboMax:0,en:100,enMax:100,vuoto:0,car:0,pot:{},fermati:0,parate:0,mira:Y(0,2,0),mt:Y(0,2,0),fuoco:!1,fp:0,coda:[],cT:0,guide:{},re:null,buio:0,i:-1,notte:0,visti:{},comparse:[],ledK:null},F.ap.forEach(i=>{i.hp=i.max=De.ap.hp,i.top=!1,i.s=0,i.ct=0,i.cd=0,i.porto=0,i.v1.visible=!1,i.v0.visible=!0,i.c1&&(i.c1.visible=!1,i.c0.visible=!0),i.grata&&(i.grata.visible=!1),i.kt=oo}),F.pannelli.visible=F.batteria.visible=F.accu2.visible=!1,F.riparaRete(),F.tempo("pioggia"),F.buioT=1,fe.vento(0),F.cancelli.forEach(i=>i.visible=!1),F.albaT=0,Nn()}var qp=new Wa,jx=new se,Dt=Y(0,0,0),fi=Y(0,0,0);function ti(i){return Dt.copy(i).project(yt),{x:(Dt.x*.5+.5)*En,y:(-Dt.y*.5+.5)*Dn,ok:Dt.z<1}}function an(i){return fi.copy(i.g.position).setY(i.g.position.y+.95*i.taglia)}function cm(i,e){jx.set(i/En*2-1,-(e/Dn)*2+1),qp.setFromCamera(jx,yt);let t=qp.ray.origin,n=qp.ray.direction,s=1e9;n.y<-.001&&(s=-t.y/n.y);let r=(.25-t.z)/n.z;r>0&&r<s&&(s=r),s>60&&(s=60),S.mt.copy(t).addScaledVector(n,s),S.mt.x=rt(-9,Be(9,S.mt.x));let a=null,o=Bs?64:44;for(let c of S.ladri){if(!ls(c))continue;let l=ti(an(c)),u=sm(l.x-i,l.y-e);l.ok&&u<o&&(o=u,a=c)}S.agg=a}var ls=i=>!["fuga","dentro","via","sotto"].includes(i.st);function GT(i,e){let t=null,n=Bs?74:58;for(let s of S.ladri){if(s.tipo!=="talpa"||!["sotto","testa"].includes(s.st)||s.preso)continue;let r=ti(fi.copy(s.g.position).setY(s.st==="testa"?.75:.25)),a=sm(r.x-i,r.y-e);a<n&&(n=a,t=s)}return t}function ev(i,e){let t=null,n=1;for(let s of F.ap){let r=ti(s.p),a=ti(fi.copy(s.p).add(Y(.75,.83,0))),o=rt(Bs?30:20,hn(a.x-r.x)*1.12),c=rt(Bs?32:22,hn(a.y-r.y)*(s.porta?1.35:1.1)),l=rt(hn(i-r.x)/o,hn(e-r.y)/c);l<n&&(n=l,t=s)}return t}function dv(i,e){if(!S||S.pausa)return;if(S.fase==="posa"){let r=ev(i,e);r&&!r.porta&&!r.top&&mE(r);return}if(S.fase!=="gioco")return;let t=GT(i,e);if(t)return S.lentoG=0,jT(t);cm(i,e),S.fuoco=!0,S.lentoG=0;let n=ev(i,e);if(!n)return;(S.colpo?.a===n||S.ladri.some(r=>r.ap===n&&r.st==="scassa")||!S.agg||S.agg.st==="sale")&&dm(n)}function Jp(){S&&(S.fuoco=!1)}function VT(){let i=e=>{fe.sblocca(),!e.target.closest?.("button,a,.carta")&&(e.preventDefault?.(),po.setPointerCapture?.(e.pointerId),dv(e.clientX,e.clientY))};po.addEventListener("pointerdown",i),po.addEventListener("pointermove",e=>{S.fase==="gioco"&&!S.pausa&&(S.fuoco||e.pointerType==="mouse")&&cm(e.clientX,e.clientY)});for(let e of["pointerup","pointercancel"])po.addEventListener(e,Jp);addEventListener("blur",Jp),addEventListener("pointerdown",()=>fe.sblocca(),{capture:!0}),addEventListener("contextmenu",e=>e.preventDefault()),addEventListener("keydown",e=>{if(fe.sblocca(),e.repeat)return;if(e.key==="Escape"||e.key==="p")return Pl(!S.pausa);if(e.key===" "||e.key==="Enter"){if(S.fase==="attesa")return Kp();if(S.fase==="intro"||S.fase==="film")return Qp();S.fase==="gioco"&&e.key===" "&&(e.preventDefault(),jp())}let t={1:"gl",2:"gr",3:"ul",4:"ur",5:"porta"}[e.key];t&&S.fase==="gioco"&&!S.pausa&&dm(F.ap.find(n=>n.id===t))}),He("#salta").onclick=Qp,He("#bGioca").onclick=Kp,He("#bLampo").onclick=jp,He("#pausa").onclick=()=>Pl(!0),He("#riprendi").onclick=()=>Pl(!1),He("#ricomincia").onclick=()=>{Pl(!1),wv()},He("#audio").onclick=()=>{fe.attiva(!fe.on),tv()},tv(),document.addEventListener("visibilitychange",()=>{document.hidden?(S.fase==="gioco"&&Pl(!0),fe.sospendi(!0)):S.pausa||fe.sospendi(!1)})}function tv(){He("#audio").innerHTML=rm(fe.on?"suona":"muto"),He("#audio").setAttribute("aria-label",fe.on?"Togli il suono":"Attiva il suono")}function Pl(i){i&&!["gioco","scelta","posa"].includes(S.fase)||(S.pausa=i,S.fuoco=!1,He("#pp").classList.toggle("on",i),fe.sospendi(i))}function us(i,e,t){Ze.p=i,Ze.l=e,Ze.fov=t}function pv(i){let e=ft.base,t,n,s;if(Ze.regia)t=Ze.p,n=Ze.l,s=Ze.fov,En<Dn&&(s=2*Cf(mo(s*Lt/360)*Be(1.7,.8*Dn/En))*180/Lt);else{let a=S.mira.x*.045,o=(S.mira.y-2.5)*.03;if(Ze.ox=ht(Ze.ox||0,a,Be(1,i*3)),Ze.oy=ht(Ze.oy||0,o,Be(1,i*3)),t=Dt.copy(e.p).add(fi.set(Ze.ox+.12*Ht(kt*.4),Ze.oy+.05*Ht(kt*.53),0)).clone(),n=e.l.clone().add(Y(Ze.ox*1.6,Ze.oy,0)),s=e.fov,Ze.zoom>0){let c=Fr(0,1,Be(1,Ze.zoom));t.lerp(Ze.zp,c*.42),n.lerp(Ze.zl,c*.8)}}if(Ze.sf>0){Ze.sf=rt(0,Ze.sf-i/Ze.sd);let a=1-Fr(0,1,1-Ze.sf);t=t.clone().lerp(Ze.p0,a),n=n.clone().lerp(Ze.l0,a),s=ht(s,Ze.f0,a)}F.scossa*=Math.exp(-i*6);let r=$p?0:F.scossa;yt.position.copy(t),r>.002&&yt.position.add(Y(Ht(kt*71)*r,Ht(kt*83+1)*r,0)),yt.lookAt(n),r>.002&&(yt.rotation.z+=Ht(kt*63)*r*.05),hn(yt.fov-s)>.01&&(yt.fov=s,yt.updateProjectionMatrix())}function kr(i=1){Ze.p0=yt.position.clone(),Ze.l0=yt.position.clone().add(yt.getWorldDirection(Y(0,0,0)).multiplyScalar(14)),Ze.f0=yt.fov,Ze.sf=1,Ze.sd=i}function zl(i,e){Ze.regia={scene:i,i:-1,t:0,d:0,fine:e},mv()}function mv(i=0){let e=Ze.regia;if(!e)return;e.scene[e.i]?.dopo?.(),e.i++,e.t=i;let t=e.scene[e.i];if(F.spegniSaette(),!t){Ze.regia=null,e.fine?.();return}e.ev=(t.ev||[]).map(n=>({t:n[0],f:n[1]})),t.prima?.(),t.agg?.(Be(1,e.t/t.d),e.t,0)}function WT(i){let e=Ze.regia;if(!e)return;let t=e.scene[e.i];e.t+=i;for(let n of e.ev)!n.x&&e.t>=n.t&&(n.x=1,n.f());Ze.regia===e&&(t.agg?.(Be(1,e.t/t.d),Be(e.t,t.d),i),e.t>=t.d&&mv(e.t-t.d))}var XT=i=>i<.5?4*i*i*i:1-(-2*i+2)**3/2;function nv(){S.fase="attesa",F.faro.visible=!1,He("#avvio").classList.add("on"),fo&&(He("#avvio p").innerHTML=`Un amico ha fatto <b>${fo.toLocaleString("it-IT")}</b> punti. Tocca a te.`),zl([{d:1e9,agg(i,e){us(Y(-5.2+Ht(e*.09)*2.6,2.2+.4*Ht(e*.13),17.6),Y(-.2,4.1,0),41)}}])}async function Kp(){S.fase==="attesa"&&(S.fase="intro",fe.sblocca(),fe.prepara("/gioco3d/musica/",["intro"]),He("#avvio").classList.remove("on"),document.body.classList.add("film"),He("#salta").classList.add("on"),await Promise.race([Promise.all([fe.file.intro,fe.c?.resume?.()]),new Promise(i=>setTimeout(i,1500))]),S.fase==="intro"&&(S.sinc=fe.intro(),S.tF=0,zr.intro(qT),fe.prepara("/gioco3d/musica/",["notte0","notte1"])))}function gv(){Ze.regia=null,zr.didascalia(""),zr.congeda(),He("#salta").classList.remove("on"),He("#titolo").classList.remove("on"),document.body.classList.remove("film"),F.faro.visible=!0,F.scuro=0,F.buioT=1,F.ap.forEach(i=>i.kt=oo),S.accendi=0,S.ledK=null}function qT(){gv(),S.fase="gioco",S.mt.set(-3,1.2,3),S.en=S.enMax,fe.brano("notte",1.5,S.saltato?0:.7),S.saltato=0,Nn(),zs()}function YT(i,e){S.fase="film",S.fuoco=!1,ks(),document.body.classList.add("film"),He("#salta").classList.add("on"),i(()=>{gv(),Ze.sf>0||kr(.8),e()})}function Qp(){let i=Ze.regia;!i?.fine||!["intro","film"].includes(S.fase)||(kr(.7),F.flash=0,S.saltato=1,Ze.regia=null,i.scene[i.i]?.dopo?.(),i.fine())}function zs(){S.i++;let i={1:"boss",3:"tempesta",7:"alba"}[S.i];i&&fe.prepara("/gioco3d/musica/",[i]);let e=De.tappe[S.i];e==="dem"?em("demolitore"):e==="re"?em("re"):xv(e)}function lm(i){F.tempo(i);let e={pioggia:[.055,0],gelo:[.004,.1],tempesta:[.17,.34],caldo:[.002,0],nebbia:[.012,.04],finale:[.13,.24]}[i];fe.pioggia(e[0]),fe.vento(e[1])}function xv(i){S.onda=i;let e=De.tempo[i],t=()=>{lm(e),ZT(i)};if(fe.brano(e==="tempesta"||e==="finale"?"tempesta":"notte"),fe.tensione(De.tensione[i]),["gelo","tempesta","caldo","nebbia"].includes(e)&&!S.visti[e])return S.visti[e]=1,Nn(),YT(zr[e],t);e==="tempesta"&&F.guastaRete(),t()}function ZT(i){S.fase="gioco";let e=De.onde[i],t=De.notte.ritmo**S.notte;if(Array.isArray(e))S.coda=e.map(n=>n[0]==="W"?{w:1,d:n[1],k:n[2],l:n[3],a:n[4]}:{d:n[0]*De.ritmo[i]*t,k:n[1],l:n[2],a:n[3]});else{let n=Object.entries(e.tipi).flatMap(([r,a])=>Array(a).fill(r)),s=Wi([-1,1]);S.coda=Array.from({length:e.n},(r,a)=>(Math.random()<.68&&(s=-s),{d:a?(Math.random()<e.coppia?.3:e.ogni*qe(.75,1.3))*t:.5,k:Wi(n),l:s}))}S.cT=S.coda[0].d+(S.i?1.1:.4),S.saT=3,(S.i||S.notte)&&Pv(...UT[i]),Nn()}function $T(i){if(!S.re){if(S.coda.length){let e=S.coda[0];if(e.w&&Yp()||Yp()>=De.insieme[S.onda]+S.notte||(S.cT-=i,S.cT>0))return;S.coda.shift(),um(e.k,e.l,e.a),S.coda[0]&&(S.cT=S.coda[0].d);return}!Yp()&&!S.fineOnda&&(S.fineOnda=1.1),S.fineOnda&&(S.fineOnda-=i,S.fineOnda<=0&&(S.fineOnda=0,JT()))}}var Yp=()=>S.ladri.filter(i=>i.st!=="fuga").length;function vv(){let i=0;F.ap.forEach(e=>{i+=e.hp/e.max*60|0,e.hp=e.max,e.crepa=0}),S.punti+=i,S.en=S.enMax,S.fuoco=!1,S.combo=0,fe.suona("scelta"),Nn()}function JT(){if(vv(),S.vite<De.vite&&(S.vite++,Nn()),Df().length)return Rv();Pv("Ondata respinta",""),S.fase="respiro",S.fT=0}function um(i,e,t,n={}){let s=lo(i,F),r=De.tipi[i];Object.assign(s,{st:"entra",c:r.c*iv(),cm:r.c*iv(),v:r.v*qe(.93,1.07),lato:e,lit:0,stun:0,ap:null,tT:0,porta:!1,buio:0,boss:!1,muto:1}),s.g.position.set(e*9.3,0,3.5+qe(-.85,.85)),s.ry=-e*Lt/2,s.arnese(i!=="talpa"),s.bottino(!1),s.preso=0,s.urtati=null,s.b.sack.visible=!0;{let a=F.ap.filter(c=>i==="scalatore"?c.alto:!c.alto),o=t&&F.ap.find(c=>c.id===t);if(!o){let c=l=>S.ladri.filter(u=>u.ap===l&&ls(u)).length*3+(l.p.x*e<0?1.2:0)+Math.random()*1.4;o=a.sort((l,u)=>c(l)-c(u))[0]}s.ap=o,s.vie=_v(o,e)}return i==="talpa"?(s.st="sotto",s.mucchio(!0),s.g.visible=s.om.visible=!1,s.g.position.set(e*7,0,qe(4,5.4)),s.tane=[Y(e*qe(3.4,4.8),0,qe(4,5.2)),Y(-e*qe(1.6,3.4),0,qe(3.4,4.4)),Y(s.ap.p.x*1.05,0,2.5)],s.giro=0,s.tT=0):S.pot.cancello&&!n.dentro&&(s.scav=1),S.ladri.push(s),Object.assign(s,n),s}var KT=()=>De.forza[S.re&&S.re.tipo==="re"?8:S.onda]*(1+De.notte.forza*S.notte)*De.aiuto.forza**S.aiuto,iv=()=>De.coraggio[S.re&&S.re.tipo==="re"?8:S.onda]*(1+De.notte.coraggio*S.notte)*De.aiuto.coraggio**S.aiuto;function _v(i,e){let t=i.p.x,n=qe(-.18,.18);if(i.porta)return[Y(e*4,0,3.2),Y(e*1.3,0,2.7),Y(n*1.6,.24,1.3)];if(i.alto){let s=Math.sign(t);return[Y(e*5.2,0,2.6),...s!==e?[Y(s*2.6,0,2.6)]:[],Y(s*3.36,0,.72),Y(s*3.36,3.45,.46),Y(s*2.5,3.58,.4)]}return[Y(e*5,0,2.9),...Math.sign(t)!==e?[Y(-t*.9,0,2.7)]:[],Y(t+n,0,1.18)]}var Ll=(i,e)=>e<1.12&&hn(i)<1.18?.24:0;function Br(i,e,t,n){let s=i.g.position,r=fi.copy(e).sub(s),a=r.length();return a<.06?(s.copy(e),!0):(r.multiplyScalar(Be(1,t*n/a)),s.add(r),hn(r.x)+hn(r.z)>1e-5&&i.st!=="sale"&&(i.gira=Math.atan2(r.x,r.z)),a<=t*n)}function hm(i,e,t=9){if(i.gira==null)return;let n=(i.gira-i.ry)%(2*Lt);n>Lt&&(n-=2*Lt),n<-Lt&&(n+=2*Lt),i.ry+=n*Be(1,e*t),i.g.rotation.y=i.ry}function Hr(i,e){let t=i.g.position;i.porta&&(i.porta=!1,i.bottino(!1),S.punti+=300,Kt(an(i),"RECUPERATO!","verde"),fe.suona("moneta",7),F.sbuffo(an(i),14,{c:[[1.6,1.2,.3],[.7,1.5,.3]],luce:1,v:4,g:6,s:.3})),i.terra&&(i.terra.visible=!1),i.arnese(!1),S.en=Be(S.enMax,S.en+De.faro.premio),S.fermati++,S.fatti=(S.fatti||0)+1,fm(De.tipi[i.tipo].pt,an(i)),F.sbuffo(Dt.copy(t).setY(t.y+.2),8,{v:2.2,s:.5,o:.4}),F.sbuffo(an(i),9,{c:[[1.8,1.3,.35]],luce:1,v:3.6,g:5,s:.24}),fe.suona("urlo",{corridore:1.35,talpa:.72,scalatore:1.15}[i.tipo]||1),Math.random()<.5&&Kt(Dt.copy(t).setY(t.y+3.1),Wi(OT),"grido"),i.sq=1.32,e!=="luce"&&(F.scossa=rt(F.scossa,.05)),S.vel=Be(S.vel,.45),t.y>1?(i.st="cade",i.vy=2.2,i.vz=2.1):(i.st="salta",i.tT=.42,i.vy=0)}function fm(i,e){S.combo=S.comboT>0?S.combo+1:1,S.comboT=De.combo,S.comboMax=rt(S.comboMax,S.combo);let t=Be(5,S.combo),n=Math.round(i*t*(S.re?.35:1)/5)*5;S.punti+=n;let s=S.re?.tipo==="re"&&S.re.st!=="cieco";S.car=Be(100,S.car+(s?De.re.carica[S.re.seg]:De.lampo.carica+t)),Kt(e,`+${n}`+(t>1?`<small>x${t}</small>`:""),t>2?"oro grande":"oro"),t>1&&fe.suona("moneta",Be(8,t*2)),Nn()}function dm(i){if(S.colpo?.a===i)return lE(i);if(i.cd>0){fe.suona("vuoto"),i.no=1;return}i.ct=De.tapp.chiusa,i.t0=kt,i.cd=De.tapp.chiusa+(S.pot.tapparelle?De.tapp.attesaMot:De.tapp.attesa),i.attesa=i.cd,i.giu=1,fe.suona("serranda"),S.usate=(S.usate||0)+1;let e=0;for(let t of S.ladri)t.ap===i&&(t.st==="scassa"||t.st==="sfonda")&&(e++,t.c-=De.tapp.colpo*(i.alto?1.6:1),t.stun=1.25,t.sq=.6,F.sbuffo(an(t),12,{c:[[2,1.7,.5],[2,2,2]],luce:1,v:4,s:.32}),i.porta&&(t.g.position.z+=.5),t.c<=0?Hr(t,"sbam"):(fm(60,an(t)),fe.suona("stordito")));e&&(S.parate+=e,Kt(Dt.copy(i.p).add(Y(0,.5,.6)),i.porta?"PORTA IN FACCIA!":"SBAM!","sbam"),fe.suona("sbam"),F.scossa=.13,S.vel=.12,S.fermo=.07)}function jp(){if(!(S.fase!=="gioco"||S.car<100||S.pausa)){S.car=0,F.flash=1.1,F.lampo=1.4,F.scossa=.2,S.vel=.1,fe.suona("lampo"),Kt(Y(0,4,3),"LAMPO!","sbam grande");for(let i of[...S.ladri])if(ls(i)&&i.st!=="dentro"){if(i.boss)continue;i.c-=De.lampo.danno,i.stun=1,i.lit=1,i.c<=0&&Hr(i,"lampo")}S.re?.tipo==="re"&&hE(S.re),Nn()}}var ho;function QT(){if(ho)return ho.clone();let i=(n,s)=>{let r=n.attributes.position.count,a=new Float32Array(r*3);for(let c=0;c<r;c++)a.set(s,c*3);n.setAttribute("color",new je(a,3));let o=new tt(n,F.mMar||(F.mMar=xn({roughness:.4})));return o.castShadow=!0,o};ho=new Yt;let e=i(new oi(.06,.07,1.5,10),[.45,.24,.1]);e.position.y=.7;let t=i(new oi(.34,.34,.8,20),[.24,.5,.02]);t.rotation.z=Lt/2,t.position.y=1.5,ho.add(e,t);for(let n of[-1,1]){let s=i(new oi(.38,.38,.12,20),[.95,.62,.08]);s.rotation.z=Lt/2,s.position.set(n*.4,1.5,0),ho.add(s)}return ho.clone()}function jT(i){i.preso=1;let e=i.g.position,t=QT(),n=e.x>0?-1:1;t.position.set(e.x+n*1.5,i.st==="testa"?1.25:.55,e.z+.25),t.rotation.z=-n*.5,F.sc.add(t),S.martelli.push({o:t,l:i,d:n,t:0}),fe.suona("serranda")}function eE(i){for(let e of S.martelli){e.t+=i;let t=Be(1,e.t/.13);if(e.o.rotation.z=e.d*ht(-.5,Lt/2,t*t),t===1&&!e.f){e.f=1;let n=e.l,s=n.g.position;(ls(n)||n.st==="sotto")&&(s.y=0,n.g.visible=n.om.visible=!0,F.scossa=.12,S.vel=.12,S.fermo=.06,fe.suona("toc"),F.sbuffo(Dt.copy(s).setY(.3),24,{c:[[.2,.11,.06],[.32,.2,.1]],v:4,vy:2.5,g:11,s:.22,d:.9}),F.sbuffo(Dt.copy(s).setY(1),10,{c:[[2,1.7,.5]],luce:1,v:4,s:.3}),Kt(Dt.copy(s).setY(1.7),"TOC!","sbam"),Hr(n,"toc"),n.sq=.45)}e.t>.3&&e.o.scale.setScalar(rt(.01,1-(e.t-.3)/.14)),e.t>.44&&(e.x=1,F.sc.remove(e.o))}S.martelli=S.martelli.filter(e=>!e.x)}function yv(i,e){i.hp=rt(0,i.hp-e),i.crepa=1-i.hp/i.max,i.botta=1}function tE(i,e){let t=i.g.position,n=De.tipi[i.tipo];i.fase+=e*2;let s="furtivo",r=ls(i)&&!i.boss&&hn(t.x)<7.7&&pm(i);if(i.lit+=((r?S.fp:0)-i.lit)*Be(1,e*10),i.u.luce.value=i.lit,r&&S.fp>.35&&!["salta","cade","dentro"].includes(i.st)){if(i.c-=De.faro.danno*S.fp*e,i.buio=1.2,i.muto&&(i.muto=0,i.sq=1.18),i.c<=0)return Hr(i,"luce")}else i.buio-=e,i.buio<0&&(i.c=Be(i.cm,i.c+9*e));let a=1-i.lit*.8;if(i.stun>0){i.stun-=e,Os(i,"stordito",e),i.fase+=e*5;return}if(F.tempoN==="gelo"&&i.st==="entra"&&hn(t.x)<7&&Math.random()<e*.12){i.stun=1.15,i.sq=.5,fe.suona("scivolone"),Kt(Dt.copy(t).setY(t.y+2.2),"Ops!","grido"),F.sbuffo(t,8,{v:2,s:.4,o:.6,c:[[.9,.95,1.05]]});return}switch(i.st){case"entra":{if(i.scav&&hn(t.x)<7.95){i.scav=0,i.st="scavalca",i.tT=0;break}let o=i.v*a,c=i.vie[0];i.fase+=e*o*(i.tipo==="corridore"?3.1:4.1),s=i.tipo==="corridore"?"corsa":"furtivo",Br(i,c,o,e)&&(i.vie.shift(),i.vie.length?i.vie[0].y>2&&(i.st="sale",i.gira=Lt):(i.st="scassa",i.tT=0)),i.st==="entra"&&(t.y=ht(t.y,Ll(t.x,t.z),Be(1,e*14)));break}case"scavalca":{i.tT+=e*a/1.7;let o=Be(1,i.tT);t.x=i.lato*ht(7.95,6.85,Fr(.3,.8,o)),t.y=Ht(Be(1,o*1.05)*Lt)*1.95,i.gira=-i.lato*Lt/2,s=o<.45?"sale":o<.75?"scavalca":"volo",i.fase+=e*5,o>=1&&(t.y=0,i.st="entra",i.sq=.7);break}case"sale":{s="sale",i.fase+=e*7*a,i.gira=Lt,Br(i,i.vie[0],1.45*a,e)&&(i.vie.shift(),i.vie.length||(i.st="scassa"));break}case"scassa":{s="scassa",i.gira=Lt;let o=i.ap;i.fase+=e*9,o.ct<=0&&(yv(o,n.s*KT()*a*e*(o.grata?.visible?De.ap.grata:1)),i.tT-=e,i.tT<0&&(i.tT=.42,fe.suona("scasso"),F.sbuffo(Dt.copy(o.p).setZ(.3).setY(o.p.y+qe(-.4,.4)),3,{c:[[2.2,1.5,.4]],luce:1,v:2,g:6,s:.14})),o.hp<=0&&sE(i,o)),S.guide.tap||(S.guide.tap=1,S.vel=.3,S.lentoG=1.6,wi("tap",o.porta?"<b>Tocca la porta</b> per sbattergliela in faccia":"<b>Tocca la finestra</b>: SBAM, tapparella!",o,6));break}case"sotto":{let o=i.tane[i.giro],c=i.terra;if(i.preso)return;c.position.set(t.x,-.02+.03*Ht(kt*21),t.z),c.rotation.y+=e*2,c.scale.setScalar(1.3+.1*Ht(kt*17)),i.tT-=e,i.tT<0&&(i.tT=.3,fe.suona("scava",.8),F.sbuffo(Dt.copy(t).setY(.15),4,{c:[[.2,.11,.06],[.32,.2,.1]],v:1.4,vy:1.8,g:9,s:.15,d:.7})),Br(i,o,De.talpa.v,e)&&(c.position.set(t.x,0,t.z),F.sbuffo(Dt.copy(t).setY(.2),14,{c:[[.2,.11,.06],[.32,.2,.1]],v:2.6,vy:2.6,g:11,s:.18,d:.8}),fe.suona("scava",1.4),i.g.visible=!0,i.ry=i.gira=Math.atan2(F.faro.position.x-t.x,F.faro.position.z-t.z),i.giro<De.talpa.giri?(i.st="testa",i.tT=i.tT0=De.talpa.testa[i.giro],t.y=-1.45,S.guide.talpa||(S.guide.talpa=1,S.vel=.35,S.lentoG=1.6,wi("talpa","<b>Tocca la talpa</b>: una martellata e se ne va",{p:Dt.copy(t).setY(.7).clone()},5))):(i.om.visible=!0,i.mucchio(!1),i.arnese(!0),i.st="entra",i.vie=[Y(t.x,0,1.9),..._v(i.ap,i.lato).slice(-1)],i.sq=1.4));return}case"testa":{s="sbuca",i.tT-=e*a,i.fase+=e;let o=(i.tT0-i.tT)/.22,c=i.tT/.2;i.preso||(t.y=-1.45+1.13*rt(0,Be(1,o,c))+.03*Ht(kt*7)),i.tT<=0&&!i.preso&&(S.gAp&&S.guide.talpa===1&&(S.guide.talpa=2,ks()),i.g.visible=!1,t.y=0,i.giro++,i.st="sotto",i.tT=0);break}case"dentro":if(i.tT-=e,i.tT<=0){let o=i.ap;i.g.visible=i.om.visible=!0,i.st="ruba",i.porta=!0,i.bottino(!0),i.b.sack.visible=!1,i.arnese(!1),i.c=i.cm=De.ruba.c,t.set(o.p.x,o.alto?o.p.y-.8:Ll(o.p.x,.9),o.alto?.6:1),o.alto&&(i.vy=1.5,i.vz=2.4,i.giu=1),i.sq=1.25,i.vie=[Y(o.p.x*1.15+(o.porta?i.lato*1.4:0),0,2.9),Y(i.lato*9.6,0,3.5)],o.hp=o.max*.45,fe.suona("moneta",0),Kt(an(i),"Ha preso qualcosa!","rosso"),S.guide.ruba||(S.guide.ruba=1,wi("ruba","Sta scappando col <b>bottino</b>: illuminalo prima che esca!",null,4))}return;case"ruba":{if(i.giu){i.vy-=13*e,t.y+=i.vy*e,t.z+=i.vz*e,t.y<=0&&(t.y=0,i.giu=0,i.sq=.6,F.sbuffo(t,8,{v:2,s:.5,o:.4})),Os(i,"volo",e);return}s="corsa";let o=De.ruba.v*a;i.fase+=e*o*3.3,t.y=ht(t.y,Ll(t.x,t.z),Be(1,e*14)),Br(i,i.vie[0],o,e)&&(i.vie.shift(),i.vie.length||(S.vite=rt(0,S.vite-1),i.st="via",S.fatti++,fe.suona("perso"),F.scossa=.12,He("#vite").children[S.vite]?.classList.add("persa"),Kt(Y(i.lato*5.2,2.4,3.5),"Rubato!","rosso grande"),Nn(),S.vite<=0&&mm()));break}case"salta":s="volo",i.tT-=e,i.fase+=e*8,t.y=Ll(t.x,t.z)+rt(0,Ht((1-i.tT/.42)*Lt))*.75,i.tT<=0&&iE(i);break;case"cade":s="volo",i.fase+=e*8,i.vy-=14*e,t.y+=i.vy*e,t.z+=i.vz*e,t.y<=0&&(t.y=0,i.sq=.5,F.scossa=rt(F.scossa,.06),fe.suona("passo",.7),F.sbuffo(t,12,{v:2.6,s:.6,o:.45}),i.st="salta",i.tT=.3);break;case"fuga":{s="panico",i.fase+=e*13,t.y=ht(t.y,Ll(t.x,t.z),Be(1,e*14)),Br(i,i.vie[0],6.1,e)&&(i.vie.shift(),i.vie.length||(i.st="via")),Math.random()<e*9&&F.sbuffo(Dt.copy(t).setY(.15),1,{v:.5,s:.38,o:.3}),nE(i);break}}if(i.lit>.3&&["entra","testa"].includes(i.st)){s="abbaglia";let o=F.faro.position;i.gira=Math.atan2(o.x-t.x,o.z-t.z)}hm(i,e,i.st==="fuga"?14:9),Os(i,s,e)}function nE(i){for(let e of S.ladri){if(e===i||e.boss||!["entra","ruba","scavalca"].includes(e.st)||e.giu||(i.urtati||=[]).includes(e))continue;let t=i.g.position,n=e.g.position;sm(t.x-n.x,t.z-n.z)>.95||n.y>1||(i.urtati.push(e),e.c-=De.strike,e.stun=1,e.sq=.55,F.scossa=rt(F.scossa,.06),F.sbuffo(an(e),9,{c:[[2,1.7,.5],[2,2,2]],luce:1,v:3.6,s:.28}),fe.suona("stordito"),e.c<=0&&(Kt(an(e).setY(2.7),"STRIKE!","sbam"),Hr(e,"strike")))}}function iE(i){let e=i.g.position,t=hn(e.x)>1?Math.sign(e.x):i.lato||1;i.st="fuga",i.vie=[...e.z<2?[Y(e.x+t*1.1,0,2.8)]:[],Y(t*10,0,3.5+qe(-.6,.6))],i.fase=Math.random()*6}function sE(i,e){for(let t of S.ladri)t!==i&&t.ap===e&&t.st==="scassa"&&(t.tT=.5);i.st="dentro",i.tT=De.ruba.dentro,i.g.visible=i.om.visible=!1,fe.suona(e.porta?"sbam":"vetro"),F.scossa=.16,F.sbuffo(Dt.copy(e.p).setZ(.3),20,{c:[[1.4,1.6,1.9]],luce:1,v:3.6,g:7,s:.22}),Kt(e.p,"Sono entrati!","rosso"),e.rotta=1}function pm(i){let e=F.faro.position;Dt.copy(S.mira).sub(e).normalize();for(let t of[.55,1.25]){fi.copy(i.g.position).setY(i.g.position.y+t*i.taglia).sub(e);let n=fi.length();if(fi.dot(Dt)/n>im(ft.ang+.32*i.taglia/n))return!0}return!1}var rE={re:{nome:"Il Re<br>dei Ladri",sotto:"Porta gli occhiali da sole. Di notte.",segm:3,guida:"Con gli occhiali la luce non gli fa niente. Fai scappare i complici, poi <b>usa il lampo</b>!"},demolitore:{nome:"Il<br>Demolitore",sotto:"Maschera da saldatore. La luce non la sente.",segm:2,guida:"La maschera ferma la luce. Quando alza la mazza, <b>tocca dove sta per colpire</b>!"}};function em(i){He("#cartello").classList.remove("on");let e=rE[i],t=i==="re"?De.re:De.dem,n=t.hp*(1+De.notte.coraggio*S.notte)*De.aiuto.coraggio**S.aiuto;S.fase="bossintro",S.fuoco=!1,S.coda=[],ks();let s=lo(i,F),r=s.taglia/2.05;Object.assign(s,{st:"arriva",boss:!0,N:t,segm:e.segm,seg:0,c:n,cm:n,lit:0,stun:0,lato:1,tT:0,ap:null,bot:null,ult:null}),s.g.position.set(8.4,0,5.1),s.ry=s.gira=-Lt/2,S.re=s,S.ladri.push(s),fe.brano(null,.8),lm(i==="re"?"finale":"pioggia"),(S.i>5||S.rottaRete)&&(F.rotta||F.guastaRete()),He("#nome").innerHTML=`<b>${e.nome}</b><span>${e.sotto}</span>`,He("#bre").innerHTML="<div><i></i></div>".repeat(e.segm),document.body.classList.add("film"),zl([{d:1.6,prima(){s.posa="marcia",s.fase=0},agg(a,o,c){us(Y(1.9-.3*a,.7,8.2),Y(6.6-1.9*a,1.9*r,5.1),46),s.g.position.x=8.4-2.6*a,s.fase+=c*5.9},ev:[[.27,()=>{fe.suona("passo"),F.scossa=.08}],[.8,()=>{fe.suona("passo"),F.scossa=.1}],[1.33,()=>{fe.suona("passo"),F.scossa=.12}]]},{d:2.4,prima(){s.ry=s.gira=-.25,s.g.rotation.y=-.25,s.g.position.set(4.7,0,5),s.posa=i==="re"?"sfida":"fermo",He("#nome").classList.add("on")},agg(a){let o=1-(1-a)**3;us(Y(4.2-.25*o,2*r,5+(4.4-.9*o)*(.35+.65*r)),Y(4.72,2.5*r,5),i==="re"?32:36)},ev:[[.12,()=>{F.saetta(Y(12,32,-26),Y(9,5,-28),{w:.14,k:1.4}),F.scossa=.08,fe.suona("tuono",1),fe.suona("ruggito")}]],dopo(){He("#nome").classList.remove("on")}}],()=>{kr(.8),document.body.classList.remove("film"),S.fase="gioco",fe.brano("boss",.4),s.posa=null,s.st="pensa",ft.vert&&(s.g.position.x=3.8),s.tT=1.4,s.prox=3,Nn(),wi("capo",e.guida,null,5.5)})}function Mv(i,e,t){S.fase!=="gioco"||i.st==="finito"||(i.prox-=e,i.prox<=0&&S.ladri.filter(n=>!n.boss&&n.st!=="fuga").length<i.N.complici[i.seg]&&(i.prox=i.N.banda[i.seg],um(Wi(t),Wi([-1,1]))))}function Sv(i,e,t){t&&S.fp>.35?(i.c-=i.N.danno*S.fp*e,i.sq=1+.03*Ht(kt*40),i.u.colpo.value=rt(0,.022+.022*Ht(kt*34)),Math.random()<e*14&&F.sbuffo(an(i),1,{c:[[2,1.4,.4]],luce:1,v:3,s:.3,g:3})):i.u.colpo.value=0,Nn(1)}function aE(i,e){let t=i.g.position;i.fase+=e*2.4;let n="sfida",s=F.faro.position,r=pm(i);i.lit+=((r?S.fp:0)-i.lit)*Be(1,e*10),i.u.luce.value=i.lit*.4,i.tT-=e,Mv(i,e,[["ladro","corridore"],["ladro","corridore","scalatore"],["corridore","scalatore","ladro"]][i.seg]);let a=()=>{i.st="chiama",i.tT=1.1,fe.suona("fischio"),Kt(an(i).setY(4),Wi(["Prendete tutto!","Forza, dentro!","Voi due, alle finestre!"]),"grido"),i.prox=Be(i.prox,.25)};switch(i.st){case"pensa":i.gira=Math.atan2(s.x-t.x,s.z-t.z),r&&S.fp>.5&&!S.guide.occh&&(S.guide.occh=1,Kt(an(i).setY(3.6),"Eh eh eh\u2026 occhiali!","grido")),i.tT<=0&&(i.st="cammina",i.dest=Y((t.x>0?-1:1)*qe(4.2,4.9)*(ft.vert?.8:1),0,qe(4.6,5.4)),Math.random()<.35&&a());break;case"cammina":n="marcia",i.fase+=e*4.2;{let o=i.passo||0;i.passo=(o+e*2.1)%1,i.passo<o&&(fe.suona("passo",.8),F.scossa=rt(F.scossa,.035))}(Br(i,Dt.set(i.dest.x,0,hn(t.x)<3.6?6.7:ht(t.z,5,.05)).clone(),3.1,e)||hn(t.x-i.dest.x)<.1)&&a();break;case"chiama":n="lancia",i.gira=Math.atan2(-t.x,-t.z),i.tT<=0&&(i.st="pensa",i.tT=i.N.attesa[i.seg]);break;case"cieco":{if(n="abbaglia",i.gira=Math.atan2(s.x-t.x,s.z-t.z),i.fase+=e*3,Sv(i,e,r),i.c<=0){if(i.u.colpo.value=0,i.seg===i.segm-1)return bv(i);i.seg++,i.c=i.cm,rv(i,!0),F.scossa=.25,fe.suona("ruggito"),S.punti+=1e3,Kt(an(i).setY(4),"+1000","oro grande"),i.st="pensa",i.tT=2}else i.tT<=0&&(i.u.colpo.value=0,rv(i,!1),i.st="pensa",i.tT=1.2);break}case"finito":n="volo",i.fase+=e*5;break}i.st!=="finito"&&hm(i,e,7),Os(i,i.posa||n,e)}function oE(i,e){let t=i.g.position;i.fase+=e*2.2;let n="fermo",s=F.faro.position,r=pm(i);switch(i.lit+=((r?S.fp:0)-i.lit)*Be(1,e*10),i.u.luce.value=i.lit*.4,i.tT-=e,Mv(i,e,[["corridore","ladro"],["corridore","ladro","scalatore"]][i.seg]),i.masc.rotation.x+=((i.st==="cieco"||i.st==="finito"?-1.35:0)-i.masc.rotation.x)*Be(1,e*12),i.st){case"pensa":if(i.gira=Math.atan2(s.x-t.x,s.z-t.z),i.tT<=0){let a=F.ap.filter(o=>!o.alto&&o!==i.ult);i.ap=i.ult=Wi(a),i.vie=[Y(i.ap.p.x*1.1,0,3.7),Y(i.ap.p.x*1.02,0,2.15)],i.st="cammina",i.colpi=i.seg?3:2}break;case"cammina":n="marcia",i.fase+=e*5.2;{let a=i.passo||0;i.passo=(a+e*2.3)%1,i.passo<a&&(fe.suona("passo",.8),F.scossa=rt(F.scossa,.035))}r&&S.fp>.5&&!S.guide.masc&&(S.guide.masc=1,Kt(an(i).setY(3.2),"Non vedo e non sento!","grido")),Br(i,i.vie[0],2.9+i.seg*.5,e)&&(i.vie.shift(),i.vie.length||sv(i));break;case"alza":n="alza",i.gira=Lt;break;case"batte":n="batte",i.gira=Lt,i.tT<=0&&(--i.colpi>0?sv(i):(i.st="pensa",i.tT=.9));break;case"cieco":{if(n="stordito",i.gira=Math.atan2(s.x-t.x,s.z-t.z),i.fase+=e*4,t.z=ht(t.z,3.3,Be(1,e*2)),Math.random()<e*4&&F.sbuffo(Dt.copy(t).setY(3.25),1,{c:[[2.4,2,.6]],luce:1,v:1,s:.3}),Sv(i,e,r),i.c<=0){if(i.u.colpo.value=0,i.seg===i.segm-1)return bv(i);i.seg++,i.c=i.cm,F.scossa=.2,fe.suona("ruggito"),S.punti+=600,Kt(an(i).setY(3.6),"+600","oro grande"),i.st="pensa",i.tT=1.4}else i.tT<=0&&(i.u.colpo.value=0,i.st="pensa",i.tT=.8);break}case"finito":n="volo",i.fase+=e*5;break}i.st!=="finito"&&hm(i,e,7),Os(i,i.posa||n,e)}function sv(i){i.st="alza";let e=Pf("scegli bersaglio");Lf.append(e),S.colpo={a:i.ap,l:i,t:0,d:De.dem.carica*(i.seg?.85:1),an:e}}function cE(i){let e=S.colpo;if(!e)return;if(e.l.st!=="alza"||S.fase!=="gioco"){e.an.remove(),S.colpo=null;return}e.t+=i/e.d;let t=ti(e.a.p),n=ti(fi.copy(e.a.p).setY(e.a.p.y+.85)),s=hn(n.y-t.y)*2.3,r=s*(e.a.porta?1.45:1);e.an.style.cssText=`width:${s}px;height:${r}px;transform:translate(${t.x-s/2}px,${t.y-r/2}px)`,e.t>=1&&(e.an.remove(),S.colpo=null,uE(e))}function lE(i){let e=S.colpo.l,t=i.p.clone().setZ(.2);S.colpo.an.remove(),S.colpo=null,i.ct=De.tapp.chiusa,i.cd=0,i.giu=1,S.parate++,fe.suona("serranda"),fe.suona("martello"),fe.suona("parata"),F.scossa=.22,S.vel=.12,S.fermo=.09,F.sbuffo(t,26,{c:[[3,2.4,.8],[2,2,2.6]],luce:1,v:6,g:6,s:.32}),Kt(Dt.copy(i.p).add(Y(0,.9,.6)),"CLANG!","sbam grande"),fm(150,t),e.st="cieco",e.tT=De.dem.stordito,e.sq=.7,S.en=rt(S.en,S.enMax*.8),S.vuoto=0,S.guide.cieco2||(S.guide.cieco2=1,wi("cieco","La maschera \xE8 saltata: <b>tieni la luce su di lui!</b>",null,3))}function uE(i){let e=i.l,t=i.a,n=t.p.clone().setZ(.2);e.st="batte",e.tT=.62,e.sq=.86,fe.suona("martello"),fe.suona(t.porta?"sbam":"vetro"),F.scossa=.24,F.sbuffo(n,24,{c:t.top?[[2.4,2,1]]:[[.9,1.3,1.7],[1.6,1.2,.7]],luce:1,v:4.6,g:8,s:.24}),yv(t,(t.top?De.dem.bottaTop:De.dem.botta)*De.aiuto.forza**S.aiuto),t.hp<=0&&(t.hp=t.max*.5,t.crepa=.5,S.vite=rt(0,S.vite-1),fe.suona("perso"),Kt(t.p,"Sfondato!","rosso grande"),e.colpi=1,Nn(),S.vite<=0&&mm())}function hE(i){if(["cieco","finito"].includes(i.st)||S.fase!=="gioco")return;let e=i.cor.getWorldPosition(Y(0,0,0));F.saetta(Y(e.x+qe(-3,3),32,e.z-9),e,{w:.2,rami:7,d:.7,k:1.7}),F.sbuffo(e,34,{c:[[3,3.6,6],[4,4,4],[3,2.4,.8]],luce:1,v:6,g:7,s:.32}),F.sbuffo(e,10,{c:[[.03,.03,.035]],v:1.2,vy:1.6,s:.8,d:1.5,o:.7,r:.4,cr:2}),fe.suona("tuono",1.2),fe.suona("scossa"),F.scossa=.32,S.vel=.12,S.fermo=.12,i.sq=1.35,S.en=S.enMax,S.vuoto=0,i.occ.visible=!1;let t=i.occV||(i.occV=Rt("occhiali",i.occ.material));i.occ.getWorldPosition(t.position),t.scale.setScalar(2),t.rotation.set(0,i.ry,0),F.sc.add(t),S.volanti=(S.volanti||[]).concat({o:t,v:Y(qe(-2,2),7,3),w:Y(9,4,6)}),Kt(Dt.copy(e).setY(e.y+.7),"OCCHIALI KO!","sbam grande"),fe.suona("vetro"),i.st="cieco",i.tT=De.re.abbagliato,S.guide.cieco||(S.guide.cieco=1,wi("cieco","Adesso! <b>Tieni la luce su di lui</b>",null,3))}function rv(i,e){i.occ.visible=!0,Kt(an(i).setY(4.1),e?"Ne ho un altro paio!":"Occhiali di riserva!","grido")}function bv(i){let e=i.tipo==="re";ks(),S.fase="finale",S.fuoco=!1,i.st="finito",S.vel=.18,S.lentoG=.9,F.flash=.9,F.scossa=.35,fe.suona("lampo"),fe.suona("ruggito"),fe.brano(null,.5),S.punti+=e?2500:1200,S.colpo?.an.remove(),S.colpo=null,S.ladri.filter(o=>!o.boss&&ls(o)&&o.st!=="dentro").forEach(o=>Hr(o,"luce")),S.ladri.filter(o=>["dentro","sotto"].includes(o.st)).forEach(o=>o.st="via");let t=e?i.cor:i.mazza,n=t.clone();n.scale.setScalar(i.taglia),t.getWorldPosition(n.position),F.sc.add(n),t.visible=!1,S.volanti=(S.volanti||[]).concat({o:n,v:Y(-1.4,9.5,1.6),w:Y(3,8,2),resta:e}),e&&(S.corona=n);let s=i.g.position.x,r=s>0?1:-1,a=0;zl([{d:1.5,agg(o){let c=i.g.position;c.y=Ht(Be(1,o*1.25)*Lt)*1.4,us(Y(s-1.4*r,1.5,c.z+6.2),Y(s,2.2+c.y*.5,c.z),40),F.sbuffo(an(i),1,{c:[[2,1.6,.5]],luce:1,v:5,g:4})}},{d:e?2.3:1.7,prima(){fe.suona("urlo",.55),i.g.position.y=0,a=1},agg(o,c,l){let u=i.g.position;i.posa="panico",i.fase+=(l||.016)*10.5,i.ry=i.gira=r*Lt/2,i.g.rotation.y=i.ry,u.x+=r*5.1*(l=Be(.05,l||.016)),(c*5|0)!==i.pp&&(i.pp=c*5|0,fe.suona("passo",.7),F.scossa=rt(F.scossa,.05),F.sbuffo(Dt.copy(u).setY(.2),5,{v:1.6,s:.7,o:.4})),us(Y(s-2.6*r,1.3,u.z+6.6),Y(s+r*Be(ft.vert?6.5:3.4,o*(ft.vert?9:4)),1.7,u.z),44)}}],()=>{i.st="via",S.re=null,Nn(),e?Tv():(kr(1),fe.brano("notte"),fe.tensione(1),vv(),Df().length?Rv():zs())})}function Tv(){ks(),F.faro.visible=!1,S.fase="vittoria",S.vinto=!0,S.pioggia=0,F.albaT=1,F.buioT=1,F.ap.forEach(e=>{e.kt=.7,e.hp=e.max,e.crepa=0,e.ct=0}),fe.brano("alba",1.2),F.tempo("sereno"),F.riparaRete(),fe.pioggia(0),fe.vento(0),fe.suona("vinto"),setTimeout(()=>fe.suona("uccelli"),2600),S.punti+=S.vite*3e3,Nn();let i=ft.base;He("#ui").classList.add("zitta"),zl([{d:5.4,agg(e){let t=XT(e);us(Y(ht(-6.2,0,t),ht(2.1,i.p.y*.86,t),ht(11.5,i.p.z*(En<Dn?.86:.93),t)),Y(ht(-.6,0,t),ht(3.6,3.1,t),0),ht(40,En<Dn?2*Cf(mo(i.fov*Lt/360)/Be(1.7,.8*Dn/En))*180/Lt:i.fov,t))}}],()=>{Ze.regia={scene:[{d:1e9,agg(e,t){let n=Ht(t*.11)*.42,s=i.p.z*(En<Dn?.86:.93);us(Y(Ht(n)*s,i.p.y*.86,im(n)*s),Y(En>Dn*1.25?2.6:0,En<Dn?-.2:3.1,0),En<Dn?2*Cf(mo(i.fov*Lt/360)/Be(1.7,.8*Dn/En))*180/Lt:i.fov)}}],i:0,t:0,ev:[]},kr(1.2),Ev(!0)})}function mm(){S.fase==="gioco"&&(ks(),S.fase="sconfitta",S.fuoco=!1,fe.brano(null,.8),S.vel=.3,S.lentoG=1,F.ap.forEach(i=>{i.kt=0}),F.buioT=0,S.colpo?.an.remove(),S.colpo=null,setTimeout(()=>Ev(!1),1500))}function Ev(i){He("#ui").classList.add("zitta");let e=He("#fine"),t=i?S.vite>=5?3:S.vite>=3?2:1:0,n=fo?S.punti>fo?`Sfida vinta: l\u2019amico era a ${fo.toLocaleString("it-IT")}.`:`Per battere l\u2019amico servono ${fo.toLocaleString("it-IT")} punti.`:"";e.innerHTML=`<div class="pan"><h2>${i?"Casa salva!":"Casa svaligiata"}</h2>${i?`<div class="stelle">${[0,1,2].map(s=>`<svg viewBox="0 0 48 48" class="${s<t?"si":""}" style="--i:${s}"><path d="M24 4l6 13 14 2-10 10 2 15-12-7-12 7 2-15L4 19l14-2z"/></svg>`).join("")}</div>`:`<p>${S.re?S.re.tipo==="re"?"Il Re dei Ladri ha avuto la meglio.":"Il Demolitore ha avuto la meglio.":`Ti sei fermato all\u2019ondata ${S.onda+1} di 8.`} ${Object.keys(S.pot).length?"I potenziamenti restano tuoi: riprova da qui.":"Riprova: ora sai da dove arrivano."}</p>`}<div class="pt">${S.punti.toLocaleString("it-IT")}<span>punti</span></div><div class="num"><div><b>${S.fermati}</b>ladri in fuga</div><div><b>${S.parate}</b>tapparelle in faccia</div><div><b>x${rt(1,S.comboMax)}</b>serie migliore</div></div>${n?`<p>${n}</p>`:""}<div class="bt">${i?'<button class="b1" id="condividi">Sfida un amico</button>':'<button class="b1" id="riprova">Riprova da qui</button>'}<button class="b2" id="${i?"ancora":"dacapo"}">${i?"Un\u2019altra notte":"Ricomincia"}</button></div>${i?'<p class="nota">Tieni la casa cos\xEC com\u2019\xE8, ma i ladri tornano pi\xF9 agguerriti. <button id="dacapo">Riparti da zero</button></p>':""}<a class="casa" href="/#contatti">Vuoi infissi cos\xEC anche a casa tua? <b>Chiedi un preventivo gratuito</b></a></div>`,e.classList.add("on"),He("#dacapo").onclick=()=>wv(),i?(He("#condividi").onclick=dE,He("#ancora").onclick=Av):He("#riprova").onclick=fE}function gm(){F.faro.visible=!0,He("#fine").classList.remove("on"),He("#ui").classList.remove("zitta"),Ze.regia=null,kr(.9),S.corona&&F.sc.remove(S.corona),(S.volanti||[]).forEach(i=>F.sc.remove(i.o)),F.alba=F.albaT=0,F.buioT=1,document.body.classList.remove("film","scelta"),Ze.zoom=0}function wv(){let i=S.guide;gm(),He("#carte").classList.remove("on"),F.ap.forEach(e=>{e.mark?.remove(),e.mark=null}),om(),S.guide=i,S.fase="gioco",fe.brano("notte"),zs()}function fE(){let i=S,e=Be(De.aiuto.max,i.aiuto+1),t=F.ap.filter(n=>n.top&&!n.porta).map(n=>n.id);gm(),om(),Object.assign(S,{guide:i.guide,fermati:i.fermati,parate:i.parate,comboMax:i.comboMax,notte:i.notte,visti:i.visti,aiuto:e,onda:i.onda,i:i.i-1});for(let n in i.pot)tm(n,!0);F.ap.forEach(n=>{t.includes(n.id)&&If(n)}),i.i>5&&F.guastaRete(),S.punti=0,Nn(),zs()}function Av(){gm(),S.notte++,S.aiuto=0,S.vite=De.vite,S.i=-1,S.vinto=!1,S.volanti=[],lm("pioggia"),fe.brano("notte"),zs()}async function dE(){let i=He("#condividi");i.disabled=!0;let e=location.origin+location.pathname+"?sfida="+S.punti,t=`Ho difeso la casa dai ladri e ho fatto ${S.punti.toLocaleString("it-IT")} punti. Sai fare di meglio?`,n;try{n=new File([await pE()],"la-mia-casa.png",{type:"image/png"})}catch(s){console.warn(s)}try{if(n&&navigator.canShare?.({files:[n]}))await navigator.share({files:[n],text:t+" "+e});else if(navigator.share)await navigator.share({text:t,url:e});else{let s=!0;try{await navigator.clipboard.writeText(t+" "+e)}catch{s=!1}if(n){let r=document.createElement("a");r.href=URL.createObjectURL(n),r.download="la-mia-casa.png",r.click()}i.textContent=s?"Link copiato, immagine salvata":"Immagine salvata"}}catch{}i.disabled=!1}async function pE(){let e=document.createElement("canvas");e.width=1080,e.height=1350;let t=e.getContext("2d"),n={a:yt.aspect,f:yt.fov,p:yt.position.clone(),q:yt.quaternion.clone()};return wn.setPixelRatio(1),wn.setSize(1080,1080,!1),ft.post&&Bl.misura(1080,1080,2),yt.aspect=1,yt.fov=44,yt.position.set(-3.2,4.1,14.6),yt.lookAt(0,3.5,0),yt.updateProjectionMatrix(),Ol(!0),t.drawImage(po,0,0),yt.aspect=n.a,yt.fov=n.f,yt.position.copy(n.p),yt.quaternion.copy(n.q),yt.updateProjectionMatrix(),am(),await document.fonts?.load("80px Lilita"),t.fillStyle="#10202b",t.fillRect(0,1040,1080,310),t.fillStyle="#7ab51d",t.fillRect(0,1040,1080,10),t.fillStyle="#fff",t.font="118px Lilita, sans-serif",t.textBaseline="alphabetic",t.fillText(S.punti.toLocaleString("it-IT")+" punti",56,1190),t.font="46px Lilita, sans-serif",t.fillStyle="#ffd76a",t.fillText("La mia casa ha resistito. E la tua?",58,1262),t.font="600 34px Inter, sans-serif",t.fillStyle="#b9c7cf",t.fillText("sunser.it",58,1318),new Promise((s,r)=>e.toBlob(a=>a?s(a):r(),"image/png"))}var Df=()=>Object.keys(Nl).filter(i=>!S.pot[i]);function Rv(){S.fase="scelta";let i=De.tappe[S.i],e=Df(),t=e.filter(u=>!Nl[u].serve||S.pot[Nl[u].serve]),n=S.i===De.tappe.length-2,s=t.sort(()=>Math.random()-.5),r=i==="dem"?"Demolitore sconfitto":`Ondata ${S.onda+1} respinta`,a="Scegli come rinforzare la casa",o=null;if(i==="dem"&&!S.pot.solare)s=["solare"],a="Sta arrivando la tempesta. Il premio \xE8 questo:";else if(n&&e.length>1)s=["tutto"],o=e,a="Manca solo il Re dei Ladri";else{for(let u of["infisso"])s.includes(u)&&s.indexOf(u)>2&&(s.splice(s.indexOf(u),1),s.splice(Math.random()*3|0,0,u));s=s.slice(0,3),s.length===1&&(a="L\u2019ultimo rinforzo: la casa \xE8 completa")}S.offerte=s;let c=He("#carte"),l=(u,f)=>{let h=u==="tutto"?{i:"casa",n:"Casa completa",t:"Tutto quello che manca, in una volta sola: "+o.map(d=>Nl[d].n.toLowerCase().replace("sch\xFCco","Sch\xFCco")).join(", ")+".",v:""}:Nl[u];return`<button class="carta" data-k="${u}" style="--i:${f}">${rm(h.i)}<b>${h.n}</b><span>${h.t}</span>${h.v?`<em>${h.v}</em>`:""}</button>`};c.innerHTML=`<h2>${r}</h2><p>${a}</p><div class="riga">${s.map(l).join("")}</div>`,c.classList.add("on"),document.body.classList.add("scelta"),c.querySelectorAll(".carta").forEach(u=>u.onclick=()=>Cv(u.dataset.k))}function Cv(i){if(S.fase!=="scelta")return;if(He("#carte").classList.remove("on"),document.body.classList.remove("scelta"),fe.suona("scelta"),i==="infisso"){S.fase="posa",S.pot.infisso=1,wi("posa","<b>Tocca la finestra</b> da cambiare",null,99),F.ap.filter(t=>!t.porta&&!t.top).forEach(t=>{let n=Pf("scegli");Lf.append(n),t.mark=n});return}i==="tutto"?Df().forEach(t=>tm(t)):tm(i);let e={infissi:[0,3.4],porta:[0,1.5],inferriate:[-2.35,1.7],cancello:[-7,1],tapparelle:[2.35,4.4],solare:[0,6.4],accumulo:[-1.1,1.5],lente:[0,3],tutto:[0,3.4]}[i];Iv(Y(e[0],e[1],.5))}function If(i){i.top=!0,i.max=i.hp=De.ap.top,i.v0.visible=!1,i.v1.visible=!0,i.c1&&(i.c0.visible=!1,i.c1.visible=!0)}function tm(i,e){S.pot[i]=1,(i==="infissi"||i==="infisso"&&!e)&&F.ap.forEach(t=>{t.porta||If(t)}),i==="porta"&&If(F.ap[4]),i==="inferriate"&&F.ap.forEach(t=>{t.grata&&(t.grata.visible=!0)}),i==="cancello"&&F.cancelli.forEach(t=>t.visible=!0),i==="tapparelle"&&F.ap.forEach(t=>{t.c1&&(t.c0.visible=!1,t.c1.visible=!0)}),i==="solare"&&(F.pannelli.visible=F.batteria.visible=!0,S.enMax=S.en=De.faro.energia*1.6),i==="accumulo"&&(F.accu2.visible=!0),F.luna.shadow.needsUpdate=!0,Nn()}function mE(i){F.ap.forEach(e=>{e.mark?.remove(),e.mark=null}),ks(),If(i),Iv(i.p.clone().setZ(.5))}function Iv(i){S.fase="festa",fe.suona("montaggio"),Ze.zp=i.clone().add(Y(0,.6,5.5)),Ze.zl=i.clone(),Ze.zoom=.001,S.fT=0,S.fP=i}function gE(i){S.fT+=i,Ze.zoom=S.fT<1?S.fT/.55:rt(0,1-(S.fT-1.05)/.5),S.fT>.38&&!S.fB&&(S.fB=1,F.scossa=.07,F.sbuffo(S.fP,38,{c:[[1.4,2,.5],[2,1.8,.7],[2,2,2]],luce:1,v:4.4,s:.36,r:.8,d:1})),S.fT>1.65&&(S.fB=0,Ze.zoom=0,zs())}function Kt(i,e,t=""){let n=ti(i);if(!n.ok)return;let s=Pf("volo "+t,e);s.style.top=rt(90,n.y)+"px",Lf.append(s);let r=s.offsetWidth/2+8;s.style.left=rt(r,Be(En-r,n.x))+"px",setTimeout(()=>s.remove(),1150)}function Pv(i,e){let t=He("#cartello");t.innerHTML=`<b>${i}</b>${e?`<span>${e}</span>`:""}`,t.classList.remove("on"),t.offsetWidth,t.classList.add("on")}var av;function wi(i,e,t,n=4){let s=He("#guida");s.innerHTML=e,s.classList.add("on"),clearTimeout(av),S.gAp=t,He("#dito").classList.toggle("on",!!t),av=setTimeout(ks,n*1e3)}function ks(){He("#guida").classList.remove("on"),He("#dito").classList.remove("on"),S.gAp=null}function Nn(i){let e=S.re;if(He("#bre").classList.toggle("on",!!e&&S.fase!=="bossintro"),e&&He("#bre").querySelectorAll("i").forEach((s,r)=>s.style.width=(r<e.seg?0:r===e.seg?rt(0,e.c/e.cm*100):100)+"%"),i)return;He("#punti").textContent=S.punti.toLocaleString("it-IT");let t=He("#vite");t.children.length!==De.vite&&(t.innerHTML=Array(De.vite).fill(`<span>${rm("casa")}</span>`).join("")),[...t.children].forEach((s,r)=>s.classList.toggle("persa",r>=S.vite)),He("#onda").textContent=(e?e.tipo==="re"?"Il Re dei Ladri":"Il Demolitore":`Ondata ${rt(0,S.onda)+1} di 8`)+(S.notte?` \xB7 notte ${S.notte+1}`:"");let n=He("#bLampo");n.style.setProperty("--c",S.car),n.classList.toggle("pronto",S.car>=100),S.car>=100&&S.fase==="gioco"&&(e?.tipo==="re"&&e.st!=="cieco"?S.guide.corona!==e.seg&&(S.guide.corona=e.seg,wi("lampo","<b>Lampo pronto!</b> Fulmina il Re",null,4)):S.guide.lampo||(S.guide.lampo=1,wi("lampo","<b>Lampo pronto!</b> Spaventa tutti in un colpo",null,4)))}var ov=new Map;function nm(i,e,t,n){let s=ov.get(i);if(t==null){s&&(s.style.display="none");return}s||(s=Pf("mb","<i></i>"),Lf.prepend(s),ov.set(i,s));let r=ti(e);s.style.display=r.ok?"":"none",s.className="mb "+n,s.style.transform=`translate(${r.x}px,${r.y}px)`,s.firstChild.style.transform=`scaleX(${rt(0,t)})`}function xE(){let i=S.fase==="gioco";if(S.ladri.forEach(n=>{n.boss||nm(n.g,fi.copy(n.g.position).setY(n.g.position.y+1.95),i&&ls(n)&&!["salta","cade"].includes(n.st)&&n.c<n.cm-.5?n.c/n.cm:null,"cor")}),F.ap.forEach(n=>{if(nm(n,fi.copy(n.p).setY(n.p.y+(n.porta?1.42:1.12)),i&&n.hp<n.max-1?n.hp/n.max:null,n.hp/n.max<.35?"ap male":"ap"),n.mark){let s=ti(n.p),r=ti(fi.copy(n.p).setY(n.p.y+.85)),a=hn(r.y-s.y)*2.3;n.mark.style.cssText=`width:${a}px;height:${a}px;transform:translate(${s.x-a/2}px,${s.y-a/2}px)`}}),S.gAp){let n=ti(S.gAp.p);He("#dito").style.transform=`translate(${n.x}px,${n.y}px)`}let e=He("#en"),t=S.en/S.enMax;e.firstElementChild.style.transform=`scaleX(${t})`,e.className=S.vuoto>0?"vuota":t<.28?"poca":"",e.style.setProperty("--w",S.enMax/100)}function Lv(i){if(S.pausa)return;if(S.fase==="intro"&&S.sinc){let n=fe.orologio();if(S.tF+=i,n!=null&&fe.c.state==="running"){let s=n-S.tF,r=rt(-i*.5,Be(.4,hn(s)>.2?s:s*.12));i+=r,S.tF+=r}}S.lentoG=rt(0,(S.lentoG||0)-i),S.fermo=rt(0,(S.fermo||0)-i);let e=S.lentoG>0?.3:1;S.fermo||(S.vel+=(e-S.vel)*Be(1,i*(S.lentoG>0?9:7)));let t=i*S.vel;if(kt+=t,S.t+=t,WT(i*(S.fase==="finale"?rt(.35,S.vel):1)),zr.attori(t),S.fase==="gioco"){$T(t),S.comboT-=t;let n=De.faro;if(S.vuoto>0)S.vuoto-=t,S.fp=ht(S.fp,0,Be(1,t*12)),S.vuoto<=0&&(S.en=rt(S.en,S.enMax*.3));else{S.fp+=((S.fuoco?1:0)-S.fp)*Be(1,t*(S.fuoco?20:9));let s=F.ap.filter(o=>o.top).length,r=F.tempoN==="gelo"?Be(1,De.gelo.base+De.gelo.infisso*s):1,a=F.tempoN==="caldo"?rt(1,De.caldo.base-De.caldo.infisso*s-(S.pot.tapparelle?De.caldo.tapp:0)):1;S.gelo=r,S.fuoco&&(S.en-=n.consumo*a*t,S.en<=0&&(S.en=0,S.vuoto=n.vuoto,fe.suona("scarico"),wi("vuoto","Faro scarico: <b>lascialo un attimo</b>, si ricarica da solo",null,2)))}(!S.fuoco||S.vuoto>0)&&(S.en=Be(S.enMax,S.en+n.ricarica*t*(S.pot.accumulo?1.75:1)*(S.gelo||1))),vE(t),!S.guide.luce&&S.ladri[0]&&hn(S.ladri[0].g.position.x)<6.2&&(S.guide.luce=1,S.lentoG=1.4,wi("luce",Bs?"<b>Tieni il dito sul ladro</b>: la luce lo fa scappare":"<b>Tieni premuto sul ladro</b>: la luce lo fa scappare",null,5),S.gLad=S.ladri[0])}else S.fp=ht(S.fp,S.accendi?1:0,Be(1,t*(S.accendi?26:6)));if(S.gLad)if(!ls(S.gLad)||S.guide.luce===2||S.gAp)S.gLad=null,S.gAp||He("#dito").classList.remove("on");else{let n=ti(an(S.gLad));He("#dito").classList.add("on"),He("#dito").style.transform=`translate(${n.x}px,${n.y}px)`}S.fase==="respiro"&&(S.fT+=i,S.fT>1.7&&zs());for(let n of S.ladri)n.boss?(n.tipo==="re"?aE:oE)(n,t):tE(n,t);(S.fase==="gioco"||S.colpo)&&cE(t),eE(t),S.ladri=S.ladri.filter(n=>n.st==="via"?(nm(n.g,null,null),n===S.agg&&(S.agg=null),n.posa=null,n.via(),!1):(n.st!=="dentro"&&Tf(n),!0));for(let n of S.volanti||[])n.f||(n.v.y-=15*t,n.o.position.addScaledVector(n.v,t),n.o.rotation.x+=n.w.x*t,n.o.rotation.z+=n.w.z*t,n.o.position.y<.1&&n.v.y<0&&(n.v.multiplyScalar(.42),n.v.y*=-1,n.w.multiplyScalar(.5),n.o.position.y=.1,n.v.y<.7&&(n.f=1,n.resta?n.o.rotation.set(.35,0,.2):setTimeout(()=>F.sc.remove(n.o),900))));S.fase==="festa"&&gE(i),S.agg&&ls(S.agg)&&S.fase==="gioco"&&S.mt.lerp(an(S.agg),S.fuoco?Be(1,t*14):0),S.mira.lerp(S.mt,Be(1,i*(S.fase==="intro"?9:19)));for(let n of F.ap){n.ct>0&&(n.ct-=t),n.cd>0&&(n.cd-=t);let s=n.ct>0?1:0;n.s+=(s-n.s)*Be(1,i*(s?26:7)),n.botta=rt(0,(n.botta||0)-i*5),n.no=rt(0,(n.no||0)-i*4),n.porta?n.perno.rotation.y=-1.75*n.s:(n.telo.scale.y=.03+.97*n.s,n.crepe.material.opacity=Be(.9,(n.crepa||0)*1.1)*(n.top?.35:1)),n.g.position.z=Ht(kt*60)*.03*(n.botta+n.no),n.scatto=rt(0,(n.scatto||0)-i*3),n.k+=(n.kt-n.k)*Be(1,i*16);let r=n.k*(n.scatto>0&&Ht(kt*70)>0?.35:1)*(1+.02*Ht(kt*3+n.i));n.luce.material.color.copy(n.base).multiplyScalar(rt(.012,r))}F.aggPart(t),PE(i,t),pv(i),xE(),S.fT==null&&(S.fT=0),fe.faro(S.fp,S.en/S.enMax)}function vE(i){if(!["tempesta","finale"].includes(F.tempoN)||(S.saT-=i,S.saT>0))return;S.saT=qe(3.6,6.6);let e=S.ladri.filter(s=>!s.boss&&["entra","ruba"].includes(s.st)&&hn(s.g.position.x)<6.6),t=e.length&&Math.random()<.62?Wi(e):null,n=t?t.g.position.clone():Y(qe(-22,22),qe(1,5),qe(-34,-14));F.saetta(Y(n.x+qe(-4,4),30,n.z-8),n,{w:t?.07:.13,k:t?1.2:.9}),fe.suona("tuono",t?1:.7),t&&(F.scossa=.1,F.sbuffo(n,20,{c:[[3,3.6,6],[4,4,4]],luce:1,v:5,g:6,s:.3}),Kt(Dt.copy(n).setY(2.4),"Fulminato!","verde"),t.c-=45,t.stun=1.2,t.sq=1.4,t.c<=0&&Hr(t,"fulmine"))}var _E=new he(3360350),yE=new he(4860956),ME=new he(2834275),SE=new he(16751202),bE=new he(791584),TE=new he(10335439),EE=new he(924723),wE=new he(15180412),cv=new he(10337535),lv=new he(16761224),AE=new he(5601208),RE=new he(11122908),CE=new he(2503199),IE=new he(8020032);function PE(i,e){F.aggMeteo(i,kt);let t=F.M;F.tc=(F.tc||0)+i*(1+4*rt(0,t.vento-.3)),F.alba+=(F.albaT-F.alba)*(1-Math.exp(-i*(F.albaT?.62:5))),F.buio+=(F.buioT-F.buio)*Be(1,i*7),F.lampo*=Math.exp(-i*6.5),F.flash=rt(0,(F.flash||0)-i*2.4);let n=F.alba,s=F.lampo*(Ht(kt*55)>-.4?1:.5);!n&&t.pioggia>.6&&Math.random()<i*.05&&["gioco","attesa"].includes(S.fase)&&(F.saetta(Y(qe(-34,34),40,-60),Y(qe(-34,34),8,-62),{w:.14,k:qe(.5,1)}),setTimeout(()=>fe.suona("tuono",qe(.4,.8)),300)),t.calore>.4&&Math.random()<i*7&&F.sbuffo(Y(qe(-7,7),qe(.4,2.6),qe(1,8)),1,{c:[[1.6,2.2,.5]],luce:1,v:.35,s:.16,d:2.4,r:.1});let r=F.cielo.material.uniforms;r.t.value=F.tc,r.alba.value=n,r.lampo.value=Be(1.2,s),r.caldo.value=t.calore,r.velo.value=Be(1,t.nebbia+.35*t.neve),F.sc.fog.color.copy(EE).lerp(ME,t.neve*.8).lerp(yE,t.calore*.8).lerp(_E,Be(1,t.nebbia)).lerp(wE,n),F.sc.fog.density=ht(.0135+.058*t.nebbia+.006*t.neve,.0085,n),F.luna.color.copy(cv).lerp(SE,t.calore*.75).lerp(lv,n),F.luna.intensity=(ht(1.55+.35*t.neve,3.1,n)+s*5)*(1-(F.scuro||0)*.8),F.emi.color.copy(AE).lerp(RE,n),F.emi.groundColor.copy(CE).lerp(IE,n),F.emi.intensity=(ht(.62+.22*t.neve+.2*t.nebbia,1.55,n)+s*1.6)*(1-(F.scuro||0)*.75),F.controluce.intensity=ht(.3,1.6,n),F.controluce.color.copy(cv).lerp(lv,n),F.sc.environmentIntensity=ht(.55,1,n);let a=F.buio*(1-n*.85);bf.k.value=a*(1+.04*Ht(kt*9)),F.mLamp.color.setRGB(5,2.9,1.1).multiplyScalar(rt(.02,a)),F.mAlone.opacity=.5*a,F.paese.material.color.setRGB(3.2,1.9,.7).multiplyScalar((.15+.85*a)*(1-.9*Be(1,t.nebbia))),F.colline.material.color.setRGB(ht(.8,2.5,n),ht(.8,1.7,n),ht(.8,1.4,n)),F.bagnato.value=(1-.75*n)*Be(1,t.pioggia+.2)*(1-t.neve),F.mAcqua.color.copy(bE).lerp(TE,t.neve),F.mAcqua.opacity=ht(.62,.85,t.neve)*(1-.75*t.calore);let o=(1-n)*Be(1.35,t.pioggia),c=F.pioggia.material.uniforms;c.t.value=kt,c.k.value=o*(1+s),c.v.value=t.vento,F.pioggia.geometry.setDrawRange(0,2*(ft.gocce*(.5+.45*rt(0,t.pioggia-1))|0)),F.pioggia.visible=o>.02,F.spruzzi.material.uniforms.t.value=kt,F.spruzzi.material.uniforms.k.value=o,F.spruzzi.visible=o>.02&&ft.n>=0;let l=F.faro,u=l.position,f=S.fase,h=["gioco","intro","film"].includes(f)?1:0;F.fOn=ht(F.fOn??0,h||f==="posa"||f==="scelta"||f==="festa"?1:0,Be(1,i*5));let d=Dt.copy(S.mira).sub(u),p=rt(3,d.length());d.normalize(),l.testa.rotation.order="YXZ",l.testa.rotation.set(Math.asin(rt(-1,Be(1,d.y))),Math.atan2(-d.x,-d.z),0),l.testa.position.y=S.fp*.012*Ht(kt*47);let v=ft.ang=ht(ft.ang||.1,S.pot.lente?De.faro.largo:De.faro.angolo,Be(1,i*6)),g=(["intro","film","attesa"].includes(f)&&!S.accendi?0:.13)*F.fOn,m=(g+S.fp*.87)*(S.vuoto>0?.4+.4*Ht(kt*50):1)*(1-n);F.spot.position.copy(u).addScaledVector(d,.3),F.spot.target.position.copy(S.mira),F.spot.angle=v*1.24,F.spot.intensity=m*36,F.mVetro.color.setRGB(6*m+.05,5.2*m+.06,3.6*m+.07);let _=F.cono,b=_.material.uniforms;b.A.value.copy(u).addScaledVector(d,.45*l.scale.x),b.B.value.copy(u).addScaledVector(d,p*1.06),b.t.value=kt,b.k.value=m,b.r0.value=.42*l.scale.x,b.r1.value=mo(v)*p*1.15,_.visible=m>.01,c.L.value.copy(u),c.D.value.copy(d),c.ca.value=im(v),c.fa.value=m;let y=Bl.fin.uniforms;y.t.value=kt,y.fl.value=F.flash*F.flash*1.4,y.ab.value=$p?0:Be(.02,F.scossa*.05+F.flash*.006),F.occhio.material.color.setRGB(1.5,.85,.36).multiplyScalar(rt(.02,F.ap[4].k/oo)),y.cal.value=$p?0:t.calore*(1-n),[F.led,F.led2].forEach(E=>E.forEach((M,x)=>M.material.color.setRGB(.6,3,.4).multiplyScalar((S.ledK??S.en/S.enMax)*4>x+.2?1:.08)))}function Ol(i){wn.info.reset(),ft.post?Bl.disegna(F.sc,yt):(wn.setRenderTarget(null),wn.render(F.sc,yt))}var Af=0,Dl=[],Zp=0,Rf=null,uv=!1;function Dv(i){if(requestAnimationFrame(Dv),hv&&window.G.fermo){Af=i;return}let e=Be(.05,(i-Af)/1e3||.016),t=i-Af;if(Af=i,!(S.pausa&&ft.ferma)&&(Lv(e),Ol(),ft.ferma=S.pausa,!uv&&!document.hidden&&t<400&&!Ul.has("q")&&(Dl.push(t),Dl.length>70))){Dl.sort((s,r)=>s-r);let n=Dl[45];Dl=[],n>21.5&&ft.n===-1&&Rf&&n>Rf.m*.87?(uv=!0,Fl(Rf.n)):n>21.5&&ft.n>-1&&++Zp>(n>32?0:1)?(Zp=0,Rf??={m:n,n:ft.n},Fl(ft.n-1)):n<=21.5&&(Zp=0)}}kT();})();
