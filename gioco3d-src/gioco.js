// Difendi la casa 3D: regia, regole e interfaccia.
import * as THREE from 'three';
import {Suono} from './suono.js';
import {Resa} from './shader.js';
import {LAMPE,V,lerp,sm,caso,pesca,carica,creaMondo,mesh,mat,WH,KF} from './mondo.js';
import {creaLadro,posa,ombra} from './ladri.js';
import {creaMeteo} from './meteo.js';
import {creaFilm} from './film.js';
const $=q=>document.querySelector(q), {sin,cos,abs,min,max,PI,hypot,tan,atan}=Math, TEST=typeof __TEST__!=='undefined'&&__TEST__;
const el=(c,t='')=>{const e=document.createElement('div');e.className=c;e.innerHTML=t;return e}, par=new URLSearchParams(location.search), SFIDA=min(999999,parseInt(par.get('sfida'))||0);
const touch=matchMedia('(pointer:coarse)').matches, calmo=matchMedia('(prefers-reduced-motion:reduce)').matches;
// ===================== NUMERI DEL GIOCO (qui si bilancia tutto) =====================
export const R={
  tipi:{ladro:{c:62,v:1.7,s:15,pt:100},corridore:{c:36,v:3.3,s:12,pt:120},lanciatore:{c:80,v:1.8,pt:150},scalatore:{c:58,v:2,s:15,pt:140}},
  faro:{danno:44,angolo:.105,largo:.155,consumo:25,ricarica:13.5,energia:100,vuoto:1.5}, // danno e consumo al secondo
  tapp:{chiusa:.95,attesa:3.4,attesaMot:1.6,colpo:34,perfetta:.36}, sasso:{volo:1.25,danno:34,dannoTop:7}, ap:{hp:100,top:300,grata:.5},
  lampo:{carica:3,danno:70}, combo:2.8, vite:5, ruba:{v:3.1,c:44,dentro:1.2},
  re:{hp:170,abbagliato:5.2,danno:42,attesa:[2.4,2.1,1.8],banda:[3.2,2.4,1.9]}, dem:{hp:120,stordito:4.6,danno:46,botta:42,bottaTop:22,carica:1.25,banda:[4.4,3.4]},
  // ordine della partita: ondate 0-7, il Demolitore a meta', il Re alla fine
  tappe:[0,1,2,3,'dem',4,5,6,7,'re'], ritmo:[.95,.8,.74], coraggio:[1,1.1,1.2,1.3,1.42,1.54,1.6,1.75,1.5], forza:[1,1,1.1,1.6,1.9,2.3,2.5,2.9,2.6], // forza: quanto in fretta scassinano
  tempo:['pioggia','pioggia','pioggia','gelo','tempesta','caldo','nebbia','finale'], tensione:[0,1,2,3,3,2,1,3],
  gelo:{base:.5,infisso:.13}, caldo:{base:1.55,infisso:.09,tapp:.2}, notte:{coraggio:.38,ritmo:.88,forza:.3},
  onde:[ // le prime tre sono scritte a mano: [secondi dopo il precedente, chi, lato, apertura], 'W' = aspetta che il giardino sia vuoto
    [[.4,'ladro',-1,'gl'],['W',.5,'ladro',1,'gr'],['W',.7,'ladro',-1],[.9,'ladro',1],[2.6,'corridore',-1],[1.2,'ladro',1],[1.5,'ladro',-1],[1.7,'corridore',1],[.5,'corridore',-1],[1.8,'ladro',1],[.9,'ladro',-1]],
    [[.5,'corridore',1],[.8,'corridore',-1],[1.8,'lanciatore',1],[2.4,'ladro',-1],[1.3,'ladro',1],[1.6,'corridore',-1],[1.7,'lanciatore',-1],[1.3,'ladro',1],[1,'ladro',1],[1.8,'corridore',-1],[.5,'corridore',1],[1.6,'ladro',-1],[1.1,'lanciatore',1],[1.5,'ladro',-1],[1.1,'corridore',1],[1.2,'ladro',1],[.7,'corridore',-1]],
    [[.5,'scalatore',-1],[1.6,'ladro',1],[1.2,'scalatore',1],[1.6,'corridore',-1],[1.5,'lanciatore',-1],[1.2,'corridore',1],[1.4,'ladro',-1],[1.3,'scalatore',1],[1.2,'ladro',-1],[.7,'corridore',1],[1.3,'scalatore',-1],[1.2,'lanciatore',1],[1.2,'ladro',1],[.7,'ladro',-1],[1.4,'scalatore',1],[1,'corridore',-1],[.5,'corridore',1]],
    // dalla quarta in poi si sorteggiano: quanti, ogni quanti secondi, probabilita' di arrivare in coppia, e di che tipo
    {n:24,ogni:1.2,coppia:.28,tipi:{ladro:5,corridore:4,scalatore:3,lanciatore:2}},{n:28,ogni:1.1,coppia:.32,tipi:{ladro:4,corridore:6,scalatore:3,lanciatore:3}},{n:28,ogni:1.08,coppia:.32,tipi:{ladro:4,corridore:3,scalatore:5,lanciatore:3}},{n:26,ogni:1.18,coppia:.38,tipi:{ladro:7,corridore:3,scalatore:3,lanciatore:1}},{n:38,ogni:.96,coppia:.38,tipi:{ladro:4,corridore:5,scalatore:4,lanciatore:3}}]
};
const TITOLI=[['Ondata 1',''],['Ondata 2','Arrivano i sassi'],['Ondata 3','Occhio al piano di sopra'],['Ondata 4','Gelata'],['Ondata 5','Tempesta'],['Ondata 6','Notte torrida'],['Ondata 7','Nebbia'],['Ondata 8','Assalto finale']];
const ICO={ // icone disegnate per il gioco
  finestra:'<rect x="7" y="6" width="34" height="36" rx="3"/><path d="M24 6v36M7 24h34"/><path d="M12 19l6-8M29 38l7-9" opacity=".6"/>',porta:'<rect x="11" y="4" width="26" height="40" rx="2"/><path d="M31 14v18" stroke-width="4"/><path d="M15 12h9M15 20h9M15 28h9M15 36h9" opacity=".6"/>',
  grata:'<rect x="6" y="7" width="36" height="34" rx="2"/><path d="M14 7v34M24 7v34M34 7v34M6 18h36M6 30h36"/>',cancello:'<path d="M5 44V14M43 44V14M5 38h38M5 24h38M14 44V13M24 44V9M34 44V13"/><circle cx="5" cy="10" r="3"/><circle cx="43" cy="10" r="3"/>',
  tapparella:'<rect x="6" y="5" width="36" height="8" rx="2"/><path d="M9 18h30M9 23h30M9 28h30"/><path d="M24 32v11m-5-5l5 5 5-5"/>',sole:'<path d="M6 40l7-20h22l7 20zM10 30h28M24 20v20"/><circle cx="24" cy="9" r="4"/><path d="M14 9h2M32 9h2M17 3l1 1M31 3l-1 1"/>',
  batteria:'<rect x="11" y="9" width="26" height="34" rx="4"/><path d="M19 9V5h10v4"/><path d="M26 16l-7 11h9l-6 10"/>',lente:'<path d="M8 20h10l22-13v34L18 28H8z"/><path d="M8 17v14"/>',lampo:'<path d="M27 4L10 27h12l-3 17 19-25H25z" fill="currentColor"/>',casa:'<path d="M6 23L24 7l18 16M11 20v21h26V20"/><path d="M20 41V29h8v12"/>',infissi:'<rect x="4" y="5" width="18" height="17" rx="2"/><path d="M13 5v17"/><rect x="26" y="5" width="18" height="17" rx="2"/><path d="M35 5v17"/><rect x="4" y="26" width="18" height="17" rx="2"/><path d="M13 26v17"/><rect x="26" y="26" width="18" height="17" rx="2"/><path d="M35 26v17"/>',suona:'<path d="M8 18h8l11-9v30l-11-9H8z"/><path d="M33 17c4 4 4 10 0 14M37 12c7 7 7 17 0 24"/>',muto:'<path d="M8 18h8l11-9v30l-11-9H8z"/><path d="M33 19l10 10M43 19L33 29"/>',pausa:'<path d="M17 10v28M31 10v28" stroke-width="6"/>'};
const ico=(n,c='')=>`<svg class="ico ${c}" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICO[n]}</svg>`;
const CARTE={
  infisso:{i:'finestra',n:'Infisso Schüco',t:'Scegli tu la finestra: resiste il triplo, i sassi le fanno il solletico e isola da caldo e freddo.',v:'Dal vero: esistono versioni antieffrazione certificate.'},
  infissi:{i:'infissi',n:'Infissi Schüco ovunque',t:'Anche le altre tre finestre diventano come la prima.',v:'Dal vero: meno spifferi e meno spesa per riscaldare.',serve:'infisso'},
  porta:{i:'porta',n:'Porta blindata',t:'I ladri ci mettono il triplo a forzare l’ingresso.',v:'Dal vero: è uno dei punti più presi di mira.'},
  inferriate:{i:'grata',n:'Inferriate su misura',t:'Le finestre a terra resistono il doppio.',v:'Dal vero: le costruiamo nella nostra officina.'},
  cancello:{i:'cancello',n:'Cancello in ferro',t:'Per entrare in giardino bisogna scavalcare: più tempo per puntarli.',v:'Dal vero: disegnato e realizzato su misura.'},
  tapparelle:{i:'tapparella',n:'Tapparelle motorizzate',t:'Tornano pronte in metà tempo.',v:'Dal vero: puoi chiuderle tutte con un tasto.'},
  solare:{i:'sole',n:'Fotovoltaico con batteria',t:'Il faro dura il 60% in più e non teme i blackout.',v:'Dal vero: con la funzione di backup le luci restano accese anche senza rete.'},
  accumulo:{i:'batteria',n:'Seconda batteria',t:'Il faro si ricarica quasi al doppio della velocità.',v:'Dal vero: di sera usi l’energia prodotta di giorno.',serve:'solare'},
  lente:{i:'lente',n:'Faro più largo',t:'Con un colpo di luce ne prendi due o tre insieme.',v:''}};
const GRIDA=['La luce!','Scappaaa!','Mamma mia!','Oh no!','Via via via!','Aiuto!','I miei occhi!'];
// ===================== AVVIO =====================
const cv=$('#c'), ui=$('#ui'), suono=new Suono(); let film,r,W,resa,cam,S,Q={},ora=0,vw=1,vh=1;
const st={}; // stato della macchina da presa
// livelli: 3 massimo, 2 alto, 1 medio, 0 leggero, -1 leggero a risoluzione ridotta
const LIV={3:{d:2,ms:4},2:{d:1.5,ms:4},1:{d:1.1,ms:2},0:{d:1},'-1':{d:.72}};
function qualita(n){ Q.n=n; document.documentElement.dataset.q=n+' '+JSON.stringify(Q.prove||[]); const l=LIV[n],d=devicePixelRatio||1; Q.dpr=min(d,l.d*(touch&&n>=0?1.25:1)); Q.post=n>0; W.spot.castShadow=n>0; W.controluce.visible=n>0; W.aloni.visible=n<1; Q.gocce=n>=2?3000:n===1?2000:1100; misura() }
function prova(n){ // quanto ci mette davvero questa scheda grafica a disegnare un'immagine
  qualita(n); const g=r.getContext(), b=new Uint8Array(4); const f=()=>{disegna();g.readPixels(0,0,1,1,g.RGBA,g.UNSIGNED_BYTE,b)}; f();f(); const t=performance.now(); let k=0; do{f();k++}while(k<6&&performance.now()-t<160); return (performance.now()-t)/k }
