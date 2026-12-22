// Motor del robot (copia del de robots-paradisse, 20-dic): capas 3D, cara, luces, brazos y voz. Lo usan todas las demos.
const $=i=>document.getElementById(i);
const esp=t=>new Promise(r=>setTimeout(r,t)),lerp=(a,b,k)=>a+(b-a)*k,lim=(v,a,b)=>Math.max(a,Math.min(b,v)),suave=k=>k*k*(3-2*k),nn=n=>String(n).padStart(2,'0');
const E=s=>String(s??'').replace(/[&<>"]/g,c=>'&#'+c.charCodeAt()+';');
const lienzo=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const cv=$('robot'),x=cv.getContext('2d'),MA=160,AN=930+MA,G=lienzo(AN/2,540),g=G.getContext('2d'),B=lienzo(88,90),b=B.getContext('2d'),F=lienzo(600,420),f=F.getContext('2d'),I={};
const REJ=lienzo(600,420);{const r=REJ.getContext('2d');r.fillStyle='rgba(0,0,0,.13)';for(let i=0;i<420;i+=6)r.fillRect(0,i,600,1.6)}
const COL=window.COLORES||{n:[255,178,30],a:[255,120,10],b:[52,226,120]};
let modo='n',col=[...COL.n],enc=0,encT=1,giro=0,giroT=0,incl=0,feliz=0,felizT=0,ceja=0,voz=0,hablando=false,parp=-9,sig=2,ant=0;
let ctx,an,buf,mesa,compas=0,musT=0,baile=0,baileT=0,vaiv=0,libre=0,golpe=0,mov=null,movT=0,hom=0,resp=0;
const GS={...R.gestos};if(R.cajas.sal21)GS.sal=['der',22,0];
const BR={izq:{n:'exi',q:null,k:0,w:0,f:0},der:{n:'exd',q:null,k:0,w:0,f:0}};
const CHARLA=[['exi','exd'],[0,'exd'],['exi',0],['exi','exd'],['exi',0]];let turnoC=0;
const SALUDO=GS.sal?'sal':'hol';
function brazos(i,d,seg=0){BR.izq.q=GS[i]&&GS[i][0]=='izq'?i:null;BR.der.q=GS[d]&&GS[d][0]=='der'?d:null;libre=performance.now()/1000+seg}
function senalar(n,seg=2){const a=GS[n]&&GS[n][0];brazos(a=='izq'?n:0,a=='der'?n:0,seg)}
function brazo(a,dt){const o=BR[a],[,su,va]=GS[o.n];
 if(o.q===o.n){o.k=Math.min(1,o.k+dt/(o.n=='sal'?.7:mov?.8:.46));if(o.k==1&&va){o.f+=dt*(mov?.75:o.n=='hol'?2.6:.4+voz*1.9+baile*.8);const w=1-Math.abs(o.f%2-1);o.w+=((mov?suave(w):w)-o.w)*(1-Math.exp(-dt*15))}}
 else if(o.w>.04)o.w=Math.max(0,o.w-dt*5);else if(o.k>0)o.k=Math.max(0,o.k-dt/(mov?.7:.36));else if(o.q){o.n=o.q;o.k=o.w=o.f=0}
 const[,s2,v2]=GS[o.n],c=o.k<1?Math.round(suave(o.k)*(s2-1)):s2-1+Math.round(o.w*v2);return o.n+nn(c)}
function color(m){modo=COL[m]?m:'n'}
function pon(c,n,e,a=1){const i=I[n],q=R.cajas[n];if(!i||a<=0)return;c.globalAlpha=a;c.drawImage(i,q[0]*e,q[1]*e,q[2]*e,q[3]*e)}
// ---------- presencia: mira a la persona, se acerca, escucha y reacciona si lo tocan ----------
let ojX=0,ojY=0,ojXT=0,ojYT=0,miraT=0,sacT=0,cerca=0,cercaT=0,oyendo=0,oyeK=0,ocioT=0;
function mira(u,v=0,seg=1.6){ojXT=lim(u,-1,1);ojYT=lim(v,-1,1);miraT=performance.now()/1000+seg;giroT=ojXT>0?ojXT*17:ojXT*6}
// punto de la pantalla → punto del dibujo del robot, aunque la pantalla esté girada
const gorK=()=>window.ALTO||1; // con gorro se encoge un poquito, para que la punta no se corte arriba
function enRobot(e){const q=cv.getBoundingClientRect(),a=(e.clientX-q.left)/q.width,c=(e.clientY-q.top)/q.height,[u,v]={0:[a,c],90:[c,1-a],180:[1-a,1-c],270:[1-c,a]}[GIRO];const k=gorK();return[400+(u*AN-MA-400)/k,1080+(v*1080-1080)/k]}
function parte(e){const[px,py]=enRobot(e),dx=Math.abs(px-400);return py<90||py>1080?'':py<460?(dx<215?'cabeza':''):dx<165?(py<960?'pecho':''):dx<400&&py<1060?'mano':''}
document.addEventListener('pointerdown',e=>{if(mov)return;const[px,py]=enRobot(e);mira((px-400)/480,(py-300)/620,2.2);if(!e.target.closest('button,input,a,.p,#cat')){const z=parte(e);if(z&&window.alTocar)alTocar(z,e)}});
document.addEventListener('pointermove',e=>{if(mov)return;const[px,py]=enRobot(e);mira((px-400)/480,(py-300)/620,1.4)});
// ---------- actuación: caras, partículas y gestos con intención ----------
let gO='',gT=0,asT=-9,PAR=[],bocaT=0;const hoy0=()=>performance.now()/1000,gesta=(n,s=1.3)=>{gO=n;gT=hoy0()+s};
const corazon=(c,x0,y0,r)=>{c.beginPath();c.moveTo(x0,y0+r*.9);c.bezierCurveTo(x0-r*1.5,y0-r*.1,x0-r*.8,y0-r*1.1,x0,y0-r*.35);c.bezierCurveTo(x0+r*.8,y0-r*1.1,x0+r*1.5,y0-r*.1,x0,y0+r*.9);c.fill()};
const NUBE=lienzo(64,64);{const n=NUBE.getContext('2d'),d=n.createRadialGradient(32,32,0,32,32,32);d.addColorStop(0,'rgba(255,214,200,.55)');d.addColorStop(.5,'rgba(255,190,175,.2)');d.addColorStop(1,'rgba(255,180,165,0)');n.fillStyle=d;n.fillRect(0,0,64,64)}
function suelta(t,n,x0,y0){for(let i=0;i<n;i++){const r=Math.random,a=t=='nube'?Math.PI+(r()-.5)*.75-.12:-Math.PI/2+(r()-.5)*(t=='cor'?1.5:6.28),v=t=='nube'?150+r()*330:t=='cor'?70+r()*120:40+r()*120;PAR.push({t,x:x0+(t=='bri'?(r()-.5)*620:t=='cor'?(r()-.5)*170:0),y:y0+(t=='bri'?(r()-.5)*520:0),vx:Math.cos(a)*v,vy:Math.sin(a)*v,v:0,d:t=='nube'?.9+r()*.9:1.3+r()*.9,r:t=='nube'?16+r()*26:t=='cor'?11+r()*15:7+r()*12,e:r()*.35*(t!='nube')})}if(PAR.length>190)PAR.splice(0,PAR.length-190)}
function particulas(dt){if(!PAR.length)return;const gk=gorK();x.setTransform(gk,0,0,gk,(400+MA)*(1-gk),1080*(1-gk));PAR=PAR.filter(p=>{if(p.e>0){p.e-=dt;return true}p.v+=dt;if(p.v>p.d)return false;const k=p.v/p.d,a=Math.min(1,k*8)*(1-k);p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.t=='nube'){p.vx*=1-dt*2.1;p.vy=p.vy*(1-dt*2)-9*dt;const r=p.r*(1+k*2.6);x.globalCompositeOperation='lighter';x.globalAlpha=a*.24;x.drawImage(NUBE,p.x-r,p.y-r,r*2,r*2)}
 else{x.globalCompositeOperation='source-over';x.globalAlpha=Math.min(1,a*1.5);x.fillStyle=p.t=='cor'?'#FF8E86':'#FFDDB0';if(p.t=='cor')corazon(x,p.x+Math.sin(p.v*4+p.r)*9,p.y,p.r);else{p.vx*=1-dt*2;p.vy*=1-dt*2;const r=p.r*Math.sin(k*Math.PI);x.beginPath();for(let i=0;i<8;i++){const q=i*Math.PI/4,z=i%2?r*.2:r;x.lineTo(p.x+Math.cos(q)*z,p.y+Math.sin(q)*z)}x.fill()}}return true});x.globalAlpha=1;x.globalCompositeOperation='source-over'}
const pecho=()=>[400+MA,690];
function psst(){if(!ctx)return;const n=ctx.sampleRate*.26|0,b=ctx.createBuffer(1,n,ctx.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.min(1,i/500)*(1-i/n)**1.6;const s=ctx.createBufferSource(),f=ctx.createBiquadFilter(),q=ctx.createGain();f.type='highpass';f.frequency.value=3600;q.gain.value=.16;s.buffer=b;s.connect(f);f.connect(q);q.connect(mesa.efe);s.start()}
const enSeg=(s,f)=>{const y=turno;setTimeout(()=>{if(y==turno)f()},s*1000)};
const ACTOS={huele(){senalar('oli',2.5);enSeg(.45,()=>gesta('cierra',2));giroT=2},dato(){senalar('ded',2.6);gesta('sorpresa',1);giroT=9},ama(){gesta('amor',2.2);suelta('cor',12,...pecho())},guino(){gesta('guino',.9)},sorpresa(){gesta('sorpresa',1.1);suelta('bri',10,400+MA,420)},asiente(){asT=hoy0()},brilla(){suelta('bri',18,400+MA,480);gesta('guino',.9)},
 rocia(){senalar('fra',3.8);giroT=9;for(const s of[.95,1.6])enSeg(s,()=>{if(!R.boq||BR.izq.n!='fra')return;psst();const p=R.boq[11];suelta('nube',34,p[0]+MA,p[1]);gesta('cierra',1)});enSeg(2.5,()=>suelta('bri',10,400+MA,480))},
 muestra(){senalar('fra',2.8);giroT=14;enSeg(.9,()=>gesta('guino',.8))}};
const actua=(...l)=>l.forEach(n=>ACTOS[n]&&ACTOS[n]());
// ---------- cara viva: ojos con iris y pupila, párpados, cejas, mejillas y boca que sigue la voz. Cada rasgo es un resorte, así nada salta de golpe ----------
// pa: párpado de arriba · pb: de abajo (sube al sonreír) · in: inclinación (+ tierno, - decidido) · ce: alto de cejas · ci: inclinación de cejas · ca: una ceja más que la otra
// pu: tamaño de la pupila · so: sonrisa · an: ancho de boca · ab: boca abierta · la: boca de medio lado · ru: rubor · es: tamaño del ojo · ti: cabeza ladeada
const REPOSO={pa:.13,pb:.1,in:0,ce:0,ci:0,ca:0,pu:1,so:.62,an:1,ab:0,la:0,ru:.16,es:1,ti:0},EMO={
 calma:{},habla:{so:.6,pb:.13,ce:.12},
 alegre:{pb:.3,so:1,ce:.45,an:1.16,ru:.5,pu:1.1,ab:.1},
 risa:{pb:.8,pa:0,so:1.1,ce:.7,an:1.22,ab:.42,ru:.75},
 sorpresa:{pa:-.02,pb:-.02,ce:1.15,pu:.92,es:1.1,so:.2,an:.62,ab:.5},
 curioso:{ce:.35,ca:.75,pu:1.1,so:.55,ti:.07,pa:.03,la:.15},
 piensa:{pa:.2,ce:.25,ca:.65,so:.05,an:.66,la:-.5,ti:-.055,pu:.92},
 escucha:{es:1.07,pu:1.24,ce:.42,so:.5,pb:.08,ti:.05,ru:.25},
 tierno:{in:.3,ci:.75,ce:.4,pu:1.34,so:.68,pb:.17,ru:.65,ti:.06,es:1.04},
 empatia:{in:.28,ci:.8,ce:.15,so:.2,pa:.13,ti:.065,pu:1.12},
 picaro:{pa:.25,pb:.2,ca:.95,ce:.15,so:.75,la:.75,ru:.3,ti:-.045},
 seguro:{pa:.17,pb:.17,ci:-.35,in:-.12,so:.72,la:.3,ce:.05},
 deleite:{pa:.97,pb:.1,ce:.5,ci:.3,so:.85,ru:.6,ti:.03},
 amor:{pb:.04,ce:.55,ci:.35,so:1,ru:1,an:1.1},
 animo:{pb:.2,ce:.55,ci:-.3,so:1.05,ab:.28,an:1.15,ru:.3,pu:1.05},
 ojo:{pa:0,ce:.75,ca:.3,pu:1,es:1.07,so:.6}};
const VE={sorpresa:'sorpresa',amor:'amor',cierra:'deleite',guino:'picaro'},KR=Object.keys(REPOSO),RS={...REPOSO},RV={};KR.forEach(k=>RV[k]=0);
let emo='',emoT=0,humor='calma',humT=0,bocA=0,bocW=0,bocO=0,vozL=0,golV=0,golT=0,iniP=-9,dobleP=0,fijX=0,fijY=0,fijT=0,cabEmo=0,lasE='',ojQX=0,ojQY=0;
// lo que siente según lo que está diciendo en esta frase
const SIENTE=[[/secreto|sabías|mentiras|amigo secreto|shh|cosquillas/i,'picaro'],[/enamor|amor|mamá|novia|cariño|gracias|corazón|te mereces|te merecés|mucho gusto|es dios|mi creador/i,'tierno'],[/te entiendo|caro|lo pienso|lo voy a pensar|perdón|no te entendí|no tengo|duele|me quedé|tranquilo/i,'empatia'],[/huele|olé|oliendo|aroma|vainilla|canela|dulce|floral|respir/i,'deleite'],[/\bojo\b|atención|mirá ve|miren|locura|increíble|sabés por qué|\bepa\b|\buy\b|\bey, vos/i,'ojo'],[/perfecto|te recomiendo|va con vos|el que más|clave|precio|por mayor|garantía|respaldo|se pide|seguimiento|\bmeta\b/i,'seguro'],[/bienvenid|hola|buen[oa]s|vení|entr[áe]n?\b|pasen|sigan|feliz|eso!|\blisto\b|bacan|muy bien|muy buen/i,'alegre'],[/vender|hágale|\barrib|\bvamos\b|con fuerza|revancha|salto|vuelta|baile|bailar|ya!|feria|rumba/i,'animo']];
function sentir(q){let e='';for(const[r,n]of SIENTE)if(r.test(q)){e=n;break}if(!e||/\?/.test(q)&&!['tierno','picaro','empatia'].includes(e))e=/\?/.test(q)?'curioso':/!/.test(q)?'alegre':e||'habla';if(e==lasE&&e!='habla'&&Math.random()<.35)e='habla';lasE=e;emo=e;emoT=hoy0()+Math.max(1.5,q.length/13);if(Math.random()<.3&&hoy0()-iniP>1.2)sig=0;golV=Math.max(golV,.55);
 if(e=='deleite'){emoT=hoy0()+Math.min(1.5,q.length/13);setTimeout(()=>{if(emo=='deleite'){emo='alegre';emoT=hoy0()+1.6}},1250)}}
const parpado=t=>{const q=t-iniP;return q<0||q>.27?0:q<.075?suave(q/.075):q<.105?1:1-suave((q-.105)/.165)};
function sienteYa(t){const g=t<gT?gO:'';if(mov)return mov=='fin'||mov=='saluda'?'alegre':mov=='marcha'||mov=='brazos'||mov=='lados'?'animo':'calma';if(g)return VE[g]||(EMO[g]?g:'calma');if(window.pensando0&&pensando0())return'piensa';if(oyendo)return'escucha';if(window.jugando&&trVivoYa())return'risa';if(hablando&&t<emoT)return emo;if(felizT>.5)return baileT>.8?'risa':'alegre';if(hablando)return'habla';if(baileT>.5)return'animo';return humor}
const trVivoYa=()=>tv0().classList.contains('truco'),tv0=()=>document.getElementById('tv');
function vive(dt,t,fr){// humor mientras espera: no se queda como una estatua
 if(t>humT){const l=humor=='calma'?['curioso','alegre','calma','tierno','picaro','calma','alegre']:['calma'];humor=l[Math.random()*l.length|0];humT=t+(humor=='calma'?2.6+Math.random()*3:1.5+Math.random()*1.3)}
 // parpadeo: rápido al cerrar, lento al abrir, a veces doble, y al mover mucho la mirada
 const salto=Math.hypot(ojXT-ojQX,ojYT-ojQY);if(salto>.55&&Math.random()<.75)sig=Math.min(sig,t+.03);ojQX=ojXT;ojQY=ojYT;
 if(t>sig&&t-iniP>.3){iniP=t;sig=dobleP?t+2.4+Math.random()*3.4:Math.random()<.2?(dobleP=1,t+.34):t+(oyendo?3.4:2.1)+Math.random()*3.6;if(sig>t+1)dobleP=0}
 // ojo humano: nunca quieto del todo; mira a un ojo, al otro y a la boca
 if(t>fijT){fijT=t+.28+Math.random()*.75;const p=[[-.075,-.03],[.075,-.03],[0,.085],[0,0]][Math.random()*4|0];fijX=p[0]+(Math.random()-.5)*.03;fijY=p[1]}
 // énfasis: cuando la voz pega, levanta las cejas y asiente
 vozL+=(voz-vozL)*(1-Math.exp(-dt*3));if(hablando&&voz-vozL>.15&&t-golT>.62){golT=t;golV=1}golV*=Math.exp(-dt*5.2);
 const e=sienteYa(t),M={...REPOSO,...EMO[e]};let T={...M};if(hablando){T.ab*=.2;T.ce+=golV*.55}T.ti*=mov?0:1;if(e=='calma'||e=='habla')T.ce+=Math.sin(t*.8)*.06;
 const n=Math.max(1,Math.ceil(dt/.016)),h=dt/n;for(let i=0;i<n;i++)for(const k of KR){RV[k]+=((T[k]-RS[k])*(k=='ru'||k=='ti'?40:210)-RV[k]*(k=='ru'||k=='ti'?11:19))*h;RS[k]+=RV[k]*h}
 cabEmo=RS.ti;
 // boca: abre con las vocales, se estira con «e, i» y se redondea con «o, u»
 let A=0,W=0;if(fr&&hablando){const s=(a,b)=>{let q=0;for(let i=a;i<b;i++)q+=fr[i];return q/(b-a)/255},g=s(2,9),m=s(9,17),a=s(17,34);A=lim((g*.95+m*.6-.5)*1.25,0,1)*lim(.5+(voz-vozL)*4.5,.06,1)*lim(voz*2.4,0,1);W=lim((a-m*.82)*3.2+.1,-1,1)*Math.min(1,voz*3)}
 bocA+=(A-bocA)*(1-Math.exp(-dt*(A>bocA?34:20)));bocW+=(W-bocW)*(1-Math.exp(-dt*15))}
const mez=(a,b,k)=>a.map((v,i)=>Math.round(lerp(v,b[i],k))),rg=(c,a=1)=>`rgba(${c[0]},${c[1]},${c[2]},${a})`;
function contorno(u,pa,pb,w,h){// el ojo es un óvalo suave recortado por los dos párpados
 const P=[],N=22,S=RS.in*u,al=2*h-2*h*pa-2*h*pb*1;const raya=()=>{const g=Math.max(0,al)*.4;P.length=0;for(let i=0;i<=N;i++){const x1=Math.sin((-1+2*i/N)*Math.PI/2),m=h*.06+h*.3*(1-x1*x1);P.push([x1*w*.96,m-1.4-g*(1-x1*x1),m+1.4])}return P};if(al<h*.3)return raya();for(let i=0;i<=N;i++){const a=-1+2*i/N,x1=Math.sin(a*Math.PI/2),q=Math.pow(Math.max(0,1-Math.pow(Math.abs(x1),2.5)),1/2.5),ar=-h+2*h*pa+S*x1*h*.5+x1*x1*h*.34*lim(pa*3,0,1),ab=h-2*h*pb*(1-.62*x1*x1);let y1=Math.max(-q*h,ar),y2=Math.min(q*h,ab);if(y2-y1>1.5)P.push([x1*w,y1,y2])}return P.length<5?raya():P}
function traza(P){f.beginPath();P.forEach((p,i)=>i?f.lineTo(p[0],p[1]):f.moveTo(p[0],p[1]));for(let i=P.length;i--;)f.lineTo(P[i][0],P[i][2]);f.closePath()}
function ojo(u,t,ab,gx,gy,C){const g=t<gT?gO:'',cie=g=='guino'&&u>0,k=parpado(t),w=37*RS.es*(1+k*.07),h=42*RS.es*(1+golV*.02),cx=150+u*63+gx*9,cy=92+gy*5+k*2;
 let pa=lim(RS.pa,-.1,1),pb=lim(RS.pb,-.1,1);if(cie){pa=0;pb=.8}pa=lerp(pa,Math.max(pa,.66),k);pb=lerp(pb,Math.max(pb,.36),k);pa=lerp(1,pa,ab);
 f.save();f.translate(cx,cy);
 if(g=='amor'&&k<.5){const r=36+Math.max(0,Math.sin(t*7))**3*6;f.fillStyle=rg(mez(C,[255,96,110],.6));corazon(f,0,2,r);f.fillStyle='rgba(255,255,255,.92)';f.beginPath();f.ellipse(-r*.5,-r*.38,r*.2,r*.14,-.6,0,7);f.fill();f.restore()}
 else{const P=contorno(u,pa,pb,w,h),me=P[P.length>>1],al=me[2]-me[1],vis=lim((al/h-.42)*2.6,0,1),d=f.createLinearGradient(0,-h,0,h);d.addColorStop(0,rg(mez(C,[255,255,255],.5)));d.addColorStop(.5,rg(mez(C,[255,255,255],.22)));d.addColorStop(1,rg(C));
  f.lineJoin=f.lineCap='round';f.fillStyle=f.strokeStyle=d;f.lineWidth=5.5;traza(P);f.fill();f.stroke();
  if(vis>.02){f.save();traza(P);f.clip();f.globalAlpha=vis*f.globalAlpha;const X=gx*15,Y=gy*13+1,ri=30.5*RS.es,rp=17.5*RS.pu*RS.es,osc=[C[0]*.2|0,C[1]*.12|0,C[2]*.14|0],q=f.createLinearGradient(0,Y-ri,0,Y+ri);q.addColorStop(0,rg(osc));q.addColorStop(.42,rg(mez(C,osc,.55)));q.addColorStop(.78,rg(mez(C,osc,.08)));q.addColorStop(1,rg(mez(C,[255,255,255],.55)));
   f.fillStyle=q;f.beginPath();f.arc(X,Y,ri,0,7);f.fill();
   f.strokeStyle=rg(osc,.9);f.lineWidth=2.6;f.beginPath();f.arc(X,Y,ri,0,7);f.stroke();
   // lente: arcos de luz que giran despacio dentro del iris (más rápido cuando piensa u oye)
   f.strokeStyle=rg(mez(C,[255,255,255],.45),.85);f.lineWidth=1.8;f.lineCap='butt';const v=t*(.5+oyeK*1.6+(lasE=='piensa'?1:0));for(let i=0;i<3;i++){f.beginPath();f.arc(X,Y,ri-5,v+i*2.09,v+i*2.09+1.1);f.stroke()}
   f.fillStyle='#0b0403';f.beginPath();f.arc(X+gx*2,Y+gy*2,rp,0,7);f.fill();
   const z=f.createRadialGradient(X,Y+rp*.75,0,X,Y+rp*.75,rp);z.addColorStop(0,rg(C,.4));z.addColorStop(1,rg(C,0));f.fillStyle=z;f.beginPath();f.arc(X+gx*2,Y+gy*2,rp,0,7);f.fill();
   f.fillStyle='#fff';f.beginPath();f.ellipse(X*.82-rp*.42,Y*.82-rp*.5,rp*.36,rp*.42,0,0,7);f.fill();f.globalAlpha*=.75;f.beginPath();f.arc(X*.82+rp*.5,Y*.82+rp*.42,rp*.17,0,7);f.fill();f.restore()}
  f.restore()}
 // ceja
 const sb=RS.ce*9+(u>0?RS.ca*8:-RS.ca*3.5)-(cie?7:0)-k*1.6,by=lim(cy-h-12-sb,9,70),an=u*RS.ci*.34+(u>0?-RS.ca*.12:0),A0=f.globalAlpha;f.save();f.translate(cx+u*2,by);f.rotate(an);f.globalAlpha=A0*lim(.62+RS.ce*.2,.45,.95);f.strokeStyle=rg(mez(C,[255,255,255],.3));f.lineWidth=7;f.lineCap='round';f.beginPath();f.moveTo(-24,4);f.quadraticCurveTo(0,-6-RS.ce*2,24,4);f.stroke();f.restore()}
function boca(t,C){const A=lim(Math.max(RS.ab*(hablando?.35:1),bocA),0,1),re=lim(Math.max(-bocW,hablando?0:(.82-RS.an)*5*lim(RS.ab*3,0,1)),0,1),w=32*RS.an*(1+lim(bocW,0,1)*.26-re*.4)*(1-.1*A),s=RS.so,cx=150+RS.la*7,y=167-s*2,ci=-s*11*(1-.35*A),la=RS.la*4.5,ar=s*8*(1-A*.7)-A*4,h=A*30*(1-re*.1);f.save();f.translate(cx,y);f.lineCap=f.lineJoin='round';f.strokeStyle=rg(mez(C,[255,255,255],.28));
 const sube=()=>{f.moveTo(-w,ci+la);f.bezierCurveTo(-w*.5,ar,w*.5,ar,w,ci-la)};
 if(re>.6&&A>.12){f.beginPath();f.ellipse(0,1,Math.max(11,w*.5),9+A*10,0,0,7);f.fillStyle=rg(mez(C,[46,8,6],.86));f.fill();f.lineWidth=6;f.stroke()}else if(A<.07){f.lineWidth=7;f.beginPath();sube();f.stroke()}else{const trz=()=>{f.beginPath();sube();f.bezierCurveTo(w*(.92+re*.2),ar+h*1.28,-w*(.92+re*.2),ar+h*1.28,-w,ci+la);f.closePath()};trz();f.fillStyle=rg(mez(C,[46,8,6],.86));f.fill();f.save();f.clip();f.fillStyle=rg(mez(C,[255,92,92],.55),.95);f.beginPath();f.ellipse(0,ar+h*1.02,w*.6,h*.36,0,0,7);f.fill();if(s>.3&&re<.5){f.fillStyle='rgba(255,246,238,'+lim((A-.12)*5,0,.95)+')';f.beginPath();f.moveTo(-w,ci+la-4);f.bezierCurveTo(-w*.5,ar-4,w*.5,ar-4,w,ci-la-4);f.lineTo(w,ci-la+2);f.bezierCurveTo(w*.5,ar+2+h*.2,-w*.5,ar+2+h*.2,-w,ci+la+2);f.fill()}f.restore();trz();f.lineWidth=5.5;f.stroke()}f.restore()}
function cara(t,e2){f.setTransform(2,0,0,2,0,0);f.globalCompositeOperation='source-over';f.globalAlpha=1;f.clearRect(0,0,300,210);if(enc<.05)return;
 const C=col.map(v=>Math.round(v)),gx=lim((mov=='ojos'?Math.sin(movT*.9)*1.1:mov?0:ojX+fijX-(giro-giroC)*.024),-1.15,1.15),gy=lim(mov?0:ojY+fijY,-1,1);f.globalAlpha=enc;
 if(RS.ru>.03)for(const u of[-1,1]){const X=150+u*109+gx*5,d=f.createRadialGradient(X,136,0,X,136,25);d.addColorStop(0,`rgba(255,92,96,${lim(RS.ru*.42,0,.46)})`);d.addColorStop(1,'rgba(255,92,96,0)');f.fillStyle=d;f.save();f.translate(0,136);f.scale(1,.62);f.translate(0,-136);f.fillRect(X-26,110,52,52);f.restore()}
 let ab=enc;if(mov=='ojos'){const q=movT%4;if(q>3.2)ab=1-Math.sin((q-3.2)/.8*Math.PI)}if(mov=='respira')ab=.1;ab=suave(lim(ab*1.05,0,1));ojo(-1,t,ab,gx,gy,C);ojo(1,t,ab,gx,gy,C);
 if(mov=='respira'&&!hablando){const r=.5-.5*Math.cos(movT*Math.PI/4);f.strokeStyle=rg(mez(C,[255,255,255],.28));f.lineWidth=6;f.beginPath();f.ellipse(150,164,9+r*9,7+r*9,0,0,7);f.stroke()}else boca(t,C);
 f.globalAlpha=1;f.globalCompositeOperation='destination-out';f.drawImage(REJ,0,0,300,210)}
const giroC=2;
// ejercicios de la pausa activa
let lado=1,marP=-1,hx=0,alto=0;const MOV={lados:[0,'ard'],munecas:['mai','mad'],marcha:[0,0],puntas:[0,0],cuello:[0,0],hombros:[0,0],brazos:['ari','ard'],manos:['mai','mad'],ojos:[0,0],respira:[0,0],saluda:[0,SALUDO],fin:['pul',0]};
function cambiaLado(){lado=-lado;if(mov=='lados')brazos(lado<0?'ari':0,lado<0?0:'ard',9999)}
function ejercicio(m){mov=m;movT=0;lado=1;marP=-1;giroT=m=='cuello'?0:3;if(m){const[i,d]=MOV[m];brazos(i,d,9999)}else brazos(0,0,0)}
// fluidez (lo pidió Riency el 21-dic): 60 cuadros por segundo donde la pantalla aguanta; si no alcanza, vuelve sola a 30 y cada 5 minutos prueba otra vez. El televisor se queda en 30 para cuidar la memoria
const RIT0={ms:window.CHICO?30:14,n:0,s:0,hasta:0};window.ritmoCuadros=()=>Math.round(1000/Math.max(RIT0.ms,16.7));
function pasoMide(ms,d){if(window.CHICO)return;const R=RIT0;R.s+=Math.min(d,100);R.n++;if(R.n<90)return;const m=R.s/R.n;R.n=R.s=0;if(R.ms<20&&m>24){R.ms=30;R.hasta=ms+300000}else if(R.ms>20&&ms>R.hasta)R.ms=14}
function cuadro(ms){requestAnimationFrame(cuadro);if(ms-ant<RIT0.ms)return;pasoMide(ms,ms-ant);const dt=Math.min(.1,(ms-ant)/1000);ant=ms;const t=ms/1000,k=v=>1-Math.exp(-dt*v);movT+=dt;
 let niv=0,fr=null;if(hablando&&an){an.smoothingTimeConstant=Math.pow(.55,dt/.0333);an.getByteFrequencyData(buf);fr=buf;let s=0;for(let i=2;i<40;i++)s+=buf[i];niv=Math.min(1,s/38/150)}
 voz+=(niv-voz)*k(16);enc+=(encT-enc)*k(5);feliz+=(felizT-feliz)*k(9);for(let i=0;i<3;i++)col[i]+=(COL[modo][i]-col[i])*k(6);
 if(!mov){if(t>miraT&&t>sacT){sacT=t+.9+Math.random()*2.6;const q=Math.random()<(oyendo?.95:hablando?.75:.6);ojXT=q?0:(Math.random()-.5)*1.3;ojYT=q?0:(Math.random()-.6)*.7;if(!q&&!hablando&&Math.random()<.5)giroT=lim(5+ojXT*14,-5,18);if(Math.random()<.35)sig=t}
  if(oyendo&&t>miraT)giroT=2;if(oyendo&&t-asT>2.6&&Math.random()<1-Math.pow(.98,dt*30))asT=t;
  if(!ocioT||hablando||oyendo||compas||BR.izq.q||BR.der.q)ocioT=Math.max(ocioT,t+6+Math.random()*5);else if(t>ocioT){ocioT=t+9+Math.random()*7;const y=turno;brazos(...(Math.random()<.5?['ges',0]:[0,'exd']));setTimeout(()=>{if(y==turno&&!hablando&&!mov)brazos(0,0,0)},1200)}}
 ojX+=((mov?0:ojXT)-ojX)*k(24);ojY+=((mov?0:ojYT)-ojY)*k(24);vive(dt,t,fr);cerca+=((mov?0:Math.max(cercaT,oyendo*.8))-cerca)*k(4);oyeK+=(oyendo-oyeK)*k(6);
 if(mov=='ojos')giroT=lim(7+9*Math.sin(movT*.9),-4,24);giro+=(giroT-giro)*k(4.2);
 if(hablando&&!mov&&t>libre){const[i,d]=CHARLA[turnoC++%CHARLA.length];brazos(i,d,2.1+Math.random()*1.3);giroT=[3,9,14,6][turnoC%4]}
 golpe=compas&&ctx?Math.max(0,(ctx.currentTime-(ctx.outputLatency||ctx.baseLatency||0)-musT)/compas):0;baile+=(baileT-baile)*k(3);const pu=compas?Math.abs(Math.cos(golpe*Math.PI))**3:0,la=compas&&!mov?Math.sin(golpe*Math.PI/2):Math.sin(t*1.6);
 const vt=mov=='lados'?lado*(.062+.01*Math.sin(movT*1.6))*suave(Math.min(1,movT/1.6)):mov=='marcha'?Math.sin(movT*Math.PI/1.15)*.014:mov=='brazos'?Math.sin(movT*1.15)*.05*Math.min(1,movT/2):la*(.0065+baile*.011)+Math.sin(t*.43)*.005*(1-baile)+voz*Math.sin(t*2.3)*.009;vaiv+=(vt-vaiv)*k(mov?5:10);
 if(mov=='marcha'){const p=Math.floor(movT/1.15)%2;if(p!=marP){marP=p;brazos(p?'mai':0,p?0:'mad',9999)}}
 const cp=movT%5,at=mov=='puntas'?(cp<1.2?suave(cp/1.2):cp<3?1:cp<4.2?1-suave((cp-3)/1.2):0)*.028:mov=='marcha'?-Math.abs(Math.cos(movT*Math.PI/1.15))*.013:0;alto+=(at-alto)*k(14);hx+=((mov=='munecas'?Math.cos(movT*2.6*lado)*6:0)-hx)*k(10);
 const ci=movT%4.4,ht=mov=='munecas'?Math.sin(movT*2.6)*7:mov=='hombros'?(ci<1.2?suave(ci/1.2):ci<2.6?1:ci<3.1?1-suave((ci-2.6)/.5):0)*-34:mov=='respira'?(.5-.5*Math.cos(movT*Math.PI/4))*-13:0;hom+=(ht-hom)*k(12);
 resp+=((mov=='respira'?(.5-.5*Math.cos(movT*Math.PI/4))*.016:0)-resp)*k(8);
 const res=Math.sin(t*1.5),al=Math.sin(t*1.5-.5)*2.4-voz*5+pu*(2.5+baile*9)*(mov?.3:1)+hom*.15+(mov?0:ojY*7+cerca*9+golV*6)+(t-asT<1.1?Math.sin((t-asT)/1.1*Math.PI*2)**2*15:0),gi=giro+Math.sin(t*.7)*1.6+voz*Math.sin(t*3.1)*2.2+la*baile*3,c=lim((gi+6)/1.5,0,20.99),i=c|0,q=c-i;
 const cu2=movT%10,it=mov=='cuello'?(cu2<1.5?suave(cu2/1.5):cu2<3.7?1:cu2<6.2?1-2*suave((cu2-3.7)/2.5):cu2<8.5?-1:-1+suave((cu2-8.5)/1.5))*.2:Math.sin(t*.9)*.013+voz*Math.sin(t*4.4)*.022-la*baile*.03+(mov?0:ojX*.035+oyeK*.02+cabEmo);incl+=(it-incl)*k(9);
 const A=brazo('der',dt),Z=brazo('izq',dt),H='cab'+nn(i),H2='cab'+nn(i+1),cu=R.cuello;
 const gk=gorK(),base=(m,z)=>{m.setTransform(z,0,0,z,MA*z,0);m.translate(400,1080+pu*(1+baile*5));m.rotate(vaiv);m.scale((1+resp*.5)*gk,(1+res*.0022+resp+alto)*gk);m.translate(-400,-1080)},cab=(m,z)=>{base(m,z);m.translate(cu[0],cu[1]+al);m.rotate(incl);const z1=1+cerca*.09;m.scale(z1,z1);m.translate(-cu[0],-cu[1])},bra=(m,z)=>{base(m,z);m.translate(hx,hom)};
 x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='source-over';x.globalAlpha=1;x.clearRect(0,0,AN,1080);base(x,1);pon(x,'torso',1);cab(x,1);pon(x,H,1);if(q>.02)pon(x,H2,1,q);const go=window.gorro&&gorro();if(go){pon(x,'gor'+nn(i),1);if(q>.02)pon(x,'gor'+nn(i+1),1,q)}bra(x,1);pon(x,Z,1);pon(x,A,1);
 g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-over';g.globalAlpha=1;g.clearRect(0,0,AN/2,540);const lat=.72+.12*res+voz*.3+pu*baile*.25;base(g,.5);pon(g,'torso_b',1,enc*lim(lat,0,1));if(window.EMBLEMA){g.save();g.translate(R.disco[0],R.disco[1]);g.globalAlpha=enc*lim(lat+.1,0,1);g.fillStyle='#fff';g.fill(EMBLEMA,'evenodd');g.restore()}cab(g,.5);pon(g,H+'_b',1,enc);if(go){g.globalCompositeOperation='destination-out';pon(g,'gor'+nn(i),1);g.globalCompositeOperation='source-over'}bra(g,.5);
 g.globalCompositeOperation='destination-out';pon(g,Z,1);pon(g,A,1);g.globalCompositeOperation='source-over';pon(g,Z+'_b',1,enc*.9);pon(g,A+'_b',1,enc*.9);
 g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-in';g.fillStyle=`rgb(${col.map(Math.round)})`;g.fillRect(0,0,AN/2,540);
 cara(t,fr);const I1=R.cabeza[i],I2=R.cabeza[i+1],P=n=>[lerp(I1[n][0],I2[n][0],q),lerp(I1[n][1],I2[n][1],q)],o=P('o'),px=P('x'),pm=P('mx'),pz=P('z'),ux=(px[0]-pm[0])/2,uy=(px[1]-pm[1])/2,vx=(pz[0]-o[0])/.8,vy=(pz[1]-o[1])/.8;
 const rostro=(m,z,a)=>{cab(m,z);m.globalAlpha=a;m.transform(ux/110,uy/110,-vx/110,-vy/110,o[0],o[1]);m.drawImage(F,-150,-105,300,210)};
 g.globalCompositeOperation='source-over';rostro(g,.5,1);
 b.globalCompositeOperation='source-over';b.clearRect(0,0,88,90);b.drawImage(G,0,0,88,90);
 x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='lighter';x.globalAlpha=1;x.drawImage(G,0,0,AN,1080);x.globalAlpha=.5;x.drawImage(B,0,0,AN,1080);
 x.globalCompositeOperation='source-over';rostro(x,1,1);particulas(dt);window.alCuadro&&alCuadro(t)}
const CUERPO=async(k,local)=>{try{const c=new AbortController(),t=setTimeout(()=>c.abort(),6000),r=await fetch('https://riencyprieto7-bit.github.io/robot/ver/'+k,{signal:c.signal});if(!r.ok)throw 0;const b=await r.arrayBuffer();clearTimeout(t);const h=[...new Uint8Array(await crypto.subtle.digest('SHA-256',b))].map(x=>x.toString(16).padStart(2,'0')).join('').slice(0,24);if(h!={"cuerpos/clinica/r.bin":"d540bd55407167d659d3b9cd","cuerpos/estetica/r.bin":"504b0be1b487d47edb2fcd2b","cuerpos/odontologia/r.bin":"3978e92c213efed4f4bf59bb","cuerpos/banco/r.bin":"2618e95e4975eec628af3c32","cuerpos/alcaldia/r.bin":"20da2ead2fbe750de5ceab92","cuerpos/concesionario/r.bin":"b21488545d417c9e0c2b57bc","cuerpos/motos/r.bin":"8dcfc1da44dcbb038e4257cc","cuerpos/constructora/r.bin":"41f0cce6723bd7e0c114581d","cuerpos/inmobiliaria/r.bin":"a3d666e3ca7f912e171e4a53","cuerpos/hotel/r.bin":"dd328be70d617a7ca299e41b","cuerpos/restaurante/r.bin":"2985ba54b649e627ddb6e1af","cuerpos/ropa/r.bin":"62be385e9cc1c1f652ca9cbf","cuerpos/optica/r.bin":"fabdc80bf65fdb46cd69d1a0","cuerpos/veterinaria/r.bin":"757bbe9eefdf60ac5d21ed10","cuerpos/joyeria/r.bin":"680253470c3bee8d750b3d1c","cuerpos/peluqueria/r.bin":"97f0095efb835176a31a5850","cuerpos/gimnasio/r.bin":"053f652006e647fbe171688d","cuerpos/taller/r.bin":"3d603cf39a54c98d60eaf0ab","cuerpos/ferreteria/r.bin":"77fbb25ab2626c239db46274","cuerpos/entrenador/r.bin":"ffba2a132f224ec49903b5c7","muestras/perfumes/r.bin":"f38ca3b155421c092dbe195f","muestras/ventas/r.bin":"6f12caa75d7ea5a8dd064145"}[k])throw 0;return b}catch{return local()}};const PAQ=CUERPO(CAPAS+'/r.bin',()=>fetch(CAPAS+'/r.bin').then(r=>r.ok?r.arrayBuffer():Promise.reject(Error(r.status)))).then(b=>{const n=new DataView(b).getUint32(0),d=JSON.parse(new TextDecoder().decode(new Uint8Array(b,4,n)));return k=>d[k]?URL.createObjectURL(new Blob([new Uint8Array(b,4+n+d[k][0],d[k][1])],{type:'image/webp'})):''});const cargar=Promise.all(Object.keys(R.cajas).map(n=>new Promise(r=>{const i=new Image();i.onload=()=>(window.CHICO?createImageBitmap(i,{resizeWidth:Math.ceil(i.width*.7),resizeHeight:Math.ceil(i.height*.7),resizeQuality:'high'}):createImageBitmap(i)).then(m=>{I[n]=m;r()},()=>{I[n]=i;r()});i.onerror=r;PAQ.then(f=>{const u=f(n);if(!u)return r();i.addEventListener('load',()=>setTimeout(()=>URL.revokeObjectURL(u),4000));i.src=u},r)}))).then(()=>requestAnimationFrame(cuadro));
// al abrir, todo aparece ya en su puesto: las transiciones se prenden cuando el robot está listo
{const s=document.createElement('style');s.textContent='.sinmov,.sinmov *{transition:none!important}';document.head.append(s);const q=$('tv').classList,ya=()=>{q.remove('sinmov');q.add('listo')};q.add('sinmov');cargar.then(()=>setTimeout(ya,250));setTimeout(ya,8000)}
// ---------- pantalla: se acomoda parada o acostada; dejando el dedo 2 s en el logo, gira ----------
const App=window.App||null;let GIRO=0;try{GIRO=+localStorage.getItem('giro')||0}catch(e){}
function encaja(v,abajo){const tv=$('tv'),de=document.documentElement,iw=de.clientWidth,tope=App&&App.arriba&&!GIRO&&de.clientHeight>de.clientWidth?App.arriba()/devicePixelRatio:0,ih=de.clientHeight-tope,r=GIRO%180,vw=r?ih:iw,vh=r?iw:ih,al=vh>vw,W=al?1080:1920,H=al?Math.max(1920,Math.min(2420,Math.round(1080*vh/vw))):1080,s=Math.min(vw/W,vh/H);tv.classList.toggle('alto',al);tv.classList.toggle('largo',H>2150);tv.style.width=W+'px';tv.style.height=H+'px';
 tv.style.transform={0:tope?`translate(0,${tope}px) `:'',90:`translate(${iw}px,0) rotate(90deg) `,180:`translate(${iw}px,${ih}px) rotate(180deg) `,270:`translate(0,${ih}px) rotate(270deg) `}[GIRO]+`translate(${(vw-W*s)/2}px,${al||!abajo?(vh-H*s)/2:vh-H*s}px) scale(${s})`}
const giraPantalla=()=>{GIRO=(GIRO+90)%360;try{localStorage.setItem('giro',GIRO)}catch(e){}onresize()};
{const l=document.querySelector('header .logo');let h=0;if(l){l.addEventListener('pointerdown',()=>{clearTimeout(h);h=setTimeout(giraPantalla,2000)});for(const e of['pointerup','pointerleave','pointercancel'])l.addEventListener(e,()=>clearTimeout(h))}}
oncontextmenu=e=>e.preventDefault();document.body.style.userSelect=document.body.style.webkitUserSelect='none';
// ---------- sonido ----------
const NIV={alto:.5,medio:.3,bajo:.1},RIT=[.4959,.48,.4849,.4616];window.SON=window.SON||{};
async function encender(){if(ctx){await ctx.resume();return}ctx=new AudioContext({latencyHint:'playback'});await ctx.resume();an=ctx.createAnalyser();an.fftSize=512;an.smoothingTimeConstant=.55;buf=new Uint8Array(an.frequencyBinCount);
 const Q=v=>{const n=ctx.createGain();n.gain.value=v;return n};mesa={sal:Q(1),voz:Q(1),mus:Q(0),efe:Q(.5)};for(const n of['voz','mus','efe'])mesa[n].connect(mesa.sal);mesa.voz.connect(an);mesa.sal.connect(ctx.destination)}
window.ctx0=v=>{if(ctx)v?ctx.resume():ctx.suspend()};
const aBuf=t=>ctx.decodeAudioData(Uint8Array.from(atob(t),c=>c.charCodeAt()).buffer);
const musica=(n,t=.25)=>mesa&&mesa.mus.gain.setTargetAtTime(n,ctx.currentTime,t);
const sonido=n=>new Promise((r,q)=>{if(SON[n])return aBuf(SON[n]).then(r,q);const e=document.createElement('script');e.src='../comun/son/'+n+'.js';e.onload=()=>aBuf(SON[n]).then(r,q);e.onerror=q;document.head.append(e)}).catch(e=>{console.log('sin sonido',n,String(e));return null});
let pistas=[];
function parejo(b){const h=b.getChannelData(0),w=Math.round(b.sampleRate*.05);let m=[];for(let i=0;i+w<h.length;i+=w){let s=0;for(let k=i;k<i+w;k+=2)s+=h[k]*h[k];m.push(s*2/w)}const t=Math.max(...m)*.01;m=m.filter(v=>v>t);return lim(.15/Math.sqrt(m.reduce((a,v)=>a+v,0)/m.length),.3,3)}
async function ponerMusica(i){const b=await sonido('m'+i%4);if(!b)return;const p=RIT[i%4],z=4*p,D=Math.round((b.duration-.03)/p)*p;pararMusica();compas=p;musT=ctx.currentTime+.05;for(let k=0,t=musT;k<9;k++,t+=D-z){const q=ctx.createBufferSource(),a=ctx.createGain();q.buffer=b;if(k){a.gain.setValueAtTime(0,t);a.gain.linearRampToValueAtTime(1,t+z)}a.gain.setValueAtTime(1,t+D-z);a.gain.linearRampToValueAtTime(0,t+D);q.connect(a);a.connect(mesa.mus);q.start(t);q.stop(t+D+.02);pistas.push(q)}const fin=musT+8*(D-z)+D;musT+=.03;return fin}
function pararMusica(){pistas.forEach(q=>{try{q.stop()}catch(e){}});pistas=[];compas=0;baileT=0}
function tono(ns,v=.12){if(!ctx)return;const t=ctx.currentTime;ns.forEach((n,i)=>{const o=ctx.createOscillator(),q=ctx.createGain(),a=i*.09;o.type='sine';o.frequency.value=n;q.gain.setValueAtTime(0,t+a);q.gain.linearRampToValueAtTime(v,t+a+.015);q.gain.exponentialRampToValueAtTime(.001,t+a+.5);o.connect(q);q.connect(mesa.efe);o.start(t+a);o.stop(t+a+.55)})}
// habla una frase ya grabada; devuelve cuando termina. Si se pide otra, corta la anterior.
let fuente=null,turno=0;const AUD=new Map();
function audio(id){const h=(window.VOCES||{})[id];if(!h)return Promise.resolve(null);if(!AUD.has(h)){AUD.set(h,fetch('voz/'+h+'.mp3').then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>ctx.decodeAudioData(b)).catch(()=>{AUD.delete(h);return null}));if(AUD.size>90)AUD.delete(AUD.keys().next().value)}return AUD.get(h)}
function callar(){turno++;if(fuente){try{fuente.onended=null;fuente.stop()}catch(e){}fuente=null}hablando=false}
// quita el silencio de las puntas: entre una frase y otra queda una pausa natural
function bordes(b){const h=b.getChannelData(0),r=b.sampleRate,w=r/100|0,q=i=>{let m=0;for(let k=i*w;k<(i+1)*w&&k<h.length;k+=3)m=Math.max(m,Math.abs(h[k]));return m>.02},n=h.length/w|0;let i=0,j=n-1;while(i<n&&!q(i))i++;while(j>i&&!q(j))j--;return i<j?[Math.max(0,(i-3)/100),Math.min(b.duration,(j+9)/100)]:[0,b.duration]}
async function decir(id,texto,op={}){callar();const yo=turno,cierra=()=>{if(yo==turno){hablando=false;fuente=null;if(!mov)brazos(0,0,0)}};
 const fr=texto.match(/[^.!?…]+[.!?…]+[»"]?|[^.!?…]+$/g).map(s=>s.trim()).filter(Boolean);let dur=texto.length/14.5,s=null,s0=0;
 const a=ctx?await audio(id):null;if(yo!=turno)return false;if(a){const[v0,v1]=bordes(a);dur=v1-v0;s0=v0;s=ctx.createBufferSource();const v=ctx.createGain();v.gain.value=parejo(a);s.buffer=a;s.connect(v);v.connect(mesa.voz)}
 if(op.dur)op.dur(dur);const fin=new Promise(r=>{if(s)s.onended=r;setTimeout(r,dur*1000+600)});hablando=true;if(s){fuente=s;s.start(0,s0,dur)}
 const t0=performance.now();(async()=>{let ac=0;for(const q of fr){if(yo!=turno)return;if($('sub'))$('sub').textContent=norma($('tit').textContent).startsWith(norma(q))?'':q;sentir(q);ac+=q.length+1;while(yo==turno&&performance.now()-t0<ac/texto.length*dur*1000)await esp(60)}})();
 while(yo==turno){const r=await Promise.race([fin.then(()=>1),esp(120)]);if(r)break}if(yo!=turno)return false;cierra();return true}
// ---------- calendario: todo lo que depende del día se calcula en el momento, con el reloj del aparato (frases en fechas.py) ----------
const hoy00=()=>{const d=new Date();d.setHours(0,0,0,0);return d},cuandoEs=(r,y)=>{if(typeof r=='number')return new Date(y,(r/100|0)-1,r%100);const d=new Date(y,r[0]-1,1);d.setDate(1+(r[1]-d.getDay()+7)%7+(r[2]-1)*7);return d};
const delDia=L=>{const h=hoy00();return L.filter(e=>[-1,0,1].some(k=>{const n=Math.round((cuandoEs(e.r,h.getFullYear()+k)-h)/864e5);return n<=e.a&&n>=e.b}))};
const faltan24=()=>{const h=hoy00();return Math.round((new Date(h.getFullYear(),11,24)-h)/864e5)},esQuincena=()=>{const d=new Date(),u=new Date(d.getFullYear(),d.getMonth()+1,0).getDate();return d.getDate()==15||d.getDate()==Math.min(30,u)};
const MESES='enero febrero marzo abril mayo junio julio agosto septiembre octubre noviembre diciembre'.split(' '),DIAS='domingo lunes martes miércoles jueves viernes sábado'.split(' '),fechaHoy=()=>{const d=new Date(),t=DIAS[d.getDay()]+' '+d.getDate()+' de '+MESES[d.getMonth()];return t[0].toUpperCase()+t.slice(1)};
