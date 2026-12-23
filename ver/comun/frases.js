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
 avisado:p(`¡Listo! Ya le avisé a ${A}. Apenas puedan, te atienden.`,`Listo. Ya le avisé a ${A}. Apenas puedan, lo atienden.`),
 sinred:p('No pude mandar eso. Decile a una persona del lugar, y ya te ayudan.','No pude enviar la solicitud. Por favor, avísele a una persona del lugar.'),
 escribe:p('Escribime lo que necesités.','Escriba lo que necesite.'),
 chiste1:'¿Qué le dijo un robot a otro? ¡Tenés chispa, hermano!'.replace('Tenés',p('Tenés','Tiene')),
 chiste2:'Yo no tomo café. Con un corrientazo, quedo despierto todo el día.',
 ...(N.flujos?{
  dia:p('¿Qué día te queda mejor?','¿Qué día le queda mejor?'),hora:p('¿Y a qué hora?','¿Y a qué hora?'),
  nombre:p('¿A nombre de quién?','¿A nombre de quién?'),tel:p('Dejame un número, para confirmarte. Marcalo aquí en la pantalla.','Déjeme un número, para confirmarle. Márquelo aquí en la pantalla.'),
  revisa:p('Revisá que todo esté bien. Si está bien, tocá enviar.','Revise que todo esté bien. Si está bien, toque enviar.'),
  nodia:p('Ese día no lo tengo. Escogé uno de estos.','Ese día no lo tengo disponible. Escoja uno de estos.'),nohora:p('A esa hora no tengo. Mirá estas.','A esa hora no tengo. Mire estas opciones.'),
  enviada:p('¡Listo! Tu solicitud ya llegó. Apenas puedan, te confirman.','Listo. Su solicitud ya llegó. Apenas puedan, se la confirman.')}:{}),
 ...Object.fromEntries((N.hola||[]).map((h,i)=>['hola'+(i+1),h])),preguntas:p('Preguntame lo que querás, o tocá una opción.','Pregúnteme lo que quiera, o toque una opción.'),
 ...Object.fromEntries((N.temas||[]).filter(T=>T.v).map(T=>['t-'+T.id,T.v])),
 ...Object.fromEntries((N.promos||[]).map((a,i)=>['promo-'+(i+1),a[4]])),pantalla:'Listo. Ya salgo en esta pantalla también.',...(N.menu?FRASES_PEDIDO(N):{}),...(N.cosas?FRASES_MUESTRA(N):{}),...(N.rastro?FRASES_RASTRO(N):{}),...(N.vivo?FRASES_VIVO(N):{}),...(N.cursos?FRASES_CURSO(N):{}),...(N.pro?FRASES_PRO(N):{}),...(N.recados===false?{}:FRASES_RECADO(N)),...N.frases};for(const[k,t]of Object.entries(F))if(String(t).includes(N.nombre))F[k+'_']=SIN_NOMBRE(t,N.nombre);return F};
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
 return Object.assign(o,{varios:v?'Mirá estos, uno al lado del otro. Tocá el que te llame la atención.':'Mire estos, uno al lado del otro. Toque el que le llame la atención.',cualprecio:v?'¿De cuál querés saber el precio?':'¿De cuál quiere saber el precio?',...(N.urg?{urgencia:N.urg.v,yaviene:v?'Listo, ya avisé. Quedate aquí, y pedile ayuda también a quien tengás cerca.':'Listo, ya avisé. Quédese aquí, y pídale ayuda también a quien tenga cerca.'}:{})})};
