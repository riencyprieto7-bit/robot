// Hilo aparte que busca el cuerpo (hombros, brazos y cadera) y separa pelo, piel y ropa, para que la prenda siga a la persona y el pelo y las manos queden por delante.
// Modelos de Google (Apache-2.0) en probar/mp/; el motor es el mismo del probador de gafas. Todo pasa en este equipo.
// Candado: el motor de Google manda estadísticas de uso (no la imagen). Aquí adentro solo se pide a la misma casa; a lo demás se le contesta «listo» sin que salga nada.
{const casa=u=>{try{const x=new URL(typeof u=='string'?u:u.url||String(u),self.location);return/^(data|blob):$/.test(x.protocol)||x.origin==self.location.origin}catch{return false}},pide=self.fetch.bind(self);self.fetch=(u,o)=>casa(u)?pide(u,o):Promise.resolve(new Response('',{status:200}));if(self.XMLHttpRequest){const abre=XMLHttpRequest.prototype.open;XMLHttpRequest.prototype.open=function(m,u,...r){if(!casa(u))throw Error('cerrado');return abre.call(this,m,u,...r)}}for(const k of['WebSocket','EventSource','WebTransport'])try{self[k]=undefined}catch{}}
let MP='/mp';try{importScripts(MP+'/vision_bundle.js')}catch(e){MP=new URL('../probador/mp',self.location).href;importScripts(MP+'/vision_bundle.js')}
let dl='GPU',t0=0,ciego=0;const K={},aqui=f=>new URL('mp/'+f,self.location).href;let base=null;
const abre=async d=>{const V=self.Vision,f=base||(base=await V.FilesetResolver.forVisionTasks(MP));return{
 pose:await V.PoseLandmarker.createFromOptions(f,{baseOptions:{modelAssetPath:aqui('pose_landmarker_lite.task'),delegate:d},runningMode:'VIDEO',numPoses:1,minPoseDetectionConfidence:.6,minPosePresenceConfidence:.6}),
 seg:await V.ImageSegmenter.createFromOptions(f,{baseOptions:{modelAssetPath:aqui('selfie_multiclass.tflite'),delegate:d},runningMode:'VIDEO',outputCategoryMask:true,outputConfidenceMasks:false})}};
const uno=d=>K[d]||(K[d]=abre(d).catch(e=>{if(d=='CPU')throw e;dl='CPU';return uno('CPU')}));
// clases: 0 fondo · 1 pelo · 2 piel · 3 cara · 4 ropa · 5 accesorios. Salen cuatro recortes suaves: adelante (pelo y cara), piel, persona y ropa que ya trae puesta
const recortes=async(M,o)=>{const m=M.getAsUint8Array(),w=M.width,h=M.height,f=[[1,3],[2],[1,2,3,4,5],[4]],q=Math.max(1,Math.round(Math.max(w,h)/200)),W=Math.floor(w/q),H=Math.floor(h/q);o.w=w;o.h=h;let n=0;for(let i=0;i<m.length;i+=16)n+=m[i]>0;o.lleno=n*16/m.length;
 const L=await Promise.all(f.map(c=>{const d=new ImageData(W,H),u=d.data,s=new Uint8Array(256);c.forEach(k=>s[k]=1);for(let y=0,j=0;y<H;y++)for(let x=0;x<W;x++,j+=4){let n=0;for(let b=0;b<q;b++){let i=(y*q+b)*w+x*q;for(let a=0;a<q;a++)n+=s[m[i+a]]}u[j]=u[j+1]=u[j+2]=255;u[j+3]=n*255/(q*q)}return createImageBitmap(d)}));[o.adelante,o.piel,o.persona,o.ropa]=L;return L};
// ¿es una persona de verdad? hombros de lado a lado, de buen tamaño, y el pecho cubierto de ropa o piel; así no le pone un blazer a una silla ni a un mostrador
const gente=(M,p,a)=>{const m=M.getAsUint8Array(),w=M.width,h=M.height,P=i=>[p[i*4],p[i*4+1]],[x1,y1]=P(11),[x2,y2]=P(12),dx=Math.abs(x1-x2)*a,dy=Math.abs(y1-y2),H=[(P(23)[0]+P(24)[0])/2,(P(23)[1]+P(24)[1])/2],S=[(x1+x2)/2,(y1+y2)/2];if(Math.hypot(dx,dy)<.07||dy>dx*1.1+.04||H[1]<S[1])return false;if(p[11*4+3]<.5&&p[12*4+3]<.5)return false;
 const en=(x,y)=>{const i=Math.floor(x*w),j=Math.floor(y*h);return i<0||j<0||i>=w||j>=h?-1:m[j*w+i]};let n=0,s=0,r=0,c=0;for(let v=0;v<=5;v++)for(let u=-2;u<=2;u++){const k=v/5*.75,X=S[0]+(H[0]-S[0])*k+(x2-x1)*u*.17,Y=S[1]+(H[1]-S[1])*k+(y2-y1)*u*.17,e=en(X,Y);if(e>=0){n++;s+=e>0;}}
 const fx=P(0)[0],fy=P(0)[1],R=Math.hypot(dx,dy);for(let v=-2;v<=2;v++)for(let u=-2;u<=2;u++){const e=en(fx+u*R*.07/a,fy+v*R*.07);if(e>=0){r++;c+=e==3}}
 // al que ya reconoció no lo suelta porque se tape la cara un momento
 const ya=gente.t&&t0-gente.t<1500&&Math.hypot(S[0]-gente.x,S[1]-gente.y)<.12,si=n>5?(ya?s/n>.5:s/n>.7&&(r>=8?c/r>.4:s/n>.9)):r>=8&&c/r>.7;if(si&&r>=8&&c/r>.4||si&&!ya)gente.t=t0;if(si){gente.x=S[0];gente.y=S[1]}return si};
onmessage=async({data:q})=>{
 if(q.abre){try{await uno(dl);postMessage({listo:1,dl})}catch(e){postMessage({fallo:String(e)})}return}
 if(q.nuevo){gente.t=0;return}
 const im=q.im;try{const T=async d=>{const k=await uno(d);t0=Math.max(t0+1,performance.now());return[k.pose.detectForVideo(im,t0),k]};let[r,k]=await T(dl);
  if(!r.landmarks.length&&dl=='GPU'&&++ciego%25==5){const[z,c]=await T('CPU');if(z.landmarks.length){dl='CPU';r=z;k=c}}
  const o={id:q.id,dl};let L=[];if(r.landmarks.length){const l=r.landmarks[0],p=new Float32Array(132);l.forEach((v,i)=>{p[i*4]=v.x;p[i*4+1]=v.y;p[i*4+2]=v.z;p[i*4+3]=v.visibility??1});const s=k.seg.segmentForVideo(im,t0);if(gente(s.categoryMask,p,im.width/im.height)){o.p=p;L=await recortes(s.categoryMask,o)}s.close?.()}
  postMessage(o,L)}catch(e){postMessage({id:q.id,err:String(e&&e.message||e),dl})}finally{im.close&&im.close()}};
