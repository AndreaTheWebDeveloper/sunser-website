# Compone la colonna sonora del gioco (MIDI) e la esegue con strumenti campionati FluidR3 GM (licenza MIT).
# Servono: apt install fluidsynth fluid-soundfont-gm ffmpeg; pip install mido numpy.   Uso: python3 musica.py <cartella di uscita>
import mido, subprocess, sys, os, random, json, numpy as np, wave
OUT=sys.argv[1]; TMP='/tmp/mus'; os.makedirs(TMP,exist_ok=True); os.makedirs(OUT,exist_ok=True); SF='/usr/share/sounds/sf2/FluidR3_GM.sf2'; random.seed(4)
class Brano:
    def __init__(s,bpm): s.bpm=bpm; s.e=[]; s.ch={}; s.n=0
    def st(s,nome,prog,vol=100,pan=64,rev=50,kit=None):
        c=9 if kit is not None else s.n
        if kit is None: s.n+=1; s.n+=(s.n==9)
        s.ch[nome]=c; s.e+=[(0,0,mido.Message('program_change',channel=c,program=kit if kit is not None else prog)),(0,0,mido.Message('control_change',channel=c,control=7,value=vol)),(0,0,mido.Message('control_change',channel=c,control=10,value=pan)),(0,0,mido.Message('control_change',channel=c,control=91,value=rev))]
    def n_(s,st,p,t,d,v=90,um=.006):
        c=s.ch[st]; t=max(0,t+random.uniform(-um,um)); v=max(1,min(127,int(v+random.uniform(-4,4))))
        for q in (p if isinstance(p,(list,tuple)) else [p]): s.e+=[(t,2,mido.Message('note_on',channel=c,note=q,velocity=v)),(t+d,1,mido.Message('note_off',channel=c,note=q,velocity=0))]
    def cresc(s,st,t0,t1,a,b,fine=100):
        c=s.ch[st]
        for i in range(17): s.e.append((t0+(t1-t0)*i/16,0,mido.Message('control_change',channel=c,control=11,value=int(a+(b-a)*(i/16)**1.4))))
        s.e.append((t1+.02,0,mido.Message('control_change',channel=c,control=11,value=fine)))
    def mel(s,st,t,seq,v=95,leg=.96,tr=0):
        for p,d in seq:
            if p is not None: s.n_(st,[x+tr for x in p] if isinstance(p,(list,tuple)) else p+tr,t,d*leg,v)
            t+=d
        return t
    def salva(s,f):
        m=mido.MidiFile(ticks_per_beat=960); tr=mido.MidiTrack(); m.tracks.append(tr); tr.append(mido.MetaMessage('set_tempo',tempo=mido.bpm2tempo(s.bpm))); last=0
        for t,o,x in sorted(s.e,key=lambda a:(a[0],a[1])): k=round(t*960); tr.append(x.copy(time=max(0,k-last))); last=max(last,k)
        m.save(f)
def suona(b,nome,guad=.55):
    b.salva(f'{TMP}/{nome}.mid'); subprocess.run(['fluidsynth','-ni','-q','-g',str(guad),'-r','44100','-o','synth.reverb.room-size=0.72','-o','synth.reverb.level=0.55','-o','synth.polyphony=512','-F',f'{TMP}/{nome}.wav',SF,f'{TMP}/{nome}.mid'],check=True,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
    w=wave.open(f'{TMP}/{nome}.wav'); return np.frombuffer(w.readframes(w.getnframes()),np.int16).reshape(-1,2).astype(np.float32)/32768
SR=44100
def boom(a,t,g=.7,f0=78,f1=31,d=1.3):   # colpo profondo da cinema, aggiunto sotto gli strumenti
    n=int(d*SR); x=np.arange(n)/SR; f=f1+(f0-f1)*np.exp(-x*9); y=np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-x*3.4)*g; y[:200]*=np.linspace(0,1,200); i=int(t*SR); m=min(n,len(a)-i); a[i:i+m]+=y[:m,None]
def salita(a,t0,t1,g=.22):   # soffio che cresce
    n=int((t1-t0)*SR); x=np.linspace(0,1,n); z=np.random.default_rng(3).normal(size=n); F=np.fft.rfft(z); fr=np.fft.rfftfreq(n,1/SR); F[(fr<500)|(fr>9000)]=0; z=np.fft.irfft(F,n); z/=np.abs(z).max(); i=int(t0*SR); a[i:i+n]+=(z*g*x**2.6)[:,None]
