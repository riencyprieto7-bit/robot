// Probador de gafas RP ADS: pone una montura 3D sobre la cara, en vivo. Motor propio en WebGL2, sin librerías.
// const p=await PROBADOR.crear(canvas,{detecta}); p.montura('luna'); p.camara(); p.parar()
(()=>{
const AL=63*Math.PI/180,OVA=[10,338,297,332,284,251,389,356,454,323,361,288,397,365,379,378,400,377,152,148,176,149,150,136,172,58,132,93,234,127,162,21,54,103,67,109],ANC=[[168,4],[6,3],[33,1],[263,1],[133,1],[362,1],[127,1.2],[356,1.2],[105,.5],[334,.5]],INCL=-.13,Z0=5.75;
const sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],cru=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],uni=a=>{const l=Math.hypot(...a)||1;return a.map(v=>v/l)},hex=h=>[1,3,5].map(i=>(parseInt(h.slice(i,i+2),16)/255)**2.2);
// ---------- dibujo de una montura a partir de sus medidas ----------
function curva(P,N){const n=P.length,o=[];for(let i=0;i<N;i++){const u=i/N*n,k=u|0,t=u-k,[a,b,c,d]=[-1,0,1,2].map(j=>P[(k+j+n)%n]);o.push([0,1].map(e=>.5*(2*b[e]+(c[e]-a[e])*t+(2*a[e]-5*b[e]+4*c[e]-d[e])*t*t+(3*b[e]-a[e]-3*c[e]+d[e])*t*t*t)))}return o}
// cada punto plano (x,y) se apoya en un frente curvo e inclinado, como una montura real
const frente=(m,x,y,z=0)=>{const q=z-x*x/(2*m.R),Y=y-m.cy,c=Math.cos(INCL),s=Math.sin(INCL);return[x,m.cy+Y*c-q*s,Z0+Y*s+q*c]};
class Malla{constructor(){this.v=[];this.i=[]}
 // superficie por secciones: S = lista de anillos de puntos; cierra el recorrido si c
 tubo(S,c,tapa){const b=this.v.length/7,n=S.length,k=S[0].length;S.forEach((a,q)=>a.forEach((p,j)=>{const A=S[c?(q+n-1)%n:Math.max(0,q-1)][j],B=S[c?(q+1)%n:Math.min(n-1,q+1)][j],C=a[(j+k-1)%k],D=a[(j+1)%k];const nn=uni(cru(sub(D,C),sub(B,A)));this.v.push(...p,...nn,0)}));
  for(let q=0;q<(c?n:n-1);q++)for(let j=0;j<k;j++){const a=b+q*k+j,d=b+q*k+(j+1)%k,e=b+(q+1)%n*k+j,f=b+(q+1)%n*k+(j+1)%k;this.i.push(a,d,e,d,f,e)}
  if(tapa)[0,n-1].forEach(q=>{const a=S[q],m=[0,1,2].map(e=>a.reduce((t,p)=>t+p[e],0)/k),z=this.v.length/7,nn=uni(sub(m,[0,1,2].map(e=>S[q?n-2:1].reduce((t,p)=>t+p[e],0)/k)));a.concat([m]).forEach(p=>this.v.push(...p,...nn,0));for(let j=0;j<k;j++)this.i.push(z+j,z+(j+1)%k,z+k)})}}
