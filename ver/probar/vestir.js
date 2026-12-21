// Pone la foto de una prenda sobre el cuerpo: el cuerpo de la prenda sigue hombros y cadera, y cada manga se dobla con el brazo.
// VESTIR.pon(id,color) · VESTIR.pinta(cx,{W,H,P,cuadro,luz,...}) · los puntos de cada prenda vienen de ropa.js (empacar_ropa.py)
window.VESTIR=(()=>{const R=()=>window.ROPA||{},lz=document.createElement('canvas');let gl=null,pr=null,U={},act='',tinte=null,T={},cargando='';
const V='attribute vec2 a;attribute vec2 b;attribute float s;uniform vec2 t;varying vec2 u;varying float k;void main(){u=b;k=s;gl_Position=vec4(a.x/t.x*2.-1.,1.-a.y/t.y*2.,0,1);}';
const F='precision mediump float;varying vec2 u;varying float k;uniform sampler2D x;uniform vec3 c;uniform float usa,lm,luz;void main(){vec4 p=texture2D(x,u);float a=p.a;vec3 q=a>0.?p.rgb/a:p.rgb;float l=dot(q,vec3(.299,.587,.114))/lm;vec3 d=c*(.18+.82*l)+max(l-1.,0.)*.25+(l-.92)*.10;q=mix(q,d,usa);gl_FragColor=vec4(clamp(q*luz*k,0.,1.)*a,a);}';
const arranca=()=>{if(gl)return;gl=lz.getContext('webgl',{premultipliedAlpha:true,alpha:true,antialias:true,preserveDrawingBuffer:true});if(!gl)throw Error('sin tarjeta gráfica');const sh=(t,s)=>{const h=gl.createShader(t);gl.shaderSource(h,s);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(h));return h};
 pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,V));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,F));gl.linkProgram(pr);gl.useProgram(pr);for(const n of['t','x','c','usa','lm','luz'])U[n]=gl.getUniformLocation(pr,n);
 gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);T.vb=gl.createBuffer();T.ib=gl.createBuffer()};
lz.addEventListener('webglcontextlost',e=>{e.preventDefault();gl=null;T={};act=''});
// ---- cargar una prenda: tres fotos y su malla
const malla=([x0,y0,x1,y1])=>{const nx=Math.max(4,Math.ceil((x1-x0)/26)),ny=Math.max(6,Math.ceil((y1-y0)/26)),v=[],i=[];for(let y=0;y<=ny;y++)for(let x=0;x<=nx;x++)v.push([x0+(x1-x0)*x/nx,y0+(y1-y0)*y/ny,x/nx,y/ny]);for(let y=0;y<ny;y++)for(let x=0;x<nx;x++){const a=y*(nx+1)+x;i.push(a,a+1,a+nx+1,a+1,a+nx+2,a+nx+1)}return{v,i:new Uint16Array(i),d:new Float32Array(v.length*5)}};
const CA={};const carga=id=>CA[id]||(CA[id]=Promise.all(['t','i','d'].map(k=>new Promise((s,n)=>{const m=new Image();m.onload=()=>s([k,m]);m.onerror=n;m.src=`ropa/${id}-${k}.webp`}))).then(Object.fromEntries));
const hex=c=>{const n=parseInt(c.slice(1),16);return[n>>16,n>>8&255,n&255].map(v=>v/255)};
const pon=async(id,color)=>{tinte=color?hex(color):null;if(id==act||!id){if(!id)act=cargando='';return}cargando=id;const f=await carga(id);if(cargando!=id)return;arranca();for(const k of['t','i','d']){const o=T[k]||(T[k]={tx:gl.createTexture()});gl.bindTexture(gl.TEXTURE_2D,o.tx);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,f[k]);for(const[a,b]of[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,a,b);Object.assign(o,malla(R()[id].c[k]))}act=id};
// ---- cuentas
const mz=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t],re=(a,b)=>[a[0]-b[0],a[1]-b[1]],su=(a,b,k=1)=>[a[0]+b[0]*k,a[1]+b[1]*k],la=a=>Math.hypot(a[0],a[1]),un=a=>{const l=la(a)||1;return[a[0]/l,a[1]/l]},pe=a=>[-a[1],a[0]],pu=(a,b)=>a[0]*b[0]+a[1]*b[1],lim=(v,a,b)=>Math.max(a,Math.min(b,v));
// el cuerpo en la pantalla (en espejo): lado i = el que se ve a la izquierda
const cuerpo=(pt,vis)=>{const J={i:[11,13,15,19],d:[12,14,16,20]},S={};for(const k of['i','d'])S[k]=J[k].map(pt);let ci=pt(23),cd=pt(24);const mS=mz(S.i[0],S.d[0],.5);let mC=mz(ci,cd,.5);
 let B=la(re(S.i[0],S.d[0]));const ejS=un(re(S.d[0],S.i[0]));let H=la(re(mC,mS));if(Math.min(vis(23),vis(24))<.25||H<B*.7){const d=pe(ejS);mC=su(mS,d[1]>0?d:su([0,0],d,-1),B*1.45);H=B*1.45;ci=su(mC,ejS,-B*.3);cd=su(mC,ejS,B*.3)}
 B=Math.max(B,H*.42);const d=un(re(mC,mS)),ejC=un(re(cd,ci));for(const k of['i','d']){const s=k=='i'?-1:1;if(vis(J[k][1])<.12)S[k][1]=su(su(S[k][0],d,H*.55),ejS,s*B*.10);if(vis(J[k][2])<.12)S[k][2]=su(su(S[k][1],d,H*.48),ejS,0);if(vis(J[k][3])<.12)S[k][3]=su(S[k][2],un(re(S[k][2],S[k][1])),B*.25)}
 return{S,mS,mC,B,H,d,ejS,ejC}};