function scegliQualita(){ st.regia={}; inq(V(.4,1.7,13.4),V(.1,2.75,0),43); camera(.016); let n=touch?2:3; for(;n>-1;n--){ const ms=prova(n); (Q.prove??=[]).push([n,+ms.toFixed(1)]); if(ms<(n>1?13:17.6)) break } st.regia=null; if(Q.n!==n) qualita(n) }
function misura(){
  vw=innerWidth; vh=innerHeight; r.setPixelRatio(Q.dpr); r.setSize(vw,vh,false); const w=vw*Q.dpr|0,h=vh*Q.dpr|0; if(Q.post) resa.misura(w,h,LIV[Q.n].ms); r.toneMapping=Q.post?THREE.NoToneMapping:THREE.ACESFilmicToneMapping; r.toneMappingExposure=1.15; W.sc.traverse(o=>{if(o.material)o.material.needsUpdate=true});
  const a=vw/vh, vert=a<1; cam.aspect=a; const hw=vert?5.75:a<1.5?7.6:8.7; const d=vert?21.5:15.6; let half=atan(hw/((d-2.5)*a)); half=max(half,vert?.3:.365); // apertura che fa entrare tutta la casa
  Q.base={p:V(0,vert?7.2:5,d),l:V(0,vert?2.0:3.35,0),fov:half*2*180/PI}; Q.vert=vert;
  const f=Q.base.l.clone().sub(Q.base.p).normalize(), up=V(0,1,0).addScaledVector(f,-f.y).normalize(), k=3.6, H=tan(half)*k; W.faro.scale.setScalar(H*(vert?.34:.4)); W.faro.position.copy(Q.base.p).addScaledVector(f,k).addScaledVector(up,-H*(vert?.80:.82));
  const px=h/(2*tan(half)); W.part.material.uniforms.px.value=px; W.spruzzi.material.uniforms.px.value=px; W.neve.material.uniforms.px.value=px; document.body.classList.toggle('vert',vert);
}
async function avvia(){
  try{ r=new THREE.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance',preserveDrawingBuffer:false}); }catch(e){ return errore('Il tuo browser non riesce ad avviare la grafica 3D.') }
  r.shadowMap.type=THREE.PCFShadowMap; r.info.autoReset=false; const b=$('#barra i'); b.style.width='15%';
  try{ await carica(document.currentScript?.dataset?.m||'/gioco3d/modelli.dat',x=>b.style.width=x*100+'%') }catch(e){ console.error(e); return errore('Non riesco a caricare il gioco. Controlla la connessione e ricarica la pagina.') }
  cam=new THREE.PerspectiveCamera(40,1,.08,400); W=creaMondo(r); W.cam=cam; creaMeteo(W); W.scintilla=()=>{if(S.fase==='gioco')suono.suona('scossa',.35)}; resa=new Resa(r); W.lampo=0; W.scossa=0; W.alba=0; W.albaT=0; W.buio=1; W.buioT=1;
  qualita(par.has('q')?+par.get('q'):touch?1:2); b.style.width='100%';
  for(const t of ['ladro','corridore','lanciatore','scalatore','re']) creaLadro(t,W).via();
  // l'ombra della luna su casa e giardino si calcola una volta sola
  W.luna.shadow.autoUpdate=false; W.luna.shadow.needsUpdate=true; nuova(); r.compile(W.sc,cam); disegna(); W.scena.castShadow=W.alberi.castShadow=false; ombreCasa(); if(!par.has('q')) scegliQualita(); addEventListener('resize',misura);
  film=creaFilm({W,Q,st,suono,inq,regia,$,KF,sfuma,get S(){return S},scossa:k=>{W.scossa=max(W.scossa,k)},sasso:()=>{const m=mesh('sasso',W.mSas||(W.mSas=mat({roughness:.8})));m.scale.setScalar(1.6);return m}}); $('#carica').classList.add('via'); comandi(); if(TEST){ window.G={get S(){return S},W,Q,R,cam,passo:(dt,n=1)=>{for(let i=0;i<n;i++)aggiorna(dt)},disegna,premi,lascia,punta,tocca,lampo,scegli,ondata,salta,THREE,vinci,perdi,boss,suono,r,schermo,fermo:0,film,prossimo,altraNotte,inizia,attesa}; } attesa(); suono.prepara('/gioco3d/musica/',['intro']); requestAnimationFrame(giro);
}
function ombreCasa(){ // sagome semplici che fermano il fascio del faro al posto della casa intera
  const m=new THREE.MeshBasicMaterial({colorWrite:false,depthWrite:false}); const b=(x,y,z,w,h,d)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y,z);o.castShadow=true;W.sc.add(o)}; for(const x of[-7.4,7.4]){b(x,.6,-1.5,.6,1.3,6.6);b(x,.6,7.2,.6,1.3,4)} for(const x of[-6.35,6.35])b(x,1.6,1.2,.1,3.1,.1); for(const x of[-1.42,1.42]){b(x,.25,1.35,.5,.5,.5);b(x,1.1,1.35,.5,.6,.5)} b(-4.7,.4,3,.3,.8,.3) }
function errore(t){ $('#carica').classList.remove('via'); $('#carica p').textContent=t; $('#barra').style.display='none' }
function nuova(){
  S?.ladri?.forEach(l=>l.via()); S?.sassi?.forEach(s=>s.m&&W.sc.remove(s.m)); S?.anelli?.forEach(a=>a.remove());
  S={fase:'intro',t:0,pausa:false,vel:1,ladri:[],sassi:[],anelli:[],onda:-1,punti:0,vite:R.vite,combo:0,comboT:0,comboMax:0,en:100,enMax:100,vuoto:0,car:0,pot:{},fermati:0,parate:0,mira:V(0,2,0),mt:V(0,2,0),fuoco:false,fp:0,coda:[],cT:0,guide:{},re:null,buio:0,i:-1,notte:0,visti:{},comparse:[],ledK:null};
  W.ap.forEach(a=>{a.hp=a.max=R.ap.hp;a.top=false;a.s=0;a.ct=0;a.cd=0;a.porto=0;a.v1.visible=false;a.v0.visible=true;if(a.c1){a.c1.visible=false;a.c0.visible=true}if(a.grata)a.grata.visible=false;a.kt=KF}); W.pannelli.visible=W.batteria.visible=W.accu2.visible=false; W.riparaRete(); W.tempo('pioggia'); W.buioT=1; suono.vento(0); W.cancelli.forEach(c=>c.visible=false); W.albaT=0; hud();
}
// ===================== COMANDI =====================
const rc=new THREE.Raycaster(), nd=new THREE.Vector2(), v1=V(0,0,0), v2=V(0,0,0);
function schermo(p){ v1.copy(p).project(cam); return {x:(v1.x*.5+.5)*vw,y:(-v1.y*.5+.5)*vh,ok:v1.z<1} }
function mirato(l){ return v2.copy(l.g.position).setY(l.g.position.y+.95*l.taglia) }
function punta(x,y){ // dal dito alla scena, con un po' di aiuto verso il ladro piu' vicino
  nd.set(x/vw*2-1,-(y/vh)*2+1); rc.setFromCamera(nd,cam); const o=rc.ray.origin,d=rc.ray.direction; let t=1e9; if(d.y<-.001) t=-o.y/d.y; const tf=(.25-o.z)/d.z; if(tf>0&&tf<t) t=tf; if(t>60) t=60; S.mt.copy(o).addScaledVector(d,t); S.mt.x=max(-9,min(9,S.mt.x));
  let b=null,bd=touch?64:44; for(const l of S.ladri){ if(!vivo(l)) continue; const p=schermo(mirato(l)), q=hypot(p.x-x,p.y-y); if(p.ok&&q<bd){bd=q;b=l} } S.agg=b; }
