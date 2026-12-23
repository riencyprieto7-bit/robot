// Cerebro de las demos: pantallas, oído y conversación. Todo lo propio de cada negocio viene en NEG (negocios/<id>.js).
const N=window.NEG;N.saludos=N.saludos||(N.hola||[1]).length;const FR=FRASES_COMUNES(N),VOS=N.trato!='usted',tv=$('tv'),vu=(a,b)=>VOS?a:b;onresize=()=>encaja(0,1);onresize();
let quieto=0,sigo=0,charla=0,ult='',nNo=0,OPS=[],pantalla='';
const toque=()=>{quieto=Date.now();sigo=0},esc0=()=>$('tapa');
const di=(id,g,op)=>{ult=id;const h=decir(id,FR[id]||id,op);if(g)senalar(g,1.8);(N.gestos&&N.gestos[id]||[]).forEach(a=>actua(a));return h};
const heroe=v=>{clearTimeout(window.heroT);tv.classList.toggle('heroe',!!v)};
const alegre=(s=1.8)=>{felizT=1;setTimeout(()=>felizT=0,s*1000)};
// cambia la pantalla. cls: '' normal · 'cata' robot chiquito y zona grande
function ver(id,t,h,cls=''){heroe(0);pantalla=id;OPS=[];tv.dataset.p=id;tv.classList.toggle('cata',cls.includes('cata')||!!N.chico?.());const q=$('tit');q.style.fontSize='';q.textContent=t;$('sub').textContent='';$('zona').className=cls;$('zona').innerHTML=h;$('zona').scrollTop=0}
const bot=(o,i)=>`<button data-i=${i} class="${o[3]||''}"><b>${E(o[0])}</b>${o[1]?`<span>${E(o[1])}</span>`:''}</button>`;
function ata(ops,sel='.ops button'){OPS=ops;document.querySelectorAll('#zona '+sel).forEach(b=>b.onclick=()=>{toque();tono(N.tono||[740,988],.06);asT=hoy0();ops[b.dataset.i][2]()})}
function opciones(id,t,ops,cls=''){ver(id,t,`<div class="ops n${ops.length}">${ops.map(bot).join('')}</div>`,cls);ata(ops)}
// tarjeta de respuesta: dato grande y dos caminos
function dato(t,txt,ops=[]){const L=ops.length?ops:[[vu('Volver al inicio','Volver al inicio'),'',()=>inicio(false)]];ver('dato',t,`<p id=dato>${E(txt)}</p><div class=fila>${L.map((o,i)=>`<button data-i=${i} class="${i?'o':'g'}">${E(o[0])}</button>`).join('')}</div>`);ata(L,'.fila button')}
function inicio(hablar=true){callar();brazos(0,0,0);giroT=0;nNo=0;N.limpiar&&N.limpiar();opciones('inicio',N.inicio.t,N.inicio.ops());alegre(2.6);if(hablar){heroe(1);heroT=setTimeout(()=>heroe(0),3400);cercaT=1;setTimeout(()=>cercaT=0,3000);di('hola'+(1+(Math.random()*N.saludos|0)));brazos(0,'hol',3.2);mira(0,0,3)}toque()}
const ACC={inicio:()=>inicio(false),preguntas:()=>preguntas(),persona:()=>persona()};
function tema(x){toque();const T=N.temas.find(a=>a.id==x);if(!T)return;if(T.hacer)return T.hacer();dato(T.t,T.d,(T.ops||[]).map(o=>[o[0],'',typeof o[1]=='string'?ACC[o[1]]||(()=>tema(o[1])):o[1]]).concat([[vu('Otra pregunta','Otra pregunta'),'',preguntas]]));di('t-'+x,'exd')}
function preguntas(){toque();const L=N.temas.filter(a=>a.m);opciones('preguntas',vu('¿Qué querés saber?','¿Qué desea saber?'),L.map(a=>[a.m,'',()=>tema(a.id)]));di('preguntas','ges')}
// ---------- buzón ----------
async function buzon(o){const r=await fetch('/recibe/',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({k:window.LLAVE,neg:N.id,...o})});if(!r.ok)throw Error('buzón '+r.status);return r.json()}
const mandar=d=>buzon({a:'sube',d});
// ---------- pasar a una persona: avisa al panel y deja el código de WhatsApp ----------
const WA='573117222948',urlWa=m=>`https://wa.me/${WA}?text=`+encodeURIComponent(m);
function qr(el,u){const q=qrcode(0,'M');qrcode.stringToBytes=qrcode.stringToBytesFuncs['UTF-8']||qrcode.stringToBytes;q.addData(u);q.make();el.innerHTML=q.createSvgTag({cellSize:4,margin:0,scalable:true});el.dataset.u=u}
function persona(motivo=''){toque();charla=0;ver('persona',N.personaT||'Hablar con una persona',`<div id=q><div id=cod></div><div><p><b>${vu('Escaneá con tu celular','Escanee con su celular')}</b>${vu('Se abre WhatsApp con el mensaje listo.','Se abre WhatsApp con el mensaje listo.')}</p><p class=nota>Código de ejemplo: abre el WhatsApp de RP ADS. En cada negocio abre el suyo.</p></div></div><div class=fila><button class=g id=avisa>${E(N.avisa||'Que venga alguien')}</button><button class=o id=vol>Volver</button></div>`);
 qr($('cod'),urlWa(`Hola, RP ADS. Estoy viendo la demo del robot para ${N.sector} y quiero saber más.${motivo?' '+motivo:''}`));$('vol').onclick=()=>inicio(false);OPS=[[N.avisa||'Que venga alguien','',()=>$('avisa').click()],['Volver','',()=>inicio(false)]];
 $('avisa').onclick=async()=>{toque();$('avisa').disabled=true;try{await mandar({tipo:N.avisaTipo||'Piden una persona',campos:[['Dónde','Pantalla del robot'],...(motivo?[['Motivo',motivo]]:[])]});alegre();dato('Ya le avisé al equipo',vu('Apenas puedan, te atienden. Yo sigo aquí por si algo.','Apenas puedan, lo atienden. Sigo aquí por si necesita algo.'));di('avisado','pul')}catch(e){di('sinred','ges');if($('avisa'))$('avisa').disabled=false}};di('persona','pul')}
