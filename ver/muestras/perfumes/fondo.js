// Música decembrina guardada en el robot: suena sin internet y queda de fondo, bajita, mientras habla o atiende. Un solo lugar decide todos los volúmenes.
const TAR={v:['videos','mp4','video/mp4'],a:['musica','mp3','audio/mpeg']};
async function archivoU(c,k){return/^ojo/.test(k)?'ojo/'+k+'.bin':TAR[c][0]+'/'+k+'.'+TAR[c][1]}
let foA=null,foG=null,foUlt='',foPide=0,foMal=0,foNiv=0,foCero=0,ytVol=0,ytOn=0;
const foLista=()=>ASESOR.fondo.filter(a=>sirve(a)).map(a=>a.k);
async function foSig(){if(foPide||Date.now()<foMal)return;foPide=1;try{const l=foLista(),q=l.filter(k=>k!=foUlt),k=foUlt=al(q.length?q:l),u=await archivoU('a',k),v=foA.src;foA.src=u;if(/^blob:/.test(v))URL.revokeObjectURL(v);await foA.play();console.log('fondo',k)}catch(e){if(e.name!='AbortError'){console.log('fondo',String(e));foMal=Date.now()+15000}}foPide=0}
function mezcla(){if(!suenaYa()||!mesa)return;
 if(!foA){foA=new Audio();foA.onended=foSig;foG=ctx.createGain();foG.gain.value=0;ctx.createMediaElementSource(foA).connect(foG);foG.connect(mesa.sal)}
 const v=$('vid'),viendo=v&&!v.classList.contains('fin'),calla=document.hidden||CFG.mus=='nada'||!!$('aj')||!!escucha||pistas.length>0||!!viendo,voz=hablando||pregonando,puerta=!!$('tapa');
 if(ytListo){const q=paro||calla||v?0:voz?CFG.vol*.2:CFG.vol,e=yt.getPlayerState?yt.getPlayerState():-1,t=yt.getCurrentTime?yt.getCurrentTime():0;if(t!=ultTiempo){ultTiempo=t;if(e==1)ytT=Date.now()}else if(!q)ytT=Date.now();
  const n=Math.abs(q-ytVol)<2?q:ytVol+(q-ytVol)*(q<ytVol?.4:.14);if(n!=ytVol){ytVol=n;yt.setVolume(Math.round(n))}ytOn=e==1;if(!q&&!ytVol&&(e==1||e==3))yt.pauseVideo();else if(q&&e==2)yt.playVideo()}
 const conY=puerta&&ytOn&&!paro&&Date.now()-ytT<5000,kv=lim(CFG.vol/60,.6,1.4),f=calla||conY||(puerta&&!enHora())?0:voz?.12*kv:puerta?CFG.vol/100*.8:.26*kv;
 if(f!=foNiv){foG.gain.setTargetAtTime(f,ctx.currentTime,f<foNiv?.1:.4);foNiv=f}
 if(f){foCero=0;if(!foPide&&foA.paused){if(foA.src&&!foA.ended)foA.play().catch(()=>0);else foSig()}}else if(!foA.paused&&(foCero=foCero||Date.now())&&Date.now()-foCero>900)foA.pause()}
setInterval(mezcla,120);addEventListener('offline',()=>{ytOn=0});
