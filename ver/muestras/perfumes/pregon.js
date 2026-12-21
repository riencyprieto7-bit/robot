// Vendedor de puerta: mientras nadie lo toca, pone música, la para, invita a entrar, muestra los productos y la vuelve a poner.
const PG=ASESOR.pregon,CFG=Object.assign({mus:'propia',vol:60,cada:2,desde:8,hasta:21,mio:null,vid:1},(()=>{try{return JSON.parse(localStorage.getItem('puerta-muestra'))||{}}catch(e){return{}}})());if(!CFG.v33){CFG.v33=1;if(CFG.cada>2)CFG.cada=2}
const guarda=()=>{try{localStorage.setItem('puerta-muestra',JSON.stringify(CFG))}catch(e){}};
const espera=()=>!!$('tapa')&&!$('aj'),enHora=()=>{const h=new Date().getHours();return CFG.desde<CFG.hasta?h>=CFG.desde&&h<CFG.hasta:true},suenaYa=()=>ctx&&ctx.state=='running';
// ---------- YouTube: reproductor oficial, a la vista. En la app funciona; abierto como archivo suelto YouTube no deja y suena la música del robot ----------
let yt=null,ytListo=0,ytMal=0,ytT=0,ytN=0,cola=[],paro=1,propia=0,ultTiempo=-1;
const conYT=()=>location.protocol=='https:'&&!['propia','nada'].includes(CFG.mus)&&navigator.onLine!==false&&Date.now()>ytMal;
const lista=()=>{if(CFG.mus=='mio'&&CFG.mio)return CFG.mio.lista?[]:[CFG.mio.id];const m=mmdd(),mus=['dic','ele'].includes(CFG.mus)&&m>107&&m<1115?'sal':CFG.mus,l=(PG.listas.find(a=>a[0]==mus)||PG.listas[0]||[0,0,[]])[2].slice();for(let i=l.length;i>1;){const j=Math.random()*i--|0;[l[i],l[j]]=[l[j],l[i]]}return l};
function creaYT(){if(yt||window.ytPide)return;window.ytPide=1;window.onYouTubeIframeAPIReady=()=>{yt=new YT.Player('yt',{width:'100%',height:'100%',host:'https://www.youtube.com',playerVars:{autoplay:0,playsinline:1,controls:1,disablekb:1,fs:0,rel:0,iv_load_policy:3,origin:location.origin},events:{onReady:()=>{ytListo=1;carga()},onError:e=>{console.log('youtube error',e.data);fallo()},onStateChange:e=>{if(e.data==1){console.log('puerta suena',(yt.getVideoData()||{}).video_id,'volumen',yt.getVolume());ytN=0;ytT=Date.now();if(paro)yt.pauseVideo()}else if(e.data==0)sigueYT()}}})};
 const s=document.createElement('script');s.src='https://www.youtube.com/iframe_api';s.onerror=()=>{window.ytPide=0;s.remove();ytMal=Date.now()+120000};document.head.append(s)}
function carga(){if(!ytListo)return;ultTiempo=-1;ytT=Date.now();yt.setVolume(Math.round(ytVol));if(CFG.mus=='mio'&&CFG.mio&&CFG.mio.lista)yt[paro?'cuePlaylist':'loadPlaylist']({listType:'playlist',list:CFG.mio.lista,index:0});else{if(!cola.length)cola=lista();const id=cola.shift();if(id)yt[paro?'cueVideoById':'loadVideoById'](id)}}
const sigueYT=()=>{if(CFG.mus=='mio'&&CFG.mio&&CFG.mio.lista){const l=yt.getPlaylist()||[];if(yt.getPlaylistIndex()>=l.length-1)yt.playVideoAt(0)}else carga()};
function fallo(){if(++ytN>=4){ytN=0;ytMal=Date.now()+300000}else CFG.mus=='mio'&&CFG.mio&&CFG.mio.lista?yt.nextVideo():carga()}
const ritmo=()=>{if(suenaYa()&&!compas){compas=.52;musT=ctx.currentTime;baileT=.5}};
// la música suena solo mientras el robot espera gente; apenas alguien lo toca, se calla para poder oírlo
// «paro» apaga YouTube; el volumen de todo lo maneja mezcla() en fondo.js
async function ponMus(){if(CFG.mus=='nada'||!suenaYa()||!enHora())return;paro=0;
 if(conYT()){creaYT();if(ytListo){if(!yt.getVideoUrl||/v=$|^https:..www.youtube.com.watch$/.test(yt.getVideoUrl()))carga();else yt.playVideo();ytT=Date.now()}tv.classList.add('musica');return}
 if(yt&&ytListo)yt.pauseVideo();ytOn=0;tv.classList.remove('musica');if(!baileT)baileT=.6}
