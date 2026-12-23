// Sonidos cortos del presentador, hechos en el momento (sin archivos ni licencias). Callan solos si el sonido no se ha encendido.
//   SUENA.ficha(fuerza) golpe seco, máximo 12 por segundo · .traje() dos notas que suben · .aprendi() tres notas · .nose() una nota baja, sin tono de error
//   SUENA.musica(si)    fondo muy bajito de notas sueltas; baja a cero mientras el robot habla u oye
const SUENA=(()=>{
let ult=0,golpeB=null,mus=null,sale=null;const hay=()=>typeof ctx!='undefined'&&ctx&&ctx.state=='running'&&mesa;
function golpe(){if(golpeB)return golpeB;const r=ctx.sampleRate,n=r*.05|0,b=ctx.createBuffer(1,n,r),d=b.getChannelData(0);let y=0;for(let i=0;i<n;i++){const t=i/r;y+=((Math.random()*2-1)-y)*.42;d[i]=(y*Math.exp(-t*190)*.9+Math.sin(6.2832*(210-900*t)*t)*Math.exp(-t*95)*.55)*Math.min(1,i/12)}return golpeB=b}
function ficha(f=.5){if(!hay())return;const t=ctx.currentTime;if(t-ult<1/12)return;ult=t;const s=ctx.createBufferSource(),q=ctx.createGain();s.buffer=golpe();s.playbackRate.value=.88+Math.random()*.3;q.gain.value=.16+.2*Math.min(1,f);s.connect(q);q.connect(mesa.efe);s.start()}
const nota=(f,t,d,v,sal,tipo='triangle')=>{const o=ctx.createOscillator(),q=ctx.createGain();o.type=tipo;o.frequency.value=f;q.gain.setValueAtTime(0,t);q.gain.linearRampToValueAtTime(v,t+.012);q.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(q);q.connect(sal);o.start(t);o.stop(t+d+.05)};
// fondo: marimba suave en re pentatónica sobre cuatro acordes; se programa de a un compás
const AC=[[146.83,[293.66,369.99,440,587.33]],[123.47,[246.94,293.66,369.99,493.88]],[98,[246.94,293.66,392,493.88]],[110,[277.18,329.63,440,554.37]]];
function toca(){if(!mus)return;const q=hay()?ctx.currentTime:0;if(q){const calla=(typeof hablando!='undefined'&&hablando)||(typeof oyendo!='undefined'&&oyendo);sale.gain.setTargetAtTime(calla?0:.05,q,calla?.08:.7);
  while(mus.t<q+.6){if(mus.t<q)mus.t=q+.05;const[b,n]=AC[(mus.c>>3)%4],p=mus.c%8;if(p==0)nota(b,mus.t,2.6,.5,sale,'sine');if([0,3,4,6].includes(p)||Math.random()<.22)nota(n[(mus.c*5+(p>>1))%4]*(Math.random()<.18?2:1),mus.t,.9,.3+Math.random()*.12,sale);mus.t+=.34;mus.c++}}}
function musica(si){if(!si){if(mus){clearInterval(mus.r);mus=null;if(sale&&ctx)sale.gain.setTargetAtTime(0,ctx.currentTime,.25)}return}if(mus||typeof ctx=='undefined'||!ctx||!mesa)return;if(!sale){sale=ctx.createGain();sale.gain.value=0;const f=ctx.createBiquadFilter();f.type='lowpass';f.frequency.value=1500;sale.connect(f);f.connect(mesa.sal)}mus={t:ctx.currentTime+.1,c:0};mus.r=setInterval(toca,120)}
const t0=(n,v)=>{if(typeof tono=='function')tono(n,v)};
return{ficha,traje:()=>t0([523.25,783.99],.1),aprendi:()=>t0([523.25,659.25,880],.11),nose:()=>t0([233.08],.1),musica}})();
