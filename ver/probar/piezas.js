// Lo que se puede probar en vivo, gratis y sin internet. Productos y nombres de ejemplo, inventados.
// Gorras: f = foto real en ropa/g-<f>.webp, c = color en que se tiñe (vacío: el de la foto). Aretes: aro, gota, perla, largo.
window.PIEZAS={
 // ropa: la foto real de la prenda, puesta sobre el cuerpo (vestir.js). cols: la misma prenda en otros colores
 ropa:{t:'Ropa',L:[
  {id:'salvia',n:'Blazer Salvia',s:'Dos botones'},
  {id:'noche',n:'Blazer Noche',s:'Solapa de raso'},
  {id:'camiseta',n:'Camiseta Básica',s:'Algodón, 5 colores',cols:[['Blanco',''],['Negro','#232226'],['Terracota','#b5553a'],['Azul','#2f4f86'],['Verde','#5d7255']]},
  {id:'buzo',n:'Buzo Nube',s:'Con capucha, 4 colores',cols:[['Blanco',''],['Negro','#26252a'],['Lila','#b3a2cf'],['Mostaza','#d79a2b']]},
  {id:'corazones',n:'Camisa Corazones',s:'Azul, manga tres cuartos'},
  {id:'flores',n:'Camisa Jardín',s:'Flores, manga corta'}]},
 gorras:{t:'Gorras',L:[
  {id:'negra',n:'Gorra negra',s:'Visera plana',f:'plana',c:'#25262b'},
  {id:'arena',n:'Gorra arena',s:'Visera plana',f:'plana',c:'#cdb48e'},
  {id:'verde',n:'Gorra verde',s:'Visera plana',f:'plana',c:'#2f5b3c'},
  {id:'roja',n:'Gorra roja',s:'Visera plana',f:'plana',c:'#b3262b'},
  {id:'pescador',n:'Pescador oliva',s:'Algodón suave',f:'pescador',c:''},
  {id:'tejido',n:'Gorro tejido',s:'Con pompón',f:'tejido',c:''}]},
 aretes:{t:'Aretes',L:[
  {id:'onda',n:'Aretes Onda',s:'Dos aros de oro',tipo:'aro',m:'oro',doble:1},
  {id:'selva',n:'Aretes Selva',s:'Gota de esmeralda',tipo:'gota',m:'oro',g:'#169062'},
  {id:'perla',n:'Botón de perla',s:'Clásico',tipo:'perla',m:'oro'},
  {id:'plata',n:'Argolla de plata',s:'Grande',tipo:'aro',m:'plata',r:1.5},
  {id:'cascada',n:'Cascada',s:'Tres hilos largos',tipo:'largo',m:'oro'}]},
 labial:{t:'Labial',L:[
  {id:'rojo',n:'Rojo clásico',s:'Mate',c:'#b0142c'},
  {id:'nude',n:'Nude',s:'Natural',c:'#b47566'},
  {id:'coral',n:'Coral',s:'Fresco',c:'#e0594b'},
  {id:'fucsia',n:'Fucsia',s:'Vivo',c:'#c2185b'},
  {id:'vino',n:'Vino',s:'Profundo',c:'#6b1430'},
  {id:'cafe',n:'Café',s:'Cálido',c:'#7a3d2b'}]}};
