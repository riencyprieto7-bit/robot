// E7: el robot queda con el nombre del negocio y la persona se lo lleva. Va después de ramas.js (usa sus piezas).
//  CIERRE.pinta(caja,estado,{abrir,armar,nombrar}) → quita(): código QR, «Abrir este robot aquí» y WhatsApp. abrir(url,id) es opcional: si ESCENA lo da, abre ella; si no, se va a esa página.
//  CIERRE.enlace(estado) → dirección del código · CIERRE.aqui(estado) → la de este equipo · await CIERRE.tel() → número o ''
// estado: {negocio,nombre,dolor}. Lo que la persona le enseñó NO viaja, ni aquí ni en el mensaje: se dice en pantalla.
(g=>{
if(!g.RAMAS)return;// sin ramas.js, ESCENA pone un cierre sencillo
const {ajusta,aparte,codigo,es,NOM,OF,COL,suena}=RAMAS._,L=()=>typeof GUION=='undefined'?{}:GUION;
const SITIO='https://rpads.co/robots/';
// el mismo filtro y largo del campo de la portada (vitrina.js): lo que aquí se ve es lo que allá queda
const limpia=s=>String(s||'').replace(/[^\p{L}\p{N} .,&’'+!-]/gu,'').replace(/&/g,'y').replace(/\s+/g,' ').trim().replace(/^(.{0,26})(?=\s|$).*$|^(.{26}).*$/,(m,a,b)=>a??b??'').trim();
const id0=e=>[e?.negocio,e?.traje].find(i=>OF[i])||'clinica';
const sinN=e=>!e?.negocio&&!e?.traje;// saltó todo: no hay negocio y no se le inventa uno
const enlace=e=>{const n=limpia(e?.nombre);if(sinN(e))return SITIO;return SITIO+(n?'?negocio='+encodeURIComponent(n):'')+'#'+id0(e)};
const aqui=e=>{const n=limpia(e?.nombre);return'demo.html?n='+id0(e)+(n?'&negocio='+encodeURIComponent(n):'')};
// el número vive en un solo sitio: la línea «const TEL=» de vitrina/vitrina.js. Se lee de ahí; en la app no viaja la portada, y por eso el empaque puede dejar window.TEL_RPADS sacado del mismo archivo
let telP=null;const tel=()=>telP??=(async()=>{const v=String(g.TEL_RPADS||'').replace(/\D/g,'');if(v.length>9)return v;for(const u of['vitrina/vitrina.js','vitrina.js']){const t=await fetch(u).then(r=>r.ok?r.text():'').catch(()=>'');const m=t.match(/\bTEL='(\d{10,15})'/);if(m)return m[1]}telP=null;return''})();
const QU=e=>e?.que||(sinN(e)?'por definir':NOM(id0(e)));
const resumen=e=>{const n=limpia(e?.nombre),d=L().dolores?.[e?.dolor];return`Hola, armé mi robot en la presentación de RP ADS.\nNegocio: ${n?n+' ('+QU(e)+')':QU(e)}`+(d?`\nLo que más tiempo me quita: ${d.t.toLowerCase()}`:'')+(d&&!d.falta?`\nMe interesa que: ${d.hace.map(x=>x[0].toLowerCase()).join('; ')}`:'')};
const lum=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4).reduce((a,v,i)=>a+v*[.2126,.7152,.0722][i],0),tinta=h=>{const l=lum(h);return(.86+.05)/(l+.05)>=(l+.05)/.0585?'#ECEEEA':'#17181A'};
let quitaA=null;
const pinta=(caja,estado={},op={})=>{quitaA&&quitaA();if(!caja)return()=>{};const id=id0(estado),n=limpia(estado.nombre),d=L().dolores?.[estado.dolor],H=d?.hace?.map(x=>x[0])||[],sin=sinN(estado),c=sin?'#8C2A22':COL[id],el=document.createElement('section');let vivo=1;el.className='ci';
 el.innerHTML=`<div class=arriba><div class=chapa style="--co:${c};--ti:${tinta(c)}"><svg class=emb viewBox="-50 -50 100 100" aria-hidden=true></svg><h2></h2>${!n&&!sin&&op.nombrar?'<button type=button class="te nom">Póngale el nombre</button>':'<p class=de></p>'}${H.length?`<ul>${H.map(x=>`<li>${es(x)}</li>`).join('')}</ul>`:''}</div><div class=lleva><div class=qr></div><p class=que></p></div></div><div class=ab><button type=button class="te osc abre">${sin?'Armar el mío':'Abrir este robot aquí'}</button><button type=button class="te wa">Escribirnos por WhatsApp</button></div><p class=pie>${sin?'El código abre los veinte robots en su celular.':'En el celular verá la muestra; lo que me enseñó se borra aquí.'}</p>`;
 const q=s=>el.querySelector(s),T=q('h2'),de=q('.de');T.textContent=n||(sin?'Falta el suyo':'Este es el suyo');if(q('.nom'))q('.nom').onclick=()=>{suena('ficha',240);op.nombrar()};if(sin)de.textContent='Dígame qué negocio tiene y lo armamos.';else if(de)de.textContent=OF[estado.negocio]?('Robot de '+OF[id]).replace('de el ','del '):'Con el traje '+('de '+OF[id]).replace('de el ','del ')+', prestado';
 // el nombre tan grande como quepa en la chapa, en dos renglones a lo sumo
 const cabe=()=>{let z=150;const W=q('.chapa').clientWidth-72;T.style.overflowWrap='normal';do T.style.fontSize=(z-=6)+'px';while(z>54&&(T.scrollWidth>W+2||T.offsetHeight>z*2.05||q('.chapa').scrollHeight>q('.chapa').clientHeight+2));T.style.overflowWrap=''};
 caja.append(el);const o=ajusta(el,caja,cabe);document.fonts?.ready.then(()=>vivo&&cabe());
 const Q=q('.qr'),K=q('.que'),wa=q('.wa'),pon=(u,t)=>{codigo(Q,u);K.innerHTML=t;Q.classList.remove('ya');void Q.offsetWidth;Q.classList.add('ya')},chico=()=>Math.min(screen.width,innerWidth)<700&&!g.App,robot=()=>pon(enlace(estado),chico()?'<b>Mándelo.</b> Que otra persona apunte aquí su cámara.':'<b>Lléveselo.</b> Apunte la cámara del celular.');robot();
 if(!sin)aparte(id).then(w=>{if(!vivo)return;const N=w.NEG;q('.emb').innerHTML=`<path fill-rule=evenodd d="${es(N.emblema)}"/>`}).catch(()=>{});
 q('.abre').onclick=()=>{if(sin&&op.armar){suena('ficha',240);return op.armar()}const u=aqui(estado);suena('traje',520,780);op.abrir?op.abrir(u,id):location.assign(u)};
 // en un celular WhatsApp abre de una; en una pantalla del local el chat es de la persona, así que va en código para su celular
 let ver=0;wa.onclick=async()=>{if(ver){ver=0;wa.textContent='Escribirnos por WhatsApp';return robot()}wa.disabled=true;const t=await tel();if(!vivo)return;wa.disabled=false;if(!t){K.innerHTML='<b>Escríbanos</b> desde la página: ahí está el WhatsApp.';codigo(Q,SITIO+'#con');return}
  const u=`https://wa.me/${t}?text=${encodeURIComponent(resumen(estado))}`;if(chico()){open(u,'_blank','noopener');return}ver=1;pon(u,'<b>Escríbanos.</b> El mensaje ya va escrito.');wa.textContent='Volver al código del robot'};
 requestAnimationFrame(()=>el.classList.add('entra'));return quitaA=()=>{if(!vivo)return;vivo=0;o.disconnect();el.remove();quitaA=null}};
g.CIERRE={pinta,quita:()=>quitaA&&quitaA(),enlace,aqui,tel,resumen,limpia};
setTimeout(tel,3000);// por si después no hay internet
})(globalThis);
