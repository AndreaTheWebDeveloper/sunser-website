// Scena: carica i modelli e monta casa, giardino, luci, faro e particelle.
import * as THREE from 'three';
import {cielo,pioggia,spruzzi,fascio} from './shader.js';
export const V=(x,y,z)=>new THREE.Vector3(x,y,z), lerp=(a,b,k)=>a+(b-a)*k, sm=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)}, caso=(a,b)=>a+Math.random()*(b-a), pesca=a=>a[Math.random()*a.length|0];
let D,B,J; export const geos={};
export async function carica(url,avanza){
  const r=await fetch(url); if(!r.ok) throw new Error('modelli '+r.status); let b=await r.arrayBuffer(); avanza?.(.6); const h=new Uint8Array(b,0,2);
  if(h[0]===0x1f&&h[1]===0x8b) b=await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
  const hl=new DataView(b).getUint32(0,true); J=JSON.parse(new TextDecoder().decode(new Uint8Array(b,4,hl))); B=b; D=4+hl; avanza?.(.8);
}
const LIN=new Uint16Array(256).map((_,i)=>Math.round((i/255)**2.2*65535));
export function geo(n){
  if(geos[n]) return geos[n]; const e=J.g[n]; let o=D+e.o; const p4=x=>(x+3)&~3, nv=e.v*3, q=new Uint16Array(B,o,nv); o+=p4(nv*2); const nn=new Int8Array(B,o,nv).slice(); o+=p4(nv); const c=new Uint8Array(B,o,nv); o+=p4(nv); let s; if(e.s){s=new Uint8Array(B,o,nv);o+=p4(nv)}
  const ix=e.v<65536?new Uint16Array(B,o,e.i).slice():new Uint32Array(B,o,e.i).slice(), P=new Float32Array(nv), C=new Uint16Array(nv);
  for(let i=0;i<nv;i++){const k=i%3;P[i]=e.lo[k]+q[i]/65535*(e.hi[k]-e.lo[k]);C[i]=LIN[c[i]]}
  const g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.BufferAttribute(P,3)); g.setAttribute('normal',new THREE.BufferAttribute(nn,3,true)); g.setAttribute('color',new THREE.BufferAttribute(C,3,true));
  if(s){const si=new Uint8Array(e.v*4),sw=new Uint8Array(e.v*4);for(let i=0;i<e.v;i++){si[i*4]=s[i*3];si[i*4+1]=s[i*3+1];sw[i*4]=s[i*3+2];sw[i*4+1]=255-s[i*3+2]}g.setAttribute('skinIndex',new THREE.BufferAttribute(si,4));g.setAttribute('skinWeight',new THREE.BufferAttribute(sw,4,true))}
  g.setIndex(new THREE.BufferAttribute(ix,1)); g.computeBoundingSphere(); return geos[n]=g;
}
// Le tre lampade fisse si calcolano per vertice invece che per pixel: stessa atmosfera, molto meno lavoro per la scheda grafica.
export const METEO={neve:{value:0},vento:{value:.3},t:{value:0}};
export const LAMPE={v:{value:[V(0,2.5,1.5),V(-6.35,3.2,1.5),V(6.35,3.2,1.5)]},k:{value:1}};
export function lampade(h,neve=1){ h.uniforms.nevica=METEO.neve; h.uniforms.lampP=LAMPE.v; h.uniforms.lampK=LAMPE.k; h.vertexShader='uniform vec3 lampP[3];uniform float lampK;varying float vLume,vSu;\n'+h.vertexShader.replace('#include <project_vertex>',`#include <project_vertex>
  {vec3 lp=(modelMatrix*vec4(transformed,1.)).xyz,ln=normalize(mat3(modelMatrix)*objectNormal);vSu=ln.y+.10*sin(lp.x*3.1+lp.z*2.3)*sin(lp.z*4.7-lp.x*1.3);vLume=0.;for(int i=0;i<3;i++){vec3 q=lampP[i]-lp;float d=max(length(q),.25);float R=i==0?8.:9.;float w=clamp(1.-pow(d/R,4.),0.,1.);vLume+=max(0.,dot(ln,q/d)*.88+.12)*pow(d,-1.7)*w*w*(i==0?13.:15.);}vLume*=lampK*.318;}`);
  h.fragmentShader='uniform float nevica;varying float vLume,vSu;\n'+h.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\ndiffuseColor.rgb=mix(diffuseColor.rgb,vec3(.70,.80,.95),'+neve.toFixed(2)+'*smoothstep(1.02-nevica*.72,1.12-nevica*.5,vSu)*min(1.,nevica*3.));').replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.456,.133)*vLume;') }
