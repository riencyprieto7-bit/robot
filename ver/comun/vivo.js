// Probador en vivo gratis (robots-demo/probar): gorras, aretes y labial sobre la cámara de la pantalla, sin internet ni servicios pagos.
// NEG.vivo = {t:'aretes', cosas:{idDeLaDemo:'tipo/pieza'}, boton:'texto del botón en la ficha', ll:'texto de «me lo llevo»', k:'palabras propias que lo abren'}
{const N=window.NEG,V=N.vivo||{},CO=V.cosas||{};let caja=null,fr=null,pz='',dsd='',nom='';const TS=V.tipos||[V.t.split('/')[0]];
{const s=document.createElement('script');s.src='probar/piezas.js';document.head.append(s)}
const manda=m=>fr&&fr.contentWindow.postMessage(m,location.origin);
const hex=c=>/^#[0-9a-f]{6}$/i.test(c||'')?c:'';
const abre=(p,de)=>{pz=p||V.t;if(de)dsd=de;if(caja){manda({pieza:pz});di('vivo-pon','exd');return}callar();toque();
 const q=new URLSearchParams({robot:1,p:pz,ts:TS.join(','),ll:V.ll||vu('Me lo llevo','Me lo llevo')});if(hex(N.color))q.set('fo',N.color);if(hex(V.ac||N.luz))q.set('ac',V.ac||N.luz);
 caja=document.createElement('div');caja.id='probador';caja.className='envivo';caja.innerHTML=`<iframe src="probar/?${q}" allow="camera" title="Probador en vivo"></iframe><button id=pcierra>${vu('Cerrar el probador','Cerrar el probador')}</button>`;
 $('tv').append(caja);fr=caja.firstChild;fr.onload=()=>manda({prender:1});$('pcierra').onclick=()=>{toque();manda({cerrar:1});cierra()};tv.classList.add('probando');di('vivo','exd')};
const cierra=(volver=true)=>{if(!caja)return;caja.remove();caja=fr=null;tv.classList.remove('probando');if(volver&&dsd)MUESTRA.cosa(dsd,'vivo-vuelve');else if(volver)di('vivo-vuelve')};
const cosaDe=p=>Object.keys(CO).find(k=>CO[k]==p);
const elige=()=>{const c=cosaDe(pz);cierra(false);if(c&&N.cosas.find(x=>x.id==c&&x.c))MUESTRA.cerca(c,1);else persona(`Se probó ${nom||'una pieza'} en la pantalla y lo quiere ver.`)};
// en la ficha de cada cosa que se puede probar, un botón más
for(const c of N.cosas||[])if(CO[c.id])(c.otros=c.otros||[]).unshift([V.boton||vu('Probármelo en vivo','Probármelo en vivo'),()=>abre(CO[c.id],c.id)]);
window.VIVO={abierto:()=>!!caja,pieza:()=>pz,abre,cierra};
addEventListener('message',e=>{if(e.origin!==location.origin||!caja||e.source!==fr?.contentWindow||!e.data||typeof e.data!='object')return;const d=e.data;
 if(d.vivo=='prueba'){pz=d.t+'/'+d.id;nom=String(d.n||'').slice(0,60)}else if(d.vivo=='elige'){toque();elige()}else if(d.vivo=='cierra'){toque();cierra()}});
// la voz lo abre desde cualquier pantalla
const ABRE='prob\\w* (?:en vivo|con la camara|en la pantalla)|en vivo|espejo|probarmel\\w*|pruebesel\\w*|probatel\\w*'+(V.k?'|'+V.k:'');
const busca=t=>{const P=window.PIEZAS||{};for(const k of TS){const it=(P[k]?.L||[]).find(x=>new RegExp('\\b'+x.id+'\\b').test(t));if(it)return k+'/'+it.id}};
(N.antes=N.antes||[]).unshift([ABRE,t=>{const L=(MUESTRA.cual?MUESTRA.cual(t):[]).filter(i=>CO[i]);abre(L.length?CO[L[0]]:busca(t)||V.t,L[0]||'')}]);
// con el probador abierto: cambia de pieza, compara, se lo lleva o cierra
const TIPO=[['gorras','gorras?|cachuchas?|sombreros?'],['aretes','aretes?|aros|candongas?|zarcillos?|topos?'],['labial','labial\\w*|pintalabios|boca|labios|maquillaje']];
N.oye.unshift(t=>{if(!caja)return false;const P=window.PIEZAS||{},[tp]=pz.split('/');
 if(/\b(cerra\w*|cierr\w*|salir|sal(i|ga)|quita\w*|ya no|volver|atras|listo gracias)\b/.test(t)){manda({cerrar:1});cierra();return true}
 if(/\b(compar\w*|antes y despues|lado a lado|sin nada)\b/.test(t)){manda({comparar:1});di('vivo-compara','exd');return true}
 if(/\b(me (lo|la|los|las) llevo|(lo|la|los|las) quiero|me gusta\w*|me quedo con|ese es|esa es|este es|esta es)\b/.test(t)){elige();return true}
 for(const[k,r]of TIPO){const G=P[k];if(!G||!TS.includes(k))continue;const it=G.L.find(x=>new RegExp('\\b'+x.id+'\\b').test(t));if(it||new RegExp('\\b(?:'+r+')\\b').test(t)&&k!=tp){abre(k+'/'+(it?it.id:G.L[0].id));return true}}
 if(/\b(otr[oa]s?|siguiente|cambia\w*|el de al lado|la de al lado)\b/.test(t)&&P[tp]){const L=P[tp].L,i=L.findIndex(x=>tp+'/'+x.id==pz);abre(tp+'/'+L[(i+1)%L.length].id);return true}return false});
const li=N.limpiar;N.limpiar=()=>{li&&li();if(!quieto)cierra(false)};const at=N.atras;N.atras=t=>{if(caja){cierra();return true}return at?at(t):false}}