const vivo=l=>!['fuga','dentro','via'].includes(l.st);
function apVicina(x,y){ let b=null,bd=1; for(const a of W.ap){ const p=schermo(a.p), q=schermo(v2.copy(a.p).add(V(.75,.83,0))), hw=max(touch?30:20,abs(q.x-p.x)*1.12), hh=max(touch?32:22,abs(q.y-p.y)*(a.porta?1.35:1.1)); const k=max(abs(x-p.x)/hw,abs(y-p.y)/hh); if(k<bd){bd=k;b=a} } return b }
function premi(x,y){ if(!S||S.pausa) return; if(S.fase==='posa'){ const a=apVicina(x,y); if(a&&!a.porta&&!a.top) monta(a); return } if(S.fase!=='gioco') return; punta(x,y); S.fuoco=true; S.lentoG=0; if(S.agg&&S.agg.st!=='scassa'&&S.agg.st!=='sale') return; const a=apVicina(x,y); if(a) tocca(a) }
function lascia(){ if(S) S.fuoco=false }
function comandi(){
  const ini=e=>{ suono.sblocca(); if(e.target.closest?.('button,a,.carta')) return; e.preventDefault?.(); cv.setPointerCapture?.(e.pointerId); premi(e.clientX,e.clientY) };
  cv.addEventListener('pointerdown',ini); cv.addEventListener('pointermove',e=>{ if(S.fase==='gioco'&&!S.pausa&&(S.fuoco||e.pointerType==='mouse')) punta(e.clientX,e.clientY) }); for(const k of['pointerup','pointercancel']) cv.addEventListener(k,lascia); addEventListener('blur',lascia);
  addEventListener('pointerdown',()=>suono.sblocca(),{capture:true}); addEventListener('contextmenu',e=>e.preventDefault());
  addEventListener('keydown',e=>{ suono.sblocca(); if(e.repeat) return; if(e.key==='Escape'||e.key==='p') return pausa(!S.pausa); if(e.key===' '||e.key==='Enter'){ if(S.fase==='attesa') return inizia(); if(S.fase==='intro'||S.fase==='film') return salta(); if(S.fase==='gioco'&&e.key===' '){ e.preventDefault(); lampo() } } const a={1:'gl',2:'gr',3:'ul',4:'ur',5:'porta'}[e.key]; if(a&&S.fase==='gioco'&&!S.pausa) tocca(W.ap.find(x=>x.id===a)) });
  $('#salta').onclick=salta; $('#bGioca').onclick=inizia; $('#bLampo').onclick=lampo; $('#pausa').onclick=()=>pausa(true); $('#riprendi').onclick=()=>pausa(false); $('#ricomincia').onclick=()=>{pausa(false);riparti()}; $('#audio').onclick=()=>{ suono.attiva(!suono.on); audioIco() }; audioIco();
  document.addEventListener('visibilitychange',()=>{ if(document.hidden){ if(S.fase==='gioco') pausa(true); suono.sospendi(true) } else if(!S.pausa) suono.sospendi(false) });
}
function audioIco(){ $('#audio').innerHTML=ico(suono.on?'suona':'muto'); $('#audio').setAttribute('aria-label',suono.on?'Togli il suono':'Attiva il suono') }
function pausa(v){ if(v&&!['gioco','scelta','posa'].includes(S.fase)) return; S.pausa=v; S.fuoco=false; $('#pp').classList.toggle('on',v); suono.sospendi(v) }
// ===================== MACCHINA DA PRESA E REGIA =====================
function inq(p,l,fov){ st.p=p; st.l=l; st.fov=fov }
function camera(dt){
  const b=Q.base; let p,l,f; if(st.regia){ p=st.p; l=st.l; f=st.fov; if(vw<vh) f=2*atan(tan(f*PI/360)*min(1.7,.8*vh/vw))*180/PI } else { const mx=S.mira.x*.045,my=(S.mira.y-2.5)*.03; st.ox=lerp(st.ox||0,mx,min(1,dt*3)); st.oy=lerp(st.oy||0,my,min(1,dt*3)); p=v1.copy(b.p).add(v2.set(st.ox+.12*sin(ora*.4),st.oy+.05*sin(ora*.53),0)).clone(); l=b.l.clone().add(V(st.ox*1.6,st.oy,0)); f=b.fov;
    if(st.zoom>0){ const k=sm(0,1,min(1,st.zoom)); p.lerp(st.zp,k*.42); l.lerp(st.zl,k*.8) } }
  if(st.sf>0){ st.sf=max(0,st.sf-dt/st.sd); const k=1-sm(0,1,1-st.sf); p=p.clone().lerp(st.p0,k); l=l.clone().lerp(st.l0,k); f=lerp(f,st.f0,k) }
  W.scossa*=Math.exp(-dt*6); const s=calmo?0:W.scossa; cam.position.copy(p); if(s>.002) cam.position.add(V(sin(ora*71)*s,sin(ora*83+1)*s,0)); cam.lookAt(l); if(s>.002) cam.rotation.z+=sin(ora*63)*s*.05; if(abs(cam.fov-f)>.01){ cam.fov=f; cam.updateProjectionMatrix() }
}
function sfuma(d=1){ st.p0=cam.position.clone(); st.l0=cam.position.clone().add(cam.getWorldDirection(V(0,0,0)).multiplyScalar(14)); st.f0=cam.fov; st.sf=1; st.sd=d }
function fulmine(k=1){ W.lampo=k; setTimeout(()=>suono.suona('tuono',min(1,.5+k*.5)),120+Math.random()*250) }
function regia(scene,fine){ st.regia={scene,i:-1,t:0,d:0,fine}; avantiRegia() }
function avantiRegia(resto=0){ const g=st.regia; if(!g) return; g.scene[g.i]?.dopo?.(); g.i++; g.t=resto; const s=g.scene[g.i]; W.spegniSaette(); if(!s){ st.regia=null; g.fine?.(); return } g.ev=(s.ev||[]).map(e=>({t:e[0],f:e[1]})); s.prima?.(); s.agg?.(min(1,g.t/s.d),g.t,0) }
function aggRegia(dt){ const g=st.regia; if(!g) return; const s=g.scene[g.i]; g.t+=dt; for(const e of g.ev) if(!e.x&&g.t>=e.t){ e.x=1; e.f() } if(st.regia!==g) return; s.agg?.(min(1,g.t/s.d),min(g.t,s.d),dt); if(g.t>=s.d) avantiRegia(g.t-s.d) }
const io=k=>k<.5?4*k*k*k:1-(-2*k+2)**3/2;
function attesa(){ S.fase='attesa'; W.faro.visible=false; $('#avvio').classList.add('on'); if(SFIDA) $('#avvio p').innerHTML=`Un amico ha fatto <b>${SFIDA.toLocaleString('it-IT')}</b> punti. Tocca a te.`; regia([{d:1e9,agg(u,t){ inq(V(-5.2+sin(t*.09)*2.6,2.2+.4*sin(t*.13),17.6),V(-.2,4.1,0),41) }}]) }
async function inizia(){ if(S.fase!=='attesa') return; S.fase='intro'; suono.sblocca(); suono.prepara('/gioco3d/musica/',['intro']); $('#avvio').classList.remove('on'); document.body.classList.add('film'); $('#salta').classList.add('on'); await Promise.race([Promise.all([suono.file.intro,suono.c?.resume?.()]),new Promise(f=>setTimeout(f,1500))]); if(S.fase!=='intro') return; S.sinc=suono.intro(); S.tF=0; film.intro(fineIntro); suono.prepara('/gioco3d/musica/',['notte0','notte1']) }
function spegni(id){ const a=W.ap.find(x=>x.id===id); a.kt=0; a.scatto=1; suono.suona('clic') }
function chiudiFilm(){ st.regia=null; film.didascalia(''); film.congeda(); $('#salta').classList.remove('on'); $('#titolo').classList.remove('on'); document.body.classList.remove('film'); W.faro.visible=true; W.scuro=0; W.buioT=1; W.ap.forEach(a=>a.kt=KF); S.accendi=0; S.ledK=null }
function fineIntro(){ chiudiFilm(); S.fase='gioco'; S.mt.set(-3,1.2,3); S.en=S.enMax; suono.brano('notte',1.5,S.saltato?0:.7); S.saltato=0; hud(); prossimo() }
function filmato(f,dopo){ S.fase='film'; S.fuoco=false; togliGuida(); document.body.classList.add('film'); $('#salta').classList.add('on'); f(()=>{ chiudiFilm(); if(!(st.sf>0)) sfuma(.8); dopo() }) }
function salta(){ const g=st.regia; if(!g?.fine||!['intro','film'].includes(S.fase)) return; sfuma(.7); W.flash=0; S.saltato=1; st.regia=null; g.scene[g.i]?.dopo?.(); g.fine() }
// ===================== TAPPE DELLA PARTITA =====================
function prossimo(){ S.i++; const mu={1:'boss',3:'tempesta',7:'alba'}[S.i]; if(mu) suono.prepara('/gioco3d/musica/',[mu]); const x=R.tappe[S.i]; if(x==='dem') boss('demolitore'); else if(x==='re') boss('re'); else ondata(x) }
function clima(n){ W.tempo(n); const v={pioggia:[.055,0],gelo:[.004,.1],tempesta:[.17,.34],caldo:[.002,0],nebbia:[.012,.04],finale:[.13,.24]}[n]; suono.pioggia(v[0]); suono.vento(v[1]) }
function ondata(n){ S.onda=n; const t=R.tempo[n], via=()=>{ clima(t); avviaOnda(n) }; suono.brano(t==='tempesta'||t==='finale'?'tempesta':'notte'); suono.tensione(R.tensione[n]); if(['gelo','tempesta','caldo','nebbia'].includes(t)&&!S.visti[t]){ S.visti[t]=1; hud(); return filmato(film[t],via) } if(t==='tempesta') W.guastaRete(); via() }
function avviaOnda(n){ S.fase='gioco'; const o=R.onde[n], q=R.notte.ritmo**S.notte; if(Array.isArray(o)) S.coda=o.map(e=>e[0]==='W'?{w:1,d:e[1],k:e[2],l:e[3],a:e[4]}:{d:e[0]*R.ritmo[n]*q,k:e[1],l:e[2],a:e[3]}); else { const sacco=Object.entries(o.tipi).flatMap(([k,v])=>Array(v).fill(k)); let l=pesca([-1,1]); S.coda=Array.from({length:o.n},(_,i)=>{ if(Math.random()<.68) l=-l; return {d:i?(Math.random()<o.coppia?.3:o.ogni*caso(.75,1.3))*q:.5,k:pesca(sacco),l} }) } S.cT=S.coda[0].d+(S.i?1.1:.4); S.saT=3; if(S.i||S.notte) cartello(...TITOLI[n]); hud() }
// ===================== ONDATE =====================
function scorri(dt){
  if(S.re) return; if(S.coda.length){ const e=S.coda[0]; if(e.w&&attivi()) return; S.cT-=dt; if(S.cT>0) return; S.coda.shift(); nasci(e.k,e.l,e.a); if(S.coda[0]) S.cT=S.coda[0].d; return }
  if(!attivi()&&!S.sassi.length&&!S.fineOnda){ S.fineOnda=1.1; }
  if(S.fineOnda){ S.fineOnda-=dt; if(S.fineOnda<=0){ S.fineOnda=0; superata() } } }
const attivi=()=>S.ladri.filter(l=>l.st!=='fuga').length;
function rimettiCasa(){ let b=0; W.ap.forEach(a=>{b+=a.hp/a.max*60|0;a.hp=a.max;a.crepa=0}); S.punti+=b; S.en=S.enMax; S.fuoco=false; S.combo=0; suono.suona('scelta'); hud() }
function superata(){ rimettiCasa(); if(restano().length) return mostraCarte(); if(S.vite<R.vite){ S.vite++; hud() } cartello('Ondata respinta',''); S.fase='respiro'; S.fT=0 }
function nasci(k,lato,ap,extra={}){
  const l=creaLadro(k,W), D=R.tipi[k]; Object.assign(l,{st:'entra',c:D.c*cor(),cm:D.c*cor(),v:D.v*caso(.93,1.07),lato,lit:0,stun:0,ap:null,tT:0,porta:false,buio:0,boss:false,muto:1}); l.g.position.set(lato*9.3,0,3.5+caso(-.85,.85)); l.ry=-lato*PI/2; l.arnese(k!=='lanciatore'); l.sasso(k==='lanciatore'); l.bottino(false); l.b.sack.visible=true;
  if(k==='lanciatore'){ l.posto=V(lato*caso(4.3,5),0,caso(4.6,5.8)); l.vie=[l.posto.clone()] }
  else { const c=W.ap.filter(a=>k==='scalatore'?a.alto:!a.alto); let a=ap&&W.ap.find(x=>x.id===ap); if(!a){ const oc=a=>S.ladri.filter(o=>o.ap===a&&vivo(o)).length*3+(a.p.x*lato<0?1.2:0)+Math.random()*1.4; a=c.sort((x,y)=>oc(x)-oc(y))[0] } l.ap=a; l.vie=via(a,lato) }
  if(S.pot.cancello&&!extra.dentro) l.scav=1; S.ladri.push(l); Object.assign(l,extra); return l;
}
const forza=()=>R.forza[S.re&&S.re.tipo==='re'?8:S.onda]*(1+R.notte.forza*S.notte);
const cor=()=>R.coraggio[S.re&&S.re.tipo==='re'?8:S.onda]*(1+R.notte.coraggio*S.notte);
function via(a,lato){ const x=a.p.x, o=caso(-.18,.18); if(a.porta) return [V(lato*4,0,3.2),V(lato*1.3,0,2.7),V(o*1.6,.24,1.3)]; if(a.alto){ const s=Math.sign(x); return [V(lato*5.2,0,2.6),...(s!==lato?[V(s*2.6,0,2.6)]:[]),V(s*3.36,0,.72),V(s*3.36,3.45,.46),V(s*2.5,3.58,.4)] } return [V(lato*5,0,2.9),...(Math.sign(x)!==lato?[V(-x*.9,0,2.7)]:[]),V(x+o,0,1.18)] }
const suolo=(x,z)=>z<1.12&&abs(x)<1.18?.24:0;
function verso(l,p,v,dt){ const g=l.g.position, d=v2.copy(p).sub(g), q=d.length(); if(q<.06){ g.copy(p); return true } d.multiplyScalar(min(1,v*dt/q)); g.add(d); if(abs(d.x)+abs(d.z)>1e-5&&l.st!=='sale') l.gira=Math.atan2(d.x,d.z); return q<=v*dt }
function gira(l,dt,k=9){ if(l.gira==null) return; let d=(l.gira-l.ry)%(2*PI); if(d>PI)d-=2*PI; if(d<-PI)d+=2*PI; l.ry+=d*min(1,dt*k); l.g.rotation.y=l.ry }
function spaventa(l,modo){ // il coraggio e' finito
  const g=l.g.position; if(l.porta){ l.porta=false; l.bottino(false); S.punti+=300; testo(mirato(l),'RECUPERATO!','verde'); suono.suona('moneta',7); W.sbuffo(mirato(l),14,{c:[[1.6,1.2,.3],[.7,1.5,.3]],luce:1,v:4,g:6,s:.3}) }
  l.sasso(false); l.arnese(false); S.fermati++; S.fatti=(S.fatti||0)+1; punti(R.tipi[l.tipo].pt,mirato(l)); W.sbuffo(v1.copy(g).setY(g.y+.2),8,{v:2.2,s:.5,o:.4}); W.sbuffo(mirato(l),9,{c:[[1.8,1.3,.35]],luce:1,v:3.6,g:5,s:.24}); suono.suona('urlo',{corridore:1.35,lanciatore:.72,scalatore:1.15}[l.tipo]||1);
  if(Math.random()<.5) testo(v1.copy(g).setY(g.y+3.1),pesca(GRIDA),'grido'); l.sq=1.32; if(modo!=='luce') W.scossa=max(W.scossa,.05); S.vel=min(S.vel,.45);
  if(g.y>1){ l.st='cade'; l.vy=2.2; l.vz=2.1 } else { l.st='salta'; l.tT=.42; l.vy=0 }
}
function punti(n,p){ S.combo=S.comboT>0?S.combo+1:1; S.comboT=R.combo; S.comboMax=max(S.comboMax,S.combo); const k=min(5,S.combo), t=Math.round(n*k*(S.re?.35:1)/5)*5; // durante il boss i complici valgono meno: niente punti facili allungando la sfida
  S.punti+=t; S.car=min(100,S.car+R.lampo.carica+k); testo(p,`+${t}`+(k>1?`<small>x${k}</small>`:''),k>2?'oro grande':'oro'); if(k>1) suono.suona('moneta',min(8,k*2)); hud() }
