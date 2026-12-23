// Oído del presentador. OIDO.hay() → true|false · await OIDO.oye({seg,parcial,nivel,elige}) → {texto,otras}|{falla:'nada'|'permiso'|'sin'} · OIDO.para()
// Nunca oye mientras el robot habla: calla antes de abrir y, si el robot arranca a hablar, se cierra solo. En la app Android usa App.oir() y window.oidoApp; en la web, el reconocimiento del navegador.
// Avisos para pintar (si existe BUS): 'oido' {estado:'oye'|'parcial'|'fin', texto, nivel}. No promete que la voz se quede en el equipo: en Chrome puede pasar por el servicio del navegador.
(g=>{
const app=()=>g.App&&typeof g.App.oir=='function'?g.App:null,SR=()=>g.SpeechRecognition||g.webkitSpeechRecognition;
const habla=()=>{try{return typeof hablando!='undefined'&&!!hablando}catch(e){return false}},calla=()=>{try{typeof callar=='function'&&callar()}catch(e){}};
const dice=d=>{try{g.avisa?g.avisa('oido',d):g.BUS&&g.BUS.dispatchEvent(new CustomEvent('oido',{detail:d}))}catch(e){}};
// entre las formas en que se pudo escribir lo mismo, la que el cerebro entiende mejor
const mejor=L=>{const C=g.CEREBRO;if(!C||L.length<2)return L[0]||'';let m=-1,q=L[0];L.forEach((s,i)=>{const r=C.entiende(s),p=(r.oficio?r.seguro:0)+(r.dolor?r.seguroDolor:0)+(r.hora?.5:0)-i*.12;if(p>m+.01){m=p;q=s}});return q};
let act=null;
function hay(){const a=app();if(a)try{return!!a.puedeOir()}catch(e){return false}return!!SR()&&g.isSecureContext!==false}
function para(){if(act)act.corta()}
async function oye({seg=8,parcial,nivel,elige=mejor}={}){
 if(act){act.fin({falla:'nada'})}if(!hay())return{falla:'sin'};calla();
 return new Promise(ok=>{let r=null,texto='',otras=[],ult=0,listo=false,abierto=false,falla='nada',vig=0,t0=Date.now(),vivo=false;const arranca=()=>{if(!vivo){vivo=true;t0=ult=Date.now()}}; // vivo: ya hay permiso y el micrófono abrió
  const yo={fin(v){if(listo)return;listo=true;clearInterval(vig);clearTimeout(ab);if(g.oidoApp&&g.oidoApp.yo==yo)g.oidoApp=null;try{app()?abierto&&app().callar():r&&r.abort()}catch(e){}if(act==yo)act=null;dice({estado:'fin',texto:v.texto||''});ok(v)},
   acaba(){yo.fin(texto.trim()?{texto:texto.trim(),otras}:{falla})},
   corta(){try{app()?app().callar():r&&r.stop()}catch(e){}if(!abierto)return yo.fin({falla:'nada'});setTimeout(()=>yo.acaba(),1200)}};act=yo;
  const llega=L=>{arranca();L=L.map(s=>String(s||'').trim()).filter(Boolean);if(!L.length)return;const n=elige(L)||L[0];otras=L;if(n!=texto){ult=Date.now();texto=n;parcial&&parcial(n);dice({estado:'parcial',texto:n})}};
  // el robot deja de sonar antes de abrir el micrófono; si no, se oye a sí mismo
  const ab=setTimeout(()=>{if(listo)return;t0=ult=Date.now();abierto=true;const a=app();
   if(a){let rep=0,otra=0;const f=(tipo,v)=>{if(tipo=='texto')llega(String(v).split('\u001f'));else if(tipo=='nivel'){arranca();nivel&&nivel(+v);dice({estado:'nivel',nivel:+v})}
     else if(tipo=='error'){if(v=='red'&&rep<3&&Date.now()-t0<1500){rep++;otra=1}else falla=v=='not-allowed'||v=='permiso'?'permiso':v=='no-speech'?'nada':v=='red'||v=='network'?'sin':'nada'}
     else if(tipo=='fin'){if(otra){otra=0;setTimeout(()=>{if(!listo){t0=ult=Date.now();a.oir()}},400)}else yo.acaba()}};f.yo=yo;g.oidoApp=f;try{a.oir()}catch(e){yo.fin({falla:'sin'})}}
   else{try{r=new(SR())();r.lang='es-CO';r.interimResults=true;r.maxAlternatives=4;r.onstart=arranca;
     r.onresult=e=>{const R=[...e.results],n=Math.max(...R.map(x=>x.length)),L=[];for(let k=0;k<n;k++)L.push(R.map(x=>(x[k]||x[0]).transcript).join(' '));llega(L)};
     r.onerror=e=>{falla=e.error=='not-allowed'?'permiso':e.error=='no-speech'||e.error=='aborted'?'nada':'sin'};r.onend=()=>yo.acaba();r.start()}catch(e){return yo.fin({falla:'sin'})}}
   dice({estado:'oye',texto:''});
   vig=setInterval(()=>{const y=Date.now();if(habla())return yo.fin({falla:'nada'});if(texto?y-ult>1900||y-t0>Math.max(seg,14)*1e3:y-t0>(vivo?seg:Math.max(seg,25))*1e3){clearInterval(vig);yo.corta()}},120)},420)})}
g.OIDO={hay,oye,para,get oyendo(){return!!act}};
})(globalThis);
