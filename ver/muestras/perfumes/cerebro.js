// cerebro de conversación (19-dic): entiende lo que se dice de lo que está en pantalla, recomienda sin preguntar de más, y conversa.
// Va antes de oido.js: oido.js arregla y traduce la frase, y llega acá ya limpia.
(()=>{
// para quién es y a qué huele cada perfume conocido. F mujer, M hombre, U los dos · d dulce, f fresco, l floral, m amaderado (el primero manda)
const T='0001Mdf 0002Mdm 0004Mfm 0005Mfd 0006Udm 0007Fdf 0009Ud 0010Mdm 0011Mfm 0012Fd 0016Mf 0017Fd 0026Umd 0027Udm 0028Fd 0034Mf 0038Ufd 0041Ffl 0042Mdm 0043Udf 0049Fl 0054Mf 0059Fd 0064Mdm 0066Ud 0067Uf 0069Udm 0075Mdf 0080Fd 0081Mfd 0095Mdm 0100Fd 0107Mf 0109Udm 0111Mf 0113Fd 0115Um 0117Ud 0118Fd 0119Fld 0129Fd 0136Fd 0139Umf 0144Fd 0146Ud 0152Md 0153Mdm 0155Fld 0156Mdm 0168Mdm 0170Fl 0172Udm 0183Fl 0185Mdf 0192Fdl 0194Mdm 0196Mdm 0202Flf 0205Uf 0206Mm 0210Mf 0216Fd 0249Ud 0251Ff 0259Md 0262Um 0263Flf 0264Mf 0273Mdm 0276Mmd 0279Mfm 0296Fld 0300Mdm 0301Mdm 0314Md 0315Fl 0327Ud 0343Mmf 0344Fl 0349Mf 0354Fld 0361Mf 0375Mf 0388Fdl 0392Mf 0413Mf 0414Flf 0421Md 0425Flf 0426Fd 0803Udm 0804Fd 0806Fld 0808Flf 0810Mdf 0811Ufd 0821Flf 0825Fdl 0828Fld 0834Mfm 0837Mfm 0838Ud 0845Md 0851Fl 0858Udl 0867Flf 0873Udf 0877Fl 0887Fd 0889Mdf 0926Ud 0930Md 0959Fld 0991Fd 1323Fl 1636Fd 1640Ud 1642Fld 1726Fld 1817Fd 1319Fld 1873Fdl 1874Fl 1875Fd 1896Mdf 1904Md 2001Mfm 2090Uf 2094Mmf 2105Ud 2107Mf 2108Mf 2111Mml 2166Fd 2167Ud 2168Mf 2191Fd 2196Ud 2197Ud 2198Ud';
const LET={d:'dulce',f:'fresco',l:'floral',m:'amaderado'},PERF={};
T.split(' ').forEach(x=>{const k='c'+x.slice(0,4);if(!PR[k])return;PERF[gem(k)]={p:x[4],a:[...x.slice(5)]}});
for(const k in PR){const p=PR[k];if(p.tipo=='perfume'&&p.aroma&&p.para&&p.para.length)PERF[k]={p:p.para.length>1?'U':p.para[0]=='ella'?'F':'M',a:p.aroma.map(a=>Object.keys(LET).find(l=>LET[l]==a)),c:1}}
const genero=k=>{if(PERF[k])return PERF[k].p;const c=CAT.find(c=>c[0]==(PR[k].cat||k)),t=lim2((c?c[1]+' '+c[2]+' '+c[5]:PR[k].nombre));return/ (women|woman|dama|feminine|femme) /.test(t)?'F':/ (men|man|homme|uomo|hombre|masculine) /.test(t)?'M':''};
const G={ella:'F',el:'M'},hayP=()=>!!document.querySelector('#zona .p'),precio=k=>PR[k]&&PR[k].n?Math.round(PR[k].n/1000):0;
const decPrecio=k=>{const id='v-'+precio(k);return di(FR[id]?id:'precioaqui','ges')};
// lo último que pidieron, para poder seguir la conversación («mejor dulce», «otros», «más barato»)
let pid={},dados=[],nO=0,ORD=0;
function escoge(e,n=3){const ks=Object.keys(PERF).filter(k=>PR[k]&&PR[k].n&&!GEM[k]),L=[];for(const k of ks){const q=PERF[k];if(dados.includes(k)||G[e.para]&&q.p!='U'&&q.p!=G[e.para]||e.no&&q.a.includes(e.no)||e.tope&&PR[k].n>e.tope)continue;
  let s=Math.random()*1.2+(q.c&&!nO?2.5:0)+(G[e.para]&&q.p==G[e.para]?1.5:0);if(e.aroma){const i=q.a.findIndex(a=>LET[a]==e.aroma);if(i<0)continue;s+=i?2:6}
  if(e.cuando=='noche')s+=q.a[0]=='d'||q.a[0]=='m'?2:0;else if(e.cuando=='dia')s+=q.a[0]=='f'||q.a[0]=='l'?2:0;else if(e.cuando=='especial')s+=q.a.includes('m')||q.a.includes('l')?1.5:0;
  L.push([k,e.barato?1000-PR[k].n/1000+s/10:s])}
 L.sort((a,b)=>b[1]-a[1]);const o=[];if(!e.aroma&&!e.barato){const v=new Set();for(const[k]of L){const a=PERF[k].a[0];if(!v.has(a)){v.add(a);o.push(k)}if(o.length==n)break}}for(const[k]of L){if(o.length>=n)break;if(!o.includes(k))o.push(k)}return o.slice(0,n)}
function recomienda(e,voz){const l=escoge(e);if(!l.length)return 0;pid={...e,que:'perfume'};dados.push(...l);est={que:'perfume',para:e.para,aroma:e.aroma,cuando:e.cuando};tarjetas(l,false,voz=='barato'?'Más económicos':voz=='otros1'||voz=='otros2'?'Mirá estos otros':'Esto va con vos');di(voz||(e.aroma?'rq2':e.cuando&&!e.para?'rq3':'rq1'),'ges');return 1}
// pregunta solo cuando de verdad no sabe nada; con un dato ya muestra
let hablado=0,EXTRA={};const s0=sigue;window.sigue=()=>{if(hablado&&est.que!='bolso'&&est.que!='regalo'&&(est.para||est.aroma||est.cuando)){nO=0;dados=[];if(recomienda({...est,...EXTRA}))return}return s0()};
const limpiaPid=()=>{if(!hayP()){pid={};dados=[];nO=0}};
// ---------- lo que se dice de lo que está en pantalla ----------
const CUAL=[['primer[oa]?|de la izquierda|uno|1',0],['segund[oa]|del medio|de la mitad|del centro|dos|2',1],['tercer[oa]?|ultim[oa]|de la derecha|tres|3',2]];
function cual(t){for(const[r,i]of CUAL)if(hay(t,'(el|la|al|del|numero|opcion) ('+r+') ')||i<3&&new RegExp('^ ('+r.split('|').filter(x=>x.length>4).join('|')+') ').test(t))return vistos[i]||null;return null}
const marcaSel=k=>{sel=k;document.querySelectorAll('.p').forEach(b=>b.classList.toggle('s',b.dataset.k==k))};
const conNombre=t=>Object.keys(NOM).some(k=>hay(t,NOM[k]))||!esBolso0(t)&&buscar(t)[0]>0;window.conNombre=conNombre;
const PIDE='(me l[oa]s?|lo|la) (llevo|llego|compro)|d[ae]mel[oa]s?|regalemel[oa]|empaquel[oa]|(yo )?(lo|la|los|me l[oa]s?|ese|esa|este|esta|eso|esos) (quiero|llevo|compro|pido|aparto|encargo|separas?|separa|apart[ae]s?)|quiero (ese|esa|este|esta|llevarl[oa]|comprarl[oa]|pedirl[oa])|como (lo|la|hago para|hago pa) ?(pido|compro|comprarl[oa]|adquier\\w*|llevo|pedirl[oa]|llevarl[oa]|pago)|dame (ese|esa|este|uno)|apartamelo|separamelo|me llevo|comprarlo|trato hecho';
function enPantalla(t){if(!hayP())return 0;const w=t.trim().split(' '),nom=conNombre(t),k=cual(t),bo=sel&&PR[sel].tipo=='bolso';
 if(k&&k!=sel)marcaSel(k);if(nom)return 0;
 if(hay(t,'otr[oa]s?|mas opciones|muestrame mas|mostrame mas|ver mas|que mas (hay|tienen|tenes)|(no )?hay mas|tienen mas|diferentes?|distint[oa]s?|no me (gust|convenc|llam|encant)\\w*|ningun[oa]|no es lo que|esos no|ese no|tampoco')&&!hay(t,'bolso|cartera|perfume para|regal')){
  if(bo||est.que=='bolso'){const g=vistos[0]||sel?grupoB(vistos[0]||sel):'bolso',l=CAT.filter(c=>c[4]==g&&!dados.includes(c[0])&&!vistos.includes(gem(c[0]))).map(c=>gem(c[0])).sort(()=>Math.random()-.5).slice(0,3);if(!l.length)return 0;dados.push(...vistos);est={que:'bolso'};tarjetas(l,false,'Mirá estos otros');di('otros1','ges');return 1}
  nO++;vistos.forEach(v=>dados.includes(v)||dados.push(v));let e={...pid};if(!e.para&&!e.aroma&&sel&&PERF[sel])e={para:{F:'ella',M:'el'}[PERF[sel].p],aroma:LET[PERF[sel].a[0]]};if(recomienda(e,nO%2?'otros1':'otros2'))return 1;dados=[...vistos];return recomienda({para:e.para},'otros2')}
 if(hay(t,'mas (barat|economic|comod|bajit)\\w*|menos (plata|precio)|muy caro|esta caro|un poco caro|algo (barat|economic)\\w*|mas bajo')&&!bo){const top=Math.min(...(vistos.length?vistos:[sel]).map(v=>PR[v].n||1e9));dados=[];let e={...pid,barato:1};if(!e.para&&sel&&PERF[sel])e.para={F:'ella',M:'el'}[PERF[sel].p];const l=escoge({...e,tope:top-1});if(recomienda(l.length?{...e,tope:top-1}:e,'barato'))return 1}
 if(sel&&!hay(t,'no |ver |gracias|mas (barat|economic)|otr')&&(hay(t,PIDE)||w.length<4&&hay(t,'(si|dale|listo|de una|hagale|hagamole|claro|perfecto|ok|okay|bueno|bien|me gusta|me encanta|me gusto|me encanto) ')&&!hay(t,'otr'))){comoLlevar(sel);return 1}
 if(hay(t,'mililitro|ml |onzas?|tamano|que tan grande|cuanto (trae|contenido)|de cuanto (es|viene)')){di('tam','ges');return 1}
 if(sel&&!bo){const a=PERF[sel];
  if(hay(t,'(hombre|caballero|el) o (para |de )?(mujer|dama|ella)|(mujer|dama|ella) o (para |de )?(hombre|caballero|el)|unisex')||/^ (y )?(es|ese es|este es) (para|de) (un |una )?(hombre|mujer|dama|caballero|ella|el|senora|senor) $/.test(t)){const g=genero(sel);di({F:'g-ella',M:'g-el',U:'g-todos'}[g]||'g-no','ges');return 1}
  if(hay(t,'que (tal )?(huele|olor|aroma)|como huele|a que (te )?(huele|sabe)|que notas|como es (el|ese|este)? ?(olor|aroma)?')||/^ (y )?(es|ese es|este es) (muy |bien )?(dulce|fresco|floral|amaderado|fuerte|suave|citrico|seco|rico|bueno) $/.test(t)){let id='h-no';if(a){const x=a.a.slice(0,2);id='h-'+(FR['h-'+x.join('')]?x.join(''):FR['h-'+x.slice().reverse().join('')]?x.slice().reverse().join(''):x[0])}di(FR[id]?id:'h-no','ges');return 1}}
 if(sel&&hay(t,'precio|cuanto|vale|valen|cuesta|cuestan|valor|a como')&&!hay(t,'envio|domicilio|dura|por mayor|aplic|echo|cuantos|bolso|cartera|splash|combo|estuche|perfume')&&!presupuesto(t)){decPrecio(sel);return 1}
 if(k){tarjetas([k],false);vozP(k,'ges');return 1}
 // seguir afinando: «mejor dulce», «y para mujer», «más fresco»
 if(!bo&&w.length<6&&/^ (y|mejor|pero|o|mas|algo mas|uno mas|que sea|menos) /.test(t)&&pid.que){const p=/ (mujer|ella|dama|mama|novia|esposa) /.test(t)?'ella':/ (hombre|el|caballero|papa|novio|esposo) /.test(t)?'el':0,a=hay(t,'dulce|vainilla')?'dulce':hay(t,'fresc|suave|citric|livian')?'fresco':hay(t,'flor|rosa')?'floral':hay(t,'mader|amader|seri|sobri|fuerte')?'amaderado':0;if(p||a){const no=/ menos /.test(t)&&a?{dulce:'d',fresco:'f',floral:'l',amaderado:'m'}[a]:0,e={...pid,no:no||pid.no};if(p)e.para=p;if(no)delete e.aroma;else if(a){e.aroma=a;if(e.no&&LET[e.no]==a)delete e.no}dados=[];nO=0;return recomienda(e,'rq2')}}
 return 0}
// ---------- servicio y charla ----------
const habla=(id,tit)=>{if(!hayP()&&!$('zona').querySelector('.ops')||tit)opciones(tit||'¿Qué buscás hoy?',OPI.slice(0,4).concat(OPI.slice(5,6)));di(id,'exd');return 1};
const conQR=id=>{const v=vistos;sel=hayP()?sel:null;verQR(false);vistos=v;di(id,'exd');return 1};
const CH=[['como (le va|les va|esta usted|amanecio|estas|te va|vas|andas|amaneciste|te encuentras|te sientes)|que mas (pues|de bueno)|todo bien|como va todo|que tal (estas|todo)','k-bien'],['cuantos anos|que edad|cuando naciste|tu edad','k-edad'],['de donde (eres|sos|vienes|venis)|donde (naciste|vives|vivis)|eres (de cali|caleno)','k-donde'],['(tienes|tenes|tienen) (novi[oa]|espos[oa]|hijos|pareja|mujer)|(eres|sos|estas) (casado|solter\\w*)','k-novia'],
 ['te (amo|quiero|adoro)|casate conmigo|dame un beso|un besito|eres mi amor','k-amo'],['(eres|sos|estas|que) (muy |tan |mas |todo |un )*(lind|bonit|hermos|guap|precios|bell|simpatic|chever|bacan|inteligent|tiern|genial|chistos|divertid)\\w*|me (gustas|encantas|caes bien)|que robot (tan|mas) (lind|bonit|chever|bacan)\\w*','k-lindo'],
 ['(eres|sos|estas|que) (robot )?(un |una |muy |tan |mas |todo )*(fe[oa]|bob[oa]|brut[oa]|tont[oa]|estupid[oa]|idiota|inutil|maluc[oa]|boba|gonorrea|malparid\\w*|aburrid[oa])|que robot (tan|mas) (fe|bob|brut|mal|tont)\\w*|no sirves|no servis|no sabes nada','k-feo'],
 ['dios (te|los|lo|la|me) (bendiga|bendice|guarde|pague)|bendiciones|gloria a dios','k-dios'],['feliz navidad|felices fiestas|merry christmas|feliz noche ?buena','k-navidad'],['feliz ano|prospero ano|happy new year','k-ano'],['estoy de cumplean\\w*|es mi cumplean\\w*|cumplo anos|hoy cumplo','k-cumple'],
 ['partido|futbol|quien gano|deportivo cali|la seleccion|el america de|mundial|de que equipo','k-futbol'],['me (escuchas?|oyes?|ois|entiendes?|entendes?)|estas? ahi|hola robot|alo |funcionas','k-oigo'],['que (puedes|podes|sabes) (hacer|decir)|que haces?|como (funcionas?|te uso|se usa esto)|para que sirves|que (te|le) puedo (preguntar|decir|pedir)|en que (me )?(puedes )?ayud\\w*|ayuda $','k-puedo'],
 ['(solo |solamente |estoy |estamos |nomas )+(mirando|viendo|pasando|curioseando|dando una vuelta)|mirando nada mas|nada mas mirando','k-mirar'],['(tienes|tenes) hambre|(que|ya) (comes|comiste)|almorzaste','k-comer'],['(eres|sos) (un |una )?(robot|real|persona|humano|de verdad|ia|inteligencia|maquina)','k-real'],['(usted|tu|vos|el robot) (es|eres|sos|seria) (un |una )?(hombre|mujer|nino|nina)|(eres|sos) (hombre|mujer|nino|nina)','k-real'],['perdon|disculp\\w*|lo siento','k-perdon'],['estoy (muy |tan )?(triste|aburrid[oa]|cansad[oa]|mal )','k-triste'],['cantame|canta |cantas |una cancion tuya|sabes cantar','k-cantar'],['^ ?no gracias|nada gracias|no quiero nada|nada $|^ no $','k-nada']];
function charlita(t){const cosa=hay(t,'perfum|fraganc|bolso|regal|precio|dulce|fresc|busco|quiero|necesito|locion|para (mi|un|una|el|ella) ')||conNombre(t)&&!hay(t,'feliz|te amo|bella|bello');
 if(/ (callate|silencio|ya callate|deja de hablar|no hables|pare de hablar|haga silencio|shh+|basta) /.test(t)){callar();charla=0;return 1}
 if(hay(t,'que hora (es|son|tienes|tenes)|me das la hora|la hora ')){const d=new Date();return habla('k-hora','Son las '+d.toLocaleTimeString('es-CO',{hour:'numeric',minute:'2-digit'}))}
 if(hay(t,'que (dia|fecha) (es|estamos)|a como estamos|a que fecha|en que fecha|que dia es')){const s=new Date().toLocaleDateString('es-CO',{weekday:'long',day:'numeric',month:'long'});return habla('k-fecha',s[0].toUpperCase()+s.slice(1))}
 const n=t.match(/ (?:me llamo|mi nombre es|yo soy) ([a-z]{3,14}) (?!(de|un|una|el|la) )/);if(n&&!cosa&&!/^(hombre|mujer|una|alergic\w*|gerente|cliente|nuev[oa]|muy|bien|feliz|mayorista)$/.test(n[1])){const x=crudo.match(new RegExp('(?:llamo|nombre es|soy)\\s+(\\S+)','i')),q=x?x[1].replace(/[^a-záéíóúñü]/gi,''):n[1];return habla('k-gusto','¡Mucho gusto, '+q[0].toUpperCase()+q.slice(1).toLowerCase()+'!')}
 if(hay(t,'(hablar|hablo|comunic\\w*|atien\\w*|atenci\\w*|ayud\\w*|llam\\w*) .{0,22}(persona|asesor|vendedor|human|alguien|encargad|duen)|una persona (real|de verdad)')||/^ (llamame |llama |quiero )?(a )?(un |una |la )?(asesora?|vendedora?) $/.test(t))return conQR('hablar');
 if(hay(t,'a que hora|hasta que hora|que horari|horario|estan abiert|abren |cierran|atienden (hoy|el|los|en)|domingos?|festivos?'))return conQR('horario');
 if(hay(t,'bano |banos |sanitario|parqueadero|donde parqueo'))return habla('bano');
 if(hay(t,'contratan|vacante|empleo|hoja de vida|busco trabajo|necesitan (personal|vendedor)|trabajar (con|aqui|aca|en)|estan buscando gente'))return conQR('empleo');
 if(hay(t,'(montar|poner|abrir|empezar|arrancar|tener|iniciar)( con)? (un |mi |una )?(propio )?(negocio|tienda|local|emprendimiento|perfumeria)|quiero vender')){mayorista();return 1}
 if(hay(t,'cuant[oa]s (perfumes|referencias|fragancias|aromas|marcas|productos|clases|variedades)')){catalogo();di('cuantos','ges');return 1}
 if(hay(t,'(el|la|lo|los) mas (car|costos|fin|exclusiv|lujos)\\w*')){const bo=est.que=='bolso'||esBolso0(t);catalogo('',CAT.filter(c=>c[4]==(bo?'bolso':'perfume')).sort((a,b)=>b[3]-a[3]).slice(0,24).map(c=>gem(c[0])),'De mayor a menor precio','encontre');di('mascaro','ges');return 1}
 if(!cosa||hay(t,'como estas')&&t.length<24)for(const[r,id]of CH)if(hay(t,r)||r.includes('^')&&new RegExp(r).test(t))return habla(id);
 return 0}
// ---------- nombres y productos ----------
const SAB=[['vainilla|vanilla','va(i)?nil'],['fresa|strawberr\\w*','straw|fresa|berry'],['coco','coco'],['chocolate','choco'],['durazno|peach','peach|durazno'],['mango','mango'],['cereza|cherry','cher|cereza'],['rosas?','rose|rosa'],['menta','mint|menta'],['frutos rojos|moras?','berry'],['escarch\\w*|brill\\w*','escarchado']];
function productos(t){
 if(hay(t,'splash|cremas?|mantequillas?')){const s=SAB.filter(a=>hay(t,a[0])),tipo=hay(t,'splash')?/splash/:hay(t,'mantequilla')?/mantequilla/:/crema|mantequilla/;if(s.length){const l=CAT.filter(c=>c[4]=='cuerpo'&&s.every(a=>new RegExp(a[1],'i').test(c[5]))).sort((a,b)=>tipo.test(b[5])-tipo.test(a[5])).map(c=>gem(c[0]));if(l.length){est={que:'perfume'};l.length<4?tarjetas(l,false,'Esto encontré'):catalogo('',l,'Encontré '+l.length,'encontre');di('encontre','ges');return 1}}}
 if(hay(t,'combos?')&&!hay(t,'para |reloj')&&!presupuesto(t)&&!conNombre(t.replace(/combos?|navid\w*/g,''))){catalogo('combo');return 1}
 // comparar dos: «cuál es mejor sauvage o aventus»
 const o=t.match(/ (?:mejor|entre|diferencia|comparad?o?|prefieres|preferis|escojo|llevo) (.+?) (?:o|y|con|u) (.+?) $/);if(o){const l=[o[1],o[2]].map(x=>{const b=buscar(' '+x+' ');return b[0]?b[1][0]:0}).filter(Boolean);if(l.length==2&&l[0]!=l[1]){est={que:'perfume'};tarjetas(l,false,'¿Cuál de los dos?');di('compara','ges');return 1}}
 if(hay(t,'(tenga|tengas?|con|huela|huele|olor|sepa|aroma) (a |el |la )?(vainilla|chocolate|coco|cafe|rosas?|canela|frutas|limon|madera|cuero|bebe|limpio|algodon)'))return 0;
 const[n,l]=buscar(t);if(!n||!l.length)return 0;const g=hay(t,'mujer|dama|ella|esposa|novia|mama')?'F':hay(t,'hombre|caballero|esposo|novio|papa|masculin\\w*')?'M':'';
 if(g&&l.length>1){const f=l.filter(k=>genero(k)==g),f2=f.length?f:l.filter(k=>genero(k)!=(g=='F'?'M':'F'));if(f2.length&&f2.length<l.length){est={que:'perfume'};f2.length<4?(tarjetas(f2,false,'Esto encontré'),di('encontre','ges')):catalogo('',f2,'Encontré '+f2.length,'encontre');return 1}}
 return 0}
// nombres como los oye el micrófono
const ARR=[[/ doscientos? doce (?!mil)| dos doce | dos cientos doce /,' 212 '],[/ (la )?(vida|vie|vi) (es|est|e) (bella|bela|bel|belle|vela|bele) /,' la vie est belle '],[/ (acua|aqua|agua|akua|aqcua) (di|de|the) (yio|gio|llo|yo|jio|gino|dio|chio|io) /,' acqua di gio '],[/ (escandalo|escandal|skandal|escandel) /,' scandal '],[/ (blu|blue|bluo|ble|bleu) (de|the|di) (chanel|shanel|channel|canel|chanell) /,' bleu de chanel '],[/ (odisi|odisea|odise|odissey|odisey|odicy) /,' odyssey '],[/ (santal|sandal) treinta y tres /,' santal 33 '],[/ (invicto|invictos) /,' invictus '],[/ (gud|gut|good) (guel|gel|gil|gerl|gril|guirl) /,' good girl '],[/ (yarah|llara|jara|giara) /,' yara '],[/ (creed|crid|krid) (aventu|abentus|aventura|aventos) | (abentus|aventu) /,' aventus '],[/ (faren|faran)(jait|heit|hait) /,' fahrenheit '],[/ (baccarat|bacarat|bacara|bakarat) /,' baccarat '],[/ (versache|bersace|versas) /,' versace '],[/ (lancon|lancom) /,' lancome '],[/ (ninas?|nenas?|bebe nina) /,' hija '],[/ (ninos?|nenes?) /,' hijo '],[/ adolescentes? | joven(citos?|citas?)? | muchach[oa]s? /,' hijo '],[/ farrear | farra | rumbear | parrandear | parranda | perrear | janguear /,' rumba '],[/ (me regalas?|me regala|regaleme|regalame|regalenme) /,' dame '],[/ (chiviad[oa]s?|chivead[oa]s?|chimb[oa]s?|falsos?|piratas?|copias?|trucho|bamba) /,' replica '],[/ (couch|coch|couche|coash) /,' coach '],[/ hand ?bags? | purses? /,' bag '],[/ fin de ano | ano nuevo | treinta y uno | treintaiuno /,' 31 ']];
window.pulir=s=>{let t=' '+s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim()+' ';for(const[r,v]of ARR)t=t.replace(r,v);return t};
const FAL=new Set('tienen tenes tienes tiene hay venden manejan busco buscando quiero necesito perfume perfumes locion colonia fragancia el la los las un una de del algo por favor hola buenas buenos dias tardes noches me da dame deme este ese para usted ustedes aca aqui disponible llamado llama que se y o con'.split(' '));
let crudo='';
const e0=entiende;window.entiende=s=>{let t=lim2(s);crudo=crudo||s;limpiaPid();EXTRA={};toque();if(t.trim()=='')return;
 // «que no sea tan caro», «que no sea dulce»
 const ba=/ (que )?(no|sin) (sea |sean |salga |este |es |muy |tan |demasiado )*(caro|cara|caros|costoso|costosa) | (no|sin) (tan|muy) caro /;if(ba.test(t)){EXTRA.barato=1;t=t.replace(ba,' ')}
 const nd=t.match(/ (?:que )?(?:no|nada|sin|tampoco)(?: (?:de|sea|sean|es|me|le|les|gusta|gustan|tan|muy|lo|los|algo|quiero|huela|ser|tener|a|demasiado|olores?|aromas?|perfumes?))* (dulces?|empalagosos?|frescos?|citricos?|florales|floral|flores|amaderados?|fuertes?) /);if(nd){const x=nd[1];EXTRA.no=/dulc|empal/.test(x)?'d':/fres|citr/.test(x)?'f':/flor/.test(x)?'l':'m';t=t.replace(nd[0],' ')}
 t=t.replace(/ cual (huele|es|sera|seria)( el)?( que)?( huele)? mas (rico|bueno|bacano|sabroso) /,' cual me recomiendas ');
 const pre=hay(t,'precio|cuanto|vale|valen|cuesta|cuestan|valor|a como');let raro=[];
 hablado=1;try{const listo=(()=>{try{
  if(charlita(pulir(crudo))||charlita(t))return 1;if(!EXTRA.no&&enPantalla(t))return 1;if(EXTRA.no&&hayP()&&pid.que){const e={...pid,...EXTRA};if(LET[EXTRA.no]==e.aroma)delete e.aroma;dados=[];return recomienda(e,'rq2')}
  if(productos(t))return 1;
  if(EXTRA.no&&!hay(t,'dulce|fresc|flor|mader|mujer|hombre|ella|mama|papa|espos|novi|herman|hij|dia|noche|para mi|bolso')){dados=[];return recomienda({...EXTRA},'rq2')}
  if(EXTRA.barato&&!hay(t,'mujer|hombre|ella|mama|papa|espos|novi|herman|hij|madre|padre|para |bolso|regal')){dados=[];return recomienda({...EXTRA},'barato')}
  // nombre que no está en el catálogo
  const w=t.trim().split(' ');raro=w.filter(x=>x.length>3&&!FAL.has(x)&&!conocida(x));
  if((raro.length&&!hay(t,'reloj|catalogo|truco|juego|para |pa |mujer|hombre|dulce|fresc|flor|mader|noche|dia |regal')&&!bolsos0(t)||/ (el|la) perfume del? (?!hombre|mujer|dama|moda|para)\w+ $/.test(t))&&hay(t,'el perfume|la perfume|tienen|tenes|tienes|tiene|venden|manejan|busco|hay ')&&!conNombre(t)&&!porSonido(t)&&!hay(t,'bolso|cartera')){sel=null;vistos=[];opciones('Ese no me aparece',[['Decime cómo huele','Y te busco uno parecido',()=>{est={que:'perfume'};s0()}],['Preguntar por WhatsApp','Una asesora te confirma',()=>{sel=null;verQR(false);di('hablar')}],['Ver el catálogo','Todo, con precio',()=>catalogo()]]);di('nohay','exd');return 1}
  return 0}catch(e){console.log('cerebro',String(e));window.malC=(window.malC||0)+1;return 0}})();if(listo)return;
  e0(t);
  if(raro.length&&hayP()&&vistos.length&&buscar(t)[0]==1&&hay(t,'tienen|tenes|tienes|tiene|venden|manejan|busco'))di('casi','ges');
  else if(pre&&hayP()&&sel&&vistos.length&&vistos.length<4&&precio(sel)&&!presupuesto(t)&&conNombre(t))decPrecio(sel)
 }finally{hablado=0;crudo=''}};
// el oído por sonido no se deja confundir por palabras corrientes («hace» no es «Craze»)
const ps0=porSonido;window.porSonido=t=>ps0(' '+t.trim().split(' ').filter(w=>!(window.comunEs&&comunEs(w))).join(' ')+' ');
window.crudoEs=s=>{crudo=s};
const bolsos0=t=>BMA.some(a=>hay(t,a[1]))||BTI.some(a=>hay(t,a[1]));window.bolsos0=bolsos0;
const conocida=x=>window.sabePalabra?sabePalabra(x):true;
window.alReposoC=()=>{pid={};dados=[]};
window.limpiaPid=()=>{pid={};dados=[];nO=0};window.recomienda=recomienda;window.dados0=l=>{dados=[...l]};window.PERF=PERF;
})();