// turnos y seguimiento
globalThis.FRASES_RASTRO=N=>{const o={};if(N.rastro.turnos)for(let i=1;i<=30;i++){o['turno-'+i]=`Listo. Su turno es el ${enLetra(i)}. Yo lo llamo cuando le toque.`;o['sale-'+i]=`Turno ${enLetra(i)}. Ya lo están esperando.`}return o};
// probador en vivo: gorras, aretes y labial sobre la cámara
globalThis.FRASES_VIVO=N=>{const v=N.trato!='usted';return v?{vivo:'Mirate en la pantalla. Tocá otro, o decímelo, y te lo cambio.','vivo-pon':'Ahí está. ¿Cómo te ves?','vivo-foto':'Quedate ahí. Tres, dos, uno.','vivo-looks':'Mirá tus fotos, y escogé la que más te gustó.','vivo-sinfotos':'Tomate primero una foto con cada una, y te las comparo.','vivo-compara':'Mirá el antes y el después, uno al lado del otro.','vivo-vuelve':'¿Qué tal te viste? Si te gustó, pedilo, y te atienden.'}:{vivo:'Mírese en la pantalla. Toque otro, o dígamelo, y se lo cambio.','vivo-pon':'Ahí está. ¿Cómo se ve?','vivo-foto':'Quédese ahí. Tres, dos, uno.','vivo-looks':'Mire sus fotos, y escoja la que más le gustó.','vivo-sinfotos':'Tómese primero una foto con cada una, y se las comparo.','vivo-compara':'Mire el antes y el después, uno al lado del otro.','vivo-vuelve':'¿Qué tal se vio? Si le gustó, pídalo, y lo atienden.'}};
// entrenar al personal nuevo: cada paso, cada pregunta con su explicación, y lo que dice el cliente de la práctica
globalThis.FRASES_CURSO=N=>{const o={};for(const c of N.cursos){c.pasos.forEach((p,i)=>o[`p-${c.id}-${i+1}`]=p.v||p.d);c.preguntas.forEach((q,i)=>{o[`q-${c.id}-${i+1}`]=q.v||q.t;o[`si-${c.id}-${i+1}`]=q.si;o[`no-${c.id}-${i+1}`]=q.no})}for(const p of N.practicas){o['dice-'+p.id]=p.dice;o['ej-'+p.id]=p.ej}
 return Object.assign(o,{puestos:'¿Qué querés aprender hoy? Tocá una lección, o decímela.',logro:'¡Impecable! Todo a la primera. Ya le conté a la persona encargada.',logro2:'¡Muy bien! Lo que falló, ya lo repasamos. Lección aprendida.',practicas:'Yo hago de cliente, y vos me atendés. ¿Cuál te mando?','pr-bien':'¡Eso! Así se atiende. Dijiste todo lo importante.','pr-casi':'Vas bien. Te faltó lo que quedó sin chulear. ¿Lo intentamos otra vez?','pr-nada':'Tranquilidad, que para eso practicamos. Mirá el ejemplo, y volvemos a probar.',avance:'Así va el equipo. Cada chulo es una lección aprendida.',urgencia:N.urg.v,yaviene:'Listo, ya avisé. Quedate aquí, y pedile ayuda también a quien tengás cerca.'})};
