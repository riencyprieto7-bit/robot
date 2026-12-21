// Probador en vivo, gratis: gorras, aretes y labial sobre la cámara de la pantalla.
// La imagen se queda en este equipo: no se guarda ni se manda a ningún lado. Al cerrar se apaga la cámara.
(()=>{const $=i=>document.getElementById(i),Q=new URLSearchParams(location.search),EN=Q.has('robot'),cv=$('lienzo'),cx=cv.getContext('2d',{willReadFrequently:true});
const vid=document.createElement('video');vid.muted=true;vid.playsInline=true;vid.setAttribute('playsinline','');
let fuente=null,flujo=null,hilo=null,ocupado=0,P=null,visto=0,tipo='gorras',pieza=null,comp=0,id=0,corre=0,listo=0,T0=performance.now();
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
const gorra=(g,it)=>{const u=Math.max(g.fw,Math.hypot(pt(10).x-pt(152).x,pt(10).y-pt(152).y)*.82),O=mezcla(pt(9),pt(10),.6),yw=Math.max(-1,Math.min(1,g.yaw)),xv=yw*u*.3,w2=u*.63;
 cx.save();cx.translate(O.x,O.y);cx.rotate(g.ang);cx.translate(-yw*u*.28,0);
 const copa=(alto,ancho)=>{cx.beginPath();cx.moveTo(-ancho,0);cx.bezierCurveTo(-ancho,-alto*.8,-ancho*.55+0,-alto,0,-alto);cx.bezierCurveTo(ancho*.55+0,-alto,ancho,-alto*.8,ancho,0);cx.quadraticCurveTo(0,u*.07,-ancho,0);cx.closePath();
  const gr=cx.createLinearGradient(0,-alto,0,u*.05);gr.addColorStop(0,tono(it.c,.16));gr.addColorStop(.55,it.c);gr.addColorStop(1,tono(it.c,-.28));cx.fillStyle=gr;cx.fill();
  const lado=cx.createLinearGradient(-ancho,0,ancho,0);lado.addColorStop(0,'rgba(0,0,0,.28)');lado.addColorStop(.5+yw*.2,'rgba(0,0,0,0)');lado.addColorStop(1,'rgba(0,0,0,.28)');cx.fillStyle=lado;cx.fill()};
 const costura=(alto)=>{cx.strokeStyle='rgba(0,0,0,.28)';cx.lineWidth=Math.max(1,u*.006);for(const s of[-1,1]){cx.beginPath();cx.moveTo(0,-alto);cx.quadraticCurveTo(s*u*.2+0,-alto*.55,s*u*.24+05,u*.03);cx.stroke()}
  cx.setLineDash([u*.012,u*.012]);cx.strokeStyle='rgba(255,255,255,.22)';cx.beginPath();cx.moveTo(-w2*.96,-u*.025);cx.quadraticCurveTo(0,u*.035,w2*.96,-u*.025);cx.stroke();cx.setLineDash([]);
  cx.fillStyle=tono(it.c,-.35);cx.beginPath();cx.ellipse(0,-alto,u*.05,u*.022,0,0,7);cx.fill();for(const s of[-1,1]){cx.beginPath();cx.arc(s*u*.27+05,-alto*.62,u*.012,0,7);cx.fill()}};
 const sombra=(f)=>{cx.save();cx.filter=`blur(${(u*.035).toFixed(1)}px)`;cx.fillStyle='rgba(0,0,0,.32)';f(u*.06);cx.fill();cx.restore()};
 if(it.tipo=='pesc'){const R=u*.92,r=u*.21;
  cx.fillStyle=tono(it.c,-.3);cx.beginPath();cx.ellipse(xv*.15,u*.02,R,r,0,Math.PI,0);cx.fill();
  cx.beginPath();cx.moveTo(-u*.6,u*.02);cx.lineTo(-u*.52+xv*.2,-u*.6);cx.quadraticCurveTo(xv*.25,-u*.76,u*.52+xv*.2,-u*.6);cx.lineTo(u*.6,u*.02);cx.closePath();
  const gr=cx.createLinearGradient(0,-u*.6,0,0);gr.addColorStop(0,tono(it.c,.12));gr.addColorStop(1,tono(it.c,-.22));cx.fillStyle=gr;cx.fill();
  cx.fillStyle='rgba(0,0,0,.18)';cx.fillRect(-u*.6,-u*.12,u*1.2,u*.09);
  sombra(d=>{cx.beginPath();cx.ellipse(xv*.15,u*.02+d,R*.9,r*1.1,0,0,Math.PI)});
  cx.beginPath();cx.ellipse(xv*.15,u*.02,R,r*1.15,0,0,Math.PI);cx.lineTo(-R+xv*.15,u*.02);const gb=cx.createLinearGradient(0,0,0,r*1.2);gb.addColorStop(0,tono(it.c,-.08));gb.addColorStop(1,tono(it.c,.1));cx.fillStyle=gb;cx.fill();
  cx.setLineDash([u*.014,u*.012]);cx.strokeStyle='rgba(0,0,0,.25)';cx.lineWidth=Math.max(1,u*.005);for(const k of[.55,.8]){cx.beginPath();cx.ellipse(xv*.15,u*.02,R*k+(R-R*k)*.2,r*1.15*k,0,0,Math.PI);cx.stroke()}cx.setLineDash([]);
 }else if(it.tipo=='plana'){const al=u*.86;copa(al,w2);costura(al);
  cx.fillStyle=tono(it.c,.5);cx.beginPath();cx.arc(0,-al*.42,u*.075,0,7);cx.fill();cx.fillStyle=it.v;cx.beginPath();cx.arc(0,-al*.42,u*.045,0,7);cx.fill();
  const vis=d=>{cx.beginPath();cx.moveTo(-w2*1.02,d);cx.lineTo(w2*1.02,d);cx.lineTo(w2*.95+xv*.5,u*.2+d);cx.quadraticCurveTo(xv,u*.235+d,-w2*.95+xv*.5,u*.2+d);cx.closePath()};
  sombra(vis);vis(0);const gv=cx.createLinearGradient(0,0,0,u*.24);gv.addColorStop(0,tono(it.v,.1));gv.addColorStop(1,tono(it.v,-.15));cx.fillStyle=gv;cx.fill();cx.strokeStyle='rgba(255,255,255,.18)';cx.lineWidth=Math.max(1,u*.008);cx.stroke();
 }else{const al=u*.8;copa(al,w2);costura(al);
  const vis=d=>{cx.beginPath();cx.moveTo(-w2*.94+xv*.4,u*.01+d);cx.quadraticCurveTo(xv*1.2,u*.5+d,w2*.94+xv*.4,u*.01+d);cx.quadraticCurveTo(xv*.4,u*.07+d,-w2*.94+xv*.4,u*.01+d);cx.closePath()};
  sombra(vis);vis(0);const gv=cx.createLinearGradient(0,0,0,u*.3);gv.addColorStop(0,tono(it.v,.14));gv.addColorStop(1,tono(it.v,-.2));cx.fillStyle=gv;cx.fill();
  cx.strokeStyle='rgba(255,255,255,.2)';cx.lineWidth=Math.max(1,u*.007);cx.beginPath();cx.moveTo(-w2*.86+xv*.4,u*.05);cx.quadraticCurveTo(xv*1.2,u*.43,w2*.86+xv*.4,u*.05);cx.stroke()}
 cx.restore()};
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
// ---------- cada cuadro
const pinta=()=>{if(!corre)return;requestAnimationFrame(pinta);if(!fuente||!ajusta())return;
 cx.save();cx.translate(W,0);cx.scale(-1,1);cx.drawImage(fuente,TR.ox,TR.oy,TR.w*TR.s,TR.h*TR.s);cx.restore();
 const hay=P&&performance.now()-visto<700;document.body.classList.toggle('sincara',!hay&&listo);
 if(hay&&pieza){const g=cara(),it=pieza,f=()=>tipo=='labial'?labios(g,it):tipo=='gorras'?gorra(g,it):aretes(g,it);
  if(comp){cx.save();cx.beginPath();cx.rect(W/2,0,W/2,H);cx.clip();f();cx.restore();cx.fillStyle='#fff';cx.fillRect(W/2-3,0,6,H)}else f()}
 E.n++;const t=performance.now();if(t-E.t>1000){E.fps=E.n*1000/(t-E.t);E.n=0;E.t=t}
 if(hilo&&!ocupado&&listo&&(fuente.readyState>=2||fuente.complete)){ocupado=1;const t0=performance.now(),mi=++id;createImageBitmap(fuente).then(b=>{hilo.postMessage({im:b,id:mi},[b]);ocupado=t0}).catch(()=>ocupado=0)}};
const llega=({data:d})=>{if(d.listo){listo=1;E.dl=d.dl;document.body.classList.add('vivo');return}if(d.fallo){aviso('No pude prender el motor de la cara en esta pantalla.');return}
 if(typeof ocupado=='number'&&ocupado>1)E.ms=E.ms*.8+(performance.now()-ocupado)*.2;ocupado=0;E.dl=d.dl;
 if(d.p){const n=d.p;if(!P||performance.now()-visto>700)P=Float32Array.from(n);else{const k=.6;for(let i=0;i<n.length;i++)P[i]+=(n[i]-P[i])*k}visto=performance.now()}};
// ---------- prender y apagar
const aviso=t=>{$('aviso').textContent=t;document.body.classList.toggle('conaviso',!!t)};
const motor=()=>{if(hilo)return;hilo=new Worker('cara.js');hilo.onmessage=llega;hilo.postMessage({abre:1})};
const prende=async()=>{if(corre)return;aviso('');mide();motor();
 try{flujo=await navigator.mediaDevices.getUserMedia({video:{facingMode:'user',width:{ideal:1280},height:{ideal:720}},audio:false})}catch(e){aviso(isSecureContext?'No tengo permiso para la cámara. Activalo en el navegador y volvé a entrar.':'Por este enlace del Wi-Fi no abre la cámara.');return}
 vid.srcObject=flujo;await vid.play().catch(()=>{});fuente=vid;corre=1;document.body.classList.add('prendido');requestAnimationFrame(pinta)};
const apaga=()=>{corre=0;listo=listo;if(flujo)flujo.getTracks().forEach(t=>t.stop());flujo=null;vid.srcObject=null;fuente=null;P=null;cx.clearRect(0,0,W,H);document.body.classList.remove('prendido')};
// para probar sin cámara: una foto en lugar del video
const foto=src=>new Promise(r=>{const im=new Image();im.onload=()=>{mide();motor();fuente=im;P=null;if(!corre){corre=1;document.body.classList.add('prendido');requestAnimationFrame(pinta)}r()};im.src=src});
// ---------- lo que se escoge
const TS=(Q.get('ts')||'').split(',').filter(k=>PIEZAS[k]);const tabs=()=>$('tabs').innerHTML=Object.entries(PIEZAS).filter(([k])=>!TS.length||TS.includes(k)).map(([k,v])=>`<button data-t=${k} class="${k==tipo?'si':''}">${v.t}</button>`).join('');
const muestra=t=>{const G=PIEZAS[t];$('piezas').innerHTML=G.L.map(it=>`<button data-p=${it.id} class="${pieza&&pieza.id==it.id?'si':''}"><i>${mini(t,it)}</i><b>${it.n}</b><span>${it.s||''}</span></button>`).join('')};
const mini=(t,it)=>t=='labial'?`<svg viewBox="0 0 40 40"><path d="M6 21c5-6 9-8 14-5 5-3 9-1 14 5-6 8-22 8-28 0z" fill="${it.c}"/></svg>`:t=='gorras'?`<svg viewBox="0 0 40 40"><path d="M7 25C7 12 14 8 20 8s13 4 13 17z" fill="${it.c}"/><path d="M6 25h28c-3 5-25 5-28 0z" fill="${it.v||it.c}" opacity=".85"/></svg>`:`<svg viewBox="0 0 40 40">${it.tipo=='aro'?`<ellipse cx="20" cy="22" rx="${8*(it.r||1)}" ry="${11*(it.r||1)>14?14:11}" fill="none" stroke="${it.m=='plata'?'#c9ced6':'#e2b54a'}" stroke-width="3"/>`:it.tipo=='perla'?`<circle cx="20" cy="20" r="8" fill="#efe9df"/>`:it.tipo=='gota'?`<circle cx="20" cy="8" r="3" fill="#e2b54a"/><path d="M20 13c6 8 7 12 0 19-7-7-6-11 0-19z" fill="${it.g}"/>`:`<path d="M20 6v26M14 7l-3 22M26 7l3 22" stroke="#e2b54a" stroke-width="2"/>`}</svg>`;
const pon=(t,pid)=>{if(t&&PIEZAS[t])tipo=t;const G=PIEZAS[tipo];pieza=G.L.find(x=>x.id==pid)||pieza&&G.L.find(x=>x.id==pieza.id)||G.L[0];Object.keys(PEN).forEach(k=>delete PEN[k]);tabs();muestra(tipo);$('nom').textContent=pieza.n;
 if(EN)parent.postMessage({vivo:'prueba',t:tipo,id:pieza.id,n:pieza.n},location.origin)};
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
 if(b.dataset.t)pon(b.dataset.t);else if(b.dataset.p)pon(null,b.dataset.p);else if(b.id=='ini')prende();else if(b.id=='comp'){comp=!comp;b.classList.toggle('si',!!comp)}
 else if(b.id=='lleva'&&EN)parent.postMessage({vivo:'elige',t:tipo,id:pieza.id},location.origin);else if(b.id=='sale'){apaga();if(EN)parent.postMessage({vivo:'cierra'},location.origin)}});
