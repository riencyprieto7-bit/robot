// Frases que dicen todas las demos, en «vos» o en «usted» según el negocio. Nada con fecha. {n} = nombre del negocio, {a} = cómo se llama la persona que atiende.
globalThis.FRASES_COMUNES=(N)=>{const v=N.trato!='usted',p=(a,b)=>v?a:b,A=N.persona||'alguien del equipo';const F={
 noentendi:p('Esa no te la entendí bien. ¿Me la decís otra vez, con otras palabras?','No le entendí bien. ¿Me lo dice otra vez, con otras palabras?'),
 noentendi2:p('Mirá, para no enredarte: tocá una de estas opciones, o pedí que venga una persona.','Para no enredarlo, toque una de estas opciones, o pida que venga una persona.'),
 bu1:p('No te alcancé a oír. Acercate un poquito, y decímelo otra vez.','No le alcancé a oír. Acérquese un poquito, y dígamelo otra vez.'),
 bu2:p('Hay mucha bulla. Hablame cerquita, y más duro.','Hay mucho ruido. Hábleme cerquita, y un poco más fuerte.'),
 bu3:p('Con esta bulla no te oigo bien. Tocá lo que necesités, y seguimos.','Con este ruido no le oigo bien. Toque lo que necesite, y seguimos.'),
 cual:p('¿Cuál de estos me dijiste?','¿Cuál de estos me dijo?'),
 pien1:'A ver, a ver.',pien2:'Ya le entendí.'.replace('le',p('te','le')),pien3:'Un segundito.',
 sigo:p('Sigo aquí. ¿Te ayudo con algo más?','Sigo aquí. ¿Le ayudo con algo más?'),
 gracias:p('¡Con mucho gusto! Para eso estoy.','Con mucho gusto. Para eso estoy.'),
 chao:p('¡Que te vaya muy bien! Volvé pronto.','Que le vaya muy bien. Aquí lo esperamos.'),
 bien:p('¡Muy bien, y más ahora que llegaste! Contame, ¿en qué te ayudo?','Muy bien, gracias por preguntar. Cuénteme, ¿en qué le ayudo?'),
 quien:p(`Soy el robot que atiende en ${N.nombre}. Me podés hablar, o tocar la pantalla.`,`Soy el robot que atiende en ${N.nombre}. Me puede hablar, o tocar la pantalla.`),
 creador:'El creador de todo es Dios. Y a mí, me hizo Riency, de RP ADS, en Cali.',
 real:p('Soy un robot de verdad, pero las ganas de ayudarte son en serio.','Soy un robot de verdad, pero las ganas de ayudarle son en serio.'),
 puedo:N.puedo,
 hora:p('La hora te la dejo ahí en la pantalla.','La hora se la dejo ahí en la pantalla.'),
 oigo:p('¡Fuerte y claro! Contame, ¿qué necesitás?','Fuerte y claro. Cuénteme, ¿qué necesita?'),
 baila:p('¡Eso sí me gusta! Mirá.','Con mucho gusto. Mire.'),
 amor:p('¡Ay, que se me calientan los circuitos! Yo también te aprecio.','Muy amable. Se me calientan los circuitos.'),
 feo:p('¡Ay, eso me dolió! Pero aquí sigo, para ayudarte.','Entiendo. Aquí sigo, para ayudarle en lo que necesite.'),
 toca1:p('¡Ey, cosquillas no!','Cuidado, que me da cosquillas.'),toca2:p('¡Aquí estoy! ¿Qué necesitás?','Aquí estoy. ¿Qué necesita?'),
 persona:p(`¡Claro! Ya le aviso a ${A}. Si preferís el celular, escaneá el código.`,`Claro que sí. Ya le aviso a ${A}. Si prefiere el celular, escanee el código.`),
 codigo:p('Escaneá el código con tu celular, y seguimos por WhatsApp.','Escanee el código con su celular, y seguimos por WhatsApp.'),
 avisado:p(`¡Listo! Ya le avisé a ${A}. En un momento te atienden.`,`Listo. Ya le avisé a ${A}. En un momento lo atienden.`),
 sinred:p('No pude mandar eso. Decile a una persona del lugar, y ya te ayudan.','No pude enviar la solicitud. Por favor, avísele a una persona del lugar.'),
 escribe:p('Escribime lo que necesités.','Escriba lo que necesite.'),
 chiste1:'¿Qué le dijo un robot a otro? ¡Tenés chispa, hermano!'.replace('Tenés',p('Tenés','Tiene')),
 chiste2:'Yo no tomo café. Con un corrientazo, quedo despierto todo el día.',
 ...(N.flujos?{
  dia:p('¿Qué día te queda mejor?','¿Qué día le queda mejor?'),hora:p('¿Y a qué hora?','¿Y a qué hora?'),
  nombre:p('¿A nombre de quién?','¿A nombre de quién?'),tel:p('Dejame un número, para confirmarte. Marcalo aquí en la pantalla.','Déjeme un número, para confirmarle. Márquelo aquí en la pantalla.'),
  revisa:p('Revisá que todo esté bien. Si está bien, tocá enviar.','Revise que todo esté bien. Si está bien, toque enviar.'),
  nodia:p('Ese día no lo tengo. Escogé uno de estos.','Ese día no lo tengo disponible. Escoja uno de estos.'),nohora:p('A esa hora no tengo. Mirá estas.','A esa hora no tengo. Mire estas opciones.'),
  enviada:p('¡Listo! Tu solicitud ya llegó. Te confirman en un momento.','Listo. Su solicitud ya llegó. En un momento se la confirman.')}:{}),
 ...Object.fromEntries((N.hola||[]).map((h,i)=>['hola'+(i+1),h])),preguntas:p('Preguntame lo que querás, o tocá una opción.','Pregúnteme lo que quiera, o toque una opción.'),
 ...Object.fromEntries((N.temas||[]).filter(T=>T.v).map(T=>['t-'+T.id,T.v])),
 ...(N.menu?FRASES_PEDIDO(N):{}),...(N.cosas?FRASES_MUESTRA(N):{}),...(N.rastro?FRASES_RASTRO(N):{}),...(N.vivo?FRASES_VIVO(N):{}),...(N.cursos?FRASES_CURSO(N):{}),...N.frases};for(const[k,t]of Object.entries(F))if(String(t).includes(N.nombre))F[k+'_']=SIN_NOMBRE(t,N.nombre);return F};