const calcula=(g,b)=>{const G=la(re(g.td,g.ti)),s=b.B*g.ancho/G,mT=mz(g.ti,g.td,.5),[yr,xi,xd]=g.ruedo,mR=[(xi+xd)/2,yr],LG=yr-mT[1],C0=su(b.mS,b.d,-b.B*.15),sv=lim((b.H*g.largo+b.B*.15)/LG,s*.84,s*1.28),inc=(g.td[1]-g.ti[1])/G;
 const torso=(x,y)=>{const v=(y-mT[1])/LG,gx=mT[0]+(mR[0]-mT[0])*v,u=x-gx,v1=lim(v,0,1),yy=y-mT[1]-inc*u*(1-v1),ej=un(mz(b.ejS,b.ejC,v1*.8));return su(su(C0,b.d,yy*sv),ej,u*s)};
 const manga=k=>{let A=(k=='i'?g.ei:g.ed);const[S,E,M]=b.S[k],lar=g.lar;let B=[torso(...A[0])];if(lar<=1)B.push(mz(S,E,lar));else B.push(E,mz(E,M,lar-1));
  if(A.length<B.length){const l1=la(re(B[1],B[0])),l2=la(re(B[2],B[1]));A=[A[0],mz(A[0],A[1],l1/(l1+l2)),A[1]]}
  const n=A.length-1,la_=[],lb=[];let sa=0;for(let q=0;q<n;q++){la_.push(la(re(A[q+1],A[q])));lb.push(la(re(B[q+1],B[q])));sa+=la_[q]}
  const da=la_.map((_,q)=>un(re(A[q+1],A[q]))),db=lb.map((_,q)=>un(re(B[q+1],B[q])));
  return(x,y)=>{let q=0,p=[x,y];if(n>1){const c=pu(re(p,A[1]),un(su(da[0],da[1])));if(c>0)q=1}const r=re(p,A[q]),l=pu(r,da[q]);let w=pu(r,pe(da[q]));w*=lar<1.2&&(k=='i'?w<0:w>0)?.62:1;let f=l/la_[q],nb=pe(db[q]);
   if(n>1){const c=pu(re(p,A[1]),un(su(da[0],da[1])))/(sa*.16),m=lim(.5+c*.5,0,1),h=m*m*(3-2*m);nb=un(mz(pe(db[0]),pe(db[1]),h))}
   let o;if(q==0&&f<0)o=su(B[0],db[0],l*s);else if(q==n-1&&f>1)o=su(B[n],db[n-1],(l-la_[q])*s);else o=mz(B[q],B[q+1],f);o=su(o,nb,w*s);
   // junto a la costura del hombro la manga va pegada al cuerpo y de ahí se suelta hacia el brazo
   const lj=pu(re(p,A[0]),da[0])*.5+Math.abs(x-A[0][0])*.5,z=lim((lj/LG+.02)/.17,0,1),zz=z*z*(3-2*z);return zz<1?mz(torso(x,y),o,zz):o}};
 return{torso,i:manga('i'),d:manga('d'),s}};