const SEC=12,redondo=j=>{const a=j/SEC*2*Math.PI,f=v=>Math.sign(v)*Math.abs(v)**.55;return[f(Math.cos(a)),f(Math.sin(a))]};
// tubo que sigue un camino de puntos 3D con ancho y alto propios
function camino(M,P,W,H){const S=P.map((p,i)=>{const t=uni(sub(P[Math.min(P.length-1,i+1)],P[Math.max(0,i-1)])),u0=Math.abs(t[1])>.9?[0,0,1]:[0,1,0],x=uni(cru(u0,t)),y=cru(t,x),w=(W[i]??W)/2,h=(H[i]??H)/2;return[...Array(SEC)].map((_,j)=>{const[a,b]=redondo(j);return[0,1,2].map(e=>p[e]+x[e]*a*w+y[e]*b*h)})});M.tubo(S,0,1)}
function arma(m){const A=new Malla(),B=m.mat2?new Malla():A,V=new Malla(),N=96,C=curva(m.lente,N);
 for(const L of[1,-1]){const O=C.map((p,i)=>{const a=C[(i+N-1)%N],b=C[(i+1)%N],n=uni([b[1]-a[1],a[0]-b[0],0]),q=p[0]*n[0]+p[1]*n[1]<0?-1:1,x=n[0]*q,y=n[1]*q,w=m.borde[0]*Math.max(0,y)**2+m.borde[1]*Math.min(0,y)**2+m.borde[2]*Math.max(0,x)**2+m.borde[3]*Math.min(0,x)**2;return{p,n:[x,y],w}});
  const S=O.map(({p,n,w})=>[...Array(SEC)].map((_,j)=>{const[a,b]=redondo(j*-L);const r=w/2+a*w/2;return frente(m,L*(m.cx+p[0]+n[0]*r),m.cy+p[1]+n[1]*r,b*m.fondo/2)}));A.tubo(S,1);
  // lente: anillos del centro al borde, con su propia comba
  const b=V.v.length/7,K=7;for(let r=0;r<=K;r++)O.forEach(({p,n,w})=>{const f=r/K,x=(p[0]+n[0]*w*.3)*f,y=(p[1]+n[1]*w*.3)*f,q=frente(m,L*(m.cx+x),m.cy+y,.1-.1*f*f);V.v.push(...q,...uni([L*(m.cx+x)/m.R+x*L*.05,y*.05+.12,1]),p[1]*f)});
  for(let r=0;r<K;r++)for(let i=0;i<N;i++){const a=b+r*N+i,d=b+r*N+(i+1)%N;V.i.push(a,d,a+N,d,d+N,a+N)}
  // bisagra y pata: sale del borde, va derecho a la oreja y ahí baja
  const X=Math.max(...O.map(o=>o.p[0]+o.n[0]*o.w)),t=m.pata,h=frente(m,L*(m.cx+X-.08),m.cy+t.y,0),o=[L*8.15,h[1]-.5,-4.2],P=[],W=[],H=[],g=[h[0]+L*.22,h[1],h[2]-.35];
  camino(B,[h,[h[0]+L*.12,h[1],h[2]-.06],g],[t.g*1.25,t.g*1.3,t.g*1.2],[t.al*1.05,t.al*1.05,t.al]);
  for(let i=0;i<=22;i++){const u=i/22;P.push([g[0]+(o[0]-g[0])*Math.min(1,u*1.1)**.8,g[1]+(o[1]-g[1])*u,g[2]+(o[2]-g[2])*u]);W.push(t.g);H.push(t.al*(1-.25*u*(t.punta||.4)))}
  for(let i=1;i<=8;i++){const u=i/8;P.push([o[0]-L*.5*u,o[1]-3.2*u**1.5,o[2]-2.6*u]);W.push(t.g*1.1);H.push(t.al*.85)}camino(A,P,W,H);
  if(m.naricera){const z=new Malla(),q=frente(m,L*.98,m.cy+.05,-.55),S=[];for(let i=0;i<=8;i++){const a=i/8*Math.PI;S.push([...Array(SEC)].map((_,j)=>{const e=j/SEC*2*Math.PI;return[q[0]+Math.cos(e)*Math.sin(a)*.1-L*Math.cos(a)*-.12,q[1]+Math.cos(a)*-.5,q[2]+Math.sin(e)*Math.sin(a)*.22]}))}z.tubo(S,0);(m.nari=m.nari||new Malla()).tubo(S,0);
   const r=O.reduce((a,k)=>{const d=Math.hypot(k.p[0]+2.3,k.p[1]-.2);return d<a[0]?[d,k]:a},[9,0])[1],s=frente(m,L*(m.cx+r.p[0]),m.cy+r.p[1],-.05);camino(B,[s,[(s[0]+q[0])/2-L*.12,s[1]+.1,q[2]-.1],[q[0]+L*.02,q[1]+.05,q[2]]],.06,.06)}}
 // puentes: unen los dos lentes por el lado de la nariz
 for(const p of[m.puente,m.puente2])if(p){const e=C.map((q,i)=>[q,i]).filter(([q])=>q[0]<0).reduce((a,[q])=>Math.abs(q[1]-p.y)<Math.abs(a[1]-p.y)?q:a),x=m.cx+e[0]-m.borde[3]*.35,P=[];for(let i=0;i<=14;i++){const u=i/7-1;P.push(frente(m,u*x,m.cy+p.y+p.arco*(1-u*u),.06*(1-u*u)))}camino(m.mat2?B:A,P,p.g*.9,p.g)}
 return{a:A,b:m.mat2?B:null,n:m.nari,v:V,m}}
