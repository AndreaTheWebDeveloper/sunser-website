// Scene filmate: animazione iniziale montata sulla musica, tempesta e cambi di tempo.
import {V,lerp,sm,caso} from './mondo.js';
import {creaLadro,posa,ombra} from './ladri.js';
const {sin,cos,min,max,PI,abs}=Math, io=k=>k<.5?4*k*k*k:1-(-2*k+2)**3/2, fuori=k=>1-(1-k)**3, m3=(a,b,k)=>a.clone().lerp(b,k);
export function creaFilm(K){
  const {W,Q,suono,inq,regia,$,st}=K, S=()=>K.S, dito=()=>{};
  const spegni=(id,c=1)=>{const a=W.ap.find(x=>x.id===id);a.kt=0;a.scatto=1;if(c)suono.suona('clic')}, accendi=(id)=>{const a=W.ap.find(x=>x.id===id);a.kt=K.KF;a.scatto=1};
  const didascalia=(t,c='')=>{const e=$('#dida');e.className=c;e.innerHTML=t;void e.offsetWidth;if(t)e.classList.add('on')};
  // --- attori: comparse guidate dalla regia
  function attore(t,x,z,ry,p='fermo',vf=2.2){const l=creaLadro(t,W);l.g.position.set(x,0,z);l.ry=ry;l.g.rotation.y=ry;l.posa=p;l.vf=vf;l.vx=l.vz=0;l.fase=caso(0,6);S().comparse.push(l);return l}
  const metti=(l,x,z,ry,p,vf=2.2,vx=0,vz=0)=>{l.g.visible=l.om.visible=true;l.g.position.set(x,0,z);l.ry=ry;l.g.rotation.y=ry;l.posa=p;l.vf=vf;l.vx=vx;l.vz=vz;l.p=null;l.salto=0}, via=l=>{l.g.visible=l.om.visible=false;l.vx=l.vz=0};
  function attori(dt){for(const l of S().comparse){if(!l.g.visible)continue;l.fase+=dt*l.vf;const g=l.g.position;g.x+=l.vx*dt;g.z+=l.vz*dt;if(l.salto>0){l.salto=max(0,l.salto-dt);g.y=sin((1-l.salto/.45)*PI)*.75}else if(l.alt!=null)g.y=l.alt;l.g.rotation.y=l.ry;l.lit=lerp(l.lit||0,l.luce||0,min(1,dt*9));l.u.luce.value=l.lit;posa(l,l.posa||'fermo',dt);ombra(l);if(l.alt!=null)l.om.visible=false}}
  const congeda=()=>{for(const l of S().comparse){l.posa=null;l.alt=null;l.salto=l.luce=0;l.g.visible=true;l.via()}S().comparse=[]};
  const spavento=(l,dir,v=6.2)=>{l.posa='volo';l.vf=9;l.salto=.45;l.sq=1.35;l.luce=1;l.vx=l.vz=0;l.ry=Math.atan2(W.faro.position.x-l.g.position.x,W.faro.position.z-l.g.position.z);l.dopo=()=>{l.posa='panico';l.vf=14;l.ry=dir*PI/2;l.vx=dir*v}};
  const finGioco=()=>{const b=Q.base;return vw()<vh()?2*Math.atan(Math.tan(b.fov*PI/360)/min(1.7,.8*vh()/vw()))*180/PI:b.fov}, vw=()=>innerWidth, vh=()=>innerHeight;

  // =============== ANIMAZIONE INIZIALE: 25 s, tagli sulle battute (120 bpm = una battuta ogni 2 s) ===============
  function intro(fine){
    const s=S(); s.comparse=[]; W.tempo('pioggia',true); W.buio=W.buioT=1; s.accendi=0; W.scuro=0; W.faro.visible=false; const [a,b,c,d]=['ladro','corridore','scalatore','talpa'].map(t=>attore(t,0,-40,0)), re=attore('re',0,-40,0), T=[a,b,c,d]; [...T,re].forEach(via); const sale=[];
    regia([
     {d:4,agg(u){const k=io(u);inq(m3(V(-3.4,7.8,25),V(-1.1,3.1,18.4),k),m3(V(-24,30,-27),V(0,3.2,0),k),lerp(38,41,k))},ev:[[.7,()=>didascalia('Castelli Romani, ore 3.07','luogo')],[2.5,()=>{W.saetta(V(-34,46,-62),V(-27,9,-62),{w:.16,k:.8});setTimeout(()=>suono.suona('tuono',.6),350)}],[3.6,()=>didascalia('')]]},
     {d:2,prima(){T.forEach((l,i)=>{metti(l,-7.0-i*1.35,2.15+(i%2)*.4,PI/2,'furtivo',2*PI,1.55);l.fase=i%2?PI/2:-PI/2})},agg(u){inq(V(-3.5+.2*u,.48,5.3),V(-4.95+.25*u,.72,2.6),40)}},
     {d:2,prima(){W.scuro=-.55;T.forEach((l,i)=>{metti(l,-8.12,8.5-i*.98,PI/2,'sbircia',3.2);l.alt=-1.5;l.sale=i*.5})},agg(u,t,dt){inq(V(-3.9-.2*u,1.5,5.0),V(-8,1.75,7.9),38);T.forEach((l,i)=>{if(t>=l.sale&&!l.su){l.su=1;l.sq=1.25}if(l.su){l.vy=(l.vy??5.2)-0;l.alt=min(.12,l.alt+dt*9)}})},dopo(){W.scuro=0;T.forEach(l=>{l.alt=null;l.su=0;via(l)})}},
     {d:2,prima(){metti(re,4.5,3.2,.12,'marcia',PI,0,1.25);re.fase=-PI/2},agg(u){inq(V(3.6,.26,7.9),V(4.5,.55+.55*u,4.6),46)},ev:[[.02,passo],[1,passo]]},
     {d:2,prima(){metti(re,3.6,6.6,.12,'sfida',2);re.fase=1.2;W.scuro=.72},agg(u){const k=fuori(u);inq(V(2.8+.5*k,2.1,11.7-1.5*k),V(3.62,2.72,6.6),34)},ev:[[.95,()=>{W.scuro=0;W.saetta(V(9,30,-24),V(13,3,-26),{w:.14});K.scossa(.09);suono.suona('tuono',1)}],[1.15,()=>suono.suona('ruggito')]]},
     {d:.5,prima(){via(re);metti(b,-1.4,4.6,-.05,'corsa',13,0,8)},agg(u){inq(V(-.9,.75,9.2),V(-1.4,1.05,4),46)}},
     {d:.5,prima(){via(b);metti(c,-3.36,.5,PI,'sale',11);c.alt=2.0},agg(u,t,dt){c.alt=2+t*2.6;inq(V(-5.4,2.5,3.6),V(-3.2,3.6+t,0),42)},dopo(){c.alt=null;via(c)}},
     {d:.5,prima(){metti(a,2.35,1.15,PI,'scassa',15);a.arnese(true)},agg(u){inq(V(4.0,1.75,3.0),V(2.4,1.5,.3),40)},ev:[[.08,()=>scintille(V(2.35,1.5,.35))],[.3,()=>scintille(V(2.35,1.4,.35))]]},
     {d:.5,prima(){via(a);a.arnese(false);metti(d,.1,6.2,.05,'sbuca',3);d.mucchio(true);d.terra.position.set(.1,0,6.3);d.terra.scale.setScalar(1.35);W.sbuffo(V(.1,.2,6.3),26,{c:[[.2,.11,.06],[.32,.2,.1]],v:3.4,vy:2.6,g:11,s:.2,d:.9});suono.suona('scava',1.6)},agg(u){d.alt=-1.15+.72*(1-(1-min(1,u*2.4))**3);inq(V(.75,.62,9.0),V(.1,.62,6.2),40)},dopo(){d.alt=null;d.mucchio(false);d.terra.scale.setScalar(1);W.flash=.35}},
     {d:2.9,prima(){const X=[-3.3,-1.35,1.3,3.4];T.forEach((l,i)=>{metti(l,X[i],9.3+(i%2)*.4,PI,'furtivo',2*PI,0,-.75);l.arnese(i!==3);l.fase=i*1.5});metti(re,5.7,8.8,PI*.96,'marcia',PI,0,-.7)},agg(u,t){inq(V(.7-.7*u,1.5+.3*u,14.3-1.1*u),V(.1,2.75,0),43);if(t>2)[...T,re].forEach(l=>{l.vz=0;l.vf=1.4;l.posa=l===re?'sfida':'fermo'})},
      ev:[[.5,()=>{spegni('ul');K.scossa(.05)}],[1,()=>{spegni('ur');K.scossa(.06)}],[1.5,()=>{spegni('gl');spegni('gr',0);K.scossa(.07)}],[2,()=>{spegni('porta');W.buioT=0;K.scossa(.16);suono.suona('scarico')}]]},
     {d:1.1,prima(){W.buio=W.buioT=0;s.fp=0;W.faro.visible=true},agg(u){const p=W.faro.position,k=W.faro.scale.x;inq(p.clone().add(V(1.05*k,-.55*k,-(2.8-.55*u)*k)),p.clone().add(V(0,.06*k,0)),38);s.mira.set(p.x+.5,p.y,p.z-8);s.mt.copy(s.mira)}},
     {d:2,prima(){W.faro.visible=false;s.accendi=1;s.fp=1;W.flash=1;K.scossa(.14);suono.suona('klang');W.buioT=1;W.ap.forEach(x=>{x.kt=K.KF;x.scatto=1});W.saetta(V(-22,34,-40),V(-17,4,-42),{w:.13});T.forEach((l,i)=>{l.quando=.12+i*.26;l.vf=1.2});re.quando=1.25},
      agg(u,t){inq(V(0,2.15-.1*u,14.1-.5*u),V(0,2.35,0),46);s.mt.set(-5.6+min(1,t/1.25)*11.4,1.15,8.2);[...T,re].forEach((l,i)=>{if(t>l.quando&&!l.spav){l.spav=1;spavento(l,l===re?1:l.g.position.x<0?-1:1);if(l!==re)suono.suona('urlo',1.15-i*.09)}if(l.dopo&&l.salto<=0){l.dopo();l.dopo=null}})}},
     {d:2.2,prima(){W.faro.visible=false;$('#titolo').classList.add('on');K.scossa(.13);T.forEach((l,i)=>{metti(l,[-2.5,-.75,1.1,2.7][i],[3.2,5,2.2,4.2][i],0,'panico',14);l.vz=4.7;l.vx=[-.75,-.35,.45,.8][i];l.ry=Math.atan2(l.vx,l.vz);l.luce=.8;l.lit=.8});metti(re,.2,.9,0,'panico',11);re.vz=3.6;re.luce=.7},agg(u,t){inq(V(.5*sin(t*.5),.95,14.2-.5*u),V(0,3.25,0),50);s.mt.set(3.4*sin(t*2.4-1.2),1.1,6)}},
     {d:2.8,prima(){W.faro.visible=true;[...T,re].forEach(via);$('#titolo').classList.remove('on')},agg(u,t){const B=Q.base,k=1-(1-u)**3.2;inq(m3(V(8.5,8.6,12.5),B.p,k),m3(V(-1,2,1),B.l,k),lerp(48,finGioco(),k));s.mt.set(4.5*cos(t*1.3),1.4+t*.4,3.4)}},
    ],()=>{congeda();fine()});
  }
  function passo(){K.scossa(.17);suono.suona('passo',1.1);W.sbuffo(V(4.4,.1,5.6),16,{v:2.8,g:8,c:[[.5,.62,.8]],s:.16,d:.6,o:.7,r:.5})}
  function scintille(p){suono.suona('scasso');W.sbuffo(p,14,{c:[[3,2,.6],[3,2.6,1.6]],luce:1,v:3.4,g:7,s:.2})}

  // =============== TEMPESTA: 8,4 s ===============
  function scia(P,u,c=[[.8,3.4,.6],[2.4,3,1]]){const i=min(P.length-1.001,u*(P.length-1)),k=i|0,p=P[k].clone().lerp(P[k+1],i-k);W.sbuffo(p,2,{c,luce:1,v:.1,s:.2,d:.42,r:.03})}
  function tempesta(fine){
    const s=S(),pp=V(11.6,8.3,-3.4),tr=V(11.8,6.1,-2.6); W.tempo('tempesta',true); W.tempo('tempesta'); W.riparaRete(); s.ledK=0; suono.vento(.5); suono.pioggia(.2); let rot=0; const F1=[V(1.1,2.9,.2),V(1.12,2.1,.2),V(1.12,1.5,.3)],F2=[V(1.12,.6,.3),V(1.1,.1,1),V(.7,.1,4),V(.2,.4,9),W.faro.position.clone()];
    regia([
     {d:1.2,agg(u){W.scossa=max(W.scossa,.012);inq(V(-9.2+.9*u,1.0,12.8-.7*u),V(2.6,4.3,-2),50)},ev:[[.12,()=>W.saetta(V(-13,36,-34),V(-9,5,-36),{w:.17,d:.42})],[.25,()=>suono.suona('tuono',1)],[.6,()=>W.saetta(V(9,40,-50),V(4,9,-52),{w:.15})],[.95,()=>{W.saetta(V(26,40,-44),V(19,8,-46),{w:.2,d:.45,rami:6});K.scossa(.07)}],[1.05,()=>suono.suona('tuono',.8)]]},
     {d:1.15,agg(u){inq(V(7.3+.25*u,6.4,4.0),V(11.6,7.0,-3.0),40)},ev:[[.42,()=>{W.saetta(V(8,30,-10),pp,{w:.2,rami:6,d:.5,k:1.6});W.flash=.8;K.scossa(.2);suono.suona('tuono',1.2)}],[.5,()=>{suono.suona('scoppio');W.sbuffo(tr,90,{c:[[6,4.4,1.6],[3,4,7],[5,2,.6]],luce:1,v:7.5,g:8,s:.34,d:1.2,r:.4});W.sbuffo(tr,22,{c:[[.03,.03,.035],[.07,.055,.045]],v:2,vy:1.8,s:1.1,d:1.6,o:.75,r:.5,cr:2})}],[.75,()=>suono.suona('scossa')],[1.0,()=>W.sbuffo(tr,30,{c:[[5,3,1],[3,4,7]],luce:1,v:4,g:9,s:.26})]]},
     {d:1.6,prima(){W.spezzaCavi();W.rotta=true;s.tY=W.trafo.position.y;s.tV=0;s.tG=0;suono.suona('frusta');didascalia('La rete elettrica non regge','film')},agg(u,t,dt){inq(V(6.1-.2*u,1.15,4.9),V(10.9,5.0-1.6*sm(.3,.8,u),-3),60);rot=lerp(0,-.3,fuori(min(1,t/.8)));W.pali[0].rotation.z=rot;W.pali[0].updateMatrixWorld(true);if(t>.3&&s.tG<3){s.tV-=15*dt;W.trafo.position.y+=s.tV*dt;W.trafo.position.z+=dt*1.1;W.trafo.rotation.x+=dt*1.5;W.trafo.rotation.z+=dt*1.1;if(W.trafo.position.y<.55){W.trafo.position.y=.55;s.tV*=-.32;s.tG++;if(s.tG===1){const q=W.trafo.getWorldPosition(V(0,0,0));K.scossa(.24);W.flash=.35;suono.suona('scoppio');W.sbuffo(q,90,{c:[[6,4.4,1.6],[5,2,.6],[3,4,7]],luce:1,v:7,vy:3,g:9,s:.32,d:1.1,r:.3});W.sbuffo(q,20,{c:[[.03,.03,.035],[.07,.055,.045]],v:1.8,vy:1.6,s:1,d:1.7,o:.75,r:.5,cr:2})}}}},ev:[[.2,()=>suono.suona('scossa')],[.5,()=>{K.scossa(.08);suono.suona('passo',1.4);W.sbuffo(V(17.6,8.4,-16),24,{c:[[3,4,7],[5,4,2]],luce:1,v:5,g:7,s:.5})}],[.9,()=>suono.suona('scossa',.7)]]},
     {d:1.05,agg(u,t){inq(V(-3+.8*u,10.8,10.5),V(10.5,6.2,-46),36);W.rete=1-sm(0,.72,u);if(t>.98&&!s.casaGiu){s.casaGiu=1;W.ap.forEach(a=>{a.kt=0;a.scatto=1});W.buioT=0;suono.suona('scarico')}},ev:[[.1,()=>suono.suona('clic')],[.35,()=>suono.suona('clic')],[.6,()=>suono.suona('clic')]]},
     {d:1.6,prima(){s.casaGiu=0;W.rete=0;W.buio=W.buioT=0;W.ap.forEach(a=>a.k=a.kt=0);suono.suona('energia');didascalia('Con fotovoltaico, batteria e funzione di backup la casa ha corrente anche senza rete','film verde')},agg(u,t){inq(V(-.35+.2*u,1.75,4.1-.6*u),V(1.0,1.42,0),40);s.ledK=min(1,t/.8);if(t<1.2){scia(F1,(t*1.5)%1);if(t>.5)scia(F2,min(1,(t-.5)*1.3))}},ev:[[.9,()=>accendi('gr')],[1.05,()=>{accendi('porta');W.buioT=1}],[1.2,()=>accendi('gl')],[1.35,()=>{accendi('ur');accendi('ul')}]]},
     {d:1.7,prima(){W.faro.visible=true;s.accendi=1;s.fp=1;W.flash=.6;K.scossa(.1);suono.suona('klang');W.saetta(V(-26,38,-42),V(-19,6,-44),{w:.14})},agg(u,t){const B=Q.base,k=io(u);W.faro.visible=u>.6;inq(m3(V(-3.4,2.3,15.0),B.p,k),m3(V(-.4,3.3,0),B.l,k),lerp(44,finGioco(),k));s.mt.set(-5+t*4.6,1.6,4)}},
    ],()=>{didascalia('');W.guastaRete();s.ledK=null;s.accendi=0;fine()});
  }
  const scena=(n,d,agg,ev,testo,cl)=>fine=>{ regia([{d,prima(){W.rapido=2.4;W.tempo(n);didascalia(testo,'film '+cl)},agg,ev}],()=>{W.rapido=0;didascalia('');K.sfuma(.9);fine()}) };
  const gelo=scena('gelo',3.8,u=>inq(V(-.3-.5*u,2.5,5.6-.9*u),V(-2.35,1.85,0),38),[[.1,()=>suono.suona('gelo')],[1.5,()=>suono.suona('gelo')]],'Gelata: il faro si ricarica piano.<br>Gli infissi isolanti tengono il caldo in casa e gli lasciano più energia','azzurro');
  const caldo=scena('caldo',3.8,u=>inq(V(5.6-.8*u,1.1,13.2),V(-3.4,7.2-1.2*u,-12),46),[],'Notte torrida: il faro consuma di più.<br>Infissi isolanti e tapparelle tengono fresca la casa','arancio');
  const nebbia=scena('nebbia',3.0,u=>inq(V(-1.5+1.2*u,1.5,15.2),V(0,2.6,0),44),[],'Nebbia: i ladri li vedi solo con il faro','');
  return {intro,tempesta,gelo,caldo,nebbia,attori,congeda,didascalia};
}