addEventListener('message',e=>{if(e.origin!==location.origin||!e.data||typeof e.data!='object')return;const d=e.data;
 if(d.prender)prende();if(d.pieza){const[t,p]=String(d.pieza).split('/');pon(t,p)}if(d.comparar){comp=!comp;$('comp').classList.toggle('si',!!comp)}if(d.cerrar)apaga()});
addEventListener('pagehide',apaga);document.addEventListener('visibilitychange',()=>{if(document.hidden&&EN)apaga()});
// arranque
if(EN)document.body.classList.add('embebido');{const ll=Q.get('ll');if(ll)$('lleva').textContent=ll.slice(0,30)}const ac=Q.get('ac'),fo=Q.get('fo');if(ac&&/^#[0-9a-f]{3,8}$/i.test(ac))document.documentElement.style.setProperty('--ac',ac);if(fo&&/^#[0-9a-f]{6}$/i.test(fo)){const R=document.documentElement.style,n=parseInt(fo.slice(1),16),l=(.299*(n>>16)+.587*(n>>8&255)+.114*(n&255))/255;R.setProperty('--fo',fo);if(l>.55)R.setProperty('--tx','#22121c')}
{const[t,p]=(Q.get('p')||'').split('/');pon(PIEZAS[t]?t:TS[0]||'gorras',p)}if(TS.length==1)document.body.classList.add('untipo');
window.PV={E,foto,pon,prende,apaga,g:()=>P&&ajusta()&&{...cara(),p9:pt(9),p10:pt(10),p152:pt(152),W,H},hay:()=>!!P&&performance.now()-visto<700,P:()=>P,listo:()=>listo};document.documentElement.dataset.listo=1})();