// ---------- sombreadores ----------
const PROY=`uniform mat4 M;uniform vec4 F;uniform vec2 K;vec4 pon(vec3 p,out vec3 c){c=(M*vec4(p,1.)).xyz;vec2 n=c.xy*K.y/-c.z;n=vec2(F.x*n.x-F.y*n.y,F.y*n.x+F.x*n.y)+F.zw;return vec4(n.x/K.x*-c.z,n.y*-c.z,-c.z*1.05128-10.2564,-c.z);}`,
 LUZ=`uniform vec3 amb;vec3 cielo(vec3 r,float g){float y=r.y*.5+.5;vec3 c=mix(vec3(.10,.095,.09),vec3(.62,.64,.68),smoothstep(.2,.95,y));float s=mix(.03,.45,g);vec2 a=abs(r.xy-vec2(-.42,.5))-vec2(.2,.26),b=abs(r.xy-vec2(.55,.3))-vec2(.1,.34);c+=3.2*(1.-smoothstep(0.,s,max(a.x,a.y)))*step(0.,r.z)*(1.-.6*g)+1.5*(1.-smoothstep(0.,s,max(b.x,b.y)))*step(0.,r.z)*(1.-.6*g);return c*amb;}vec3 tono(vec3 c){return pow(c/(1.+c*.35),vec3(1./2.2));}`,
 SH={
 foto:[`in vec2 p;out vec2 u;void main(){u=p*.5+.5;gl_Position=vec4(p,0.,1.);}`,`in vec2 u;uniform sampler2D t;out vec4 o;void main(){o=vec4(texture(t,vec2(u.x,1.-u.y)).rgb,1.);}`],
 cara:[`in vec3 p;in vec2 q;uniform vec2 hundir;${PROY}void main(){vec3 c;vec4 g=pon(p,c);if(q.x>-5.)g.xy=q*g.w;g.z+=hundir.x*10.2564/g.w;gl_Position=g;}`,`uniform vec4 col;out vec4 o;void main(){o=col;}`],
 gafa:[`in vec3 p;in vec3 n;in float s;out vec3 P,N,L;out float S;uniform vec3 mueve;${PROY}void main(){L=p;vec3 c;gl_Position=pon(p+mueve,c);P=c;N=mat3(M)*n;S=s;}`,
 `in vec3 P,N,L;in float S;out vec4 o;uniform vec3 c1,c2;uniform vec4 q;uniform float sombra,fin;${LUZ}
 float h3(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}float ru(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
 void main(){float f=fin>0.?smoothstep(-4.1,-2.3,L.z):1.;if(sombra>0.){o=vec4(sombra*smoothstep(-2.5,1.5,L.z),0.,0.,1.);return;}
 vec3 n=normalize(N),v=normalize(-P);if(dot(n,v)<0.)n=-n;vec3 b=c1;if(q.z>0.){float k=ru(L*vec3(1.5,2.2,1.5)+4.)*.65+ru(L*4.3)*.35;b=mix(c2,c1*1.5,smoothstep(.42,.66,k));b=mix(b,vec3(.55,.24,.06),smoothstep(.68,.82,k)*.8);}
 float fr=pow(1.-max(dot(n,v),0.),5.);vec3 r=cielo(reflect(-v,n),q.y),d=(vec3(.42,.43,.45)+.75*max(dot(n,normalize(vec3(-.35,.75,.6))),0.))*amb;vec3 c=q.x>.5?mix(b*(r*1.25+.12*amb),r,fr*.5):b*d*(1.-.5*q.x)+r*mix(mix(.045,.3,q.x),1.,fr)*(1.-.5*q.y);float a=q.w;if(a<1.){float h=pow(1.-max(dot(n,v),0.),1.6);a=mix(a,.8,h);c=mix(c,b*b*amb*.55+r*.12,h*.75)+r*.06;}a*=f;o=vec4(tono(c)*a,a);}`],
 vidrio:[0,`in vec3 P,N,L;in float S;out vec4 o;uniform vec3 c1;uniform vec4 q;uniform float sombra;${LUZ}
 void main(){float a=mix(q.y,q.x,smoothstep(-1.6,1.5,S));if(sombra>0.){o=vec4(sombra*a*.55,0.,0.,1.);return;}vec3 n=normalize(N),v=normalize(-P);if(dot(n,v)<0.)n=-n;float nv=max(dot(n,v),0.),fr=.04+.96*pow(1.-nv,5.);vec3 r=cielo(reflect(-v,n),.5)*(q.x>.5?.42:.8);vec3 c=c1*amb*.8;float k=fr*.9;if(q.z>0.){float t=S*.28+nv*.6+L.x*.06;vec3 e=mix(vec3(.95,.22,.05),vec3(.78,.04,.22),smoothstep(.2,.75,t));e=mix(e,vec3(.35,.05,.42),smoothstep(.85,1.15,t));c=e*(.5+.3*min(r,vec3(1.6)))*amb;k=.04;}else k+=a*.015;vec3 l=c*a+r*k;o=vec4(tono(l)*clamp(a+k*.5,0.,1.),clamp(a+k*.25,0.,1.));}`],
 borra:[`in vec2 p;out vec2 u;void main(){u=p*.5+.5;gl_Position=vec4(p,0.,1.);}`,`in vec2 u;uniform sampler2D t;uniform vec2 d;out vec4 o;void main(){vec4 a=vec4(0.);float w=0.;for(int i=-6;i<=6;i++){float g=exp(-float(i*i)/14.);a+=texture(t,u+d*float(i))*g;w+=g;}o=a/w;}`],
 sombra:[`in vec2 p;out vec2 u;void main(){u=p*.5+.5;gl_Position=vec4(p,0.,1.);}`,`in vec2 u;uniform sampler2D t;uniform float f;out vec4 o;void main(){vec4 a=texture(t,u);o=vec4(.05,.02,.015,1.)*clamp(a.r*smoothstep(.35,.95,a.g)*f,0.,.6);}`]};SH.vidrio[0]=SH.gafa[0];