async function parMus(){paro=1;baileT=0;compas=0;tv.classList.remove('musica')}
// ---------- invitaciones ----------
let yaInvita=0,pregonando=0,ultLl=Date.now(),ultP=Date.now()-1e9,bolsa={},ronda=0,ulS='',ulC='';
const mmdd=()=>{const d=new Date();return(d.getMonth()+1)*100+d.getDate()},sirve=c=>!c.d||mmdd()>=c.d&&mmdd()<=c.h;
function saca(g){let b=bolsa[g]||[];b=b.filter(sirve);if(!b.length){b=PG.cu.filter(c=>c.g==g&&sirve(c));for(let i=b.length;i>1;){const j=Math.random()*i--|0;[b[i],b[j]]=[b[j],b[i]]}}const c=b.shift();bolsa[g]=b;return c}
const ORDEN=['cuenta','ofre','regalo','toca','truco','ofre','dia','regalo','probar','ofre','producto','cuenta','toca','ofre','truco','regalo','producto','probar','ofre'],FE=PG.fechas;let ulQ='';
// lo del día: la cuenta regresiva o la fiesta que toque hoy, y si no hay, el día de la semana
const cuenta=()=>{const l=delDia(FE.f);if(!l.length)return;const e=al(l),q=al(e.q.length>1?e.q.filter(x=>x!=ulQ):e.q);ulQ=q;return{id:q,pre:e.id,t:e.t,p:e.p,g:'cuenta'}};
const diaSem=()=>esQuincena()&&Math.random()<.6?{id:'w-q',t:FE.qui,p:[],g:'dia'}:{id:'w-'+new Date().getDay(),t:FE.sem[new Date().getDay()][1],p:[],g:'dia'};
const avisoDia=()=>{const l=delDia(FE.f);return l.length?l[0].t:''};
function cuerpo(){for(let i=0;i<14;i++){const g=ORDEN[ronda++%ORDEN.length],c=g=='cuenta'?cuenta():g=='dia'?diaSem():saca(g);if(c)return c}return PG.cu.find(c=>!c.d)}
const al=l=>l[Math.random()*l.length|0];
function saludo(){const h=new Date().getHours(),m=h<12?'D':h<19?'T':'N';if(Math.random()<.45){const p=PG.sal.filter(s=>s[1]=='P'&&s[0]!=ulS);if(p.length)return ulS=al(p)[0]}const l=PG.sal.filter(s=>(!s[1]||s[1]==m)&&s[0]!=ulS&&s[1]!='P');return ulS=(Math.random()<.3?(l.find(s=>s[1])||al(l)):al(l))[0]}
const cierre=c=>ulC=(c.g=='toca'||c.g=='truco')&&/^x-i/.test(c.id)?(Math.random()<.5?'x-c7':'x-c6'):al(PG.cie.filter(x=>x!=ulC&&!(x=='x-c3'&&c.g=='producto')));
async function pregon(c){if(pregonando)return;pregonando=1;ultP=Date.now();c=c||cuerpo();const s=saludo(),f=cierre(c),sigue=()=>espera()&&pregonando;console.log('puerta invita',s,c.id,f);
 try{baileT=0;
  heroe(1);tv.classList.add('preg');$('tit').style.fontSize='';const esP=(PG.sal.find(x=>x[0]==s)||[])[1]=='P';if(esP){$('tit').textContent='¡Pare! Entren acá';if(window.pare)await pare(sigue);if(!sigue())return}else{tono([784,988,1318],.1);$('tit').textContent='¡Bien puedan, sigan!'}cercaT=1;felizT=1;mira(0,0,4);suelta('bri',12,400+MA,420);
  if(!await decir(s,FR[s])||!sigue())return;cercaT=0;await esp(160);if(!sigue())return;
  $('tit').textContent=c.t;const pz=enNavidad()?c.p:c.p.map(k=>({'combo-ella':'bolso-beige','combo-reloj':'odyssey'})[k]||k);if(pz.length){$('vit').innerHTML=pz.map(k=>`<div><img class="${PR[k].foto_web?'c':''}" src="../comun/productos/${k}.jpg" alt=""><b>${E(PR[k].nombre.replace(/,.*/,''))}</b></div>`).join('');tv.classList.add('vit')}
  if(c.pre){actua('sorpresa');if(!await decir(c.pre,FR[c.pre])||!sigue())return;await esp(110);if(!sigue())return}const v=decir(c.id,FR[c.id]);if(c.g=='toca'||c.g=='truco')actua(al(['guino','sorpresa','dato']));else if(/b[12]$/.test(c.id))actua('ama');else actua(al(['muestra','rocia','muestra','sorpresa']));if(!await v||!sigue())return;if(c.g=='truco'){const n=c.id=='x-i7'?'volt':al(['salto','gira','volt']);await truco(n,{heroe:0,sigue});if(!sigue())return;felizT=1}await esp(140);if(!sigue())return;
  felizT=1;mira(0,0,3);const w=decir(f,FR[f]);brazos(al(['ges',0]),al(['hol','exd','hol']),2.6);suelta('cor',7,...pecho());if(!await w||!sigue())return;await esp(900);if(sigue()&&window.mencionCre)await mencionCre()
 }finally{pregonando=0;cercaT=0;if(espera()){limpiaP();brazos(0,0,0);felizT=0;$('tit').textContent=LEMA;$('sub').textContent=avisoDia();ponMus()}}}
