// Cámara del presentador: la mano mueve la cortina, la cara lo hace sonreír y la presencia lo despierta. Todo es una mejora: si algo falla, avisa y se sigue con el dedo.
// La imagen no se guarda, no se envía y no se muestra; los análisis corren en vision-hilo.js. Se pide la cámara, nunca el micrófono.
//
//   await VISION.prende()  → true si ya está viendo; false si no se pudo (el porqué llega en «camara»)
//   VISION.apaga()         → suelta la cámara y el hilo de una vez
//   VISION.espejo(cara)    → la cara de la persona pasada a los valores de EMO.espejo del motor
//
// Avisos (por avisa(tipo,dato) si la página lo tiene; si no, por BUS):
//   camara    {estado,bien}  pidiendo · cargando · prendida · sin-cara (sigue, pero sin copiar gestos) · apagada
//                            y sin remedio: permiso · no-hay · ocupada · lenta · falla
//   mano      {x,y,seguro}   0 a 1, como en un espejo: x=0 es la izquierda de la pantalla. Llega suavizada, hasta 60 veces por segundo. seguro=0 una sola vez: la bajó o se perdió
//   cara      {u,v,so,ab,ce} u,v de -1 a 1, listos para mira(u,v); so sonrisa 0 a 1, ab boca abierta 0 a 1, ce cejas -1 (fruncidas) a 1 (arriba)
//   mirada    {u,v}          lo mismo pero sale también del cuerpo, así los ojos siguen a la persona aunque la cara esté apagada o de lado
//   presencia {hay,cerca}    solo cuando cambia. Al apagar la cámara NO se avisa «no hay»: apagarla no quiere decir que la persona se fue
(function(){'use strict';
const HILO=new URL('vision-hilo.js?v=18',document.currentScript.src).href,CADA=100,LENTO=90,VENTANA=3000,ASIENTA=1500,ZONA=.02,MAX=640;
const avisar=(t,d)=>{if(typeof avisa=='function')avisa(t,d);else if(typeof BUS!='undefined')BUS.dispatchEvent(new CustomEvent(t,{detail:d}))};
const lim=(v,a=0,b=1)=>v<a?a:v>b?b:v,ya=()=>performance.now();
let vez=0,curso=null,estado='apagada',flujo=null,video=null,hilo=null,reloj=0,cuadro=0,flojo=-1e9,sola=-1e9;   // cuándo fue la última vez que el equipo se vio lento; se olvida a los 10 minutos
const hace=t=>ya()-t<6e5;
let caja=null,cajon=null,ocupado=0,tFoto=0,turno=0,conCara=false,M=[],desde=0,ultimoCuadro=0,tCuadro=0,info={};
const BIEN={pidiendo:1,cargando:1,prendida:1,'sin-cara':1,apagada:1};
const pon=e=>{if(e==estado)return;estado=e;avisar('camara',{estado:e,bien:!!BIEN[e]})};

// ---------- prender y apagar ----------
const suelta=()=>{vez++;corta();curso=null;clearTimeout(reloj);cancelAnimationFrame(cuadro);cuadro=0;
 flujo?.getTracks().forEach(t=>{t.onended=null;t.stop()});flujo=null;if(video){video.srcObject=null;video.remove();video=null}
 hilo?.terminate();hilo=null;if(mano){const m=mano;mano=null;avisar('mano',{x:m.px,y:m.py,seguro:0})}limpia()};
const apaga=(e='apagada')=>{if(!curso&&!flujo&&!hilo)return;suelta();pon(BIEN[e]?'apagada':e)};
let corta=()=>{};const prende=()=>curso||(curso=Promise.race([arranca(++vez),new Promise(r=>corta=()=>r(false))]));   // si la apagan a mitad de camino, contesta false de una
const camara=async()=>{const q=v=>navigator.mediaDevices.getUserMedia({video:v,audio:false});
 try{return await q({facingMode:'user',width:{ideal:640},height:{ideal:480},frameRate:{ideal:30,max:30}})}catch(e){if(!/Overconstrained|NotFound/.test(e.name))throw e;return q(true)}};
const PORQUE={NotAllowedError:'permiso',SecurityError:'permiso',NotFoundError:'no-hay',OverconstrainedError:'no-hay',NotReadableError:'ocupada',AbortError:'ocupada'};
const nace=dl=>new Promise((si,no)=>{let t=setTimeout(()=>no(Error('no baja')),90000);const h=hilo=new Worker(HILO);
 h.onerror=e=>{e.preventDefault?.();clearTimeout(t);no(Error('hilo'))};
 h.onmessage=({data:d})=>{clearTimeout(t);if(h!=hilo)return;if(d.bajado)t=setTimeout(()=>no(Error('pegado')),25000);else if(d.listo){conCara=d.cara;info={dl:d.dl};si()}else no(Error(d.fallo||'hilo'))};
 h.postMessage({abre:1,cara:!hace(flojo),sola:hace(sola),dl})});
async function arranca(n){const mal=e=>{if(n==vez){suelta();pon(e)}return false};
 if(!navigator.mediaDevices?.getUserMedia||!window.Worker||!window.createImageBitmap)return mal('no-hay');
 pon('pidiendo');let f;try{f=await camara()}catch(e){return mal(PORQUE[e.name]||'falla')}
 if(n!=vez){f.getTracks().forEach(t=>t.stop());return false}   // la apagaron mientras pedía permiso
 flujo=f;f.getVideoTracks()[0].onended=()=>{if(n==vez)apaga('ocupada')};pon('cargando');
 // va en la página, de 2 puntos y sin tocar nada: algunos navegadores no avanzan un video que no está puesto
 video=document.createElement('video');Object.assign(video,{muted:true,playsInline:true,autoplay:true});video.setAttribute('playsinline','');video.setAttribute('aria-hidden','true');
 video.style.cssText='position:fixed;left:0;bottom:0;width:2px;height:2px;opacity:.01;pointer-events:none';video.srcObject=f;document.body.append(video);video.play().catch(()=>{});
 // bajar puede demorar según el internet; armar, no: si la tarjeta gráfica se queda pegada, se vuelve a empezar con el procesador
 let va=false;for(const dl of['GPU','CPU'])if(!va&&n==vez)try{await nace(dl);va=true}catch(e){if(n!=vez)return false;info.err=String(e.message);hilo?.terminate();hilo=null;if(e.message!='pegado')break}
 if(!va)return mal('falla');
 if(n!=vez)return false;hilo.onmessage=({data})=>{if(n==vez)llega(data)};hilo.onerror=()=>{if(n==vez)apaga('falla')};
 limpia();ocupado=0;turno=0;M=[];desde=tCuadro=ya();ultimoCuadro=-1;pon(conCara?'prendida':'sin-cara');tic(n);return true}

// ---------- 10 análisis por segundo, uno a la vez; si el hilo va atrasado se salta el turno, no se hace fila ----------
// para la cara se manda solo el pedazo donde está la cabeza de la persona que se sigue: así no se le copia el gesto a otro, y de lejos se ve mejor
const foto=async que=>{const w=video.videoWidth,h=video.videoHeight,k=Math.min(1,MAX/Math.max(w,h));caja=null;
 if(que=='cara'&&yo&&ya()-yo.t<700){const l=Math.min(w,h,Math.max(120,yo.an*1.7)),b=cajon;
  // el pedazo se deja quieto mientras la cabeza siga adentro, porque el modelo busca la cara donde la dejó
  if(!b||l>b.l*1.35||l<b.l*.72||Math.abs(yo.nx-b.x-b.l/2)>b.l*.14||Math.abs(yo.ny-b.y-b.l/2)>b.l*.14)cajon={l:Math.round(l),x:Math.round(lim(yo.nx-l/2,0,w-l)),y:Math.round(lim(yo.ny-l/2,0,h-l))};
  caja=cajon;const q=Math.min(320,caja.l);try{return await createImageBitmap(video,caja.x,caja.y,caja.l,caja.l,{resizeWidth:q,resizeHeight:q,resizeQuality:'low'})}catch{caja=null}}
 if(k==1)return createImageBitmap(video);
 try{return await createImageBitmap(video,{resizeWidth:Math.round(w*k),resizeHeight:Math.round(h*k),resizeQuality:'low'})}
 catch{const c=document.createElement('canvas');c.width=Math.round(w*k);c.height=Math.round(h*k);c.getContext('2d').drawImage(video,0,0,c.width,c.height);return createImageBitmap(c)}};
async function tic(n){if(n!=vez)return;const a=ya();reloj=setTimeout(tic,CADA,n);
 if(ocupado){if(a-ocupado>15000)apaga('falla');return}
 if(video.readyState<2||video.currentTime===ultimoCuadro){if(a-tCuadro>6000)apaga('ocupada');else if(video.paused)video.play().catch(()=>{});return}
 ultimoCuadro=video.currentTime;tCuadro=a;ocupado=a;
 // se turnan cuerpo y cara; con la mano arriba el cuerpo va tres de cada cuatro, para que la cortina no se atrase
 const que=conCara&&(mano?++turno%4==0:++turno%2==0)?'cara':'cuerpo';
 try{const im=await foto(que);if(n!=vez)return im.close();hilo.postMessage({que,im},[im])}catch{ocupado=0}}

function llega(d){tFoto=ocupado||ya();ocupado=0;if(d.err){info.err=d.err;if(++info.mal>8)apaga('falla');return}info.mal=0;info.dl=d.dl;info.paradas=d.paradas;
 if(!d.aparte)mide(d.ms,d.que);if(!video)return;
 W=video.videoWidth;H=video.videoHeight;d.que=='cara'?deCara(d.c):deCuerpo(d.G)}
// si el promedio de 3 segundos pasa de 90 ms, primero se apaga la cara; si sigue igual, se apaga todo.
// Antes de llegar ahí, al pasar de 55 ms se busca a una sola persona en vez de dos, que cuesta un tercio menos
function mide(ms,que){const a=ya();if(a-desde<ASIENTA)return;M.push([a,ms,que]);while(M[0]&&a-M[0][0]>VENTANA)M.shift();
 if(a-desde-ASIENTA<VENTANA||M.length<3)return;const p=M.reduce((s,m)=>s+m[1],0)/M.length;
 if(p>55&&!hace(sola)){sola=a;hilo.postMessage({sola:1});if(p<=LENTO){M=[];desde=a;return}}
 if(p<=LENTO)return;
 flojo=a;if(conCara){conCara=false;hilo.postMessage({sinCara:1});M=[];desde=a;pon('sin-cara')}else apaga('lenta')}

// ---------- lo que se saca de cada análisis ----------
let W=640,H=480,mano=null,yo=null,hay=false,cerca=false,vistos=0,tVisto=0,tMano=0,tCara=-1e9,cejas0=null,G={},mir={u:0,v:0};
function limpia(){caja=cajon=null;mano=null;yo=null;hay=cerca=false;vistos=0;tVisto=tMano=0;tCara=-1e9;cejas0=null;G={};mir={u:0,v:0}}
// zona muerta: lo que se mueve menos del 2 % es temblor
const quieto=(v,n,z=ZONA)=>v===undefined?n:Math.abs(n-v)<=z?v:n-Math.sign(n-v)*z;
// 0 nariz · 1,2 orejas · 3,4 hombros · 5,6 codos · 7,8 muñecas · 9,10 cadera, en puntos de la imagen
const persona=p=>{const q=i=>({x:p[i*3]*W,y:p[i*3+1]*H,s:p[i*3+2]}),d=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),h1=q(3),h2=q(4);if(Math.max(h1.s,h2.s)<.4)return null;
 const h={x:(h1.x+h2.x)/2,y:(h1.y+h2.y)/2},c1=q(9),c2=q(10),c={x:(c1.x+c2.x)/2,y:(c1.y+c2.y)/2},torso=Math.min(c1.s,c2.s)>.5?d(h,c)*.7:0;
 return{q,h,nariz:q(0),an:Math.max(d(h1,h2),torso,d(q(1),q(2))*1.9)}};   // «an»: ancho de hombros, aunque esté de medio lado
function deCuerpo(L){const a=ya(),P=(L||[]).map(persona).filter(p=>p&&p.an>.05*Math.max(W,H));
 // se sigue a la persona más grande, sin brincar entre dos parecidas
 let p=P.sort((x,y)=>y.an-x.an)[0];if(p&&yo&&P.length>1){const z=P.find(k=>Math.hypot(k.h.x-yo.x,k.h.y-yo.y)<yo.an*.6);if(z&&z.an>p.an*.77)p=z}
 if(!p){soltarMano(a);return presencia(a,0)}
 yo={x:p.h.x,y:p.h.y,an:p.an,nx:p.nariz.x,ny:p.nariz.y,t:a};presencia(a,p.an/Math.max(W,H));
 if(a-tCara>600&&p.nariz.s>.4)mirar(p.nariz.x,p.nariz.y);
 // la mano cuenta si está levantada: por encima del codo y a la altura del pecho o más
 let m=null;for(const[l,c,k]of[['a',5,7],['b',6,8]]){const co=p.q(c),mu=p.q(k),era=mano&&mano.l==l,s=Math.min(mu.s,Math.max(co.s,.5)),sube=(co.y-mu.y)/p.an,alto=(p.h.y-mu.y)/p.an+(era?.25:0);
  if(s<(era?.4:.65)||mu.x<0||mu.x>W||mu.y<-.03*H||sube<(era?.02:.25)||alto<-.5)continue;if(!m||alto>m.alto)m={l,s,alto,x:mu.x,y:mu.y}}
 if(!m)return soltarMano(a);tMano=a;
 // qué tan lejos del pecho está, medido en hombros: así da igual si la persona está cerca o lejos. Si el borde de la imagen queda antes, ese es el tope
 const dx=p.h.x-m.x,al=Math.max(.45*p.an,Math.min(1.15*p.an,(dx>0?p.h.x:W-p.h.x)*.88)),x0=.5+.5*dx/al,y=lim((m.y-p.h.y+1.4*p.an)/(2.2*p.an),-ZONA,1+ZONA);
 // va un poquito adelante, a la velocidad que lleva la mano, para tapar lo que se demoró el análisis
 let va=0;if(mano)va=mano.va*.4+.6*(x0-mano.x0)/Math.max(.04,(tFoto-mano.t0)/1000);
 const x=lim(x0+(Math.abs(va)>.12?lim(va*Math.min(.25,(a-tFoto+90)/1000),-.12,.12):0),-ZONA,1+ZONA);
 if(!mano)mano={x,y,px:lim(x),py:lim(y),n:0};mano.va=va;mano.x0=x0;mano.t0=tFoto;mano.l=m.l;mano.s=m.s;mano.x=quieto(mano.x,x);mano.y=quieto(mano.y,y);
 if(++mano.n>1){dice();if(!cuadro){tC=a;cuadro=requestAnimationFrame(desliza)}}}
const soltarMano=a=>{if(mano&&a-tMano>450){const m=mano;mano=null;if(m.n>1)avisar('mano',{x:m.px,y:m.py,seguro:0})}};
const dice=()=>avisar('mano',{x:mano.px,y:mano.py,seguro:+mano.s.toFixed(2)});
// entre un análisis y otro la mano se desliza, para que la cortina no vaya a saltos
let tC=0;const desliza=()=>{const a=ya(),k=1-Math.exp(-Math.min(100,a-tC)/45);tC=a;if(!mano){cuadro=0;return}cuadro=requestAnimationFrame(desliza);
 const x=lim(mano.x),y=lim(mano.y),dx=x-mano.px,dy=y-mano.py;if(Math.abs(dx)+Math.abs(dy)<.0015)return;mano.px+=dx*k;mano.py+=dy*k;dice()};

const mirar=(x,y)=>{const u=lim((.5-x/W)*2.4,-1,1),v=lim((y/H-.45)*1.6,-1,1);mir={u:quieto(mir.u,u,.04),v:quieto(mir.v,v,.04)};avisar('mirada',{...mir})};
function deCara(c){const a=ya();if(!c){cajon=null;return}const x=caja?caja.x+c.x*caja.l:c.x*W,y=caja?caja.y+c.y*caja.l:c.y*H,an=c.w*(caja?caja.l:W);
 // si el cuerpo ya escogió a alguien, la cara de otro no cuenta
 if(yo&&a-yo.t<700&&Math.hypot(x-yo.nx,y-yo.ny)>yo.an*.8)return;
 tCara=a;presencia(a,an*2.7/Math.max(W,H));mirar(x,y);
 // cada quien tiene las cejas a una altura distinta: se aprende la suya y se copia el cambio
 cejas0=cejas0===null?c.cejas:cejas0+(c.cejas-cejas0)*(c.cejas<cejas0?.12:.015);
 const ce=(c.cejas-cejas0)*2.8,n={so:lim((c.son-.12)/.55),ab:lim((c.boca-.05)/.5),ce:lim(ce-lim(ce,-.12,.12),-1,1)};for(const k in n)G[k]=quieto(G[k],G[k]===undefined?n[k]:G[k]+(n[k]-G[k])*.6);
 avisar('cara',{u:mir.u,v:mir.v,so:G.so,ab:G.ab,ce:G.ce})}
function presencia(a,t){const h0=hay,c0=cerca;
 if(t){vistos++;tVisto=a;if(vistos>1)hay=true;cerca=hay&&t>(cerca?.16:.2)}   // .2 del lado largo es más o menos metro y medio con una cámara común
 else if(a-tVisto>1500){vistos=0;hay=cerca=false;yo=null;cejas0=null;G={}}else if(!hay&&a-tVisto>500)vistos=0;
 if(hay!=h0||cerca!=c0)avisar('presencia',{hay,cerca})}

const fuera=()=>apaga();addEventListener('pagehide',fuera);document.addEventListener('visibilitychange',()=>{if(document.hidden)apaga()});
window.VISION={prende,apaga:()=>apaga(),espejo:c=>({so:.45+.65*c.so,ab:.55*c.ab,ce:1.1*c.ce,pb:.1+.35*c.so,an:1+.2*c.so}),
 get estado(){return estado},get prendida(){return estado=='prendida'||estado=='sin-cara'},
 medida:()=>({ms:M.length?+(M.reduce((s,m)=>s+m[1],0)/M.length).toFixed(1):0,porSegundo:M.length>1?+((M.length-1)*1000/(M[M.length-1][0]-M[0][0])).toFixed(1):0,conCara,sola:hace(sola),...info})}})();