// ---------- entiende ----------
const SOCIAL=[['baila','baila|bail[ae]me|bailes|sabes bailar|sabe bailar|un paso'],['chiste','chiste|algo gracioso|hazme reir|haceme reir'],['creador','quien te (hizo|creo|invento|fabrico|programo)|quien lo (hizo|creo|invento|fabrico|programo)|tu creador|su creador|rp ads|riency|quiero (un|este|ese) robot|venden (el|este|un) robot|(cuesta|vale) (el|este|un) robot'],['real','eres real|sos real|es real|eres un robot|sos un robot|es un robot|persona de verdad|inteligencia artificial'],['quien','quien eres|quien sos|quien es usted|como te llamas|como se llama usted|cual es tu nombre|cual es su nombre|tu nombre'],['puedo','que sabes hacer|que sabe hacer|que puedes hacer|que podes hacer|que puede hacer|como funcion|para que sirves|para que sirve usted|ayuda.'],['hora','que hora|que dia es|la hora.|que fecha'],['oigo','me oyes|me oye.|me escuchas|me escucha.|me ois|alo.|probando'],['bien','como estas|como esta usted|como te va|como le va|que mas.|quiubo|como vas|como amaneci'],['amor','te amo|te quiero|eres lindo|sos lindo|que lindo|que bonito robot|me gustas|que chevere robot'],['feo','tonto|bobo|feo.|bruto|no sirves|inutil|estupid|idiota'],['gracias','gracias|muy amable|te agradezco|dios (te|le|lo) (bendiga|pague)'],['chao','chao|adios|hasta luego|nos vemos|hasta pronto|me voy']];
let nCh=0;
function social(id){toque();if(id=='baila'){di('baila').then(ok=>{if(ok)baile0()});return}if(id=='chiste')return di('chiste'+(1+nCh++%2),'ges');if(id=='hora'){const d=new Date();dato(d.toLocaleTimeString('es-CO',{hour:'numeric',minute:'2-digit'}),fechaHoy());return di('hora','ges')}if(id=='creador')return firma();if(id=='chao')heroe(1),setTimeout(()=>heroe(0),3000),brazos(0,'hol',3);if(id=='puedo'&&pantalla!='inicio')inicio(false);return di(id,id=='amor'?0:'ges')}
function baile0(){alegre(5);let i=0;baileT=1;compas=.48;musT=ctx?ctx.currentTime:0;const P=[['exi','exd'],['pul','hol'],['ges','ded'],['exi','hol']],y=turno,k=setInterval(()=>{if(y!=turno||i>8){clearInterval(k);compas=0;baileT=0;brazos(0,0,0);return}brazos(...P[i++%4],.5);if(i%2)tono([523,659,784],.05);else tono([587,740,880],.05)},520)}
function firma(){charla=0;ver('firma','Un robot así para tu negocio',`<div id=q><div id=cod></div><div><p><b>Lo hace RP ADS, en Cali</b>Pantalla, robot y panel, armados para cada negocio.</p><p class=nota>Este código abre el WhatsApp de RP ADS.</p></div></div><div class=fila><button class=g id=vol>Seguir con la demo</button></div>`);qr($('cod'),urlWa(`Hola, Riency. Vi la demo del robot para ${N.sector} y quiero uno para mi negocio.`));$('vol').onclick=()=>inicio(false);OPS=[['Seguir con la demo','',()=>inicio(false)]];return di('creador','pul')}
// ordinales y texto de los botones que están en pantalla
const ORD=[['primer|el uno.|la uno.|opcion uno|opcion 1'],['segund|el dos.|opcion dos|opcion 2'],['tercer|el tres.|opcion tres|opcion 3'],['cuart|opcion cuatro|opcion 4'],['quint|opcion cinco|opcion 5'],['sext|opcion seis|opcion 6']];
const VAC=new Set('el la los las un una de del al a en que y o por para con mi me se lo le es esta este eso esa si no quiero quisiera ver dame deme muestrame mostrame mas tu su'.split(' '));
function porBoton(t){if(!OPS.length||t.split(' ').length>7)return false;const w=new Set(t.split(' '));if(/\bultim[oa]\b/.test(t)&&OPS.length>1){OPS[OPS.length-1][2]();return true}for(let i=0;i<OPS.length&&i<6;i++)if(puntos(ORD[i][0],t)>0&&t.split(' ').length<5){OPS[i][2]();return true}
 let m=0,g=null;for(const o of OPS){const q=norma(o[0]).split(' ').filter(a=>!VAC.has(a));if(!q.length||q.length==1&&w.size>3)continue;const n=q.filter(a=>w.has(a)||a.length>4&&[...w].some(b=>b.length>4&&(b.startsWith(a.slice(0,-1))||a.startsWith(b.slice(0,-1))))).length/q.length;if(n>m){m=n;g=o}}if(g&&m>=.99){g[2]();return true}return false}
