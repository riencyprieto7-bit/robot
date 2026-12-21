// Probador en vivo, gratis: ropa, gorras, aretes y labial sobre la cámara de la pantalla. Se combinan: una pieza de cada tipo a la vez.
// La imagen se queda en este equipo: no se guarda ni se manda a ningún lado. Al cerrar se apaga la cámara.
(()=>{const $=i=>document.getElementById(i),Q=new URLSearchParams(location.search),EN=Q.has('robot'),cv=$('lienzo'),cx=cv.getContext('2d',{willReadFrequently:true});
const vid=document.createElement('video');vid.muted=true;vid.playsInline=true;vid.setAttribute('playsinline','');
let fuente=null,flujo=null,hilo=null,ocupado=0,P=null,visto=0,tipo='gorras',pieza=null,comp=0,id=0,corre=0,listo=0,T0=performance.now();
const LOOK={ropa:null,labial:null,aretes:null,gorras:null},COLOR={};let hc=null,cListo=0,esp=null,Q4=null,vistoC=0,luz=1,nL=0,ma={},lejos=0;const cuadro=document.createElement('canvas'),toma=document.createElement('canvas');
const E={fps:0,ms:0,n:0,t:performance.now(),dl:''};
const OUT=[61,146,91,181,84,17,314,405,321,375,291,409,270,269,267,0,37,39,40,185],IN=[78,95,88,178,87,14,317,402,318,324,308,415,310,311,312,13,82,81,80,191];
const MET={oro:['#fff3c4','#e6b84e','#a06c16'],plata:['#ffffff','#cfd4db','#7c838e']};
// ---------- tamaño y espejo
let W=0,H=0,TR={s:1,ox:0,oy:0};
const mide=()=>{const r=cv.getBoundingClientRect();W=cv.width=Math.round(r.width);H=cv.height=Math.round(r.height)};addEventListener('resize',mide);
const ajusta=()=>{const w=fuente.videoWidth||fuente.naturalWidth||fuente.width,h=fuente.videoHeight||fuente.naturalHeight||fuente.height;if(!w)return false;const s=Math.max(W/w,H/h);TR={s,ox:(W-w*s)/2,oy:(H-h*s)/2,w,h};return true};
const pt=i=>({x:W-(TR.ox+P[i*2]*TR.w*TR.s),y:TR.oy+P[i*2+1]*TR.h*TR.s});
const mezcla=(a,b,t)=>({x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t});
// ---------- la cara: posición, giro y tamaño
const cara=()=>{const a=pt(33),b=pt(263),[l,r]=a.x<b.x?[a,b]:[b,a];let ux={x:r.x-l.x,y:r.y-l.y};const le=Math.hypot(ux.x,ux.y)||1;ux={x:ux.x/le,y:ux.y/le};const uy={x:-ux.y,y:ux.x};
 const A=pt(234),B=pt(454),fw=Math.hypot(B.x-A.x,B.y-A.y),N=pt(1),mid=mezcla(A,B,.5),yaw=((N.x-mid.x)*ux.x+(N.y-mid.y)*ux.y)/(fw/2);
 return{ux,uy,fw,yaw,ang:Math.atan2(ux.y,ux.x),N,A,B}};
// ---------- labial
const labios=(g,it)=>{const tra=L=>{L.forEach((i,k)=>{const p=pt(i);k?cx.lineTo(p.x,p.y):cx.moveTo(p.x,p.y)});cx.closePath()};
 cx.save();cx.beginPath();tra(OUT);tra(IN);cx.filter=`blur(${Math.max(1,g.fw*.006).toFixed(1)}px)`;cx.fillStyle=it.c;
 cx.globalCompositeOperation='color';cx.globalAlpha=.7;cx.fill('evenodd');cx.globalCompositeOperation='multiply';cx.globalAlpha=.38;cx.fill('evenodd');
 // brillo suave en el labio de abajo
 const m=mezcla(pt(17),pt(14),.45),r=g.fw*.07,gr=cx.createRadialGradient(m.x,m.y,0,m.x,m.y,r);gr.addColorStop(0,'rgba(255,255,255,.22)');gr.addColorStop(1,'rgba(255,255,255,0)');
 cx.globalCompositeOperation='screen';cx.globalAlpha=1;cx.fillStyle=gr;cx.fill('evenodd');cx.restore()};
// ---------- gorras: se dibujan en el marco de la cabeza (unidad = ancho de la cara)
const tono=(c,k)=>{const n=parseInt(c.slice(1),16),f=v=>Math.max(0,Math.min(255,Math.round(v+(k>0?(255-v)*k:v*k))));return`rgb(${f(n>>16)},${f(n>>8&255)},${f(n&255)})`};
const GF={},GT={};const fotoG=it=>{const k=it.f+it.c;if(GT[k])return GT[k];const m=GF[it.f]||(GF[it.f]=Object.assign(new Image(),{src:`ropa/g-${it.f}.webp`}));if(!m.complete||!m.naturalWidth)return null;if(!it.c)return GT[k]=m;
 const c=document.createElement('canvas');c.width=m.naturalWidth;c.height=m.naturalHeight;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(m,0,0);const d=x.getImageData(0,0,c.width,c.height),a=d.data,n=parseInt(it.c.slice(1),16),r=n>>16,v=n>>8&255,b=n&255,lm=GORRAS[it.f].lm*255;
 for(let i=0;i<a.length;i+=4){if(!a[i+3])continue;const l=(a[i]*.299+a[i+1]*.587+a[i+2]*.114)/lm,q=.14+.86*l,e=Math.max(l-1,0)*60+(l-.85)*22;a[i]=r*q+e;a[i+1]=v*q+e;a[i+2]=b*q+e}x.putImageData(d,0,0);return GT[k]=c};
const gorra=(g,it)=>{const m=fotoG(it);if(!m)return;const G=GORRAS[it.f],u=Math.max(g.fw,Math.hypot(pt(10).x-pt(152).x,pt(10).y-pt(152).y)*.82),O=mezcla(pt(9),pt(10),{tejido:.5,pescador:1.5}[it.f]||.75),yw=Math.max(-1,Math.min(1,g.yaw)),s=u*G.k/G.w,w=m.naturalWidth||m.width,h=m.naturalHeight||m.height;
 cx.save();cx.translate(O.x,O.y);cx.rotate(g.ang);cx.translate(-yw*u*.2,0);cx.scale(1-Math.abs(yw)*.06,1);cx.shadowColor='rgba(0,0,0,.45)';cx.shadowBlur=u*.07;cx.shadowOffsetY=u*.035;cx.drawImage(m,-G.x*s,-G.y*s,w*s,h*s);cx.restore()};
// ---------- aretes: cuelgan con la gravedad y se mecen cuando la cabeza se mueve
const PEN={};
const mece=(k,p,u,dt)=>{const s=PEN[k]||(PEN[k]={a:0,v:0,x:p.x,vx:0});const vx=(p.x-s.x)/Math.max(dt,.001),ax=(vx-s.vx)/Math.max(dt,.001);s.x=p.x;s.vx=vx;
 s.v+=(-70*s.a-7*s.v-ax/(u*40))*dt;s.a=Math.max(-.6,Math.min(.6,s.a+s.v*dt));return s.a};
const grad=(m,x0,y0,x1,y1)=>{const g=cx.createLinearGradient(x0,y0,x1,y1),c=MET[m]||MET.oro;g.addColorStop(0,c[0]);g.addColorStop(.45,c[1]);g.addColorStop(1,c[2]);return g};
const arete=(it,p,u,a,lado,vis)=>{cx.save();cx.globalAlpha=vis;cx.translate(p.x,p.y);cx.rotate(a);
 if(it.tipo=='perla'){const r=u*.55,g=cx.createRadialGradient(-r*.35,-r*.35,r*.1,0,0,r);g.addColorStop(0,'#ffffff');g.addColorStop(.55,'#ece6dc');g.addColorStop(1,'#a99f93');cx.fillStyle=g;cx.beginPath();cx.arc(0,0,r,0,7);cx.fill()}
 else if(it.tipo=='aro'){const ani=(R,an)=>{const rx=R*(.34+.4*lado);cx.lineWidth=an;cx.strokeStyle=grad(it.m,-rx,0,rx,R*2);cx.beginPath();cx.ellipse(0,R,rx,R,0,0,7);cx.stroke();cx.lineWidth=an*.3;cx.strokeStyle='rgba(255,255,255,.55)';cx.beginPath();cx.ellipse(0,R,rx,R,0,3.6,5.2);cx.stroke()};
  const R=u*1.25*(it.r||1);ani(R,u*.3);if(it.doble)ani(R*.72,u*.24)}
 else if(it.tipo=='gota'){cx.fillStyle=grad(it.m,-u*.3,-u*.3,u*.3,u*.3);cx.beginPath();cx.arc(0,0,u*.28,0,7);cx.fill();cx.strokeStyle=grad(it.m,0,0,0,u);cx.lineWidth=u*.09;cx.beginPath();cx.moveTo(0,u*.2);cx.lineTo(0,u*.75);cx.stroke();
  const y=u*1.55,r=u*.62;cx.beginPath();cx.moveTo(0,u*.62);cx.bezierCurveTo(r*.9,y-r*.6,r,y+r*.4,0,y+r);cx.bezierCurveTo(-r,y+r*.4,-r*.9,y-r*.6,0,u*.62);cx.closePath();
  const g=cx.createRadialGradient(-r*.3,y-r*.2,r*.1,0,y+r*.2,r*1.3);g.addColorStop(0,tono(it.g,.55));g.addColorStop(.45,it.g);g.addColorStop(1,tono(it.g,-.55));cx.fillStyle=g;cx.fill();cx.lineWidth=u*.08;cx.strokeStyle=grad(it.m,-r,y,r,y);cx.stroke();
  cx.fillStyle='rgba(255,255,255,.7)';cx.beginPath();cx.ellipse(-r*.3,y-r*.05,r*.12,r*.22,-.4,0,7);cx.fill()}
 else if(it.tipo=='largo'){cx.fillStyle=grad(it.m,-u*.3,-u*.3,u*.3,u*.3);cx.beginPath();cx.arc(0,0,u*.24,0,7);cx.fill();
  for(const[an,lar]of[[-.14,3.1],[0,3.8],[.14,3.1]]){const x=Math.sin(an)*lar*u,y=Math.cos(an)*lar*u;cx.strokeStyle=grad(it.m,0,0,x,y);cx.lineWidth=u*.07;cx.beginPath();cx.moveTo(0,u*.15);cx.lineTo(x,y);cx.stroke();cx.fillStyle=grad(it.m,x-u*.2,y-u*.2,x+u*.2,y+u*.2);cx.beginPath();cx.arc(x,y,u*.2,0,7);cx.fill()}}
 cx.restore()};
let tA=performance.now();
const aretes=(g,it)=>{const now=performance.now(),dt=Math.min(.05,(now-tA)/1000);tA=now;const u=g.fw*.068;
 for(const[k,a,b,c]of[['d',93,132,234],['i',323,361,454]]){const m=mezcla(pt(a),pt(b),.58),fuera=Math.sign((m.x-g.N.x)*g.ux.x+(m.y-g.N.y)*g.ux.y)||1;
  const p={x:m.x+g.ux.x*fuera*g.fw*.035+g.uy.x*g.fw*.03,y:m.y+g.ux.y*fuera*g.fw*.035+g.uy.y*g.fw*.03};
  const hw=Math.abs((pt(c).x-g.N.x)*g.ux.x+(pt(c).y-g.N.y)*g.ux.y)/g.fw,vis=Math.max(0,Math.min(1,(hw-.2)/.12));if(vis<=0)continue;
  arete(it,p,u,mece(k,p,u,dt),Math.max(0,Math.min(1,1-hw*1.6)),vis)}};
// ---------- la mano levantada cambia de prenda, sin tocar la pantalla: la derecha pasa, la izquierda devuelve
let contando=0,viendo=0,usoMano=0,desde=0,oscuro=0,toco=performance.now();const MA={d:0,t:0,n:0};
const mano=()=>{const ya=performance.now();if(!LOOK.ropa||!Q4||contando||viendo){MA.d=0;return}
 const q=i=>[W-(TR.ox+Q4[i*4]*TR.w*TR.s),TR.oy+Q4[i*4+1]*TR.h*TR.s],v=i=>Q4[i*4+3],a=q(11),b=q(12),N=q(0),B=Math.hypot(a[0]-b[0],a[1]-b[1]),
 L=[[15,13,11,19],[16,14,12,20]].filter(([m,c,h])=>v(m)>.6&&v(c)>.4&&q(m)[1]<q(h)[1]-B*.3&&q(m)[1]<q(c)[1]-B*.2&&Math.abs(q(m)[0]-N[0])>B*.6);
 if(L.length!=1){if(ya-MA.v>220)MA.d=0;return}const m=q(L[0][0]),x=q(L[0][3]),d=m[0]>N[0]?1:-1;MA.v=ya;if(MA.d!=d){MA.d=d;MA.t=ya;MA.n=0}
 const p=Math.min(1,(ya-MA.t)/(MA.n?1500:800)),r=Math.max(26,B*.2),cxx=Math.max(r*1.3,Math.min(W-r*1.3,(m[0]+x[0])/2)),cy=Math.max(r*1.3,(m[1]+x[1])/2-r*.4),ac=getComputedStyle(document.documentElement).getPropertyValue('--ac').trim()||'#fff';
 cx.save();cx.lineCap=cx.lineJoin='round';cx.fillStyle='rgba(0,0,0,.42)';cx.beginPath();cx.arc(cxx,cy,r*1.12,0,7);cx.fill();cx.lineWidth=r*.16;cx.strokeStyle='rgba(255,255,255,.3)';cx.beginPath();cx.arc(cxx,cy,r*.9,0,7);cx.stroke();cx.strokeStyle=ac;cx.beginPath();cx.arc(cxx,cy,r*.9,-Math.PI/2,-Math.PI/2+p*Math.PI*2);cx.stroke();
 cx.strokeStyle='#fff';cx.lineWidth=r*.15;cx.beginPath();cx.moveTo(cxx-d*r*.14,cy-r*.34);cx.lineTo(cxx+d*r*.2,cy);cx.lineTo(cxx-d*r*.14,cy+r*.34);cx.stroke();cx.restore();
 if(p>=1){MA.t=ya;MA.n++;usoMano++;toco=ya;pasa(d);if(EN)parent.postMessage({vivo:'gesto'},location.origin)}};
const pasa=d=>{const L=PIEZAS[tipo].L,i=L.findIndex(x=>x.id==LOOK[tipo]?.id);pon(null,L[(i+d+L.length)%L.length].id)};
// ---------- consejo: una sola frase a la vez, la que más ayuda
const consejo=()=>{const t=pinta.c?'Preparando la prenda…':lejos>.6?'Alejate un paso para verte completo':oscuro>.6?'Buscá un poquito más de luz':LOOK.ropa&&Q4&&!usoMano&&!FOTOS.length&&!contando&&desde&&performance.now()-desde<14000?'Levantá una mano y te cambio la prenda':'';if(t!==consejo.t){consejo.t=t;if(t)$('tip').textContent=t;document.body.classList.toggle('contip',!!t)}};
// ---------- fotos de cada look para compararlas: viven solo en la memoria y se borran al cerrar o cuando la persona se va
let FOTOS=[];const pintaF=()=>{const c=$('fotos');c.textContent='';FOTOS.forEach(f=>{const b=document.createElement('button');b.dataset.f=1;b.setAttribute('aria-label','Comparar mis looks');b.append(f.m);c.append(b)});if(FOTOS.length>1){const b=document.createElement('button');b.dataset.f=1;b.className='ver';b.textContent='Comparar looks';c.append(b)}};
const dormir=ms=>new Promise(r=>setTimeout(r,ms));
const tomaFoto=async()=>{if(contando||!corre||viendo)return;contando=1;toco=performance.now();if(EN)parent.postMessage({vivo:'foto'},location.origin);const c=$('cta');for(const n of[3,2,1]){c.textContent=n;c.className='';void c.offsetWidth;c.className='va';await dormir(820);if(!corre){c.className='';contando=0;return}}
 c.className='flash';c.textContent='';const f=document.createElement('canvas'),k=Math.min(1,1100/H),m=document.createElement('canvas');f.width=Math.round(W*k);f.height=Math.round(H*k);f.getContext('2d').drawImage(cv,0,0,f.width,f.height);m.width=120;m.height=160;{const s=Math.max(120/W,160/H);m.getContext('2d').drawImage(cv,(120-W*s)/2,(160-H*s)/2,W*s,H*s)}
 FOTOS.push({f,m,l:Object.fromEntries(Object.entries(LOOK).map(([t,x])=>[t,x&&x.id])),c:LOOK.ropa?COLOR[LOOK.ropa.id]||'':'',n:Object.values(LOOK).filter(Boolean).map(x=>x.n).join(' + ')||'Así como estás'});if(FOTOS.length>3)FOTOS.shift();pintaF();toco=performance.now();await dormir(420);c.className='';contando=0;if(EN)parent.postMessage({vivo:'fotolista',n:FOTOS.length},location.origin)};
const looks=()=>{if(!FOTOS.length)return false;viendo=1;toco=performance.now();const c=$('looks');c.innerHTML='<h2>¿Con cuál te quedás?</h2><div></div><button data-v=1>Volver al espejo</button>';FOTOS.forEach((f,i)=>{const a=document.createElement('article'),b=document.createElement('b'),k=document.createElement('button');b.textContent=f.n;k.textContent='Este me gusta';k.dataset.g=i;a.append(f.f,b,k);c.children[1].append(a)});document.body.classList.add('looks');if(EN&&FOTOS.length>1)parent.postMessage({vivo:'looks'},location.origin);return true};
const vuelve=i=>{viendo=0;toco=performance.now();document.body.classList.remove('looks');const f=FOTOS[i];if(!f)return;for(const t in LOOK)if(!f.l[t])quita(t);if(f.l.ropa){COLOR[f.l.ropa]=f.c;pon('ropa',f.l.ropa)}for(const t in f.l)if(f.l[t]&&t!='ropa')pon(t,f.l[t]);if(f.l.ropa)pon('ropa',f.l.ropa)};
const borraF=()=>{for(const f of FOTOS){f.f.width=f.m.width=1}FOTOS=[];viendo=0;document.body.classList.remove('looks');$('looks').textContent='';pintaF()};
setInterval(()=>{if(FOTOS.length&&performance.now()-Math.max(visto,vistoC,toco)>15000)borraF()},2000);
// ---------- cada cuadro
const espejo=(c,im)=>{c.save();c.translate(W,0);c.scale(-1,1);c.drawImage(im,TR.ox,TR.oy,TR.w*TR.s,TR.h*TR.s);c.restore()};
const deCara=()=>LOOK.gorras||LOOK.aretes||LOOK.labial;
const viste=im=>{const hay=P&&performance.now()-visto<700,f=()=>{let B=null;if(LOOK.ropa&&Q4)B=VESTIR.pinta(cx,{W,H,TR,ma,luz,pt:i=>[W-(TR.ox+Q4[i*4]*TR.w*TR.s),TR.oy+Q4[i*4+1]*TR.h*TR.s],vis:i=>Q4[i*4+3],pinta:c=>espejo(c,im)});
  if(hay&&deCara()){const g=cara();if(LOOK.labial)labios(g,LOOK.labial);if(LOOK.aretes)aretes(g,LOOK.aretes);if(LOOK.gorras)gorra(g,LOOK.gorras)}return B};
 let B;if(comp){cx.save();cx.beginPath();cx.rect(W/2,0,W/2,H);cx.clip();B=f();cx.restore();cx.fillStyle='#fff';cx.fillRect(W/2-3,0,6,H)}else B=f();
 if(B){const v=B.mC[1]>H*1.3?1:0;lejos+=(v-lejos)*.08}else lejos=0;mano();consejo()};
const cuenta=()=>{E.n++;const t=performance.now();if(t-E.t>1000){E.fps=E.n*1000/(t-E.t);E.n=0;E.t=t}};
// con ropa puesta se muestra el mismo cuadro que se midió: la prenda y la persona nunca van a destiempo
const junta=()=>{if(!esp||esp.c||esp.f)return;E.ms=E.ms*.8+(performance.now()-esp.t)*.2;esp=null;if(!corre||!LOOK.ropa)return;cuadro.width=toma.width;cuadro.height=toma.height;cuadro.getContext('2d').drawImage(toma,0,0);if(!ajusta())return;
 if(!(nL++%12)){const c=junta.c||(junta.c=document.createElement('canvas'));c.width=c.height=12;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(cuadro,0,0,12,12);const d=x.getImageData(0,0,12,12).data;let s=0;for(let i=0;i<d.length;i+=4)s+=d[i]*.299+d[i+1]*.587+d[i+2]*.114;oscuro+=((s/144<48?1:0)-oscuro)*.4;luz+=(Math.max(.70,Math.min(1.04,.66+s/144/255*.75))-luz)*(nL<3?1:.3)}
 const hay=Q4&&performance.now()-vistoC<900;document.body.classList.toggle('sincara',!hay);if(!hay){Q4=null;desde=0}else if(!desde)desde=performance.now();espejo(cx,cuadro);viste(cuadro);cuenta()};
const pideCuerpo=()=>{const w=fuente.videoWidth||fuente.naturalWidth,h=fuente.videoHeight||fuente.naturalHeight,k=Math.min(1,1280/Math.max(w,h));if(!w)return;toma.width=Math.round(w*k);toma.height=Math.round(h*k);toma.getContext('2d').drawImage(fuente,0,0,toma.width,toma.height);
 const f=!!(deCara()&&listo),q=512/Math.max(toma.width,toma.height);esp={c:1,f:f?1:0,t:performance.now()};createImageBitmap(toma,{resizeWidth:Math.round(toma.width*q),resizeHeight:Math.round(toma.height*q)}).catch(()=>createImageBitmap(toma)).then(b=>hc.postMessage({im:b,id:++id},[b])).catch(()=>esp=null);if(f){ocupado=1;createImageBitmap(toma).then(b=>hilo.postMessage({im:b,id:++id},[b])).catch(()=>{ocupado=0;if(esp)esp.f=0;junta()})}};
let desdeId=0;const llegaC=({data:d})=>{if(d.listo){cListo=1;document.body.classList.add('vivo');return}if(d.fallo){aviso('No pude prender el motor de la ropa en esta pantalla. Las gorras y los aretes sí funcionan.');LOOK.ropa=null;return}
 if(d.p&&d.id>=desdeId){const n=d.p,a=TR.h/TR.w||.56;if(!Q4||performance.now()-vistoC>900)Q4=Float32Array.from(n);else for(let i=0;i<33;i++){const j=i*4,k=Math.min(1,.16+(Math.hypot(n[j]-Q4[j],(n[j+1]-Q4[j+1])*a)/.018)**2);for(let c=0;c<3;c++)Q4[j+c]+=(n[j+c]-Q4[j+c])*k;Q4[j+3]+=(n[j+3]-Q4[j+3])*.4}vistoC=performance.now();
  for(const k of['adelante','piel','persona','ropa']){ma[k]?.close?.();ma[k]=d[k]}}
 E.dl=d.dl;if(esp){esp.c=0;junta()}};
const pinta=()=>{if(!corre)return;requestAnimationFrame(pinta);if(!fuente||!ajusta())return;const lee=fuente.readyState>=2||fuente.complete;
 {const c=!!LOOK.ropa&&!(cListo&&VESTIR.hay());if(c!=!!pinta.c){pinta.c=c;document.body.classList.toggle('carga',c)}consejo()}
 if(LOOK.ropa&&cListo&&VESTIR.hay()){if(!esp&&!ocupado&&lee)pideCuerpo();return}
 espejo(cx,fuente);const hay=P&&performance.now()-visto<700;document.body.classList.toggle('sincara',!hay&&listo&&!LOOK.ropa);viste(fuente);cuenta();
 if(hilo&&!ocupado&&listo&&lee&&deCara()){ocupado=1;const t0=performance.now(),mi=++id;createImageBitmap(fuente).then(b=>{hilo.postMessage({im:b,id:mi},[b]);ocupado=t0}).catch(()=>ocupado=0)}};
const llega=({data:d})=>{if(d.listo){listo=1;E.dl=d.dl;document.body.classList.add('vivo');return}if(d.fallo){aviso('No pude prender el motor de la cara en esta pantalla.');return}
 if(typeof ocupado=='number'&&ocupado>1)E.ms=E.ms*.8+(performance.now()-ocupado)*.2;ocupado=0;if(!LOOK.ropa)E.dl=d.dl;
 if(d.p){const n=d.p;if(!P||performance.now()-visto>700)P=Float32Array.from(n);else{const k=.6;for(let i=0;i<n.length;i++)P[i]+=(n[i]-P[i])*k}visto=performance.now()}if(esp&&esp.f){esp.f=0;junta()}};
// ---------- prender y apagar
const aviso=t=>{$('aviso').textContent=t;document.body.classList.toggle('conaviso',!!t)};
const motor=()=>{if(LOOK.ropa&&!hc){hc=new Worker('cuerpo.js');hc.onmessage=llegaC;hc.postMessage({abre:1})}if(hilo||!deCara())return;hilo=new Worker('cara.js');hilo.onmessage=llega;hilo.postMessage({abre:1})};
const prende=async()=>{if(corre)return;aviso('');mide();motor();
 try{flujo=await navigator.mediaDevices.getUserMedia({video:{facingMode:'user',width:{ideal:1280},height:{ideal:720}},audio:false})}catch(e){aviso(isSecureContext?'No tengo permiso para la cámara. Activalo en el navegador y volvé a entrar.':'Por este enlace del Wi-Fi no abre la cámara.');return}
 vid.srcObject=flujo;await vid.play().catch(()=>{});fuente=vid;corre=1;desdeId=id+1;hc?.postMessage({nuevo:1});document.body.classList.add('prendido');requestAnimationFrame(pinta)};
const apaga=()=>{corre=0;borraF();listo=listo;if(flujo)flujo.getTracks().forEach(t=>t.stop());flujo=null;vid.srcObject=null;fuente=null;P=Q4=null;esp=null;cx.clearRect(0,0,W,H);document.body.classList.remove('prendido')};
// para probar sin cámara: una foto en lugar del video
const foto=src=>new Promise(r=>{const im=new Image();im.onload=()=>{mide();motor();fuente=im;P=Q4=null;desdeId=id+1;hc?.postMessage({nuevo:1});if(!corre){corre=1;document.body.classList.add('prendido');requestAnimationFrame(pinta)}r()};im.src=src});
// ---------- lo que se escoge
const TS=(Q.get('ts')||'').split(',').filter(k=>PIEZAS[k]);document.body.classList.toggle('t4',!TS.length||TS.length>3);const tabs=()=>$('tabs').innerHTML=Object.entries(PIEZAS).filter(([k])=>!TS.length||TS.includes(k)).map(([k,v])=>`<button data-t=${k} class="${k==tipo?'si':''}">${v.t}</button>`).join('');
const muestra=t=>{const G=PIEZAS[t];$('piezas').innerHTML=G.L.map(it=>`<button data-p=${it.id} class="${LOOK[t]?.id==it.id?'si':''}"><i>${mini(t,it)}</i><b>${it.n}</b><span>${it.s||''}</span></button>`).join('');colores()};
const colores=()=>{const it=LOOK[tipo],L=it?.cols||[];$('cols').innerHTML=L.map(([n,c])=>`<button data-k="${n}" class="${(COLOR[it.id]||'')==c?'si':''}" style="--k:${c||'#f4f2ee'}" aria-label="${n}"></button>`).join('')+(L.length?`<b>${(L.find(([,c])=>c==(COLOR[it.id]||''))||L[0])[0]}</b>`:'')};
const tine=n=>{const it=LOOK.ropa,c=it?.cols?.find(([k])=>k.toLowerCase()==String(n).toLowerCase());if(!c)return false;COLOR[it.id]=c[1];VESTIR.pon(it.id,c[1]);if(tipo!='ropa')tipo='ropa',tabs();muestra(tipo);avisa();return true};
const avisa=()=>{const it=LOOK[tipo]||pieza;$('nom').textContent=Object.values(LOOK).filter(Boolean).map(x=>x.n).slice(0,3).join(' + ')||'Tocá una pieza';if(EN&&it)parent.postMessage({vivo:'prueba',t:tipo,id:it.id,n:it.n,look:Object.entries(LOOK).filter(([,x])=>x).map(([k,x])=>k+'/'+x.id),nombres:Object.values(LOOK).filter(Boolean).map(x=>x.n+(x.cols?' '+(x.cols.find(([,c])=>c==(COLOR[x.id]||''))||x.cols[0])[0].toLowerCase():''))},location.origin)};
const quita=t=>{if(!LOOK[t])return;LOOK[t]=null;if(t=='ropa'){VESTIR.pon('');lejos=oscuro=0}tabs();muestra(tipo);avisa()};
const mini=(t,it)=>t=='labial'?`<svg viewBox="0 0 40 40"><path d="M6 21c5-6 9-8 14-5 5-3 9-1 14 5-6 8-22 8-28 0z" fill="${it.c}"/></svg>`:t=='ropa'?`<img src="ropa/m-${it.id}.webp" alt="">`:t=='gorras'?(it.c?`<s style="--k:${it.c};--m:url(ropa/mg-${it.f}.webp)"></s>`:`<img src="ropa/mg-${it.f}.webp" alt="">`):`<svg viewBox="0 0 40 40">${it.tipo=='aro'?`<ellipse cx="20" cy="22" rx="${8*(it.r||1)}" ry="${11*(it.r||1)>14?14:11}" fill="none" stroke="${it.m=='plata'?'#c9ced6':'#e2b54a'}" stroke-width="3"/>`:it.tipo=='perla'?`<circle cx="20" cy="20" r="8" fill="#efe9df"/>`:it.tipo=='gota'?`<circle cx="20" cy="8" r="3" fill="#e2b54a"/><path d="M20 13c6 8 7 12 0 19-7-7-6-11 0-19z" fill="${it.g}"/>`:`<path d="M20 6v26M14 7l-3 22M26 7l3 22" stroke="#e2b54a" stroke-width="2"/>`}</svg>`;
const pon=(t,pid,alterna)=>{if(t&&PIEZAS[t])tipo=t;const G=PIEZAS[tipo],ya=LOOK[tipo];if(alterna&&ya&&ya.id==pid){quita(tipo);return}
 pieza=LOOK[tipo]=G.L.find(x=>x.id==pid)||ya||G.L[0];if(tipo=='aretes')Object.keys(PEN).forEach(k=>delete PEN[k]);if(tipo=='ropa')VESTIR.pon(pieza.id,COLOR[pieza.id]||'').catch(()=>aviso('No pude cargar esa prenda.'));if(corre)motor();tabs();muestra(tipo);avisa();const c=$('piezas'),b=c.querySelector('.si');if(b&&c.scrollWidth>c.clientWidth+4)c.scrollTo({left:b.offsetLeft-c.offsetLeft-(c.clientWidth-b.offsetWidth)/2,behavior:'smooth'})};
document.addEventListener('click',e=>{const b=e.target.closest('button');toco=performance.now();if(!b)return;
 if(b.dataset.t)pon(b.dataset.t);else if(b.dataset.p)pon(null,b.dataset.p,1);else if(b.dataset.k)tine(b.dataset.k);else if(b.id=='ini')prende();else if(b.id=='foto')tomaFoto();else if(b.dataset.f)looks();else if(b.dataset.v)vuelve();else if(b.dataset.g)vuelve(+b.dataset.g);else if(b.id=='comp'){comp=!comp;b.classList.toggle('si',!!comp)}
 else if(b.id=='lleva'&&EN)parent.postMessage({vivo:'elige',t:tipo,id:pieza.id},location.origin);else if(b.id=='sale'){apaga();if(EN)parent.postMessage({vivo:'cierra'},location.origin)}});
addEventListener('message',e=>{if(e.origin!==location.origin||!e.data||typeof e.data!='object')return;const d=e.data;
 if(d.prender)prende();if(d.pieza){const[t,p]=String(d.pieza).split('/');pon(t,p)}if(d.color)tine(d.color);if(d.quita)quita(d.quita);if(d.comparar){comp=!comp;$('comp').classList.toggle('si',!!comp)}if(d.foto){if(viendo)vuelve();tomaFoto()}if(d.looks&&!looks())parent.postMessage({vivo:'sinfotos'},location.origin);if(d.espejo&&viendo)vuelve();if(d.cerrar)apaga()});
addEventListener('pagehide',apaga);document.addEventListener('visibilitychange',()=>{if(document.hidden&&EN)apaga()});
// arranque
if(EN)document.body.classList.add('embebido');{const ll=Q.get('ll');if(ll)$('lleva').textContent=ll.slice(0,30)}const ac=Q.get('ac'),fo=Q.get('fo');if(ac&&/^#[0-9a-f]{3,8}$/i.test(ac))document.documentElement.style.setProperty('--ac',ac);if(fo&&/^#[0-9a-f]{6}$/i.test(fo)){const R=document.documentElement.style,n=parseInt(fo.slice(1),16),l=(.299*(n>>16)+.587*(n>>8&255)+.114*(n&255))/255;R.setProperty('--fo',fo);if(l>.55){R.setProperty('--tx','#22121c');document.body.classList.add('claro')}}
{const[t,p]=(Q.get('p')||'').split('/');pon(PIEZAS[t]?t:TS[0]||'gorras',p)}if(TS.length==1)document.body.classList.add('untipo');
window.PV={E,MA,fotos:()=>FOTOS.length,tomaFoto,looks,vuelve,pasa,tip:()=>consejo.t,luz:()=>oscuro,LOOK,tine,quita,Q4:()=>Q4,cuerpo:()=>!!Q4&&performance.now()-vistoC<900,foto,pon,prende,apaga,g:()=>P&&ajusta()&&{...cara(),p9:pt(9),p10:pt(10),p152:pt(152),W,H},hay:()=>!!P&&performance.now()-visto<700,P:()=>P,listo:()=>listo};document.documentElement.dataset.listo=1})();
