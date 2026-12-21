// Probador en vivo gratis (robots-demo/probar): ropa, gorras, aretes y labial sobre la cámara de la pantalla, sin internet ni servicios pagos.
// NEG.vivo = {t:'aretes', cosas:{idDeLaDemo:'tipo/pieza'}, boton:'texto del botón en la ficha', ll:'texto de «me lo llevo»', k:'palabras propias que lo abren'}
{const N=window.NEG,V=N.vivo||{},CO=V.cosas||{};let caja=null,fr=null,pz='',dsd='',nom='',mas=0,nc=0;const TS=V.tipos||[V.t.split('/')[0]];
{const s=document.createElement('script');s.src='probar/piezas.js';document.head.append(s)}
const manda=m=>fr&&fr.contentWindow.postMessage(m,location.origin);
const hex=c=>/^#[0-9a-f]{6}$/i.test(c||'')?c:'';
const abre=(p,de)=>{pz=p||V.t;if(de)dsd=de;if(caja){manda({pieza:pz});di('vivo-pon','exd');return}callar();toque();
 const q=new URLSearchParams({robot:1,p:pz,ts:TS.join(','),ll:V.ll||vu('Me lo llevo','Me lo llevo')});if(hex(N.color))q.set('fo',N.color);if(hex(V.ac||N.luz))q.set('ac',V.ac||N.luz);
 caja=document.createElement('div');caja.id='probador';caja.className='envivo';caja.innerHTML=`<iframe src="probar/?${q}" allow="camera" title="Probador en vivo"></iframe><button id=pcierra>${vu('Cerrar el probador','Cerrar el probador')}</button>`;
 $('tv').append(caja);fr=caja.firstChild;fr.onload=()=>manda({prender:1});$('pcierra').onclick=()=>{toque();manda({cerrar:1});cierra()};tv.classList.add('probando');di('vivo','exd')};
const cierra=(volver=true)=>{if(!caja)return;caja.remove();caja=fr=null;tv.classList.remove('probando');if(volver&&dsd)MUESTRA.cosa(dsd,'vivo-vuelve');else if(volver)di('vivo-vuelve')};
const cosaDe=p=>Object.keys(CO).find(k=>CO[k]==p);
const elige=()=>{const c=cosaDe(pz);cierra(false);if(mas<2&&c&&N.cosas.find(x=>x.id==c&&x.c))MUESTRA.cerca(c,1);else persona(`Se probó ${nom||'una pieza'} en la pantalla y lo quiere ver.`)};
// en la ficha de cada cosa que se puede probar, un botón más
for(const c of N.cosas||[])if(CO[c.id])(c.otros=c.otros||[]).unshift([V.boton||vu('Probármelo en vivo','Probármelo en vivo'),()=>abre(CO[c.id],c.id)]);
window.VIVO={abierto:()=>!!caja,pieza:()=>pz,abre,cierra};
addEventListener('message',e=>{if(e.origin!==location.origin||!caja||e.source!==fr?.contentWindow||!e.data||typeof e.data!='object')return;const d=e.data;
 if(d.vivo=='prueba'){pz=d.t+'/'+d.id;const L=Array.isArray(d.nombres)?d.nombres:[];mas=L.length;nom=(L.length?L.join(' + '):String(d.n||'')).slice(0,110)}else if(d.vivo=='gesto')toque();else if(d.vivo=='foto')di('vivo-foto','exd');else if(d.vivo=='looks')di('vivo-looks','exd');else if(d.vivo=='sinfotos')di('vivo-sinfotos','exd');else if(d.vivo=='elige'){toque();elige()}else if(d.vivo=='cierra'){toque();cierra()}});
// la voz lo abre desde cualquier pantalla
const ABRE='prob\\w* (?:en vivo|con la camara|en la pantalla)|en vivo|espejo|probarmel\\w*|pruebesel\\w*|probatel\\w*'+(V.k?'|'+V.k:'');
const busca=t=>{const P=window.PIEZAS||{};for(const k of TS){const it=(P[k]?.L||[]).find(x=>new RegExp('\\b'+x.id+'\\b').test(t));if(it)return k+'/'+it.id}};
const TIPO=[['ropa','ropa|prendas?|camis\\w+|blazers?|buzos?|sacos?'],['gorras','gorr[ao]s?|cachuchas?|sombreros?'],['aretes','aretes?|aros|candongas?|zarcillos?|topos?'],['labial','labial\\w*|pintalabios|boca|labios|maquillaje']],hayT=(r,t)=>new RegExp('\\b(?:'+r+')\\b').test(t);
const tipoDe=t=>{const k=TIPO.find(([k,r])=>TS.includes(k)&&hayT(r,t))?.[0];return k&&k!=V.t.split('/')[0]?k+'/'+(window.PIEZAS?.[k]?.L[0].id||''):''};
(N.antes=N.antes||[]).unshift([ABRE,t=>{const L=(MUESTRA.cual?MUESTRA.cual(t):[]).filter(i=>CO[i]);const H=MUESTRA.cual?MUESTRA.cual(t):[];if(H.length&&!L.length&&!busca(t)&&N.cerca){MUESTRA.cerca(H[0]);return}abre(L.length?CO[L[0]]:busca(t)||tipoDe(t)||V.t,L[0]||'')}]);
// con el probador abierto: cambia de pieza, compara, se lo lleva o cierra
N.oye.unshift(t=>{if(!caja)return false;const P=window.PIEZAS||{},[tp]=pz.split('/');
 const FE={morado:'lila',amarillo:'mostaza',naranja:'terracota',cafe:'terracota'};const de=P[tp]?.L.find(x=>tp+'/'+x.id==pz),tono=d=>d?.cols?.find(([n])=>{const w=norma(n);return hayT(w+'|'+w.replace(/o$/,'a')+Object.entries(FE).filter(([,v])=>v==w).map(([k])=>'|'+k).join(''),t)});
 {const q=/\b(quita\w*|sin|sacame)\b/.test(t)&&TIPO.find(([k,r])=>TS.includes(k)&&hayT(r,t));if(q&&TS.length>1){manda({quita:q[0]});di('vivo-pon','exd');return true}}
 if(de?.cols&&!TIPO.some(([k,r])=>k!=tp&&TS.includes(k)&&hayT(r,t))){const c=!(MUESTRA.cual?.(t)||[]).some(i=>CO[i]&&CO[i]!=pz)&&tono(de)||(/\b(otro color|cambia\w* (?:el |de )?color)\b/.test(t)?de.cols[(++nc)%de.cols.length]:0);if(c){manda({color:c[0]});di('vivo-pon','exd');return true}}
 if(/\b(cerra\w*|cierr\w*|salir|sal(i|ga)|quita\w*|ya no|volver|atras|listo gracias)\b/.test(t)){manda({cerrar:1});cierra();return true}
 if(/\b(compar\w* (?:los |mis |las )?(?:looks?|fotos?|pintas?)|(?:ver|mostrame|mira\w*) (?:los |mis |las )(?:looks|fotos|pintas)|cual me queda mejor)\b/.test(t)){manda({looks:1});return true}
 if(/\b(foto|selfi\w*|retrato)\b/.test(t)){manda({foto:1});return true}
 if(/\b(espejo)\b/.test(t)){manda({espejo:1});return true}
 if(/\b(compar\w*|antes y despues|lado a lado|sin nada)\b/.test(t)){manda({comparar:1});di('vivo-compara','exd');return true}
 if(/\b(me (lo|la|los|las) llevo|(lo|la|los|las) quiero|me gusta\w*|me quedo con|ese es|esa es|este es|esta es)\b/.test(t)){elige();return true}
 for(const[k,r]of TIPO){const G=P[k];if(!G||!TS.includes(k))continue;const it=(k==tp||TIPO.every(([z,q])=>z==k||!TS.includes(z)||!hayT(q,t)))&&G.L.find(x=>hayT(x.id,t));const cu=!it&&k=='ropa'&&MUESTRA.cual?MUESTRA.cual(t).map(i=>CO[i]).find(x=>x?.startsWith('ropa/')):'';if(cu){const c=tono(G.L.find(x=>'ropa/'+x.id==cu));abre(cu);if(c)manda({color:c[0]});return true}if(it||hayT(r,t)&&k!=tp){const c=tono(it);abre(k+'/'+(it?it.id:G.L[0].id));if(c)manda({color:c[0]});return true}}
 if(/\b(otr[oa]s?|siguiente|cambia\w*|el de al lado|la de al lado)\b/.test(t)&&P[tp]){const L=P[tp].L,i=L.findIndex(x=>tp+'/'+x.id==pz);abre(tp+'/'+L[(i+1)%L.length].id);return true}return false});
const li=N.limpiar;N.limpiar=()=>{li&&li();if(!quieto)cierra(false)};const at=N.atras;N.atras=t=>{if(caja){cierra();return true}return at?at(t):false}}
