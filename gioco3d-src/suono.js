// Suoni generati nel browser e musica orchestrale preparata con musica.py.
import cicli from '../sito/gioco3d/musica/cicli.json';
const f = m => 440*2**((m-69)/12);
export class Suono {
  constructor(){ this.on = true; try{ this.on = localStorage.getItem('sunser3d-audio')!=='0' }catch(e){} this.forza=0; this.cicli=cicli; this.file={}; this.buf={}; this.su=[]; this.att=null; }
  sblocca(){
    if(this.c){ if(this.c.state==='suspended') this.c.resume(); return }
    const A = window.AudioContext||window.webkitAudioContext; if(!A) return; this.monta(new A()); this.c.resume?.(); if(this.att&&this.att!=='intro'){ const n=this.att; this.att=null; this.brano(n) }
  }
  monta(c){
    this.c=c; const m=this.m=c.createGain(); m.gain.value=this.on?1.25:0; const k=c.createDynamicsCompressor(); k.threshold.value=-16; k.ratio.value=5; k.release.value=.18; m.connect(k); k.connect(c.destination);
    this.fx=c.createGain(); this.fx.gain.value=1.5; this.fx.connect(m); this.mu=c.createGain(); this.mu.gain.value=.62; this.mu.connect(m);
    // riverbero corto, da cortile
    const L=c.sampleRate*1.3|0, b=c.createBuffer(2,L,c.sampleRate); for(let h=0;h<2;h++){const d=b.getChannelData(h);for(let i=0;i<L;i++)d[i]=(Math.random()*2-1)*(1-i/L)**3.2}
    const r=this.rv=c.createConvolver(); r.buffer=b; const rg=c.createGain(); rg.gain.value=.22; r.connect(rg); rg.connect(m);
    const nl=c.sampleRate*2, nb=this.nb=c.createBuffer(1,nl,c.sampleRate), nd=nb.getChannelData(0); for(let i=0;i<nl;i++)nd[i]=Math.random()*2-1;
    const s=c.createBufferSource(); s.buffer=nb; s.loop=true; const h1=c.createBiquadFilter(); h1.type='bandpass'; h1.frequency.value=2600; h1.Q.value=.35; this.pg=c.createGain(); this.pg.gain.value=.05; s.connect(h1); h1.connect(this.pg); this.pg.connect(m); s.start(); const w=c.createBufferSource(); w.buffer=nb; w.loop=true; w.playbackRate.value=.5; const wf=this.wf=c.createBiquadFilter(); wf.type='bandpass'; wf.frequency.value=380; wf.Q.value=1.6; this.wg=c.createGain(); this.wg.gain.value=0; w.connect(wf); wf.connect(this.wg); this.wg.connect(m); w.start(); const o3=c.createOscillator(),g3=c.createGain(); o3.frequency.value=.23; g3.gain.value=190; o3.connect(g3); g3.connect(wf.frequency); o3.start();
    // ronzio del faro
    const o=c.createOscillator(), o2=c.createOscillator(); o.type='sawtooth'; o.frequency.value=98; o2.type='sine'; o2.frequency.value=196.6; const lp=this.hf=c.createBiquadFilter(); lp.type='lowpass'; lp.frequency.value=420; this.hg=c.createGain(); this.hg.gain.value=0; o.connect(lp); o2.connect(lp); lp.connect(this.hg); this.hg.connect(m); o.start(); o2.start();
  }
  attiva(v){ this.on=v; try{localStorage.setItem('sunser3d-audio',v?'1':'0')}catch(e){} if(this.c) this.m.gain.setTargetAtTime(v?1.25:0,this.c.currentTime,.04) }
  sospendi(v){ if(this.c) v?this.c.suspend():this.c.resume() }
  pioggia(v){ if(this.c) this.pg.gain.setTargetAtTime(v,this.c.currentTime,.8) }
  vento(v){ if(this.c) this.wg.gain.setTargetAtTime(v,this.c.currentTime,.7) }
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
      scava(){ S.soffio(t,.22,.3*p,240,.9,'lowpass',110,S.fx,.04); S.soffio(t+.05,.08,.12*p,900,1) },
      toc(){ S.nota(t,62,.12,.7,'triangle',1500,S.fx); S.scivola(t,520,170,.16,.4,'triangle'); S.soffio(t,.05,.5,800,1); S.nota(t+.09,86,.25,.12,'sine',7000,S.fx) },
      fischio(){ S.scivola(t,1500,2500,.13,.16,'sine'); S.scivola(t+.17,1700,2900,.26,.18,'sine',9) },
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
      scossa(){ for(let i=0;i<9;i++){ const q=t+Math.random()*.55; S.soffio(q,.03+Math.random()*.06,.5*p,2600+Math.random()*3500,1.2,'bandpass',900) } S.nota(t,38,.6,.3*p,'sawtooth',900,S.fx); S.nota(t+.01,38.2,.6,.3*p,'sawtooth',1100,S.fx) },
      scoppio(){ S.soffio(t,1.5,1,900,.5,'lowpass',50); S.nota(t,30,1.3,.95,'sine',220,S.fx); S.soffio(t,.12,.9,3000,.6) },
      frusta(){ S.soffio(t,.24,.6,700,2.2,'bandpass',4200,S.fx,.14); S.soffio(t+.22,.05,.8,5200,.8,'highpass') },
      gelo(){ for(let i=0;i<12;i++) S.nota(t+i*.09+Math.random()*.05,88+Math.random()*14,.5,.06,'sine',9000,S.fx); S.soffio(t,1.8,.18,5200,2,'bandpass',7800,S.fx,.6) },
      energia(){ S.scivola(t,110,440,1.1,.14,'sawtooth'); [62,69,74,78,81].forEach((m,i)=>S.nota(t+.15+i*.13,m,.7,.13,'triangle',6000,S.fx)) },
      martello(){ S.soffio(t,.16,1,420,.6,'lowpass',90); S.nota(t,33,.5,.95,'triangle',420,S.fx); S.nota(t+.005,69.3,.6,.16,'square',2600,S.fx) },
      scivolone(){ S.scivola(t,900,260,.42,.13,'sine',0); S.soffio(t+.4,.14,.5,300,.8,'lowpass',90) },
      uccelli(){ for(let i=0;i<9;i++){const q=t+i*.3+Math.random()*.2; S.scivola(q,2300+Math.random()*900,3300+Math.random()*700,.08,.035); S.scivola(q+.1,3100,2400,.07,.03)} },
    })[k]?.();
  }
  // ---- musica orchestrale (file preparati con musica.py)
  prepara(base,nomi){ this.base=base; for(const n of nomi) this.file[n]??=fetch(base+n+'.m4a').then(r=>r.ok?r.arrayBuffer():Promise.reject(r.status)).then(b=>{ const O=window.OfflineAudioContext||window.webkitOfflineAudioContext; return new Promise((s,e)=>new O(2,1,44100).decodeAudioData(b,s,e)) }).then(b=>this.buf[n]=b).catch(e=>console.warn('musica',n,e)) }
  avviaBuf(n,quando,ciclo){ const c=this.c,s=c.createBufferSource(),g=c.createGain(); s.buffer=this.buf[n]; g.gain.value=0; s.connect(g); g.connect(this.mu); if(ciclo){ s.loop=true; s.loopStart=.5; s.loopEnd=.5+this.cicli[n]; s.start(quando,.5) } else s.start(quando); return {n,s,g,t0:quando} }
  // brano('notte'|'tempesta'|'boss'|'alba'|null): passa da una musica all'altra sfumando
  brano(n,sf=1.1,rit=0){ if(this.att===n) return; this.att=n; if(!this.c) return; this.mettiBrano(n,sf,rit) }
  async mettiBrano(n,sf,rit){ const parti=n==='notte'?['notte0','notte1']:n?[n]:[]; if(parti.length){ this.prepara(this.base,parti); await Promise.all(parti.map(p=>this.file[p])); if(this.att!==n||parti.some(p=>!this.buf[p])) return } const t=this.c.currentTime+.03+rit; for(const x of this.su){ x.g.gain.cancelScheduledValues(t); x.g.gain.setTargetAtTime(0,t,sf/3.5); x.s.stop(t+sf*2) } this.su=parti.map(p=>this.avviaBuf(p,t,true)); this.su.forEach((x,i)=>x.g.gain.setTargetAtTime(i?this.liv(this.forza):1,t,rit?.02:sf/4)) }
  liv(f){ return [0,.45,.75,1][Math.max(0,Math.min(3,Math.round(f)))] }
  tensione(f){ if(this.forza===f) return; this.forza=f; const x=this.su[1]; if(x&&this.c) x.g.gain.setTargetAtTime(this.liv(f),this.c.currentTime,.9) }
  intro(){ this.att='intro'; if(!this.c||!this.buf.intro||this.c.state!=='running') return false; const x=this.avviaBuf('intro',this.c.currentTime+.05,false); x.g.gain.value=1; this.su=[x]; this.t0=x.t0; return true }
  orologio(){ return this.c&&this.t0!=null?this.c.currentTime-this.t0-(this.c.outputLatency||0):null }
  abbassa(k,t=.3){ if(this.c) this.mu.gain.setTargetAtTime(.62*k,this.c.currentTime,t) }
}