const dibuja=(W,H,g,m,luz)=>{if(lz.width!=W||lz.height!=H){lz.width=W;lz.height=H}gl.viewport(0,0,W,H);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.uniform2f(U.t,W,H);gl.uniform1i(U.x,0);gl.uniform1f(U.lm,g.lm);gl.uniform1f(U.luz,luz);gl.uniform1f(U.usa,tinte?1:0);gl.uniform3fv(U.c,tinte||[1,1,1]);
 // la manga corta va detrás del cuerpo de la prenda (así la costura queda limpia); la larga, por delante
 for(const k of g.lar<1.2?['i','d','t']:['t','i','d']){const o=T[k],f=k=='t'?m.torso:m[k];o.v.forEach((v,n)=>{const p=f(v[0],v[1]),j=n*5;o.d[j]=p[0];o.d[j+1]=p[1];o.d[j+2]=v[2];o.d[j+3]=v[3];o.d[j+4]=1});
  gl.bindTexture(gl.TEXTURE_2D,o.tx);gl.bindBuffer(gl.ARRAY_BUFFER,T.vb);gl.bufferData(gl.ARRAY_BUFFER,o.d,gl.DYNAMIC_DRAW);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,T.ib);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,o.i,gl.DYNAMIC_DRAW);
  [['a',2,0],['b',2,8],['s',1,16]].forEach(([n,c,q])=>{const l=gl.getAttribLocation(pr,n);gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,c,gl.FLOAT,false,20,q)});gl.drawElements(gl.TRIANGLES,o.i.length,gl.UNSIGNED_SHORT,0)}};
// ---- lo que va por delante de la prenda: pelo, cara, manos y antebrazos
const cap=[0,0].map(()=>document.createElement('canvas'));
const delante=(cx,z,b,g)=>{const{W,H,ma,pinta}=z;if(!ma.adelante)return;const[a,c]=cap;for(const q of cap)if(q.width!=W||q.height!=H){q.width=W;q.height=H}const x=a.getContext('2d'),y=c.getContext('2d');
 const pone=(q,i)=>{q.save();q.translate(W,0);q.scale(-1,1);const t=z.TR;q.imageSmoothingQuality='high';q.drawImage(i,t.ox,t.oy,t.w*t.s,t.h*t.s);q.restore()};
 x.globalCompositeOperation='source-over';x.clearRect(0,0,W,H);pone(x,ma.adelante);
 const linea=(q,p,an)=>{q.lineCap=q.lineJoin='round';q.lineWidth=an;q.strokeStyle='#fff';q.beginPath();p.forEach((v,n)=>n?q.lineTo(...v):q.moveTo(...v));q.stroke()};
 for(const[im,an]of[[ma.piel,.42],[ma.persona,.15]]){y.globalCompositeOperation='source-over';y.clearRect(0,0,W,H);for(const k of['i','d']){const[S,E,M,D]=b.S[k],l=g.lar,fin=su(D,un(re(D,M)),b.B*.12);const p=l<=1?[mz(S,E,Math.min(1,l+(im==ma.persona?.34:.12))),E,M,fin]:l<1.9?[mz(E,M,l-1+.08),M,fin]:[su(M,un(re(D,M)),b.B*.04),fin];if(l>=1.9&&im==ma.persona)continue;linea(y,p,b.B*an)}
  y.globalCompositeOperation='source-in';pone(y,im);x.drawImage(c,0,0)}
 x.globalCompositeOperation='source-in';pinta(x);cx.drawImage(a,0,0)};
// la ropa que la persona trae puesta y asoma por los lados se pinta del color de la prenda
const tapa=(cx,z,b,g)=>{const{W,H,ma}=z;if(!ma.ropa)return;const y=cap[1];if(y.width!=W||y.height!=H){y.width=W;y.height=H}const q=y.getContext('2d'),l=g.lar,k=(z.luz||1)*.93,lin=(p,an)=>{q.lineCap=q.lineJoin='round';q.lineWidth=an;q.strokeStyle='#fff';q.beginPath();p.forEach((v,n)=>n?q.lineTo(...v):q.moveTo(...v));q.stroke()};q.globalCompositeOperation='source-over';q.clearRect(0,0,W,H);
 for(const s of['i','d']){const[S,E,M]=b.S[s];lin(l<=1?[S,mz(S,E,l)]:[S,E,mz(E,M,l-1)],b.B*.5)}if(g.cierra){lin([su(b.S.i[0],b.d,b.B*.1),su(b.S.d[0],b.d,b.B*.1)],b.B*.55)}
 q.globalCompositeOperation='source-in';q.save();q.translate(W,0);q.scale(-1,1);const t=z.TR;q.imageSmoothingQuality='high';q.drawImage(ma.ropa,t.ox,t.oy,t.w*t.s,t.h*t.s);q.restore();const c=(tinte||g.col).map(v=>Math.round(Math.min(1,v*k)*255));q.fillStyle=`rgb(${c})`;q.fillRect(0,0,W,H);cx.drawImage(y,0,0)};
return{pon,hay:()=>!!act,act:()=>act,cuerpo,pinta:(cx,z)=>{if(!act||!gl)return;const g=R()[act],b=cuerpo(z.pt,z.vis),m=calcula(g,b);dibuja(z.W,z.H,g,m,z.luz||1);tapa(cx,z,b,g);
 cx.save();cx.shadowColor='rgba(0,0,0,.42)';cx.shadowBlur=b.B*.05;cx.shadowOffsetY=b.B*.018;cx.drawImage(lz,0,0);cx.restore();delante(cx,z,b,g);return b}}})();