// ===================== TAPPARELLE, PORTA, LAMPO =====================
function tocca(a){
  if(a.cd>0){ suono.suona('vuoto'); a.no=1; return } a.ct=R.tapp.chiusa; a.t0=ora; a.cd=R.tapp.chiusa+(S.pot.tapparelle?R.tapp.attesaMot:R.tapp.attesa); a.attesa=a.cd; a.giu=1; suono.suona('serranda'); S.usate=(S.usate||0)+1; let n=0;
  for(const l of S.ladri) if(l.ap===a&&(l.st==='scassa'||l.st==='sfonda')){ n++; l.c-=R.tapp.colpo*(a.alto?1.6:1); l.stun=1.25; l.sq=.6; W.sbuffo(mirato(l),12,{c:[[2,1.7,.5],[2,2,2]],luce:1,v:4,s:.32}); if(a.porta){ l.g.position.z+=.5 } if(l.c<=0) spaventa(l,'sbam'); else { punti(60,mirato(l)); suono.suona('stordito') } }
  if(n){ testo(v1.copy(a.p).add(V(0,.5,.6)),a.porta?'PORTA IN FACCIA!':'SBAM!','sbam'); suono.suona('sbam'); W.scossa=.13; S.vel=.12; S.fermo=.07 }
}
function lampo(){ if(S.fase!=='gioco'||S.car<100||S.pausa) return; S.car=0; W.flash=1.1; W.lampo=1.4; W.scossa=.2; S.vel=.1; suono.suona('lampo'); testo(V(0,4,3),'LAMPO!','sbam grande'); for(const l of [...S.ladri]) if(vivo(l)&&l.st!=='dentro'){ if(l.boss) continue; l.c-=R.lampo.danno; l.stun=1; l.lit=1; if(l.c<=0) spaventa(l,'lampo') } hud() }
function tira(l,a,da,volo=R.sasso.volo){ const m=mesh('sasso',W.mSas||(W.mSas=mat({roughness:.8}))); m.castShadow=true; m.scale.setScalar(l.boss?2.1:1.15); W.sc.add(m); const an=el('anello'); ui.append(an); S.anelli.push(an); S.sassi.push({m,a,l,t:0,d:volo,p0:da.clone(),p1:a.p.clone().setZ(.12),an,h:l.boss?2.6:2}); suono.suona('lancio') }
function sassi(dt){ for(const s of S.sassi){ s.t+=dt/s.d; const u=min(1,s.t); if(!s.mz){ s.m.position.lerpVectors(s.p0,s.p1,u); s.m.position.y+=sin(u*PI)*s.h*(s.ind?.4:1); s.m.rotation.x+=dt*9; s.m.rotation.z+=dt*6; }
    if(s.an){ const p=schermo(s.a.p), q=schermo(v2.copy(s.a.p).setY(s.a.p.y+.85)), z=abs(q.y-p.y)*2.1; s.an.style.cssText=`width:${z}px;height:${z}px;transform:translate(${p.x-z/2}px,${p.y-z/2}px);--k:${2.3-1.3*u};--o:${min(1,u*4)};--h:${u>.72?1:0}` }
    if(s.mz&&(s.l.st!=='alza'||S.fase!=='gioco')){ s.x=1; s.an?.remove(); continue }
    if(u<1) continue; s.x=1; if(s.m) W.sc.remove(s.m); s.an?.remove(); if(s.mz){ mazzata(s); continue }
    if(s.ind){ colpitoRe(s); continue } const a=s.a;
    if(a.ct>0){ const perf=ora-a.t0<R.tapp.perfetta; S.parate++; suono.suona('parata'); W.scossa=.08; S.vel=.2; W.sbuffo(s.p1,14,{c:[[2,2,2.4],[2,1.6,.5]],luce:1,v:5,s:.3}); testo(v1.copy(a.p).add(V(0,.6,.5)),perf?'PARATA PERFETTA!':'PARATA!','sbam'); punti(perf?250:150,s.p1); a.giu=1;
      if(s.l&&vivo(s.l)){ const da=s.p1.clone(); if(s.l.boss||perf){ const m=s.m; W.sc.add(m); S.sassi.push({m,ind:1,l:s.l,t:0,d:.42,p0:da,p1:mirato(s.l).clone().setY(s.l.g.position.y+1.35*s.l.taglia),h:1}) } } }
    else { danno(a,a.top?R.sasso.dannoTop:a.porta?20:R.sasso.danno); suono.suona(a.porta?'sbam':'vetro'); W.scossa=.12; W.sbuffo(s.p1,16,{c:a.top?[[1.6,1.6,1.8]]:[[.9,1.3,1.7],[1.4,1.6,1.8]],luce:1,v:3.4,g:7,s:.2}); if(a.top) testo(a.p,'Non fa niente!','verde') } }
  S.sassi=S.sassi.filter(s=>!s.x); S.anelli=S.anelli.filter(a=>a.isConnected) }
