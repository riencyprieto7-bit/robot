// El cuerpo del presentador: cortina entre dos trajes, cambio al robot completo y el coro de 20. Trabaja DENTRO de comun/motor.js sin modificarlo:
// reemplaza desde fuera pon(), brazos() y cuadro(). Necesita antes: cuerpos/optica/r.js, comun/motor.js y presenta/capas/capas.js.
// ids: los 20 negocios y 'anfitrion' (cuerpo de la óptica con luces hueso y el emblema de window.EMBLEMA).
//   await TRAJE.listo                 motor, hoja del coro y primeros trajes listos
//   TRAJE.cortina(a,b,{x})  → promesa a queda a la izquierda del borde y b a la derecha (x=1 todo a, x=0 todo b)
//   TRAJE.x(v,suave)                  borde medido SOBRE EL ROBOT, como en el prototipo: v=(xDibujo+50)/900 (0 = todo b, 1 = todo a; puede pasarse). suave=true para la mano,
//                                     que llega a 10 por segundo. TRAJE.enX(clientX,clientY) da ese v para el punto tocado: el borde queda exacto bajo el dedo
//   TRAJE.suelta()                    el dedo se levantó: sigue un poco con lo que traía y, si quedó cerca del borde, cierra
//   TRAJE.barre(hasta,ms)   → promesa el borde se va solo hasta esa fracción del ANCHO DE #tv (0 y 1 = bordes de la pantalla)
//   await TRAJE.viste(id)   → true    viste entero (cortina de una vez y luego el cuerpo completo) · false si se pidió otro antes
//   TRAJE.anfitrion()                 vuelve al anfitrión
//   TRAJE.coro(modo,{mira:[u,v],g,marca})  modo espera|todos|grupo|no · g 0..4 · mira de -1 a 1, como el evento «cara»
//   TRAJE.duerme(si) deja prendidos emblema y orejas aunque la cara esté apagada · TRAJE.late() el emblema se hincha un momento
//   TRAJE.tocado(clientX,clientY)     id del chiquito tocado, o null · TRAJE.sitio(id) su caja en píxeles de #tv · TRAJE.rotulos() [[grupo,x,y]…]
// Avisos por el BUS: «cortina» {lleno:id|null,a,b,x} al llegar a un borde o salir de él · «traje» {id} al quedar vestido entero
const TRAJE=(()=>{
const P=window.PRENDAS,TV=document.getElementById('tv')||document.body,CX=x,CG=g,ANF='anfitrion',HUESO=[236,238,234],GR=P.grupos,IDS=GR.flatMap(q=>q[1]),EMB0=window.EMBLEMA||new Path2D(),RUTA=(document.currentScript&&document.currentScript.src||'presenta/traje.js').replace(/traje\.js.*$/,'');
const cu=id=>id==ANF?'optica':id,esId=id=>id==ANF||!!P.r[id],luz=id=>id==ANF?HUESO:P.r[id].luz,EMB={[ANF]:EMB0};
const emb=id=>EMB[id]||(EMB[id]=(()=>{const q=new Path2D(),r=P.r[id];q.addPath(new Path2D(r.e),new DOMMatrix().scale(r.ek*R.disco[2]/46));return q})());
const di=(t,d)=>{if(typeof avisa=='function')avisa(t,d)},QUIETO=()=>matchMedia('(prefers-reduced-motion: reduce)').matches,muro=()=>typeof MURO!='undefined'&&MURO,suena=()=>typeof SUENA!='undefined'&&SUENA;
const paredDe=id=>id==ANF?'#26282B':P.r[id].pared;

// ---------- trajes de la cortina: se bajan una vez (1,2 MB los 20) y se tienen abiertos 4 como máximo ----------
const bajado=new Map(),abierto=new Map();
const baja=(id,k=0)=>{if(!bajado.has(id))bajado.set(id,fetch(RUTA+'capas/'+id+'.webp').then(r=>{if(!r.ok)throw Error(id+' '+r.status);return r.blob()}).catch(e=>{bajado.delete(id);if(k<3)return esp(400*(k+1)).then(()=>baja(id,k+1));throw e}));return bajado.get(id)};
async function abre(id){id=cu(id);let q=abierto.get(id);if(q){abierto.delete(id);abierto.set(id,q);return q.p}q={im:null};abierto.set(id,q);q.p=baja(id).then(b=>createImageBitmap(b)).then(i=>{q.im=i;if(abierto.get(id)!=q){i.close();q.im=null}else poda();return q}).catch(e=>{if(abierto.get(id)==q)abierto.delete(id);throw e});return q.p}
let QUIERE=[];// los dos trajes que está esperando la última entrada: la poda no los toca, o el robot se queda sin cuerpo
function poda(){for(const[id,q]of abierto){if(abierto.size<=4)return;if(q.im&&id!=cu(C.a)&&id!=cu(C.b)&&!QUIERE.includes(id)){abierto.delete(id);q.im.close();q.im=null}}}

// ---------- cortina ----------
const C={on:false,a:ANF,b:ANF,x:1,meta:1,modo:'quieto',v:0,en:0,col:-1,lleno:undefined,XC:0,rx:0,rw:1090,ry:0};let entrando=0,paredAuto=true;
const tvW=()=>TV.offsetWidth||1080;
// punto de la pantalla → píxel de #tv, aunque la pantalla esté girada
function enTv(px,py){const q=TV.getBoundingClientRect(),a=(px-q.left)/q.width,c=(py-q.top)/q.height,[u,v]={0:[a,c],90:[c,1-a],180:[1-a,1-c],270:[1-c,a]}[GIRO||0];return[u*TV.offsetWidth,v*TV.offsetHeight]}
function cajaTv(el){const q=el.getBoundingClientRect(),a=enTv(q.left,q.top),b=enTv(q.right,q.bottom);return[Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.abs(a[0]-b[0]),Math.abs(a[1]-b[1])]}
const pon0=window.pon,brazos0=window.brazos,cuadro0=window.cuadro,CAB=R.cabeza,FIJA=CAB.map(()=>CAB[6]);
// v sobre el robot <-> fracción del ancho de #tv
const lugar=()=>{const r=cajaTv(cv);C.rx=r[0];C.ry=r[1];C.rw=r[2]||1090},enPx=()=>MA+400-450*gorK(),aTv1=v=>(C.rx+C.rw/cv.width*(enPx()+v*900*gorK()))/tvW(),deTv=f=>((f*tvW()-C.rx)*cv.width/C.rw-enPx())/(900*gorK());
let cuerpo=ANF,falta=new Set(),luzV=[...HUESO],porPoner=null,yaMotor=false;
const cual=n=>{const p=n.slice(0,3);return p=='tor'?0:p=='cab'?1:GS[p]&&GS[p][0]=='der'?3:2};
// dibuja lo mismo dos veces, cada una recortada a su lado: el corte queda derecho aunque el robot se meza
function partido(c,fa,fb){const X=c===CG?C.XC/2:C.XC,w=c.canvas.width,h=c.canvas.height;for(const[f,l,r]of[[fa,0,X],[fb,X,w]]){const a=Math.max(0,l),b=Math.min(w,r);if(b<=a)continue;if(a<=0&&b>=w){f();continue}const T=c.getTransform();c.save();c.setTransform(1,0,0,1,0,0);c.beginPath();c.rect(a,0,b-a,h);c.clip();c.setTransform(T);f();c.restore()}}
let sueno=false,latT=-9;// dormido: la cara apagada, pero el emblema y las luces de las orejas quedan prendidos
window.pon=(c,n,e,a=1)=>{if(!C.on){if(sueno&&c===CG&&n.endsWith('_b'))a=Math.max(a,.75);if(!I[n]&&n[0]!='c'&&n[0]!='t')n=(cual(n)==3?'exd00':'exi00')+(n.endsWith('_b')?'_b':'');return pon0(c,n,e,a)}
 if(sueno&&c===CG&&n.endsWith('_b'))a=Math.max(a,.75);if(a<=0)return;const k=cual(n);if(k==1&&c===CX&&a<1)return;const i=k*2+(n.endsWith('_b')?1:0),lado=id=>{const q=abierto.get(cu(id));if(!q||!q.im)return;const r=P.r[cu(id)],s=r.p[i],d=r.q[i];c.drawImage(q.im,s[0],s[1],s[2],s[3],d[0]*e,d[1]*e,d[2]*e,d[3]*e)};c.globalAlpha=a;if(C.a==C.b)lado(C.a);else partido(c,()=>lado(C.a),()=>lado(C.b))};
// un gesto que no está bajado no deja al robot sin brazo: usa el de siempre y lo manda traer
window.brazos=(i,d,s)=>{const q=(n,o)=>{if(!n||!falta.has(n))return n;if(!C.on)traeGestos([n]);return o};return brazos0(q(i,'exi'),q(d,'exd'),s)};
const llena0=CG.fillRect,pinta0=CG.fill,rgb=c=>`rgb(${c.map(Math.round)})`;
CG.fillRect=function(a,b,w,h){if(this.globalCompositeOperation!='source-in')return llena0.call(this,a,b,w,h);if(C.on&&C.a!=C.b)return partido(this,()=>{this.fillStyle=rgb(luz(C.a));llena0.call(this,a,b,w,h)},()=>{this.fillStyle=rgb(luz(C.b));llena0.call(this,a,b,w,h)});
 const m=C.on?luz(C.a):modo=='n'?luz(cuerpo||ANF):COL[modo];for(let i=0;i<3;i++)luzV[i]+=(m[i]-luzV[i])*(C.on?1:.12);this.fillStyle=rgb(luzV);llena0.call(this,a,b,w,h)};
CG.fill=function(p,r){if(!(p instanceof Path2D))return pinta0.call(this,p||'nonzero');if(p===window.EMBLEMA){if(sueno)this.globalAlpha=.9;const k=(performance.now()/1000-latT)/.75;if(k>0&&k<1){const z=1+.75*Math.sin(Math.PI*Math.sqrt(k));this.globalAlpha=1;this.fillStyle='#fff';this.scale(z,z)}}if(!C.on||p!==window.EMBLEMA)return pinta0.call(this,p,r);if(C.a==C.b)return pinta0.call(this,emb(C.a),r);partido(this,()=>pinta0.call(this,emb(C.a),r),()=>pinta0.call(this,emb(C.b),r))};

const quietaCab=t=>3-1.6*Math.sin(t*.7);
function mueve(dt){const W=tvW(),x0=C.x,ms=performance.now();
 if(C.modo=='dedo')C.x=C.meta;else if(C.modo=='mano')C.x+=(C.meta-C.x)*(1-Math.exp(-dt*13));
 else if(C.modo=='suelta'){C.x+=C.v*dt;C.v*=Math.exp(-dt*5.5);if(Math.abs(C.v)<.05||C.x<=0||C.x>=1){C.x=lim(C.x,0,1);if(C.x<.1||C.x>.9)barre(C.x<.5?0:1,200);else C.modo='quieto'}}
 else if(C.modo=='barre'){const k=Math.min(1,(ms-C.t0)/C.dur);C.x=lerp(C.de,C.meta,k<.5?4*k*k*k:1-(2-2*k)**3/2);if(k>=1){C.modo='quieto';const f=C.fin;C.fin=null;f&&f(true)}}
 C.x=lim(C.x,0,1);if(C.modo!='suelta')C.v+=((C.x-x0)/dt-C.v)*(1-Math.exp(-dt*22));const q=Math.min(1,Math.abs(C.v)/1.1);C.en+=(q-C.en)*(1-Math.exp(-dt*(q>C.en?26:7)));
 lugar();C.XC=Math.round((C.x*W-C.rx)/C.rw*cv.width/2)*2;if(C.x<=0)C.XC=-9999;if(C.x>=1)C.XC=99999;
 const M=muro(),m=M?M.malla():{w:45},co=Math.floor(C.x*W/m.w);if(co!=C.col){if(C.col>=0&&C.a!=C.b&&suena())suena().ficha(Math.abs(C.v));C.col=co}
 if(M&&paredAuto&&C.a!=C.b&&C.modo!='dedo'&&C.modo!='quieto')M.corte(C.x,C.y);
 const ll=C.a==C.b?C.a:C.XC>=870?C.a:C.XC<=230?C.b:null;if(ll!==C.lleno){C.lleno=ll;di('cortina',{lleno:ll,a:C.a,b:C.b,x:C.x})}}
// el borde se siente de fichas: mientras se mueve rápido (más de unos 150 px por segundo), los cuadritos del robot se voltean con los de la pared; quieto, el corte queda limpio
const TI=lienzo(520,1080),ti=TI.getContext('2d');
function pliega(){if(C.a==C.b||C.XC<=-500||C.XC>=cv.width+500)return;const X=C.XC,M=muro(),m=M?M.malla():{w:45,h:45},s=cv.width/C.rw,cw=m.w*s,ch=m.h*s;CX.setTransform(1,0,0,1,0,0);CX.globalAlpha=1;
 if(X>0&&X<cv.width){const d=CX.createLinearGradient(X,0,X+30,0);d.addColorStop(0,'rgba(8,9,10,.42)');d.addColorStop(1,'rgba(8,9,10,0)');CX.globalCompositeOperation='source-atop';CX.fillStyle=d;CX.fillRect(X,0,30,1080);CX.globalCompositeOperation='source-over'}
 const en=(C.en-.13)/.87;if(en<=0||QUIETO())return;const an=(1.1+en*1.9)*cw,c0=Math.floor(((X-an*1.3)+C.rx*s)/cw),c1=Math.floor(((X+an*1.3)+C.rx*s)/cw),x0=Math.round(c0*cw-C.rx*s),x1=Math.round((c1+1)*cw-C.rx*s),w=Math.min(TI.width,x1-x0),sg=Math.sign(C.v);
 ti.globalCompositeOperation='copy';ti.drawImage(cv,x0,0,w,1080,0,0,w,1080);const fy=C.y!=null?(C.y-C.ry)*s:480;
 for(let c=c0;c<=c1;c++){const a=Math.round(c*cw-C.rx*s),b=Math.min(x0+w,Math.round((c+1)*cw-C.rx*s)),W1=b-a;if(W1<4||b<250||a>850)continue;const cx=(a+b)/2;
  for(let f=Math.ceil((110+C.ry*s)/ch);f*ch-C.ry*s<1080;f++){const y=Math.round(f*ch-C.ry*s),h=Math.min(1080,Math.round((f+1)*ch-C.ry*s))-y,az=Math.sin(c*12.9+f*78.2)*.5,e=lim((X-sg*en*Math.abs(y+h/2-fy)*.09-cx)/(2*an)+.5+az*.12,0,1);if(e<=0||e>=1)continue;const co=Math.abs(Math.cos(Math.PI*e)),q=1-(1-co)*en;if(q>.97)continue;
   const w2=Math.max(3,W1*q);CX.clearRect(a,y,W1,h);CX.drawImage(TI,a-x0,y,W1,h,cx-w2/2,y,w2,h);CX.globalCompositeOperation='source-atop';CX.fillStyle=`rgba(8,9,10,${((1-q)*.5).toFixed(2)})`;CX.fillRect(a,y,W1,h);CX.globalCompositeOperation='source-over'}}}

let nC=0,cada=2,MED={motor:0,coro:0,n:0};
window.cuadro=ms=>{const pinta=ms-ant>=RIT0.ms,dt=Math.min(.05,(ms-ant)/1000)||.016,p0=performance.now();yaMotor=true;
 if(pinta){if(porPoner){porPoner();porPoner=null}if(entrando){giroT=3;giro+=(quietaCab(ms/1000)-giro)*(1-Math.exp(-dt*16));miraT=Math.max(miraT,ms/1000+.1)}if(C.on)mueve(dt)}
 cuadro0(ms);if(pinta&&C.on)pliega();const p1=performance.now();if(nC++%cada==0)pintaCoro(ms/1000);MED.motor+=p1-p0;MED.coro+=performance.now()-p1;MED.n++};

// ---------- entrar a la cortina ----------
let turnoC2=0,nX=0;
const brazosAbajo=()=>BR.izq.k<=.01&&BR.der.k<=.01;
async function entra(a,b,v){if(!yaMotor)await cargar;const n0=nX;QUIERE=[cu(a),cu(b)];entrando++;brazos0(0,0,9999);const t=performance.now();try{await Promise.all([abre(a),abre(b)]);while(!C.on&&performance.now()-t<520&&!(brazosAbajo()&&(Math.abs(giro-quietaCab(performance.now()/1000))<1||performance.now()-t>160)))await esp(16)}finally{entrando--}
 return()=>{const nueva=!C.on;C.a=a;C.b=b;const suyo=nX!=n0;if(v!=null&&!suyo){C.x=C.meta=v;C.v=0}C.lleno=undefined;if(nueva){C.on=true;C.col=-1;C.en=0;R.cabeza=FIJA;BR.izq.k=BR.der.k=0;COL.n=[...HUESO];C.modo=suyo?'dedo':'quieto';lugar()}paredes();poda()}}
function paredes(){const M=muro();if(!M||!paredAuto)return;M.color(paredDe(C.a),paredDe(C.b));M.corte(C.a==C.b?1:C.x,C.y)}
function corta(){const f=C.fin;C.fin=null;if(f)f(false)}
function barre(hasta,dur=420){corta();if(QUIETO())dur=1;return new Promise(r=>{Object.assign(C,{modo:'barre',de:C.x,meta:lim(hasta,0,1),t0:performance.now(),dur,fin:r});if(!C.on){C.modo='quieto';C.x=C.meta;C.fin=null;r(true)}})}
const ext=v=>v<=0?0:v>=1?1:lim(aTv1(v),0,1);
async function cortina(a,b,op={}){if(!esId(a)||!esId(b))throw Error('traje desconocido: '+a+' / '+b);pideV++;const yo=++turnoC2;if(C.on&&C.a==a&&C.b==b){if(op.x!=null){corta();lugar();C.x=C.meta=ext(op.x)}return true}
 // lo que ya se ve entero se queda quieto; solo cambia el lado escondido
 const v=op.x!=null?ext(op.x):C.on?null:cuerpo==a?1:cuerpo==b?0:.5,f=await entra(a,b,v).catch(e=>{console.warn('cortina',e);return null});if(!f||yo!=turnoC2)return false;f();const L=IDS.indexOf(b);if(L>=0)baja(IDS[(L+1)%IDS.length]).catch(()=>{});return true}
function xx(v,suave){v=+v||0;corta();lugar();nX++;const f=lim(aTv1(v),0,1);C.meta=f;if(suave)C.modo='mano';else{C.modo='dedo';if(!C.on)C.x=f;if(paredAuto&&C.on&&muro()&&C.a!=C.b)muro().corte(f,C.y)}if(ms_()-toqueT>200)mira(lim((v*900-450)/480,-1,1),.05,1)}
const ms_=()=>performance.now();

// ---------- robot completo ----------
const PRIMERO=/^(tor|cab|exi|exd|hol)/,DESPUES=['ges','ded','pul'];let pideV=0,cierraViejas=[];
async function pedazos(id){if(typeof PAQ=='undefined')return n=>fetch('cuerpos/'+id+'/r/'+n+'.webp').then(r=>{if(!r.ok)throw Error(n+' '+r.status);return r.blob()});
 // en internet cada cuerpo viene en un solo archivo
 if(pedazos.id==id)return pedazos.f;const k='cuerpos/'+id+'/r.bin',lo=()=>fetch(k).then(r=>r.ok?r.arrayBuffer():Promise.reject(Error(k+' '+r.status))),b=await(typeof CUERPO!='undefined'?CUERPO(k,lo):lo()),n=new DataView(b).getUint32(0),d=JSON.parse(new TextDecoder().decode(new Uint8Array(b,4,n)));pedazos.id=id;return pedazos.f=async m=>{if(!d[m])throw Error('falta '+m);return new Blob([new Uint8Array(b,4+n+d[m][0],d[m][1])],{type:'image/webp'})}}
async function trae(id,nom,vale){const f=await pedazos(id),J={},cola=[...nom];const uno=async()=>{while(cola.length&&vale()){const n=cola.shift();for(let k=0;;k++)try{const b=await f(n);let i=await createImageBitmap(b);if(window.CHICO){const j=await createImageBitmap(i,{resizeWidth:Math.ceil(i.width*.7),resizeHeight:Math.ceil(i.height*.7),resizeQuality:'high'});i.close();i=j}J[n]=i;break}catch(e){if(k>=2){console.warn('sin pieza',id,n,String(e));break}await esp(250*(k+1))}}};await Promise.all(Array.from({length:10},uno));if(vale())return J;Object.values(J).forEach(i=>i.close());return null}
const cierra=l=>l.forEach(i=>i&&i.close&&i.close());
const medidas=new Map(),cajasDe=id=>{if(!medidas.has(id))medidas.set(id,fetch('cuerpos/'+id+'/r.js').then(r=>r.text()).then(s=>JSON.parse(s.slice(s.indexOf('{'),s.lastIndexOf('}')+1)).cajas).catch(e=>{medidas.delete(id);throw e}));return medidas.get(id)};
let trayendo=new Set(),cuerpoPz='optica';// de qué cuerpo son las piezas que hay en I (null = ninguna)
async function traeGestos(l){const id=cuerpoPz,v=()=>id==cuerpoPz&&id!=null;l=l.filter(g=>falta.has(g)&&!trayendo.has(g));if(!l.length||!id)return;l.forEach(g=>trayendo.add(g));const J=await trae(id,Object.keys(R.cajas).filter(n=>l.includes(n.slice(0,3))&&!I[n]),v).catch(()=>null);l.forEach(g=>trayendo.delete(g));if(J&&v()){Object.assign(I,J);l.forEach(g=>falta.delete(g))}else if(J)cierra(Object.values(J))}
async function viste(id){if(!esId(id))throw Error('traje desconocido: '+id);const yo=++pideV,vale=()=>yo==pideV,q=cu(id);turnoC2++;MARCA=id==ANF?null:id;
 if(!C.on&&cuerpo==id)return true;const desde=C.on?null:cuerpo,mismas=cuerpoPz==q;let J=null,cj=null;
 const cuerpoYa=mismas?Promise.resolve(true):(async()=>{cj=await cajasDe(q);J=await trae(q,Object.keys(cj).filter(n=>PRIMERO.test(n)),vale);return!!J})().catch(e=>{console.warn('cuerpo',id,String(e));return false});
 try{if(!C.on){const f=await entra(desde||ANF,id,1);if(!vale())throw 0;f()}else if(C.lleno!=id&&C.a!=id&&C.b!=id){if(C.x>.02&&C.x<.98)await barre(C.x>=.5?1:0,170);if(!vale())throw 0;const der=C.x>=.5,f=await entra(der?C.a:id,der?id:C.b,der?1:0);if(!vale())throw 0;f()}
  // con la cortina puesta el cuerpo viejo ya no se ve: se cierra antes de abrir el nuevo, para no tener dos en memoria
  if(!mismas){cierra(Object.keys(I).map(n=>{const i=I[n];delete I[n];return i}));cuerpoPz=null;cuerpo=null}
  if(C.a!=C.b)await barre(C.a==id?1:0,460);if(!vale())throw 0;if(suena())suena().traje()}catch(e){if(e)console.warn(String(e));if(J)cierra(Object.values(J));else cuerpoYa.then(()=>J&&cierra(Object.values(J)));return false}
 const bien=await cuerpoYa;if(!vale()){if(J)cierra(Object.values(J));return false}if(!bien){di('traje',{id,completo:false});return true}// sin el cuerpo completo se queda en cortina: se ve igual, con los brazos quietos
 return new Promise(r=>{porPoner=()=>{if(!vale()){if(J)cierra(Object.values(J));return r(false)}
  if(J){Object.assign(R.cajas,cj);Object.assign(I,J);cuerpoPz=q;falta=new Set(Object.keys(GS).filter(g=>!PRIMERO.test(g)))}
  cuerpo=id;window.EMBLEMA=emb(id);luzV=[...luz(id)];COL.n=[...luz(id)];if(id!=ANF){COL.a=[...P.r[id].luz2]}else COL.a=[255,59,47];R.cabeza=CAB;giro=quietaCab(ant/1000);BR.izq.k=BR.der.k=0;BR.izq.q=BR.der.q=null;C.on=false;C.a=C.b=id;C.lleno=undefined;C.modo='quieto';libre=0;
  const M=muro();if(M&&paredAuto){M.color(paredDe(id),paredDe(id));M.corte(null)}di('traje',{id,completo:true});r(true);
  if(falta.size)setTimeout(()=>{if(vale())traeGestos(DESPUES)},350)}})}

// ---------- el coro: los 20 en un lienzo, de una sola hoja ----------
let cc=document.getElementById('coro');if(!cc){cc=document.createElement('canvas');cc.id='coro';cc.style.cssText='position:absolute;left:40px;right:40px;bottom:40px;width:1000px;height:330px';TV.insertBefore(cc,cv)}
const kc=cc.getContext('2d'),CO=IDS.map((id,i)=>({id,g:i>>2,m:i&3,vis:0,pr:0,al:0,h:1,hT:1,gx:0,gy:0,par:Math.random()*4,pu:0}));let hoja=null,modoC='no',op={},MARCA=null,camb=0,ojT=-9,ojP=[0,0],GE=null,toqueT=-9999,nLay=0;
addEventListener('pointermove',e=>{ojP=[e.clientX,e.clientY];ojT=toqueT=performance.now()},{passive:true});addEventListener('pointerdown',e=>{ojP=[e.clientX,e.clientY];ojT=toqueT=performance.now()},{passive:true});
// el tamaño lo manda la hoja de estilos; aquí se escoge cómo repartir para que cada grupo de 4 quede junto
function acomoda(){const w=cc.offsetWidth,h=cc.offsetHeight;if(!w||!h)return GE=null;const es=TV.getBoundingClientRect(),q=Math.min(1,Math.max(es.width,es.height)/Math.max(TV.offsetWidth,TV.offsetHeight)*devicePixelRatio||1),W=Math.round(w*q),H=Math.round(h*q);if(cc.width!=W||cc.height!=H){cc.width=W;cc.height=H}
 let me=null;for(const[co,fi]of[[20,1],[10,2],[5,4],[4,5]]){const s=Math.min(W/co/640,H/fi/1060);if(!me||s>me.s)me={co,fi,s}}me.cw=W/me.co;me.ro=(me.co==5||me.co==10)&&(modoC=='todos'||modoC=='grupo')&&h>300?52*q:0;me.ch=(H-me.ro)/me.fi;me.q=q;me.w=w;me.h=h;me.mo=modoC;return GE=me}
// la medida se guarda, pero no sirve si ya cambió la caja o el modo: los nombres quedaban puestos con la de la pantalla anterior
const alDia=()=>GE&&GE.mo==modoC&&GE.w==cc.offsetWidth&&GE.h==cc.offsetHeight?GE:acomoda();
const puesto=(o,G)=>{const c=G.co==20?o.g*4+o.m:G.co==10?o.g*2+(o.m&1):G.co==5?o.g:o.m,f=G.co==20?0:G.co==10?o.m>>1:G.co==5?o.m:o.g;return[(c+.5)*G.cw,G.ro+(f+1)*G.ch-G.ch*.02]};
function coro(m,o={}){if(!['espera','todos','grupo','no'].includes(m))throw Error('modo de coro: '+m);if(m!=modoC||m=='grupo'&&o.g!=op.g){camb=performance.now()/1000;CO.forEach(q=>{const G=GE||{co:10},u=modoC=='no'||m=='no';q.de=camb+(QUIETO()?0:u?(m=='no'?4-q.g:q.g)*.1+q.m*.035:.05*Math.hypot(...(()=>{if(!GE||performance.now()-toqueT>900)return[q.g*2-4,q.m];const b=cc.getBoundingClientRect(),[a,c]=puesto(q,GE);return[(a/cc.width-(ojP[0]-b.left)/b.width)*10,(c/cc.height-(ojP[1]-b.top)/b.height)*3]})()))})}
 modoC=m;op={...o};if(o.marca!==undefined)MARCA=o.marca}
const suma=(a,b,k)=>a+(b-a)*k;
function pintaCoro(t){if(!hoja)return;if(modoC=='no'&&CO.every(o=>o.vis<.01)){if(cc.dataset.v!='0'){kc.setTransform(1,0,0,1,0,0);kc.clearRect(0,0,cc.width,cc.height);cc.dataset.v='0'}pintaCoro.t=t;return}
 cc.dataset.v='1';if(!GE||GE.mo!=modoC||nLay++%15==0)acomoda();const G=GE;if(!G)return;const dt=Math.min(.15,t-(pintaCoro.t||t)),k=v=>1-Math.exp(-dt*v),D=P.r,s=G.s;pintaCoro.t=t;
 // a quién miran: la persona de la cámara, el dedo, o el robot grande mientras habla
 const re=cc.getBoundingClientRect(),ahora=performance.now();let foco=null;if(ahora-ojT<3500){const[a,b]=enTv(...ojP),[u,v]=cajaTv(cc);foco=[(a-u)*G.q,(b-v)*G.q]}else if(op.mira){const[u,v]=cajaTv(cc);foco=[((op.mira[0]+1)/2*TV.offsetWidth-u)*G.q,((op.mira[1]+1)/2*TV.offsetHeight-v)*G.q]}else if(hablando){const[u,v]=cajaTv(cc);foco=[(C.rx+C.rw/2-u)*G.q,(400-v)*G.q]}
 kc.setTransform(1,0,0,1,0,0);kc.globalAlpha=1;kc.globalCompositeOperation='source-over';kc.clearRect(0,0,cc.width,cc.height);const esc=G.cw*2.2;
 for(const o of CO){const ya=t>=(o.de||0),sel=o.id==MARCA&&modoC!='espera',gr=modoC=='grupo';if(ya){o.vis+=((modoC=='no'?0:1)-o.vis)*k(9);o.pr+=((modoC=='espera'||modoC=='no'?0:gr&&op.g!=null?(o.g==op.g?1:.22):1)-o.pr)*k(10)}o.al+=((sel||gr&&o.g==op.g?1:0)-o.al)*k(9);if(o.vis<.01)continue;
  const[X0,Y0]=puesto(o,G),z=s*(1+o.al*.05),re1=Math.sin(t*1.5+o.g*1.7+o.m*2.3),Y=Y0+(1-o.vis)*G.ch*.9-o.al*G.ch*.018,q=D[o.id].c;
  let gx=0,gy=0;if(foco){gx=lim((foco[0]-X0)/esc,-1,1);gy=lim((foco[1]-(Y0-760*s))/esc,-1,1)}else if(o.pr>.5){const n=Math.floor(t/2.7+o.g*.37+o.m*.61),a=Math.sin(n*91.7+o.g*13+o.m*7)*43758;gx=((a-Math.floor(a))-.5)*1.1}
  o.gx+=(gx-o.gx)*k(12);o.gy+=(gy-o.gy)*k(12);if(o.pr<.4)o.hT=1;else if(o.gx<-.42)o.hT=0;else if(o.gx>.42)o.hT=2;else if(Math.abs(o.gx)<.3)o.hT=1;o.h+=(o.hT-o.h)*k(16);if(Math.abs(o.hT-o.h)<.03)o.h=o.hT;
  if(t>o.par+.16){o.par=t+1.8+((Math.sin(t*37+o.g*5+o.m)*999)%1+1)%1*3.5}const pa=t>o.par&&t<o.par+.16?1-Math.abs((t-o.par)/.08-1):0;
  const pieza=(p,dx,dy,a)=>{if(a<=.01)return;kc.globalAlpha=a;kc.drawImage(hoja,p[0],p[1],p[2],p[3],p[4]+dx,p[5]+dy,p[6],p[7])};
  kc.setTransform(z,0,0,z*(1+re1*.004),X0-400*z,Y-1080*z);pieza(q[0],0,0,o.vis);
  // emblema: apagado respira, prendido queda firme
  kc.save();kc.translate(R.disco[0],R.disco[1]);kc.globalAlpha=o.vis*suma(.3+.25*re1,1,o.pr);kc.fillStyle=rgb(D[o.id].luz);kc.fill(emb(o.id),'evenodd');kc.restore();
  const bo=Math.sin(t*1.5-.5+o.g*1.7+o.m*2.3)*4+(1-o.pr)*12,h0=Math.min(1,Math.floor(o.h)),hf=o.h-h0;pieza(q[1+h0],0,bo,o.vis);if(hf>.02)pieza(q[2+h0],0,bo,o.vis*hf);
  if(o.pr<.98){kc.globalAlpha=1;kc.globalCompositeOperation='source-atop';kc.fillStyle=`rgba(20,21,23,${((1-o.pr)*.62).toFixed(3)})`;kc.fillRect(80,60,640,1020);kc.globalCompositeOperation='source-over'}
  const A=CAB[P.cab[h0]],B=CAB[P.cab[Math.min(2,h0+1)]],pt=n=>[suma(A[n][0],B[n][0],hf),suma(A[n][1],B[n][1],hf)],c=pt('o'),ex=pt('x'),em=pt('mx'),ez=pt('z');kc.transform((ex[0]-em[0])/220,(ex[1]-em[1])/220,-(ez[0]-c[0])/88,-(ez[1]-c[1])/88,c[0],c[1]+bo);
  kc.globalAlpha=o.vis;const ab=Math.max(0,(o.pr-.15)/.85)*(1-pa*.92),lx=o.gx*9,ly=o.gy*5,cl=`rgba(236,238,234,${suma(.42,1,o.pr).toFixed(2)})`;kc.lineCap='round';
  for(const u of[-1,1]){const cx=u*63+lx,cy=-13+ly;if(ab<.16){kc.strokeStyle=cl;kc.lineWidth=9;kc.beginPath();kc.moveTo(cx-28,cy+4);kc.quadraticCurveTo(cx,cy+20,cx+28,cy+4);kc.stroke()}else{kc.fillStyle=cl;kc.beginPath();kc.ellipse(cx,cy,41,47*ab,0,0,7);kc.fill();kc.fillStyle='#141012';kc.beginPath();kc.ellipse(cx+o.gx*15,cy+o.gy*15,23,24*Math.min(1,ab*1.15),0,0,7);kc.fill();if(ab>.6){kc.fillStyle='#fff';kc.beginPath();kc.arc(cx+o.gx*15-8,cy+o.gy*15-9,8,0,7);kc.fill()}}}
  if(o.pr>.3){kc.strokeStyle=cl;kc.lineWidth=12;const r=31+o.al*8;kc.beginPath();kc.moveTo(-r+lx*.6,56);kc.quadraticCurveTo(lx*.6,86+o.al*10,r+lx*.6,56);kc.stroke()}}
 kc.globalAlpha=1}
const sitio=id=>{const o=CO.find(q=>q.id==id);if(!o||!alDia())return null;const[a,b]=cajaTv(cc),[X,Y]=puesto(o,GE),q=GE.q;return{x:a+(X-GE.cw/2)/q,y:b+(Y-GE.ch*.98)/q,w:GE.cw/q,h:GE.ch/q}};
const CORTO=['Salud','Trámites','Motor','Estilo','Servicio'];function rotulos(){if(modoC!='todos'&&modoC!='grupo'||!acomoda()||!GE.ro)return[];const[a,b]=cajaTv(cc),q=GE.q,w=GE.w/5;kc.save();kc.setTransform(1,0,0,1,0,0);kc.font='700 34px Manrope';const L=CORTO.map((t,i)=>[t,Math.round(a+(i+.5)*w-kc.measureText(t).width/2),Math.round(b+8)]);kc.restore();return L}
function tocado(px,py){if(modoC=='no'||!alDia())return null;const[a,b]=enTv(px,py),[u,v,w,h]=cajaTv(cc),X=(a-u)*GE.q,Y=(b-v)*GE.q-GE.ro;if(Y<0)return null;if(a<u||b<v||a>u+w||b>v+h)return null;const c=Math.min(GE.co-1,X/GE.cw|0),f=Math.min(GE.fi-1,Y/GE.ch|0);return(CO.find(o=>{const p=puesto(o,GE);return(p[0]/GE.cw|0)==c&&Math.round((p[1]-GE.ro+GE.ch*.02)/GE.ch)-1==f})||{}).id||null}

const listo=(async()=>{const h=fetch(RUTA+'capas/coro.webp').then(r=>{if(!r.ok)throw Error('coro '+r.status);return r.blob()}).then(b=>createImageBitmap(b)).then(i=>hoja=i);await Promise.all([h,cargar,abre(ANF),baja('clinica'),baja('banco')]);
 // el motor abre las 366 piezas; las de frasco y perfume aquí no se usan: se sueltan (18 MB menos) y vuelven si alguien las pide
 for(const n of Object.keys(I))if(/^(fra|oli)/.test(n)){I[n].close&&I[n].close();delete I[n]}falta=new Set(Object.keys(GS).filter(g=>!I[g+'00']));
 (async()=>{await esp(1500);for(const id of IDS)await baja(id).catch(()=>{})})();return true})();
return{listo,cortina,x:xx,duerme(v){sueno=!!v},late(){latT=performance.now()/1000},suelta(){if(C.modo=='dedo'||C.modo=='mano'){C.v=QUIETO()?0:lim(C.v,-2.2,2.2);C.modo='suelta'}},barre,viste,anfitrion:()=>viste(ANF),coro,tocado,sitio,
 enX:(px,py)=>{const[a,b]=enTv(px,py);C.y=b;lugar();return deTv(a/tvW())},rotulos,ids:IDS,grupos:GR,datos:Object.fromEntries(IDS.map(i=>[i,{nombre:P.r[i].nombre,color:P.r[i].color,pared:P.r[i].pared,tinta:P.r[i].tinta,luz:P.r[i].luz}])),
 pared(si){paredAuto=!!si},ritmo(n){cada=Math.max(1,n|0)},get estado(){return{cuerpo:C.on?null:cuerpo,cortina:C.on?{a:C.a,b:C.b,x:C.x,lleno:C.lleno}:null,coro:modoC}},
 mide(){const n=MED.n||1,o={cuadros:MED.n,motor:+(MED.motor/n).toFixed(2),coro:+(MED.coro/n).toFixed(2),mb:+([...Object.values(I),...[...abierto.values()].map(q=>q.im),hoja].reduce((a,i)=>a+(i&&i.width?i.width*i.height*4:0),0)/1e6).toFixed(1),abiertos:abierto.size,piezas:Object.keys(I).length};MED={motor:0,coro:0,n:0};return o}}})();