const DIALECTO=[[/\b(oiga|oye|ole|mire|mira|ve|vea|ey|hey|hola robot|robot|parce|parcero|mijo|mija|amigo|veci|vecino|por favor|porfa|porfavor|porfis|disculpe|disculpa|perdon|pues|o sea|este eh|eh|mmm|ehm)\b/g,' '],[/\b(cuanto (sale|salen|cuesta|cuestan|cobran|es|son)|a como|que precio tienen?|que valor tienen?|cuanto valen|precio del?|precio de la|valor del?)\b/g,'cuanto vale'],[/\bkiero|quero\b/g,'quiero']];
const traduce=s=>{let t=norma(s);for(const[a,b]of DIALECTO)t=t.replace(a,b);return t.replace(/\s+/g,' ').trim()};
function entiende(s){toque();const t=traduce(s),t0=norma(s);if(!t0)return;
 if(N.urgencia&&N.urgencia.r.test(t0))return N.urgencia.hacer();
 if(N.primero&&N.primero(t,t0,s)){nNo=0;return}
 if(hay(t0,'(hablar|comunicar|pasame|paseme|comuniqueme|comunicame).*(persona|humano|alguien|asesor|encargad|gerente|administrador)|(ayuda de|que venga|llam\\w+ a|necesito a|busco a|venga) (alguien|una? (persona|asesor|mesero|mesera|vendedor)|el (asesor|administrador|gerente))|una persona real|un humano|persona de carne')&&!N.personaPropia)return persona();
 if(t=='repite'||hay(t,'repit|que dijiste|que dijo|otra vez lo mismo|no te oi|no le oi')&&ult&&t.split(' ').length<6)return di(ult,'ges');
 if(entera(t,'volver|atras|regresar|inicio|menu principal|empezar de nuevo|volver a empezar')&&t.split(' ').length<5&&!(N.atras&&N.atras(t)))return inicio(false);
 for(const f of N.oye||[])if(f(t,t0)){nNo=0;return}
 if(porBoton(t)){nNo=0;return}
 let m=0,g=null;for(const T of N.temas){const p=puntos(T.k,t);if(p>m+.01){m=p;g=T}}
 let m2=0,g2=null;for(const[id,k]of SOCIAL){const p=puntos(k,t)||puntos(k,t0);if(p>m2){m2=p;g2=id}}
 if(g&&m>=m2&&m>=.8){nNo=0;return tema(g.id)}if(g2){nNo=0;return social(g2)}
 if(window.RECADO?.tarde(t,t0,s)){nNo=0;return}
 if(/^(hola|buenas|buenos|buen dia|saludos)\b/.test(t0)){nNo=0;return inicio()}
 if(/^(si|claro|dale|de una|bueno|listo|ok|okey|no|nada|ya)\b/.test(t)&&t.split(' ').length<3&&!esc0()){return di('sigo','ges')}
 if(solo)return;nNo++;if(nNo>1){nNo=0;opciones('ayuda',vu('¿Qué necesitás?','¿Qué necesita?'),N.inicio.ops().slice(0,window.RECADO?.ayuda(s).length?4:5).concat(window.RECADO?.ayuda(s)||[],[['Hablar con una persona','',()=>persona()]]));return di('noentendi2','exd')}di('noentendi','ges')}
