// Hilo aparte que busca el cuerpo (hombros, brazos y cadera) y separa pelo, piel y ropa, para que la prenda siga a la persona y el pelo y las manos queden por delante.
// Modelos de Google (Apache-2.0) en probar/mp/; el motor es el mismo del probador de gafas. Todo pasa en este equipo.
let MP='/mp';try{importScripts(MP+'/vision_bundle.js')}catch(e){MP=new URL('../probador/mp',self.location).href;importScripts(MP+'/vision_bundle.js')}
let dl='GPU',t0=0,ciego=0;const K={},aqui=f=>new URL('mp/'+f,self.location).href;let base=null;
const abre=async d=>{const V=self.Vision,f=base||(base=await V.FilesetResolver.forVisionTasks(MP));return{
 pose:await V.PoseLandmarker.createFromOptions(f,{baseOptions:{modelAssetPath:aqui('pose_landmarker_lite.task'),delegate:d},runningMode:'VIDEO',numPoses:1}),
 seg:await V.ImageSegmenter.createFromOptions(f,{baseOptions:{modelAssetPath:aqui('selfie_multiclass.tflite'),delegate:d},runningMode:'VIDEO',outputCategoryMask:true,outputConfidenceMasks:false})}};
const uno=d=>K[d]||(K[d]=abre(d).catch(e=>{if(d=='CPU')throw e;dl='CPU';return uno('CPU')}));
// clases: 0 fondo · 1 pelo · 2 piel · 3 cara · 4 ropa · 5 accesorios. Salen cuatro recortes suaves: adelante (pelo y cara), piel, persona y ropa que ya trae puesta
const recortes=async(M,o)=>{const m=M.getAsUint8Array(),w=M.width,h=M.height,f=[[1,3],[2],[1,2,3,4,5],[4]],q=Math.max(1,Math.round(Math.max(w,h)/200)),W=Math.floor(w/q),H=Math.floor(h/q);o.w=w;o.h=h;let n=0;for(let i=0;i<m.length;i+=16)n+=m[i]>0;o.lleno=n*16/m.length;
 const L=await Promise.all(f.map(c=>{const d=new ImageData(W,H),u=d.data,s=new Uint8Array(256);c.forEach(k=>s[k]=1);for(let y=0,j=0;y<H;y++)for(let x=0;x<W;x++,j+=4){let n=0;for(let b=0;b<q;b++){let i=(y*q+b)*w+x*q;for(let a=0;a<q;a++)n+=s[m[i+a]]}u[j]=u[j+1]=u[j+2]=255;u[j+3]=n*255/(q*q)}return createImageBitmap(d)}));[o.adelante,o.piel,o.persona,o.ropa]=L;return L};
onmessage=async({data:q})=>{
 if(q.abre){try{await uno(dl);postMessage({listo:1,dl})}catch(e){postMessage({fallo:String(e)})}return}
 const im=q.im;try{const T=async d=>{const k=await uno(d);t0=Math.max(t0+1,performance.now());return[k.pose.detectForVideo(im,t0),k]};let[r,k]=await T(dl);
  if(!r.landmarks.length&&dl=='GPU'&&++ciego%25==5){const[z,c]=await T('CPU');if(z.landmarks.length){dl='CPU';r=z;k=c}}
  const o={id:q.id,dl};let L=[];if(r.landmarks.length){const l=r.landmarks[0],p=new Float32Array(132);l.forEach((v,i)=>{p[i*4]=v.x;p[i*4+1]=v.y;p[i*4+2]=v.z;p[i*4+3]=v.visibility??1});o.p=p;
   const s=k.seg.segmentForVideo(im,t0);L=await recortes(s.categoryMask,o);s.close?.()}
  postMessage(o,L)}catch(e){postMessage({id:q.id,err:String(e&&e.message||e),dl})}finally{im.close&&im.close()}};