// saludo a quien lo toca: hora + lo que pasa hoy + pregunta; casi nunca dos veces igual
let ulH=[];const saluda=()=>{const z=new Date().getHours(),h=z<12?'D':z<19?'T':'N',l=ASESOR.saludos.filter(a=>(!a[1]||a[1]==h)&&sirve({d:a[2],h:a[3]})&&!ulH.includes(a[0])),e=l.filter(a=>a[2]),n=e.length&&Math.random()<.4?e:l.filter(a=>!a[2]),id=al(n.length?n:l)[0];ulH.push(id);if(ulH.length>3)ulH.shift();return di(id)};
// si cambia el día con el robot encendido, el aviso también cambia
let diaV=new Date().getDate();setInterval(()=>{const d=new Date().getDate();if(d!=diaV){diaV=d;bolsa={};if(espera()&&!pregonando)$('sub').textContent=avisoDia()}},20000);
function limpiaP(){tv.classList.remove('preg','vit')}
const LEMA='Te ayudo a escoger tu perfume o tu bolso';
// alguien tocó la pantalla: se calla la música y lo atiende
window.alAtender=()=>{pregonando=0;paraTrucos();limpiaP();tv.classList.remove('espera');return parMus()};
window.alReposo=()=>{tv.classList.add('espera');$('sub').textContent=avisoDia();ultP=Math.max(ultP,Date.now()-CFG.cada*6e4+12000);if(!yaInvita)ponMus()};
let pasoB=0,vistoYT=0;setInterval(()=>{if(document.readyState=='loading')return;const on=espera()&&!document.hidden;if(!on||pregonando)return;if(!suenaYa())return;
 const tocaMus=CFG.mus!='nada'&&enHora();if(!tocaMus){if(!paro)parMus()}else if(paro)ponMus();
 else if(!conYT()){if(tv.classList.contains('musica')||!baileT)ponMus();if(foA&&!foA.paused)ritmo()}
 else if(ytListo){if(yt.getPlayerState()==1)ritmo();if(Date.now()-ytT>20000){ytT=Date.now();fallo()}}
 else{creaYT();if(!vistoYT)vistoYT=Date.now();if(Date.now()-vistoYT>30000&&!ytListo){vistoYT=0;ytMal=Date.now()+120000}}
 if(CFG.cada&&enHora()&&!hablando&&!jugando()&&Date.now()-ultP>CFG.cada*6e4)return void pregon();
 if(CFG.cada&&enHora()&&!hablando&&!jugando()&&!trVivo&&window.llamado&&Date.now()-ultLl>45000&&CFG.cada*6e4-(Date.now()-ultP)>22000&&(typeof proxFx=='undefined'||proxFx-Date.now()>9000))return void llamado();
 if(baileT&&!hablando&&!jugando()&&Date.now()-pasoB>1900&&Math.floor(Date.now()/13000)%2){pasoB=Date.now();const[a,b]=al([['exi','exd'],['pul','ded'],['exi','hol'],['ges','exd'],['exi','exd']]);brazos(a,b,2);giroT=b=='ded'?14:2}
 else if(baileT&&!hablando&&Date.now()-pasoB>2600&&BR.der.q&&libre<hoy0())brazos(0,0,0)},500);