def esporta(a,nome,lufs=-15,kb=96):
    a=np.clip(a/max(1,np.abs(a).max()/.95),-1,1); w=wave.open(f'{TMP}/{nome}_x.wav','wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((a*32767).astype(np.int16).tobytes()); w.close()
    ch='highpass=f=28,equalizer=f=280:t=q:w=1:g=-1.8,equalizer=f=3200:t=q:w=.9:g=1.6,treble=g=1.8:f=9000,acompressor=threshold=-19dB:ratio=2.6:attack=12:release=160:makeup=2'
    r=subprocess.run(['ffmpeg','-hide_banner','-i',f'{TMP}/{nome}_x.wav','-af',ch+',ebur128','-f','null','-'],capture_output=True,text=True).stderr; i=float([l for l in r.split('\n') if 'I:' in l][-1].split()[1]); g=lufs-i
    subprocess.run(['ffmpeg','-hide_banner','-loglevel','error','-y','-i',f'{TMP}/{nome}_x.wav','-af',f'{ch},volume={g}dB,alimiter=limit=.93:attack=3:release=60:level=false','-c:a','aac','-b:a',f'{kb}k','-movflags','+faststart',f'{OUT}/{nome}.m4a'],check=True); print(nome,'secondi',round(len(a)/SR,2),'guadagno',round(g,1),'KB',os.path.getsize(f'{OUT}/{nome}.m4a')//1024)
def ciclo(b,nome,battute,**k):   # tre giri: si tiene quello centrale con mezzo secondo di margine per lato, cosi' il ciclo e' perfetto
    L=battute*4; base=[x for x in b.e if x[0]>0 or x[1]==2 or x[1]==1]; ini=[x for x in b.e if x[1]==0 and x[0]==0]; b.e=ini+[(t+L*g,o,m) for g in range(3) for t,o,m in b.e if not(o==0 and t==0)]
    a=suona(b,nome); l=L*60/b.bpm; i,j=int((l-.5)*SR),int((2*l+.5)*SR); esporta(a[i:j],nome,**k); return l
D={'C':0,'Db':1,'D':2,'Eb':3,'E':4,'F':5,'Gb':6,'G':7,'Ab':8,'A':9,'Bb':10,'B':11}
def N(s): return D[s[:-1]]+12*(int(s[-1])+1)
def A(*s): return [N(x) for x in s]
# =================== INTRO: 13 battute a 120 (26 s), un taglio di scena per ogni accento ===================
b=Brano(120); st=b.st
st('cb',43,112,60,60); st('trem',44,92,50,80); st('pizz',45,118,72,60); st('cel',8,84,84,90); st('fag',70,108,58,55); st('xil',13,86,88,55); st('ott',61,112,66,70); st('corni',60,120,46,85); st('tbn',57,112,76,70)
st('arc',48,110,54,70); st('coro',52,104,64,100); st('timp',47,120,64,70); st('taiko',116,124,60,75); st('tr',56,108,78,65); st('kit',0,116,64,60,kit=48)
# 1-2 la luna e il paese che dorme
b.n_('cb',A('D2'),0,8,74); b.n_('trem',A('D4','A4'),0,8,50); b.cresc('trem',0,8,45,92)
b.mel('cel',.5,[(N('D6'),.5),(N('A5'),.5),(N('F6'),.5),(N('E6'),1),(N('D6'),.5),(N('Bb5'),.5),(N('A5'),1.5)],68); b.mel('cel',5,[(N('D6'),.5),(N('F6'),.5),(N('A6'),.5),(N('Ab6'),1.5)],66)
b.n_('timp',N('D2'),0,2,70); b.n_('kit',49,0,3,44)
# 3 passi in punta di piedi (un passo ogni mezzo secondo)
for i,(p,q) in enumerate([('D3','A3'),('F3','D4'),('E3','Bb3'),('Db3','G3')]): b.n_('pizz',A(p,q),8+i,.4,96); b.n_('kit',76 if i%2 else 77,8+i+.5,.2,62)
b.mel('fag',8,[(N('D3'),.5),(N('E3'),.25),(N('F3'),.25),(N('A3'),.5),(None,.5),(N('Ab3'),.5),(N('A3'),.25),(N('Ab3'),.25),(N('F3'),.5),(None,.5)],92,.7)
# 4 le teste spuntano dalla siepe
for i,(p,x) in enumerate([('D4','D5'),('F4','F5'),('Ab4','Ab5'),('B4','B5')]): b.n_('pizz',A(p)+[N(p)-12],12+i,.3,104+i*4); b.n_('xil',N(x),12+i,.4,88+i*6); b.n_('xil',N(x)+3,12+i+.12,.3,70); b.n_('kit',76,12+i,.2,80)
b.mel('fag',12.5,[(N('D3'),.25),(None,.75),(N('F3'),.25),(None,.75),(N('Ab3'),.25),(None,.75),(N('B3'),.25)],90,.8)
# 5 gli stivali del Re
for t in (16,18): b.n_('taiko',[38,45],t,1.5,120); b.n_('timp',N('D2'),t,1.5,112); b.n_('tbn',A('D2','A2','D3'),t,1.3,108); b.n_('kit',36,t,1,115); b.n_('cb',N('D1'),t,1.8,115)
b.n_('tbn',A('Eb2','Bb2','Eb3'),19,.8,100); b.n_('trem',A('D4','Ab4','D5'),16,4,62); b.cresc('trem',16,20,60,115)
# 6 il volto, il lampo, l'accordo che cresce
b.n_('coro',A('D4','F4','Ab4','D5'),20,3.8,96); b.cresc('coro',20,23.8,50,127); b.n_('corni',A('D3','Ab3','D4'),20,3.7,92); b.cresc('corni',20,23.7,55,127)
for i in range(24): b.n_('timp',N('D2'),20+i/6,.15,45+i*3)
b.n_('kit',49,22,2.5,112); b.n_('ott',A('D3','F3','Ab3','D4'),22,1.7,112); b.n_('taiko',38,22,1.2,120)
# 7-8 parte la corsa: ostinato degli archi e tamburi
OST=[('D4','A3','D4','F4','D4','A3','E4','F4'),('D4','A3','D4','F4','D4','Bb3','G4','F4')]
for h in range(4):
    for i in range(8): p=N(OST[h%2][i])+(0 if h<2 else 12); b.n_('arc',[p,p-12],24+h*2+i*.25,.2,(104 if i%4==0 else 84)+h*4,.003)
for h in range(8): b.n_('taiko',[38,43] if h%2==0 else 45,24+h,.7,100+h*3); b.n_('kit',35,24+h,.3,100); b.n_('kit',38 if h%2 else 41,24+h+.5,.3,76+h*4); b.n_('kit',42,24+h+.25,.1,58)
for i,t in enumerate((24,25,26,27)): b.n_('ott',A(*[('D3','A3','D4'),('F3','C4','F4'),('G3','D4','G4'),('Ab3','D4','Ab4')][i]),t,.4,106+i*4)
for i,t in enumerate((29,30,31)): b.n_('tbn',A(*[('Bb1','Bb2','F3'),('C2','C3','G3'),('Db2','Db3','A3')][i]),t,.8,112+i*3); b.n_('taiko',[36,40],t,1,118); b.n_('timp',N(['Bb1','C2','Db2'][i]),t,.8,110)
b.n_('coro',A('F4','A4','D5'),28,3.9,90); b.cresc('coro',28,31.9,60,120)
for i in range(16): b.n_('kit',38,30+i/8,.1,44+i*4)
# 9 buio e silenzio: resta il battito
b.n_('taiko',36,32,2,126); b.n_('cb',N('D1'),32,2.2,110); b.n_('timp',N('D2'),32,2,120)
for t in (33.4,33.75,34.6,34.95): b.n_('taiko',36,t,.4,62)
b.n_('trem',A('A5','Bb5'),33.5,2.4,40); b.cresc('trem',33.5,36,20,110)
# 10-13 si accende il faro: tema
CH=[(36,4,'D',('D2','D3'),('A3','D4','F4')),(40,2,'Bb',('Bb1','Bb2'),('Bb3','D4','F4')),(42,2,'C',('C2','C3'),('G3','C4','E4')),(44,2,'F',('F2','F3'),('A3','C4','F4')),(46,2,'C',('C2','C3'),('G3','C4','E4')),(48,3.6,'D',('D2','D3'),('A3','D4','Gb4'))]
for t,d,_,bs,ac in CH:
    b.n_('cb',[N(bs[0])],t,d*.95,118); b.n_('tbn',A(*bs)+[N(bs[1])+7],t,d*.9,112); b.n_('coro',A(*ac)+[N(ac[0])+12],t,d*.97,108)
    k=0
    while k<d and t<48:
        for i in range(8): r=[0,7,12,7,15 if t<40 else 12,12,7,12][i]; b.n_('arc',N(bs[1])+12+r,t+k+i*.25,.2,100 if i%4==0 else 82,.003)
        k+=2
TEMA=[(N('D5'),1.5),(N('A4'),.5),(N('D5'),.5),(N('E5'),.5),(N('F5'),1),(N('F5'),1),(N('D5'),.5),(N('F5'),.5),(N('G5'),1),(N('E5'),.5),(N('G5'),.5),(N('A5'),2),(N('G5'),.5),(N('F5'),.5),(N('E5'),1),(N('D5'),3.4)]
b.mel('corni',36,TEMA,118,.97,-12); b.mel('tr',36,TEMA,104,.95); b.mel('ott',36,TEMA,96,.93)
b.n_('kit',[49,57],36,3,122); b.n_('kit',49,40,2,104); b.n_('kit',57,44,2,108); b.n_('kit',[49,57],48,3.6,122)
for h in range(12):
    t=36+h; b.n_('kit',35,t,.4,118 if h%2==0 else 96); b.n_('taiko',[38,43],t,.6,116 if h%2==0 else 92); b.n_('kit',38,t+.5,.3,72); b.n_('kit',38,t+.75,.2,60) if h%2 else b.n_('kit',41,t+.75,.3,84)
    b.n_('timp',N(['D2','D2','D2','A1','Bb1','Bb1','C2','C2','F2','F2','C2','C2'][h]),t,.5,104)
for i in range(16): b.n_('kit',38,46+i/8,.1,50+i*4); 
b.n_('timp',N('D2'),48,2.5,126); b.n_('taiko',[36,43],48,2,127); b.n_('cel',A('D6','Gb6','A6'),48.5,2,84)
a=suona(b,'intro',.5); a=a[:int(26.8*SR)].copy()
for t,g in ((0,.25),(8,.5),(9,.5),(11,.6),(12,.42),(14.5,.4),(15,.45),(15.5,.5),(16,.9),(18,1.0),(20,.75),(24,.9)): boom(a,t,g)
for t in (16.7,16.875,17.3,17.475): boom(a,t,.34,60,40,.3)
salita(a,10,11,.2); salita(a,17.1,17.98,.42); i0,i1=int(16.45*SR),int(17.95*SR); a[i0:i1]*=np.interp(np.arange(i1-i0)/SR,[0,.25,.9,1.5],[1,.42,.42,.8])[:,None]; a[-int(1.2*SR):]*=np.linspace(1,0,int(1.2*SR))[:,None]; esporta(a,'intro',-13.5,112)
info={}
# =================== NOTTE: passo felpato (base) + strato di tensione, 16 battute a 114 ===================
AC=[('D',('D4','F4','A4','C5')),('D',('D4','F4','A4','B4')),('G',('D4','F4','G4','Bb4')),('A',('Db4','E4','G4','Bb4')),('D',('D4','F4','A4','C5')),('Bb',('D4','F4','Ab4','Bb4')),('E',('D4','E4','G4','Bb4')),('A',('Db4','F4','G4','A4'))]
def notte(strato):
    b=Brano(114)
    if strato==0:
        b.st('bas',32,122,60,35); b.st('pizz',45,104,80,50); b.st('vib',11,86,44,70); b.st('trs',59,92,74,60); b.st('cla',71,92,52,60); b.st('fag',70,92,60,50); b.st('kit',0,88,64,40,kit=40)
        for r in range(16):
            t=r*4; ra,ac=AC[r%8]; R=N(ra+'2'); R=R-12 if R>45 else R
            for d,p,v in ((0,0,110),(1.5,7,84),(2,12,92),(2.75,10 if ra!='Bb' else 9,80),(3.5,[ -1,1,-2,2][r%4]+[N(AC[(r+1)%8][0]+'2')][0]-(12 if N(AC[(r+1)%8][0]+'2')>45 else 0)-R,88)): b.n_('bas',R+p,t+d,.5,v)
            for d in (1,3): b.n_('pizz',A(*ac)[1:],t+d+(.5 if r%4==3 and d==3 else 0),.3,82)
            if r%2: b.n_('vib',A(*ac),t+.5,2.6,56)
            for q in range(4): b.n_('kit',51 if q%2==0 else 59,t+q,.3,64); b.n_('kit',51,t+q+.66,.2,44); 
            for d in (1,3): b.n_('kit',37,t+d,.2,86); b.n_('kit',39,t+d,.2,38)
            b.n_('kit',36,t,.2,74); b.n_('kit',36,t+2.66,.2,50)
        F1=[(None,.5),(N('A4'),.5),(N('D5'),.5),(N('F5'),1),(N('E5'),.5),(N('D5'),1),(N('Ab4'),.5),(N('A4'),1.5),(None,2)]; F2=[(None,.5),(N('Bb4'),.5),(N('D5'),.5),(N('G5'),1),(N('F5'),.5),(N('D5'),1),(N('Db5'),.5),(N('E5'),1),(N('G5'),.5),(N('Bb5'),.5),(N('A5'),1.5)]
        b.mel('trs',0,F1,88,.8); b.mel('trs',8,F2,90,.8); b.mel('cla',16,[(N('F4'),.5),(N('E4'),.5),(N('F4'),.5),(N('A4'),1.5),(None,1),(N('Ab4'),.5),(N('G4'),.5),(N('Ab4'),.5),(N('Bb4'),1.5),(None,1)],84,.8); b.mel('fag',24,[(N('E3'),.5),(N('G3'),.5),(N('Bb3'),.5),(N('D4'),.5),(None,2),(N('A3'),.5),(N('G3'),.5),(N('F3'),.5),(N('E3'),.5),(N('Db3'),1),(None,1)],92,.7)
        b.mel('trs',32,F1,86,.8,12); b.mel('cla',32,F1,76,.8); b.mel('trs',40,F2,92,.8); b.mel('vib',48,[(N('F5'),.5),(N('E5'),.5),(N('F5'),.5),(N('A5'),1.5),(None,1),(N('Ab5'),.5),(N('G5'),.5),(N('F5'),.5),(N('D5'),1.5),(None,1)],80); b.mel('trs',56,[(N('G4'),.5),(N('Bb4'),.5),(N('D5'),.5),(N('E5'),1.5),(None,1),(N('Bb5'),.5),(N('A5'),.5),(N('G5'),.5),(N('E5'),.5),(N('Db5'),1.5)],92,.8)
    else:
        b.st('arc',48,104,48,55); b.st('ott',61,96,72,60); b.st('tbn',57,96,80,55); b.st('taiko',116,112,60,60); b.st('coro',52,70,64,90); b.st('kit',0,106,64,45,kit=16)
        for r in range(16):
            t=r*4; ra,ac=AC[r%8]; P=A(*ac)
            for i in range(16): b.n_('arc',[P[[0,1,2,1,3,2,1,2][i%8]]],t+i*.25,.17,92 if i%4==0 else 68,.003)
            b.n_('kit',36,t,.3,106); b.n_('kit',36,t+1.5,.3,84); b.n_('kit',36,t+2.5,.3,92); b.n_('kit',38,t+1,.3,96); b.n_('kit',38,t+3,.3,100)
            for i in range(8): b.n_('kit',42,t+i*.5,.1,66 if i%2 else 50)
            b.n_('taiko',38,t,.6,96); b.n_('taiko',43,t+3.5,.4,78)
            if r%2==1: b.n_('ott',[p for p in P[:3]],t+2.5,.25,100); b.n_('ott',[p for p in P[:3]],t+3,.5,108); b.n_('tbn',[N(ra+'2'),N(ra+'2')+7],t+3,.6,100)
            if r%8>=4: b.n_('coro',P[:3],t,3.9,64)
            if r%8==7: [b.n_('kit',[48,47,45,43][i//2],t+2+i*.25,.2,84+i*5) for i in range(8)]
        b.n_('kit',49,0,2,90); b.n_('kit',57,32,2,86)
    return b
info['notte0']=ciclo(notte(0),'notte0',16,lufs=-17,kb=88); info['notte1']=ciclo(notte(1),'notte1',16,lufs=-17.5,kb=88)
# =================== TEMPESTA: 16 battute a 134 ===================
b=Brano(134); b.st('vc',42,112,70,55); b.st('arc',48,106,46,60); b.st('trem',44,92,52,80); b.st('corni',60,118,44,80); b.st('tr',56,96,80,60); b.st('tbn',57,108,78,60); b.st('coro',52,102,64,100); b.st('timp',47,114,60,65); b.st('taiko',116,120,60,65); b.st('kit',0,110,64,50,kit=48); b.st('bas',38,92,64,20)
PR=[('D2',('D4','F4','A4')),('D2',('D4','F4','A4')),('Bb1',('D4','F4','Bb4')),('C2',('C4','E4','G4')),('D2',('D4','F4','A4')),('F2',('C4','F4','A4')),('G1',('D4','G4','Bb4')),('A1',('Db4','E4','A4'))]
for r in range(16):
    t=r*4; bs,ac=PR[r%8]; R=N(bs); P=A(*ac)
    for i in range(8): ac_=i in (0,3,6); b.n_('vc',[R+12,R+24] if ac_ else R+12,t+i*.5,.36,112 if ac_ else 82,.003); b.n_('bas',R,t+i*.5,.3,100 if ac_ else 76)
    for i in range(16): b.n_('arc',P[[0,1,2,1][i%4]]+12*(r>=8),t+i*.25,.17,88 if i%4==0 else 66,.003)
    b.n_('coro',P+[P[0]+12],t,3.9,86+(r>=8)*12); b.n_('tbn',[R+12,R+19],t,1.3,98); b.n_('tbn',[R+12,R+19],t+3,.8,92)
    for d,v in ((0,118),(1.5,96),(3,104)): b.n_('taiko',[38,43],t+d,.6,v); b.n_('kit',35,t+d,.4,v)
    for d in (1,2,2.5,3.5): b.n_('kit',38,t+d,.2,60+(d==1)*18)
    b.n_('timp',max(33,R),t,.8,104); b.n_('timp',max(33,R),t+3.5,.4,88)
    if r%4==3: [b.n_('timp',max(33,R),t+2+i/6,.12,56+i*5) for i in range(12)]
b.n_('kit',[49,57],0,3,112); b.n_('kit',49,32,3,108); b.n_('trem',A('A5','D6'),0,16,58); b.n_('trem',A('A5','Db6'),16,16,58)
M=[(N('D5'),1.5),(N('A4'),.5),(N('D5'),.5),(N('E5'),.5),(N('F5'),1),(N('F5'),3),(N('E5'),1),(N('F5'),1.5),(N('D5'),.5),(N('Bb4'),1),(N('D5'),1),(N('E5'),2.5),(N('G5'),.5),(N('E5'),1),(N('F5'),1.5),(N('E5'),.5),(N('D5'),1),(N('A4'),1),(N('C5'),2),(N('F5'),2),(N('G5'),1.5),(N('F5'),.5),(N('D5'),1),(N('Bb4'),1),(N('A4'),1),(N('Db5'),1),(N('E5'),1),(N('A5'),1)]
b.mel('corni',0,M,112,.96,-12); b.mel('corni',32,M,116,.96,-12); b.mel('tr',32,M,100,.93)
info['tempesta']=ciclo(b,'tempesta',16,lufs=-15.5)
# =================== BOSS: 16 battute a 148 ===================
b=Brano(148); b.st('chi',30,78,40,25); b.st('bas',38,104,64,15); b.st('tub',58,112,60,45); b.st('tbn',57,112,80,55); b.st('ott',61,108,56,55); b.st('arc',48,100,46,50); b.st('camp',14,92,76,85); b.st('coro',52,92,64,95); b.st('taiko',116,112,60,55); b.st('kit',0,116,64,38,kit=16)
RIF=[0,0,1,0,None,0,3,1,0,None,0,6,5,3,1,-1]; TON=['D2','D2','F2','D2','D2','D2','Bb1','A1']
for r in range(16):
    t=r*4; R=N(TON[r%8])
    for i,x in enumerate(RIF[:8] if r%2==0 else RIF[8:]):
        if x is None: continue
        b.n_('bas',R+x,t+i*.5,.4,112,.003); b.n_('chi',[R+x+12,R+x+19],t+i*.5,.36,92,.003); b.n_('tub',R+x,t+i*.5,.35,100)
        if r>=4: b.n_('tbn',[R+x+12,R+x+24],t+i*.5,.35,102)
    for i in range(16): b.n_('arc',R+24+[0,1,0,3,0,1,6,5][i%8]+(12 if r>=8 else 0),t+i*.25,.17,90 if i%4==0 else 68,.003)
    for d in (0,.75,2,2.5): b.n_('kit',36,t+d,.2,116)
    for d in (1,3): b.n_('kit',38,t+d,.2,114); b.n_('kit',40,t+d,.2,70)
    for i in range(8): b.n_('kit',42 if r%8<6 else 51,t+i*.5,.1,82 if i%2==0 else 62)
    b.n_('taiko',[36,43],t,.6,112)
    if r%4==0: b.n_('camp',N('D4'),t,3.5,104); b.n_('kit',49,t,2,108)
    if r%8 in (2,6): b.n_('coro',[R+24,R+27,R+30,R+36],t,7.6,92)
    if r%4==3: [b.n_('kit',[50,48,47,45,43,43,41,41][i],t+2+i*.25,.2,92+i*3) for i in range(8)]
b.mel('ott',16,[(A('D4','D5'),1),(A('Eb4','Eb5'),1),(A('D4','D5'),.5),(A('A3','A4'),1.5),(A('F4','F5'),1),(A('Eb4','Eb5'),1),(A('D4','D5'),2)]*2,108,.9); b.mel('ott',48,[(A('A4','A5'),1),(A('Ab4','Ab5'),1),(A('F4','F5'),.5),(A('D4','D5'),1.5),(A('Eb4','Eb5'),1),(A('F4','F5'),1),(A('D4','D5'),2),(A('Bb4','Bb5'),1.5),(A('A4','A5'),.5),(A('F4','F5'),2),(A('E4','E5'),1),(A('G4','G5'),1),(A('Db5','Db4'),2)],112,.9)
info['boss']=ciclo(b,'boss',16,lufs=-15)
# =================== ALBA: 12 battute a 96, il tema in maggiore ===================
b=Brano(96); b.st('chit',24,108,50,55); b.st('arc',49,98,64,80); b.st('fl',73,106,74,75); b.st('corni',60,92,46,80); b.st('glo',9,72,84,85); b.st('bas',32,108,62,35); b.st('kit',0,72,64,45,kit=40)
PA=[('D3','Gb4','A4','D5'),('G2','G4','B4','D5'),('A2','E4','A4','Db5'),('B2','D4','Gb4','B4'),('G2','D4','G4','B4'),('A2','E4','A4','Db5')]
for r in range(12):
    t=r*4; p=A(*PA[r%6]); b.n_('bas',p[0]-12 if p[0]>45 else p[0],t,2.6,92); b.n_('bas',(p[0]-12 if p[0]>45 else p[0])+7,t+3,.9,76); b.n_('arc',p[1:],t,3.95,74)
    for i,k in enumerate([0,1,2,3,2,1,2,3]): b.n_('chit',p[k],t+i*.5,1.2,82 if i%4==0 else 66)
    for q in range(4): b.n_('kit',42,t+q+.5,.1,46); 
    b.n_('kit',36,t,.2,66); b.n_('kit',37,t+2,.2,60); b.n_('glo',p[3]+12,t+(1.5 if r%2 else 0),2,58)
TM=[(N('D5'),1.5),(N('A4'),.5),(N('D5'),.5),(N('E5'),.5),(N('Gb5'),1),(N('G5'),1),(N('Gb5'),.5),(N('E5'),.5),(N('D5'),2),(N('E5'),1.5),(N('Db5'),.5),(N('E5'),1),(N('A5'),1),(N('Gb5'),3),(N('D5'),1),(N('B4'),1),(N('D5'),.5),(N('G5'),.5),(N('Gb5'),1),(N('E5'),1),(N('E5'),2),(N('A4'),2)]
b.mel('fl',0,TM,92,.97); b.mel('fl',24,TM,96,.97); b.mel('corni',24,TM,86,.97,-12)
info['alba']=ciclo(b,'alba',12,lufs=-16.5)
json.dump({k:round(v,5) for k,v in info.items()},open(f'{OUT}/cicli.json','w')); print(info)
