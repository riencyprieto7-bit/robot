// Hilo aparte que busca la cara, para que el video de la pantalla no se trabe.
// Motor: MediaPipe Tasks Vision de Google (Apache-2.0), prestado de solo lectura del probador de gafas por /mp/.
// Candado: el motor de Google manda estadísticas de uso (no la imagen). Aquí adentro solo se pide a la misma casa; a lo demás se le contesta «listo» sin que salga nada.
{const casa=u=>{try{const x=new URL(typeof u=='string'?u:u.url||String(u),self.location);return/^(data|blob):$/.test(x.protocol)||x.origin==self.location.origin}catch{return false}},pide=self.fetch.bind(self);self.fetch=(u,o)=>casa(u)?pide(u,o):Promise.resolve(new Response('',{status:200}));if(self.XMLHttpRequest){const abre=XMLHttpRequest.prototype.open;XMLHttpRequest.prototype.open=function(m,u,...r){if(!casa(u))throw Error('cerrado');return abre.call(this,m,u,...r)}}for(const k of['WebSocket','EventSource','WebTransport'])try{self[k]=undefined}catch{}}
const MP=new URL('../probador/mp',self.location).href;importScripts(MP+'/vision_bundle.js');let dl='GPU',t0=0,ciego=0;const K={};
const abre=async d=>{const V=self.Vision,f=await V.FilesetResolver.forVisionTasks(MP);return V.FaceLandmarker.createFromOptions(f,{baseOptions:{modelAssetPath:MP+'/face_landmarker.task',delegate:d},runningMode:'VIDEO',numFaces:1,outputFacialTransformationMatrixes:true})};
// si la tarjeta gráfica no arranca o no ve nada, se pasa al procesador
const uno=d=>K[d]||(K[d]=abre(d).catch(e=>{if(d=='CPU')throw e;dl='CPU';return uno('CPU')}));
const corre=(l,im)=>l.detectForVideo(im,t0=Math.max(t0+1,performance.now()));
onmessage=async({data:q})=>{
 if(q.abre){try{await uno(dl);postMessage({listo:1,dl})}catch(e){postMessage({fallo:String(e)})}return}
 const im=q.im;try{let r=corre(await uno(dl),im);
  if(!r.faceLandmarks.length&&dl=='GPU'&&++ciego%25==1){const z=corre(await uno('CPU'),im);if(z.faceLandmarks.length){dl='CPU';r=z}}
  const o={id:q.id,dl};if(r.faceLandmarks.length){const L=r.faceLandmarks[0],p=new Float32Array(L.length*2);L.forEach((v,i)=>{p[i*2]=v.x;p[i*2+1]=v.y});o.p=p;o.m=Array.from(r.facialTransformationMatrixes[0]?.data||[])}
  postMessage(o)}catch(e){postMessage({id:q.id,err:String(e&&e.message||e),dl})}finally{im.close&&im.close()}};
