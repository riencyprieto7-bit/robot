// Hilo aparte de la cámara del presentador: busca el cuerpo (para la mano) y la cara (para el espejo), uno a la vez.
// Motor y modelos de Google (Apache-2.0) que ya viajan con el probador de gafas y con probar/. No reconoce a nadie: solo saca posiciones.
// Entra {abre,cara,sola,dl} · {que:'cuerpo'|'cara',im} · {sola} · {sinCara}      Sale {bajado} · {listo,cara,dl} · {fallo} · {que,ms,G|c}

// ---- candado de red, ANTES de cargar el motor ----
// Este motor manda estadísticas de uso a Google cada minuto (no la imagen, pero sí sale algo). Aquí adentro solo se puede pedir a la misma casa;
// a lo demás se le contesta «listo» sin que salga nada, para que no reintente.
const casa=u=>{try{const x=new URL(typeof u=='string'?u:u.url||String(u),self.location);return/^(data|blob):$/.test(x.protocol)||x.origin==self.location.origin}catch{return false}};
let paradas=0;const pide=self.fetch.bind(self);
self.fetch=(u,o)=>casa(u)?pide(u,o):(paradas++,Promise.resolve(new Response('',{status:200})));
if(self.XMLHttpRequest){const abre=XMLHttpRequest.prototype.open;XMLHttpRequest.prototype.open=function(m,u,...r){if(!casa(u)){paradas++;throw Error('cerrado')}return abre.call(this,m,u,...r)}}
for(const k of['WebSocket','EventSource','WebTransport'])try{self[k]=undefined}catch{}

// ---- motor: en la Mac y en la app está en /mp; en el sitio, al lado, en probador/mp ----
const raiz=self.location.pathname.startsWith('/presenta/'),MPS=['/mp',new URL('../probador/mp',self.location).href];if(!raiz)MPS.reverse();
let MP='';for(const m of MPS)try{importScripts(m+'/vision_bundle.js');MP=m;break}catch{}
const V=self.Vision,POSE=new URL('../probar/mp/pose_landmarker_lite.task',self.location).href;
let base=null,dl='GPU',t0=0,cuerpo=null,cara=null,ciego=0,vio=false,sola=false;

const haz={
 cuerpo:d=>V.PoseLandmarker.createFromOptions(base,{baseOptions:{modelAssetPath:POSE,delegate:d},runningMode:'VIDEO',numPoses:sola?1:2,minPoseDetectionConfidence:.55,minPosePresenceConfidence:.55,minTrackingConfidence:.5}),
 cara:d=>V.FaceLandmarker.createFromOptions(base,{baseOptions:{modelAssetPath:MP+'/face_landmarker.task',delegate:d},runningMode:'VIDEO',numFaces:1,outputFaceBlendshapes:true})};
const corre=(l,im)=>l.detectForVideo(im,t0=Math.max(t0+1,performance.now()));
// la primera pasada de cada modelo es la más lenta (arma los programas de la gráfica): se hace en vacío, antes de avisar que está listo
const calienta=l=>{const c=new OffscreenCanvas(640,480),x=c.getContext('2d');x.fillStyle='#777';x.fillRect(0,0,640,480);corre(l,c);corre(l,c)};
// se baja todo primero (queda en la memoria del navegador), para saber si lo que se demora es el internet o el equipo
const baja=c=>Promise.all([MP+'/vision_wasm_internal.js',MP+'/vision_wasm_internal.wasm',POSE,...(c?[MP+'/face_landmarker.task']:[])].map(u=>self.fetch(u).then(r=>r.arrayBuffer()).catch(()=>0)));
const abre=async conCara=>{
 if(!V)throw Error('no está el motor');base=await V.FilesetResolver.forVisionTasks(MP);
 try{cuerpo=await haz.cuerpo(dl);calienta(cuerpo)}catch(e){try{cuerpo?.close()}catch{}dl='CPU';cuerpo=await haz.cuerpo(dl);calienta(cuerpo)}
 if(conCara)try{cara=await haz.cara(dl);calienta(cara)}catch{cara=null}};

// puntos del cuerpo que se usan: nariz, orejas, hombros, codos, muñecas y cadera. Cada uno: x, y, qué tan visible
const PT=[0,7,8,11,12,13,14,15,16,23,24];
const gente=r=>r.landmarks.map(l=>{const p=new Float32Array(PT.length*3);PT.forEach((k,i)=>{p[i*3]=l[k].x;p[i*3+1]=l[k].y;p[i*3+2]=l[k].visibility??1});return p});
// hay pantallas que aceptan la gráfica pero no ven nada con ella: si no ha visto a nadie, tres veces se compara con el procesador
const compara=async im=>{let c=null;try{c=await haz.cuerpo('CPU');const r=corre(c,im);if(r.landmarks.length){cuerpo.close();cuerpo=c;c=null;dl='CPU';if(cara){cara.close();cara=await haz.cara('CPU').catch(()=>null)}return r}}catch{}finally{try{c?.close()}catch{}}return null};

const rostro=r=>{const L=r.faceLandmarks[0];if(!L)return null;let a=1,b=0,c=1,d=0;for(const p of L){if(p.x<a)a=p.x;if(p.x>b)b=p.x;if(p.y<c)c=p.y;if(p.y>d)d=p.y}
 const g={};for(const k of r.faceBlendshapes?.[0]?.categories||[])g[k.categoryName]=k.score;const v=n=>g[n]||0,m=n=>(v(n+'Left')+v(n+'Right'))/2;
 return{x:(a+b)/2,y:(c+d)/2,w:b-a,h:d-c,son:m('mouthSmile'),boca:v('jawOpen'),cejas:(v('browInnerUp')+m('browOuterUp'))/2-m('browDown'),ojos:m('eyeBlink')}};

let fila=Promise.resolve();
onmessage=({data:q})=>{fila=fila.then(()=>atiende(q))};
const atiende=async q=>{
 if(q.abre){sola=!!q.sola;dl=q.dl||dl;try{await baja(q.cara);postMessage({bajado:1});await abre(q.cara);postMessage({listo:1,cara:!!cara,dl})}catch(e){postMessage({fallo:String(e&&e.message||e)})}return}
 if(q.sola){sola=true;try{await cuerpo?.setOptions({numPoses:1})}catch{}return}
 if(q.sinCara){try{cara?.close()}catch{}cara=null;return}
 const im=q.im,o={que:q.que,ms:0,dl,paradas};
 try{const a=performance.now();
  if(q.que=='cara')o.c=cara?rostro(corre(cara,im)):null;
  else{let r=corre(cuerpo,im);o.ms=performance.now()-a;if(r.landmarks.length)vio=true;else if(!vio&&dl=='GPU'&&[6,30,90].includes(++ciego)){r=await compara(im)||r;o.aparte=1}o.G=gente(r)}
  if(!o.ms)o.ms=performance.now()-a;o.dl=dl;postMessage(o)}
 catch(e){postMessage({que:q.que,err:String(e&&e.message||e)})}finally{im.close?.()}};
