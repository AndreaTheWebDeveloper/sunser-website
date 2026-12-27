// Personaggi: scheletro, pose e recitazione (tutto animato dal codice).
import * as THREE from 'three';
import {geo,mat,mesh,V,lerp,sm,lampade} from './mondo.js';
const FAT={demolitore:1.5,ladro:1,corridore:.82,talpa:1.2,scalatore:.92,re:1.42};
const riserva={};
// mucchietto di terra smossa della talpa
let gT; const gTerra=()=>{ if(gT) return gT; const g=gT=new THREE.IcosahedronGeometry(.62,2), p=g.attributes.position, c=new Float32Array(p.count*3); for(let i=0;i<p.count;i++){ const x=p.getX(i),y=p.getY(i),z=p.getZ(i), k=1+.16*Math.sin(x*9+1)*Math.sin(z*8+2)+.1*Math.sin(y*13+x*5); p.setXYZ(i,x*k,Math.max(-.1,y*.62*k),z*k); const q=.75+.5*Math.abs(Math.sin(x*23+z*17+y*9)); c.set([.36*q,.215*q,.11*q],i*3) } g.setAttribute('color',new THREE.BufferAttribute(c,3)); g.computeVertexNormals(); return g };
export function creaLadro(tipo,W){
  const r=riserva[tipo]?.pop(); if(r){ r.g.visible=true; r.reset(); return r }
  const f=FAT[tipo], ax=.235*f+.055, lx=.125*f, abs={root:[0,0,0],hips:[0,.42,0],chest:[0,.72,0],head:[0,1,0],armL:[ax,.84,0],foreL:[ax+.045,.65,0],armR:[-ax,.84,0],foreR:[-ax-.045,.65,0],legL:[lx,.42,0],shinL:[lx,.24,0],legR:[-lx,.42,0],shinR:[-lx,.24,0],eyes:[0,1.365,.3],mouth:[0,1.115,.29],sack:[0,1,-.3],brow:[0,1.495,.315]};
  const su={hips:'root',chest:'hips',head:'chest',armL:'chest',foreL:'armL',armR:'chest',foreR:'armR',legL:'hips',shinL:'legL',legR:'hips',shinR:'legR',eyes:'head',mouth:'head',sack:'chest',brow:'head'}, b={}, L=[];
  for(const k in abs){ const o=b[k]=new THREE.Bone(); L.push(o); const p=su[k]; if(p){ o.position.set(...abs[k].map((v,i)=>v-abs[p][i])); b[p].add(o) } }
  const m=mat({roughness:.72}), u={luce:{value:0},colpo:{value:0}};
  m.onBeforeCompile=h=>{ lampade(h,0); Object.assign(h.uniforms,u); h.fragmentShader='uniform float luce,colpo;\n'+h.fragmentShader.replace('#include <opaque_fragment>','float rim=pow(1.-saturate(dot(normal,normalize(vViewPosition))),2.6);outgoingLight+=rim*(vec3(.20,.34,.62)*.75+vec3(1.,.8,.45)*luce*.5)*(.35+diffuseColor.rgb);outgoingLight=mix(outgoingLight,vec3(3.2),colpo);\n#include <opaque_fragment>') };
  const k=new THREE.SkinnedMesh(geo(tipo==='talpa'?'lanciatore':tipo),m); k.frustumCulled=false; k.castShadow=k.receiveShadow=true; k.add(b.root); k.updateMatrixWorld(true); k.bind(new THREE.Skeleton(L));
  const g=new THREE.Group(); g.add(k); const om=new THREE.Mesh(W.gOmbra,W.mOmbra); om.renderOrder=1; W.sc.add(g,om); g.rotation.order='YXZ';
  const l={tipo,g,k,b,u,om,p:null,ry:0,sq:1,
    reset(){ this.fase=Math.random()*6; this.p=null; this.sq=1; u.luce.value=u.colpo.value=0; g.scale.setScalar(this.taglia=tipo==='re'?2.05:tipo==='demolitore'?1.72:tipo==='talpa'?1.12:1); g.rotation.set(0,0,0); this.piede&&(this.piede.visible=false); om.visible=true; if(this.occ){this.occ.visible=true} if(this.cor){this.cor.visible=true} if(this.mazza){this.mazza.visible=true;this.masc.rotation.x=0} b.sack.visible=true },
    via(){ g.visible=om.visible=false; if(this.terra) this.terra.visible=false; (riserva[tipo]??=[]).push(this) },
    arnese(v){ if(!this.piede){ this.piede=mesh('piedeporco',new THREE.MeshStandardMaterial({vertexColors:true,roughness:.4,metalness:.4})); this.piede.position.set(-.005,-.225,.03); this.piede.rotation.x=1.35; b.foreR.add(this.piede) } this.piede.visible=v },
    mucchio(v){ if(!this.terra){ this.terra=new THREE.Mesh(gTerra(),mat({roughness:1,flatShading:true})); this.terra.castShadow=this.terra.receiveShadow=true; W.sc.add(this.terra) } this.terra.visible=v },
    bottino(v){ if(!this.bot){ this.bot=mesh('refurtiva',mat({roughness:.6})); this.bot.position.set(0,-.32,-.36); this.bot.scale.setScalar(.95); this.bot.castShadow=true; b.chest.add(this.bot) } this.bot.visible=v } };
  if(tipo==='re'){ l.occ=mesh('occhiali',new THREE.MeshPhysicalMaterial({vertexColors:true,roughness:.08,clearcoat:1,envMapIntensity:3})); l.occ.position.y=-1; b.head.add(l.occ); l.cor=mesh('corona',new THREE.MeshStandardMaterial({vertexColors:true,roughness:.22,metalness:.75,envMapIntensity:3})); l.cor.position.set(0,.62,-.02); l.cor.rotation.x=-.08; l.cor.castShadow=true; b.head.add(l.cor) }
  if(tipo==='demolitore'){ l.masc=mesh('maschera',new THREE.MeshPhysicalMaterial({vertexColors:true,roughness:.35,metalness:.4,envMapIntensity:2})); l.masc.position.set(0,.33,0); l.masc.castShadow=true; b.head.add(l.masc); l.mazza=mesh('mazza',mat({roughness:.45,metalness:.3})); l.mazza.position.set(0,-.25,.06); l.mazza.rotation.x=1.5; l.mazza.castShadow=true; b.foreR.add(l.mazza); l.occ=l.masc }
  l.reset(); return l;
}
const Z=()=>({y:0,rx:0,rz:0,hx:0,cx:0,cy:0,cz:0,kx:0,ky:0,kz:0,ax:0,az:.12,ex:-.25,bx:0,bz:.12,fx:-.25,lx:0,sx:0,mx:0,tx:0,oc:1,bo:.5,br:0,sk:0});
const {sin,cos,abs,PI,max,min}=Math;
// a/e = braccio e avambraccio sinistro, b/f = destro; l/s = gamba sinistra, m/t = destra
export const POSE={
  furtivo(f,q){const p=Z(),s=sin(f),c=cos(f);p.y=.035*abs(s)-.05;p.cx=.34;p.kx=-.26;p.ky=.35*sin(f*.31);p.lx=-.75*max(0,s)+.3*min(0,s)*-1*.9;p.lx=s>0?-.95*s:-.55*s;p.sx=s>0?1.25*s:.1;p.mx=s<0?.95*s:-(-.55*s)*1;p.mx=s<0?.95*s:.55*s;p.tx=s<0?-1.25*s:.1;p.ax=-.95-.18*c;p.ex=-1.35;p.az=.3;p.bx=-.95+.18*c;p.fx=-1.35;p.bz=.3;p.cz=.07*c;p.br=.1;p.sk=.12*c;return p},
  corsa(f){const p=Z(),s=sin(f);p.y=.1*abs(cos(f));p.cx=.42;p.kx=-.3;p.lx=-1.15*s;p.sx=.35+.95*max(0,-s);p.mx=1.15*s;p.tx=.35+.95*max(0,s);p.ax=1.1*s;p.ex=-1.5;p.bx=-1.1*s;p.fx=-1.5;p.cy=.22*s;p.sk=.2*s;return p},
  panico(f){const p=Z(),s=sin(f);p.y=.13*abs(cos(f));p.cx=-.05;p.kx=-.12;p.kz=.15*s;p.lx=-1.2*s;p.sx=.4+1.1*max(0,-s);p.mx=1.2*s;p.tx=.4+1.1*max(0,s);p.az=2.55+.28*sin(f*1.6);p.bz=2.55+.28*cos(f*1.6);p.ex=p.fx=-.35;p.oc=1.42;p.bo=2.6;p.br=-.8;p.sk=.3*s;return p},
  scassa(f){const p=Z(),s=sin(f),k=max(0,s);p.cx=.3+.1*s;p.kx=-.15;p.kz=.13*sin(f*.5);p.lx=-.35;p.sx=.35;p.mx=.4;p.tx=.12;p.ax=-1.35-.28*k;p.ex=-.55;p.bx=-1.35-.28*k;p.fx=-.55+.3*k;p.az=.05;p.bz=.05;p.cz=.05*s;p.br=.55;p.bo=.35;p.y=-.03+.02*s;return p},
  sale(f){const p=Z(),s=sin(f);p.ax=-2.55+.4*s;p.bx=-2.55-.4*s;p.ex=p.fx=-.45;p.lx=-.85+.5*s;p.sx=1.15-.4*s;p.mx=-.85-.5*s;p.tx=1.15+.4*s;p.az=.22;p.bz=.22;p.cz=.1*s;p.kx=-.45;return p},
  abbaglia(f){const p=Z(),s=sin(f*2.2);p.cx=-.22;p.kx=.12;p.ky=.12*sin(f);p.ax=-2.05;p.az=-.12;p.ex=-1.15;p.bx=-1.85;p.bz=.02;p.fx=-1.25;p.lx=-.25+.12*s;p.sx=.35;p.mx=.25-.12*s;p.tx=.25;p.oc=1.3;p.bo=1.9;p.br=-.75;p.cz=.05*s;return p},
  stordito(f){const p=Z();p.cz=.16*sin(f*1.3);p.cx=.12*cos(f*1.3);p.kz=.3*sin(f*1.3+.6);p.kx=.12;p.ax=.1;p.bx=.1;p.az=.3;p.bz=.3;p.lx=-.1;p.mx=.1;p.oc=.62;p.bo=1.3;p.br=-.4;return p},
  carica(f,q=1){const p=Z();p.cx=-.3*q;p.cy=-.45*q;p.bx=.75*q-.2;p.bz=.55;p.fx=-1.75*q;p.ax=-1.25;p.ex=-.2;p.az=.1;p.lx=-.5*q;p.sx=.35*q;p.mx=.4*q;p.tx=.1;p.kx=-.1;p.br=.6;return p},
  lancia(){const p=Z();p.cx=.55;p.cy=.55;p.bx=-1.75;p.bz=.05;p.fx=-.1;p.ax=.7;p.ex=-.6;p.lx=-.65;p.sx=.45;p.mx=.55;p.tx=.2;p.bo=1.6;p.br=.5;return p},
  fermo(f){const p=Z(),s=sin(f*.5);p.y=-.01+.008*s;p.cx=.02*s;p.ky=.4*sin(f*.21);p.az=.2;p.bz=.2;p.ex=p.fx=-.4;return p},
  sfida(f){const p=Z(),s=sin(f*.8);p.az=.75;p.ex=-1.9;p.ax=.35;p.bz=.75;p.fx=-1.9;p.bx=.35;p.cx=-.14+.05*s;p.kx=.02+.1*s;p.kz=.06*s;p.lx=-.12;p.mx=.12;p.br=.55;p.bo=1+1.2*max(0,sin(f*2.4));p.y=.01*s;return p},
  marcia(f){const p=Z(),s=sin(f),c=cos(f);p.y=.05*abs(c);p.cx=-.1;p.cz=.09*s;p.lx=-.85*max(0,s)+.35*max(0,-s);p.sx=.9*max(0,s);p.mx=-.85*max(0,-s)+.35*max(0,s);p.tx=.9*max(0,-s);p.ax=.55*s;p.bx=-.55*s;p.ex=p.fx=-.7;p.az=p.bz=.35;p.br=.5;p.sk=.1*s;return p},
  alza(f,q=1){const p=Z();p.cx=-.32*q;p.bx=-2.9*q;p.fx=-.5;p.ax=-2.7*q;p.ex=-.7;p.az=-.12;p.bz=-.12;p.lx=-.45*q;p.sx=.3*q;p.mx=.4*q;p.kx=-.3*q;p.br=.6;return p},
  batte(f){const p=Z();p.cx=.8;p.bx=-1.15;p.fx=-.1;p.ax=-1.1;p.ex=-.35;p.az=-.12;p.bz=-.12;p.lx=-.7;p.sx=.6;p.mx=.5;p.tx=.2;p.kx=-.5;p.bo=1.5;return p},
  sbircia(f){const p=Z();p.cx=.12;p.kx=-.1;p.ky=.5*sin(f*.9);p.kz=.14*sin(f*1.7);p.ax=-1.5;p.bx=-1.5;p.ex=p.fx=-1.2;p.oc=1.12;p.bo=.6;return p},
  scavalca(f){const p=Z();p.cx=.9;p.ax=-2.3;p.bx=-2.3;p.lx=.5;p.mx=-1;p.tx=1.2;p.kx=-.4;return p},
  sbuca(f){const p=Z();p.cx=.1;p.ky=.75*sin(f*1.5);p.kz=.1*sin(f*2.3);p.kx=-.12;p.ax=p.bx=-1.15;p.az=p.bz=.75;p.ex=p.fx=-.5;p.oc=1.2;p.bo=.7;return p},
  volo(f){const p=Z();p.az=2+.3*sin(f*3);p.bz=2+.3*cos(f*3);p.lx=-.8+.3*sin(f*3);p.mx=-.8-.3*sin(f*3);p.sx=p.tx=.6;p.oc=1.45;p.bo=2.7;p.br=-.8;return p},
};
export function posa(l,nome,dt,opz){
  const t=POSE[nome](l.fase,opz), p=l.p||(l.p={...t}), k=1-Math.exp(-dt*(nome==='lancia'?30:16)); for(const i in t) p[i]+= (t[i]-p[i])*k;
  const b=l.b; b.hips.position.y=.42+p.y; b.hips.rotation.set(p.hx,0,0); b.chest.rotation.set(p.cx,p.cy,p.cz); b.head.rotation.set(p.kx,p.ky,p.kz);
  b.armL.rotation.set(p.ax,0,p.az); b.foreL.rotation.set(p.ex,0,0); b.armR.rotation.set(p.bx,0,-p.bz); b.foreR.rotation.set(p.fx,0,0);
  b.legL.rotation.x=p.lx-p.hx; b.shinL.rotation.x=p.sx; b.legR.rotation.x=p.mx-p.hx; b.shinR.rotation.x=p.tx;
  l.bat=(l.bat??Math.random()*4)-dt; const pal=l.bat<.12?.12:1; if(l.bat<0) l.bat=1.5+Math.random()*3.5;
  b.eyes.scale.set(p.oc,p.oc*pal,1); b.mouth.scale.set(.75+p.bo*.18,p.bo,1); b.brow.position.y=.495+p.br*-.035+(p.oc-1)*.06; b.brow.rotation.x=0; b.brow.scale.y=1+abs(p.br)*.1; b.sack.rotation.x=p.sk;
  const T=l.taglia; l.g.scale.set(T*(2-l.sq)**.6,T*l.sq,T*(2-l.sq)**.6); l.sq+=(1-l.sq)*min(1,dt*11);
}
export function ombra(l){ const q=l.g.position,h=max(0,q.y),s=l.taglia*1.25/(1+h*.5); l.om.position.set(q.x,.045+(q.z<1.15&&abs(q.x)<1.2?.24:0),q.z); l.om.scale.set(s,1,s*.8) }
