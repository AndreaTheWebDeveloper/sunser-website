import * as THREE from 'three';
export const rumore=`float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<3;i++){s+=a*vn(p);p=p*2.03+17.1;a*=.5;}return s;}`;
export const cielo=()=>new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,fog:false,uniforms:{t:{value:0},alba:{value:0},lampo:{value:0},caldo:{value:0},velo:{value:0}},
 vertexShader:`varying vec3 d;void main(){d=normalize(position);vec4 q=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position=q.xyww;gl_Position.z=q.w*.99999;}`,
 fragmentShader:`varying vec3 d;uniform float t,alba,lampo,caldo,velo;${rumore}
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
 }`});
export const pioggia=(n)=>{const g=new THREE.BufferGeometry(),p=new Float32Array(n*6),e=new Float32Array(n*2);for(let i=0;i<n;i++){const x=Math.random()*34-17,y=Math.random()*15,z=Math.random()*24-6;for(let k=0;k<2;k++){p.set([x,y,z],i*6+k*3);e[i*2+k]=k}}
 g.setAttribute('position',new THREE.BufferAttribute(p,3));g.setAttribute('e',new THREE.BufferAttribute(e,1));
 const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,fog:false,uniforms:{t:{value:0},k:{value:1},L:{value:new THREE.Vector3()},D:{value:new THREE.Vector3(0,0,-1)},ca:{value:.99},fa:{value:0},v:{value:.3}},
 vertexShader:`attribute float e;uniform float t,ca,fa,k,v;uniform vec3 L,D;varying float a;void main(){vec3 p=position;float w=15.+fract(p.x*7.3)*5.;p.y=mod(p.y-t*w,15.);float sl=.05+.42*v;p.x+=(p.y-5.)*sl;p.y+=e*(.55+.22*v);p.x+=e*(.55+.22*v)*sl;
 vec3 q=p-L;float c=dot(normalize(q),D);float b=smoothstep(ca-.004,ca+.004,c)*fa;a=(.085+b*1.0)*k*(1.-e*.7);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
 fragmentShader:`varying float a;void main(){gl_FragColor=vec4(vec3(.72,.86,1.)*a,1.);}`});const l=new THREE.LineSegments(g,m);l.frustumCulled=false;return l};
export const spruzzi=(n)=>{const g=new THREE.BufferGeometry(),p=new Float32Array(n*3);for(let i=0;i<n;i++)p.set([Math.random()*22-11,Math.random(),Math.random()*13],i*3);g.setAttribute('position',new THREE.BufferAttribute(p,3));
 const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,uniforms:{t:{value:0},k:{value:1},px:{value:600}},
 vertexShader:`uniform float t,px;varying float a;void main(){float s=position.y;float c=t*2.6+s*19.;float i=floor(c);a=fract(c);vec3 p=vec3(position.x+sin(i*12.9+s*40.)*3.,.05,position.z+cos(i*7.7+s*31.)*2.);vec4 mv=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;gl_PointSize=px*(.05+.13*a)/-mv.z;}`,
 fragmentShader:`varying float a;uniform float k;void main(){vec2 q=gl_PointCoord*2.-1.;q.y*=2.4;float d=length(q);float r=smoothstep(.75,.9,d)*smoothstep(1.,.92,d);gl_FragColor=vec4(vec3(.6,.75,.95)*r*(1.-a)*.34*k,1.);}`});const o=new THREE.Points(g,m);o.frustumCulled=false;return o};
export const fascio=()=>{ // nastro di luce sempre rivolto alla camera, dal faro al bersaglio
 const g=new THREE.PlaneGeometry(2,1,6,20);const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,fog:false,uniforms:{t:{value:0},k:{value:0},c:{value:new THREE.Color(1,.80,.46)},r0:{value:.4},r1:{value:2},A:{value:new THREE.Vector3()},B:{value:new THREE.Vector3()}},
 vertexShader:`uniform float r0,r1;uniform vec3 A,B;varying float u,s,L;void main(){u=position.y+.5;s=position.x;vec3 p=mix(A,B,u),d=normalize(B-A);vec3 w=normalize(cross(d,cameraPosition-p));L=length(B-A);p+=w*s*mix(r0,r1,u);vec4 v=viewMatrix*vec4(p,1.);v.z+=.35*u;gl_Position=projectionMatrix*v;}`,
 fragmentShader:`uniform float t,k;uniform vec3 c;varying float u,s,L;${rumore}void main(){float e=1.-s*s;float a=e*e*(1.-.45*u)*smoothstep(1.,.80,u)*smoothstep(0.,.03,u);float w=fbm(vec2(s*2.6+3.,u*L*.5-t*.9))*.8+fbm(vec2(s*7.,u*L*.25-t*.4))*.5;a*=.45+.85*w;gl_FragColor=vec4(c*a*k*.52,1.);}`});const o=new THREE.Mesh(g,m);o.frustumCulled=false;return o};
// ---- resa finale: bagliori, vignettatura, grana
const vs=`varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}`;
export class Resa{
 constructor(r){this.r=r;const q=new THREE.PlaneGeometry(2,2);this.cam=new THREE.OrthographicCamera(-1,1,1,-1,0,1);this.s=new THREE.Scene();this.q=new THREE.Mesh(q);this.q.frustumCulled=false;this.s.add(this.q);
  const M=(fs,un)=>new THREE.ShaderMaterial({depthTest:false,depthWrite:false,toneMapped:false,uniforms:un,vertexShader:vs,fragmentShader:fs});
  this.giu=M(`varying vec2 u;uniform sampler2D a;uniform vec2 p;uniform float s;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(i<2?-1.:1.,(i==0||i==2)?-1.:1.);c+=min(texture2D(a,u+o*p).rgb,vec3(24.));}c*=.25;float l=max(c.r,max(c.g,c.b));c*=s>0.?smoothstep(s,s*2.4,l):1.;gl_FragColor=vec4(c,1.);}`,{a:{value:null},p:{value:new THREE.Vector2()},s:{value:0}});
  this.sf=M(`varying vec2 u;uniform sampler2D a;uniform vec2 d;void main(){vec3 c=texture2D(a,u).rgb*.227;c+=(texture2D(a,u+d*1.385).rgb+texture2D(a,u-d*1.385).rgb)*.316;c+=(texture2D(a,u+d*3.231).rgb+texture2D(a,u-d*3.231).rgb)*.0703;gl_FragColor=vec4(c,1.);}`,{a:{value:null},d:{value:new THREE.Vector2()}});
  this.fin=M(`varying vec2 u;uniform sampler2D a,b1,b2,b3;uniform float t,vg,fl,ab,cal;uniform vec2 w;${rumore}
   vec3 RRT(vec3 v){vec3 a=v*(v+.0245786)-.000090537;vec3 b=v*(.983729*v+.4329510)+.238081;return a/b;}
   vec3 aces(vec3 c){const mat3 A=mat3(vec3(.59719,.07600,.02840),vec3(.35458,.90834,.13383),vec3(.04823,.01566,.83777));const mat3 B=mat3(vec3(1.60475,-.10208,-.00327),vec3(-.53108,1.10813,-.07276),vec3(-.07367,-.00605,1.07602));c*=1./.6;return clamp(B*RRT(A*c),0.,1.);}
   void main(){vec2 q=u-.5,o=u;float hz=cal*smoothstep(.8,.25,o.y);o.x+=hz*(sin(o.y*70.+t*5.)*.0011+sin(o.y*31.-t*3.3)*.0012);vec3 c=texture2D(a,o).rgb;if(ab>0.){c.r=texture2D(a,u+q*ab).r;c.b=texture2D(a,u-q*ab).b;}
   c+=texture2D(b1,u).rgb*.42+texture2D(b2,u).rgb*.40+texture2D(b3,u).rgb*.34;c+=fl;c*=1.12*mix(vec3(1.),vec3(1.16,1.0,.82),cal);c=aces(c);
   float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,1.12);c=mix(c,c*c*(3.-2.*c),.22);
   c*=1.-vg*dot(q*vec2(1.,1.1),q*vec2(1.,1.1))*1.35;c=mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c));c+=(h21(u*w+fract(t)*91.)-.5)*.022;gl_FragColor=vec4(c,1.);}`,
   {a:{value:null},b1:{value:null},b2:{value:null},b3:{value:null},t:{value:0},vg:{value:1},fl:{value:0},ab:{value:0},cal:{value:0},w:{value:new THREE.Vector2()}});}
 misura(w,h,ms){this.libera();const o={type:THREE.HalfFloatType,depthBuffer:false};this.A=new THREE.WebGLRenderTarget(w,h,{type:THREE.HalfFloatType,samples:ms});this.L=[4,8,16].map(k=>{const a=[Math.max(2,w/k|0),Math.max(2,h/k|0)];return[new THREE.WebGLRenderTarget(...a,o),new THREE.WebGLRenderTarget(...a,o)]});this.w=w;this.h=h}
 libera(){this.A?.dispose();this.L?.forEach(x=>x.forEach(y=>y.dispose()));this.A=null}
 p(m,d){this.q.material=m;this.r.setRenderTarget(d);this.r.render(this.s,this.cam)}
 disegna(sc,cam,dest=null){const r=this.r;r.setRenderTarget(this.A);r.clear();r.render(sc,cam);let src=this.A.texture,w=this.w,h=this.h;this.L.forEach(([x,y],i)=>{this.giu.uniforms.a.value=src;this.giu.uniforms.p.value.set((i?.5:1)/w,(i?.5:1)/h);this.giu.uniforms.s.value=i?0:.85;this.p(this.giu,x);
   this.sf.uniforms.a.value=x.texture;this.sf.uniforms.d.value.set(1/x.width,0);this.p(this.sf,y);this.sf.uniforms.a.value=y.texture;this.sf.uniforms.d.value.set(0,1/x.height);this.p(this.sf,x);src=x.texture;w=x.width;h=x.height});
   const u=this.fin.uniforms;u.a.value=this.A.texture;u.b1.value=this.L[0][0].texture;u.b2.value=this.L[1][0].texture;u.b3.value=this.L[2][0].texture;u.w.value.set(this.w,this.h);this.p(this.fin,dest)}
}