// vender en ticket alto (pro.js): cuotas, «¿me sirve?», llevárselo al celular, opinión y referidos. Frases fijas: las cifras van en pantalla. Solo se graban las de lo que el negocio prendió en NEG.pro
globalThis.FRASES_PRO=N=>{const v=N.trato!='usted',p=(a,b)=>v?a:b,Z=N.pro,Q=Z.confirma||'una persona del equipo',o={},G=Z.paga,NV=Z.niveles,AL=Z.alcanza,GC=G?.conceptos||[],COM=G?.comprobante||'en la caja';
 if([Z.cuotas,Z.candidato?.length,Z.opina,Z.referido,G,NV,AL].filter(Boolean).length>1)o['pro-menu']=p('Mirá en qué más te puedo ayudar. Tocá una opción, o decímela.','Mire en qué más le puedo ayudar. Toque una opción, o dígamela.');
 if(Z.cuotas)Object.assign(o,{'pro-valor':p('¿Cuánto te cotizaron? Marcalo aquí, o decímelo.','¿Cuánto le cotizaron? Márquelo aquí, o dígamelo.'),'pro-novalor':p('No te entendí bien el valor. Marcalo con los números.','No le entendí el valor. Márquelo con los números, por favor.'),
  'pro-cuotas':p('Mirá, así te quedaría la cuota. Cambiá la inicial o los meses, a ver cómo te cuadra. Es un valor aproximado, sujeto a estudio de crédito.','Mire, así le quedaría la cuota. Cambie la inicial o los meses, a ver cómo le cuadra. Es un valor aproximado, sujeto a estudio de crédito.'),'pro-cuotas2':p('Listo. Mirá cómo queda.','Listo. Mire cómo queda.')});
 if(Z.candidato){for(const c of Z.candidato)c.q.forEach((q,i)=>o[`pro-q-${c.id}-${i+1}`]=q.v||q.t);Object.assign(o,{'pro-cand':p('Contame qué te interesa, y te hago unas preguntas cortas.','Cuénteme qué le interesa, y le hago unas preguntas cortas.'),'pro-cand-otra':p('Tocá la que más se parezca, o decime cuál.','Toque la que más se parezca, o dígame cuál.'),
  'pro-cand-fin':p(`Listo, ya sé qué te interesa. Si es para vos, lo confirma ${Q}. ¿Te agendo?`,`Listo, ya sé qué le interesa. Si es para usted, lo confirma ${Q}. ¿Le agendo?`)})}
 // el código abre el chat del negocio con el mensaje escrito: solo queda si la persona lo envía, y así se dice
 if(Z.llevar)Object.assign(o,{'pro-llevar':p('Escaneá el código, y mandanos el mensaje que ya va escrito. Así te queda todo en el chat.','Escanee el código, y envíenos el mensaje que ya va escrito. Así le queda todo en el chat.'),'pro-llevar-cita':p('Con el primer código, nos mandás el mensaje y te queda en el chat. Con el segundo, la cita se guarda en el calendario de tu celular.','Con el primer código, nos envía el mensaje y le queda en el chat. Con el segundo, la cita se guarda en el calendario de su celular.'),
  'pro-pensar':p('Claro, pensalo con calma. Mandanos ese mensaje, y te queda todo en el chat. Aquí te esperamos.','Claro, piénselo con calma. Envíenos ese mensaje, y le queda todo en el chat. Aquí lo esperamos.')});
 // se pregunta por la atención, no por cómo le fue (en salud eso invita a hablar del diagnóstico). Si el negocio cambia opina.t, la voz dice lo mismo que la pantalla
 if(Z.opina)Object.assign(o,{'pro-opina':(Z.opina.t||p('¿Cómo te atendimos hoy?','¿Cómo le pareció la atención hoy?'))+p(' Tocá las estrellas, con toda confianza.',' Toque las estrellas, con toda confianza.'),'pro-queja':p('Qué pena con vos. Contame con las estrellas cómo te atendimos. Y si querés, llamo ya a una persona.','Qué pena con usted. Cuénteme con las estrellas cómo le pareció la atención. Y si quiere, llamo ya a una persona.'),
  'pro-gracias-alta':p('¡Qué alegría! Gracias por contarnos. Si querés, dejá tu reseña en Google, con ese código.','Qué alegría. Gracias por contarnos. Si quiere, deje su reseña en Google, con ese código.'),'pro-gracias-baja':p('Qué pena, y gracias por decírmelo. Si querés, llamo ya a una persona. Ahí queda el código de Google, por si querés dejar tu reseña.','Qué pena, y gracias por decírmelo. Si quiere, llamo ya a una persona. Ahí queda el código de Google, por si quiere dejar su reseña.')});
 // pagar con código: el robot no ve los pagos. Nunca dice «pagado»: manda a guardar el comprobante y a mostrarlo, y confirma una persona
 if(G){const ab=GC.some(c=>!c.valor)||!GC.length||G.fichas&&!GC.find(c=>c.id==G.fichas)?.valor,M=G.medios||[];
  if(GC.length>1)o['pro-paga']=p('¿Qué querés pagar? Tocá una opción.','¿Qué desea pagar? Toque una opción.');
  if(G.fichas)o['pro-paga-cual']=p('¿Cuál querés separar? Tocala, o decímela.','¿Cuál desea separar? Tóquela, o dígamela.');
  if(ab)o['pro-paga-valor']=p('¿Cuánto vas a pagar? Marcalo aquí, o decímelo.','¿Cuánto va a pagar? Márquelo aquí, o dígamelo.');
  if(M.length>1)o['pro-paga-medio']=p('¿Cómo querés pagar? Escogé una.','¿Cómo desea pagar? Escoja una.');
  if(!M.length||M.some(m=>m.tipo!='llave'))o['pro-paga-cod']=p(`Escaneá el código, y pagá desde tu celular. Guardá el comprobante, y mostralo ${COM}, que ahí te lo confirman.`,`Escanee el código, y pague desde su celular. Guarde el comprobante, y muéstrelo ${COM}, que ahí se lo confirman.`);
  if(M.some(m=>m.tipo=='llave'))o['pro-paga-llave']=p(`Esa es la llave. Pagá desde tu banco, guardá el comprobante, y mostralo ${COM}, que ahí te lo confirman.`,`Esa es la llave. Pague desde su banco, guarde el comprobante, y muéstrelo ${COM}, que ahí se lo confirman.`);
  o['pro-paga-ya']=p(`¡Listo! Mostrá el comprobante ${COM}, y ahí te lo confirman. Yo desde aquí no veo los pagos.`,`Listo. Muestre el comprobante ${COM}, y ahí se lo confirman. Yo desde aquí no veo los pagos.`);
  if(ab&&!Z.cuotas)o['pro-novalor']=p('No te entendí bien el valor. Marcalo con los números.','No le entendí el valor. Márquelo con los números, por favor.')}
 // los planes lado a lado, y «¿qué me alcanza?». Las cifras van en la pantalla
 if(NV)Object.assign(o,{'pro-niveles':Z.cuotas?p('Mirá las opciones, lado a lado. Tocá la que te guste, y te muestro cómo te queda a cuotas.','Mire las opciones, lado a lado. Toque la que le guste, y le muestro cómo le queda a cuotas.'):p('Mirá las opciones, lado a lado. Tocá la que te guste, y te agendo.','Mire las opciones, lado a lado. Toque la que le guste, y le agendo.'),
  'pro-niveles-dif':p('La diferencia está en lo que trae cada una. Ahí las ves, lado a lado.','La diferencia está en lo que trae cada una. Ahí las ve, lado a lado.')+((NV.de||[]).some(n=>n.recomendado)?' La que está marcada, es la que más recomendamos.':'')});
 if(AL){Object.assign(o,{'pro-alc':Z.cuotas?p('¿Cuánto tenés? Decime si es al mes, o en total, y marcá el valor.','¿Cuánto tiene? Dígame si es al mes, o en total, y marque el valor.'):p('¿Cuánto tenés? Marcalo aquí, o decímelo.','¿Cuánto tiene? Márquelo aquí, o dígamelo.'),
  'pro-alcanza':Z.cuotas&&(Z.cuotas.inicial||[0])[0]>0?p('Mirá las opciones. A cuotas, también hay que dar la inicial que ves ahí. Es aproximado, y está sujeto a estudio de crédito.','Mire las opciones. A cuotas, también hay que dar la inicial que ve ahí. Es aproximado, y está sujeto a estudio de crédito.'):p('Mirá, con eso te alcanza para esto.','Mire, con eso le alcanza para esto.')+(Z.cuotas?' Lo de cuotas es aproximado, y está sujeto a estudio de crédito.':''),'pro-alc-no':p('Con eso todavía no te alcanza. Pero mirá el que queda más cerca.','Con eso todavía no le alcanza. Pero mire el que queda más cerca.')});
  if(!Z.cuotas)o['pro-novalor']=p('No te entendí bien el valor. Marcalo con los números.','No le entendí el valor. Márquelo con los números, por favor.')}
 if(Z.referido)o['pro-amigo']=p('Escaneá el código, escogé a quién mandársela, y listo. La invitación ya va escrita.','Escanee el código, escoja a quién enviársela, y listo. La invitación ya va escrita.');return o};