async function crear(cv,op={}){
 const gl=cv.getContext('webgl2',{antialias:true,alpha:true,premultipliedAlpha:true,preserveDrawingBuffer:true});if(!gl)throw Error('Esta pantalla no tiene aceleración gráfica (WebGL2)');
 const car=op.cara||await(await fetch((op.base||'')+'cara.json')).json(),detecta=op.detecta;
 const pr={};for(const k in SH){const p=gl.createProgram();SH[k].forEach((s,i)=>{const h=gl.createShader(i?gl.FRAGMENT_SHADER:gl.VERTEX_SHADER);gl.shaderSource(h,'#version 300 es\nprecision highp float;\n'+s);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))throw Error(k+': '+gl.getShaderInfoLog(h));gl.attachShader(p,h)});['p','n','s','q'].forEach((a,i)=>gl.bindAttribLocation(p,[0,1,2,3][i],a));gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(k+': '+gl.getProgramInfoLog(p));const u={};pr[k]={p,u:n=>u[n]??(u[n]=gl.getUniformLocation(p,n))}}
 const buf=(d,t=gl.ARRAY_BUFFER)=>{const b=gl.createBuffer();gl.bindBuffer(t,b);gl.bufferData(t,d,gl.STATIC_DRAW);return b},sub3=(v,i,n,s,o)=>{gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,n,gl.FLOAT,false,s,o)};
 const cuad=gl.createVertexArray();gl.bindVertexArray(cuad);buf(new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]));sub3(0,0,2,0,0);
 // la cara tapa lo que queda detrás: la malla real más una falda hacia la nuca
 const nP=car.p.length/3,pos=[...car.p],ix=[...car.t];OVA.forEach(i=>pos.push(car.p[i*3]*.985,car.p[i*3+1],car.p[i*3+2]-9));OVA.forEach((a,i)=>{const b=OVA[(i+1)%36],c=nP+i,d=nP+(i+1)%36;ix.push(a,b,c,b,d,c)});
 const vC=gl.createVertexArray();gl.bindVertexArray(vC);buf(new Float32Array(pos));sub3(0,0,3,0,0);const pan=new Float32Array(pos.length/3*2).fill(-9),bP=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,bP);gl.bufferData(gl.ARRAY_BUFFER,pan,gl.DYNAMIC_DRAW);sub3(0,3,2,0,0);buf(new Uint16Array(ix),gl.ELEMENT_ARRAY_BUFFER);
 const sube=M=>{if(!M)return null;const v=gl.createVertexArray();gl.bindVertexArray(v);buf(new Float32Array(M.v));sub3(0,0,3,28,0);sub3(0,1,3,28,12);sub3(0,2,1,28,24);buf(new Uint32Array(M.i),gl.ELEMENT_ARRAY_BUFFER);return{v,n:M.i.length}};
 const GA={},trae=id=>{if(!GA[id]){const m=window.MONTURAS.find(m=>m.id==id);if(!m)throw Error('no existe la montura '+id);const g=arma({...m});GA[id]={a:sube(g.a),b:sube(g.b),n:sube(g.n),v:sube(g.v),m}}return GA[id]};
 const tx=gl.createTexture();const lisa=t=>{gl.bindTexture(gl.TEXTURE_2D,t);for(const[a,b]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,a,b)};lisa(tx);
 let tS=[],wS=0,hS=0;const sombras=()=>{const w=Math.max(8,cv.width>>2),h=Math.max(8,cv.height>>2);if(w==wS&&h==hS)return;wS=w;hS=h;tS.forEach(s=>{gl.deleteTexture(s.t);gl.deleteFramebuffer(s.f)});tS=[0,1].map(()=>{const t=gl.createTexture();lisa(t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,null);const f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);return{t,f}})};
 const f=1/Math.tan(AL/2);let act='',E=null,amb=[1,1,1];
 const usa=(k,e)=>{const p=pr[k];gl.useProgram(p.p);if(e){gl.uniformMatrix4fv(p.u('M'),false,e.m);gl.uniform4fv(p.u('F'),e.f);gl.uniform2f(p.u('K'),cv.width/cv.height,f)}return p};
 const pinta=o=>{gl.bindVertexArray(o.v);gl.drawElements(gl.TRIANGLES,o.n,gl.UNSIGNED_INT,0)};
 const mate=(p,m,fin=1)=>{gl.uniform3fv(p.u('c1'),hex(m.c));gl.uniform3fv(p.u('c2'),hex(m.c2||m.c));gl.uniform4f(p.u('q'),m.metal||0,m.rug,m.patron||0,m.a||1);gl.uniform3fv(p.u('amb'),amb);gl.uniform1f(p.u('fin'),fin);gl.uniform1f(p.u('sombra'),0);gl.uniform3f(p.u('mueve'),0,0,0)};
 function gafas(g,e,fin){const m=g.m;gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);let p=usa('gafa',e);
  const solido=(o,q)=>{if(!o)return;mate(p,q,fin);if(q.a<1){gl.colorMask(false,false,false,false);pinta(o);gl.colorMask(true,true,true,true);gl.depthFunc(gl.LEQUAL);pinta(o);gl.depthFunc(gl.LESS)}else pinta(o)};
  solido(g.a,m.mat);solido(g.b,m.mat2);solido(g.n,{c:'#f2e6d8',metal:0,rug:.15,a:.4});
  p=usa('vidrio',e);const v=m.vidrio;gl.uniform3fv(p.u('c1'),hex(v.c));gl.uniform4f(p.u('q'),v.a,v.a2??v.a,v.espejo||0,0);gl.uniform3fv(p.u('amb'),amb);gl.uniform1f(p.u('sombra'),0);gl.uniform3f(p.u('mueve'),0,0,0);gl.depthMask(false);pinta(g.v);gl.depthMask(true)}
 function sombrea(g,e){sombras();gl.bindFramebuffer(gl.FRAMEBUFFER,tS[0].f);gl.viewport(0,0,wS,hS);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.disable(gl.DEPTH_TEST);gl.enable(gl.BLEND);gl.blendEquation(gl.MAX);gl.blendFunc(gl.ONE,gl.ONE);
  let p=usa('cara',e);gl.uniform2f(p.u('hundir'),0,0);gl.uniform4f(p.u('col'),0,1,0,1);gl.bindVertexArray(vC);gl.drawElements(gl.TRIANGLES,car.t.length,gl.UNSIGNED_SHORT,0);
  for(const[k,os,s]of[['gafa',[g.a,g.b],1],['vidrio',[g.v],g.m.sol?1:.05]]){p=usa(k,e);if(k=='vidrio')gl.uniform4f(p.u('q'),g.m.vidrio.a,g.m.vidrio.a2??g.m.vidrio.a,0,0);gl.uniform1f(p.u('sombra'),s);gl.uniform3f(p.u('mueve'),.12,-.42,-1.1);os.forEach(o=>o&&pinta(o))}
  gl.blendEquation(gl.FUNC_ADD);gl.disable(gl.BLEND);gl.bindVertexArray(cuad);gl.activeTexture(gl.TEXTURE0);
  [[0,1,1.1/wS,0],[1,0,0,1.1/hS]].forEach(([a,b,x,y])=>{gl.bindFramebuffer(gl.FRAMEBUFFER,tS[b].f);const p=usa('borra');gl.bindTexture(gl.TEXTURE_2D,tS[a].t);gl.uniform2f(p.u('d'),x,y);gl.drawArrays(gl.TRIANGLES,0,6)});
  gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,cv.width,cv.height);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);p=usa('sombra');gl.bindTexture(gl.TEXTURE_2D,tS[0].t);gl.uniform1f(p.u('f'),.62);gl.drawArrays(gl.TRIANGLES,0,6);gl.enable(gl.DEPTH_TEST)}
 // dibuja un cuadro: la imagen, la sombra y la montura
 function dibuja(id=act){gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,cv.width,cv.height);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);if(!hayFoto)return;gl.disable(gl.DEPTH_TEST);gl.disable(gl.BLEND);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,tx);usa('foto');gl.bindVertexArray(cuad);gl.drawArrays(gl.TRIANGLES,0,6);gl.enable(gl.DEPTH_TEST);if(!E||!id)return;const g=trae(id);
  gl.bindBuffer(gl.ARRAY_BUFFER,bP);gl.bufferSubData(gl.ARRAY_BUFFER,0,pan);sombrea(g,E);
  const p=usa('cara',E);gl.uniform2f(p.u('hundir'),1.1,0);gl.uniform4f(p.u('col'),0,0,0,0);gl.colorMask(false,false,false,false);gl.bindVertexArray(vC);gl.drawElements(gl.TRIANGLES,ix.length,gl.UNSIGNED_SHORT,0);gl.colorMask(true,true,true,true);gafas(g,E,1)}
 // ---------- de los puntos de la cara a la posición de la montura ----------
 let hayFoto=0,fP=null,fM=null,tA=0;
 const suave=(n,cm,be)=>{let x=null,d=null;return(v,dt)=>{if(!x||dt>.4){x=Float64Array.from(v);d=new Float64Array(n);return x}const a=c=>{const r=2*Math.PI*c*dt;return r/(r+1)},ad=a(1.2);for(let i=0;i<n;i++){const k=(v[i]-x[i])/dt;d[i]+=ad*(k-d[i]);x[i]+=a(cm+be*Math.abs(d[i]))*(v[i]-x[i])}return x}};
 function ubica(r,quieto){if(!r||!r.p){E=null;fP=fM=null;return}const t=performance.now()/1000,dt=Math.max(.004,t-tA);tA=t;if(!fP||quieto){fP=suave(r.p.length,1.6,28);fM=suave(16,1.4,.35)}const p=fP(r.p,dt),m=Float32Array.from(fM(r.m,dt)),as=cv.width/cv.height;
  for(let i=0;i<nP;i++){pan[i*2]=p[i*2]*2-1;pan[i*2+1]=1-p[i*2+1]*2}
  // ajuste fino: encaja la cara promedio con la cara real (giro, tamaño y sitio), con más peso en el puente
  let W=0,ax=0,ay=0,bx=0,by=0;const Q=ANC.map(([i,w])=>{const c=[0,1,2].map(e=>m[e]*car.p[i*3]+m[4+e]*car.p[i*3+1]+m[8+e]*car.p[i*3+2]+m[12+e]),a=[c[0]*f/-c[2],c[1]*f/-c[2]],b=[pan[i*2]*as,pan[i*2+1]];W+=w;ax+=w*a[0];ay+=w*a[1];bx+=w*b[0];by+=w*b[1];return[a,b,w]});ax/=W;ay/=W;bx/=W;by/=W;let s=0,c=0,d=0;Q.forEach(([a,b,w])=>{const x=a[0]-ax,y=a[1]-ay,u=b[0]-bx,v=b[1]-by;c+=w*(x*u+y*v);s+=w*(x*v-y*u);d+=w*(x*x+y*y)});c/=d;s/=d;E={m,f:[c,s,bx-(c*ax-s*ay),by-(s*ax+c*ay)],e:Math.hypot(c,s)}}
 // ---------- cámara ----------
 const cu=document.createElement('canvas'),cx=cu.getContext('2d',{willReadFrequently:true});let vi=null,corre=0,flu=null;const api={fps:0,ms:0,hay:()=>!!E,enfoque:op.enfoque||1};
 const cuadro=(s,w,h)=>{const as=cv.width/cv.height;let a=w,b=w/as;if(b>h){b=h;a=h*as}a/=api.enfoque;b/=api.enfoque;const x=(w-a)/2,y=(h-b)*(op.alto??.5);cx.drawImage(s,x,y,a,b,0,0,cu.width,cu.height)};
 async function paso(s,w,h,foto){const yo=corre;if(cu.width!=(cv.width/ (op.baja||2)|0)){cu.width=cv.width/(op.baja||2)|0;cu.height=cv.height/(op.baja||2)|0}
  const g=grande;if(g.width!=cv.width||g.height!=cv.height){g.width=cv.width;g.height=cv.height}cuadro(s,w,h);const as=cv.width/cv.height;let a=w,b=w/as;if(b>h){b=h;a=h*as}a/=api.enfoque;b/=api.enfoque;gx.drawImage(s,(w-a)/2,(h-b)*(op.alto??.5),a,b,0,0,g.width,g.height);
  const sube=()=>{gl.bindTexture(gl.TEXTURE_2D,tx);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,g);hayFoto=1};
  // con la cámara, el video sigue a su ritmo y la cara se busca aparte: la montura toma la última posición encontrada
  if(!foto){sube();if(!mira){mira=1;const t=performance.now(),d=cx.getImageData(0,0,cu.width,cu.height);detecta(d,0,cu).then(r=>{api.ms=performance.now()-t;if(yo!=corre)return;luz(d,r);ubica(r,0);visto=!!r.p},e=>{if(yo==corre)(op.alError||console.error)(e)}).finally(()=>{mira=0})}dibuja();return visto}
  const t=performance.now(),d=cx.getImageData(0,0,cu.width,cu.height),r=await detecta(d,foto,cu);api.ms=performance.now()-t;if(yo!=corre)return false;luz(d,r);sube();ubica(r,foto);dibuja();return!!r.p}
 let mira=0,visto=false;
 // lienzo sin aceleración: en algunas pantallas Android la copia acelerada a la gráfica llega a medias
 const grande=document.createElement('canvas'),gx=grande.getContext('2d',{willReadFrequently:true});
 // la montura toma la luz que le está cayendo a la cara
 function luz(d,r){if(!r.p)return;let s=[0,0,0],n=0;for(const i of[10,151,50,280,205,425,199]){const x=r.p[i*2]*d.width|0,y=r.p[i*2+1]*d.height|0;if(x<0||y<0||x>=d.width||y>=d.height)continue;const k=(y*d.width+x)*4;for(let e=0;e<3;e++)s[e]+=(d.data[k+e]/255)**2.2;n++}if(!n)return;const l=(s[0]*.3+s[1]*.59+s[2]*.11)/n,q=Math.min(1.5,Math.max(.18,l/.28)),c=[s[0]/.46,s[1]/.28,s[2]/.2].map(v=>v/n),z=(c[0]+c[1]+c[2])/3||1;amb=amb.map((v,e)=>v+(q*(1+.5*(c[e]/z-1))-v)*(hayFoto?.15:1))}
 api.montura=id=>{if(id)trae(id);act=id;if(!flu)dibuja()};api.actual=()=>act;
 api.foto=async i=>{api.parar();E=null;return paso(i,i.naturalWidth||i.width,i.naturalHeight||i.height,1)};
 api.camara=async(q={})=>{api.parar();const yo=++corre;flu=await navigator.mediaDevices.getUserMedia({audio:false,video:{facingMode:'user',width:{ideal:1280},height:{ideal:720},...q}});if(yo!=corre){flu.getTracks().forEach(t=>t.stop());return false}vi=document.createElement('video');vi.muted=true;vi.playsInline=true;vi.srcObject=flu;await vi.play();let n=0,t0=performance.now();
  const sigue=async()=>{while(corre==yo){try{if(vi.videoWidth)await paso(vi,vi.videoWidth,vi.videoHeight)}catch(e){if(corre==yo)(op.alError||console.error)(e);await new Promise(r=>setTimeout(r,400))}if(corre!=yo)return;n++;const t=performance.now();if(t-t0>1000){api.fps=n*1000/(t-t0);n=0;t0=t}await new Promise(r=>vi.requestVideoFrameCallback?vi.requestVideoFrameCallback(r):requestAnimationFrame(r))}};sigue();return true};
 api.parar=()=>{corre++;flu&&flu.getTracks().forEach(t=>t.stop());flu=vi=null};
 api.borra=()=>{api.parar();hayFoto=0;E=null;fP=fM=null;grande.width=cu.width=1;gl.bindTexture(gl.TEXTURE_2D,tx);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,null);dibuja()};
 // la misma cara con varias monturas, para decidir viéndose
 api.varias=L=>{const a=L.map(id=>{dibuja(id);const c=document.createElement('canvas');c.width=cv.width/2|0;c.height=cv.height/2|0;c.getContext('2d').drawImage(cv,0,0,c.width,c.height);return c});dibuja();return a};
 // retrato de la montura sola, para la vitrina
 api.retrato=(id,w=520,h=260,giro=-.42)=>{const W=cv.width,H=cv.height,a0=amb,hf=hayFoto;cv.width=w;cv.height=h;amb=[1.05,1.05,1.05];gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,w,h);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.enable(gl.DEPTH_TEST);const c=Math.cos(giro),s=Math.sin(giro),k=.12,ck=Math.cos(k),sk=Math.sin(k);const M=[c,sk*s,-ck*s,0,0,ck,sk,0,s,-sk*c,ck*c,0,-s*2.4,-2.1,-19.5,1];gafas(trae(id),{m:new Float32Array(M),f:[1.95,0,0,0]},0);const o=document.createElement('canvas');o.width=w;o.height=h;o.getContext('2d').drawImage(cv,0,0);cv.width=W;cv.height=H;amb=a0;dibuja();return o};
 api.datos=()=>E;return api}
