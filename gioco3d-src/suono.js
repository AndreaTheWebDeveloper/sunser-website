// Suoni e musica generati nel browser: nessun file audio da scaricare.
const N = {C2:36,D2:38,E2:40,F2:41,G2:43,A2:45,B2:47}; const f = m => 440*2**((m-69)/12);
export class Suono {
  constructor(){ this.on = true; try{ this.on = localStorage.getItem('sunser3d-audio')!=='0' }catch(e){} this.modo='notte'; this.forza=0; this.passo=0; this.bpm=112; }
  sblocca(){
    if(this.c){ if(this.c.state==='suspended') this.c.resume(); return }
    const A = window.AudioContext||window.webkitAudioContext; if(!A) return; this.monta(new A()); this.t0=this.c.currentTime+.08; this.timer=setInterval(()=>this.agenda(),40);
  }
  monta(c){
    this.c=c; const m=this.m=c.createGain(); m.gain.value=this.on?1.25:0; const k=c.createDynamicsCompressor(); k.threshold.value=-16; k.ratio.value=5; k.release.value=.18; m.connect(k); k.connect(c.destination);
    this.fx=c.createGain(); this.fx.gain.value=1.5; this.fx.connect(m); this.mu=c.createGain(); this.mu.gain.value=.38; this.mu.connect(m);
    // riverbero corto, da cortile
    const L=c.sampleRate*1.3|0, b=c.createBuffer(2,L,c.sampleRate); for(let h=0;h<2;h++){const d=b.getChannelData(h);for(let i=0;i<L;i++)d[i]=(Math.random()*2-1)*(1-i/L)**3.2}
    const r=this.rv=c.createConvolver(); r.buffer=b; const rg=c.createGain(); rg.gain.value=.22; r.connect(rg); rg.connect(m);
    const nl=c.sampleRate*2, nb=this.nb=c.createBuffer(1,nl,c.sampleRate), nd=nb.getChannelData(0); for(let i=0;i<nl;i++)nd[i]=Math.random()*2-1;
    const s=c.createBufferSource(); s.buffer=nb; s.loop=true; const h1=c.createBiquadFilter(); h1.type='bandpass'; h1.frequency.value=2600; h1.Q.value=.35; this.pg=c.createGain(); this.pg.gain.value=.05; s.connect(h1); h1.connect(this.pg); this.pg.connect(m); s.start();
    // ronzio del faro
    const o=c.createOscillator(), o2=c.createOscillator(); o.type='sawtooth'; o.frequency.value=98; o2.type='sine'; o2.frequency.value=196.6; const lp=this.hf=c.createBiquadFilter(); lp.type='lowpass'; lp.frequency.value=420; this.hg=c.createGain(); this.hg.gain.value=0; o.connect(lp); o2.connect(lp); lp.connect(this.hg); this.hg.connect(m); o.start(); o2.start();
  }
  attiva(v){ this.on=v; try{localStorage.setItem('sunser3d-audio',v?'1':'0')}catch(e){} if(this.c) this.m.gain.setTargetAtTime(v?1.25:0,this.c.currentTime,.04) }
  sospendi(v){ if(this.c) v?this.c.suspend():this.c.resume() }
  pioggia(v){ if(this.c) this.pg.gain.setTargetAtTime(v,this.c.currentTime,.8) }
  faro(k,en){ if(!this.c) return; const t=this.c.currentTime; this.hg.gain.setTargetAtTime(k*.055,t,.05); this.hf.frequency.setTargetAtTime(260+700*k*en,t,.06) }
  nota(t,m,d,v,tipo='triangle',lp=2400,dest=this.mu,att=.004){
    const c=this.c,o=c.createOscillator(),g=c.createGain(),q=c.createBiquadFilter(); o.type=tipo; o.frequency.value=f(m); q.type='lowpass'; q.frequency.setValueAtTime(lp,t); q.frequency.exponentialRampToValueAtTime(Math.max(120,lp*.25),t+d);
    g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(v,t+att); g.gain.exponentialRampToValueAtTime(.0006,t+d); o.connect(q); q.connect(g); g.connect(dest); g.connect(this.rv); o.start(t); o.stop(t+d+.03);
  }
  soffio(t,d,v,fr,q=1,tipo='bandpass',fr2=fr,dest=this.fx,att=.003){
    const c=this.c,s=c.createBufferSource(),b=c.createBiquadFilter(),g=c.createGain(); s.buffer=this.nb; s.loop=true; b.type=tipo; b.Q.value=q; b.frequency.setValueAtTime(fr,t); b.frequency.exponentialRampToValueAtTime(Math.max(30,fr2),t+d);
    g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(v,t+att); g.gain.exponentialRampToValueAtTime(.0006,t+d); s.connect(b); b.connect(g); g.connect(dest); if(dest===this.fx) g.connect(this.rv); s.start(t,Math.random()*1.5); s.stop(t+d+.03);
  }
  scivola(t,a,b,d,v,tipo='sine',vib=0){
    const c=this.c,o=c.createOscillator(),g=c.createGain(); o.type=tipo; o.frequency.setValueAtTime(a,t); o.frequency.exponentialRampToValueAtTime(b,t+d); if(vib){const l=c.createOscillator(),lg=c.createGain();l.frequency.value=vib;lg.gain.value=a*.07;l.connect(lg);lg.connect(o.frequency);l.start(t);l.stop(t+d)}
    g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(v,t+.01); g.gain.setValueAtTime(v,t+d*.6); g.gain.exponentialRampToValueAtTime(.0006,t+d); o.connect(g); g.connect(this.fx); g.connect(this.rv); o.start(t); o.stop(t+d+.03);
  }
  suona(k,p=1){
    if(!this.c||this.c.state!=='running'&&!this.off) return; const t=this.c.currentTime+.005, S=this;
    ({
      tuono(){ S.soffio(t,.12,.5*p,1800,.5,'lowpass',500); S.soffio(t+.05,2.6,.95*p,240,.4,'lowpass',45,S.fx,.03); S.soffio(t+.5,1.8,.4*p,130,.4,'lowpass',40,S.fx,.2) },
      sbam(){ S.soffio(t,.07,.7,900,.7); S.nota(t,45,.22,.8,'triangle',900,S.fx); S.soffio(t+.012,.16,.4,2600,1.5); S.nota(t+.01,81,.12,.12,'square',3000,S.fx) },
      serranda(){ for(let i=0;i<5;i++) S.soffio(t+i*.019,.03,.22,1500+i*160,2) },
      parata(){ S.nota(t,88,.5,.34,'triangle',7000,S.fx); S.nota(t+.05,95,.7,.3,'sine',8000,S.fx); S.soffio(t,.1,.6,1700,1); S.scivola(t+.02,300,1300,.2,.12,'triangle') },
      urlo(){ const a=560*p*(.9+Math.random()*.25); S.scivola(t,a,a*1.7,.13,.13,'triangle',0); S.scivola(t+.12,a*1.7,a*.6,.34,.12,'triangle',11) },
      moneta(){ S.nota(t,83+(p|0),.09,.16,'square',5000,S.fx); S.nota(t+.06,88+(p|0),.26,.16,'square',5000,S.fx) },
      vetro(){ S.soffio(t,.09,.6,4200,.8,'highpass'); for(let i=0;i<8;i++) S.nota(t+.02+Math.random()*.24,92+Math.random()*18,.14,.09,'sine',9000,S.fx) },
      scasso(){ S.soffio(t,.05,.24,620+Math.random()*300,3); S.nota(t,52+Math.random()*3,.06,.13,'square',900,S.fx) },
      lancio(){ S.soffio(t,.32,.3,500,1.2,'bandpass',1500,S.fx,.08) },
      lampo(){ S.soffio(t,.5,.8,5200,.4,'highpass',900); S.scivola(t,1700,160,.55,.22,'sawtooth'); S.nota(t,40,.8,.8,'sine',900,S.fx) },
      klang(){ S.soffio(t,.05,.9,700,.8); S.nota(t,38,.7,.9,'square',480,S.fx); S.nota(t,57,1.2,.24,'triangle',3000,S.fx); S.nota(t+.004,64.4,1.4,.17,'triangle',4000,S.fx); S.scivola(t+.04,70,196,.7,.18,'sawtooth') },
      clic(){ S.soffio(t,.04,.55,900,1.2); S.nota(t,43,.16,.5,'triangle',500,S.fx) },
      scarico(){ S.scivola(t,220,55,.5,.2,'sawtooth'); S.soffio(t+.1,.3,.24,3000,1,'highpass') },
      vuoto(){ S.nota(t,50,.08,.2,'square',700,S.fx) },
      scelta(){ [72,76,79,84].forEach((m,i)=>S.nota(t+i*.055,m,.4,.2,'triangle',6000,S.fx)) },
      montaggio(){ for(let i=0;i<4;i++) S.soffio(t+i*.1,.05,.45,1300+i*220,1.6); [67,74,79,86].forEach((m,i)=>S.nota(t+.42+i*.045,m,.7,.17,'triangle',7000,S.fx)) },
      passo(){ S.soffio(t,.09,.5*p,160,.8,'lowpass',60); S.nota(t,28,.2,.6*p,'sine',300,S.fx) },
      perso(){ [64,60,57,52].forEach((m,i)=>S.nota(t+i*.17,m,.4,.24,'triangle',1800,S.fx)) },
      vinto(){ [60,64,67,72,76,79,84].forEach((m,i)=>S.nota(t+i*.09,m,.9,.24,'triangle',6000,S.fx)); [60,64,67,72].forEach(m=>S.nota(t+.75,m,2.2,.16,'sawtooth',2200,S.fx,.03)) },
      ruggito(){ S.scivola(t,150,62,.9,.4,'sawtooth',17); S.soffio(t,.8,.4,380,.7,'lowpass',120,S.fx,.05) },
      stordito(){ [84,88,84,88,84].forEach((m,i)=>S.nota(t+i*.09,m,.08,.07,'sine',6000,S.fx)) },
      uccelli(){ for(let i=0;i<9;i++){const q=t+i*.3+Math.random()*.2; S.scivola(q,2300+Math.random()*900,3300+Math.random()*700,.08,.035); S.scivola(q+.1,3100,2400,.07,.03)} },
    })[k]?.();
  }
  agenda(){ if(!this.c||this.c.state!=='running') return; const c=this.c; if(this.t0<c.currentTime-.3) this.t0=c.currentTime+.05; while(this.t0<c.currentTime+.14){ this.batti(this.t0,this.passo++); this.t0+=60/this.bpm/4 } }
  batti(t,p){ // musica a strati: cresce con this.forza (0-3) e cambia del tutto con il boss e con l'alba
    const s=p%16, b=(p/16|0)%4, sw=s%2?.018:0; t+=sw; const M=this.modo, F=this.forza;
    if(M==='muto') return;
    if(M==='alba'){ this.bpm=96; const ac=[[60,64,67,71],[57,60,64,67],[53,57,60,64],[55,59,62,65]][b]; if(s%2===0) this.nota(t,ac[(s/2)%4]+12*(s>8),.7,.15,'triangle',4200); if(s===0){ this.nota(t,ac[0]-24,1.6,.4,'triangle',700); ac.forEach(m=>this.nota(t,m,2.2,.05,'sawtooth',1300,this.mu,.2)) } if(s===8) this.nota(t,ac[2]-24,.7,.3,'triangle',700); return }
    if(M==='boss'){ this.bpm=138; const r=[45,45,41,43][b], bs=[1,0,1,1,0,1,1,0,1,0,1,1,0,1,1,1]; if(bs[s]) this.nota(t,r-12+(s===13?12:0),.17,.55,'sawtooth',680);
      if(s%8===0) { this.soffio(t,.13,.8,110,.9,'lowpass',45,this.mu); this.nota(t,31,.16,.8,'sine',260) } if(s%8===4) this.soffio(t,.13,.42,1900,.7,'bandpass',900,this.mu); this.soffio(t,.03,s%4===2?.17:.08,8200,.8,'highpass',7000,this.mu);
      const st=[0,0,0,6,0,0,10,0,0,0,0,6,0,3,0,0][s]; if(st){ [0,3,7].forEach(x=>this.nota(t,r+12+x,.2,.12*(st>5?1:.7),'sawtooth',2400)) } if(b===3&&s>=8&&s%2===0) this.nota(t,[69,72,75,76][(s-8)/2],.2,.17,'square',2600); return }
    // notte: pizzicato in punta di piedi
    this.bpm=108+F*5; const r=[45,45,50,40][b], bass=[0,null,null,null,7,null,null,3,null,null,5,null,6,null,7,null][s]; if(bass!=null) this.nota(t,r-12+bass+(b===3&&s===12?1:0),.24,.62,'triangle',900);
    if(s===4||s===12) this.soffio(t,.05,.3,2300,2.6,'bandpass',1900,this.mu);
    if(F>=1){ const mel=b%2?[null,null,76,null,75,null,76,null,null,72,null,null,69,null,null,null]:[null,null,69,null,null,72,null,null,71,null,69,null,null,68,null,null]; if(mel[s]) this.nota(t,mel[s]+(b===2?5:0),.2,.2,'triangle',3400) }
    if(F>=2){ this.soffio(t,.025,s%4===2?.13:.06,7600,.9,'highpass',7000,this.mu); if(s===0||s===10) this.soffio(t,.11,.55,120,.9,'lowpass',48,this.mu) }
    if(F>=3&&(s===3||s===6||s===11)) [0,3,6].forEach(x=>this.nota(t,r+12+x,.12,.075,'sawtooth',1700));
  }
}
