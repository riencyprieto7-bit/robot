// Director del presentador: orden de las escenas E0 a E7, tiempos, botones, voz, silencio, atrás, saltar, abandono y reinicio.
// Es el único que llama a decir() y que cambia de escena. Las demás piezas se llaman con haz(): si una falta o falla, la escena sigue.
//   ESCENA.va('E3')      cambia de escena          ESCENA.estado = {escena,paso,negocio,traje,que,dolor,nombre,aprendido:[],vistas:[]}
//   ESCENA.reinicia()    borra todo y vuelve a E0  ESCENA.di(clave) dice una frase del libreto · ESCENA.lee(id) color y nombre de un negocio
// Avisos que manda: escena {id,paso} · diciendo {clave} · vuelve {} · acomodo {W,H,alto}. Avisos que oye: rama {id,fin,vivo} · dice {id,texto} (una rama pide que el robot hable) · mano · cara · mirada · presencia · camara · escena-pide {va}
(()=>{
const tv=$('tv'),TIT=$('tit'),SUB=$('sub'),Z=$('zona'),PIE=$('pie'),CAJA=$('caja'),CL=tv.classList,G=window.GUION;
if(!G||!window.cargar&&typeof cargar=='undefined'){document.body.innerHTML='<p style="font:600 28px sans-serif;color:#ECEEEA;padding:40px">No pude abrir el presentador. Vuelva a cargar la página.</p>';return}
const P=G.pantalla,ORDEN=G.orden,ESC=['E0','E1','E2','E3','E4','E5','E6','E7'],esc=s=>String(s??'').replace(/[&<>"]/g,c=>'&#'+c.charCodeAt()+';'),hoy=()=>performance.now();
const quieta=matchMedia('(prefers-reduced-motion:reduce)').matches;
const nuevo=()=>({escena:'E0',paso:'',negocio:'',traje:'',que:'',dolor:'',nombre:'',aprendido:[],vistas:[]});
const ritmo=RIT0.ms;let es=nuevo(),turnoE=0,limpiezas=[],mudo=false,ult=hoy(),despierto=false,atrasDe=null,saltaA=null;
// ---------- llamar a las otras piezas sin que una falla tumbe la escena ----------
const mal=(q,e)=>console.info('presentador:',q,String(e&&e.message||e));
// (pueden venir como const, que no queda en window: por eso se miran con typeof)
const PZ={TRAJE:()=>typeof TRAJE=='undefined'?0:TRAJE,MURO:()=>typeof MURO=='undefined'?0:MURO,SUENA:()=>typeof SUENA=='undefined'?0:SUENA,VISION:()=>typeof VISION=='undefined'?0:VISION,CEREBRO:()=>typeof CEREBRO=='undefined'?0:CEREBRO,OIDO:()=>typeof OIDO=='undefined'?0:OIDO,PLANES:()=>typeof PLANES=='undefined'?0:PLANES,RAMAS:()=>typeof RAMAS=='undefined'?0:RAMAS,CIERRE:()=>typeof CIERRE=='undefined'?0:CIERRE,PRENDAS:()=>typeof PRENDAS=='undefined'?0:PRENDAS},pz=n=>PZ[n]();
const haz=(o,m,...a)=>{try{const p=pz(o),f=p&&p[m];if(typeof f!='function')return;const r=f.apply(p,a);return r&&r.catch?r.catch(e=>mal(o+'.'+m,e)):r}catch(e){mal(o+'.'+m,e)}};
const son=(n,...a)=>{if(typeof ctx!='undefined'&&ctx&&!mudo)haz('SUENA',n,...a)};
const luego=(ms,f)=>{const y=turnoE,t=setTimeout(()=>{if(y==turnoE)f()},ms);limpiezas.push(()=>clearTimeout(t));return t};
const oyeE=(o,t,f,op)=>{o.addEventListener(t,f,op);limpiezas.push(()=>o.removeEventListener(t,f,op))};
const avisos=(t,f)=>limpiezas.push(cuando(t,f));
// ---------- voz: una frase corta la anterior; si la persona toca, se calla ----------
async function di(k,op={}){const t=G.frases[k];if(!t)return true;avisa('diciendo',{clave:k});ult=hoy();const y=turnoE;let r=false;const bajas=()=>{if(CL.contains('cortina')||CL.contains('manos'))brazos(0,0,9999)};try{const d=decir(k,t);bajas();r=await d}catch(e){mal('voz '+k,e)}ult=Math.max(ult,op.sigue?ult:hoy());bajas();return r&&y==turnoE}
const saluda=(s=1.6)=>brazos(0,SALUDO,s),pon3=(...n)=>n.forEach(([ms,f])=>luego(ms,f));
const audio0=async()=>{try{if(typeof ctx!='undefined'&&ctx&&ctx.state=='running')return;await Promise.race([encender(),esp(700)]);if(mudo)silencio(true)}catch(e){mal('sonido',e)}};
function silencio(v){mudo=v;$('bmudo').setAttribute('aria-pressed',v);$('bmudo').textContent=v?'Sonido':P.siempre.silencio;CL.toggle('leer',v);try{if(mesa)mesa.sal.gain.value=v?0:1}catch(e){}}
// ---------- colores: cada negocio pinta la pared y la letra pasa a carbón cuando la pared es clara ----------
const HU='#ECEEEA',CA='#17181A',ANF={n:'',pared:'#26282B',tinta:HU};
const lum=h=>{const c=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);return .2126*c[0]+.7152*c[1]+.0722*c[2]};
const lee=id=>{const q=pz('PRENDAS').r?.[id];return q?{n:G.oficios[id]||id,pared:q.pared||q.color,tinta:q.tinta||(lum(q.color)>.3?CA:HU)}:G.oficios[id]?{n:G.oficios[id],pared:COLOR[id],tinta:lum(COLOR[id])>.3?CA:HU}:ANF};
const COLOR={clinica:'#006C4B',banco:'#2F5D23',restaurante:'#B8301F',taller:'#1238D6',hotel:'#0F3D2E',ropa:'#BCD0E0',odontologia:'#FF7A7D',concesionario:'#0E4A45',joyeria:'#4B0A24',veterinaria:'#0A4D4F',gimnasio:'#24124A',alcaldia:'#13265C',peluqueria:'#3B0F3A',ferreteria:'#A8430B',optica:'#D6ED17',constructora:'#1E4B38',motos:'#4A545C',estetica:'#0F4C5C',inmobiliaria:'#14213D',entrenador:'#F6F1E2'};
const tine=q=>{tv.style.setProperty('--tinta',q.tinta);CL.toggle('clara',q.tinta!=HU)};
// si el robot todavía no tiene ese traje, la pared la lleva la cortina: aquí solo se espera a que el borde pase por el centro para cambiar la tinta y el letrero
let pend=0;function pinta(id,ya){const q=lee(id),yo=++pend,me=id||'anfitrion',t0=hoy();tv.style.setProperty('--base',q.pared);
 const puesto=()=>{const s=pz('TRAJE').estado,c=s&&s.cortina;return!s||s.cuerpo==me||c&&(c.a==me&&c.x>=.5||c.b==me&&c.x<=.5)};
 if(ya||puesto()){tine(q);haz('MURO','color',q.pared,id?q.pared:'#8C2A22');return}
 CL.add('cambia');const mira=()=>{if(yo!=pend)return;const p=puesto();if(!p&&hoy()-t0<2500)return void requestAnimationFrame(mira);CL.remove('cambia');tine(q);if(!p)haz('MURO','color',q.pared,q.pared)};requestAnimationFrame(mira)}
// ---------- acomodo: [borde del mostrador parado, cuánto se queda del alto que sobre, robot] · acostado [borde, robot] ----------
const PLANO={E0:[1470,.6,1.22,1330,.94],E1:[1470,.6,1.22,1330,1.08],E2:[1600,.95,1,1390,1],E2b:[1330,.6,1,1120,1],E3:[850,.2,.72,860,.95],E3c:[1330,.8,1,1240,1],E3d:[960,.35,.7,860,.86],E3n:[1180,.7,.84,1000,.92],E3a:[1480,.9,.8,1100,.84],E4:[960,.45,.68,940,.78],E5:[860,.35,.62,860,.9],E5h:[690,.2,.5,800,.82],E6:[1664,1,.78,1400,.86],E6b:[720,.25,.52,820,.7],E7:[760,.25,.54,860,.86]};
let plano='E0',W=1080,H=1920,alto=true,KP=1330,SP=1;
function medidas(){W=parseFloat(tv.style.width)||1080;H=parseFloat(tv.style.height)||1920;alto=CL.contains('alto');const p=PLANO[plano];KP=alto?Math.round(p[0]+(H-1920)*p[1]):p[3];SP=alto?p[2]:p[4];tv.style.setProperty('--k',KP+'px');tv.style.setProperty('--s',SP);tv.style.setProperty('--la',altoLetrero()+'px')}
function acomoda(p){if(p)plano=p;medidas();CL.remove('sinmov')}
const cxR=()=>alto?540:KP/2,ancho=()=>alto?W:KP;
let ancho0=0;onresize=()=>{const a=document.activeElement,w=document.documentElement.clientWidth;if(a&&a.tagName=='INPUT'&&w==ancho0)return;ancho0=w;encaja();medidas();cortina.donde=0;if(cortina.on)cortina.aplica();rotula();avisa('acomodo',{W,H,alto})};
// con el teclado del celular abierto, la hoja sube lo justo para que se vea lo que escriben
window.visualViewport?.addEventListener('resize',()=>{const a=document.activeElement,v=visualViewport;document.body.style.transform='';if(a?.tagName!='INPUT')return;const d=a.getBoundingClientRect().bottom-(v.offsetTop+v.height)+24;if(d>0)document.body.style.transform=`translateY(${-Math.round(d)}px)`});
document.addEventListener('focusout',e=>{if(e.target.tagName!='INPUT')return;document.body.style.transform='';setTimeout(()=>{if(document.activeElement?.tagName!='INPUT'&&document.documentElement.clientHeight)onresize()},250)});
// punto de la pantalla → punto de #tv, aunque la pantalla esté girada
const aTV=e=>{const q=tv.getBoundingClientRect(),a=(e.clientX-q.left)/q.width,c=(e.clientY-q.top)/q.height,[u,v]={0:[a,c],90:[c,1-a],180:[1-a,1-c],270:[1-c,a]}[GIRO];return[u*W,v*H]};
const caja_=n=>{const q=tv.getBoundingClientRect(),r=n.getBoundingClientRect(),k=W/(GIRO%180?q.height:q.width);if(!GIRO)return{x:(r.left-q.left)*k,y:(r.top-q.top)*k,w:r.width*k,h:r.height*k};return{x:n.offsetLeft,y:n.offsetTop,w:n.offsetWidth,h:n.offsetHeight}};
const ola=(x,y)=>haz('MURO','ola',x,y);
// ---------- letras grandes que llenan su espacio: busca el corte de renglón, el tamaño y el ancho de letra ----------
const regla=document.createElement('span'),cReg=document.createElement('div');cReg.style.cssText='position:fixed;left:0;top:0;width:0;height:0;overflow:hidden;contain:strict';cReg.setAttribute('aria-hidden',true);regla.style.cssText='position:absolute;left:0;top:0;visibility:hidden;white-space:nowrap;font:800 100px/1 Archivo;letter-spacing:-.035em;pointer-events:none';cReg.append(regla);document.body.append(cReg);// va en una caja de 0×0: suelta, ensanchaba la página y al girar el celular quedaba ampliada
const mide=(t,w)=>{regla.style.fontStretch=w+'%';regla.textContent=t;const q=regla.getBoundingClientRect().width/100;regla.textContent="";return q};
function cabe(el,t,an,al){if(!t){el.innerHTML='';return}const p=t.split(' '),L=[[t]];if(p.length>1)for(let i=1;i<p.length;i++)L.push([p.slice(0,i).join(' '),p.slice(i).join(' ')]);let m={z:0};
 for(const l of L){const w=Math.max(...l.map(x=>mide(x,66))),z=Math.min(al/(l.length*.84+.1),an/w,330);if(z>m.z)m={z,l}}
 const a=Math.max(...m.l.map(x=>mide(x,66)))*m.z,b=Math.max(...m.l.map(x=>mide(x,112)))*m.z,ws=b<=an?112:66+46*Math.max(0,Math.min(1,(an-a)/(b-a||1)));
 el.style.fontSize=m.z.toFixed(1)+'px';el.style.fontStretch=ws.toFixed(1)+'%';el.innerHTML=m.l.map(x=>`<span>${esc(x)}</span>`).join('')}
const altoLetrero=()=>Math.round((alto?KP-815*SP-138:1080-815*SP-120)+70*SP)-(alto&&plano=='E3a'?130:!alto&&plano=='E6b'?100:0);
const LA=document.querySelector('.lado.a'),LB=document.querySelector('.lado.b'),NOM=document.querySelector('#nombre b');let rotulos=['','',''];
function rotula(a=rotulos[0],b=rotulos[1],n=rotulos[2]){rotulos=[a,b,n];const an=ancho()-110,al=altoLetrero();if(CL.contains('cortina')){const m=alto?W/2-66:KP/2-300*SP+20;cabe(LA.firstChild,a?lee(a).n:'',m,al*.8);cabe(LB.firstChild,b?lee(b).n:'',m,al*.8);LA.style.color=lee(a).tinta;LB.style.color=lee(b).tinta}if(n!==undefined)cabe(NOM,n,an,al)}
function letrero(t){CL.toggle('connombre',!!t);rotula(undefined,undefined,t||'')}
// ---------- texto y botones ----------
function titulo(t,z,za){TIT.style.setProperty('--t',z?(alto?z:za||Math.round(z*.86))+'px':'');if(!z)TIT.style.removeProperty('--t');if(TIT.dataset.t==t)return;TIT.dataset.t=t;TIT.innerHTML=t.split(' ').map((p,i)=>`<span><i style="--i:${i}">${esc(p)}</i></span>`).join(' ')}
const pie=t=>{PIE.textContent=t||'';CL.toggle('hay-pie',!!t)};
const FL={i:'<svg viewBox="0 0 64 64" aria-hidden=true><path d="M40 12 20 32l20 20"/></svg>',d:'<svg viewBox="0 0 64 64" aria-hidden=true><path d="m24 12 20 20-20 20"/></svg>',mic:'<svg viewBox="0 0 64 64" aria-hidden=true><rect x="22" y="6" width="20" height="32" rx="10"/><path d="M12 30a20 20 0 0 0 40 0M32 50v9"/></svg>'};
function boton(t,f,c='f'){const b=document.createElement('button');b.className=c;if(t[0]=='<')b.innerHTML=t;else b.textContent=t;b.onclick=e=>{ult=hoy();son('ficha');f(e)};return b}
const caja=(c,...n)=>{const d=document.createElement('div');d.className=c;d.append(...n.filter(Boolean));return d};
// un dibujo por rama, de línea gruesa, para reconocerla sin leer
const DIB={ve:'<path d="M6 32C16 16 48 16 58 32 48 48 16 48 6 32Z"/><circle cx=32 cy=32 r=8 />',voz:'<path d="M10 26v12M21 16v32M32 8v48M43 18v28M54 26v12"/>',viste:'<path d="M32 24v-5a7 7 0 1 0-7-7M32 24 7 44v6h50v-6Z"/>',vende:'<path d="M8 10h22l26 26-20 20L8 30Z"/><circle cx=20 cy=22 r=3 />',agenda:'<path d="M9 14h46v42H9ZM9 27h46M21 6v14M43 6v14M24 41l6 6 11-11"/>',equipo:'<path d="M32 22V10M32 22 12 42M32 22l20 20M32 22v20"/><circle cx=32 cy=9 r=5 /><circle cx=11 cy=48 r=7 /><circle cx=32 cy=48 r=7 /><circle cx=53 cy=48 r=7 />',ensena:'<path d="M4 24 32 11l28 13-28 13ZM16 31v14c8 8 24 8 32 0V31M60 24v18"/>',varias:'<path d="M6 10h34v24H6ZM24 42h34V22M58 42v14H24V42"/>'};
const vacia=(...n)=>{Z.replaceChildren(...n.filter(Boolean))};
const parrafo=(t,c='lee')=>{const p=document.createElement('p');p.className=c;p.textContent=t;return p};
const chips=(L,cols,mas='')=>{const d=caja('chips '+mas);d.style.setProperty('--c',cols);for(const[t,f,c]of L)d.append(boton(t,f,'f '+(c||'')));return d};
const limpio=(s,n=60)=>String(s||'').replace(/[<>\u0000-\u001f]/g,'').replace(/\s+/g,' ').trim().slice(0,n);
// campo para escribir o hablar. Si no entiende, repregunta dos veces; a la tercera quedan solo los toques
let fallas=0;
function campo(ph,al,{max=60,listo='Listo'}={}){const f=document.createElement('form');f.className='dice';f.autocomplete='off';const i=document.createElement('input');i.placeholder=ph;i.setAttribute('aria-label',ph);i.maxLength=max;i.enterKeyHint='done';const b=document.createElement('button');b.className='f';b.textContent=listo;
 if(haz('OIDO','hay')&&fallas<3){const m=document.createElement('button');m.type='button';m.className='f mic';m.innerHTML=FL.mic;m.setAttribute('aria-label','Hablar');m.onclick=async()=>{ult=hoy();if(m.classList.contains('oye')){haz('OIDO','para');return}callar();await audio0();const y=turnoE;m.classList.add('oye');i.placeholder='Lo escucho…';oyendo=1;let r=null;const sigueV=cuando('oido',d=>{if(d?.estado=='parcial'&&d.texto)i.value=limpio(d.texto,max)});try{r=await OIDO.oye({seg:8})}catch(e){mal('oído',e)}oyendo=0;sigueV();ult=hoy();if(y!=turnoE)return;m.classList.remove('oye');i.placeholder=ph;
   if(r&&r.texto){fallas=0;i.value=limpio(r.texto,max);al(i.value,'voz');return}if(r&&(r.falla=='permiso'||r.falla=='sin')){fallas=3;m.remove();di('px-botones');return}noEntendi();if(fallas>=3)m.remove()};f.append(m)}
 f.append(i,b);f.onsubmit=e=>{e.preventDefault();ult=hoy();const t=limpio(i.value,max);if(!t){i.focus();return}i.blur();son('ficha');al(t,'letra')};i.oninput=()=>ult=hoy();limpiezas.push(()=>{oyendo=0;haz('OIDO','para')});return f}
const noEntendi=()=>{fallas++;gesta('piensa',1.4);di(fallas<3?'px-repite':'px-botones')};
// ---------- cambio de escena ----------
function corta(){turnoE++;limpiezas.splice(0).forEach(f=>{try{f()}catch(e){mal('limpieza',e)}});callar();$('grupos')?.remove();$('fichas')?.remove()}
let tMonta=-9999;
// el segundo golpe de un doble toque no alcanza a oprimir lo que acaba de aparecer
tv.addEventListener('click',e=>{if(e.isTrusted&&e.detail&&hoy()-tMonta<380&&e.target.closest?.('#zona,#caja,#fichas')){e.stopPropagation();e.preventDefault()}},true);
function monta(p,{paso='',clases='',coro='no'}={}){corta();tMonta=hoy();pend++;CL.remove('cambia','puesto');if(p!='E4')ficha4();es.paso=paso;tv.dataset.e=es.escena;tv.dataset.p=paso.split(':')[0];for(const c of['cortina','manos','puesto','sinrobot','concuenta','agarra','invita'])CL.toggle(c,clases.split(' ').includes(c));if(!clases.includes('cortina')){if(cortina.on){cortina.on=0;vestido=null}for(const e of document.querySelectorAll('.logo,#pasos,nav button,.logo img'))e.style.color=e.style.filter='';haz('MURO','corte',null)}haz('MURO','ficha',[]);tv.dataset.coro=coro;haz('TRAJE','coro',coro,{mira:[0,0]});acomoda(p);pie('');vacia();CAJA.hidden=true;atrasDe=saltaA=null;pasos();avisa('escena',{id:es.escena,paso})}
const PASOS=['E1','E2','E3','E4','E5','E6','E7'],pasos=()=>{const n=PASOS.indexOf(es.escena);$('pasos').innerHTML=PASOS.map((_,i)=>`<li class="${i<n?'ya':i==n?'es':''}"></li>`).join('');$('bsalta').hidden=es.escena=='E7'};
function va(id){if(!HACE[id])return;es.escena=id;if(id!='E0'){despierto=true;CL.remove('dormido');haz('TRAJE','duerme',false);if(encT<1)encT=1}fallas=0;HACE[id]()}
const sigue=()=>va(ESC[Math.min(7,ESC.indexOf(es.escena)+1)]);
// vestir: primero la prenda liviana (ya está), después el cuerpo completo; la ola tapa el cambio
let vestido='';
async function viste(id,x=cxR(),y=(alto?KP:H)-420*SP){ola(x,y);const y0=turnoE;if(!id){if(vestido!==''){vestido='';await haz('TRAJE','viste','anfitrion')}return y0==turnoE}if(vestido!=id){vestido=id;const r=await haz('TRAJE','viste',id);if(r===false&&vestido==id)vestido=null;if(y0!=turnoE)return false}brazos(0,0,CL.contains('manos')?9999:0);return true}
// ---------- la cortina ----------
const ASA=$('asa');
// x de #tv → x sobre el robot, que es la medida de TRAJE.x (cuenta también con la pantalla girada)
const enRobot=X=>{const q=tv.getBoundingClientRect(),u=X/W,v=.5,[a,c]={0:[u,v],90:[1-v,u],180:[1-u,1-v],270:[v,1-u]}[GIRO||0],e=haz('TRAJE','enX',q.left+a*q.width,q.top+c*q.height);return typeof e=='number'?e:u};
const cortina={on:0,X:1080,a:'',b:'',i:0,frescaA:0,frescaB:1,cambios:0,
  borde(){return[cxR()-300*SP,cxR()+300*SP]},
 abre(a,b,X){this.on=1;this.a=a;this.b=b;this.X=X;this.frescaA=0;this.frescaB=1;this.cambios=0;CL.add('cortina');this.X=Math.max(0,Math.min(ancho(),X));this.viste(this.X/W);this.colores();this.aplica()},
 // el traje se cambia cuando ya bajó; el letrero espera para cambiar en el mismo instante
 viste(x){const a=this.a,b=this.b,mio=this.pide=hoy();const libre=()=>{if(this.pide==mio){this.pide=0;if(this.on)this.aplica()}};setTimeout(libre,900);const r=haz('TRAJE','cortina',a||'anfitrion',b||'anfitrion',x===undefined?{}:{x});if(r&&r.then)r.then(ok=>{if(ok!==false&&this.on&&this.a==a&&this.b==b){this.colores()}libre()},libre);else libre()},
 colores(){const a=lee(this.a),b=lee(this.b);rotula(this.a,this.b);tv.style.setProperty('--tinta',a.tinta);CL.toggle('clara',a.tinta!=HU);this.donde=0},
 // lo de arriba (logo, pasos y botones) toma la tinta del lado en que está: si no, sobre la otra pared no se lee
 menu(X){if(!this.donde){this.donde=(alto?[...document.querySelectorAll('.logo,#pasos,nav button')]:[...document.querySelectorAll('.logo,#pasos')]).filter(e=>e.offsetParent).map(e=>{const q=caja_(e);return[e,q.x+q.w/2,-1]})}const A=lee(this.a).tinta,B=lee(this.b).tinta;for(const m of this.donde){const v=m[1]<X?A:B;if(m[2]===v)continue;m[2]=v;m[0].style.color=v;if(m[0].className=='logo')m[0].firstChild.style.filter=v==HU?'none':'brightness(0) opacity(.9)'}},
 // la manija y los letreros van en el mismo punto que el corte del traje y de la pared (TRAJE lleva los dos)
 aplica(X=this.X){const w=ancho();X=Math.max(0,Math.min(w,X));this.X=X;ASA.style.transform=`translateX(${X.toFixed(1)}px)`;LA.style.clipPath=`inset(0 ${(W-X).toFixed(1)}px 0 0)`;LB.style.clipPath=`inset(0 0 0 ${X.toFixed(1)}px)`;haz('TRAJE','x',enRobot(X));this.menu(X);
  if(this.pide)return;const[l,r]=this.borde();if(X<l-20&&!this.frescaA){this.a=this.otro();this.frescaA=1;this.frescaB=0;this.cambio()}else if(X>r+20&&!this.frescaB){this.b=this.otro();this.frescaB=1;this.frescaA=0;this.cambio()}},
 otro(){let k;do k=ORDEN[this.i++%ORDEN.length];while(k==this.a||k==this.b);return k},
 cambio(){this.cambios++;this.viste();son('traje');this.alCambiar&&this.alCambiar(this.cambios)}};
// ---------- E0: dormidos. El primer toque ya mueve la cortina ----------
const HACE={};
HACE.E0=()=>{const app=!!window.App;monta('E0',{coro:'espera'});CL.add('dormido');despierto=false;letrero('');pinta('',1);encT=.2;haz('TRAJE','duerme',true);brazos(0,0,0);titulo(app?P.e0.app:P.e0.web,132,84);vacia(app&&parrafo('Toque la pantalla'));haz('VISION','apaga');haz('SUENA','musica',false);viste('');
 let n=0;const onda=()=>{ola((.15+.7*Math.random())*ancho(),300+Math.random()*(alto?KP-500:500));luego(3600,onda)};if(!quieta)luego(900,onda);avisos('presencia',p=>{if(p&&p.hay)despierta()});
 // de lejos llama la atención: dormido, se le cambia el traje solo
 const suenio=()=>{if(vestido!==''||quieta)return luego(2000,suenio);CL.add('cortina');const a=n?ORDEN[(n-1)%20]:'',b=ORDEN[n++%20];cortina.i=0;cortina.abre(a,b,ancho());cortina.alCambiar=null;ASA.style.opacity=0;const t0=hoy(),d=2400,y=turnoE,[l,r]=cortina.borde();const paso=()=>{if(y!=turnoE)return;const k=Math.min(1,(hoy()-t0)/d),s=k*k*(3-2*k);cortina.frescaA=cortina.frescaB=1;cortina.aplica((r+260)+(l-r-520)*s);if(k<1)requestAnimationFrame(paso);else luego(3200,suenio)};luego(300,()=>paso())};luego(7000,suenio)};
function despierta(e){if(despierto)return;despierto=true;ult=hoy();const p=e?aTV(e):[cxR(),700];ASA.style.opacity='';CL.remove('dormido');haz('TRAJE','duerme',false);encT=1;feliz=1;gesta('sorpresa',.9);ola(...p);es.escena='E1';HACE.E1(p,e)}
// ---------- E1: usted lo viste ----------
HACE.E1=(p,ev)=>{const viene=!!ev;monta('E1',{clases:'cortina',coro:viene?'espera':'no'});letrero('');brazos(0,0,9999);encT=1;ASA.style.opacity='';titulo(P.e1.t,132,84);cortina.i=0;const b=cortina.otro();
 let dedo=null,modo='espera',movido=0,xAnt=null,vel=0,tV=0,meta=p?Math.min(ancho()-40,p[0]):ancho()*.62,dicho={},tQuieto=hoy(),t0=hoy(),fase=0,dir=-1,yaBot=false,manoT=0,sinMano=0;cortina.abre('',b,ancho()+0);if(viene)luego(500,()=>{tv.dataset.coro='no';haz('TRAJE','coro','no')});
 if(ev&&ev.pointerId!==undefined&&ev.pointerType!='mouse')dedo=ev.pointerId;
 const una=k=>{if(dicho[k])return false;dicho[k]=1;di(k);return true};
 const botones=()=>{if(yaBot)return;yaBot=true;const cam=pz('VISION')&&navigator.mediaDevices?.getUserMedia&&!VISION.prendida;vacia(caja('fila',boton('Ver los veinte',()=>va('E2'),'f g'),cam&&boton(P.e1.camara,prendeCam,'f dos')))};
 const mueve=d=>{movido+=Math.abs(d);tQuieto=hoy();if(movido>140&&modo!='suyo'){modo='suyo';CL.remove('invita');titulo(P.e1.ya,132,84);feliz=1;gesta('alegre',1.4)}};
 cortina.alCambiar=n=>{if(modo=='solo'){if(n>=4)botones();return}if(n==1){gesta('sorpresa',.8);luego(700,()=>gesta('guino',.8));una('px-vio')}else if(n==3)una('px-siga');else if(n==5&&yaBot&&Z.querySelector('.dos')&&!hablando)una('px-camara');else gesta(n%2?'alegre':'risa',.7);if(n>=2)botones()};
 const lleva=e=>{const[x]=aTV(e);if(x>ancho()+(alto?0:40))return;const t=hoy();if(xAnt!==null){mueve(x-xAnt);vel+=((x-xAnt)/Math.max(8,t-tV)-vel)*.4}xAnt=x;tV=t;meta=null;cortina.aplica(x)};
 // el dedo manda en el mismo cuadro; el ratón mueve sin oprimir
 oyeE(document,'pointerdown',e=>{if(e.target.closest('button,input,header'))return;const[x,y]=aTV(e);dedo=e.pointerId;CL.add('agarra');xAnt=null;tQuieto=hoy();if(modo=='solo')modo='espera';ola(x,y);meta=Math.min(ancho(),x)});
 oyeE(document,'pointermove',e=>{if(e.pointerType=='mouse'?e.target.closest?.('button,input,header'):e.pointerId!==dedo)return;if(e.pointerType=='mouse'&&dedo===null&&modo=='solo'){modo='espera'}if(meta!==null&&Math.abs(aTV(e)[0]-cortina.X)>60&&hoy()-t0<420)return void(meta=Math.min(ancho(),aTV(e)[0]));lleva(e)});
 const suelta=e=>{if(e.pointerId===dedo){dedo=null;CL.remove('agarra');if(hoy()-tV<80&&Math.abs(vel)>.25)meta=Math.max(0,Math.min(ancho(),cortina.X+vel*170));vel=0}};oyeE(document,'pointerup',suelta);oyeE(document,'pointercancel',suelta);
 // con la mano: solo mueve, nunca confirma nada
 avisos('mano',m=>{ult=hoy();if(!m||!m.seguro){sinMano=hoy();return}sinMano=0;manoT=hoy();modo=modo=='solo'?'espera':modo;meta=null;const[l,r]=cortina.borde(),x=l-70+Math.max(0,Math.min(1,(m.x-.13)/.74))*(r-l+140);mueve(x-cortina.X);cortina.aplica(x)});
 let espejo=0;avisos('cara',()=>{if(!espejo&&hoy()-t0>4000&&!hablando){espejo=1;di('px-espejo')}});
 // si la cámara no abre, el porqué sale escrito («px-mano-no» sería mentira: no es que no vea la mano)
 async function prendeCam(){callar();const b=Z.querySelector('.dos');if(b){b.textContent='Prendiendo…';b.disabled=true}pie(P.e1.pie);const y=turnoE,ok=await haz('VISION','prende');if(y!=turnoE)return;if(!ok){if(b)b.remove();return}if(b)b.remove();dicho['px-camara']=1;manoT=0;modo='espera';movido=0;tQuieto=hoy();CL.remove('invita');titulo('Levante una mano',116,84);di('px-mano');luego(9000,()=>{if(!manoT){titulo(P.e1.t,132,84);di('px-mano-no')}})}
 // resorte: lleva el borde a su meta; si nadie toca, invita y después se mueve solo
 let ant=hoy();const y=turnoE,lazo=()=>{if(y!=turnoE)return;requestAnimationFrame(lazo);const t=hoy(),dt=Math.min(.05,(t-ant)/1000);ant=t;if(dedo!==null&&meta===null)return;const q=t-tQuieto;
  if(modo!='suyo'&&dedo===null&&q>6000&&modo!='solo'||modo=='suyo'&&q>9000&&hoy()-manoT>4000){modo='solo';CL.remove('invita');una('px-solo');fase=0;dir=cortina.X>cxR()?-1:1}
  if(modo=='solo'){const[l,r]=cortina.borde();fase+=dt/(quieta?6:2.1);const A=dir<0?r+90:l-90,B=dir<0?l-90:r+90,k=Math.min(1,fase),s=k*k*(3-2*k);if(fase<=dt)xAnt=cortina.X;const ini=fase>1.35;cortina.aplica((xAnt??A)+(B-(xAnt??A))*s);if(ini){fase=0;dir=-dir;xAnt=null}return}
  if(meta!==null){const x=cortina.X+(meta-cortina.X)*(1-Math.exp(-dt*11));cortina.aplica(x);if(Math.abs(x-meta)<2)meta=null;return}
  if(modo=='espera'&&dedo===null&&q>900&&!quieta){CL.add('invita');const s=Math.sin((q-900)/1000*3.4)*Math.min(1,(q-900)/500)*4.2;cortina.aplica(cortina.X+s*Math.min(1,dt*60))}};requestAnimationFrame(lazo);
 (async()=>{if(viene){await audio0E(ev);if(y!=turnoE)return;if(!await di('px-hola')&&y!=turnoE)return}if(y==turnoE&&modo=='espera'&&!cortina.cambios)una('px-dedo')})();
 atrasDe=()=>reinicia()};
// en el celular el sonido solo se puede prender al levantar el dedo
const audio0E=e=>new Promise(r=>{if(!e||e.pointerType=='mouse'||window.App)return audio0().then(r);const f=()=>{document.removeEventListener('pointerup',f,true);document.removeEventListener('touchend',f,true);audio0().then(r)};document.addEventListener('pointerup',f,true);document.addEventListener('touchend',f,true);if(e.type!='pointerdown')f()});
// ---------- E2: los veinte ----------
const IDEA={clinica:'Turno, piso y cita',estetica:'Explica sin prometer',odontologia:'Contesta si duele',veterinaria:'Reconoce la urgencia',banco:'Turno y cuidado del fraude',alcaldia:'Los papeles, antes de la fila',inmobiliaria:'Busca por zona y presupuesto',constructora:'El apartamento y la visita',concesionario:'El carro, por fuera y por dentro',motos:'La moto según su uso',taller:'En qué va el arreglo',ferreteria:'El pasillo exacto',ropa:'Véase con la prenda',optica:'Las gafas, en su cara',joyeria:'El regalo según la ocasión',peluqueria:'Cita con su estilista',hotel:'Pedidos a la habitación',restaurante:'Del pedido a la cocina',gimnasio:'Un plan para su meta',entrenador:'Enseña el puesto'};
const tocaCoro=f=>oyeE(document,'pointerdown',e=>{if(hoy()-tMonta<380||e.target.closest('button,input,header,.dice'))return;const id=haz('TRAJE','tocado',e.clientX,e.clientY);if(id)f(id,aTV(e))}),miraCoro=()=>oyeE(document,'pointermove',e=>{const[x,y]=aTV(e);haz('TRAJE','coro','todos',{mira:[x/W*2-1,y/H*2-1]})}),ponNombres=()=>{for(const ms of[60,450,1000])luego(ms,grupos);avisos('acomodo',()=>{grupos();luego(500,grupos)})};
HACE.E2=()=>{monta('E2',{paso:'todos',clases:'sinrobot',coro:'todos'});es.negocio=es.traje=es.que='';letrero('');pinta('',1);encT=1;titulo(P.e2.t,132,88);pie(P.e2.pie);ola(W/2,H*.8);
 if(!alto)vacia(parrafo('Toque uno y se lo presento'),boton(P.e2.armar,()=>va('E3'),'f g'));
 ponNombres();tocaCoro(presenta);miraCoro();
 (async()=>{if(await di('px-veinte'))di('px-toca')})();atrasDe=()=>va('E1')};
// el nombre de cada uno a sus pies; acostado, además, el grupo encabeza su columna
const CORTO={estetica:'C. plástica',ropa:'Ropa',peluqueria:'Peluquería',entrenador:'Su equipo'};
function grupos(){$('grupos')?.remove();if(tv.dataset.coro!='todos')return;const d=document.createElement('div');d.id='grupos';for(const[t,l]of G.grupos){const L=l.map(i=>haz('TRAJE','sitio',i));if(L.some(q=>!q))return;l.forEach((id,i)=>{const q=L[i],u=document.createElement('u');u.textContent=CORTO[id]||G.oficios[id];u.style.cssText=`left:${q.x+q.w/2}px;top:${q.y+q.h-44}px`;d.append(u)});const top=Math.min(...L.map(q=>q.y)),F=L.filter(q=>q.y<top+20);if(F.length>2)continue;const x=Math.min(...F.map(q=>q.x)),b=document.createElement('b');b.textContent=t;b.style.cssText=`left:${x}px;top:${top-6}px;width:${Math.max(...F.map(q=>q.x+q.w))-x}px`;d.append(b)}tv.insertBefore(d,$('robot'))}
async function presenta(id,p){es.escena='E2';es.negocio=es.traje=id;es.que=G.oficios[id];haz('RAMAS','alista',id);monta('E2b',{paso:'uno'});pinta(id);letrero(G.oficios[id]);titulo(IDEA[id]||G.oficios[id],112);pie(P.e2.pie);
 const i=ORD2.indexOf(id),al=k=>()=>presenta(ORD2[(i+k+20)%20]);vacia(caja('fila uno',conT(boton(FL.i,al(-1),'f dos chico'),'Negocio anterior'),boton(P.e2.probar,()=>prueba(id),'f g'),boton(P.e2.armar,()=>va('E3'),'f dos'),conT(boton(FL.d,al(1),'f dos chico'),'Negocio siguiente')));atrasDe=()=>va('E2');saltaA=()=>va('E3');
 const y=turnoE;di('px-'+id);await viste(id,...(p||[]));if(y==turnoE)saluda()}
const conT=(b,t)=>{b.setAttribute('aria-label',t);return b},ORD2=G.grupos.flatMap(g=>g[1]);
// probar un robot de verdad sin salir de aquí: su demostración completa, adentro
let ultP=0;// último toque de verdad dentro de la muestra
const hablaAdentro=()=>{try{return!!$('prueba').querySelector('iframe').contentWindow.eval('typeof hablando!="undefined"&&hablando||typeof oyendo!="undefined"&&oyendo')}catch(e){return false}};
function prueba(id,nombre=es.nombre){callar();const q=$('prueba'),u='demo.html?n='+id+(nombre?'&negocio='+encodeURIComponent(nombre):'');q.innerHTML='<div><span>Demostración. Datos inventados</span></div>';q.firstChild.append(boton('Volver',()=>finPrueba()));const f=document.createElement('iframe');f.src=u;f.allow='microphone; camera; autoplay';f.title='Robot de '+(G.oficios[id]||id);f.onload=()=>{try{for(const t of['pointerdown','keydown','input'])f.contentDocument.addEventListener(t,()=>ult=ultP=hoy(),true)}catch(e){}};q.append(f);q.hidden=false;RIT0.ms=1e9;ult=ultP=hoy();const t0=hoy(),mira=setInterval(()=>{if(!f.isConnected)return clearInterval(mira);let l=0,m=0;try{l=f.contentDocument.documentElement.dataset.listo;m=/^No pude abrir/.test(f.contentDocument.body?.textContent||'')}catch(e){l=1}if(l)return clearInterval(mira);if(m||hoy()-t0>25000){clearInterval(mira);const p=document.createElement('p');p.textContent='Este robot no abrió. Toque «Volver» y pruebe otro.';f.replaceWith(p)}},500);haz('SUENA','musica',false)}
function finPrueba(){const q=$('prueba');if(q.hidden)return;q.replaceChildren();q.hidden=true;RIT0.ms=ritmo;ult=hoy();avisa('vuelve',{})}
// ---------- E3: le armo el suyo ----------
let directo=null;// viene de tocar un robot en «los veinte»: ya se sabe el negocio y no se le pregunta otra vez
HACE.E3=()=>{const id=es.negocio;directo=null;if(id&&G.oficios[id]&&!es.dolor){directo=()=>presenta(id);haz('RAMAS','alista',id);paso3('dolor')}else paso3('negocio')};
const seguros=t=>haz('CEREBRO','entiende',t)||{};
function paso3(paso,dato){es.escena='E3';({negocio:p3negocio,otro:p3otro,confirma:p3confirma,dolor:p3dolor,nombre:p3nombre,asi:p3asi})[paso](dato)}
function base3(p,paso,op){monta(p,{paso,...op});pinta(es.traje);letrero(es.nombre||es.que||'');saltaA=null}
function p3negocio(){es.dolor='';es.nombre='';es.que='';es.negocio=es.traje='';directo=null;monta('E3c',{paso:'negocio',clases:'sinrobot',coro:'todos'});letrero('');pinta('',1);titulo(P.e3.negocio,104,84);viste('');ola(W/2,H*.8);
 vacia(campo('Dígalo o escríbalo',(t,de)=>{const r=seguros(t);if(!r.oficio&&!r.traje){if(de=='voz'||!r.dolor)return noEntendi()}if((r.seguro||0)>=.6)escoge(r,t);else paso3('confirma',{r,t})},{max:80}),boton(P.e3.otro,()=>paso3('otro'),'f dos otro'));
 ponNombres();tocaCoro(id=>{son('ficha');escoge({oficio:id,traje:id,que:G.oficios[id]})});miraCoro();di('px-negocio');atrasDe=()=>va('E2');saltaA=()=>va('E4')}
function escoge(r,t){directo=null;es.negocio=r.oficio||'otro';es.traje=r.traje||r.oficio||ORDEN[0];haz('RAMAS','alista',es.traje);es.que=r.que||G.oficios[r.oficio]||limpio(t,28);const falto=r.oficio=='otro'||r.otro;if(r.dolor&&G.dolores[r.dolor])es.dolor=r.dolor;if(es.dolor)return(async()=>{base3('E3n','viste');titulo('Ya lo tengo',112);const y=turnoE;di(falto?'px-otro':'px-armo');await viste(es.traje);if(y==turnoE)luego(600,()=>paso3('nombre'))})();paso3('dolor',falto)}
function p3confirma({r,t}){monta('E3',{paso:'confirma'});titulo(r.que||G.oficios[r.traje]||'¿Así?',112);vacia(parrafo('Le entendí: «'+t+'»'),caja('fila',boton('Sí, ese es',()=>escoge(r,t),'f g'),boton('No, lo corrijo',()=>paso3('negocio'),'f dos')));di('px-confirma');atrasDe=()=>paso3('negocio')}
function p3otro(){base3('E3','otro');titulo('¿A cuál se parece?',104);vacia(campo('Escriba qué negocio es',t=>{const r=seguros(t);escoge(r.traje?{...r,que:limpio(t,28)}:{oficio:'otro',traje:'restaurante',que:limpio(t,28),otro:1},t)},{max:40}),chips(G.grupos.map(([t,l])=>[t,()=>escoge({oficio:'otro',traje:l[0],que:'Su negocio',otro:1})]),1));di('px-otro');atrasDe=()=>paso3('negocio')}
function p3dolor(falto){base3('E3d','dolor');titulo(P.e3.dolor,112);const D=G.dolores;vacia(chips(Object.keys(D).map(k=>[D[k].t,()=>{es.dolor=k;paso3('nombre')}]),2),boton('Es otro negocio',()=>paso3('negocio'),'f otro'));const y=turnoE;atrasDe=directo||(()=>paso3('negocio'));saltaA=()=>{es.dolor=es.dolor||'repite';paso3('nombre')};
 (async()=>{const v=viste(es.traje);if(falto)await di('px-otro');else gesta('alegre',1.5);await v;if(y==turnoE)di('px-duele')})()}
// el nombre viaja en el código y va gigante en la pared: 26 letras, sin partir palabras
const corto=s=>{s=limpio(s.replace(/[^\p{L}\p{N} .,&’'+!-]/gu,''),60);if(s.length<=26)return s;const c=s.slice(0,27).replace(/\s+\S*$/,'').replace(/(?:\s+(?:de|del|la|las|el|los|y|e|&|en|para))+$/i,'').trim();return c.length>26?c.slice(0,26):c};
function p3nombre(vuelve){const fin=()=>typeof vuelve=='function'?vuelve():paso3('asi');base3('E3n','nombre');titulo(P.e3.nombre,112);const f=campo('Nombre del negocio',t=>{const n=corto(t);if(n!=limpio(t,60)&&n.length<t.length-1&&!f.ya){f.ya=1;i.value=n;letrero(n);pie('Largo no cabe: quedó así. Cámbielo o toque Listo');return}es.nombre=n;fin()},{max:44});const i=f.querySelector('input');f.querySelector('.mic')?.remove();i.oninput=()=>{ult=hoy();letrero(corto(i.value)||es.que)};vacia(f,boton('Seguir sin nombre',()=>{es.nombre='';fin()},'f dos'));viste(es.traje);atrasDe=()=>typeof vuelve=='function'?vuelve():paso3('dolor');saltaA=fin}
function p3asi(){const D=G.dolores[es.dolor]||G.dolores.repite;base3('E3a','asi');titulo(P.e3.asi,120);vacia(caja('fila',boton('Enséñele algo',()=>va('E4'),'f g'),boton('Cambiarlo',()=>paso3('negocio'),'f dos')));atrasDe=()=>paso3('nombre');saltaA=()=>va('E4');const y=turnoE;
 (async()=>{const v=viste(es.traje);await di('px-armo');await v;if(y!=turnoE)return;fichas3(D);CL.add('manos');brazos(0,0,9999);di('px-asi').then(ok=>{if(ok&&D.falta)di(D.falta)});gesta('alegre',2)})()}// aquí no saluda: la mano le taparía una ficha
function fichas3(D){const d=lienzoFichas(),l=cxR(),yb=alto?KP:H,w=alto?250:Math.min(290,KP/2-262),L=alto?[[16,yb-715,w,222],[W-16-w,yb-715,w,222],[W-16-w,yb-471,w,222]]:[[24,466,w,160],[KP-24-w,466,w,160],[KP-24-w,646,w,160]];// por encima de las manos y por debajo del nombre
 D.hace.forEach(([t],i)=>{const[x,y,a,h]=L[i];const n=document.createElement('div');n.className='pf cae';n.style.cssText=`left:${x}px;top:${y}px;width:${a}px;height:${h}px;--i:${i}`;n.textContent=t;d.append(n);});haz('MURO','ficha',L.map(([x,y,w,h],i)=>({id:'h'+i,x,y,w,h})))}
const lienzoFichas=()=>{$('fichas')?.remove();const d=document.createElement('div');d.id='fichas';tv.insertBefore(d,es.escena=='E6'?$('hoja'):$('robot'));return d};
// ---------- E4: enséñele algo ----------
const CU=document.createElement('div');CU.id='cuenta';CU.innerHTML='<b>0</b><span>Hoy me preguntaron y no supe</span>';tv.insertBefore(CU,$('robot'));
let cN=0;const cuenta=n=>{const b=CU.firstChild;CU.style.color='var(--tinta)';if(n!==cN){cN=n;b.textContent=n;b.classList.remove('va');void b.offsetWidth;b.classList.add('va')}};
const nosupo=()=>Math.max(0,(pz('CEREBRO').nosupo||[]).length);
let e4={},F4=null;
const lugar4=()=>alto?[W-372,KP-655,338,262]:[KP-292,372,268,236],pecho=()=>[cxR(),(alto?KP:H)-(1080-(typeof R=='undefined'?760:R.disco[1]))*SP];
const alPecho=()=>{const[x,y,w,h]=lugar4(),[a,b]=pecho();return`translate(${Math.round(a-x-w/2)}px,${Math.round(b-y-h/2)}px) scale(.16)`};
const coloca4=()=>{if(!F4)return;const[x,y,w,h]=lugar4();F4.style.cssText=`left:${x}px;top:${y}px;width:${w}px;height:${h}px`;let z=52;const no=()=>F4.scrollHeight>F4.clientHeight||F4.scrollWidth>F4.clientWidth;F4.classList.remove('parte');do F4.style.fontSize=(z-=2)+'px';while(z>26&&no());if(no()){F4.classList.add('parte');while(z>18&&no())F4.style.fontSize=(z-=2)+'px'}};
// como: cae (de la pared) · pone (cambia lo escrito) · guarda (viaja al pecho) · sale (vuelve del pecho). Sin datos, se quita
function ficha4(como,q='',r='',nota=''){if(!como||como=='guarda'&&!F4){F4?.remove();F4=null;return}
 if(como=='guarda'){const f=F4;F4=null;f.style.transform=alPecho();f.classList.add('va');setTimeout(()=>f.remove(),620);return}
 const nueva=!F4||como=='sale';if(nueva){F4?.remove();F4=document.createElement('div');F4.className='q4 '+como;tv.insertBefore(F4,$('asa'))}else F4.classList.remove('cae','sale');
 F4.innerHTML=(nota?`<small>${esc(nota)}</small>`:'')+`<span>${esc(q)}</span>`+(r?`<b>${esc(r)}</b>`:'');coloca4();
 if(como=='sale'){const f=F4;f.style.transform=alPecho();f.style.transition='none';void f.offsetWidth;requestAnimationFrame(()=>{f.style.transition='';f.style.transform=''})}}
cuando('acomodo',coloca4);
function base4(paso,t,z=104){monta('E4',{paso,clases:'concuenta'});es.escena='E4';pinta(es.traje);letrero('');titulo(t,z);pie(P.e4.pie);cuenta(nosupo())}
HACE.E4=()=>{e4={};ficha4();base4('reto',P.e4.t);if(vestido!==es.traje)viste(es.traje);vacia(campo('Escriba o hable',t=>pregunta(t),{max:90,listo:'Preguntar'}),chips(P.e4.ejemplos.map(e=>[e[0],()=>pregunta(e[0],e)]),1,'e4c'));di('px-reto');atrasDe=()=>es.dolor?paso3('asi'):va('E3');saltaA=()=>va('E5')};
async function pregunta(q,ej){const r=haz('CEREBRO','busca',q);if(r&&r.seguro>=.6)return contesta(q,r);if(r&&r.seguro>=.4)return duda(q,r,()=>noSabe(q,ej));noSabe(q,ej)}
function noSabe(q,ej){e4={q,ej};try{const l=CEREBRO.nosupo;if(!l.some(x=>norma(x)==norma(q)))l.push(q)}catch(e){}base4('nose',P.e4.respuesta);e4.n=Math.max(1,nosupo());cuenta(e4.n);ficha4('cae',q);son('nose');giroT=3;ojX=.6;gesta('piensa',2.2);ola(alto?170:150,260);const f=campo('Escriba o hable',t=>otraForma(t),{max:120});
 vacia(f,ej&&chips([[ej[2],()=>otraForma(ej[2])],['No, por ahora no',()=>otraForma('No, por ahora no.')]],1,'e4b'));(async()=>{if(await di('px-nose'))di('px-ensene')})();atrasDe=()=>va('E4')}
const quien=(q,c='med')=>{const b=document.createElement('blockquote');b.className=c+(q.length>70||q.split(/\s+/).some(p=>p.length>18)?' chi':'');b.textContent=/^[¿«]/.test(q)?q:'«'+q+'»';return b};
function otraForma(r){e4.r=r;base4('otra',P.e4.otra,96);cuenta(e4.n);const{q,ej}=e4;ficha4('pone',q,r);vacia(campo('De otra manera',t=>aprende(t),{max:90}),ej?chips([[ej[1],()=>aprende(ej[1])]],1,'e4b'):boton('Así está bien',()=>aprende(''),'f dos'));di('px-otraforma');atrasDe=()=>noSabe(q,ej)}
const olvida=q=>{try{const l=CEREBRO.nosupo,i=[...l].findIndex(x=>norma(x)==norma(q));if(i>=0)l.splice(i,1)}catch(e){}};
function aprende(o){const{q,r,ej}=e4,i=haz('CEREBRO','ensena',{pregunta:q,otra:o,respuesta:r});if(i===-1||i===undefined){olvida(q);ficha4();base4('no','Esa no la puedo aprender',96);vacia(parrafo('Cuénteme otra pregunta, con otras palabras.'),boton('Otra pregunta',()=>va('E4'),'f g'));di('px-repite');atrasDe=()=>va('E4');return}
 es.aprendido=es.aprendido.filter(x=>norma(x.pregunta)!=norma(q));es.aprendido.push({pregunta:q,otra:o,respuesta:r});prueba4(ej)}
function prueba4(ej){base4('prueba',P.e4.prueba);cuenta(e4.n||1);ficha4('guarda');luego(quieta?0:470,()=>{cuenta(nosupo());son('aprendi');haz('TRAJE','late');feliz=1;gesta('animo',1.8);asT=hoy()/1000;ola(...pecho())});vacia(campo('Con otras palabras',t=>examen(t),{max:90,listo:'Preguntar'}),ej&&chips([[ej[3],()=>examen(ej[3])]],1,'e4b'));di('px-aprendi');atrasDe=()=>va('E4')}
function examen(q){const r=haz('CEREBRO','busca',q);if(r&&r.seguro>=.6)return contesta(q,r);if(r&&r.seguro>=.4)return duda(q,r);const u=es.aprendido[es.aprendido.length-1];if(!u)return noSabe(q);duda(q,{respuesta:u.respuesta,pregunta:u.pregunta},()=>noSabe(q))}
function duda(q,r,no=()=>noSabe(q)){base4('duda','¿Me pregunta por esto?',96);ficha4(F4?'pone':'cae',q);vacia(quien(r.pregunta||es.aprendido[r.i]?.pregunta||q),caja('fila',boton('Sí, eso es',()=>contesta(q,r),'f g'),boton('No',no,'f dos')));gesta('curioso',2);di('px-duda');atrasDe=()=>va('E4')}
function contesta(q,r){olvida(q);base4('sabe',r.respuesta.length>46?q:'«'+q.replace(/[«»]/g,'')+'»',58);cuenta(nosupo());son('aprendi');gesta('alegre',2);haz('TRAJE','late');ola(...pecho());ficha4('sale',r.pregunta||es.aprendido[r.i]?.pregunta||q,'',P.e4.mense);vacia(caja('resp',quien2(r.respuesta)),caja('fila',boton('Seguir',()=>va('E5'),'f g'),boton('Enseñarle otra',()=>va('E4'),'f dos')));(async()=>{if(await di('px-mense'))di('px-guarda')})();atrasDe=()=>va('E4');saltaA=()=>va('E5')}
const quien2=t=>{const b=document.createElement('blockquote');b.textContent=t;const pal=Math.max(0,...t.split(/\s+/).map(p=>p.length));if(t.length>46||pal>12)b.className='med'+(pal>18||t.length>100?' chi':'');return b};
// ---------- E5: una frase se vuelve trabajo ----------
const hh=ms=>{const d=new Date(ms),h=d.getHours();return[(h%12||12)+':'+String(d.getMinutes()).padStart(2,'0'),h<12?'a. m.':'p. m.']},GRANO=15*6e4;
const planDe=()=>{const L=pz('PLANES');return haz('PLANES','de',{oficio:es.negocio,traje:es.traje,que:es.que})||L&&(L[es.traje]||L.clinica)};
const tareasDe=(p,h)=>{try{return(p.tareas(h)||[]).filter(Boolean)}catch(e){mal('plan',e);return[]}};
HACE.E5=()=>{const p=planDe();monta('E5',{paso:'frase'});pinta(es.traje);letrero(es.nombre||es.que||'');if(vestido!==es.traje)viste(es.traje);if(!p)return va('E6');titulo('¿Qué necesita su cliente?',104);pie(P.e5.pie);
 const L=[p,...(p.mas||[])];vacia(L.length>1?chips(L.map(q=>[q.t,()=>trabajo(q)]),1,'sit'):quien(p.t,''),L.length>1?null:boton('Pedírselo al equipo',()=>trabajo(p),'f g'));di('px-frase');atrasDe=()=>va('E4');saltaA=()=>va('E6')};
const dia=(a,b)=>{const n=new Date(a).setHours(0,0,0,0)-new Date(b).setHours(0,0,0,0);return n<0?' · el día antes':n>0?' · al otro día':''};
function trabajo(p){const d=new Date(),a0=new Date();monta('E5h',{paso:'hora'});pinta(es.traje);letrero(es.nombre||es.que||'');pie(P.e5.pie);titulo(P.e5.t,alto?74:62);
 let hoyT=new Date(d);if(d.getHours()>=17){hoyT.setDate(d.getDate()+1);a0.setDate(d.getDate()+1)}a0.setHours(5,0,0,0);const HS=17,ini=+a0,fin=ini+HS*36e5;let h=Math.min(fin-2*36e5,Math.max(ini+2*36e5,Math.ceil((+d+36e5)/36e5)*36e5)),tocado=0,filas=[];const sug=haz('PLANES','base',p);if(sug){const z=new Date(+sug),w=new Date(ini);w.setHours(z.getHours(),z.getMinutes(),0,0);h=+w}h=Math.max(ini,Math.min(fin,h||ini+6*36e5));
 const ul=document.createElement('ul');ul.className='tareas';const R0=document.createElement('div');R0.className='hora';R0.innerHTML=`<p><span>${esc((p.pide||'¿A qué hora?').replace(/[¿?]/g,'').replace(/^A qué hora /,'').replace(/^./,c=>c.toUpperCase()))}</span><b></b></p><div class=riel tabindex=0 role=slider aria-label="Hora" aria-valuemin=0 aria-valuemax=${HS*4}><span><svg viewBox="0 0 64 64"><path d="M25 18 11 32l14 14M39 18l14 14-14 14"/></svg></span></div>`;
 const riel=R0.querySelector('.riel'),bola=riel.querySelector('span'),hb=R0.querySelector('b');for(let i=0;i<=HS;i++){const t=document.createElement('i');t.style.left=i*100/HS+'%';riel.prepend(t)}
 const pintaH=(primera)=>{const L=tareasDe(p,h),[a,b]=hh(h);hb.textContent=a+' '+b;riel.setAttribute('aria-valuenow',Math.round((h-ini)/GRANO));riel.setAttribute('aria-valuetext',a+' '+b);bola.style.left=((h-ini)/(fin-ini)*100)+'%';
  if(L.length!=filas.length){filas=[];ul.replaceChildren();L.forEach(()=>{const li=document.createElement('li');li.innerHTML='<time></time><div><b></b><p></p></div>';ul.append(li);filas.push(li)})}
  L.forEach((t,i)=>{const li=filas[i],[x,y]=t.para?hh(t.para):['Ya',''],s=x+y;li.querySelector('time').innerHTML=esc(x)+(y?`<small>${esc(y)}</small>`:'');li.querySelector('b').textContent=(p.area?.[t.area]||t.area)+(t.para?dia(t.para,h):'');li.querySelector('p').textContent=t.que;li.classList.toggle('corre',!primera&&li.dataset.s!=s);li.dataset.s=s});clearTimeout(pintaH.t);pintaH.t=setTimeout(()=>filas.forEach(f=>f.classList.remove('corre')),420)};
 const pasa=n=>{n=Math.max(ini,Math.min(fin,Math.round(n/GRANO)*GRANO));if(n==h)return;h=n;son('ficha');pintaH();mira((h-ini)/(fin-ini)*2-1,.6,1);if(!tocado++){clearTimeout(tm);tm=luego(700,()=>{gesta('alegre',1.5);di('px-mire');ponSeg()})}};let tm=0;
 const seg=boton('Ver todo lo que hago',()=>va('E6'),'f g'),deX=e=>{const q=caja_(riel),[x]=aTV(e);pasa(ini+(x-q.x)/q.w*(fin-ini))};let de=null;riel.onpointerdown=e=>{de=e.pointerId;try{riel.setPointerCapture(de)}catch(z){}deX(e)};riel.onpointermove=e=>{if(e.pointerId===de){ult=hoy();deX(e)}};riel.onpointerup=riel.onpointercancel=()=>de=null;
 riel.onkeydown=e=>{const k={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1}[e.key];if(k){e.preventDefault();pasa(h+k*GRANO)}};
 const ponSeg=()=>{if(seg.isConnected)return;voz?.remove();Z.append(seg)},voz=haz('OIDO','hay')&&fallas<3?campo('Dígame otra hora',t=>{const r=haz('CEREBRO','entiende',t,{hora:h})||{},n=r.hora&&+r.hora;if(!n)return noEntendi();const z=new Date(n),w=new Date(ini);w.setHours(z.getHours(),z.getMinutes(),0,0);if(+w<ini||+w>fin){const[a,b]=hh(+w);pie(`Le entendí ${a} ${b} En esta muestra el día va de 5:00 a. m. a 10:00 p. m.`);gesta('curioso',1.6);return}pie(P.e5.pie);pasa(+w)},{max:40}):null;
 vacia(ul,R0,voz);pintaH(1);(async()=>{await di('px-reparto');if(!tocado)di('px-hora')})();luego(12000,()=>ponSeg());atrasDe=()=>va('E5');saltaA=()=>va('E6')}
// ---------- E6: las ramas, en fichas que salen de la pared ----------
const RID=Object.keys(G.ramas);
HACE.E6=()=>{monta('E6',{paso:'todas',clases:'manos'});pinta(es.traje);letrero('');if(vestido!==es.traje)viste(es.traje);titulo(P.e6.t,alto?74:92);if(!alto)vacia(boton('Llevármelo',()=>va('E7'),'f g'));else vacia();fichas6();avisos('acomodo',fichas6);if(!es.vistas.length)di('px-ramas');else gesta('alegre',1.2);atrasDe=()=>va('E5');saltaA=()=>va('E7')};
function sitios6(){if(alto){const t=150,k=KP,al=k-t-30,h1=Math.round(al*.225),y2=t+2*(h1+24),h2=Math.round((k-34-y2-24)/2),w=480,z=268;return[[48,t,w,h1],[552,t,w,h1],[48,t+h1+24,w,h1],[552,t+h1+24,w,h1],[48,y2,z,h2],[W-48-z,y2,z,h2],[48,y2+h2+24,z,h2],[W-48-z,y2+h2+24,z,h2]]}
 const w=Math.round((KP-560)/2-40),h=205,L=[];for(let i=0;i<4;i++)for(const x of[36,KP-36-w])L.push([x,136+i*(h+24),w,h]);return L}
function fichas6(){if(es.paso!='todas')return;const d=lienzoFichas(),S6=sitios6(),D=G.dolores[es.dolor]?.ramas||[];RID.forEach((id,i)=>{const r=G.ramas[id],[x,y,w,h]=S6[i],b=boton(`<svg viewBox="0 0 64 64" aria-hidden=true>${DIB[id]||''}</svg><b>${esc(r.t)}</b><span>${esc(D.includes(id)?'Para lo suyo':r.d)}</span>`,()=>rama(id),'pf'+(D.includes(id)?' suya':'')+(i>3&&alto||!alto?' angosta':'')+(es.vistas.includes(id)?' vista':''));b.dataset.rama=id;b.style.cssText=`left:${x}px;top:${y}px;width:${w}px;height:${h}px;--i:${i}`;d.append(b)});haz('MURO','ficha',S6.map(([x,y,w,h],i)=>({id:RID[i],x,y,w,h,color:es.vistas.includes(RID[i])?'#C23A2C':HU})));if(alto&&!Z.childElementCount)vacia(boton('Llevármelo',()=>va('E7'),'f g'))}
// en «Viste» la pared va cambiando con la ropa: el letrero va dos veces, cada uno con la tinta de su lado y cortado en el mismo borde
function siguePared(t){const y=turnoE;let k='',X0=-1;letrero('');CL.add('puesto');const pon=()=>{for(const l of[LA,LB])cabe(l.firstChild,t,ancho()-110,altoLetrero());k='';X0=-1};pon();avisos('acomodo',pon);
 const f=()=>{if(y!=turnoE)return;requestAnimationFrame(f);const s=pz('TRAJE').estado;if(!s)return;const c=s.cortina,a=c?c.a:s.cuerpo||es.traje,b=c?c.b:a,X=Math.round(c?c.x*W:W);if(k==a+b&&X==X0)return;if(k!=a+b){k=a+b;cortina.a=a;cortina.b=b;cortina.donde=0;LA.style.color=lee(a).tinta;LB.style.color=lee(b).tinta}X0=X;const m=X>cxR()?lee(a):lee(b);tine(m);LA.style.clipPath=`inset(0 ${W-X}px 0 0)`;LB.style.clipPath=`inset(0 0 0 ${X}px)`;cortina.menu(X)};f()}
async function rama(id){es.escena='E6';const r=G.ramas[id];monta('E6b',{paso:'rama:'+id});pinta(es.traje);if(vestido!==es.traje)viste(es.traje);letrero(r.t);titulo('');if(id=='viste')siguePared(r.t);CAJA.hidden=false;CAJA.replaceChildren();const y=turnoE,cierra=()=>{haz('RAMAS','cierra');CAJA.replaceChildren()};limpiezas.push(cierra);if(!es.vistas.includes(id))es.vistas.push(id);
 atrasDe=()=>va('E6');saltaA=()=>va('E6');avisos('rama',d=>{if(d?.vivo)ult=hoy();else if(d&&d.id==id&&d.fin)luego(120,()=>va('E6'))});avisos('dice',d=>{if(!d?.texto||y!=turnoE)return;ult=hoy();decir(d.id,d.texto).catch(e=>mal('voz de rama',e))});di(r.voz);let ok=true;try{if(!pz('RAMAS'))throw Error('falta');ok=await RAMAS.abre(id,CAJA,es)}catch(e){mal('rama '+id,e);ok=false}
 if(y==turnoE&&ok===false){CAJA.hidden=true;titulo('Esta no abrió',112);vacia(parrafo('Pruebe otra mientras tanto.'),boton('Ver las otras',()=>va('E6'),'f g'))}}
// ---------- E7: se lo lleva ----------
HACE.E7=()=>{monta('E7',{paso:'lleva'});pinta(es.traje);letrero(es.nombre||es.que||'');if(vestido!==es.traje)viste(es.traje);titulo('');CAJA.hidden=false;CAJA.replaceChildren();const y=turnoE;limpiezas.push(()=>{haz('CIERRE','quita');CAJA.replaceChildren()});let ok=true;try{if(!pz('CIERRE'))throw Error('falta');CIERRE.pinta(CAJA,es,{abrir:(u,id)=>prueba(id),armar:()=>paso3('negocio'),nombrar:es.traje?()=>paso3('nombre',()=>va('E7')):null})}catch(e){mal('cierre',e);ok=false}
 if(!ok){CAJA.hidden=true;titulo(P.e7.t,132);const id=es.traje||'restaurante';vacia(boton(P.e7.abrir,()=>prueba(id),'f g'))}saluda(2);const gracias=()=>es.aprendido.length&&!hablando&&di('px-gracias');(async()=>{if(!es.nombre)gracias();else if(await di('px-lleve'))luego(5000,gracias)})();// «ya tiene su nombre» y «gracias por enseñarme» solo si es verdad
 atrasDe=()=>va('E6')};
// ---------- siempre a la vista ----------
$('batras').onclick=()=>{ult=hoy();son('ficha');(atrasDe||(()=>va(ESC[Math.max(0,ESC.indexOf(es.escena)-1)])))()};
$('bsalta').onclick=()=>{ult=hoy();son('ficha');(saltaA||sigue)()};
$('bmudo').onclick=async()=>{ult=hoy();await audio0();silencio(!mudo)};
$('bcam').onclick=()=>haz('VISION','apaga');
let conCam=false;cuando('camara',c=>{const e=c?.estado,p=['prendida','sin-cara'].includes(e);$('bcam').hidden=!p;CL.toggle('concam',p);cortina.donde=0;if(p!=conCam&&nivel==0){haz('MURO','calidad',p?1:0);haz('TRAJE','ritmo',p?5:2)}conCam=p;// mientras analiza, la pared y el coro le dejan aire a la cámara
 if(!p&&!['pidiendo','cargando'].includes(e)&&es.escena=='E1')pie({permiso:'La cámara no tiene permiso. Siga con el dedo','no-hay':'Aquí no encuentro cámara. Siga con el dedo',ocupada:'Otro programa está usando la cámara. Siga con el dedo',lenta:'Este equipo va justo para la cámara. Siga con el dedo',falla:'La cámara no abrió. Siga con el dedo'}[e])});
cuando('mirada',m=>{if(m&&!mov)mira(m.u,m.v,.7)});cuando('presencia',p=>{if(p?.hay)ult=hoy()});
cuando('cara',c=>{if(!c||!despierto||hablando||typeof EMO=='undefined')return;EMO.espejo=haz('VISION','espejo',c)||{so:c.so,ab:c.ab,ce:c.ce,pb:.1+.35*c.so,an:1+.2*c.so};if(gT-hoy()/1000<.3)gesta('espejo',.6);if(!pz('VISION').espejo&&c.u!==undefined)mira(c.u,c.v,.7)});
cuando('escena-pide',d=>{ult=hoy();if(d?.reinicia)reinicia();else if(d?.prueba)prueba(d.prueba,d.nombre);else if(d?.va)va(d.va)});cuando('sigo',()=>ult=hoy());
document.addEventListener('pointerdown',e=>{ult=hoy();cierraSigue();if(!despierto){if(e.isPrimary!==false)despierta(e);return}
 // tocar mientras habla lo interrumpe; en la cortina no, porque ahí el toque es la conversación
 if(hablando&&!(es.escena=='E1'&&!e.target.closest('button')))callar()},true);
document.addEventListener('pointermove',()=>{if(despierto)ult=Math.max(ult,hoy())},true);document.addEventListener('keydown',e=>{ult=hoy();cierraSigue();if(!despierto&&/^(Enter| )$/.test(e.key)){e.preventDefault();audio0();despierta()}},true);
// ---------- abandono: a los 25 s pregunta, a los 40 borra todo ----------
// (con la muestra de un robot abierta son 60 y 90: ahí hay más que leer, y él también habla)
const TI={avisa:25000,borra:40000,avisaP:60000,borraP:90000};let sigueOn=false;function cierraSigue(){if(!sigueOn)return;sigueOn=false;$('sigue').hidden=true}
$('sigue').querySelector('button').onclick=()=>cierraSigue();
const reloj=setInterval(()=>{if(!despierto){ult=hoy();return}const enP=!$('prueba').hidden,av=enP?TI.avisaP:TI.avisa,bo=enP?TI.borraP:TI.borra;if(hablando&&!sigueOn||oyendo)ult=Math.max(ult,hoy());if(enP&&!sigueOn&&hoy()-ultP<18e4&&hablaAdentro())ult=hoy();// a los 3 minutos sin un toque ya no cuenta: ese robot también habla solo
 const q=hoy()-ult;if(!sigueOn&&q>av){sigueOn=true;$('sigue').querySelector('i').style.animationDuration=(bo-av)+'ms';$('sigue').hidden=false;const u=ult;di('px-sigue',{sigue:1}).then(()=>{if(sigueOn)ult=u})}else if(sigueOn){if(q>bo)reinicia()}},400);
function reinicia(){cierraSigue();finPrueba();corta();if(typeof tv.contains=='function'&&document.activeElement?.blur)document.activeElement.blur();haz('RAMAS','cierra');haz('CIERRE','quita');haz('VISION','apaga');haz('CEREBRO','borra');e4={};ficha4();directo=null;regla.textContent='';cN=0;CU.firstChild.textContent=0;es=nuevo();ESCENA.estado=es;CAJA.replaceChildren();CAJA.hidden=true;rotulos=['','',''];NOM.innerHTML='';LA.firstChild.innerHTML=LB.firstChild.innerHTML='';SUB.textContent='';delete EMO.espejo;if(mudo)silencio(false);va('E0')}
window.ESCENA={va,di,lee,reinicia,estado:es,tiempos:TI,cortina,prueba,rama,presenta,get mudo(){return mudo},get nivel(){return nivel},get plano(){return{W,H,k:KP,s:SP,alto}}};
// ---------- pantalla lenta: si el promedio pasa de 24 ms por cuadro, se quita adorno en orden y no se devuelve (bajar a 30 cuadros lo hace comun/motor.js solo) ----------
const NIV=[()=>haz('MURO','calidad',1),()=>haz('TRAJE','ritmo',8),()=>haz('MURO','calidad',2)];let nivel=0,fN=0,fS=0,fA=0;
requestAnimationFrame(function mira(t){if(nivel>=NIV.length)return;requestAnimationFrame(mira);const d=t-fA;fA=t;if(d>400||!despierto)return void(fN=fS=0);fN++;fS+=d;if(fN>=120){if(fS/fN>24)NIV[nivel++]();fN=fS=0}});
// ---------- arranque ----------
CL.toggle('conmuro',!!pz('MURO'));
if(window.App)audio0();onresize();HACE.E0();document.fonts.ready.then(()=>{rotula();CL.add('letra')});
Promise.all([cargar,haz('TRAJE','listo')||pz('TRAJE').listo].map(p=>Promise.resolve(p).catch(e=>mal('carga',e)))).then(()=>{document.documentElement.dataset.listo=1;if(window.App)audio0()});
})();