function danno(a,n){ a.hp=max(0,a.hp-n); a.crepa=1-a.hp/a.max; a.botta=1 }
// ===================== LADRI =====================
function ladro(l,dt){
  const g=l.g.position, D=R.tipi[l.tipo]; l.fase+=dt*2; let po='furtivo';
  const lit=vivo(l)&&!l.boss&&abs(g.x)<7.7&&illum(l); l.lit+=((lit?S.fp:0)-l.lit)*min(1,dt*10); l.u.luce.value=l.lit;
  if(lit&&S.fp>.35&&!['salta','cade','dentro'].includes(l.st)){ l.c-=R.faro.danno*S.fp*dt; l.buio=1.2; if(l.muto){l.muto=0;l.sq=1.18} if(l.c<=0) return spaventa(l,'luce') } else { l.buio-=dt; if(l.buio<0) l.c=min(l.cm,l.c+9*dt) }
  const len=1-l.lit*.8;
  if(l.stun>0){ l.stun-=dt; posa(l,'stordito',dt); l.fase+=dt*5; return }
  if(W.tempoN==='gelo'&&l.st==='entra'&&abs(g.x)<7&&Math.random()<dt*.12){ l.stun=1.15; l.sq=.5; suono.suona('scivolone'); testo(v1.copy(g).setY(g.y+2.2),'Ops!','grido'); W.sbuffo(g,8,{v:2,s:.4,o:.6,c:[[.9,.95,1.05]]}); return }
  switch(l.st){
    case 'entra':{ if(l.scav&&abs(g.x)<7.95){ l.scav=0; l.st='scavalca'; l.tT=0; break } const v=l.v*len, p=l.vie[0]; l.fase+=dt*v*(l.tipo==='corridore'?3.1:4.1); po=l.tipo==='corridore'?'corsa':'furtivo'; if(verso(l,p,v,dt)){ l.vie.shift(); if(!l.vie.length){ l.st=l.tipo==='lanciatore'?'mira':'scassa'; l.tT=l.tipo==='lanciatore'?.7:0 } else if(l.vie[0].y>2){ l.st='sale'; l.gira=PI } } if(l.st==='entra') g.y=lerp(g.y,suolo(g.x,g.z),min(1,dt*14)); break }
    case 'scavalca':{ l.tT+=dt*len/1.7; const u=min(1,l.tT); g.x=l.lato*lerp(7.95,6.85,sm(.3,.8,u)); g.y=sin(min(1,u*1.05)*PI)*1.95; l.gira=-l.lato*PI/2; po=u<.45?'sale':u<.75?'scavalca':'volo'; l.fase+=dt*5; if(u>=1){ g.y=0; l.st='entra'; l.sq=.7 } break }
    case 'sale':{ po='sale'; l.fase+=dt*7*len; l.gira=PI; if(verso(l,l.vie[0],1.45*len,dt)){ l.vie.shift(); if(!l.vie.length) l.st='scassa' } break }
    case 'scassa':{ po='scassa'; l.gira=PI; const a=l.ap; l.fase+=dt*9; if(a.ct<=0){ danno(a,D.s*forza()*len*dt*(a.grata?.visible?R.ap.grata:1)); l.tT-=dt; if(l.tT<0){ l.tT=.42; suono.suona('scasso'); W.sbuffo(v1.copy(a.p).setZ(.3).setY(a.p.y+caso(-.4,.4)),3,{c:[[2.2,1.5,.4]],luce:1,v:2,g:6,s:.14}) } if(a.hp<=0) sfonda(l,a) } if(!S.guide.tap){ S.guide.tap=1; S.vel=.3; S.lentoG=1.6; guida('tap',a.porta?'<b>Tocca la porta</b> per sbattergliela in faccia':'<b>Tocca la finestra</b>: SBAM, tapparella!',a,6) } break }
    case 'mira':{ po=l.tT>1.0?'fermo':'carica'; l.gira=Math.atan2(-g.x*.6,-g.z); l.tT-=dt*len; if(l.tT<=0){ const t=W.ap.filter(a=>!a.porta&&!S.sassi.some(s=>s.a===a)); const a=pesca(t.length?t:W.ap); l.st='tiro'; l.tT=.35; l.sasso(false); tira(l,a,V(g.x,1.75,g.z)); if(!S.guide.sasso){ S.guide.sasso=1; S.vel=.35; S.lentoG=1.3; guida('sasso','<b>Tocca la finestra</b> quando il cerchio si chiude: il sasso torna indietro',a,5) } } break }
    case 'tiro': po='lancia'; l.tT-=dt; if(l.tT<=0){ l.st='mira'; l.tT=4.3; l.sasso(true) } break;
    case 'dentro': l.tT-=dt; if(l.tT<=0){ const a=l.ap; l.g.visible=l.om.visible=true; l.st='ruba'; l.porta=true; l.bottino(true); l.b.sack.visible=false; l.arnese(false); l.c=l.cm=R.ruba.c; g.set(a.p.x,a.alto?a.p.y-.8:suolo(a.p.x,.9),a.alto?.6:1); if(a.alto){ l.vy=1.5; l.vz=2.4; l.giu=1 } l.sq=1.25; l.vie=[V(a.p.x*1.15+(a.porta?l.lato*1.4:0),0,2.9),V(l.lato*9.6,0,3.5)]; a.hp=a.max*.45; suono.suona('moneta',0); testo(mirato(l),'Ha preso qualcosa!','rosso'); if(!S.guide.ruba){ S.guide.ruba=1; guida('ruba','Sta scappando col <b>bottino</b>: illuminalo prima che esca!',null,4) } } return;
    case 'ruba':{ if(l.giu){ l.vy-=13*dt; g.y+=l.vy*dt; g.z+=l.vz*dt; if(g.y<=0){ g.y=0; l.giu=0; l.sq=.6; W.sbuffo(g,8,{v:2,s:.5,o:.4}) } posa(l,'volo',dt); return } po='corsa'; const v=R.ruba.v*len; l.fase+=dt*v*3.3; g.y=lerp(g.y,suolo(g.x,g.z),min(1,dt*14)); if(verso(l,l.vie[0],v,dt)){ l.vie.shift(); if(!l.vie.length){ S.vite=max(0,S.vite-1); l.st='via'; S.fatti++; suono.suona('perso'); W.scossa=.12; const h=$('#vite').children[S.vite]; h?.classList.add('persa'); testo(V(l.lato*5.2,2.4,3.5),'Rubato!','rosso grande'); hud(); if(S.vite<=0) perdi() } } break }
    case 'salta': po='volo'; l.tT-=dt; l.fase+=dt*8; g.y=suolo(g.x,g.z)+max(0,sin((1-l.tT/.42)*PI))*.75; if(l.tT<=0) fuggi(l); break;
    case 'cade': po='volo'; l.fase+=dt*8; l.vy-=14*dt; g.y+=l.vy*dt; g.z+=l.vz*dt; if(g.y<=0){ g.y=0; l.sq=.5; W.scossa=max(W.scossa,.06); suono.suona('passo',.7); W.sbuffo(g,12,{v:2.6,s:.6,o:.45}); l.st='salta'; l.tT=.3 } break;
    case 'fuga':{ po='panico'; l.fase+=dt*13; g.y=lerp(g.y,suolo(g.x,g.z),min(1,dt*14)); if(verso(l,l.vie[0],6.1,dt)){ l.vie.shift(); if(!l.vie.length) l.st='via' } if(Math.random()<dt*9) W.sbuffo(v1.copy(g).setY(.15),1,{v:.5,s:.38,o:.3}); break }
  }
  if(l.lit>.3&&['entra','sale','mira'].includes(l.st)&&l.st!=='sale'){ po='abbaglia'; const d=W.faro.position; l.gira=Math.atan2(d.x-g.x,d.z-g.z) }
  gira(l,dt,l.st==='fuga'?14:9); posa(l,po,dt);
}
function fuggi(l){ const g=l.g.position, d=abs(g.x)>1?Math.sign(g.x):l.lato||1; l.st='fuga'; l.vie=[...(g.z<2?[V(g.x+d*1.1,0,2.8)]:[]),V(d*10,0,3.5+caso(-.6,.6))]; l.fase=Math.random()*6 }
function sfonda(l,a){ for(const o of S.ladri) if(o!==l&&o.ap===a&&o.st==='scassa') o.tT=.5; l.st='dentro'; l.tT=R.ruba.dentro; l.g.visible=l.om.visible=false; suono.suona(a.porta?'sbam':'vetro'); W.scossa=.16; W.sbuffo(v1.copy(a.p).setZ(.3),20,{c:[[1.4,1.6,1.9]],luce:1,v:3.6,g:7,s:.22}); testo(a.p,'Sono entrati!','rosso'); a.rotta=1 }
function illum(l){ const o=W.faro.position; v1.copy(S.mira).sub(o).normalize(); for(const h of[.55,1.25]){ v2.copy(l.g.position).setY(l.g.position.y+h*l.taglia).sub(o); const d=v2.length(); if(v2.dot(v1)/d>cos(Q.ang+.32*l.taglia/d)) return true } return false }
// ===================== BOSS =====================
const CAPI={re:{nome:'Il Re<br>dei Ladri',sotto:'Porta gli occhiali da sole. Di notte.',segm:3,guida:'Con gli occhiali la luce <b>non gli fa niente</b>. Rispediscigli i sassi!'},demolitore:{nome:'Il<br>Demolitore',sotto:'Maschera da saldatore. La luce non la sente.',segm:2,guida:'La maschera ferma la luce. <b>Tocca dove colpisce</b> quando il cerchio si chiude!'}};
function boss(t){ $('#cartello').classList.remove('on');
  const I=CAPI[t], N=t==='re'?R.re:R.dem, hp=N.hp*(1+R.notte.coraggio*S.notte); S.fase='bossintro'; S.fuoco=false; S.coda=[]; togliGuida(); const l=creaLadro(t,W), T=l.taglia/2.05; Object.assign(l,{st:'arriva',boss:true,N,segm:I.segm,seg:0,c:hp,cm:hp,lit:0,stun:0,lato:1,tT:0,ap:null,bot:null,ult:null}); l.g.position.set(8.4,0,5.1); l.ry=l.gira=-PI/2; S.re=l; S.ladri.push(l); suono.brano(null,.8); clima(t==='re'?'finale':'pioggia'); if(S.i>5||S.rottaRete) W.rotta||W.guastaRete(); $('#nome').innerHTML=`<b>${I.nome}</b><span>${I.sotto}</span>`; $('#bre').innerHTML='<div><i></i></div>'.repeat(I.segm); document.body.classList.add('film');
  regia([{d:1.6,prima(){ l.posa='marcia'; l.fase=0 },agg(u,t,dt){ inq(V(1.9-.3*u,.7,8.2),V(6.6-1.9*u,1.9*T,5.1),46); l.g.position.x=8.4-2.6*u; l.fase+=dt*5.9 },ev:[[.27,()=>{suono.suona('passo');W.scossa=.08}],[.8,()=>{suono.suona('passo');W.scossa=.1}],[1.33,()=>{suono.suona('passo');W.scossa=.12}]]},
    {d:2.4,prima(){ l.ry=l.gira=-.25; l.g.rotation.y=-.25; l.g.position.set(4.7,0,5.0); l.posa=t==='re'?'sfida':'fermo'; $('#nome').classList.add('on') },agg(u){ const k=1-(1-u)**3; inq(V(4.2-.25*k,2.0*T,5+(4.4-.9*k)*(.35+.65*T)),V(4.72,2.5*T,5),t==='re'?32:36) },ev:[[.12,()=>{W.saetta(V(12,32,-26),V(9,5,-28),{w:.14,k:1.4});W.scossa=.08;suono.suona('tuono',1);suono.suona('ruggito')}]],dopo(){ $('#nome').classList.remove('on') }}],
    ()=>{ sfuma(.8); document.body.classList.remove('film'); S.fase='gioco'; suono.brano('boss',.4); l.posa=null; l.st='pensa'; if(Q.vert) l.g.position.x=3.8; l.tT=1.4; l.prox=3; hud(); guida('capo',I.guida,null,5.5) });
}
function banda(l,dt,tipi){ if(S.fase!=='gioco'||l.st==='finito') return; l.prox-=dt; if(l.prox<=0&&S.ladri.filter(o=>!o.boss&&o.st!=='fuga').length<(l.tipo==='re'?3:2)+l.seg){ l.prox=l.N.banda[l.seg]; nasci(pesca(tipi),pesca([-1,1])) } }
function luceCapo(l,dt,lit){ if(lit&&S.fp>.35){ l.c-=l.N.danno*S.fp*dt; l.sq=1+.03*sin(ora*40); l.u.colpo.value=max(0,.022+.022*sin(ora*34)); if(Math.random()<dt*14) W.sbuffo(mirato(l),1,{c:[[2,1.4,.4]],luce:1,v:3,s:.3,g:3}) } else l.u.colpo.value=0; hud(1) }
function aggRe(l,dt){
  const g=l.g.position; l.fase+=dt*2.4; let po='sfida'; const pr=W.faro.position; const lit=illum(l); l.lit+=((lit?S.fp:0)-l.lit)*min(1,dt*10); l.u.luce.value=l.lit*.4; l.tT-=dt;
  banda(l,dt,[['ladro','corridore'],['ladro','corridore','scalatore'],['corridore','scalatore','ladro']][l.seg]);
  const carica=()=>{ l.st='carica'; l.tT=.85; l.n=l.seg===2?3:l.seg===1?2:1 };
  switch(l.st){
    case 'pensa': l.gira=Math.atan2(pr.x-g.x,pr.z-g.z); if(lit&&S.fp>.5&&!S.guide.occh){ S.guide.occh=1; testo(mirato(l).setY(3.6),'Eh eh eh… occhiali!','grido') } if(l.tT<=0){ l.st='cammina'; l.dest=V((g.x>0?-1:1)*caso(4.2,4.9)*(Q.vert?.8:1),0,caso(4.6,5.4)); if(Math.random()<.4||l.seg===2) carica() } break;
    case 'cammina': po='marcia'; l.fase+=dt*4.2; { const q=l.passo||0; l.passo=(q+dt*2.1)%1; if(l.passo<q){ suono.suona('passo',.8); W.scossa=max(W.scossa,.035) } } if(verso(l,v1.set(l.dest.x,0,abs(g.x)<3.6?6.7:lerp(g.z,5,.05)).clone(),3.1,dt)||abs(g.x-l.dest.x)<.1) carica(); break;
    case 'carica': po='carica'; l.gira=Math.atan2(-g.x,-g.z); l.sasso(true); l.sas.scale.setScalar(1.5); if(l.tT<=0){ l.sasso(false); l.n--; const t=W.ap.filter(a=>!S.sassi.some(s=>s.a===a)&&a.cd<=.6); tira(l,pesca(t.length?t:W.ap),V(g.x,3.5,g.z),R.sasso.volo*(l.seg===2?1.08:1)); l.st='tiro'; l.tT=l.n>0?.62:.4 } break;
    case 'tiro': po='lancia'; if(l.tT<=0){ if(l.n>0){ l.st='carica'; l.tT=.3 } else { l.st='pensa'; l.tT=l.N.attesa[l.seg]; l.ind=0 } } break;
    case 'cieco':{ po='abbaglia'; l.gira=Math.atan2(pr.x-g.x,pr.z-g.z); l.fase+=dt*3; luceCapo(l,dt,lit);
      if(l.c<=0){ l.u.colpo.value=0; if(l.seg===l.segm-1) return finale(l); l.seg++; l.c=l.cm; rimetti(l,true); W.scossa=.25; suono.suona('ruggito'); S.punti+=1000; testo(mirato(l).setY(4),'+1000','oro grande'); l.st='pensa'; l.tT=2 } else if(l.tT<=0){ l.u.colpo.value=0; rimetti(l,false); l.st='pensa'; l.tT=1.2 } break }
    case 'finito': po='volo'; l.fase+=dt*5; break;
  }
  if(l.st!=='finito') gira(l,dt,7); posa(l,l.posa||po,dt);
}
// il Demolitore va alle aperture e colpisce con la mazza: si ferma solo chiudendogliele in faccia al momento giusto
function aggDem(l,dt){
  const g=l.g.position; l.fase+=dt*2.2; let po='fermo'; const pr=W.faro.position, lit=illum(l); l.lit+=((lit?S.fp:0)-l.lit)*min(1,dt*10); l.u.luce.value=l.lit*.4; l.tT-=dt; banda(l,dt,[['corridore','ladro'],['corridore','ladro','scalatore']][l.seg]);
  l.masc.rotation.x+=((l.st==='cieco'||l.st==='finito'?-1.35:0)-l.masc.rotation.x)*min(1,dt*12);
  switch(l.st){
    case 'pensa': l.gira=Math.atan2(pr.x-g.x,pr.z-g.z); if(l.tT<=0){ const c=W.ap.filter(a=>!a.alto&&a!==l.ult); l.ap=l.ult=pesca(c); l.vie=[V(l.ap.p.x*1.1,0,3.7),V(l.ap.p.x*1.02,0,2.15)]; l.st='cammina'; l.colpi=l.seg?3:2 } break;
    case 'cammina': po='marcia'; l.fase+=dt*5.2; { const q=l.passo||0; l.passo=(q+dt*2.3)%1; if(l.passo<q){ suono.suona('passo',.8); W.scossa=max(W.scossa,.035) } } if(lit&&S.fp>.5&&!S.guide.masc){ S.guide.masc=1; testo(mirato(l).setY(3.2),'Non vedo e non sento!','grido') } if(verso(l,l.vie[0],2.9+l.seg*.5,dt)){ l.vie.shift(); if(!l.vie.length) alza(l) } break;
    case 'alza': po='alza'; l.gira=PI; break;
    case 'batte': po='batte'; l.gira=PI; if(l.tT<=0){ if(--l.colpi>0) alza(l); else { l.st='pensa'; l.tT=.9 } } break;
    case 'cieco':{ po='stordito'; l.gira=Math.atan2(pr.x-g.x,pr.z-g.z); l.fase+=dt*4; g.z=lerp(g.z,3.3,min(1,dt*2)); if(Math.random()<dt*4) W.sbuffo(v1.copy(g).setY(3.25),1,{c:[[2.4,2,.6]],luce:1,v:1,s:.3}); luceCapo(l,dt,lit);
      if(l.c<=0){ l.u.colpo.value=0; if(l.seg===l.segm-1) return finale(l); l.seg++; l.c=l.cm; W.scossa=.2; suono.suona('ruggito'); S.punti+=600; testo(mirato(l).setY(3.6),'+600','oro grande'); l.st='pensa'; l.tT=1.4 } else if(l.tT<=0){ l.u.colpo.value=0; l.st='pensa'; l.tT=.8 } break }
    case 'finito': po='volo'; l.fase+=dt*5; break;
  }
  if(l.st!=='finito') gira(l,dt,7); posa(l,l.posa||po,dt);
}
function alza(l){ l.st='alza'; const an=el('anello'); ui.append(an); S.anelli.push(an); S.sassi.push({mz:1,a:l.ap,l,t:0,d:R.dem.carica*(l.seg?.88:1),an,p1:l.ap.p.clone().setZ(.2)}) }
function mazzata(s){ const l=s.l,a=s.a; if(a.ct>0){ const perf=ora-a.t0<R.tapp.perfetta; S.parate++; suono.suona('martello'); suono.suona('parata'); W.scossa=.22; S.vel=.12; S.fermo=.09; W.sbuffo(s.p1,26,{c:[[3,2.4,.8],[2,2,2.6]],luce:1,v:6,g:6,s:.32}); testo(v1.copy(a.p).add(V(0,.9,.6)),perf?'CLANG PERFETTO!':'CLANG!','sbam grande'); punti(perf?250:150,s.p1); a.giu=1; l.st='cieco'; l.tT=R.dem.stordito; l.sq=.7; if(!S.guide.cieco2){ S.guide.cieco2=1; guida('cieco','La maschera è saltata: <b>tieni la luce su di lui!</b>',null,3) } return }
  l.st='batte'; l.tT=.62; l.sq=.86; suono.suona('martello'); suono.suona(a.porta?'sbam':'vetro'); W.scossa=.24; W.sbuffo(s.p1,24,{c:a.top?[[2.4,2,1]]:[[.9,1.3,1.7],[1.6,1.2,.7]],luce:1,v:4.6,g:8,s:.24}); danno(a,a.top?R.dem.bottaTop:R.dem.botta);
  if(a.hp<=0){ a.hp=a.max*.5; a.crepa=.5; S.vite=max(0,S.vite-1); suono.suona('perso'); testo(a.p,'Sfondato!','rosso grande'); l.colpi=1; hud(); if(S.vite<=0) perdi() } }
