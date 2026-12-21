// Hablarle al robot de Ventas (20-dic): entiende lo que el equipo necesita durante el día y lo hace. El micrófono solo se prende al tocar «Hablame».
class OidoApp{start(){window.oidoApp=(tipo,v)=>{if(tipo=='texto')this.onresult({results:[v.split('\u001f').map(t=>({transcript:t}))]});else if(tipo=='error')this.onerror({error:v});else if(tipo=='fin'){window.oidoApp=null;this.onend()}};App.oir()}stop(){App.callar()}}
let escuchaV=null;const SRV=App?(App.puedeOir&&App.puedeOir()&&App.app&&App.app()>=31?OidoApp:null):window.SpeechRecognition||window.webkitSpeechRecognition;
const limV=s=>' '+s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim()+' ',hayV=(t,r)=>new RegExp('\\b('+r+')\\b').test(t);
const dicho=(h,s)=>{const t=$('oyeT'),u=$('oyeS');if(t)t.textContent=h;if(u)u.textContent=s};
const cierraOye=()=>{const d=$('oye');if(d)d.remove();tv.classList.remove('oyendo')};
function oirV(){if(escuchaV||corrida)return;callar();const d=document.createElement('div');d.id='oye';d.innerHTML='<b id=oyeT>Te escucho</b><span id=oyeS>Decime, por ejemplo: «vendimos», «voy al baño» o «me dijeron que está caro»</span><i></i>';d.onclick=()=>{if(escuchaV)escuchaV.stop();else cierraOye()};cierraOye();tv.append(d);tv.classList.add('oyendo');tono([660,990],.07);oyendo=1;mira(0,0,1);
 const r=escuchaV=new SRV();r.lang='es-CO';r.interimResults=true;r.maxAlternatives=4;let fin='',alts=[],mal='',ult=hoy0();const corta=()=>{r.stop();setTimeout(()=>{if(escuchaV==r)r.onend()},1500)},vig=setInterval(()=>{if(escuchaV!=r)return clearInterval(vig);if(hoy0()-ult>(fin?2.2:7)){clearInterval(vig);corta()}},250);
 r.onresult=e=>{const R=[...e.results],a=R.map(q=>q[0].transcript).join(' ');if(a!=fin){ult=hoy0();if(hoy0()-asT>1.3)asT=hoy0()}fin=a;alts=R.length==1?[...R[0]].map(q=>q.transcript):[a];dicho('Te escucho','«'+fin+'»')};
 r.onerror=e=>{mal=e.error=='not-allowed'?'Falta el permiso del micrófono. Tocá la pantalla por ahora.':e.error=='no-speech'?'No te escuché. Tocá «Hablame» y decime otra vez.':'El micrófono no respondió. Revisá el Wi-Fi, o tocá la pantalla.'};
 r.onend=()=>{if(escuchaV!=r)return;escuchaV=null;oyendo=0;if(fin){cierraOye();return entiendeV(alts.find(a=>queDijo(limV(a)))||fin)}dicho('No te escuché',mal||'Tocá «Hablame» y decime otra vez.');setTimeout(()=>{if(!escuchaV)cierraOye()},3200)};
 try{r.start()}catch(e){r.onend()}}
// de lo más concreto a lo más general; gana el primero
const LECV=[['caro','(muy |tan |esta |es )?(caro|cara|costos[oa])|rebaj\\w*|descuento|mas barat[oa]'],['pienso','(lo|la) (voy a pensar|pienso|va a pensar|piensa|tengo que pensar)|pensarl[oa]|despues (le |te )?(aviso|escribo)'],['notengo','no (lo |la )?(tengo|tenemos|hay)|agotad[oa]'],['seguimiento','seguimiento|no (me )?(responde|contesta|volvio a escribir)|en visto|segundo mensaje'],['recomendar','recomiend\\w*|recomendar|catalogo'],['cierre','cerrar (la |una )?venta|como cierro|pedir la venta'],['minutos','responder rapido|cinco minutos|demor\\w*'],['preguntar','que (le )?pregunto|preguntar']];
const MOTV=[['Almuerzo','almuerzo|almorzar|a comer'],['Baño','bano|al bano'],['Domicilio','domicilio|llevar un pedido|a entregar|un envio'],['Bodega','bodega|a traer|por mercancia']];
const nomV=t=>equipo().lista.find(n=>limV(n).trim().split(' ').some(w=>w.length>2&&t.includes(' '+w+' ')));
function queDijo(t){
 if(/^ (callate|silencio|para|pare|parate|detente|ya no|cancelar?|nada|no nada|para ya|listo)( robot)? $/.test(t))return['para'];
 if(hayV(t,'quien te (hizo|creo|invento)|tu creador|rp ads|riency'))return['creador'];if(hayV(t,'quien (sos|eres)|como te llamas|que (sabes|podes|puedes) hacer|ayuda|que te puedo (decir|preguntar|pedir)'))return['quien'];
 if(hayV(t,'cuanto (hemos |han |se )?(vendimos|vendido|vendio|llevamos|va|van)|como (vamos|van las ventas|quedamos)|las cifras|informe|reporte'))return['cifras'];
 if(hayV(t,'(ya )?(volvi|volvio|volvimos|regrese|regreso|llegue|llego|ya estoy( aca)?|estoy de vuelta)'))return['vuelve',nomV(t)];
 const m=MOTV.find(q=>hayV(t,q[1]));if(m&&m[0]=='Almuerzo'||hayV(t,'salgo|salir|me voy|voy|vamos|ya vengo|sale|salio|se fue|fue|esta en|permiso')&&(m||hayV(t,'salgo|ya vengo|me voy|voy a salir|salio|se fue')))return['sale',nomV(t),m?m[0]:''];
 if(hayV(t,'vendimos|vendi|vendio|venta cerrada|otra venta|cerre( una)?( venta)?|cerramos|nueva venta|billetes?|plata|celebr\\w*'))return['venta'];
 if(hayV(t,'pausa|estir\\w*|ejercicios?|me duele|cansad[oa]s?|estresad[oa]s?'))return['pausa'];
 const l=LECV.find(q=>hayV(t,q[1]));if(l)return['lec',l[0]];
 if(hayV(t,'arranque|buenos dias|arrancamos|empezamos'))return['mom','arranque'];if(hayV(t,'empuje|la tarde'))return['mom','tarde'];if(hayV(t,'cierre|cerrar el dia|terminamos'))return['mom','cierre'];
 if(hayV(t,'manual|leccion(es)?|repas\\w*|aprender|ensename'))return['manual'];if(hayV(t,'que sigue|que hay|que toca|a que hora|que hora es|agenda|horario'))return['sigue'];
 if(hayV(t,'turnos?|equipo|quien (esta|falta)'))return['equipo'];if(hayV(t,'musica|baila\\w*|bail[ae]'))return['baila'];if(hayV(t,'animo|anim[ae]\\w*|motiv\\w*|no he vendido|no estoy vendiendo|esta duro|flojo'))return['animo'];
 if(hayV(t,'gracias|muy bien|te quiero|sos lo maximo|que bueno'))return['gracias'];if(hayV(t,'hola|buenas|como estas|que mas|quiubo'))return['hola'];return null}
