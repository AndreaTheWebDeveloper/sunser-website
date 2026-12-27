// giocatore con UNA mano e un'attenzione sola: decide, si sposta, agisce, poi decide di nuovo
window.UMANO=(sk,opz={})=>{
 const P={bravo:{d:.42,seg:.82,sb:.04,ri:.9},medio:{d:.62,seg:.68,sb:.1,ri:.6},scarso:{d:.9,seg:.52,sb:.2,ri:.3},distratto:{d:1.3,seg:.4,sb:.3,ri:.1}}[sk];
 const live=l=>!['fuga','dentro','via','salta','cade','sotto'].includes(l.st), dt=1/60, ln=()=>P.d*Math.exp((Math.random()+Math.random()+Math.random()-1.5)*.55);
 let perse=0,vp=G.S.vite,t=0,n=0,on=-99,t0=0,log=[],att=null,fine=0,pronto=0,okT=0,ok=true,vuoti=0,tv=0; const nato=new Map();
 while(n++<60*1800){ const S=G.S; G.passo(dt); t+=dt; if(S.vite<vp) perse+=vp-S.vite; vp=S.vite; window._per??={}; if(S.vite<(window._vv??5)) window._per[S.i]=(window._per[S.i]||0)+1; window._vv=S.vite;
  if(S.i!==on&&S.fase==='gioco'){ if(on>-99)log.push(`${on}:${(t-t0)|0}s v${S.vite}`); on=S.i; t0=t; att=null }
  if(S.fase==='scelta'){ const o=S.offerte; G.scegli(o[Math.random()*o.length|0]); continue }
  if(S.fase==='posa'){ const a=G.W.ap.find(a=>!a.porta&&!a.top),p=G.schermo(a.p); G.premi(p.x,p.y); continue }
  if(S.fase==='vittoria'||S.fase==='sconfitta'){ log.push(`${on}:${(t-t0)|0}s v${S.vite}`); return {sk,esito:S.fase,t:t|0,vite:S.vite,i:S.i,re:S.re?S.re.tipo+S.re.seg:null,ferm:S.fermati,punti:S.punti,persi:perse,pot:Object.keys(S.pot).length,log:log.join(' ')} }
  if(S.fase!=='gioco') continue; if(S.vuoto>0) vuoti+=dt;
  for(const l of S.ladri) if(!nato.has(l)||nato.get(l).st!==l.st) nato.set(l,{st:l.st,t}); const visto=l=>t-nato.get(l).t>.35;
  if(!att){ G.lascia(); // sceglie cosa fare
    const c=[]; for(const l of S.ladri){ if(!visto(l)) continue; const x=Math.abs(l.g.position.x);
      if(l.boss){ if(l.st==='cieco') c.push({k:'luce',l,v:9}); if(l.st==='alza') c.push({k:'tocca',a:l.ap,l,v:8}); continue }
      if(!live(l)) continue; if(l.st==='testa') c.push({k:'talpa',l,v:5.5});
      else if(l.st==='scassa'){ c.push(l.ap.cd<=0?{k:'tocca',a:l.ap,l,v:7}:{k:'luce',l,v:6}) } else if(l.st==='ruba') c.push({k:'luce',l,v:7.5}); else if(x<7.6) c.push({k:'luce',l,v:3-x*.15+(l.lit>.2?1:0)}) }
    if(S.car>=100&&(S.re?.tipo==='re'?S.re.st!=='cieco':S.ladri.filter(live).length>=4)) c.push({k:'lampo',v:8.5});
    if(!c.length) continue; for(const o of c) o.v+=Math.random()*1.5; c.sort((a,b)=>b.v-a.v); att=c[0]; pronto=t+ln(); fine=t+6; continue }
  if(t<pronto) continue; const chiudi=()=>{att=null};
  if(att.k==='lampo'){ G.lampo(); chiudi(); continue }
  if(att.k==='tocca'||att.k==='sasso'||att.k==='talpa'){ if(Math.random()<P.sb){ pronto=t+.3; if(Math.random()<.5) chiudi(); continue }
    const p=G.schermo(att.k==='talpa'?att.l.g.position.clone().setY(.9):att.a.p); if(att.k!=='talpa'||att.l.st==='testa') { G.premi(p.x,p.y); G.passo(dt); t+=dt; G.lascia() } chiudi(); continue }
  const l=att.l; if(!S.ladri.includes(l)||(l.boss?l.st!=='cieco':!live(l)||l.st==='testa')||t>fine||(l.st==='scassa'&&l.ap.cd<=0&&!l.boss&&att.v<5)){ chiudi(); continue }
  if(S.vuoto>0){ G.lascia(); continue } if(S.en<12&&!att.r) att.r=Math.random()<P.ri?1:2; if(att.r===1){ G.lascia(); if(S.en>35) att.r=0; continue }
  if(t>okT){ ok=Math.random()<P.seg; okT=t+.22 } const p=G.schermo(l.g.position.clone().setY(l.g.position.y+.95*l.taglia)); if(!ok) p.x+=90; G.punta(p.x,p.y); S.fuoco=true; S.lentoG=0 }
 return {sk,esito:'tempo',i:G.S.i,fase:G.S.fase,log:log.join(' ')+JSON.stringify(G.S.ladri.map(l=>[l.tipo,l.st,l.g.position.x|0]))} };