// recados (recado.js): lo que se le pide al personal. Son iguales en todos los robots del mismo trato: sin cantidades, horas ni nombres (eso va en la pantalla), y nunca se dice que algo ya va o ya está si una persona no lo marcó
globalThis.FRASES_RECADO=N=>{const p=(a,b)=>N.trato!='usted'?a:b;return{
 're-abre':p('Decime qué necesitás, o tocalo aquí. Yo se lo paso al equipo.','Dígame qué necesita, o tóquelo aquí. Yo se lo paso al equipo.'),
 're-confirma':p('¿Te lo pido así?','¿Se lo pido así?'),
 're-lugar':p('¿Dónde estás, para que te lo lleven?','¿Dónde está usted, para que se lo lleven?'),
 're-hora':p('¿Para qué hora lo querés?','¿Para qué hora lo quiere?'),
 're-enviado':p('Listo, ya se lo pasé al equipo. Apenas me contesten, te cuento.','Listo, ya se lo pasé al equipo. Apenas me contesten, le cuento.'),
 're-agenda':p('Listo, quedó anotado para esa hora. Apenas me contesten, te cuento.','Listo, quedó anotado para esa hora. Apenas me contesten, le cuento.'),
 're-voy':p('Buenas noticias. Ya hay una persona encargada de lo que pediste.','Buenas noticias. Ya hay una persona encargada de lo que pidió.'),
 're-listo':p('Me avisan que lo que pediste ya está listo.','Me avisan que lo que pidió ya está listo.'),
 're-nohay':p('Qué pena con vos. Me dicen que eso no se puede. Mirá la respuesta aquí en la pantalla.','Qué pena con usted. Me dicen que eso no se puede. Mire la respuesta aquí en la pantalla.'),
 're-libre':p('Eso no lo resuelvo yo, pero se lo digo al equipo tal cual. ¿Está bien así?','Eso no lo resuelvo yo, pero se lo digo al equipo tal cual. ¿Está bien así?'),
 're-demora':p('Te soy sincero: todavía no me contestan. Mirá aquí qué podemos hacer.','Le soy sincero: todavía no me contestan. Mire aquí qué podemos hacer.'),
 're-espera':p('Ya se lo pasé al equipo, pero todavía no me contestan. Apenas me digan algo, te cuento.','Ya se lo pasé al equipo, pero todavía no me contestan. Apenas me digan algo, le cuento.'),
 're-apura':p('Listo, les volví a insistir, para que no se les pase.','Listo, les volví a insistir, para que no se les pase.'),
 're-yainsisti':p('Acabo de insistirles. Démosles un momentico.','Acabo de insistirles. Démosles un momentico.'),
 're-cancela':p('Listo, ya lo quité.','Listo, ya lo quité.'),
 're-notarde':p('Eso ya lo tiene una persona. Decile cuando venga, y te lo cambia.','Eso ya lo tiene una persona. Dígale cuando venga, y se lo cambia.'),
 're-cual':p('¿Cuál quitamos? Tocalo en la lista.','¿Cuál quitamos? Tóquelo en la lista.'),
 're-vacio':p('Todavía no me has pedido nada. ¿Qué necesitás?','Todavía no me ha pedido nada. ¿Qué necesita?'),
 're-mis':p('Mirá, así va lo que pediste.','Mire, así va lo que pidió.'),
 're-reloj':p('Listo. Yo te aviso cuando se cumpla el tiempo.','Listo. Yo le aviso cuando se cumpla el tiempo.'),
 're-tiempo':p('¡Tiempo! Ya se cumplió lo que me pediste.','Tiempo. Ya se cumplió lo que me pidió.'),
 're-salud':p('Se lo pido al equipo. Ellos te confirman si lo podés tomar. ¿Está bien?','Se lo pido al equipo. Ellos le confirman si lo puede tomar. ¿Está bien?'),
 're-plan':p('Con mucho gusto. Te hago unas preguntas cortas, y lo organizo con el equipo.','Con mucho gusto. Le hago unas preguntas cortas, y lo organizo con el equipo.'),
 're-planlisto':p('Mirá, así quedaría todo. Si está bien, se lo paso al equipo.','Mire, así quedaría todo. Si está bien, se lo paso al equipo.'),
 're-falta':p('Decímelo, o tocalo aquí en la pantalla.','Dígamelo, o tóquelo aquí en la pantalla.'),
 're-cambio':p('Cambiado. ¿Así está bien?','Cambiado. ¿Así está bien?')}};
