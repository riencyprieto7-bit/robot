// Oído para el centro (20-dic, lo pidió Riency): hay bulla y música en la calle. El robot calla todo antes de escuchar, muestra si le está llegando la voz, vuelve a preguntar una vez y, si no, deja tocar.
(()=>{
const css=document.createElement('style');css.textContent=`#onda.viva i{animation:none;transform:scaleY(var(--n,.2));transition:transform .09s linear}#lejos{display:none;text-align:center;font-size:40px;font-weight:700;color:var(--oro2);margin-top:20px}.alto.oyendo #lejos.si{display:block}`;document.head.append(css);
const onda=$('onda'),lejos=document.createElement('div');lejos.id='lejos';lejos.textContent='Acercate y hablame duro';onda.after(lejos);
// ---------- nivel: las barras se mueven con la voz de verdad; si hay ruido parejo y no entiende nada, pide que se acerque ----------
let piso=99,tNiv=0,desde=0,ruido=0;const PESO=[.45,.7,.9,1,.9,.7,.45];
window.alNivel=v=>{const t=Date.now();if(t-tNiv>1500){piso=v;desde=t;ruido=0}tNiv=t;piso=v<piso?v:piso+(v-piso)*.02;ruido=ruido*.95+v*.05;onda.classList.add('viva');const n=lim((v+2)/12,0,1);[...onda.children].forEach((b,i)=>b.style.setProperty('--n',(.16+n*PESO[i%7]*(.8+Math.random()*.3)).toFixed(2)));
 lejos.classList.toggle('si',t-desde>2600&&!$('sub').textContent.trim())};
// ---------- callar antes de oír ----------
window.calla0=()=>{onda.classList.remove('viva');lejos.classList.remove('si');try{if(foG){foG.gain.cancelScheduledValues(ctx.currentTime);foG.gain.setTargetAtTime(0,ctx.currentTime,.04);foNiv=0}}catch(e){}try{if(ytListo&&yt.setVolume){ytVol=0;yt.setVolume(0)}}catch(e){}};
// ---------- nombres mal oídos: «salvaje» es Sauvage y «el agua» es Hawas. OIDAS sale de medir cómo escribe Google cada nombre del catálogo ----------
const Z=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const PIDE=/^(?:(?:.* )?(?:cuanto (?:me )?(?:vale|valen|cuesta|cuestan|sale|esta)|(?:que )?precio (?:tiene|tienen|del?|de la)|valor del?|tienen|tiene|tienes|tenes|venden|manejan|busco|quiero|hay|muestrame|mostrame)|bien|vienes|vienen)(?: (?:en|de|del|el|la|los|las|un|una|perfume|perfumes|locion|fragancia))*(?: (.+))?$/,PRE=/cuanto (?:me )?(?:vale|valen|cuesta|cuestan|sale|esta)\b|precio|valor del?/;
const SON=[];const FZ=s=>fon(s.replace(/ /g,''));
const arma=()=>{if(SON.length)return;for(const[q,n]of window.OIDAS||[]){const w=q.split(' ');if(buscar(' '+q+' ')[0]<w.length)SON.push([FZ(q),n,1,q])}for(const k in PR){const n=Z(PR[k].nombre||'').replace(/ \d+ ?ml/,'');if(n&&PR[k].tipo=='perfume')SON.push([FZ(n),n,0,n],[FZ(n.split(' ')[0]),n,0,n.split(' ')[0]])}};
// los nombres que más se parecen a lo que se oyó, del más al menos parecido
window.parecen=x=>{arma();const f=FZ(x),M=new Map();if(f.length<3)return[];for(const[g,n,v,q]of SON){if(g.length<3)continue;const d=q==x?0:(lev(f,g)+.01*Math.abs(g.length-f.length))/Math.max(f.length,g.length)+(v?.02:.05);if(d<(M.has(n)?M.get(n):.56))M.set(n,d)}return[...M].sort((a,b)=>a[1]-b[1])};
const prod=n=>{const[c,l]=buscar(' '+n+' ');return c?l.find(k=>Z(PR[k].nombre)==n)||l.find(k=>Z(PR[k].nombre).startsWith(n))||l[0]:null};
// nombre mal oído que ya se conoce, tal cual
const OIDA=x=>(window.OIDAS||[]).some(a=>a[0]==x&&buscar(' '+x+' ')[0]<x.split(' ').length);
// perfumes famosos que no están en el catálogo: se oyeron bien, así que no se cambia el nombre
const AJENOS=/\b(invictus|boss|lacoste|stronger|boucheron|libre|idole|alien|angel|kenzo|issey|miyake|nautica|tommy|calvin|klein|eternity|obsession|hermes|terre|azzaro|montblanc|legend|explorer|bvlgari|bulgari|creed|baccarat|tom ford|lost cherry|tobacco|mancera|montale|nishane|initio|xerjoff|valentino|spice|old spice|yanbal|esika|avon|natura)\b/;
let tNom=0;const e1=entiende;
const FRA=[[/\bhace[ns]? (?:los |las |un )?(?:amigos|vivos|mios|lios)\b|\ben los mios\b/,'hacen envios'],[/\bhablar con (?!vos|el robot|ella|usted)(?:una? |la |el |algun |alguien )*\w+$/,'hablar con una asesora']];
window.entiende=s=>{let t=Z(s);for(const[r,v]of FRA)if(r.test(t))return e1(v);
 const m=t.match(PIDE),cor=Date.now()-tNom<30000&&t.split(' ').length<4,x=m?(m[1]||'').trim():cor?t.replace(/^(?:el|la|es|los|las|un|una) /,''):null;tNom=0;
 if(x===null||hay(' '+t+' ','bolso|bolsos|cartera|billetera|morral|combo|combos|estuche|regalo|reloj|crema|splash|envio|envios|domicilio|docena|mayor|unidad'))return e1(s);
 // si el nombre o el bolso ya se entiende, no hay nada que adivinar
 const tt=' '+(window.traduce?traduce(s).t:t).trim()+' ';if(conNombre(' '+t+' ')&&!OIDA(x)||conNombre(tt)&&!OIDA(x)||porSonido(tt)&&!OIDA(x)||bolsos0(tt)||bolsos0(' '+t+' ')||AJENOS.test(t))return e1(s);
 const pide=()=>{est={que:'perfume'};tNom=Date.now()+6000;return catalogo('',null,'¿De cuál querés saber el precio?','cual0')};
 if(!x)return PRE.test(t)&&!(sel&&vistos.length)?pide():e1(s);
 const c=parecen(x),uno=c[0];
 // se oyó tal cual en la medición, o casi: se toma como dicho
 const sab=q=>window.sabePalabra&&sabePalabra(q),w=x.split(' ');
 if(uno&&uno[1]<=.03&&!(c[1]&&c[1][1]-uno[1]<.02)&&!w.every(sab))return e1((PRE.test(t)?'cuanto vale ':'tienen ')+uno[0]);
 if(w.length>3)return e1(s);
 // preguntó el precio y lo demás no es ningún perfume («cuánto vale nada»): se le pide solo el nombre
 const suelta=m&&PRE.test(t)&&!(sel&&vistos.length)&&!presupuesto(' '+t+' ')&&!/dulc|fresc|flor|mader|hombre|mujer|dama|caballero|barat|caro|todo|perfum|fraganc|locion|reloj|mama|papa|novi|espos|amig|robot|domicil|env/.test(x);
 if(w.every(sab)&&!(uno&&uno[1]<=.03))return suelta?pide():e1(s);
 const l=[...new Set(c.filter(a=>a[1]<(PRE.test(t)||cor?.5:.36)).slice(0,6).map(a=>prod(a[0])).filter(Boolean))].slice(0,3);if(!l.length)return suelta?pide():e1(s);
 est={que:'perfume'};opciones('¿Cuál me dijiste?',[...l.map(k=>[PR[k].nombre,PR[k].precio||'',()=>{tarjetas([k],false,PR[k].nombre);if(PR[k].voz)di('p-'+k,'ges')}]),['Ninguno de esos','Decímelo otra vez',()=>{tNom=Date.now();oir()}]]);tNom=Date.now()+6000;di('cual','ges')};
// ---------- no oyó nada: pregunta una vez más solo; a la segunda, botones ----------
let nO=0,tO=0;window.siOi=()=>{nO=0};
window.nadaOi=()=>{if(Date.now()-tO>45000)nO=0;tO=Date.now();nO++;const yo=nO;
 if(nO==1||nO==2){const id='bu'+nO;$('sub').textContent='';di(id,'ges').then(ok=>{if(ok&&yo==nO&&!escucha&&!pensando&&!$('tapa')&&!document.hidden)oir()});return}
 nO=0;opciones('Tocá lo que buscás',[['Un perfume','Te digo cuál va con vos',()=>{est={que:'perfume'};sigue()}],['Un bolso','Bolsos, billeteras y sets',()=>{est={que:'bolso'};sigue()}],['Un regalo','Combos y estuches listos',()=>{est={que:'regalo'};sigue()}],['Ver todo con precio','El catálogo completo',()=>catalogo()]]);di('bu3','exd')};
const i0=inicio;window.inicio=(h=true)=>{nO=0;return i0(h)};
})();
