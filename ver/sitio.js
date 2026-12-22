/* Robots para locales · rpads.co/robots · bienvenida, voz, mini prueba y WhatsApp */
(function(){
const NUM='573117222948';
const $=s=>document.querySelector(s);
// ---------- WhatsApp con mensaje listo y medición ----------
document.querySelectorAll('.wa-link').forEach(a=>{a.href='https://wa.me/'+NUM+'?text='+encodeURIComponent(a.dataset.msg);a.target='_blank';a.rel='noopener';
 a.addEventListener('click',()=>{try{gtag('event','contacto_whatsapp',{pagina:'robots'});fbq('track','Contact',{content_name:'robots'})}catch(e){}})});

// ---------- voz gratis del navegador (solo si la persona la pide) ----------
let voz=false,vozLista=null;
function escogeVoz(){const V=speechSynthesis.getVoices();if(!V.length)return null;
 return V.find(v=>/es[-_]CO/i.test(v.lang))||V.find(v=>/es[-_](MX|US|419)/i.test(v.lang))||V.find(v=>/^es/i.test(v.lang))||null}
if('speechSynthesis' in window){speechSynthesis.onvoiceschanged=()=>{vozLista=escogeVoz()};vozLista=escogeVoz()}
function habla(texto,quien){if(!voz||!('speechSynthesis' in window))return;speechSynthesis.cancel();
 const u=new SpeechSynthesisUtterance(texto.replace(/[↓«»]/g,''));if(vozLista)u.voice=vozLista;u.lang=(vozLista&&vozLista.lang)||'es-CO';u.rate=1.04;u.pitch=quien==='v'?.85:1.15;speechSynthesis.speak(u)}

// ---------- bienvenida: los dos robots hablan por turnos ----------
const ga=$('#g-a'),gv=$('#g-v'),ra=$('#rob-a'),rv=$('#rob-v');
function escribe(globo,rob,texto,ms){return new Promise(res=>{globo.textContent='';globo.classList.add('ver');rob.classList.add('habla');let i=0;
 const t=setInterval(()=>{globo.textContent=texto.slice(0,++i);if(i>=texto.length){clearInterval(t);rob.classList.remove('habla');setTimeout(res,ms)}},28)})}
const espera=ms=>new Promise(r=>setTimeout(r,ms));
let saludando=false;
async function bienvenida(){if(saludando)return;saludando=true;
 const L=[[ga,ra,'a','¡Hola! Bienvenido. Yo atiendo la puerta de su local.',1500],[gv,rv,'v','Y yo entreno a su equipo, todos los días.',1500],[ga,ra,'a','¿Quiere ver cómo quedaría en su negocio? Pruébelo aquí abajo ↓',2600]];
 for(const [g,r,q,t,ms] of L){habla(t,q);await escribe(g,r,t,ms);g.classList.remove('ver');await espera(350)}
 saludando=false}
setTimeout(bienvenida,900);
$('#oir').addEventListener('click',()=>{voz=!voz;$('#oir').innerHTML=voz?'<i>■</i>Silenciar':'<i>▶</i>Escucharlos';if(voz){if(!saludando)bienvenida()}else speechSynthesis.cancel()});
$('#escena').addEventListener('click',e=>{if(e.target.closest('.oir'))return;if(!saludando)bienvenida()});

// ---------- mini prueba ----------
const S={
 perfumeria:{n:'Perfumería',ico:'🧴',saludo:'¡Hola! Pasen, que acá huele rico. ¿Busca algo para usted o un regalo?',preg:'¿Para quién es?',ops:[
  {t:'Para ella',s:'dulce, floral o fresco',p:{n:'Floral dulce de noche',ico:'🌸',pr:'$ 95.000',why:'Dura toda la noche y es el más pedido para regalo. Viene con caja lista para entregar.'}},
  {t:'Para él',s:'amaderado o cítrico',p:{n:'Amaderado de oficina',ico:'🪵',pr:'$ 110.000',why:'Sobrio, dura 8 horas y no empalaga. El que más repiten los clientes de 30 a 45.'}},
  {t:'Un regalo sorpresa',s:'que no falle',p:{n:'Estuche de 3 miniaturas',ico:'🎁',pr:'$ 70.000',why:'Tres aromas distintos: si uno no le gusta, los otros dos sí. Y queda bonito sin envolver.'}}]},
 ropa:{n:'Ropa y accesorios',ico:'👗',saludo:'¡Hola, siga! Hoy llegó colección nueva. ¿Qué anda buscando?',preg:'¿Para qué ocasión?',ops:[
  {t:'Para salir',s:'noche o fin de semana',p:{n:'Pinta de noche: blusa + pantalón',ico:'✨',pr:'$ 149.000',why:'La combinación que más se vende este mes. Si quiere, el vendedor le trae su talla al probador.'}},
  {t:'Para el trabajo',s:'cómodo y formal',p:{n:'Camisa lino y pantalón recto',ico:'👔',pr:'$ 169.000',why:'Fresco para el calor de Cali y se ve bien sin planchar tanto. Hay seis colores.'}},
  {t:'Un regalo',s:'sin equivocarme de talla',p:{n:'Bolso cruzado + bono de cambio',ico:'👜',pr:'$ 89.000',why:'No tiene talla, va en caja y si no le gusta se cambia sin problema.'}}]},
 joyeria:{n:'Joyería',ico:'💍',saludo:'Bienvenido. Acérquese sin pena, acá le muestro todo con precio claro. ¿Qué busca?',preg:'¿Qué está buscando?',ops:[
  {t:'Un detalle',s:'hasta $150.000',p:{n:'Cadena fina con dije inicial',ico:'📿',pr:'$ 120.000',why:'Plata ley 925, con la letra que quiera. Lista en 10 minutos y va en estuche.'}},
  {t:'Algo especial',s:'aniversario o compromiso',p:{n:'Anillo solitario en oro',ico:'💍',pr:'$ 890.000',why:'Clásico, no pasa de moda. El vendedor se lo muestra en mano y le toma la medida ahí mismo.'}},
  {t:'Para mí',s:'uso diario',p:{n:'Aretes argolla medianos',ico:'✨',pr:'$ 75.000',why:'Van con todo, no se oscurecen y son los que más repiten las clientas.'}}]},
 optica:{n:'Óptica',ico:'👓',saludo:'¡Hola! Bienvenido. ¿Viene por gafas, por examen o por lentes de contacto?',preg:'¿Qué necesita hoy?',ops:[
  {t:'Gafas nuevas',s:'fórmula o sol',p:{n:'Montura liviana + lentes antirreflejo',ico:'👓',pr:'$ 260.000',why:'La más cómoda para pantalla todo el día. Lista en 3 días hábiles.'}},
  {t:'Examen visual',s:'hoy o esta semana',p:{n:'Examen de optometría',ico:'🩺',pr:'Promoción vigente',why:'Dura 20 minutos. Le separo el turno por WhatsApp y se lo descontamos si compra las gafas.'}},
  {t:'Gafas de sol',s:'con o sin fórmula',p:{n:'Gafas de sol polarizadas',ico:'🕶️',pr:'$ 180.000',why:'Protección UV400 y se pueden hacer con su fórmula.'}}]},
 farmacia:{n:'Farmacia',ico:'💊',saludo:'Bienvenido. Si busca algo de dermocosmética o cuidado personal, yo le ayudo; para medicamentos lo atiende el regente.',preg:'¿Qué busca?',ops:[
  {t:'Protector solar',s:'para el día a día',p:{n:'Protector solar facial 50+',ico:'☀️',pr:'$ 68.000',why:'Toque seco, no deja blanco. El más vendido para el clima de acá.'}},
  {t:'Vitaminas',s:'energía o defensas',p:{n:'Multivitamínico 30 días',ico:'💊',pr:'$ 42.000',why:'Una al día con el desayuno. El regente le confirma si va con lo que ya toma.'}},
  {t:'Domicilio',s:'me lo mandan',p:{n:'Pedido a domicilio',ico:'🛵',pr:'Sin costo desde $40.000',why:'Mande la foto de la fórmula por WhatsApp y le confirman en minutos.'}}]},
 tecnologia:{n:'Tecnología y celulares',ico:'📱',saludo:'¡Hola! Siga. ¿Busca celular, accesorios o algo para la casa?',preg:'¿Qué está buscando?',ops:[
  {t:'Celular',s:'gama media, buena cámara',p:{n:'Celular 256 GB con cámara de 50 MP',ico:'📱',pr:'$ 1.190.000',why:'Batería para dos días y garantía de un año. Se puede separar por WhatsApp con el 20 %.'}},
  {t:'Audífonos',s:'inalámbricos',p:{n:'Audífonos con cancelación de ruido',ico:'🎧',pr:'$ 210.000',why:'30 horas de batería. Los pruebe aquí mismo antes de llevarlos.'}},
  {t:'Accesorio',s:'forro, vidrio, cargador',p:{n:'Combo forro + vidrio + cargador',ico:'🔌',pr:'$ 65.000',why:'Para su modelo exacto; dígale al vendedor cuál tiene y se lo instala.'}}]},
 restaurante:{n:'Restaurante o café',ico:'🍔',saludo:'¡Bienvenidos! Pasen, hay mesa. Hoy el plato del día está buenísimo. ¿Qué se les antoja?',preg:'¿Qué se le antoja?',ops:[
  {t:'Almuerzo',s:'rápido y completo',p:{n:'Menú del día',ico:'🍛',pr:'$ 18.000',why:'Sopa, seco, jugo y postre. Sale en 10 minutos. Hoy: sancocho y arroz con pollo.'}},
  {t:'Algo dulce',s:'con café',p:{n:'Café + torta del día',ico:'☕',pr:'$ 12.000',why:'El combo de la tarde, de 3 a 6. Hoy la torta es de zanahoria.'}},
  {t:'Para llevar',s:'o domicilio',p:{n:'Combo familiar',ico:'🥡',pr:'$ 58.000',why:'Para cuatro. Pida por WhatsApp y lo recoge listo o se lo mandamos.'}}]},
 motos:{n:'Motos y repuestos',ico:'🏍️',saludo:'¡Quiubo! Bienvenido. ¿Es por repuesto, por mantenimiento o anda mirando moto?',preg:'¿Qué necesita?',ops:[
  {t:'Mantenimiento',s:'aceite, frenos, kit',p:{n:'Cambio de aceite + revisión de 10 puntos',ico:'🔧',pr:'$ 65.000',why:'Dura 40 minutos. Agende por WhatsApp y lo atienden sin fila.'}},
  {t:'Repuesto',s:'por referencia',p:{n:'Kit de arrastre original',ico:'⚙️',pr:'$ 185.000',why:'Dígale la referencia de su moto y le confirman si hay en bodega. Instalación incluida.'}},
  {t:'Casco o accesorio',s:'certificado',p:{n:'Casco certificado abatible',ico:'🪖',pr:'$ 320.000',why:'Certificación vigente, visor antiempañante. Lo mide aquí mismo.'}}]},
 otro:{n:'Su negocio',ico:'🏪',saludo:'¡Hola! Bienvenido a {neg}. Qué bueno que entró. ¿En qué le puedo ayudar?',preg:'¿Qué busca hoy?',ops:[
  {t:'Ver lo nuevo',s:'lo que llegó esta semana',p:{n:'Lo nuevo de la semana',ico:'✨',pr:'Precio del producto',why:'Aquí van las novedades de su catálogo, con la foto real y el precio al público, actualizadas el mismo día.'}},
  {t:'Una recomendación',s:'según lo que necesito',p:{n:'El más pedido para su caso',ico:'⭐',pr:'Precio del producto',why:'El robot pregunta dos cosas y recomienda con la razón: así se arma con lo que usted vende.'}},
  {t:'Tengo una pregunta',s:'horarios, envíos, pagos',p:{n:'Respuesta oficial del negocio',ico:'💬',pr:'',why:'Horarios, envíos, formas de pago, garantía: responde con lo que usted aprobó y, si hace falta, pasa a WhatsApp.'}}]}
};
const chips=$('#chips'),cuerpo=$('#p-cuerpo'),pneg=$('#p-neg'),pasitos=[...document.querySelectorAll('#pasitos li')];
let sec=null,negocio='',opI=0;
Object.entries(S).forEach(([k,v])=>{if(k==='otro')return;const b=document.createElement('button');b.type='button';b.className='chip';b.textContent=v.ico+' '+v.n;b.onclick=()=>empieza(k,v.n);chips.appendChild(b)});
$('#otro-bt').onclick=()=>{const t=$('#otro-in').value.trim();if(!t)return $('#otro-in').focus();empieza('otro',t)};
$('#otro-in').addEventListener('keydown',e=>{if(e.key==='Enter')$('#otro-bt').click()});
$('#p-reiniciar').onclick=e=>{e.preventDefault();sec=null;paso(0);inicio()};
function paso(n){pasitos.forEach((li,i)=>li.classList.toggle('act',i===n))}
function dice(texto,quien){return `<div class="robotito entra"><figure class="rob ${quien==='v'?'ventas':'asesor'} habla"><div><img src="../img/${quien==='v'?'ventas':'asesor'}.webp" alt=""><div class="cara"><span class="ojo i"></span><span class="ojo d"></span><span class="boca"></span></div></div></figure><div class="dice ${quien==='v'?'ventas':''}"></div></div>`}
function pon(html,texto,quien){cuerpo.innerHTML=html;const d=cuerpo.querySelector('.dice'),r=cuerpo.querySelector('.robotito .rob');if(d&&texto){let i=0;const t=setInterval(()=>{d.textContent=texto.slice(0,++i);if(i>=texto.length){clearInterval(t);r&&r.classList.remove('habla')}},22);habla(texto,quien)}}
function inicio(){pneg.textContent='Su negocio';pon(dice('','a')+`<div class="opc"><button type="button" disabled style="opacity:.6;cursor:default">← Elija el tipo de negocio a la izquierda<small>o escriba el nombre del suyo</small></button></div>`,'Elija el tipo de negocio y le muestro cómo atendería a un cliente suyo.','a')}
function empieza(k,nombre){sec=S[k];negocio=nombre;document.querySelectorAll('.chip').forEach(c=>c.classList.toggle('act',c.textContent.endsWith(nombre)));pneg.textContent=nombre;paso(1);
 try{gtag('event','prueba_robot',{negocio:nombre})}catch(e){}
 const saludo=sec.saludo.replace('{neg}',nombre);
 pon(dice('','a')+`<div style="font:600 12px/1 var(--ui);letter-spacing:.12em;text-transform:uppercase;color:var(--tinta3)">${sec.preg}</div><div class="opc">${sec.ops.map((o,i)=>`<button type="button" data-i="${i}"><span>${o.t}<small>${o.s}</small></span><span class="c" style="background:${['#D08A6B','#2B5347','#C9A227'][i]}"></span></button>`).join('')}</div>`,saludo,'a');
 cuerpo.querySelectorAll('.opc button').forEach(b=>b.onclick=()=>recomienda(+b.dataset.i));
 if(window.innerWidth<900)$('.pantalla').scrollIntoView({behavior:'smooth',block:'center'})}
function recomienda(i){opI=i;const o=sec.ops[i],p=o.p;paso(2);
 const txt=`Perfecto. Para eso le recomiendo esto:`;
 pon(dice('','a')+`<div class="prod entra"><div class="foto">${p.ico}</div><div class="dat"><b>${p.n}</b>${p.pr?`<div class="pr">${p.pr}<small>precio de ejemplo</small></div>`:''}<p>${p.why}</p></div></div><div class="acc"><button type="button" class="pri" id="b-quiero">Lo quiero</button><button type="button" id="b-otro">Muéstreme otro</button></div>`,txt,'a');
 $('#b-quiero').onclick=()=>qr();$('#b-otro').onclick=()=>recomienda((i+1)%sec.ops.length)}
function qr(){paso(3);const p=sec.ops[opI].p;const msg=`Hola, vengo del robot de ${negocio}. Me interesa: ${p.n}.`;const url='https://wa.me/'+NUM+'?text='+encodeURIComponent(msg);
 let svg='';try{const q=qrcode(0,'M');q.addData(url);q.make();svg=q.createSvgTag({cellSize:4,margin:0,scalable:true})}catch(e){svg='<div style="width:120px;height:120px;background:#eee;border-radius:10px"></div>'}
 pon(dice('','a')+`<div class="qr entra">${svg}<p><b>Escanee y siga por WhatsApp</b>El chat se abre con el mensaje listo y el negocio sabe que vino del robot.<span class="msj">${msg}</span></p></div><div class="acc"><button type="button" class="pri" id="b-fin">Siguiente →</button><button type="button" id="b-volver">Volver</button></div>`,'Listo. Escanee el código y el vendedor lo atiende por WhatsApp con el pedido ya anotado.','a');
 $('#b-fin').onclick=fin;$('#b-volver').onclick=()=>recomienda(opI)}
function fin(){paso(3);const t=`Así quedaría en ${negocio}: con sus productos, su marca y su forma de hablar.`;
 pon(dice('','v')+`<div class="fin entra"><h3>Esto fue una muestra de 40 segundos.</h3><p>En su local va con su catálogo completo, su voz, música, fechas, trucos y los cambios por Wi‑Fi. Y si quiere, el segundo robot entrena a su equipo todos los días.</p><a class="btn wa" href="https://wa.me/${NUM}?text=${encodeURIComponent('Hola RP ADS, probé el robot en rpads.co/robots con mi negocio ('+negocio+') y quiero verlo funcionando en mi local.')}" target="_blank" rel="noopener">Quiero esto en mi local</a><a class="btn fant" style="margin-top:8px;width:100%" href="#funciones">Ver todo lo que hace</a></div>`,t,'v');
 try{gtag('event','prueba_robot_fin',{negocio})}catch(e){}}
inicio();
})();
