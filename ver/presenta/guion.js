// Libreto del robot presentador. Una sola fuente: frases que se graban (GUION.frases), textos de pantalla y tablas de negocios, dolores y ramas.
// Si se cambia una frase, correr después: ~/Herramientas/robots-paradisse/v/bin/python presenta/graba.py
(g=>{
const frases={
// E0
'px-hola':'¡Hola! Qué bueno que vino.',
// E1
'px-dedo':'Páseme el dedo por encima. Despacio.','px-vio':'¿Vio? Me acaba de cambiar de oficio.','px-siga':'Siga, siga. Tengo más ropa.','px-solo':'Mire lo que pasa cuando cambio de oficio.','px-camara':'¿Quiere hacerlo sin tocarme? Prenda la cámara.','px-mano':'No me toque. Levante una mano y muévala.','px-mano-no':'No le veo bien la mano. Sigamos con el dedo.','px-espejo':'Sonría. Yo también sé hacerlo.',
// E2
'px-veinte':'Veinte negocios, veinte robots. Y cada uno sabe de lo suyo.','px-toca':'Toque el que quiera y se lo presento.',
'px-clinica':'En la clínica doy el turno, digo en qué piso es y agendo la cita.','px-estetica':'En cirugía plástica explico con calma, sin prometer resultados.','px-odontologia':'En odontología respondo la pregunta de siempre: ¿duele?','px-veterinaria':'En la veterinaria, si es una urgencia, aviso de inmediato.','px-banco':'En el banco doy el turno y enseño a cuidarse del fraude.','px-alcaldia':'En la alcaldía digo qué papeles traer, antes de hacer la fila.','px-inmobiliaria':'En la inmobiliaria busco por zona y por presupuesto.','px-constructora':'En la constructora muestro el apartamento y agendo la visita.','px-concesionario':'En el concesionario muestro el carro por fuera y por dentro.','px-motos':'Con las motos ayudo a escoger, según para qué la necesita.','px-taller':'En el taller recibo el carro y le digo en qué va el arreglo.','px-ferreteria':'En la ferretería le digo el pasillo exacto.','px-ropa':'En la tienda de ropa, usted se ve con la prenda puesta.','px-optica':'En la óptica se prueba las gafas frente a la cámara.','px-joyeria':'En la joyería ayudo a escoger el regalo, según la ocasión.','px-peluqueria':'En la peluquería agendo con el estilista que usted quiera.','px-hotel':'En el hotel mando su pedido a la habitación.','px-restaurante':'En el restaurante tomo el pedido y lo mando a la cocina.','px-gimnasio':'En el gimnasio recomiendo según su meta.','px-entrenador':'Y con los empleados nuevos, yo les enseño el puesto.',
// E3
'px-negocio':'Ahora hablemos del suyo. ¿Qué negocio tiene?','px-duele':'¿Y qué es lo que más tiempo le quita?','px-armo':'Listo. Déjeme vestirme para usted.','px-asi':'Así sería el suyo. Con tres cosas para empezar.','px-otro':'De ese negocio no tengo traje todavía. Le presto uno parecido.','px-idioma':'Hablar otros idiomas todavía no lo hago. Se lo digo de una vez.','px-confirma':'¿Le entendí bien? Mire y me corrige.','px-repite':'Se me escapó. ¿Me lo dice otra vez?','px-botones':'Mejor tóquelo aquí, y seguimos.',
// E4
'px-reto':'Pregúnteme algo que yo no sepa.','px-nose':'Eso no lo sé. Pero usted me lo puede enseñar, aquí mismo.','px-ensene':'¿Qué debo contestar?','px-otraforma':'¿Y de qué otra manera lo preguntaría un cliente?','px-aprendi':'Ya me lo aprendí. Póngame a prueba: pregúntelo distinto.','px-mense':'Esto fue lo que me enseñaron.','px-duda':'Creo que me pregunta por esto. ¿Sí?','px-guarda':'Otros se quedan callados. Yo anoto lo que no supe, para que usted lo vea.',
// E5
'px-frase':'Dígame qué necesita un cliente suyo.','px-reparto':'Ya sé qué le toca a cada uno.','px-hora':'Ahora cámbieme la hora.','px-mire':'Mire. Todos se acomodaron solos.',
// E6
'px-ramas':'Estas son mis habilidades. Toque una y se la muestro.','px-r-ve':'Lo veo llegar. No sé quién es, y así está bien.','px-r-voz':'Hábleme normal, como le habla a cualquiera.','px-r-viste':'Pruébeselo sin ponérselo.','px-r-vende':'Dígame cuánto da de inicial y mire mis brazos.','px-r-agenda':'Escoja la hora y llévesela en el celular.','px-r-equipo':'Usted lo pide una vez. El equipo sabe qué hacer.','px-r-ensena':'También entreno a la gente nueva. ¿Me contesta una?','px-r-varias':'Y puedo estar en varias pantallas del local.',
// E7
'px-lleve':'Este ya tiene su nombre. Lléveselo en el celular.','px-gracias':'Gracias por enseñarme. Aquí lo espero.','px-sigue':'¿Sigue por ahí?'};
g.GUION={
nombre:'el presentador', // provisional: lo decide el dueño. Ninguna frase grabada lo dice.
frases,
// textos de pantalla (E1 = clave e1…); `pie` va pequeño y dice lo que es de muestra
pantalla:{
 e0:{web:'Toque para despertarme',app:'Acérquese'},
 e1:{t:'Páseme el dedo',ya:'Usted me viste',camara:'Moverme con la mano',pie:'La imagen no sale de este equipo ni se guarda'},
 e2:{t:'Veinte negocios',probar:'Probar este',armar:'Armar el mío',pie:'Los negocios y productos de las muestras son inventados'},
 e3:{negocio:'¿Qué negocio tiene?',dolor:'¿Qué le quita tiempo?',asi:'Así sería el suyo',nombre:'¿Cómo se llama su negocio?',otro:'Otro negocio'},
 e4:{t:'Pregúnteme algo que yo no sepa',contador:n=>'Hoy me preguntaron y no supe: '+n,respuesta:'¿Qué debo contestar?',otra:'¿De qué otra manera lo preguntarían?',prueba:'Ahora pregúntelo distinto',mense:'Me lo enseñaron ahora',pie:'Así funciona en esta demostración. Se borra al terminar',
  // [pregunta, otra manera, respuesta de ejemplo, con qué ponerlo a prueba]: botones para quien no quiera escribir ni hablar
  ejemplos:[['¿Tienen parqueadero?','¿Dónde puedo dejar el carro?','Sí, al lado del local.','¿Hay dónde parquear?'],['¿Puedo entrar con mi perro?','¿Aceptan mascotas?','Sí, con correa.','¿Dejan entrar perritos?'],['¿Hacen domicilios?','¿Me lo llevan a la casa?','Sí, en toda la ciudad.','¿Me lo mandan a domicilio?']]},
 e5:{t:'Una frase. Cuatro personas en lo suyo.',hora:'Mueva la hora',pie:'En esta demostración no se le avisa a nadie. En su local, el aviso le llega a su equipo'},
 e6:{t:'Toque una y se la muestro'},
 e7:{t:'Lléveselo',abrir:'Abrir este robot aquí',pie:'En el celular verá la muestra; lo que me enseñó se borra aquí'},
 siempre:{atras:'Atrás',saltar:'Saltar',silencio:'Silencio'}},
// E1: orden en que entran los oficios en la cortina
orden:['clinica','banco','restaurante','taller','hotel','ropa','odontologia','concesionario','joyeria','veterinaria','gimnasio','alcaldia','peluqueria','ferreteria','optica','constructora','motos','estetica','inmobiliaria','entrenador'],
grupos:[['Salud',['clinica','estetica','odontologia','veterinaria']],['Trámite y vivienda',['banco','alcaldia','inmobiliaria','constructora']],['Motor y herramienta',['concesionario','motos','taller','ferreteria']],['Estilo',['ropa','optica','joyeria','peluqueria']],['Estadía y equipo',['hotel','restaurante','gimnasio','entrenador']]],
oficios:{clinica:'Clínica',estetica:'Cirugía plástica',odontologia:'Odontología',veterinaria:'Veterinaria',banco:'Banco',alcaldia:'Alcaldía',inmobiliaria:'Inmobiliaria',constructora:'Constructora',concesionario:'Concesionario',motos:'Motos',taller:'Taller',ferreteria:'Ferretería',ropa:'Tienda de ropa',optica:'Óptica',joyeria:'Joyería',peluqueria:'Peluquería y spa',hotel:'Hotel',restaurante:'Restaurante',gimnasio:'Gimnasio',entrenador:'Equipo de trabajo'},
// E3: dolor → botón, 3 ramas y 3 fichas [qué haría, rama que lo muestra]. Solo cosas que los robots ya hacen («aprender lo que no supo» no se ofrece como instalado).
// `falta`: se dice que todavía no se hace (con px-idioma)
dolores:{
 fila:{t:'La fila y la espera',ramas:['agenda','voz','equipo'],hace:[['Da el turno y lo llama','agenda'],['Contesta mientras esperan','voz'],['Avisa a quien le toca','equipo']]},
 repite:{t:'Preguntan siempre lo mismo',ramas:['voz','vende','varias'],hace:[['Contesta las veces que sea','voz'],['Muestra foto y precio','vende'],['Responde en varias pantallas','varias']]},
 nollegan:{t:'Las citas que se pierden',ramas:['agenda','equipo','voz'],hace:[['La cita queda en el celular','agenda'],['El equipo sabe quién viene','equipo'],['Agenda hablando','voz']]},
 sevan:{t:'Se van sin comprar',ramas:['vende','viste','voz'],hace:[['Recomienda y saca la cuenta','vende'],['Se lo muestra puesto','viste'],['Atiende a la persona que espera','voz']]},
 encuentra:{t:'No encuentran las cosas',ramas:['voz','vende','equipo'],hace:[['Dice dónde queda','voz'],['Muestra opciones con foto','vende'],['Pide que se lo traigan','equipo']]},
 nuevo:{t:'Enseñarle al empleado nuevo',ramas:['ensena','equipo','voz'],hace:[['Enseña el puesto con preguntas','ensena'],['Reparte las tareas','equipo'],['Contesta lo que el nuevo no sabe','voz']]},
 idioma:{t:'Llegan extranjeros',ramas:['voz','agenda','equipo'],hace:[['Atiende en español, con fotos','voz'],['Agenda con toques','agenda'],['Llama a quien hable su idioma','equipo']],falta:'px-idioma'},
 probar:{t:'Quieren ver cómo les queda',ramas:['viste','vende','voz'],hace:[['Se lo muestra puesto','viste'],['Combina y dice el precio','vende'],['Contesta de tallas y cambios','voz']]}},
// E6: rama → nombre de la ficha, idea corta y frase que dice al abrirla
ramas:{ve:{t:'Ve',d:'Nota cuando llegan',voz:'px-r-ve'},voz:{t:'Oye y habla',d:'Contesta sin fila',voz:'px-r-voz'},viste:{t:'Viste',d:'Pruébeselo sin ponérselo',voz:'px-r-viste'},vende:{t:'Vende',d:'Hace la cuenta',voz:'px-r-vende'},agenda:{t:'Agenda',d:'La cita, al celular',voz:'px-r-agenda'},equipo:{t:'Mueve al equipo',d:'Cada uno en lo suyo',voz:'px-r-equipo'},ensena:{t:'Enseña',d:'Entrena al nuevo',voz:'px-r-ensena'},varias:{t:'Se multiplica',d:'Varias pantallas',voz:'px-r-varias'}}};
})(globalThis);