window.entiende=entiende;
// ---------- oído: calla todo antes de abrir el micrófono, muestra si llega la voz, repregunta solo dos veces y a la tercera deja botones (lo aprendido en el centro de Cali) ----------
class OidoApp{start(){window.oidoApp=(tipo,v)=>{if(tipo=='texto')this.onresult({results:[v.split('\u001f').map(t=>({transcript:t}))]});else if(tipo=='nivel')alNivel(+v);else if(tipo=='error'){if(v=='red'&&!this.no&&(this.rep=this.rep||0)<3&&Date.now()-this.t0<1500){this.rep++;this.otra=1}else this.onerror({error:v})}
 else if(tipo=='fin'){if(this.otra){this.otra=0;setTimeout(()=>{if(this.no){window.oidoApp=null;this.onend()}else{this.t0=Date.now();App.oir()}},400);return}window.oidoApp=null;this.onend()}};this.t0=Date.now();App.oir()}stop(){this.no=1;App.callar()}}
let escucha=null,pensando=0,solo=0,finHabla=0,nP=0,nO=0,tO=0;window.pensando0=()=>pensando;
const SR=App?(App.puedeOir()?OidoApp:null):window.SpeechRecognition||window.webkitSpeechRecognition;if(!SR)$('mic').style.display='none',tv.classList.add('sinmic');
const onda=$('onda');let piso=99,tNiv=0,desde=0;const PESO=[.45,.7,.9,1,.9,.7,.45];
window.alNivel=v=>{const t=Date.now();if(t-tNiv>1500){piso=v;desde=t}tNiv=t;piso=v<piso?v:piso+(v-piso)*.02;onda.classList.add('viva');const n=lim((v+2)/12,0,1);[...onda.children].forEach((b,i)=>b.style.setProperty('--n',(.16+n*PESO[i%7]*(.8+Math.random()*.3)).toFixed(2)))};
// entre las varias formas en que Google escribe lo mismo, la que el negocio sí reconoce
const mejorAlt=L=>{let m=-1,g=L[0];L.forEach((s,i)=>{const t=traduce(s);let p=(N.sabe?N.sabe(t):0)-i*.05;for(const T of N.temas)p=Math.max(p,puntos(T.k,t)-i*.05);if(p>m){m=p;g=s}});return g};
function oir(auto){if(escucha||pensando)return;callar();brazos(0,0,0);const r=escucha=new SR(),alto=tv.classList.contains('alto')&&!auto&&!tv.classList.contains('cata'),tit=$('tit').textContent;r.lang='es-CO';r.interimResults=true;r.maxAlternatives=4;let fin='',err='',nada=0,u=hoy0(),des=0;
 const corta=()=>{r.stop();setTimeout(()=>{if(escucha==r)r.onend()},1500)},vig=setInterval(()=>{if(escucha!=r)return clearInterval(vig);if(hoy0()-u>(fin?2.2:7)||des&&hoy0()-des>14){clearInterval(vig);corta()}},300);
 $('mic').classList.add('oye');$('mic').firstChild.textContent=vu('Te escucho…','Le escucho…');oyendo=1;mira(0,0,1);tv.classList.add('oyendo');if(!auto)tono([660,990],.07);$('sub').textContent='';if(alto){heroe(1);$('tit').textContent=vu('Te escucho','Le escucho')}
 r.onresult=e=>{const a=[...e.results].map(a=>mejorAlt([...a].map(x=>x.transcript))).join(' ');if(a!=fin){u=hoy0();des=des||u;if(hoy0()-asT>1.3)asT=hoy0()}fin=a;$('sub').textContent='«'+fin+'»'};
 r.onerror=e=>{nada=e.error=='no-speech';err=e.error=='not-allowed'?'No tengo permiso para usar el micrófono. Tocá una opción o escribí.':e.error=='no-speech'?'':'El micrófono no respondió. Tocá una opción o escribí.'};
 r.onend=()=>{if(escucha!=r)return;escucha=null;oyendo=0;tv.classList.remove('oyendo');onda.classList.remove('viva');$('mic').classList.remove('oye');$('mic').firstChild.textContent=vu('Hablame','Hábleme');if(alto)$('tit').textContent=tit;if(fin){nO=0;return piensa(fin,auto)}charla=0;$('sub').textContent=err;if(auto)return;heroe(0);if(nada||!err)nadaOi()};
 setTimeout(()=>{if(escucha==r)r.start()},auto?140:420)}
