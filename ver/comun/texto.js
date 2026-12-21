// Texto y números: lo usan el robot, los guiones de voz y las pruebas. Sin pantalla.
(g=>{
const U='cero un dos tres cuatro cinco seis siete ocho nueve diez once doce trece catorce quince dieciséis diecisiete dieciocho diecinueve veinte veintiún veintidós veintitrés veinticuatro veinticinco veintiséis veintisiete veintiocho veintinueve'.split(' '),D=['','','','treinta','cuarenta','cincuenta','sesenta','setenta','ochenta','noventa'],C=['','ciento','doscientos','trescientos','cuatrocientos','quinientos','seiscientos','setecientos','ochocientos','novecientos'];
// n en letras, para decir antes de «mil» o de un nombre masculino; fem para nombres femeninos
const letras=(n,fem)=>{if(n>999)return(n<2000?'':letras(n/1000|0)+' ')+'mil'+(n%1000?' '+letras(n%1000,fem):'');let s=n<30?U[n]:n<100?D[n/10|0]+(n%10?' y '+U[n%10]:''):n==100?'cien':C[n/100|0]+(n%100?' '+letras(n%100,fem):'');if(fem&&n<100)s=s.replace(/veintiún$/,'veintiuna').replace(/\bun$/,'una');return s};
// 1250000 → «un millón doscientos cincuenta mil pesos»
const pesos=p=>{const m=p/1e6|0,r=Math.round(p%1e6/1e3);return(m?letras(m)+(m>1?' millones':' millón'):'')+(r?(m?' ':'')+(r==1?'':letras(r)+' ')+'mil pesos':' de pesos')};
const enLetra=n=>letras(n).replace(/veintiún$/,'veintiuno').replace(/\bun$/,'uno');
const norma=s=>String(s??'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/(\d)[.,](\d{3})\b/g,'$1$2').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const NUM={un:1,una:1,uno:1,dos:2,par:2,tres:3,cuatro:4,cinco:5,seis:6,siete:7,ocho:8,nueve:9,diez:10,once:11,doce:12,quince:15,veinte:20,treinta:30,cuarenta:40,cincuenta:50,sesenta:60,setenta:70,ochenta:80,noventa:90,cien:100};
// «treinta mil», «30 lucas», «treinta y cinco mil», «30000» → pesos
const dinero=t=>{let m=t.match(/\b(\d{2,3}) ?(?:mil|lucas|luquitas|k|barras)\b/);if(m)return m[1]*1e3;m=t.match(/\b(\d{4,7})\b/);if(m)return+m[1];m=t.match(/\b(veinte|treinta|cuarenta|cincuenta|sesenta|setenta|ochenta|noventa|cien|diez|quince)(?: y (un|dos|tres|cuatro|cinco|seis|siete|ocho|nueve))? (?:mil|lucas|luquitas|barras)\b/);return m?(NUM[m[1]]+(m[2]?NUM[m[2]]:0))*1e3:0};
// cómo suena: el micrófono escribe «lullada» o «sholado»; se comparan por sonido
const fon=w=>w.replace(/ph/g,'f').replace(/sh|ch/g,'s').replace(/[kgj]h/g,'k').replace(/h/g,'').replace(/qu|q|ck/g,'k').replace(/c(?=[eiy])/g,'s').replace(/[cj]/g,'k').replace(/z/g,'s').replace(/x/g,'ks').replace(/v/g,'b').replace(/w|gu(?=a)/g,'u').replace(/y|ll/g,'i').replace(/(.)\1+/g,'$1');
const lev=(a,b)=>{let p=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){const q=[i];for(let j=1;j<=b.length;j++)q[j]=Math.min(p[j]+1,q[j-1]+1,p[j-1]+(a[i-1]!=b[j-1]));p=q}return p[b.length]};
const hay=(t,r)=>new RegExp('\\b(?:'+r+')').test(t),entera=(t,r)=>new RegExp('\\b(?:'+r+')\\b').test(t);
const plata=n=>'$'+String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g,'.');
// puntaje de un tema: cada alternativa que aparece suma; las frases largas pesan más que una palabra suelta
const TZ=new Map(),trozos=k=>{if(TZ.has(k))return TZ.get(k);const L=[''];let n=0;for(const c of k){if(c=='(')n++;if(c==')')n--;if(c=='|'&&!n)L.push('');else L[L.length-1]+=c}TZ.set(k,L);return L};
const puntos=(k,t)=>{let s=0;for(const a of trozos(k)){const z=a.endsWith('.'),q=z?a.slice(0,-1):a;if(new RegExp('\\b'+q+(z?'\\b':'')).test(t))s+=.8+(q.split(' ').length-1)*1.1+Math.min(.5,q.length*.04)}return s};
Object.assign(g,{pesos,letras,enLetra,norma,NUM,dinero,fon,lev,hay,entera,plata,trozos,puntos});
})(globalThis);