function colpitoRe(s){ const l=s.l; if(!vivo(l)) return; if(!l.boss){ l.c-=70; l.stun=1.6; suono.suona('sbam'); W.sbuffo(mirato(l),12,{c:[[2,1.7,.5]],luce:1,v:4}); testo(mirato(l),'Boomerang!','verde'); if(l.c<=0) spaventa(l,'sasso'); return }
  if(l.st==='cieco'||l.st==='finito') return; suono.suona('sbam'); W.scossa=.2; S.vel=.12; S.fermo=.09; l.sq=.72; l.ind=(l.ind||0)+1; W.sbuffo(s.p1,18,{c:[[2,1.7,.5],[2,2,2]],luce:1,v:5,s:.36}); if(l.seg===2&&l.ind<2){ testo(s.p1,'Ancora uno!','sbam'); return }
  l.occ.visible=false; const o=l.occV||(l.occV=mesh('occhiali',l.occ.material)); l.occ.getWorldPosition(o.position); o.scale.setScalar(2); o.rotation.set(0,l.ry,0); W.sc.add(o); S.volanti=(S.volanti||[]).concat({o,v:V(caso(-2,2),7,3),w:V(9,4,6)}); testo(v1.copy(s.p1).setY(s.p1.y+.7),'OCCHIALI KO!','sbam grande'); suono.suona('vetro'); l.st='cieco'; l.tT=R.re.abbagliato; l.sasso(false); l.n=0; if(!S.guide.cieco){ S.guide.cieco=1; guida('cieco','Adesso! <b>Tieni la luce su di lui</b>',null,3) } }
function rimetti(l,ko){ l.occ.visible=true; testo(mirato(l).setY(4.1),ko?'Ne ho un altro paio!':'Occhiali di riserva!','grido') }
function finale(l){ const eRe=l.tipo==='re'; togliGuida(); S.fase='finale'; S.fuoco=false; l.st='finito'; S.vel=.18; S.lentoG=.9; W.flash=.9; W.scossa=.35; suono.suona('lampo'); suono.suona('ruggito'); suono.brano(null,.5); S.punti+=eRe?2500:1200; S.sassi.forEach(s=>{if(s.m)W.sc.remove(s.m);s.an?.remove()}); S.sassi=[]; S.ladri.filter(o=>!o.boss&&vivo(o)&&o.st!=='dentro').forEach(o=>spaventa(o,'luce')); S.ladri.filter(o=>o.st==='dentro').forEach(o=>o.st='via'); const og=eRe?l.cor:l.mazza, c=og.clone(); c.scale.setScalar(l.taglia); og.getWorldPosition(c.position); W.sc.add(c); og.visible=false; S.volanti=(S.volanti||[]).concat({o:c,v:V(-1.4,9.5,1.6),w:V(3,8,2),resta:eRe}); if(eRe) S.corona=c; const x0=l.g.position.x, d=x0>0?1:-1; let corre=0;
  regia([{d:1.5,agg(u){ const g=l.g.position; g.y=sin(min(1,u*1.25)*PI)*1.4; inq(V(x0-1.4*d,1.5,g.z+6.2),V(x0,2.2+g.y*.5,g.z),40); W.sbuffo(mirato(l),1,{c:[[2,1.6,.5]],luce:1,v:5,g:4}) }},
    {d:eRe?2.3:1.7,prima(){ suono.suona('urlo',.55); l.g.position.y=0; corre=1 },agg(u,t,dtR){ const g=l.g.position; l.posa='panico'; l.fase+=(dtR||.016)*10.5; l.ry=l.gira=d*PI/2; l.g.rotation.y=l.ry; g.x+=d*5.1*(dtR=min(.05,dtR||.016)); if((t*5|0)!==l.pp){ l.pp=t*5|0; suono.suona('passo',.7); W.scossa=max(W.scossa,.05); W.sbuffo(v1.copy(g).setY(.2),5,{v:1.6,s:.7,o:.4}) } inq(V(x0-2.6*d,1.3,g.z+6.6),V(x0+d*min(Q.vert?6.5:3.4,u*(Q.vert?9:4)),1.7,g.z),44) }}],()=>{ l.st='via'; S.re=null; hud(); if(eRe) vinci(); else { sfuma(1); suono.brano('notte'); suono.tensione(1); rimettiCasa(); restano().length?mostraCarte():prossimo() } }) }
// ===================== FINE PARTITA =====================
function vinci(){ togliGuida(); W.faro.visible=false; S.fase='vittoria'; S.vinto=true; S.pioggia=0; W.albaT=1; W.buioT=1; W.ap.forEach(a=>{a.kt=.7;a.hp=a.max;a.crepa=0;a.ct=0}); suono.brano('alba',1.2); W.tempo('sereno'); W.riparaRete(); suono.pioggia(0); suono.vento(0); suono.suona('vinto'); setTimeout(()=>suono.suona('uccelli'),2600); S.punti+=S.vite*3000; hud(); const b=Q.base; $('#ui').classList.add('zitta');
  regia([{d:5.4,agg(u){ const k=io(u); inq(V(lerp(-6.2,0,k),lerp(2.1,b.p.y*.86,k),lerp(11.5,b.p.z*(vw<vh?.86:.93),k)),V(lerp(-.6,0,k),lerp(3.6,3.1,k),0),lerp(40,vw<vh?2*atan(tan(b.fov*PI/360)/min(1.7,.8*vh/vw))*180/PI:b.fov,k)) }}],()=>{ st.regia={scene:[{d:1e9,agg(u,t){ const a=sin(t*.11)*.42, R0=b.p.z*(vw<vh?.86:.93); inq(V(sin(a)*R0,b.p.y*.86,cos(a)*R0),V(vw>vh*1.25?2.6:0,vw<vh?-.2:3.1,0),vw<vh?2*atan(tan(b.fov*PI/360)/min(1.7,.8*vh/vw))*180/PI:b.fov) }}],i:0,t:0,ev:[]}; sfuma(1.2); risultato(true) }) }
function perdi(){ if(S.fase!=='gioco') return; togliGuida(); S.fase='sconfitta'; S.fuoco=false; suono.brano(null,.8); S.vel=.3; S.lentoG=1; W.ap.forEach(a=>{a.kt=0}); W.buioT=0; S.sassi.forEach(s=>{if(s.m)W.sc.remove(s.m);s.an?.remove()}); S.sassi=[]; setTimeout(()=>risultato(false),1500) }
function risultato(v){ $('#ui').classList.add('zitta'); const o=$('#fine'), n=v?(S.vite>=5?3:S.vite>=3?2:1):0; const b=SFIDA?(S.punti>SFIDA?`Sfida vinta: l’amico era a ${SFIDA.toLocaleString('it-IT')}.`:`Per battere l’amico servono ${SFIDA.toLocaleString('it-IT')} punti.`):'';
  o.innerHTML=`<div class="pan"><h2>${v?'Casa salva!':'Casa svaligiata'}</h2>${v?`<div class="stelle">${[0,1,2].map(i=>`<svg viewBox="0 0 48 48" class="${i<n?'si':''}" style="--i:${i}"><path d="M24 4l6 13 14 2-10 10 2 15-12-7-12 7 2-15L4 19l14-2z"/></svg>`).join('')}</div>`:`<p>${S.re?(S.re.tipo==='re'?'Il Re dei Ladri ha avuto la meglio.':'Il Demolitore ha avuto la meglio.'):`Ti sei fermato all’ondata ${S.onda+1} di 8.`} ${Object.keys(S.pot).length?'I potenziamenti restano tuoi: riprova da qui.':'Riprova: ora sai da dove arrivano.'}</p>`}<div class="pt">${S.punti.toLocaleString('it-IT')}<span>punti</span></div><div class="num"><div><b>${S.fermati}</b>ladri in fuga</div><div><b>${S.parate}</b>sassi respinti</div><div><b>x${max(1,S.comboMax)}</b>serie migliore</div></div>${b?`<p>${b}</p>`:''}<div class="bt">${v?'<button class="b1" id="condividi">Sfida un amico</button>':'<button class="b1" id="riprova">Riprova da qui</button>'}<button class="b2" id="${v?'ancora':'dacapo'}">${v?'Un’altra notte':'Ricomincia'}</button></div>${v?'<p class="nota">Tieni la casa così com’è, ma i ladri tornano più agguerriti. <button id="dacapo">Riparti da zero</button></p>':''}<a class="casa" href="/#contatti">Vuoi infissi così anche a casa tua? <b>Chiedi un preventivo gratuito</b></a></div>`;
  o.classList.add('on'); $('#dacapo').onclick=()=>riparti(); if(v){ $('#condividi').onclick=condividi; $('#ancora').onclick=altraNotte } else $('#riprova').onclick=ripresa }
function pulisci(){ W.faro.visible=true; $('#fine').classList.remove('on'); $('#ui').classList.remove('zitta'); st.regia=null; sfuma(.9); if(S.corona) W.sc.remove(S.corona); (S.volanti||[]).forEach(x=>W.sc.remove(x.o)); W.alba=W.albaT=0; W.buioT=1; document.body.classList.remove('film','scelta'); st.zoom=0 }
function riparti(){ const g=S.guide; pulisci(); $('#carte').classList.remove('on'); W.ap.forEach(x=>{x.mark?.remove();x.mark=null}); nuova(); S.guide=g; S.fase='gioco'; suono.brano('notte'); prossimo() }
function ripresa(){ const o=S, top=W.ap.filter(a=>a.top&&!a.porta).map(a=>a.id); pulisci(); nuova(); Object.assign(S,{guide:o.guide,fermati:o.fermati,parate:o.parate,comboMax:o.comboMax,notte:o.notte,visti:o.visti,onda:o.onda,i:o.i-1}); for(const k in o.pot) applica(k,true); W.ap.forEach(a=>{ if(top.includes(a.id)) rendiTop(a) }); if(o.i>5) W.guastaRete(); S.punti=0; hud(); prossimo() }
function altraNotte(){ pulisci(); S.notte++; S.vite=R.vite; S.i=-1; S.vinto=false; S.volanti=[]; clima('pioggia'); suono.brano('notte'); prossimo() }
async function condividi(){ const b=$('#condividi'); b.disabled=true; const url=location.origin+location.pathname+'?sfida='+S.punti, testoS=`Ho difeso la casa dai ladri e ho fatto ${S.punti.toLocaleString('it-IT')} punti. Sai fare di meglio?`; let file; try{ file=new File([await cartolina()],'la-mia-casa.png',{type:'image/png'}) }catch(e){ console.warn(e) }
  try{ if(file&&navigator.canShare?.({files:[file]})) await navigator.share({files:[file],text:testoS+' '+url}); else if(navigator.share) await navigator.share({text:testoS,url}); else { let cp=true; try{ await navigator.clipboard.writeText(testoS+' '+url) }catch(e){ cp=false } if(file){ const a=document.createElement('a'); a.href=URL.createObjectURL(file); a.download='la-mia-casa.png'; a.click() } b.textContent=cp?'Link copiato, immagine salvata':'Immagine salvata' } }catch(e){} b.disabled=false }
