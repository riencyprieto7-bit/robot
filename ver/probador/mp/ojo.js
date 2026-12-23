// Hilo aparte que busca la cara con el motor de Google (MediaPipe), para que el video de la pantalla no se trabe mientras tanto
// Candado: el motor de Google manda estadísticas de uso (no la imagen). Aquí adentro solo se pide a la misma casa; a lo demás se le contesta «listo» sin que salga nada.
{const casa=u=>{try{const x=new URL(typeof u=='string'?u:u.url||String(u),self.location);return/^(data|blob):$/.test(x.protocol)||x.origin==self.location.origin}catch{return false}},pide=self.fetch.bind(self);self.fetch=(u,o)=>casa(u)?pide(u,o):Promise.resolve(new Response('',{status:200}));if(self.XMLHttpRequest){const abre=XMLHttpRequest.prototype.open;XMLHttpRequest.prototype.open=function(m,u,...r){if(!casa(u))throw Error('cerrado');return abre.call(this,m,u,...r)}}for(const k of['WebSocket','EventSource','WebTransport'])try{self[k]=undefined}catch{}}
importScripts('vision_bundle.js');let B='',dl='GPU',t0=0,ciego=0;const K={},mod=self.Vision;
const abre=async(modo,d)=>{const{FilesetResolver:R,FaceLandmarker:L}=mod,f=await R.forVisionTasks(B.replace(/\/$/,''));return L.createFromOptions(f,{baseOptions:{modelAssetPath:B+'face_landmarker.task',delegate:d},runningMode:modo,numFaces:modo=='IMAGE'?3:1,outputFacialTransformationMatrixes:true})};
// algunas pantallas aceptan la tarjeta gráfica pero no ven nada con ella: si el procesador sí ve una cara donde la gráfica no, se queda con el procesador
const uno=(modo,d)=>{const k=modo+d;if(!K[k])K[k]=abre(modo,d).catch(e=>{if(d=='CPU')throw e;dl='CPU';return uno(modo,'CPU')});return K[k]};
const corre=(l,modo,im)=>modo=='IMAGE'?l.detect(im):l.detectForVideo(im,t0=Math.max(t0+1,performance.now()));
onmessage=async({data:q})=>{if(q.abre){B=q.abre;if(q.dl)dl=q.dl;try{await uno('VIDEO',dl);postMessage({listo:1,dl})}catch(e){postMessage({fallo:String(e)})}return}
 const im=q.im;try{let r=corre(await uno(q.modo,dl),q.modo,im);
  if(!r.faceLandmarks.length&&dl=='GPU'&&(q.modo=='IMAGE'||++ciego%20==1)){const z=corre(await uno(q.modo,'CPU'),q.modo,im);if(z.faceLandmarks.length){dl='CPU';r=z}}
  let o={};if(r.faceLandmarks.length){const k=r.faceLandmarks.map((L,i)=>[Math.max(...L.map(p=>p.x))-Math.min(...L.map(p=>p.x)),i]).sort((a,b)=>b[0]-a[0])[0][1],L=r.faceLandmarks[k],p=new Array(L.length*2);L.forEach((v,i)=>{p[i*2]=v.x;p[i*2+1]=v.y});o={p,m:[...r.facialTransformationMatrixes[k].data],n:r.faceLandmarks.length}}
  postMessage({id:q.id,r:o,dl})}catch(e){postMessage({id:q.id,err:String(e&&e.message||e),dl})}finally{im.close()}};
