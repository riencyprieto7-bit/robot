// Hilo aparte que busca la cara, para que el video de la pantalla no se trabe.
// Motor: MediaPipe Tasks Vision de Google (Apache-2.0), prestado de solo lectura del probador de gafas por /mp/.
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