export const mat=(o={})=>{const m=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.82,metalness:0,...o});m.onBeforeCompile=h=>lampade(h);return m};
export const mesh=(n,m)=>new THREE.Mesh(geo(n),m);
function tela(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;return t}
export const WW=1.5, WH=1.66, KF=1.3; // KF: luce delle finestre
export function creaMondo(r){
  const sc=new THREE.Scene(), W={sc}; sc.fog=new THREE.FogExp2(0x0e1c33,.0135);
  W.cielo=new THREE.Mesh(new THREE.SphereGeometry(150,40,24),cielo()); W.cielo.renderOrder=1; W.cielo.frustumCulled=false; sc.add(W.cielo);
  // riflessi ambientali
  {const e=new THREE.Scene(),g=new THREE.Mesh(new THREE.SphereGeometry(20,24,16),new THREE.ShaderMaterial({side:THREE.BackSide,vertexShader:`varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec3 d;void main(){vec3 v=normalize(d);vec3 c=mix(vec3(.10,.17,.30),vec3(.02,.04,.10),max(0.,v.y));c=mix(c,vec3(.03,.045,.035),step(v.y,0.));c+=vec3(2.4,2.6,3.)*smoothstep(.985,.995,dot(v,normalize(vec3(-.4,.5,.8))));c+=vec3(2.2,1.3,.55)*smoothstep(.96,1.,dot(v,normalize(vec3(.2,.1,-1.))));gl_FragColor=vec4(c,1.);}`}));e.add(g);const pm=new THREE.PMREMGenerator(r);sc.environment=pm.fromScene(e,.03).texture;sc.environmentIntensity=.55}
  // luci
  W.luna=new THREE.DirectionalLight(0x9dbcff,1.55); W.luna.position.set(-11,17,13); W.luna.castShadow=true; const s=W.luna.shadow; s.mapSize.set(2048,2048); s.camera.left=-15; s.camera.right=15; s.camera.top=15; s.camera.bottom=-12; s.camera.near=1; s.camera.far=50; s.bias=-.0006; s.normalBias=.05; s.radius=3; sc.add(W.luna,W.luna.target);
  W.emi=new THREE.HemisphereLight(0x5577b8,0x26321f,.62); sc.add(W.emi);
  W.controluce=new THREE.DirectionalLight(0x7fb0ff,.3); W.controluce.position.set(-10,9,-15); sc.add(W.controluce);
  // edificio e giardino: bagnati quando piove
  W.bagnato={value:1}; const mS=mat({roughness:.86}); mS.onBeforeCompile=h=>{lampade(h);h.uniforms.bagnato=W.bagnato;h.vertexShader='varying vec3 wq;\n'+h.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nwq=position;');h.fragmentShader='varying vec3 wq;uniform float bagnato;\n'+h.fragmentShader.replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\nroughnessFactor=mix(roughnessFactor,.46,bagnato*(1.-smoothstep(7.,9.5,abs(wq.x)))*step(-1.,wq.z)*smoothstep(.55,.95,inverseTransformDirection(normal,viewMatrix).y));diffuseColor.rgb*=1.-.22*bagnato;')};
  // normal_fragment_maps viene prima di lights_physical: la rugosita' modificata viene usata
  W.scena=mesh('scena',mS); W.scena.castShadow=W.scena.receiveShadow=true; sc.add(W.scena);
  const mAl=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.9}); mAl.onBeforeCompile=h=>{lampade(h);h.uniforms.vento=METEO.vento;h.uniforms.tv=METEO.t;h.vertexShader='uniform float vento,tv;\n'+h.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n{float a=pow(max(0.,position.y-.4),1.35)*.055*vento;transformed.x-=a*(.75+.55*sin(tv*2.3+position.x*.5)+.28*sin(tv*6.1+position.z*1.7+position.x));transformed.z+=a*.3*sin(tv*1.9+position.x*.8);transformed.y+=.05*vento*sin(tv*9.+position.x*5.+position.z*4.)*step(1.5,position.y);}')};
  W.alberi=mesh('alberi',mAl); W.alberi.castShadow=W.alberi.receiveShadow=true; W.alberi.frustumCulled=false; sc.add(W.alberi);
  const mGp=new THREE.MeshStandardMaterial({color:0x1d3a1c,roughness:.95}); mGp.onBeforeCompile=h=>lampade(h); const gp=new THREE.Mesh(new THREE.PlaneGeometry(260,200),mGp); gp.rotation.x=-Math.PI/2; gp.position.set(0,-.14,-20); gp.receiveShadow=false; sc.add(gp);
  W.colline=mesh('colline',new THREE.MeshBasicMaterial({vertexColors:true,fog:false})); W.colline.material.color.setScalar(.62); sc.add(W.colline);
  {const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(J.luci.flat(),3));W.paese=new THREE.Points(g,new THREE.PointsMaterial({color:new THREE.Color(3.2,1.9,.7),size:.42,fog:false}));sc.add(W.paese)}
  // vetri dei lampioni
  W.mLamp=new THREE.MeshBasicMaterial({color:new THREE.Color(5,2.9,1.1)}); const bl=(x,y,z,k)=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(.13*k,.09*k,.32*k,6),W.mLamp);m.position.set(x,y,z);sc.add(m)}; bl(-6.35,3.29,1.2,1); bl(6.35,3.29,1.2,1); bl(-1.18,2.27,.22,.62); bl(1.18,2.27,.22,.62);
  // aloni finti attorno alle lampade: servono solo ai livelli senza bagliore vero
  W.mAlone=new THREE.SpriteMaterial({map:tela(128,128,g=>{const q=g.createRadialGradient(64,64,2,64,64,63);q.addColorStop(0,'rgba(255,205,130,1)');q.addColorStop(.25,'rgba(255,170,80,.42)');q.addColorStop(1,'rgba(255,140,50,0)');g.fillStyle=q;g.fillRect(0,0,128,128)}),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}); W.aloni=new THREE.Group(); for(const [x,y,z,k] of [[-6.35,3.3,1.35,3],[6.35,3.3,1.35,3],[-1.18,2.27,.4,1.7],[1.18,2.27,.4,1.7]]){const s=new THREE.Sprite(W.mAlone);s.position.set(x,y,z);s.scale.setScalar(k);W.aloni.add(s)} sc.add(W.aloni);
  // interni illuminati
  const tI=tela(256,280,(g,w,h)=>{const a=g.createLinearGradient(0,0,0,h);a.addColorStop(0,'#ffdf9e');a.addColorStop(.6,'#ffb95c');a.addColorStop(1,'#d97a2b');g.fillStyle=a;g.fillRect(0,0,w,h);const q=g.createRadialGradient(w*.5,h*.22,4,w*.5,h*.22,w*.5);q.addColorStop(0,'rgba(255,255,230,.95)');q.addColorStop(1,'rgba(255,230,160,0)');g.fillStyle=q;g.fillRect(0,0,w,h);
    g.fillStyle='#a65a25';g.fillRect(w*.32,h*.4,w*.36,h*.24);g.fillStyle='#e8c98d';g.fillRect(w*.35,h*.43,w*.3,h*.18);g.fillStyle='#7f9d62';g.beginPath();g.arc(w*.46,h*.6,18,Math.PI,0);g.fill();g.fillStyle='#8b4a20';g.fillRect(0,h*.8,w,h*.2);
    for(const sx of[0,1]){g.save();if(sx){g.translate(w,0);g.scale(-1,1)}g.fillStyle='rgba(196,72,48,.92)';g.beginPath();g.moveTo(0,0);g.lineTo(w*.36,0);g.quadraticCurveTo(w*.3,h*.42,w*.1,h*.58);g.quadraticCurveTo(w*.17,h*.8,w*.15,h);g.lineTo(0,h);g.fill();g.strokeStyle='rgba(90,20,14,.35)';g.lineWidth=5;for(let i=1;i<4;i++){g.beginPath();g.moveTo(w*.085*i,0);g.quadraticCurveTo(w*.07*i,h*.4,w*.03*i,h*.6);g.stroke()}g.restore()}});
  W.tCrepe=tela(256,280,(g,w,h)=>{g.strokeStyle='rgba(235,248,255,.95)';for(let i=0;i<13;i++){let a=i/13*6.28,x=w*.55,y=h*.42;g.lineWidth=3;g.beginPath();g.moveTo(x,y);for(let k=0;k<6;k++){a+=(Math.sin(i*7+k*3))*.35;x+=Math.cos(a)*30;y+=Math.sin(a)*30;g.lineTo(x,y)}g.stroke()}g.lineWidth=2;for(const R of[26,58]){g.beginPath();for(let k=0;k<=14;k++){const a=k/14*6.28,q=R*(1+.18*Math.sin(k*5));g[k?'lineTo':'moveTo'](w*.55+Math.cos(a)*q,h*.42+Math.sin(a)*q)}g.stroke()}});
  const mV=new THREE.MeshPhysicalMaterial({color:0x9cc4e8,roughness:.06,metalness:0,transparent:true,opacity:.17,envMapIntensity:3}), mP=mat(), mM=mat({roughness:.38,metalness:.25}), mT=mat({roughness:.55});
  const omb=o=>{o.traverse(x=>{if(x.isMesh){x.castShadow=x.receiveShadow=true}});return o};
  W.ap=[['gl',-2.35,1.72],['gr',2.35,1.72],['ul',-2.35,4.42],['ur',2.35,4.42],['porta',0,1.48]].map(([id,x,y],i)=>{
    const g=new THREE.Group(), a={id,i,g,p:V(x,y,0),porta:id==='porta',alto:y>3,s:0}; g.position.set(x,y,0); sc.add(g);
    a.luce=new THREE.Mesh(new THREE.PlaneGeometry(a.porta?1.4:WW,a.porta?2.4:WH),new THREE.MeshBasicMaterial({map:a.porta?null:tI,color:a.porta?new THREE.Color(1.5,.8,.3):0xffffff})); a.luce.position.z=-.41; a.k=a.kt=KF; a.base=a.luce.material.color.clone(); g.add(a.luce);
    if(a.porta){ a.perno=new THREE.Group(); a.perno.position.set(-.68,-1.18,-.12); a.v0=omb(mesh('porta_base',mP)); a.v1=omb(mesh('porta_top',mM)); a.v1.visible=false; a.perno.add(a.v0,a.v1); g.add(a.perno) }
    else { a.v0=omb(mesh('fin_base',mP)); a.v1=omb(mesh('fin_top',mM)); a.v1.visible=false; a.v0.position.z=a.v1.position.z=-.2; g.add(a.v0,a.v1);
      a.vetro=new THREE.Mesh(new THREE.PlaneGeometry(WW-.1,WH-.1),mV); a.vetro.position.z=-.2; g.add(a.vetro); a.crepe=new THREE.Mesh(new THREE.PlaneGeometry(WW-.1,WH-.1),new THREE.MeshBasicMaterial({map:W.tCrepe,transparent:true,opacity:0,depthWrite:false})); a.crepe.position.z=-.185; g.add(a.crepe);
      a.telo=omb(mesh('tapparella',mT)); a.telo.position.set(0,WH/2+.02,-.03); a.telo.scale.y=.03; g.add(a.telo); a.c0=omb(mesh('cassonetto',mP)); a.c1=omb(mesh('cassonetto_top',mM)); a.c1.visible=false; a.c0.position.set(0,WH/2+.1,.13); a.c1.position.copy(a.c0.position); g.add(a.c0,a.c1);
      if(!a.alto){a.grata=omb(mesh('inferriata',mM));a.grata.visible=false;g.add(a.grata)} }
    return a});
  W.occhio=new THREE.Mesh(new THREE.CircleGeometry(.44,28),new THREE.MeshBasicMaterial({color:new THREE.Color(1.5,.85,.36)})); W.occhio.position.set(0,4.5,.045); sc.add(W.occhio);
  W.pannelli=omb(mesh('pannelli',mat({roughness:.16,metalness:.35,envMapIntensity:2.2}))); W.pannelli.position.set(-.6,7.24,-.83); W.pannelli.rotation.x=-Math.atan2(3.47,2.8); W.pannelli.visible=false; sc.add(W.pannelli);
  W.batteria=omb(mesh('batteria',mat({roughness:.35}))); W.batteria.position.set(1.12,1.05,.02); W.batteria.visible=false; W.led=[]; for(let i=0;i<4;i++){const m=new THREE.Mesh(new THREE.BoxGeometry(.055,.15,.01),new THREE.MeshBasicMaterial({color:new THREE.Color(.6,3,.4)}));m.position.set(-.12+i*.08,.12,.246);W.batteria.add(m);W.led.push(m)} sc.add(W.batteria);
  W.cancelli=[-1,1].map(x=>{const g=omb(mesh('cancello',mM));g.position.set(x*7.4,0,3.5);g.visible=false;sc.add(g);return g});
  // pozzanghere
  const mA=new THREE.MeshStandardMaterial({color:0x0c1420,roughness:.04,metalness:.0,transparent:true,opacity:.62,envMapIntensity:2.6,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}); W.mAcqua=mA; mA.onBeforeCompile=h=>{h.uniforms.t=W.cielo.material.uniforms.t;h.vertexShader='varying vec3 wp;\n'+h.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nwp=(modelMatrix*vec4(position,1.)).xyz;');h.fragmentShader='uniform float t;varying vec3 wp;\n'+h.fragmentShader.replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\nnormal=normalize(normal+.035*vec3(sin(wp.x*9.+wp.z*5.+t*5.)+sin(wp.z*15.-wp.x*7.-t*6.),sin(wp.z*11.+wp.x*6.+t*4.)+sin(wp.x*17.-wp.z*8.-t*7.),0.));')};
  for(const [x,z,a,b] of [[-3.6,4.7,1.25,.6],[3.1,6.3,1.5,.62],[-1.6,8.4,1.1,.5],[5.2,3.6,.9,.42],[-5.8,6.6,1.2,.55],[1.7,3.2,.6,.3]]){const sh=new THREE.Shape();for(let i=0;i<=30;i++){const t=i/30*6.283,k=1+.16*Math.sin(t*3+x)+.1*Math.sin(t*5+z);sh[i?'lineTo':'moveTo'](Math.cos(t)*a*k,Math.sin(t)*b*k)}const m=new THREE.Mesh(new THREE.ShapeGeometry(sh),mA);m.rotation.x=-Math.PI/2;m.position.set(x,.034,z);m.receiveShadow=true;sc.add(m)}
  W.pioggia=pioggia(2600); W.spruzzi=spruzzi(260); sc.add(W.pioggia,W.spruzzi);
  // faro
  const f=W.faro=new THREE.Group(); f.g=new THREE.Group(); W.mFaro=mat({roughness:.42,metalness:.15}); f.testa=new THREE.Group(); f.testa.add(mesh('faro_testa',W.mFaro)); W.mVetro=new THREE.MeshBasicMaterial({color:0x111111,side:THREE.DoubleSide}); f.testa.add(mesh('faro_vetro',W.mVetro)); f.add(f.testa,mesh('faro_base',W.mFaro)); sc.add(f);
  W.spot=new THREE.SpotLight(0xffeec2,0,60,.13,.45,.9); W.spot.castShadow=true; W.spot.shadow.mapSize.set(1024,1024); W.spot.shadow.camera.near=2.5; W.spot.shadow.bias=-.0012; W.spot.shadow.normalBias=.03; W.spot.shadow.radius=2.5; sc.add(W.spot,W.spot.target);
  W.cono=fascio(); sc.add(W.cono);
  // ombre morbide sotto i personaggi
  W.tOmbra=tela(64,64,(g)=>{const q=g.createRadialGradient(32,32,2,32,32,31);q.addColorStop(0,'rgba(0,0,0,.75)');q.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=q;g.fillRect(0,0,64,64)});
  W.mOmbra=new THREE.MeshBasicMaterial({map:W.tOmbra,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3}); W.gOmbra=new THREE.PlaneGeometry(1,1).rotateX(-Math.PI/2);
  // particelle
  {const N=420,g=new THREE.BufferGeometry(),P=new Float32Array(N*3),C=new Float32Array(N*4),S=new Float32Array(N);g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setAttribute('c',new THREE.BufferAttribute(C,4));g.setAttribute('s',new THREE.BufferAttribute(S,2-1));
   const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.CustomBlending,blendSrc:THREE.OneFactor,blendDst:THREE.OneMinusSrcAlphaFactor,uniforms:{px:{value:700}},vertexShader:`attribute vec4 c;attribute float s;uniform float px;varying vec4 k;varying float f;void main(){k=c;f=step(9.5,s);float z=s-10.*f;vec4 mv=viewMatrix*vec4(position,1.);gl_Position=projectionMatrix*mv;gl_PointSize=max(0.,z*px/-mv.z);}`,fragmentShader:`varying vec4 k;varying float f;void main(){vec2 q=gl_PointCoord*2.-1.;float d=length(q);float a=smoothstep(1.,.2,d);if(f>.5){float st=max(0.,1.-abs(q.x)*3.2)*max(0.,1.-abs(q.y))+max(0.,1.-abs(q.y)*3.2)*max(0.,1.-abs(q.x));a=min(1.,st*1.6);gl_FragColor=vec4(k.rgb*a*k.a,0.);}else gl_FragColor=vec4(k.rgb,1.)*a*k.a;}`});
   const o=new THREE.Points(g,m);o.frustumCulled=false;o.renderOrder=5;sc.add(o);const L=[];let pt=0;for(let i=0;i<N;i++)L.push({t:0});W.part=o;
   W.sbuffo=(p,n,o={})=>{for(let i=0;i<n;i++){const q=L[pt=(pt+1)%N];const v=o.v??2;Object.assign(q,{x:p.x+caso(-1,1)*(o.r??.2),y:p.y+caso(-1,1)*(o.r??.2),z:p.z+caso(-1,1)*(o.r??.2),vx:caso(-1,1)*v+(o.vx||0),vy:caso(-.4,1)*v+(o.vy||0),vz:caso(-1,1)*v+(o.vz||0),g:o.g??0,a:o.a??2,t:0,d:caso(.6,1.2)*(o.d??.7),s:caso(.6,1.3)*(o.s??.3),c:o.c?pesca(o.c):[.7,.72,.75],l:!!o.luce,o:o.o??.6,cr:o.cr??1.6})}};
   W.aggPart=dt=>{for(let i=0;i<N;i++){const q=L[i];if(!q.d){S[i]=0;continue}q.t+=dt;const u=q.t/q.d;if(u>=1){q.d=0;S[i]=0;continue}const k=Math.exp(-q.a*dt);q.vx*=k;q.vz*=k;q.vy=q.vy*k-q.g*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.z+=q.vz*dt;if(q.y<.05&&q.g){q.y=.05;q.vy*=-.4}P.set([q.x,q.y,q.z],i*3);C.set([...q.c,(1-u)*(q.l?1:q.o)],i*4);S[i]=(q.l?10:0)+q.s*(q.l?1-u*.6:1+u*q.cr)}g.attributes.position.needsUpdate=g.attributes.c.needsUpdate=g.attributes.s.needsUpdate=true}}
  return W;
}