// ---------- ajustes: tres toques seguidos en el logo ----------
const enLogo=e=>{const q=document.querySelector('header img').getBoundingClientRect();return e.clientX>q.left-12&&e.clientX<q.right+12&&e.clientY>q.top-12&&e.clientY<q.bottom+12};
let tq=0,tqT=0,largoT=0;document.addEventListener('pointerdown',e=>{clearTimeout(largoT);if($('aj')||!enLogo(e))return;if($('tapa'))largoT=setTimeout(giraPantalla,2000);tq=Date.now()-tqT<1600?tq+1:1;tqT=Date.now();if(tq>=3){tq=0;clearTimeout(largoT);ajustes()}},true);for(const n of['pointerup','pointercancel'])document.addEventListener(n,()=>clearTimeout(largoT),true);
async function ajustes(){if(!ctx)await encender();if(escucha)escucha.stop();charla=0;paraTrucos();callar();pregonando=0;limpiaP();parMus();if(!$('tapa'))reposo();const d=document.createElement('div');d.id='aj';tv.append(d);
 const fila=(t,n,l,nota)=>`<h3>${t}</h3><div class=aj data-n=${n}>${l.map(([v,x])=>`<button data-v="${v}" class="${String(CFG[n])==String(v)?'s':''}">${E(x)}</button>`).join('')}</div>${nota?`<p>${E(nota)}</p>`:''}`,hs=n=>`<select data-h=${n}>${[...Array(24).keys()].map(h=>`<option value=${h} ${CFG[n]==h?'selected':''}>${h%12||12}:00 ${h<12?'a. m.':'p. m.'}</option>`).join('')}</select>`,yo=location.protocol=='https:';
 const pinta=()=>{d.innerHTML=`<h2>Música e invitaciones</h2>`+fila('Música','mus',[...PG.listas.map(a=>[a[0],a[1]]),...(CFG.mio?[['mio',CFG.mio.t||'La que escogí']]:[]),['propia','Cumbias del robot, sin internet'],['nada','Sin música']],yo?'':'En esta versión suenan las cumbias del robot. YouTube funciona en la app de Android.')
  +(yo?`<div class=aj>${App&&App.buscar?'<button id=bus class=d>Buscar otra en YouTube</button>':''}</div><form id=pe><input id=en placeholder="O pegá un enlace de YouTube" autocomplete=off><button>Poner</button></form><p id=av></p>`:'')+(App&&App.cambios?'<h3>Cambios por Wi-Fi</h3><div class=aj><button id=wib>Buscar ahora</button></div><p id=wif></p>':'')+fila('Volumen de la música','vol',[[30,'Bajo'],[60,'Medio'],[100,'Alto']])+fila('Invita a entrar cada','cada',[[1,'1 minuto'],[2,'2 minutos'],[3,'3 minutos'],[5,'5 minutos'],[10,'10 minutos'],[0,'Nunca']])+fila('Videos de las redes mientras espera','vid',[[1,'Sí'],[0,'No']])+(PAGOS.some(p=>p.l)?fila('Este robot está en','local',[...new Set(PAGOS.filter(p=>p.l).map(p=>p.l))].map(l=>[l,l]),'De acá sale el código de pago que se muestra.'):'')+`<h3>Horario</h3><div class=aj>${hs('desde')}<span>a</span>${hs('hasta')}</div>${window.verCuentas?verCuentas():''}<div class=aj id=fi><button class=d id=ya>Guardar e invitar ya</button><button id=li>Guardar</button></div>`;
  d.querySelectorAll('.aj[data-n] button').forEach(b=>b.onclick=()=>{const n=b.parentNode.dataset.n,v=b.dataset.v;CFG[n]=['mus','local'].includes(n)?v:+v;if(n=='mus'){cola=[];ytMal=0;if(ytListo)carga()}guarda();tono([740,988],.06);pinta()});
  d.querySelectorAll('select').forEach(s=>s.onchange=()=>{CFG[s.dataset.h]=+s.value;guarda()});if($('bus'))$('bus').onclick=()=>App.buscar();if($('wif')){const c=()=>{if(!$('wif'))return clearInterval(z);const q=JSON.parse(App.cambios());$('wif').textContent='Versión '+q.v+'. '+q.e+(q.t?'. Última revisión: '+new Date(q.t).toLocaleString('es-CO',{day:'numeric',month:'short',hour:'numeric',minute:'2-digit'}):'')+'.'},z=setInterval(c,1000);c();$('wib').onclick=()=>{App.buscarCambios();tono([740,988],.06);$('wif').textContent='Buscando…'}}
  if($('pe'))$('pe').onsubmit=e=>{e.preventDefault();if(!ponEnlace($('en').value))$('av').textContent='Ese enlace no es de un video ni de una lista de YouTube.'};
  const sale=y=>{d.remove();yaInvita=y;reposo();yaInvita=0;if(y)pregon()};$('li').onclick=()=>sale(0);$('ya').onclick=()=>sale(1)};window.ajPinta=pinta;pinta()}
window.ponEnlace=(u,t)=>{u=String(u||'').trim();const l=(u.match(/[?&]list=([\w-]{12,})/)||[])[1],v=(u.match(/(?:[?&]v=|youtu\.be\/|\/shorts\/|\/live\/|\/embed\/)([\w-]{11})/)||[])[1];if(!l&&!v)return false;CFG.mio=l&&!/^RD/.test(l)?{lista:l}:v?{id:v}:{lista:l};CFG.mio.t=(t||'').replace(/ - YouTube.*$/,'').slice(0,34)||'La que escogí';CFG.mus='mio';cola=[];ytMal=0;guarda();if(ytListo)carga();if($('aj'))ajPinta();return true};
// en la app arranca solo; en un navegador hay que tocar la pantalla una vez para que deje sonar
if(App)cargar.then(()=>encender()).then(()=>{if(espera())ponMus()}).catch(e=>console.log('sonido',String(e)));
window.enLogo0=enLogo;window.enPregon=()=>pregonando;if($('tapa'))alReposo();
