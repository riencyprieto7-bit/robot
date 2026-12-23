// Catálogo con fotos reales: servicios o productos por grupos, ficha, precio de ejemplo, «ayúdeme a escoger» y «quiero verlo de cerca».
// N.cosas=[{id,c:grupo,n,s,d,p?,k,h:'La limpieza',v,a:{atributo:frase},dat:[[valor,rótulo]],flujo,boton}] · foto en fotos/<negocio>/<id>.webp
{const N=window.NEG,CO=N.cosas,C=Object.fromEntries(CO.map(c=>[c.id,c])),CATS=N.cats;let act='',cat=CATS[0][0],pidiendo=0;
const foto=id=>`<img class=fo src="fotos/${N.id}/${id}.webp" alt="${E(C[id].n)}">`;CO.forEach(c=>{const i=new Image();i.src=`fotos/${N.id}/${c.id}.webp`});
const accion=c=>{const f=c.flujo||N.flujo;return[c.boton||N.boton,'',()=>f=='cerca'?cerca(c.id):CITA.empieza(f,{que:c.id})]};
const pinta=(id,t,L,chips,voz)=>{toque();ver(id,t,`${chips&&CATS.length>1?`<div id=chips>${CATS.map(c=>`<button data-c="${c[0]}" class="${c[0]==cat?'s':''}">${E(c[1])}</button>`).join('')}</div>`:''}<div id=tar class="n${L.length}">${L.map(c=>`<button data-c=${c.id}>${foto(c.id)}<div>${c.sena?`<i>${E(c.sena)}</i>`:''}<b>${E(c.n)}</b><span>${E(c.s||'')}</span>${c.p?`<em>${plata(c.p)}</em>`:''}</div></button>`).join('')}</div><div class=fila>${N.usos?`<button class=g id=ay>${vu('Ayudame a escoger','Ayúdeme a escoger')}</button>`:''}<button class=o id=vol>Volver</button></div>`,'cata');
 document.querySelectorAll('#chips button').forEach(b=>b.onclick=()=>{toque();tono([740],.05);lista(b.dataset.c)});document.querySelectorAll('#tar button').forEach(b=>b.onclick=()=>{tono([880],.04);cosa(b.dataset.c)});$('vol').onclick=()=>inicio(false);if(N.usos)$('ay').onclick=()=>escoge();
 OPS=[...L.map(c=>[c.n,'',()=>cosa(c.id)]),...(N.usos?[['Ayúdeme a escoger','',escoge]]:[])];di(voz,'exd')};
const lista=(c=cat,voz)=>{cat=c;const q=CATS.find(a=>a[0]==c);pinta('lista',q[2],CO.filter(x=>x.c==c),1,voz||'cat-'+c)};
const grupo=(t,ids,voz)=>pinta('grupo',t,ids.map(i=>C[i]),0,voz);
const cosa=(id,voz)=>{toque();const c=C[id];act=id;cat=c.c;const A=[accion(c),...(c.otros||[]).map(o=>[o[0],'',o[1]]),['Ver otros','',()=>lista(c.c)]];
 ver('cosa',c.n,`<div id=fic>${foto(id)}<div id=inf>${c.sena?`<i>${E(c.sena)}</i>`:''}<p>${E(c.d)}</p>${c.p?`<div id=pre><b>${plata(c.p)}</b><span>${E(N.prenota||'Precio de ejemplo')}</span></div>`:''}${c.dat?`<dl>${c.dat.map(f=>`<div><dd>${E(f[0])}</dd><dt>${E(f[1])}</dt></div>`).join('')}</dl>`:''}</div></div><div class=fila>${A.map((o,i)=>`<button data-i=${i} class=${i?'o':'g'}>${E(o[0])}</button>`).join('')}</div>`,'cata');ata(A,'.fila button');di(voz||'c-'+id,'exd')};
const escoge=()=>{toque();opciones('escoge',N.usosT||vu('¿Para qué lo necesitás?','¿Para qué lo necesita?'),N.usos.filter(u=>u.t).map(u=>[u.t,u.d,()=>usa(u)]),'cata');di('escoge','ges')};
const usa=u=>u.ids.length>1?grupo(u.r||u.t,u.ids,'u-'+u.id):cosa(u.ids[0],'u-'+u.id);
// avisa al panel que alguien quiere ver algo de cerca: se lo llevan ya
const cerca=async(id,ya)=>{if(!ya&&N.probar?.(id))return;if(pidiendo)return;pidiendo=1;toque();const c=C[id];try{const r=await mandar({tipo:N.cerca.tipo,campos:[[N.cerca.campo,c.n],['Dónde','Pantalla del robot']]});alegre();ver('enviada',N.cerca.t,`<div id=fic>${foto(id)}<div id=inf><p><b>${E(c.n)}</b></p><p>${E(N.cerca.d)}</p></div></div><div class=fila><button class=g id=vol>${vu('Seguir viendo','Seguir viendo')}</button></div>`,'cata');$('vol').onclick=()=>lista(c.c);OPS=[['Seguir viendo','',()=>lista(c.c)]];di('cerca');suelta('bri',12,400+MA,430)}catch(e){di('sinred','ges')}finally{pidiendo=0}};
// urgencias: el 123 en grande, y avisar a alguien del lugar. El robot no diagnostica
if(N.urg)N.urgencia={r:new RegExp('\\b(?:'+N.urg.k+')\\b'),hacer:()=>{toque();charla=0;ver('urgencia',N.urg.t,`<div id=urg><b>${E(N.urg.g||"123")}</b><p>${E(N.urg.d)}</p></div><div class=fila><button class=g id=avisa>Que venga alguien ya</button><button class=o id=vol>Volver</button></div>`,'cata');$('vol').onclick=()=>inicio(false);$('avisa').onclick=async()=>{$('avisa').disabled=true;try{await mandar({tipo:'URGENCIA en la pantalla',campos:[['Dónde','Pantalla del robot']]});dato('Ya avisé al equipo',N.urg.d);di('yaviene')}catch(e){di('sinred','ges')}};OPS=[['Que venga alguien ya','',()=>$('avisa').click()]];di('urgencia','pul')}};
const PAL=CO.flatMap(c=>trozos(c.k).map(a=>[new RegExp('\\b(?:'+a+')\\b','g'),c.id,a.length])).sort((a,b)=>b[2]-a[2]);
const cual=t=>{const H=[];for(const[r,id]of PAL){r.lastIndex=0;let m;while(m=r.exec(t)){const a=m.index,b=a+m[0].length;if(!m[0])break;if(!H.some(h=>a<h[1]&&b>h[0]))H.push([a,b,id])}}if(!H.length)for(const w of t.split(' '))if(w.length>5)for(const c of CO)if((c.suena||[]).some(s=>lev(fon(w),fon(s))<2))H.push([0,0,c.id]);return[...new Set(H.sort((a,b)=>a[0]-b[0]).map(h=>h[2]))]};
// paso «¿qué?» de las citas, con lo que haya en el catálogo
const paso=(voz,t,ids,campo)=>({campo,voz,t:()=>t,ops:()=>ids.map(i=>[C[i].n,C[i].s||'',i]),ver:v=>C[v].n,lee:t=>cual(t).find(i=>ids.includes(i))??null});
for(const f of Object.values(N.flujos||{}))if(f.que){f.propios={...f.propios,que:paso(...f.que)};f.ya=()=>pantalla=='cosa'&&f.que[2].includes(act)?{que:act}:{}}
window.MUESTRA={lista,grupo,cosa,escoge,cerca,cual,act:()=>act};N.sabe=t=>cual(t).length*1.4;const li=N.limpiar;N.limpiar=()=>{li&&li();if(!quieto)act='',cat=CATS[0][0]};
const at=N.atras;N.atras=t=>{if(['cosa','grupo'].includes(pantalla)){lista(cat);return true}return at?at(t):false};
const CT={cien:1,ciento:1,doscientos:2,trescientos:3,cuatrocientos:4,quinientos:5,seiscientos:6,setecientos:7,ochocientos:8,novecientos:9};
const millones=t=>{const c=t.match(new RegExp('\\b('+Object.keys(CT).join('|')+')(?: ('+Object.keys(NUM).join('|')+'))?(?: y (\\w+))? mil\\b'));if(c&&!/millon/.test(t))return(CT[c[1]]*100+(NUM[c[2]]||0)+(NUM[c[3]]||0))*1e3;const h=t.match(new RegExp('\\b('+Object.keys(CT).join('|')+')(?: ('+Object.keys(NUM).join('|')+'))?(?: y (\\w+))? (?:millones|palos|melones)\\b'));if(h)return(CT[h[1]]*100+(NUM[h[2]]||0)+(NUM[h[3]]||0))*1e6;const m=t.match(/\b(\d+|un|uno|dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez)(?: y (medio|media))? ?(?:millon(?:es)?|palos?|melon(?:es)?)\b(?: (\d{3}) ?mil)?/);return m?((/^\d/.test(m[1])?+m[1]:NUM[m[1]])+(m[2]?.5:0))*1e6+(m[3]?m[3]*1e3:0):dinero(t)};
(N.oye=N.oye||[]).push(t=>{for(const[r,f]of N.antes||[])if(new RegExp('\\b(?:'+r+')\\b').test(t)){typeof f=='string'?tema(f):f(t);return true}
 const L=cual(t),en=pantalla=='cosa'?act:'',id=L[0]||en,otro=id!=en;
 if(N.presu&&/\b(tengo|presupuesto|hasta|menos de|maximo|por|de)\b/.test(t)){const q=millones(t);if(q>=2e4){const V=CO.filter(c=>c.p&&c.p<=q&&(!L.length||L.includes(c.id)||c.c==C[L[0]].c)&&(!N.presuF||N.presuF(c,q,t))).sort((a,b)=>b.p-a.p).slice(0,6);V.length?grupo(`Hasta ${plata(q)}`,V.map(c=>c.id),'alcanza'):(lista(undefined,'noalcanza'));return true}}
 if(id&&N.cerca&&(C[id].flujo||N.flujo)=='cerca'&&new RegExp('\\b(?:'+N.cerca.k+')\\b').test(t)){cerca(id);return true}
 if(N.usos)for(const u of N.usos)if(u.pri&&new RegExp('\\b(?:'+u.k+')\\b').test(t)){usa(u);return true}
 if(L.length<2&&id&&/\b(cuanto (vale|es|esta|cuesta|sale)|que (vale|valen|cuesta|cuestan)|precio|valor|que costo|cotiz\w+)\b/.test(t)){otro?cosa(id,'pr-'+id):di('pr-'+id,'exd');return true}
 if(id)for(const[a,r]of N.atributos||[])if(C[id].a?.[a]&&new RegExp('\\b(?:'+r+')\\b').test(t)){otro?cosa(id,a+'-'+id):di(a+'-'+id,'exd');return true}
 if(L.length>1){grupo(vu('Mirá estos','Mire estos'),L.slice(0,6),'varios');return true}
 for(const c of CATS)if(c[4]&&!L.length&&new RegExp('\\b(?:'+c[4]+')\\b').test(t)){lista(c[0]);return true}
 if(N.usos)for(const u of N.usos)if(new RegExp('\\b(?:'+u.k+')\\b').test(t)&&!L.length){usa(u);return true}
 if(L.length){if(L[0]==en)di('c-'+en,'exd');else cosa(L[0]);return true}
 if(/\b(cuanto (vale|cuesta|sale)|precios?|tarifas?)\b/.test(t)&&!puntosTema(t)){lista(undefined,'cualprecio');return true}
 if(N.usos&&/\b(ayud\w* a (escoger|elegir|decidir)|cual me (recom(?:ie|e)nd\w*|conviene|sirve|queda|aconseja\w*|llevo)|recom(?:ie|e)nd\w*|no se (cual|que))\b/.test(t)||N.usos&&N.escogeK&&new RegExp('\\b(?:'+N.escogeK+')\\b').test(t)){escoge();return true}
 if(new RegExp('\\b(?:'+N.todo+')\\b').test(t)&&!puntosTema(t)){lista(CATS[0][0]);return true}return false});
// lo que está escrito en un botón de la pantalla va primero
const VACIO=new Set('el la los las un una de del al a en que y o por para con mi me se lo le es mas'.split(' '));
N.oye.unshift(t=>{if(window.CITA?.activo()||!OPS.length)return false;const w=t.split(' ').filter(a=>!VACIO.has(a));if(!w.length||w.length>5)return false;const o=OPS.find(o=>{const q=new Set(norma(o[0]).split(' '));return w.every(a=>q.has(a))});if(o){o[2]();return true}return false});
const puntosTema=t=>N.temas.some(T=>puntos(T.k,t)>=.8)}