// Cuando un cliente ve el robot con el nombre de SU negocio (demo.html?negocio=…), la voz dice la misma frase sin nombre: esas van grabadas aparte, con «_» al final
globalThis.SIN_NOMBRE=(t,n)=>t.split(' en '+n).join(' aquí').split(' a '+n).join('').split(n+' ').join('').split(n).join('');
globalThis.PON_NOMBRE=(N,x)=>{const v=N.nombre,n=String(x||'').replace(/[^\p{L}\p{N} .,’'+!-]/gu,'').replace(/\s+/g,' ').trim().slice(0,26);if(!n)return;const vi=new WeakSet,an=o=>{if(!o||typeof o!='object'||vi.has(o))return;vi.add(o);for(const k of Object.keys(o))if(typeof o[k]=='string')o[k]=o[k].split(v).join(n);else an(o[k])};an(N);if(globalThis.VOCES)for(const k of Object.keys(VOCES))if(k.endsWith('_'))VOCES[k.slice(0,-1)]=VOCES[k];return n};
// lo que se dice al tomar un pedido: plato con cantidad, totales en miles y turnos. Cada frase se graba entera, por eso suena natural
globalThis.FRASES_PEDIDO=N=>{const o={},M=s=>s[0].toUpperCase()+s.slice(1);
 for(const p of N.menu){for(let n=1;n<7;n++)o[`p-${p.id}-${n}`]=M(letras(n,p.f))+' '+(n>1?p.pl:p.un||p.n).toLowerCase()+'.';o['d-'+p.id]=p.v||p.d;o['pr-'+p.id]=`${M(p.art)} ${(p.un||p.n).toLowerCase()} ${p.art=='los'||p.art=='las'?'valen':'vale'} ${letras(p.p/1e3)} mil pesos.`}
 for(let i=1;i<=150;i++)o['son-'+i]=`Son ${letras(i)} mil pesos.`;for(let i=1;i<=30;i++){o['turno-'+i]=`¡Listo! Ya está en la cocina. Tu turno es el ${enLetra(i)}.`;o['sale-'+i]=`¡Turno ${enLetra(i)}! Tu pedido está listo.`}
 return Object.assign(o,{mas1:'¡Anotado! ¿Qué más te pido?',mas2:'Va pa\' la cuenta. ¿Algo más?',mas3:'¡Eso! ¿Algo de tomar?',mas4:'Listo. ¿Qué más se te antoja?',muchos:'Ya te anoté todo eso. Revisalo ahí, y me decís si falta algo.',nota:'Listo, se lo digo así a la cocina.',quito:'Listo, ese ya salió.',cambio:'Cambiado. ¿Algo más?',menos:'Listo, ya lo dejé así.',vacio:'Todavía no has pedido nada. ¿Qué se te antoja?',borrado:'Borré todo. Empezamos de nuevo, cuando querás.',
  quepides:'¿Qué se te antoja? Decímelo todo de una, yo lo voy anotando.',menu:'Este es el menú. Pedime hablando, o tocá el más.',bebidas:'Para la sed, esto es lo que hay.',postres:'Aquí está lo dulce.',fuertes:'Estos son los platos fuertes.',entradas:'Esto es para ir picando.',revisar:'Este es tu pedido. Si está bien, lo mando a la cocina.',modo:'¿Es para comer acá, o para llevar?',aca:'Para comer acá. ¡Listo!',llevar:'Para llevar. ¡Listo!',mesa:'¿En qué mesa estás?',alcanza:'Con eso te alcanza para todo esto.',noalcanza:'Con eso no me alcanza para un plato, pero mirá lo que hay para picar.',sincarne:'Esto no lleva carne. Escogé tranquilo.',nohay:'Eso no lo tengo en el menú. Mirá lo que sí hay.',enpreparacion:'Tu pedido ya está en preparación.',nopedido:'No tengo pedidos tuyos en esta pantalla. Mostrale tu turno a una persona de la caja.'})};
// catálogo con fotos: qué es, cuánto vale (siempre como ejemplo), y lo que se pregunta de cada cosa
globalThis.FRASES_MUESTRA=N=>{const o={},v=N.trato!='usted';for(const c of N.cosas){o['c-'+c.id]=c.v;o['pr-'+c.id]=c.p?`${c.h} ${c.pl?'valen':'vale'} ${pesos(c.p)}. Es un precio de ejemplo.`:c.pv||N.sinprecio;for(const k in c.a||{})o[k+'-'+c.id]=c.a[k]}
 for(const c of N.cats)o['cat-'+c[0]]=c[3];for(const u of N.usos||[])o['u-'+u.id]=u.v;
 return Object.assign(o,{varios:v?'Mirá estos, uno al lado del otro. Tocá el que te llame la atención.':'Mire estos, uno al lado del otro. Toque el que le llame la atención.',cualprecio:v?'¿De cuál querés saber el precio?':'¿De cuál quiere saber el precio?',...(N.urg?{urgencia:N.urg.v,yaviene:v?'Listo. Ya le avisé a alguien. Quedate aquí, que ya vienen.':'Listo. Ya le avisé a alguien. Quédese aquí, que ya vienen.'}:{})})};
// turnos y seguimiento
globalThis.FRASES_RASTRO=N=>{const o={};if(N.rastro.turnos)for(let i=1;i<=30;i++){o['turno-'+i]=`Listo. Su turno es el ${enLetra(i)}. Yo lo llamo cuando le toque.`;o['sale-'+i]=`Turno ${enLetra(i)}. Ya lo están esperando.`}return o};
// probador en vivo: gorras, aretes y labial sobre la cámara
globalThis.FRASES_VIVO=N=>{const v=N.trato!='usted';return v?{vivo:'Mirate en la pantalla. Tocá otro, o decímelo, y te lo cambio.','vivo-pon':'Ahí está. ¿Cómo te ves?','vivo-foto':'Quedate ahí. Tres, dos, uno.','vivo-looks':'Mirá tus fotos, y escogé la que más te gustó.','vivo-sinfotos':'Tomate primero una foto con cada una, y te las comparo.','vivo-compara':'Mirá el antes y el después, uno al lado del otro.','vivo-vuelve':'¿Qué tal te viste? Si te gustó, pedilo, y te atienden.'}:{vivo:'Mírese en la pantalla. Toque otro, o dígamelo, y se lo cambio.','vivo-pon':'Ahí está. ¿Cómo se ve?','vivo-foto':'Quédese ahí. Tres, dos, uno.','vivo-looks':'Mire sus fotos, y escoja la que más le gustó.','vivo-sinfotos':'Tómese primero una foto con cada una, y se las comparo.','vivo-compara':'Mire el antes y el después, uno al lado del otro.','vivo-vuelve':'¿Qué tal se vio? Si le gustó, pídalo, y lo atienden.'}};
// entrenar al personal nuevo: cada paso, cada pregunta con su explicación, y lo que dice el cliente de la práctica
globalThis.FRASES_CURSO=N=>{const o={};for(const c of N.cursos){c.pasos.forEach((p,i)=>o[`p-${c.id}-${i+1}`]=p.v||p.d);c.preguntas.forEach((q,i)=>{o[`q-${c.id}-${i+1}`]=q.v||q.t;o[`si-${c.id}-${i+1}`]=q.si;o[`no-${c.id}-${i+1}`]=q.no})}for(const p of N.practicas){o['dice-'+p.id]=p.dice;o['ej-'+p.id]=p.ej}
 return Object.assign(o,{puestos:'¿Qué querés aprender hoy? Tocá una lección, o decímela.',logro:'¡Impecable! Todo a la primera. Ya le conté a la persona encargada.',logro2:'¡Muy bien! Lo que falló, ya lo repasamos. Lección aprendida.',practicas:'Yo hago de cliente, y vos me atendés. ¿Cuál te mando?','pr-bien':'¡Eso! Así se atiende. Dijiste todo lo importante.','pr-casi':'Vas bien. Te faltó lo que quedó sin chulear. ¿Lo intentamos otra vez?','pr-nada':'Tranquilidad, que para eso practicamos. Mirá el ejemplo, y volvemos a probar.',avance:'Así va el equipo. Cada chulo es una lección aprendida.',urgencia:N.urg.v,yaviene:'Listo. Ya le avisé a alguien. Quedate aquí, que ya vienen.'})};
