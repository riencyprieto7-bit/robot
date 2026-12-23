// Lo que cambia cuando los robots se abren en un navegador (iPhone, computador) en vez de en la app: los pedidos quedan en ese mismo navegador y cada robot trae «Menú».
(()=>{const RAIZ=new URL('.',document.currentScript.src).href,tx=(v,n)=>String(typeof v=='object'?'':v??'').replace(/[\u0000-\u001f\u007f]/g,' ').trim().slice(0,n),lim=(v,a,b)=>Math.max(a,Math.min(b,Math.round(+v||0))),EST=['nuevo','proceso','listo','entregado'],DE_RECADO=['nuevo','proceso','entregado','nohay','cancelado'];
let mem=null;const lee=()=>{let d=mem;try{d=JSON.parse(localStorage.getItem('buzon'))||d}catch{}d=d||{sig:{},p:[]};d.p=d.p.filter(p=>Math.max(p.t,p.para||0)>Date.now()-6048e5).slice(-300);return d},guarda=d=>{mem=d;try{localStorage.setItem('buzon',JSON.stringify(d))}catch{}};
// mismas reglas que robots-demo/servidor.mjs (las compara robots-demo/pruebas/buzon-recados.mjs)
const recado=(d,t)=>({area:tx(d.area,24),para:+d.para>0?lim(d.para,t,t+6048e5):0,plan:/^[0-9a-f]{12}$/.test(tx(d.plan,13))?tx(d.plan,13):'',lugar:tx(d.lugar,40),quien:'',resp:'',veces:0,ap:0});
const sigue=p=>({e:p.e,quien:p.quien||'',resp:p.resp||'',para:p.para||0,c:p.c,veces:p.veces||0});
const no=p=>({no:1,e:p.e,quien:p.quien});
const apura=p=>{const t=Date.now();if(!['nuevo','proceso'].includes(p.e)||t-p.ap<2e4)return no(p);p.veces=Math.min(9,p.veces+1);p.ap=t;return{ok:1}};
const cancela=p=>{if(p.e!='nuevo')return no(p);p.e='cancelado';p.c=Date.now();return{ok:1}};
const atiende=(p,f)=>{const q=tx(f.quien,24);if(p.e=='cancelado'&&f.e!='cancelado'||p.e=='proceso'&&['proceso','nohay'].includes(f.e)&&p.quien&&q&&q!=p.quien)return no(p);
 p.resp=f.resp!==undefined?tx(f.resp,120):f.e==p.e?p.resp:'';p.quien=f.e=='nuevo'?'':q||p.quien;p.e=f.e;p.c=Date.now();return{ok:1}};
function buzon(f){const d=lee();if(f.a=='sube'){const e=f.d||{},items=(e.items||[]).slice(0,40).map(i=>({n:lim(i.n,1,50),t:tx(i.t,80),p:lim(i.p,0,1e9),nota:tx(i.nota,120)})).filter(i=>i.t),campos=(e.campos||[]).slice(0,12).map(c=>[tx(c[0],40),tx(c[1],160)]).filter(c=>c[0]&&c[1]);if(!items.length&&!campos.length)return;
 const re=tx(e.tipo,60)=='Recado',s=re||tx(e.tipo,60)=='Marcador'?0:d.sig[f.neg]=(d.sig[f.neg]||0)%30+1,p={id:Math.random().toString(16).slice(2,14),neg:f.neg,turno:s,tipo:tx(e.tipo,60)||'Solicitud',items,campos,total:items.reduce((a,i)=>a+i.n*i.p,0),e:'nuevo',t:Date.now(),c:Date.now()};if(re)Object.assign(p,recado(e,p.t));d.p.push(p);guarda(d);return{id:p.id,turno:s,total:p.total}}
 if(f.a=='estado')return Object.fromEntries(d.p.filter(p=>(f.ids||[]).includes(p.id)).map(p=>[p.id,p.e]));if(f.a=='sigue')return Object.fromEntries(d.p.filter(p=>(f.ids||[]).slice(0,30).includes(p.id)).map(p=>[p.id,sigue(p)]));
 if(f.a=='apura'||f.a=='cancela'){const p=d.p.find(p=>p.id===f.id&&p.tipo=='Recado');if(!p)return;const r=f.a=='apura'?apura(p):cancela(p);guarda(d);return r}
 if(f.a=='lista')return{hora:Date.now(),p:d.p};
 if(f.a=='cambia'){const p=d.p.find(p=>p.id==f.id);if(!p||!(p.tipo=='Recado'?DE_RECADO:EST).includes(f.e))return;if(p.tipo=='Recado'){const r=atiende(p,f);guarda(d);return r}p.e=f.e;p.c=Date.now();guarda(d);return{ok:1}}if(f.a=='borra'){d.p=d.p.filter(p=>f.neg&&p.neg!=f.neg);if(f.neg)delete d.sig[f.neg];else d.sig={};guarda(d);return{ok:1}}}
const real=window.fetch.bind(window);const insiste=async(u,o,k=0)=>{try{const r=await real(u,o);if((r.status<500&&r.status!=429)||k>3)return r}catch(e){if(k>3||o?.signal?.aborted)throw e}await new Promise(r=>setTimeout(r,400*(k+1)));return insiste(u,o,k+1)};
addEventListener('error',e=>{const i=e.target;if(i?.tagName!='IMG'||!/\.webp/.test(i.src))return;const k=+(i.dataset.k||0);if(k<4){i.dataset.k=k+1;setTimeout(()=>{if(i.isConnected)i.src=i.src.split('?')[0]+'?'+(k+1)},400*(k+1))}},true);
window.fetch=(u,o)=>u==='/recibe/'?Promise.resolve().then(()=>{const r=buzon(JSON.parse(o.body));return new Response(JSON.stringify(r||{no:1}),{status:r?200:400,headers:{'content-type':'application/json'}})}):insiste(u,o);
// el iPhone solo presta micrófono y cámara a páginas con candado (https): sin candado se esconde «Hablame» y queda «Escribir»
if(!isSecureContext)for(const k of['SpeechRecognition','webkitSpeechRecognition'])try{window[k]=undefined;delete window[k]}catch{}
if(!isSecureContext&&navigator.audioSession)try{navigator.audioSession.type='playback'}catch{}
const giro=()=>+localStorage.getItem('giro')||0,pone=e=>{const g=giro(),W=document.documentElement.clientWidth,A=document.documentElement.clientHeight,l=g%180;e.style.width=(l?A:W)+'px';e.style.height=(l?W:A)+'px';e.style.transformOrigin='0 0';e.style.transform={0:'none',90:`translateX(${W}px) rotate(90deg)`,180:`translate(${W}px,${A}px) rotate(180deg)`,270:`translateY(${A}px) rotate(270deg)`}[g]};
window.PUENTE={giro,pone,panel:()=>location.href=RAIZ+'panel/'};
const demo=/demo\.html$/.test(location.pathname),bt=(t,f)=>{const b=document.createElement('button');b.textContent=t;b.onclick=f;return b};if(demo)document.documentElement.dataset.neg=(new URLSearchParams(location.search).get('n')||'').replace(/[^a-z]/g,'');
const PRE=/presenta\.html$/.test(location.pathname);let dentro=0;try{dentro=top!==window&&/presenta\.html$/.test(top.location.pathname)}catch{}
if(PRE)addEventListener('pointerdown',e=>{if(e.target.closest?.('.sale'))e.stopPropagation()},true);
document.addEventListener('DOMContentLoaded',()=>{if(dentro)return;if(PRE){const b=bt('Todos los robots',()=>location.href=RAIZ);b.className='sale';document.body.append(b)}else if(demo){const b=bt('Menú',()=>location.href=RAIZ);b.id='irmenu';document.getElementById('ini').before(b)}else if(location.href.split(/[?#]/)[0].replace(/index\.html$/,'')!=RAIZ){const b=bt('Volver',()=>location.href=RAIZ);b.className='volver';document.body.prepend(b)}})})();