async function cartolina(){ // immagine quadrata della casa all'alba con il punteggio
  const n=1080, c=document.createElement('canvas'); c.width=n; c.height=1350; const g=c.getContext('2d'); const ov={a:cam.aspect,f:cam.fov,p:cam.position.clone(),q:cam.quaternion.clone()}; r.setPixelRatio(1); r.setSize(n,n,false); if(Q.post) resa.misura(n,n,2); cam.aspect=1; cam.fov=44; cam.position.set(-3.2,4.1,14.6); cam.lookAt(0,3.5,0); cam.updateProjectionMatrix(); disegna(true); g.drawImage(cv,0,0); cam.aspect=ov.a; cam.fov=ov.f; cam.position.copy(ov.p); cam.quaternion.copy(ov.q); cam.updateProjectionMatrix(); misura();
  await document.fonts?.load('80px Lilita'); g.fillStyle='#10202b'; g.fillRect(0,1040,n,310); g.fillStyle='#7ab51d'; g.fillRect(0,1040,n,10); g.fillStyle='#fff'; g.font='118px Lilita, sans-serif'; g.textBaseline='alphabetic'; g.fillText(S.punti.toLocaleString('it-IT')+' punti',56,1190); g.font='46px Lilita, sans-serif'; g.fillStyle='#ffd76a'; g.fillText('La mia casa ha resistito. E la tua?',58,1262); g.font='600 34px Inter, sans-serif'; g.fillStyle='#b9c7cf'; g.fillText('sunser.it',58,1318); return new Promise((s,e)=>c.toBlob(b=>b?s(b):e(),'image/png')) }
// ===================== POTENZIAMENTI =====================
const restano=()=>Object.keys(CARTE).filter(k=>!S.pot[k]);
function mostraCarte(){ S.fase='scelta'; const x=R.tappe[S.i], tutte=restano(), libere=tutte.filter(k=>!CARTE[k].serve||S.pot[CARTE[k].serve]), ultima=S.i===R.tappe.length-2; let p=libere.sort(()=>Math.random()-.5), tit=x==='dem'?'Demolitore sconfitto':`Ondata ${S.onda+1} respinta`, sot='Scegli come rinforzare la casa', nome=null;
  if(x==='dem'&&!S.pot.solare){ p=['solare']; sot='Sta arrivando la tempesta. Il premio è questo:' } else if(ultima&&tutte.length>1){ p=['tutto']; nome=tutte; sot='Manca solo il Re dei Ladri' } else { for(const k of ['infisso']) if(p.includes(k)&&p.indexOf(k)>2){ p.splice(p.indexOf(k),1); p.splice(Math.random()*3|0,0,k) } p=p.slice(0,3); if(p.length===1) sot='L’ultimo rinforzo: la casa è completa' }
  S.offerte=p; const o=$('#carte'), carta=(k,i)=>{ const c=k==='tutto'?{i:'casa',n:'Casa completa',t:'Tutto quello che manca, in una volta sola: '+nome.map(q=>CARTE[q].n.toLowerCase().replace('schüco','Schüco')).join(', ')+'.',v:''}:CARTE[k]; return `<button class="carta" data-k="${k}" style="--i:${i}">${ico(c.i)}<b>${c.n}</b><span>${c.t}</span>${c.v?`<em>${c.v}</em>`:''}</button>` };
  o.innerHTML=`<h2>${tit}</h2><p>${sot}</p><div class="riga">${p.map(carta).join('')}</div>`; o.classList.add('on'); document.body.classList.add('scelta'); o.querySelectorAll('.carta').forEach(b=>b.onclick=()=>scegli(b.dataset.k)) }
function scegli(k){ if(S.fase!=='scelta') return; $('#carte').classList.remove('on'); document.body.classList.remove('scelta'); suono.suona('scelta'); if(k==='infisso'){ S.fase='posa'; S.pot.infisso=1; guida('posa','<b>Tocca la finestra</b> da cambiare',null,99); W.ap.filter(a=>!a.porta&&!a.top).forEach(a=>{const e=el('scegli');ui.append(e);a.mark=e}); return } if(k==='tutto') restano().forEach(q=>applica(q)); else applica(k); const z={infissi:[0,3.4],porta:[0,1.5],inferriate:[-2.35,1.7],cancello:[-7,1],tapparelle:[2.35,4.4],solare:[0,6.4],accumulo:[-1.1,1.5],lente:[0,3],tutto:[0,3.4]}[k]; festa(V(z[0],z[1],.5)) }
function rendiTop(a){ a.top=true; a.max=a.hp=R.ap.top; a.v0.visible=false; a.v1.visible=true; if(a.c1){ a.c0.visible=false; a.c1.visible=true } }
function applica(k,zitto){ S.pot[k]=1; if(k==='infissi'||(k==='infisso'&&!zitto)) W.ap.forEach(a=>{if(!a.porta)rendiTop(a)}); if(k==='porta') rendiTop(W.ap[4]); if(k==='inferriate') W.ap.forEach(a=>{if(a.grata)a.grata.visible=true}); if(k==='cancello') W.cancelli.forEach(c=>c.visible=true); if(k==='tapparelle') W.ap.forEach(a=>{if(a.c1){a.c0.visible=false;a.c1.visible=true}}); if(k==='solare'){ W.pannelli.visible=W.batteria.visible=true; S.enMax=S.en=R.faro.energia*1.6 } if(k==='accumulo') W.accu2.visible=true; W.luna.shadow.needsUpdate=true; hud() }
function monta(a){ W.ap.forEach(x=>{x.mark?.remove();x.mark=null}); togliGuida(); rendiTop(a); festa(a.p.clone().setZ(.5)) }
function festa(p){ S.fase='festa'; suono.suona('montaggio'); st.zp=p.clone().add(V(0,.6,5.5)); st.zl=p.clone(); st.zoom=.001; S.fT=0; S.fP=p; }
function aggFesta(dt){ S.fT+=dt; st.zoom=S.fT<1?S.fT/.55:max(0,1-(S.fT-1.05)/.5); if(S.fT>.38&&!S.fB){ S.fB=1; W.scossa=.07; W.sbuffo(S.fP,38,{c:[[1.4,2,.5],[2,1.8,.7],[2,2,2]],luce:1,v:4.4,s:.36,r:.8,d:1}) } if(S.fT>1.65){ S.fB=0; st.zoom=0; prossimo() } }
// ===================== INTERFACCIA =====================
function testo(p,t,c=''){ const q=schermo(p); if(!q.ok) return; const e=el('volo '+c,t); e.style.top=max(90,q.y)+'px'; ui.append(e); const m=e.offsetWidth/2+8; e.style.left=max(m,min(vw-m,q.x))+'px'; setTimeout(()=>e.remove(),1150) }
function cartello(t,s){ const e=$('#cartello'); e.innerHTML=`<b>${t}</b>${s?`<span>${s}</span>`:''}`; e.classList.remove('on'); void e.offsetWidth; e.classList.add('on') }
let gTm; function guida(k,t,ap,d=4){ const e=$('#guida'); e.innerHTML=t; e.classList.add('on'); clearTimeout(gTm); S.gAp=ap; $('#dito').classList.toggle('on',!!ap); gTm=setTimeout(togliGuida,d*1000) }
function togliGuida(){ $('#guida').classList.remove('on'); $('#dito').classList.remove('on'); S.gAp=null }
function hud(solo){ const re=S.re; $('#bre').classList.toggle('on',!!re&&S.fase!=='bossintro'); if(re) $('#bre').querySelectorAll('i').forEach((i,n)=>i.style.width=(n<re.seg?0:n===re.seg?max(0,re.c/re.cm*100):100)+'%'); if(solo) return; $('#punti').textContent=S.punti.toLocaleString('it-IT'); const v=$('#vite'); if(v.children.length!==R.vite) v.innerHTML=Array(R.vite).fill(`<span>${ico('casa')}</span>`).join(''); [...v.children].forEach((e,i)=>e.classList.toggle('persa',i>=S.vite)); $('#onda').textContent=(re?(re.tipo==='re'?'Il Re dei Ladri':'Il Demolitore'):`Ondata ${max(0,S.onda)+1} di 8`)+(S.notte?` · notte ${S.notte+1}`:''); const b=$('#bLampo'); b.style.setProperty('--c',S.car); b.classList.toggle('pronto',S.car>=100); if(S.car>=100&&!S.guide.lampo&&S.fase==='gioco'){ S.guide.lampo=1; guida('lampo','<b>Lampo pronto!</b> Spaventa tutti in un colpo',null,4) } }
const barre=new Map(); function barra(k,p,v,c){ let e=barre.get(k); if(v==null){ if(e) e.style.display='none'; return } if(!e){ e=el('mb','<i></i>'); ui.prepend(e); barre.set(k,e) } const q=schermo(p); e.style.display=q.ok?'':'none'; e.className='mb '+c; e.style.transform=`translate(${q.x}px,${q.y}px)`; e.firstChild.style.transform=`scaleX(${max(0,v)})` }
function etichette(){ const g=S.fase==='gioco'; S.ladri.forEach(l=>{ if(l.boss) return; barra(l.g,v2.copy(l.g.position).setY(l.g.position.y+1.95),g&&vivo(l)&&!['salta','cade'].includes(l.st)&&l.c<l.cm-.5?l.c/l.cm:null,'cor') }); W.ap.forEach(a=>{ barra(a,v2.copy(a.p).setY(a.p.y+(a.porta?1.42:1.12)),g&&a.hp<a.max-1?a.hp/a.max:null,a.hp/a.max<.35?'ap male':'ap'); if(a.mark){ const p=schermo(a.p),q=schermo(v2.copy(a.p).setY(a.p.y+.85)),z=abs(q.y-p.y)*2.3; a.mark.style.cssText=`width:${z}px;height:${z}px;transform:translate(${p.x-z/2}px,${p.y-z/2}px)` } });
  if(S.gAp){ const p=schermo(S.gAp.p); $('#dito').style.transform=`translate(${p.x}px,${p.y}px)` } const e=$('#en'), k=S.en/S.enMax; e.firstElementChild.style.transform=`scaleX(${k})`; e.className=S.vuoto>0?'vuota':k<.28?'poca':''; e.style.setProperty('--w',S.enMax/100) }