// ojos: en esta Mac contesta cara.py; en las pantallas lo hará el mismo motor dentro de la app
const enMac=(u='/cara')=>async(d,foto,c)=>{const j=c&&await new Promise(r=>c.toBlob(r,'image/jpeg',.88)),r=await fetch(j?`${u}${foto?'?foto=1':''}`:`${u}?w=${d.width}&h=${d.height}${foto?'&foto=1':''}`,{method:'POST',headers:j?{'content-type':'image/jpeg'}:{},body:j||d.data});if(!r.ok)throw Error('el motor de la cara no respondió');return r.json()};
// en las pantallas: el motor web oficial de Google (MediaPipe, Apache-2.0), sin internet, desde la carpeta mp/
// en las pantallas: el mismo motor, pero en un hilo aparte (mp/ojo.js); si el equipo no deja abrir el hilo, corre aquí mismo
const enWeb=(base='mp/',dl0)=>{const B=new URL(base,location.href).href;let w=null,ok=null,id=0,dl=dl0||(new URLSearchParams(location.search).get('motor')=='cpu'?'CPU':'GPU'),aqui=null;const E={};
 const arranca=()=>ok=ok||new Promise(res=>{try{w=new Worker(B+'ojo.js')}catch(e){return res(false)}const no=()=>{w&&w.terminate();w=null;res(false)};const t=setTimeout(no,60000);
  w.onerror=e=>{clearTimeout(t);no()};w.onmessage=({data:d})=>{if(d.listo||d.fallo){clearTimeout(t);if(d.fallo)return no();dl=d.dl;w.onerror=null;w.onmessage=({data:d})=>{const f=E[d.id];if(!f)return;delete E[d.id];if(d.dl&&d.dl!=dl){dl=d.dl;console.log('motor de la cara: uso el procesador')}d.err?f[1](Error(d.err)):f[0](d.r)};return res(true)}};w.postMessage({abre:B,dl})});
 const det=async(d,foto,c)=>{if(!await arranca()){aqui=aqui||enHilo(base,dl);return aqui(d,foto,c)}const im=await createImageBitmap(c),n=++id;return new Promise((a,b)=>{E[n]=[a,b];w.postMessage({id:n,im,modo:foto?'IMAGE':'VIDEO'},[im])})};
 det.prepara=()=>arranca();det.motor=()=>aqui?aqui.motor():dl;det.hilo=()=>!aqui&&!!w;return det};