function nadaOi(){if(Date.now()-tO>45000)nO=0;tO=Date.now();nO++;const yo=nO;if(nO<3){di('bu'+nO,'ges').then(ok=>{if(ok&&yo==nO&&!escucha&&!pensando&&!esc0()&&!document.hidden)oir()});return}nO=0;if(pantalla=='inicio'||!OPS.length)opciones('ayuda',vu('Tocá lo que necesités','Toque lo que necesite'),N.inicio.ops());di('bu3','exd')}
async function piensa(fin,auto){toque();if(auto){solo=1;charla=1;try{const a=pantalla+$('zona').innerHTML.length;entiende(fin);if(!hablando&&a==pantalla+$('zona').innerHTML.length)setTimeout(()=>{if(!hablando)charla=0},400)}finally{solo=0}return}
 pensando=1;tv.classList.add('piensa');mira(.55,-1,1.5);$('sub').textContent='«'+fin+'»';const ok=await di('pien'+(1+nP++%3));pensando=0;tv.classList.remove('piensa');heroe(0);if(!ok)return;charla=1;entiende(fin)}
$('mic').onclick=()=>{toque();if(escucha)escucha.stop();else oir()};
// después de hablar con él sigue oyendo solo en cada pregunta
setInterval(()=>{if(hablando||escucha||pensando||compas)finHabla=Date.now();else if(charla&&SR&&!esc0()&&!document.hidden&&Date.now()-finHabla>600&&document.activeElement!=$('tx'))oir(1)},200);
document.addEventListener('pointerdown',e=>{if(esc0())return;if(escucha&&!e.target.closest('#mic')){charla=0;const r=escucha;r.stop();setTimeout(()=>{if(escucha==r)r.onend()},1500);return}if(!e.target.closest('#mic'))charla=0;if(tv.classList.contains('heroe')&&!pensando&&!parte(e))heroe(0)});
$('esc').onclick=()=>{toque();$('fm').classList.toggle('esc');if($('fm').classList.contains('esc'))$('tx').focus()};
$('fm').onsubmit=e=>{e.preventDefault();const v=$('tx').value;$('tx').value='';$('tx').blur();$('fm').classList.remove('esc');charla=0;entiende(v)};
let nT=0;window.alTocar=z=>{if(esc0()||escucha||pensando)return;toque();if(z=='pecho'){gesta('amor',2);suelta('cor',10,...pecho())}else{gesta(nT%2?'guino':'sorpresa',1);suelta('bri',8,400+MA,300)}tono([880,1174],.05);if(!hablando)di('toca'+(1+nT++%2))};
$('ini').onclick=()=>{tono([740,988],.06);inicio()};window.atras=()=>esc0()||inicio(false);
// ---------- espera: saluda, muestra lo del negocio y vuelve a empezar solo ----------
let vuelta=0;
function vitrina(){const L=N.vitrina,c=L[vuelta++%L.length],f=$('vit');$('tit').textContent=c[0];$('sub').textContent=c[1]||'';f.classList.remove('va');setTimeout(()=>{if(!esc0())return;f.innerHTML=c[2]&&c[2][0]!='@'?`<img src="${c[2]}" alt="">`:'';if(c[2]&&c[2][0]=='@')SALA.mini(f,c[2].slice(1));void f.offsetWidth;f.classList.add('va')},260);if(vuelta%3==1)brazos(0,'hol',3),alegre(2);else if(c[3])actua(c[3]);setTimeout(()=>{if(esc0())brazos(0,0,0)},3800)}
function reposo(){callar();quieto=0;charla=0;nNo=0;N.limpiar&&N.limpiar();ver('espera','','');heroe(1);giroT=6;tv.classList.add('espera');if(!esc0()){const b=document.createElement('button');b.id='tapa';b.innerHTML=`<b>${E(N.llama)}</b>`;tv.append(b);b.onclick=abrir}vuelta=0;vitrina()}
async function abrir(){await encender();esc0()&&esc0().remove();tv.classList.remove('espera');$('vit').innerHTML='';callar();gesta('sorpresa',.7);suelta('bri',12,400+MA,420);inicio()}
setInterval(()=>{if(esc0()){if(!hablando)vitrina();return}if(!quieto||hablando||escucha)return;const q=Date.now()-quieto;if(q>50000&&!sigo&&document.activeElement!=$('tx')&&!N.ocupado?.()){sigo=1;di('sigo','ges')}if(q>(N.ocupado?.()?180000:95000))reposo()},5200);
(N.alCargar||(()=>{}))();reposo();