// ===================== CICLO =====================
function aggiorna(dt0){
  if(S.pausa) return; if(S.fase==='intro'&&S.sinc){ const o=suono.orologio(); S.tF+=dt0; if(o!=null&&suono.c.state==='running'){ const e=o-S.tF, q=max(-dt0*.5,min(.4,abs(e)>.2?e:e*.12)); dt0+=q; S.tF+=q } } S.lentoG=max(0,(S.lentoG||0)-dt0); S.fermo=max(0,(S.fermo||0)-dt0); const mirV=S.lentoG>0?.3:1; if(!S.fermo) S.vel+=(mirV-S.vel)*min(1,dt0*(S.lentoG>0?9:7)); let dt=dt0*S.vel; ora+=dt; S.t+=dt;
  aggRegia(dt0*(S.fase==='finale'?max(.35,S.vel):1));
  film.attori(dt);
  if(S.fase==='gioco'){ scorri(dt); S.comboT-=dt; const F=R.faro;
    if(S.vuoto>0){ S.vuoto-=dt; S.fp=lerp(S.fp,0,min(1,dt*12)); if(S.vuoto<=0) S.en=max(S.en,S.enMax*.3) } else { S.fp+=((S.fuoco?1:0)-S.fp)*min(1,dt*(S.fuoco?20:9)); const nT=W.ap.filter(a=>a.top).length, gelo=W.tempoN==='gelo'?min(1,R.gelo.base+R.gelo.infisso*nT):1, caldo=W.tempoN==='caldo'?max(1,R.caldo.base-R.caldo.infisso*nT-(S.pot.tapparelle?R.caldo.tapp:0)):1; S.gelo=gelo; if(S.fuoco){ S.en-=F.consumo*caldo*dt; if(S.en<=0){ S.en=0; S.vuoto=F.vuoto; suono.suona('scarico'); guida('vuoto','Faro scarico: <b>lascialo un attimo</b>, si ricarica da solo',null,2) } } }
    if(!S.fuoco||S.vuoto>0) S.en=min(S.enMax,S.en+F.ricarica*dt*(S.pot.accumulo?1.75:1)*(S.gelo||1)); temporale(dt); if(!S.guide.luce&&S.ladri[0]&&abs(S.ladri[0].g.position.x)<6.2){ S.guide.luce=1; S.lentoG=1.4; guida('luce',touch?'<b>Tieni il dito sul ladro</b>: la luce lo fa scappare':'<b>Tieni premuto sul ladro</b>: la luce lo fa scappare',null,5); S.gLad=S.ladri[0] }
  } else S.fp=lerp(S.fp,S.accendi?1:0,min(1,dt*(S.accendi?26:6)));
  if(S.gLad){ if(!vivo(S.gLad)||S.guide.luce===2||S.gAp){ S.gLad=null; if(!S.gAp) $('#dito').classList.remove('on') } else { const p=schermo(mirato(S.gLad)); $('#dito').classList.add('on'); $('#dito').style.transform=`translate(${p.x}px,${p.y}px)` } }
  if(S.fase==='respiro'){ S.fT+=dt0; if(S.fT>1.7) prossimo() }
  for(const l of S.ladri) l.boss?(l.tipo==='re'?aggRe:aggDem)(l,dt):ladro(l,dt); if(['gioco','finale','sconfitta','bossintro'].includes(S.fase)) sassi(dt);
  S.ladri=S.ladri.filter(l=>{ if(l.st==='via'){ barra(l.g,null,null); if(l===S.agg) S.agg=null; l.posa=null; l.via(); return false } if(l.st!=='dentro') ombra(l); return true });
  for(const x of S.volanti||[]){ if(x.f) continue; x.v.y-=15*dt; x.o.position.addScaledVector(x.v,dt); x.o.rotation.x+=x.w.x*dt; x.o.rotation.z+=x.w.z*dt; if(x.o.position.y<.1&&x.v.y<0){ x.v.multiplyScalar(.42); x.v.y*=-1; x.w.multiplyScalar(.5); x.o.position.y=.1; if(x.v.y<.7){ x.f=1; if(x.resta) x.o.rotation.set(.35,0,.2); else setTimeout(()=>W.sc.remove(x.o),900) } } }
  if(S.fase==='festa') aggFesta(dt0);
  // mira con aiuto
  if(S.agg&&vivo(S.agg)&&S.fase==='gioco'){ S.mt.lerp(mirato(S.agg),S.fuoco?min(1,dt*14):.0) } S.mira.lerp(S.mt,min(1,dt0*(S.fase==='intro'?9:19)));
  // aperture
  for(const a of W.ap){ if(a.ct>0) a.ct-=dt; if(a.cd>0) a.cd-=dt; const giu=a.ct>0?1:0; a.s+=(giu-a.s)*min(1,dt0*(giu?26:7)); a.botta=max(0,(a.botta||0)-dt0*5); a.no=max(0,(a.no||0)-dt0*4); if(a.porta) a.perno.rotation.y=-1.75*a.s; else { a.telo.scale.y=.03+.97*a.s; a.crepe.material.opacity=min(.9,(a.crepa||0)*1.1)*(a.top?.35:1) } a.g.position.z=sin(ora*60)*.03*(a.botta+a.no); a.scatto=max(0,(a.scatto||0)-dt0*3); a.k+=(a.kt-a.k)*min(1,dt0*16); const f=a.k*(a.scatto>0&&sin(ora*70)>0?.35:1)*(1+.02*sin(ora*3+a.i)); a.luce.material.color.copy(a.base).multiplyScalar(max(.012,f)) }
  W.aggPart(dt); ambiente(dt0,dt); camera(dt0); etichette();
  if(S.fT==null) S.fT=0; suono.faro(S.fp,S.en/S.enMax);
}
function temporale(dt){ if(!['tempesta','finale'].includes(W.tempoN)) return; S.saT-=dt; if(S.saT>0) return; S.saT=caso(3.6,6.6); const c=S.ladri.filter(l=>!l.boss&&['entra','ruba','mira'].includes(l.st)&&abs(l.g.position.x)<6.6), l=c.length&&Math.random()<.62?pesca(c):null; const p=l?l.g.position.clone():V(caso(-22,22),caso(1,5),caso(-34,-14)); W.saetta(V(p.x+caso(-4,4),30,p.z-8),p,{w:l?.07:.13,k:l?1.2:.9}); suono.suona('tuono',l?1:.7); if(l){ W.scossa=.1; W.sbuffo(p,20,{c:[[3,3.6,6],[4,4,4]],luce:1,v:5,g:6,s:.3}); testo(v1.copy(p).setY(2.4),'Fulminato!','verde'); l.c-=45; l.stun=1.2; l.sq=1.4; if(l.c<=0) spaventa(l,'fulmine') } }
const cFo=new THREE.Color(0x33465e), cCa=new THREE.Color(0x4a2c1c), cNe=new THREE.Color(0x2b3f63), lCa=new THREE.Color(0xff9a62), gA=new THREE.Color(0x0c1420), gN=new THREE.Color(0x9db4cf);
const cN=new THREE.Color(0x0e1c33), cA=new THREE.Color(0xe7a27c), lN=new THREE.Color(0x9dbcff), lA=new THREE.Color(0xffc188), eN=new THREE.Color(0x5577b8), eA=new THREE.Color(0xa9b8dc), tN=new THREE.Color(0x26321f), tA=new THREE.Color(0x7a6040);
function ambiente(dt,ds){
  W.aggMeteo(dt,ora); const M=W.M; W.tc=(W.tc||0)+dt*(1+4*max(0,M.vento-.3));
  W.alba+=(W.albaT-W.alba)*(1-Math.exp(-dt*(W.albaT?.62:5))); W.buio+=(W.buioT-W.buio)*min(1,dt*7); W.lampo*=Math.exp(-dt*6.5); W.flash=max(0,(W.flash||0)-dt*2.4); const A=W.alba, L=W.lampo*(sin(ora*55)>-.4?1:.5);
  if(!A&&M.pioggia>.6&&Math.random()<dt*.05&&['gioco','attesa'].includes(S.fase)){ W.saetta(V(caso(-34,34),40,-60),V(caso(-34,34),8,-62),{w:.14,k:caso(.5,1)}); setTimeout(()=>suono.suona('tuono',caso(.4,.8)),300) } if(M.calore>.4&&Math.random()<dt*7) W.sbuffo(V(caso(-7,7),caso(.4,2.6),caso(1,8)),1,{c:[[1.6,2.2,.5]],luce:1,v:.35,s:.16,d:2.4,r:.1});
  const c=W.cielo.material.uniforms; c.t.value=W.tc; c.alba.value=A; c.lampo.value=min(1.2,L); c.caldo.value=M.calore; c.velo.value=min(1,M.nebbia+.35*M.neve); W.sc.fog.color.copy(cN).lerp(cNe,M.neve*.8).lerp(cCa,M.calore*.8).lerp(cFo,min(1,M.nebbia)).lerp(cA,A); W.sc.fog.density=lerp(.0135+.074*M.nebbia+.006*M.neve,.0085,A);
  W.luna.color.copy(lN).lerp(lCa,M.calore*.75).lerp(lA,A); W.luna.intensity=(lerp(1.55+.35*M.neve,3.1,A)+L*5)*(1-(W.scuro||0)*.8); W.emi.color.copy(eN).lerp(eA,A); W.emi.groundColor.copy(tN).lerp(tA,A); W.emi.intensity=(lerp(.62+.22*M.neve+.2*M.nebbia,1.55,A)+L*1.6)*(1-(W.scuro||0)*.75); W.controluce.intensity=lerp(.3,1.6,A); W.controluce.color.copy(lN).lerp(lA,A); W.sc.environmentIntensity=lerp(.55,1.0,A);
  const lu=W.buio*(1-A*.85); LAMPE.k.value=lu*(1+.04*sin(ora*9)); W.mLamp.color.setRGB(5,2.9,1.1).multiplyScalar(max(.02,lu)); W.mAlone.opacity=.5*lu; W.paese.material.color.setRGB(3.2,1.9,.7).multiplyScalar((.15+.85*lu)*(1-.9*min(1,M.nebbia))); W.colline.material.color.setRGB(lerp(.8,2.5,A),lerp(.8,1.7,A),lerp(.8,1.4,A)); W.bagnato.value=(1-.75*A)*min(1,M.pioggia+.2)*(1-M.neve); W.mAcqua.color.copy(gA).lerp(gN,M.neve); W.mAcqua.opacity=lerp(.62,.85,M.neve)*(1-.75*M.calore);
  const pi=(1-A)*min(1.35,M.pioggia), u=W.pioggia.material.uniforms; u.t.value=ora; u.k.value=pi*(1+L); u.v.value=M.vento; W.pioggia.geometry.setDrawRange(0,2*(Q.gocce*(.5+.45*max(0,M.pioggia-1))|0)); W.pioggia.visible=pi>.02; W.spruzzi.material.uniforms.t.value=ora; W.spruzzi.material.uniforms.k.value=pi; W.spruzzi.visible=pi>.02&&Q.n>=0;
  // faro: testa, fascio, luce
  const f=W.faro, o=f.position, g=S.fase, on=['gioco','intro','film'].includes(g)?1:0; W.fOn=lerp(W.fOn??0,on||g==='posa'||g==='scelta'||g==='festa'?1:0,min(1,dt*5)); const d=v1.copy(S.mira).sub(o); const len=max(3,d.length()); d.normalize(); f.testa.rotation.order='YXZ'; f.testa.rotation.set(Math.asin(max(-1,min(1,d.y))),Math.atan2(-d.x,-d.z),0); f.testa.position.y=S.fp*.012*sin(ora*47);
  const an=Q.ang=lerp(Q.ang||.1,S.pot.lente?R.faro.largo:R.faro.angolo,min(1,dt*6)); const base=(['intro','film','attesa'].includes(g)&&!S.accendi?0:.13)*W.fOn, k=(base+S.fp*.87)*(S.vuoto>0?.4+.4*sin(ora*50):1)*(1-A); W.spot.position.copy(o).addScaledVector(d,.3); W.spot.target.position.copy(S.mira); W.spot.angle=an*1.24; W.spot.intensity=k*36; W.mVetro.color.setRGB(6*k+.05,5.2*k+.06,3.6*k+.07);
  const co=W.cono, m=co.material.uniforms; m.A.value.copy(o).addScaledVector(d,.45*f.scale.x); m.B.value.copy(o).addScaledVector(d,len*1.06); m.t.value=ora; m.k.value=k; m.r0.value=.42*f.scale.x; m.r1.value=tan(an)*len*1.15; co.visible=k>.01; u.L.value.copy(o); u.D.value.copy(d); u.ca.value=cos(an); u.fa.value=k;
  const z=resa.fin.uniforms; z.t.value=ora; z.fl.value=W.flash*W.flash*1.4; z.ab.value=calmo?0:min(.02,W.scossa*.05+W.flash*.006); W.occhio.material.color.setRGB(1.5,.85,.36).multiplyScalar(max(.02,W.ap[4].k/KF)); z.cal.value=calmo?0:M.calore*(1-A); [W.led,W.led2].forEach(q=>q.forEach((e,i)=>e.material.color.setRGB(.6,3,.4).multiplyScalar((S.ledK??S.en/S.enMax)*4>i+.2?1:.08)));
}
function disegna(foto){ r.info.reset(); if(Q.post) resa.disegna(W.sc,cam); else { r.setRenderTarget(null); r.render(W.sc,cam) } }
let ult=0, mm=[], calo=0, rif=null, basta=false; function giro(t){ requestAnimationFrame(giro); if(TEST&&window.G.fermo){ ult=t; return } const dt=min(.05,(t-ult)/1000||.016); const vero=t-ult; ult=t; if(S.pausa&&Q.ferma) return; aggiorna(dt); disegna(); Q.ferma=S.pausa;
  // se il dispositivo fatica, si abbassa la qualita' un gradino alla volta; se nemmeno al minimo cambia nulla, il limite viene da fuori (risparmio energetico) e si torna alla qualita' piena
  if(!basta&&!document.hidden&&vero<400&&!par.has('q')){ mm.push(vero); if(mm.length>70){ mm.sort((a,b)=>a-b); const m=mm[45]; mm=[]; if(m>21.5&&Q.n===-1&&rif&&m>rif.m*.87){ basta=true; qualita(rif.n) } else if(m>21.5&&Q.n>-1&&++calo>(m>32?0:1)){ calo=0; rif??={m,n:Q.n}; qualita(Q.n-1) } else if(m<=21.5) calo=0 } } }
avvia();