const enHilo=(base='mp/',dl=new URLSearchParams(location.search).get('motor')=='cpu'?'CPU':'GPU')=>{const B=new URL(base,location.href).href;let mod=null,K={},t0=0,ciego=0;
 const abre=async(modo,d)=>{mod=mod||await import(B+'vision_bundle.mjs');const{FilesetResolver:R,FaceLandmarker:L}=mod,f=await R.forVisionTasks(B.replace(/\/$/,''));return L.createFromOptions(f,{baseOptions:{modelAssetPath:B+'face_landmarker.task',delegate:d},runningMode:modo,numFaces:modo=='IMAGE'?3:1,outputFacialTransformationMatrixes:true})};
 // algunas pantallas aceptan la tarjeta gráfica pero no ven nada con ella: si el procesador sí ve una cara donde la gráfica no, se queda con el procesador
 const uno=async(modo,d)=>{const k=modo+d;if(!K[k])K[k]=abre(modo,d).catch(e=>{if(d=='CPU')throw e;dl='CPU';return uno(modo,'CPU')});return K[k]};
 const corre=(l,modo,im)=>modo=='IMAGE'?l.detect(im):l.detectForVideo(im,t0=Math.max(t0+1,performance.now()));
 const det=async(d,foto,c)=>{const modo=foto?'IMAGE':'VIDEO',im=await createImageBitmap(c);try{let r=corre(await uno(modo,dl),modo,im);
  if(!r.faceLandmarks.length&&dl=='GPU'&&(foto||++ciego%20==1)){const q=corre(await uno(modo,'CPU'),modo,im);if(q.faceLandmarks.length){dl='CPU';r=q;console.log('motor de la cara: uso el procesador')}}
  if(!r.faceLandmarks.length)return{};const k=r.faceLandmarks.map((L,i)=>[Math.max(...L.map(p=>p.x))-Math.min(...L.map(p=>p.x)),i]).sort((a,b)=>b[0]-a[0])[0][1],L=r.faceLandmarks[k],p=new Array(L.length*2);L.forEach((q,i)=>{p[i*2]=q.x;p[i*2+1]=q.y});return{p,m:[...r.facialTransformationMatrixes[k].data],n:r.faceLandmarks.length}}finally{im.close()}};
 det.prepara=()=>uno('VIDEO',dl);det.motor=()=>dl;return det};
window.PROBADOR={crear,enMac,enWeb,arma}})();
