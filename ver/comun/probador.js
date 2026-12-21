// Probador de gafas en vivo (~/Herramientas/probador, puerto 8771): «Me la quiero probar» abre la cámara con esa montura.
// Si el probador no está corriendo, sigue como antes: avisa al panel para que se la traigan.
{const N=window.NEG,O=location.origin,SI=['luna','nocturna','cristal','gata','carey','aviador','fuego','ruta'];let caja=null,fr=null,ok=isSecureContext?null:false,id0='';
const vivo=async()=>{if(ok!=null)return ok;try{await fetch('probador/index.html',{mode:'no-cors',cache:'no-store'});ok=true}catch{ok=false}setTimeout(()=>ok=null,3e4);return ok};
const manda=m=>fr&&fr.contentWindow.postMessage(m,O);
const abre=id=>{id0=id;if(caja){manda({montura:id});return}callar();caja=document.createElement('div');caja.id='probador';caja.innerHTML=`<iframe src="probador/index.html?robot=${encodeURIComponent(location.origin)}&m=${id}" allow="camera" title="Probador de gafas"></iframe><button id=pcierra>${vu('Cerrar el probador','Cerrar el probador')}</button>`;$('tv').append(caja);fr=caja.firstChild;fr.onload=()=>manda({prender:1});$('pcierra').onclick=()=>{toque();manda({cerrar:1});cierra()};tv.classList.add('probando');di('probador','exd')};
const cierra=(volver=true)=>{if(!caja)return;caja.remove();caja=fr=null;tv.classList.remove('probando');if(volver)MUESTRA.cosa(id0,'vuelve')};
const elige=id=>{cierra(false);MUESTRA.cerca(id,1)};
N.probar=id=>{if(!SI.includes(id)||ok===false)return false;toque();vivo().then(v=>v?abre(id):MUESTRA.cerca(id,1));return true};
window.PROBADOR={abierto:()=>!!caja,montura:()=>id0,cierra};
addEventListener('message',e=>{if(e.origin!==O||!caja||!e.data||typeof e.data!='object')return;const d=e.data,id=SI.includes(d.id)?d.id:id0;toque();if(d.probador=='prueba')id0=id;else if(d.probador=='elige')elige(id);else if(d.probador=='cierra')cierra()});
// con el probador abierto, la voz cambia de montura, compara o cierra
N.oye.unshift(t=>{if(!caja)return false;
 if(/\b(cerra\w*|cierr\w*|salir|sal(i|ga)|quitar\w*|quitame\w*|ya no|volver|atras)\b/.test(t)){manda({cerrar:1});cierra();return true}
 if(/\b(compar\w*|lado a lado|las dos|una al lado)\b/.test(t)){manda({comparar:1});di('compara','exd');return true}
 if(/\b(me (la|las) llevo|(la|las) quiero|(esta|estas) me gusta\w*|me gusta\w* (esta|estas)|tra(e|i)\w*mel\w*|me quedo con|(esa|esta) es)\b/.test(t)){elige(id0);return true}
 const L=MUESTRA.cual(t).filter(i=>SI.includes(i));if(L.length){id0=L[0];manda({montura:L[0]});di('pon-'+L[0],'exd');return true}
 if(/\b(otra|siguiente|cambia\w*|la de al lado)\b/.test(t)){const c=SI[(SI.indexOf(id0)+1)%SI.length];id0=c;manda({montura:c});di('pon-'+c,'exd');return true}return false});
const li=N.limpiar;N.limpiar=()=>{li&&li();if(!quieto)cierra(false)};const at=N.atras;N.atras=t=>{if(caja){cierra();return true}return at?at(t):false}}