const diV=(k,g)=>{if(g)senalar(g,2.6);return decir(k,NUEVAS[k])};let nAn=0;
function marcaSalida(n,m){const a=equipo();if(a.reg.some(q=>!q.fin&&q.n==n))return true;if(m=='Almuerzo'&&!juntas(a)&&a.reg.filter(q=>!q.fin&&q.m==m).length>=a.cupos)return false;a.reg.push({n,m,ini:Date.now(),dia:hoyISO(),dur:a.minutos});if(!guardar(a))return false;window.alSalir&&alSalir();return true}
async function entiendeV(txt){const q=queDijo(limV(txt));console.log('oyó',q?q.join():'nada');if(!q){avisaV('«'+txt+'»');gesta('sorpresa',1);return diV('ha1','ges')}const[k,x,y]=q;
 if(k=='para')return menu();if(k=='venta')return vendimos();if(k=='creador')return creador();if(k=='quien')return diV('ha6','ges');
 if(k=='cifras'){mostrarRP('cifras');return diV('ha5')}
 if(k=='vuelve'&&!x&&almVa())return terminaAlm();if(k=='sale'&&!x&&y=='Almuerzo'&&juntas())return almorzar();
 if(k=='vuelve'){const a=equipo(),ab=a.reg.filter(r=>!r.fin),r=x?ab.find(r=>r.n==x):ab.length==1?ab[0]:null;if(r){r.fin=Date.now();guardar(a);pintaCasa(1);felizT=1;await diV('ha3');if(!corrida)felizT=0;return}return mostrarRP('equipo')}
 if(k=='sale'){if(x&&y){if(marcaSalida(x,y)){pintaCasa(1);avisaV('Anotado: '+x+' · '+y);return diV('ha2')}seleccionado=x;return mostrarRP('salgo')}if(x){seleccionado=x;return mostrarRP('salgo')}window.motivoRP=y||'';mostrarRP('equipo');return diV('ha7','ges')}
 if(k=='pausa')return $('xPausa')?$('xPausa').onclick():correr(MM.find(m=>m.ejercicios));if(k=='lec'){const l=DATOS.manual.find(l=>l.id==x);return l?correr({id:'manual',manual:1,lec:l}):verManual()}
 if(k=='mom')return correr(MM.find(m=>m.id==x)||MM[0]);if(k=='manual')return verManual();if(k=='sigue'){pintaCasa(1);return diV('ha8','ges')}if(k=='equipo')return mostrarRP('equipo');
 if(k=='baila'){felizT=1;baileT=1;await ponerMusica(nAn++);musica(NIV.alto,.05);brazos('pul','sal',9);await esp(9000);if(!corrida){pararMusica();menu()}return}
 if(k=='animo'){felizT=1;tiraPlata(8,0,0);await diV('ha9');if(!corrida)felizT=0;return}if(k=='gracias'){gesta('amor',2);suelta('cor',10,...pecho());return diV('ha10')}if(k=='hola'){brazos(0,'sal',2.5);return diV('ha11')}}
const avisaV=t=>{const d=document.createElement('div');d.className='avisoRP';d.textContent=t;tv.append(d);setTimeout(()=>d.remove(),4200)};
{const s=document.createElement('style');s.textContent=`#hab{display:flex;flex-shrink:0;align-items:center;justify-content:center;height:112px;border-radius:60px;border:4px solid var(--oro);font:400 40px Negra;color:var(--oro);width:100%;transition:transform .15s}#hab:active{transform:scale(.98)}#hab svg{width:46px;height:46px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;margin-right:20px}.largo #hab{height:128px}
#oye{position:absolute;left:0;right:0;bottom:0;height:46%;background:linear-gradient(0deg,#03130f 70%,rgba(3,19,15,.94) 88%,rgba(3,19,15,0));z-index:9;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:90px 90px 60px}#oye b{font:700 92px/1.05 Play}#oye span{font:600 40px/1.3 Arch;color:#cfe3d8;margin-top:24px;min-height:110px}#oye i{width:120px;height:120px;border-radius:50%;background:var(--oro);margin-top:34px;animation:oyeA 1.1s ease-in-out infinite}@keyframes oyeA{50%{transform:scale(1.22);opacity:.65}}`;document.head.append(s)}
