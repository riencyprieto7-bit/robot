// Entrenar al personal nuevo: lecciones por pasos con foto, preguntas que explican, práctica con un cliente de mentira y el avance del equipo.
// N.cursos=[{id,n,s,k,pasos:[{t,d,v}],preguntas:[{t,v,o:[3 opciones],ok:índice,p:paso que la enseña,r:'tema para el panel',si,no}]}] · foto de cada paso en fotos/<negocio>/<curso>-<n>.webp
// N.practicas=[{id,n,s,dice,ideas:[[qué,palabras]],ej}] · N.equipo=[[nombre,[cursos ya hechos]]] (de ejemplo)
// En la pantalla solo se ve quién terminó cada lección; en qué falló lo ve la persona encargada, en su panel.
{const N=window.NEG,CU=N.cursos,C=Object.fromEntries(CU.map(c=>[c.id,c])),PR=N.practicas,K='curso-'+N.id;
let P='',luego=null,cur=null,i=0,cola=[],fallos=[],resp=0,caso=null,mejor=0,falta=[],veces=0,pant='',crudo='',HE=[];
try{HE=JSON.parse(localStorage[K]||'[]').filter(h=>Date.now()-h.t<6048e5)}catch{}
const guarda=()=>{try{localStorage[K]=JSON.stringify(HE.slice(-60))}catch{}},corto=()=>P.split(' ')[0],hizo=(p,c)=>HE.some(h=>h.p==p&&h.c==c);
const foto=(c,n)=>`<img class=fo src="fotos/${N.id}/${c}-${n+1}.webp" alt="">`;CU.forEach(c=>c.pasos.forEach((_,n)=>{const f=new Image();f.src=`fotos/${N.id}/${c.id}-${n+1}.webp`}));
const fila=L=>`<div class=fila>${L.map((o,k)=>`<button data-i=${k} class=${k?'o':'g'}>${E(o[0])}</button>`).join('')}</div>`;
const sinRobot=f=>f().catch(()=>di('sinred','ges'));
// ---------- quién es ----------
const conNombre=f=>{if(P)return f();luego=f;CITA.empieza('entrar')};N.flujos.entrar.fin=D=>{const W=crudo.split(/[^\p{L}]+/u);P=D.nombre.split(' ').map(w=>{const x=W.find(x=>norma(x)==norma(w));return x?w[0]==w[0].toUpperCase()?x[0].toUpperCase()+x.slice(1).toLowerCase():x.toLowerCase():w}).join(' ');const f=luego;luego=null;f?f():puestos()};
const otra=()=>{P='';crudo='';cur=null;conNombre(puestos)};
// ---------- lecciones ----------
const puestos=()=>conNombre(()=>{toque();cur=null;ver('puestos',`${corto()}, ¿qué aprendemos?`,`<div id=tar class=n${CU.length}>${CU.map(c=>`<button data-c=${c.id} class="${hizo(P,c.id)?'hecho':''}">${foto(c.id,(c.f||1)-1)}<div><b>${E(c.n)}</b><em>${hizo(P,c.id)?'Aprendido':''}</em><span>${E(c.s)}</span></div></button>`).join('')}</div>${fila([['Volver'],[`No soy ${corto()}`]])}`,'cata');
 $('zona').querySelector('.g').className='o';document.querySelectorAll('#tar button').forEach(b=>b.onclick=()=>{tono([880],.04);leccion(b.dataset.c)});const F=[()=>inicio(false),otra];document.querySelectorAll('.fila button').forEach(b=>b.onclick=()=>F[b.dataset.i]());OPS=[...CU.map(c=>[c.n,'',()=>leccion(c.id)]),['Volver','',F[0]],[`No soy ${corto()}`,'',otra]];di('puestos','exd')});
const leccion=id=>conNombre(()=>{cur=C[id];i=0;fallos=[];cola=cur.preguntas.map((_,k)=>k);paso()});
const barra=(e)=>`<ol id=pasos>${[...cur.pasos,...cur.preguntas].map((_,k)=>`<li class="${k<e?'ya':k==e?'es':''}"></li>`).join('')}</ol>`;
const paso=(rep)=>{toque();pant=rep!=null?'pregunta':'paso';const n=rep??i,p=cur.pasos[n],u=n==cur.pasos.length-1,L=rep!=null?[['Volver a la pregunta','',()=>pregunta()]]:[[u?'Vamos a las preguntas':'Ya entendí','',sigue],['Repetir','',()=>di(`p-${cur.id}-${n+1}`,'exd')],[n?'Atrás':'Salir','',()=>n?(i--,paso()):puestos()]];
 ver('paso',p.t,`${barra(rep!=null?cur.pasos.length+cur.preguntas.length-cola.length:n)}<div id=fic>${foto(cur.id,n)}<div id=inf><i>${n+1}</i><p>${E(p.d)}</p></div></div>${fila(L)}`,'cata');ata(L,'.fila button');di(`p-${cur.id}-${n+1}`,'exd')};
const sigue=()=>{if(i<cur.pasos.length-1){i++;paso()}else{pregunta()}};
const pregunta=()=>{toque();pant='pregunta';resp=0;const k=cola[0],q=cur.preguntas[k];ver('pregunta',q.t,`${barra(cur.pasos.length+cur.preguntas.length-cola.length)}<div id=preg>${q.o.map((o,n)=>`<button data-n=${n}><i>${'ABC'[n]}</i><b>${E(o)}</b></button>`).join('')}</div><p id=exp></p>${fila([['Repasar'],['Salir']])}`,'cata');$('zona').querySelector('.g').className='o';
 document.querySelectorAll('#preg button').forEach(b=>b.onclick=()=>elige(+b.dataset.n));const F=[()=>paso(q.p),()=>puestos()];document.querySelectorAll('.fila button').forEach(b=>b.onclick=()=>F[b.dataset.i]());OPS=[...q.o.map((o,n)=>[o,'',()=>elige(n)]),['Repasar','',F[0]],['Salir','',F[1]]];di(`q-${cur.id}-${k+1}`,'ges')};
const elige=n=>{if(resp||pantalla!='pregunta')return;toque();resp=1;const k=cola.shift(),q=cur.preguntas[k],ok=n==q.ok;document.querySelectorAll('#preg button').forEach((b,m)=>{b.disabled=true;b.className=m==q.ok?'bien':m==n?'mal':'no'});$('exp').textContent=ok?q.si:q.no;
 if(ok){alegre();tono([659,784,988],.07);suelta('bri',6,400+MA,430)}else{tono([330,262],.07);if(!fallos.includes(k))fallos.push(k);cola.push(k)}
 const f=()=>cola.length?pregunta():logro(),L=[[cola.length?'Seguir':'Ver cómo me fue','',f]];$('zona').querySelector('.fila').outerHTML=fila(L);ata(L,'.fila button');di(`${ok?'si':'no'}-${cur.id}-${k+1}`,ok?'pul':'exd')};
const logro=()=>{const c=cur,T=c.preguntas.length,b=T-fallos.length,R=fallos.map(k=>c.preguntas[k].r);HE=HE.filter(h=>!(h.p==P&&h.c==c.id));HE.push({p:P,c:c.id,t:Date.now()});guarda();cur=null;
 const L=[[c.practica?'Practicar con un cliente':'Aprender otra cosa','',c.practica?()=>practicas():()=>puestos()],['Ver el equipo','',avance],['Inicio','',()=>inicio(false)]];
 ver('logro',b==T?'¡Todo a la primera!':'¡Lección aprendida!',`<div id=sello><b>${b}<small>de ${T}</small></b><div><strong>${E(P)}</strong><p>${E(c.n)}</p><p>${b==T?'Todas las respuestas bien, de una.':'A la primera. Lo demás lo repasamos hasta que salió bien.'}</p></div></div>${fila(L)}`);ata(L,'.fila button');alegre(4);suelta('bri',16,400+MA,430);di(b==T?'logro':'logro2','pul');
 sinRobot(()=>mandar({tipo:R.length?'Lección con repaso':'Lección aprendida',campos:[['Persona',P],['Lección',c.n],['A la primera',`${b} de ${T}`],['Por reforzar',R.join(', ')||'Nada']]}))};
// ---------- práctica: el robot hace de cliente ----------
const practicas=()=>conNombre(()=>{toque();caso=null;opciones('practicas','¿Qué cliente te mando?',PR.map(p=>[p.n,p.s,()=>practica(p.id)]).concat([['Volver al inicio','',()=>inicio(false)]]));di('practicas','ges')});
const practica=(id,otraVez)=>conNombre(()=>{toque();caso=PR.find(p=>p.id==id);if(!otraVez)mejor=0,falta=caso.ideas.map(a=>a[0]),veces=0;const L=[['Ver un ejemplo','',ejemplo],['Otro cliente','',()=>(cierra(),practicas())]];
 ver('practica','Yo soy el cliente',`<div id=globo>${E(caso.dice)}</div><p id=pide>Contestame hablando, como lo harías en el trabajo.</p>${fila(L)}`);$('zona').querySelector('.g').className='o';ata(L,'.fila button');di('dice-'+id,'ges').then(ok=>{if(ok&&pantalla=='practica'&&SR)charla=1})});
const ejemplo=()=>{toque();const L=[['Ahora yo','',()=>practica(caso.id,1)],['Otro cliente','',()=>(cierra(),practicas())]];ver('ejemplo','Se puede decir así',`<div id=globo class=yo>${E(caso.ej)}</div>${fila(L)}`);ata(L,'.fila button');di('ej-'+caso.id,'exd')};
const evalua=(t,s)=>{toque();charla=0;veces++;const V=caso.ideas.map(a=>new RegExp('\\b(?:'+a[1]+')').test(t)),n=V.filter(Boolean).length,T=V.length;if(n>=mejor){mejor=n;falta=caso.ideas.filter((_,k)=>!V[k]).map(a=>a[0])}
 const L=n==T?[['Otro cliente','',()=>practicas()],['Ver el equipo','',avance],['Inicio','',()=>inicio(false)]]:[['Otra vez','',()=>practica(caso.id,1)],['Ver un ejemplo','',ejemplo],['Otro cliente','',()=>(cierra(),practicas())]];
 ver('evalua',n==T?'¡Así se atiende!':n?'Vas bien, falta un poco':'Probemos otra vez',`<p id=oi>${E(s)}</p><ul id=ideas>${caso.ideas.map((a,k)=>`<li class=${V[k]?'ya':'no'}>${E(a[0])}</li>`).join('')}</ul>${fila(L)}`);ata(L,'.fila button');if(n==T){alegre(3);suelta('bri',14,400+MA,430);cierra()}else if(n)alegre();di(n==T?'pr-bien':n?'pr-casi':'pr-nada',n==T?'pul':'ges')};
const cierra=()=>{if(!caso||!veces)return;const c=caso,T=c.ideas.length,b=mejor,v=veces,F=b==T?[]:falta;veces=0;sinRobot(()=>mandar({tipo:b==T?'Práctica lograda':'Práctica con repaso',campos:[['Persona',P],['Cliente',c.n],['Logró',`${b} de ${T}`],['Intentos',String(v)],['Por reforzar',F.join(', ')||'Nada']]}))};
// ---------- el equipo ----------
const avance=()=>{toque();const G=[...new Set(HE.map(h=>h.p))].slice(-4).reverse().map(p=>[p,HE.filter(h=>h.p==p).map(h=>h.c),1]).concat(N.equipo.map(e=>[...e,0])).slice(0,6);
 ver('avance','Quién ya aprendió',`<table id=equipo><tr><th></th>${CU.map(c=>`<th>${E(c.n)}</th>`).join('')}</tr>${G.map(g=>`<tr class="${g[2]?'mio':''}"><td>${E(g[0])}</td>${CU.map(c=>`<td class=${g[1].includes(c.id)?'si':'no'}><i>${g[1].includes(c.id)?'✓':''}</i></td>`).join('')}</tr>`).join('')}</table><p class=nota>${E(N.equipo.map(e=>e[0]).join(', ').replace(/, ([^,]+)$/,' y $1'))} son de ejemplo. Qué reforzar con cada quien, solo lo ve la persona encargada en su panel.</p>${fila([['Aprender algo'],['Volver']])}`,'cata');
 const L=[['Aprender algo','',()=>puestos()],['Volver','',()=>inicio(false)]];ata(L,'.fila button');di('avance','exd')};
// ---------- accidente: el 123 en grande y avisar ----------
N.urgencia={r:new RegExp('\\b(?:'+N.urg.k+')\\b'),hacer:()=>{toque();charla=0;const L=[['Que venga alguien ya','',async()=>{try{await mandar({tipo:'ACCIDENTE en el puesto',campos:[['Dónde','Pantalla del robot'],...(P?[['Avisa',P]]:[])]});dato('Ya avisé al equipo',N.urg.d);di('yaviene')}catch(e){di('sinred','ges')}}],['Volver','',()=>inicio(false)]];ver('urgencia',N.urg.t,`<div id=urg><b>123</b><p>${E(N.urg.d)}</p></div>${fila(L)}`,'cata');ata(L,'.fila button');di('urgencia','pul')}};
window.CURSO={puestos,leccion,paso,sigue,elige,pregunta,practicas,practica,evalua,ejemplo,avance,quien:()=>P,estado:()=>({c:cur?.id,i,cola:[...cola],fallos:[...fallos]})};
Object.defineProperty(N.inicio,'t',{get:()=>P?`${corto()}, ¿qué sigue?`:N.inicioT});
const retoma=()=>pant=='paso'?paso():cola.length?pregunta():logro();
// en medio de una lección se puede preguntar algo del puesto y volver
for(const T of N.temas){const o=T.ops||[];Object.defineProperty(T,'ops',{get:()=>cur?[['Volver a la lección',retoma],...o]:o})}
const li=N.limpiar;N.limpiar=()=>{li&&li();cierra();caso=null;cur=null;if(!quieto){P='';luego=null}};
const oc=N.ocupado;N.ocupado=()=>['paso','pregunta','practica','evalua'].includes(pantalla)||!!oc?.();
const at=N.atras;N.atras=t=>{if(/\binicio\b/.test(t))return false;if(cur&&!['paso','pregunta'].includes(pantalla)){retoma();return true}if(pantalla=='paso'&&cur){i?(i--,paso()):puestos();return true}if(pantalla=='pregunta'){paso(cur.preguntas[cola[0]??0].p);return true}if(['evalua','ejemplo'].includes(pantalla)){practicas();return true}return at?at(t):false};
// ---------- entiende ----------
const w=t=>t.split(' ').length,es=(t,r)=>new RegExp('\\b(?:'+r+')\\b').test(t);
N.primero=(t,t0,s)=>{crudo=s;if(pantalla!='practica')return false;if(w(t0)<5){if(es(t0,'ejemplo|no se|ni idea'))return ejemplo(),true;if(es(t0,'otro cliente'))return cierra(),practicas(),true;if(es(t0,'salir|terminar|inicio|volver'))return inicio(false),true;if(es(t0,'repit\\w+|repet\\w+|que dijiste|como dijo'))return di('dice-'+caso.id,'ges'),true}evalua(t0,s);return true};
const SIGUE='si|ya|listo|lista|ok|okey|dale|sigue|sigamos|seguir|seguimos|siga|siguiente|continua|continuar|continuemos|entendi|entendido|claro|de una|vamos|adelante|que mas';
const lee=t=>{const m=t.match(/^(?:es |creo que )?(?:la |opcion |letra |la letra |la opcion )?(a|b|be|ve|c|ce|se)$/);if(m)return'a b be ve c ce se'.split(' ').indexOf(m[1])<1?0:/^(b|be|ve)$/.test(m[1])?1:2;const q=cur.preguntas[cola[0]],W=new Set(t.split(' ').filter(a=>a.length>2)),P=q.o.map(o=>{const x=norma(o).split(' ').filter(a=>a.length>3);return x.filter(a=>[...W].some(b=>b.slice(0,5)==a.slice(0,5))).length/x.length}),M=Math.max(...P);return M>=.34&&P.filter(a=>a==M).length==1?P.indexOf(M):-1};
const cual=t=>CU.find(c=>es(t,c.k))?.id;
(N.oye=N.oye||[]).push((t,t0)=>{if(window.CITA.activo())return false;
 if(pantalla=='paso'&&cur){if(es(t0,'repit\\w+|repet\\w+|otra vez|de nuevo|no entendi')&&w(t0)<7)return di(`p-${cur.id}-${i+1}`,'exd'),true;if(w(t0)<6&&es(t0,SIGUE)){const b=$('zona').querySelector('.fila .g');b?b.click():sigue();return true}}
 if(pantalla=='pregunta'&&cur){if(resp){if(w(t0)<5&&es(t0,SIGUE))return $('zona').querySelector('.fila .g').click(),true}else{if(w(t0)<6&&es(t0,'no se|ni idea|repas\\w+|ayud\\w+|no me acuerdo'))return paso(cur.preguntas[cola[0]].p),true;for(const[k,r]of[[0,'primer\\w*'],[1,'segund\\w*'],[2,'tercer\\w*|ultim\\w*']])if(w(t0)<5&&es(t0,r))return elige(k),true;const k=lee(t0);if(k>=0)return elige(k),true}}
 if(['evalua','ejemplo'].includes(pantalla)&&w(t0)<6){if(es(t0,'otra vez|de nuevo|repet\\w+|ahora yo|intent\\w+|si|dale'))return practica(caso?.id||PR[0].id,1),true;if(es(t0,'ejemplo')&&caso)return ejemplo(),true;if(es(t0,'otro'))return cierra(),practicas(),true}
 if(pantalla=='practicas'||es(t0,'practi[cq]\\w+|simul\\w+|hace(?:me)? de cliente|ensay\\w+')){const p=PR.find(p=>es(t0,p.k));if(p)return practica(p.id),true;if(pantalla!='practicas')return practicas(),true}
 if(es(t0,'quien (?:ya )?(?:aprendio|termino|falta)|quienes|avance|progreso|como va(?:mos)?(?: el equipo)?|el equipo|resultados?'))return avance(),true;
 if(es(t0,'no soy|soy otr[ao]|cambiar de persona|otra persona aqui')&&P)return otra(),true;
 const c=cual(t0),q=es(t0,'ensen\\w+|aprend\\w+|leccion\\w*|curso\\w*|capacit\\w+|entren\\w+|empez\\w+|empec\\w+|arranc\\w+|puesto|trabaj\\w+|nuev[ao]|me toca|voy (?:a|para|en)|estoy en|primer dia|explic\\w+|como (?:es|se hace|funciona|hago)');
 if(c&&(q||w(t0)<4))return leccion(c),true;if(!c&&q&&!N.temas.some(T=>puntos(T.k,t)>=.8))return puestos(),true;return false})}
