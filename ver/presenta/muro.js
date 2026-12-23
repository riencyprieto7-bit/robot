// La pared de fichas que hay detrás del robot. Va en <canvas id=muro> (ocupa todo #tv). Medidas en píxeles de #tv, desde arriba a la izquierda.
//   MURO.color(base,reverso)  cambia los colores: las fichas se voltean en ola, una por una (no hay fundido)
//   MURO.corte(x|null,y)      x de 0 a 1: a la izquierda base, a la derecha reverso. y (px, opcional): altura del dedo, para que la cortina se arquee
//   MURO.ola(x,y,fuerza=1)    ola de relieve desde ese punto (píxeles de #tv, o fracción si los dos son 1 o menos); si se acaba de pedir un color, la volteada nace ahí
//   MURO.ficha([{id,x,y,w,h,color}])  fichas grandes que caen en la pared (color por defecto: hueso). [] las quita. Avisa «ficha {id}» al quedar puesta
//   MURO.calidad(0|1|2)       0 completa · 1 la mitad de fichas · 2 además quieta mientras nada pasa
// Extras: MURO.malla() → {w,h,cols,filas} · MURO.gl (false = respaldo CSS) · MURO.ms() trabajo medio por cuadro
const MURO=(()=>{
const doc=document,TV=doc.getElementById('tv')||doc.body;let cv=doc.getElementById('muro');
if(!cv){cv=doc.createElement('canvas');cv.id='muro';TV.prepend(cv)}
{const s=doc.createElement('style');s.textContent='#muro,.murocss{position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none}.murocss{background:var(--a);transition:background-color .35s;overflow:hidden}.murocss i{position:absolute;inset:0;background:var(--b);transition:background-color .35s;clip-path:inset(0 0 0 var(--x))}.murocss u{position:absolute;inset:0;background:repeating-linear-gradient(90deg,rgba(0,0,0,.3) 0 2px,transparent 2px var(--w)),repeating-linear-gradient(0deg,rgba(0,0,0,.3) 0 2px,transparent 2px var(--w))}.murocss b{position:absolute;border-radius:6px;box-shadow:8px 14px 34px rgba(0,0,0,.5);transition:transform .38s cubic-bezier(.2,.8,.2,1),opacity .2s}';doc.head.prepend(s)}
const QUIETO=()=>matchMedia('(prefers-reduced-motion: reduce)').matches,ahora=()=>performance.now()/1000,hx=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16)/255);
const seis=s=>{s=String(s||'').trim();return/^#[0-9a-f]{3}$/i.test(s)?'#'+[...s.slice(1)].map(c=>c+c).join(''):/^#[0-9a-f]{6}$/i.test(s)?s:'#26282B'};
let W=1080,H=1920,CO=24,FI=43,cal=0,base='#26282B',rev='#C23A2C',X=null,XY=null,vX=0,xAnt=null,olas=[],oUlt=null,colT=-9,vivo=0,FG=[],gl=null,css=null,ant=0,gasto=0,gN=0;
// ---- estado de cada ficha: color de adelante, color de atrás y cuánto va volteada. Cada una se voltea sola, con su propio tiempo: de ahí sale la inercia
let N=0,fr,at,gi,di,az,ll,dat;const pal=['#26282B'],usoP=[0],idx=c=>{let i=pal.indexOf(c);if(i<0){if(pal.length<32)i=pal.push(c)-1;else{const u=new Set([...fr,...at]);i=pal.findIndex((_,k)=>!u.has(k));if(i<0)i=0;pal[i]=c}}usoP[i]=1;return i};
function malla(){const c=cal?72:45;CO=Math.max(6,Math.round(W/c));FI=Math.max(6,Math.ceil(H/(W/CO)));N=CO*FI;const b=idx(base);fr=new Uint8Array(N).fill(b);at=new Uint8Array(N).fill(b);gi=new Float32Array(N);di=new Int8Array(N).fill(1);az=Float32Array.from({length:N},(_,i)=>{const s=Math.sin(i*127.1+(i/CO|0)*311.7)*43758.5453;return s-Math.floor(s)});ll=new Float32Array(N);dat=new Uint8Array(N*4);if(X!=null)for(let i=0;i<N;i++)fr[i]=at[i]=(i%CO+.5)/CO<X?idx(base):idx(rev);if(gl)gl.bindTexture(gl.TEXTURE_2D,tx),gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,CO,FI,0,gl.RGBA,gl.UNSIGNED_BYTE,dat);if(css)css.style.setProperty('--w',W/CO+'px')}
const despierta=(s=1)=>{vivo=Math.max(vivo,ahora()+s)};
// de dónde nace la volteada de color
function siembra(x,y){const t=ahora(),c=W/CO,v=QUIETO()?1e9:W>H?3000:3400;for(let i=0;i<N;i++)ll[i]=t+Math.hypot((i%CO+.5)*c-x,((i/CO|0)+.5)*c-y)/v+az[i]*.05;despierta(2)}
function color(b,r){b=seis(b||base);r=seis(r||rev);const cambia=b.toLowerCase()!=base.toLowerCase();base=b;rev=r;idx(b);idx(r);if(css){css.style.setProperty('--a',b);css.style.setProperty('--b',r)}if(X==null&&cambia){colT=ahora();const o=oUlt&&colT-oUlt.t<.4?oUlt:{x:W/2,y:H*.4};siembra(o.x,o.y)}despierta()}
function corte(v,y){if(v==null){if(X!=null){X=null;xAnt=null;ll.fill(0)}}else{X=Math.max(0,Math.min(1,+v||0));XY=y??null}if(css)css.style.setProperty('--x',X==null?'100%':X*100+'%');despierta()}
function ola(x,y,f=1){if(x<=1&&y<=1&&(x||y)){x*=W;y*=H}const t=ahora();oUlt={x,y,t,f};if(t-colT<.12)siembra(x,y);if(!QUIETO()){olas.push(oUlt);if(olas.length>4)olas.shift()}despierta(1.6)}
function ficha(l=[]){const t=ahora();FG.forEach(f=>{if(!l.some(n=>n.id==f.id)&&!f.sale)f.sale=t});l.forEach((n,i)=>{const v=FG.find(f=>f.id==n.id&&!f.sale),d={x:+n.x,y:+n.y,w:+n.w,h:+n.h,color:seis(n.color||'#ECEEEA')};if(v)Object.assign(v,{m:d});else FG.push({id:n.id,m:d,...d,entra:t+(QUIETO()?0:i*.07),k:0})});despierta(2);if(css)cssFichas()}
// ---- respaldo sin WebGL2: dos colores, juntas dibujadas y fichas como cajas
function aCss(){gl=null;if(css)return;css=doc.createElement('div');css.className='murocss';css.innerHTML='<i></i><u></u>';cv.before(css);cv.style.display='none';color(base,rev);corte(X);css.style.setProperty('--w',W/CO+'px')}
function cssFichas(){for(const f of FG){let b=f.el;if(!b){b=f.el=doc.createElement('b');b.style.cssText='opacity:0;transform:scale(1.25)';css.append(b)}Object.assign(b.style,{left:f.m.x+'px',top:f.m.y+'px',width:f.m.w+'px',height:f.m.h+'px',background:f.m.color});requestAnimationFrame(()=>{b.style.opacity=f.sale?0:1;b.style.transform=f.sale?'scale(.8)':'none'});if(f.sale)setTimeout(()=>b.remove(),260);else if(!f.puesta){f.puesta=1;setTimeout(()=>typeof avisa=='function'&&avisa('ficha',{id:f.id}),380)}}FG=FG.filter(f=>!f.sale)}
// ---- WebGL2
let pr,pf,tx,U={},UF={};
const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,'#version 300 es\n'+s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(o));return o};
const prog=(v,f,u)=>{const p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,v));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,f));gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));return[p,Object.fromEntries(u.map(n=>[n,gl.getUniformLocation(p,n)]))]};
function abre(){gl=window.SIN_GL?null:cv.getContext('webgl2',{antialias:false,alpha:false,powerPreference:'low-power'});if(!gl)return aCss();
 [pr,U]=prog(`uniform sampler2D A;uniform ivec2 C;uniform vec2 M;uniform vec3 P[32];uniform vec4 B;out vec2 u;out float px;flat out vec3 c;flat out vec3 c2;flat out vec4 v;
const vec2 Q[6]=vec2[6](vec2(0,0),vec2(1,0),vec2(0,1),vec2(0,1),vec2(1,0),vec2(1,1));
void main(){int i=gl_InstanceID;ivec2 q=ivec2(i%C.x,i/C.x);vec4 a=texelFetch(A,q,0);float z=a.r,co=cos(a.g*3.14159265),s=1.+max(0.,z-.12)*.10;
 c=P[int((a.g<.5?a.b:a.a)*255.+.5)];v=vec4(texelFetch(A,max(q-ivec2(1,0),ivec2(0)),0).r-z,texelFetch(A,max(q-ivec2(0,1),ivec2(0)),0).r-z,z,co);
 c2=c;if(B.x>=0.&&a.g==0.&&float(q.x)<=B.x*float(C.x)&&float(q.x)+1.>B.x*float(C.x)){c=P[int(B.y)];c2=P[int(B.z)];}
 vec2 k=Q[gl_VertexID];u=k;vec2 p=(vec2(q)+.5+(k-.5)*s*vec2(max(.05,abs(co)),1.))*M;px=p.x-B.x;gl_Position=vec4(p.x*2.-1.,1.-p.y*2.,1.-z,1.);}`,
`precision highp float;in vec2 u;in float px;flat in vec3 c;flat in vec3 c2;flat in vec4 v;out vec4 o;
void main(){vec2 d=min(u,1.-u);float b=smoothstep(0.,.05,min(d.x,d.y)),z=v.z-.12,g=1.-abs(v.w);
 float s=max(clamp(v.x*3.,0.,1.)*(1.-smoothstep(0.,.7,u.x)),clamp(v.y*3.,0.,1.)*(1.-smoothstep(0.,.7,u.y)));
 float l=.99+z*.34+(1.-smoothstep(0.,.09,u.y))*(.05+.3*max(z,0.))+(1.-smoothstep(0.,.07,u.x))*(.03+.2*max(z,0.));
 l*=1.-g*.55+smoothstep(.55,1.,g)*(v.w>0.?.5:.15);o=vec4((px<0.?c:c2)*l*(1.-s*.5)*mix(.6+.22*dot(c,vec3(.3,.6,.1)),1.,b),1.);}`,['A','C','M','P','B']);
 [pf,UF]=prog(`uniform vec4 r;uniform vec2 T;out vec2 p;const vec2 Q[6]=vec2[6](vec2(-1,-1),vec2(1,-1),vec2(-1,1),vec2(-1,1),vec2(1,-1),vec2(1,1));
void main(){p=Q[gl_VertexID]*(r.zw*.5*1.3+60.);vec2 q=(r.xy+r.zw*.5+p)/T;gl_Position=vec4(q.x*2.-1.,1.-q.y*2.,0.,1.);}`,
`precision highp float;in vec2 p;uniform vec4 r;uniform vec4 k;uniform vec3 c;out vec4 o;
float caja(vec2 q,vec2 m,float a){vec2 d=abs(q)-m+a;return length(max(d,0.))+min(max(d.x,d.y),0.)-a;}
void main(){vec2 m=r.zw*.5*k.y;float co=max(.04,abs(k.x));m.x*=co;float e=caja(p,m,7.),so=caja(p-vec2(8.,14.)*k.w,m,12.),in1=1.-smoothstep(-.8,.8,e),bi=1.-smoothstep(-4.,-1.5,e);
 float al=(1.-smoothstep(-6.,30.*k.w,so))*.5*k.z,l=(1.-(1.-co)*.5)*mix(p.y<-m.y+6.||p.x<-m.x+6.?1.09:.72,1.,bi)*(1.02-.05*(p.y/m.y*.5+.5));
 vec3 f=c*l;o=vec4(f*in1*k.z,max(in1*k.z,al));}`,['r','T','k','c']);
 tx=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tx);for(const p of[gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,p,gl.NEAREST);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.clearColor(.05,.052,.057,1)}
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();aCss()});
function mide(){const w=TV.offsetWidth||1080,h=TV.offsetHeight||1920,q=TV.getBoundingClientRect(),es=Math.max(q.width,q.height)/Math.max(w,h)*devicePixelRatio,k=Math.min(cal?.5:.75,es||1),a=Math.round(w*k),b=Math.round(h*k);if(w!=W||h!=H||!N){W=w;H=h;malla()}if(cv.width!=a||cv.height!=b){cv.width=a;cv.height=b}despierta(.5)}
const sal=k=>1-(1-k)**3;
function lazo(ms){requestAnimationFrame(lazo);if(!gl||doc.hidden)return;const t=ms/1000;if(cal==2&&ahora()>vivo){ant=ms;return}const dt=Math.min(.05,(ms-ant)/1000||.016),p0=performance.now(),qu=QUIETO(),c=W/CO;ant=ms;
 // velocidad de la cortina: con ella se arquea y se levantan las fichas
 if(X!=null){if(xAnt==null)xAnt=X;vX+=((X-xAnt)*W/dt-vX)*(1-Math.exp(-dt*14));xAnt=X}else vX*=Math.exp(-dt*8);
 const mx=X==null?-1:X*W,fy=XY??H*.35,arc=qu?0:Math.max(-.22,Math.min(.22,vX*.00006)),fuer=Math.min(1,Math.abs(vX)/900),iB=idx(base),iR=idx(rev),on=cal==2||qu?0:1;olas=olas.filter(o=>t-o.t<1.5);let mueve=0;const parte=X!=null&&X>0&&X<1&&(fuer<.2||qu);
 for(let i=0;i<N;i++){const cx=(i%CO+.5)*c,cy=((i/CO|0)+.5)*c;let d;
  if(X!=null)d=X<=0?iR:X>=1?iB:cx<mx-arc*Math.abs(cy-fy)+(az[i]-.5)*c*1.5*fuer?iB:iR;else d=t>=ll[i]?iB:gi[i]>0?at[i]:fr[i];
  if(gi[i]==0){if(fr[i]!=d&&parte&&Math.abs(cx-mx)<c*1.01)fr[i]=at[i]=d;else if(fr[i]!=d){at[i]=d;di[i]=1;gi[i]=qu?1:.001}}else if(at[i]==d)di[i]=1;else if(fr[i]==d)di[i]=-1;
  if(gi[i]>0){gi[i]+=di[i]*dt/(.25+az[i]*.09);mueve=1;if(gi[i]>=1){fr[i]=at[i];gi[i]=0}else if(gi[i]<0)gi[i]=0}
  let z=.075+az[i]*.09;if(on)z+=.07*Math.sin(cx*.0155+t*.6)*Math.sin(cy*.011+t*.48);if(mx>=0&&!qu)z+=Math.max(0,1-Math.abs(cx-mx)/(c*(1.3+fuer*2)))*(.1+.42*fuer);
  for(const o of olas){const e=t-o.t,r=Math.hypot(cx-o.x,cy-o.y),b=(r-e*1500)/110;if(b<3&&b>-3)z+=Math.exp(-b*b)*.6*o.f*(1-e/1.5)}
  const g=gi[i],k=g*g*(3-2*g);z+=Math.sin(g*3.1416)*.3;const j=i*4;dat[j]=Math.max(0,Math.min(255,z*255));dat[j+1]=k*255;dat[j+2]=fr[i];dat[j+3]=at[i]}
 if(mueve||olas.length)despierta(.2);
 gl.viewport(0,0,cv.width,cv.height);gl.enable(gl.DEPTH_TEST);gl.disable(gl.BLEND);{const a=hx(base),b=hx(rev),m=X==null?0:.5;gl.clearColor(...a.map((v,i)=>(v+(b[i]-v)*m)*.24+.012),1)}gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.useProgram(pr);gl.bindTexture(gl.TEXTURE_2D,tx);gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,CO,FI,gl.RGBA,gl.UNSIGNED_BYTE,dat);
 gl.uniform2i(U.C,CO,FI);gl.uniform4f(U.B,parte?X:-1,iB,iR,0);gl.uniform2f(U.M,1/CO,c/H);gl.uniform3fv(U.P,palF());gl.drawArraysInstanced(gl.TRIANGLES,0,6,N);
 if(FG.length){gl.disable(gl.DEPTH_TEST);gl.enable(gl.BLEND);gl.useProgram(pf);gl.uniform2f(UF.T,W,H);let sig=0;for(const f of FG){const q=1-Math.exp(-dt*12);for(const k of['x','y','w','h'])f[k]+=(f.m[k]-f[k])*q;let k=0,al=1;
   if(f.sale){k=1-Math.min(1,(t-f.sale)/.24);al=k;sig=1}else{k=Math.max(0,Math.min(1,(t-f.entra)/(qu?.01:.38)));if(k<1)sig=1;if(k>=1&&!f.puesta){f.puesta=1;if(typeof SUENA!='undefined')SUENA.ficha(1);if(!qu)olas.push({x:f.x+f.w/2,y:f.y+f.h/2,t,f:.55});typeof avisa=='function'&&avisa('ficha',{id:f.id})}al=Math.min(1,k*4)}
   if(k<=0)continue;const e=sal(k);gl.uniform4f(UF.r,f.x,f.y,f.w,f.h);gl.uniform4f(UF.k,Math.cos((1-e)*Math.PI*.5*(f.sale?1:1.02)),f.sale?.9+.1*e:1.28-.28*e,al,f.sale?1:1.8-.8*e);gl.uniform3fv(UF.c,hx(f.m.color));gl.drawArrays(gl.TRIANGLES,0,6)}FG=FG.filter(f=>!f.sale||t-f.sale<.24);if(sig)despierta(.2)}
 gasto+=performance.now()-p0;gN++}
let palN='',palA=new Float32Array(96);const palF=()=>{const k=pal.join();if(k!=palN){palN=k;pal.forEach((c,i)=>palA.set(hx(c),i*3))}return palA};
try{abre()}catch(e){console.warn('pared sin WebGL2:',String(e).slice(0,200));aCss()}
mide();addEventListener('resize',()=>setTimeout(mide,60));if(window.ResizeObserver)new ResizeObserver(mide).observe(TV);requestAnimationFrame(lazo);
return{color,corte,ola,ficha,calidad(n){n=Math.max(0,Math.min(2,n|0));if(n==cal)return;const m=!!cal!=!!n;cal=n;if(m){N=0}mide()},malla:()=>({w:W/CO,h:W/CO,cols:CO,filas:FI}),get gl(){return!!gl},ms(){const v=gN?gasto/gN:0;gasto=gN=0;return+v.toFixed(2)}}})();
