/* Catálogo de La Chilanga Papa: productos, tamaños/variantes, precios y opciones, tomados de los flyers del negocio.
   Para cambiar precios o productos edita solo este archivo (o el editor de menú del portal admin).
   Cada producto es una tarjeta aparte; cada variante (tamaño/tipo) tiene su precio. */
(()=>{
const L=s=>s.split(",").map(x=>{const[a,b]=x.split(":");return[a,+b||0]});
const HEAT={3:{n:"Alto",c:"#ff2d95"},2:{n:"Medio",c:"#ff7a1a"},1:{n:"Bajo",c:"#2fa8e6",nota:"no pica"}};

/* Sabores de alitas y boneless (flyers "con actitud") */
const CLAS=L("Maggi,Tajín,Valentina,BBQ,Limón");
const SABS=L("Mango habanero,Tamarindo chipotle,Buffalo wings,Arándano picoso,Lemon pepper,Ranch");
const EXO=L("Honey Dragon,Ajo parmesano,Cajún,Blue cheese,Mezcal chilmón,BBQ whisky");
const REF=L("Pepsi,Manzana,Mirinda,7up,Squirt,Sangría");
const PAPAS12=L("Saladas,Adobadas,Queso,Queso jalapeño,Chipotle,Limón y sal,Lemon pepper,Pepino habanero,Habanero,Flamin' Hot,Flaming azul,Crema con especias");
const PSAB=L("Queso jalapeño,Limón y pimienta,Crema y especias,Provenzales,Adobadas,Cajún");
const CUB=L("Chetos Flamin' Hot,Queso jalapeño,Guacamole,Cubitos de papa,Pasta ramen");
const REL=L("Pastor,Choriqueso,Hawaianas,Tres quesos");

/* Grupos de opciones: t título, s nombre corto, e emoji, l lista, n máximo incluido, min mínimo, x precio por cada elección extra */
const sab=(t,l,min=1,n=1)=>({t,s:"sabor",e:"🌶️",l,n,min});
const ref=(t,min=1)=>({t,s:"refresco",e:"🥤",l:REF,n:1,min});
const rel=(n,min=1)=>({t:"Relleno",s:"relleno",e:"🌯",l:REL,n,min});
const cub=(n,min=1)=>({t:"Cubierta",s:"cubierta",e:"🌽",l:CUB,n,min});
const ext={t:"Aderezo o unicel extra",s:"aderezo o unicel extra",e:"➕",l:L("Aderezo extra,Unicel extra"),n:0,x:5};
const bbq={t:"BBQ o sabor extra",s:"BBQ o sabor extra",e:"➕",l:L("BBQ o sabor extra"),n:0,x:15};
const calpis={t:"Cambia tu refresco por Calpis",s:"calpis",e:"🥛",l:L("Calpis en lugar de refresco"),n:0,x:10};
const v=(id,nombre,precio,d,o=[])=>({id,nombre,precio,d,o});

const variantes={
/* ---- Paquetes ---- */
"Combo Banda":[v("cb0","Combo Banda",250,"6 alitas + 8 boneless + papas grandes + refresco 1.75 L + 2 salsas a elegir",[sab("Salsas a elegir (2)",[...CLAS,...SABS],2,2),ref("Refresco 1.75 L")])],
"Maxi-Combo boneless y alitas":[v("mc0","Maxi-Combo",425,"12 alitas + 18 boneless + papas a la francesa grandes + refresco 1.75 L + 3 salsas a elegir",[sab("Salsas a elegir (3)",[...CLAS,...SABS],3,3),ref("Refresco 1.75 L")])],
"Paquetes exóticos":[
 v("pe0","Paquete de alitas",150,"6 piezas de alitas + papas + refresco 600 ml (Pepsi)",[sab("Elige un sabor",EXO)]),
 v("pe1","Paquete de boneless",150,"200 g de boneless + papas + refresco 600 ml (Manzana)",[sab("Elige un sabor",EXO)])],
/* ---- Combos ---- */
"Combos clásicos":[
 v("cc0","Alitas · 6 pzs",135,"6 pzs + papas + refresco 600 ml",[sab("Sabor de tus alitas",[...CLAS,...SABS],0),ref("Refresco 600 ml",0),calpis,ext,bbq]),
 v("cc1","Boneless · 200 g",135,"200 g + papas + refresco 600 ml",[sab("Sabor de tus boneless",[...CLAS,...SABS],0),ref("Refresco 600 ml",0),calpis,ext,bbq]),
 v("cc2","Chimichangas · 4 pzs",115,"4 pzs + papas + refresco 600 ml",[rel(2),ref("Refresco 600 ml",0),calpis,ext,bbq]),
 v("cc3","Salchipulpos · 12 pzs",100,"12 pzs + papas + refresco 600 ml",[ref("Refresco 600 ml",0),calpis,ext,bbq]),
 v("cc4","Banderillas coreanas · 2 pzs",125,"2 pzs + papas + refresco 600 ml",[cub(2),ref("Refresco 600 ml",0),calpis,ext,bbq]),
 v("cc5","Banderillas de queso · 2 pzs",115,"2 pzs + papas + refresco 600 ml",[ref("Refresco 600 ml",0),calpis,ext,bbq]),
 v("cc6","Banderillas c/ salchicha · 2 pzs",105,"2 pzs + papas + refresco 600 ml",[ref("Refresco 600 ml",0),calpis,ext,bbq]),
 v("cc7","Banderillas hawaianas · 2 pzs",105,"2 pzs + papas + refresco 600 ml · dip de mango habanero incluido",[ref("Refresco 600 ml",0),calpis,ext,bbq]),
 v("cc8","Banderillas de salchicha · 2 pzs",100,"2 pzs + papas + refresco 600 ml",[ref("Refresco 600 ml",0),calpis,ext,bbq])],
"Combos Dúo":[
 v("dd0","Dúo alitas · 4 pzs",95,"Alitas en una mitad + papas (100 g) en la otra",[sab("Sabor de tus alitas",[...CLAS,...SABS],0)]),
 v("dd1","Dúo boneless · 4 pzs",95,"Boneless en una mitad + papas (100 g) en la otra",[sab("Sabor de tus boneless",[...CLAS,...SABS],0)]),
 v("dd2","Dúo chimichangas · 2 pzs",60,"Chimichangas en una mitad + papas (100 g) en la otra",[rel(2)]),
 v("dd3","Dúo salchipulpos · 6 pzs",60,"Salchipulpos en una mitad + papas (100 g) en la otra"),
 v("dd4","Banderilla coreana · 1 pza",65,"1 pza + papas (100 g)",[cub(1)]),
 v("dd5","Banderilla de queso · 1 pza",60,"1 pza + papas (100 g)"),
 v("dd6","Banderilla hawaiana o queso con salchicha · 1 pza",55,"1 pza + papas (100 g)",[sab("Elige tu banderilla",L("Hawaiana,Queso con salchicha"))]),
 v("dd7","Banderilla de salchicha · 1 pza",50,"1 pza + papas (100 g)")].map(x=>({...x,o:[...x.o,{t:"Agrega refresco Pepsi 400 mL",s:"refresco Pepsi 400 mL",e:"🥤",l:L("Refresco Pepsi 400 mL"),n:0,x:15},ext,bbq]})),
"Combo Korean Total":[v("kt0","Combo Korean Total",300,"5 banderillas coreanas premium (una de cada sabor: Flamin' Hot, queso jalapeño, cubitos de papa, ramen crujiente y guacamole) + 2 papas a la francesa chicas + 2 vasos de Calpis")],
"Combo Yin Yang coreanas":[v("yy0","Combo Yin Yang",150,"1 banderilla salada + 1 banderilla dulce + papas a la francesa chicas + 1 Calpis de 16 oz",[sab("Banderilla salada",L("Flamin' Hot,Queso jalapeño,Guacamole,Cubitos de papa,Ramen")),sab("Banderilla dulce",L("Kinder Delice,Bubulubu,Mamut"))])],
/* ---- Banderillas ---- */
"Banderillas coreanas":[
 v("bc0","De salchicha o queso con salchicha",35,"Precio por banderilla",[sab("Relleno",L("Salchicha,Queso con salchicha")),cub(1)]),
 v("bc1","De puro queso",40,"Precio por banderilla",[cub(1)])],
"Banderillas clásicas":[
 ["Suave","Tempura clásico",[["Salchicha",20],["Queso con salchicha",25],["Hawaiana (salchicha, queso y piña)",25],["Queso manchego",30]]],
 ["Crujiente","Tempura empanizada con panko",[["Salchicha",25],["Queso con salchicha",30],["Hawaiana (salchicha, queso y piña)",30],["Queso manchego",35]]]
].flatMap(([t,d,l],i)=>l.map(([n,p],j)=>v("bk"+i+j,`${t} · ${n}`,p,`${d}, fritas en aceite`,[{t:"Agrega papas y refresco por $40",s:"papas y refresco",e:"🍟",l:L("Porción de papas + refresco 400 ml"),n:0,x:40},ref("Refresco 400 ml (si agregas el combo)",0)]))),
"Banderillas dulces":[v("bd0","Pastelito Kinder Delice",45,"Banderilla dulce"),v("bd1","Bubulubu",40,"Banderilla dulce"),v("bd2","Mamut",40,"Banderilla dulce")],
/* ---- Alitas y boneless ---- */
"Alitas con actitud":[
 v("al0","Clásicas · 6 alitas",80,"Orden de 6 alitas",[sab("Elige tu sabor",CLAS)]),
 v("al1","Sabores · 6 alitas",90,"Orden de 6 alitas",[sab("Elige tu sabor",SABS)]),
 v("al2","Exóticas · 6 alitas",100,"Orden de 6 alitas",[sab("Elige tu sabor",EXO)])],
"Boneless con actitud":[
 v("bo0","Clásicos · 200 g",90,"Orden de 200 g",[sab("Elige tu sabor",CLAS)]),
 v("bo1","Sabores · 200 g",90,"Orden de 200 g",[sab("Elige tu sabor",SABS)]),
 v("bo2","Exóticos · 200 g",100,"Orden de 200 g",[sab("Elige tu sabor",EXO)])],
/* ---- Papas ---- */
"Papas a la francesa":[["Chicas",40],["Medianas",50],["Jumbo",85]].map(([n,p],i)=>v("pf"+i,`Papas a la francesa ${n.toLowerCase()}`,p,"Cambia el sabor de tus papas por +$15",[{t:"Cambia el sabor de tus papas",s:"sabor",e:"🧂",l:PSAB,n:0,x:15}])),
"Papas gajo":[["Chicas",60],["Grandes",100]].map(([n,p],i)=>v("pg"+i,`Papas gajo ${n.toLowerCase()}`,p,"Con el sabor que elijas",[sab("Sabor",PSAB,0)])),
"Papas fritas":[v("pr0","Bolsa chica",20,"Papas fritas",[sab("Sabor",PAPAS12)]),v("pr1","Bolsa de 250 g",60,"Papas fritas",[sab("Sabor",PAPAS12)])],
"Papas locas":[["Chicas",30],["Grandes",40]].map(([n,p],i)=>v("pl"+i,`Papas locas ${n.toLowerCase()}`,p,"Elige tus sabores",[sab("Sabores",L("Maggi,Tajín,Chamoy,Valentina,Botanera,Búfalo,Limón"),1,7),{t:"Agrega queso",s:"queso",e:"🧀",l:L("Queso"),n:0,x:5}])),
"Nachos":[v("na0","Nachos",40,"Queso, catsup, salsa o chiles",[sab("Elige tus toppings",L("Queso,Catsup,Salsa,Chiles"),0,4)])],
/* ---- Antojos y bebidas ---- */
"Chimichangas":[v("ch0","Chimichanga",15,"Precio por pieza",[rel(1)])],
"Salchipulpos":[v("sp0","Salchipulpos · 6 pzs",40,"Orden de 6 piezas")],
"Refrescos":[["400 ml",20],["600 ml",25],["1.7 litros",50],["3 litros",65]].map(([n,p],i)=>v("rf"+i,`Refresco ${n}`,p,"Pepsi, Manzana, Mirinda, 7up, Squirt o Sangría",[ref("Sabor")])),
"Calpis":[v("ca0","Calpis 16 oz (500 ml)",35,"Vaso individual")]
};

/* Estación de cocina / impresora por producto (ids técnicos: alitas, tacos, postres, caja). */
const RUTA={"Combo Banda":"alitas","Maxi-Combo boneless y alitas":"alitas","Paquetes exóticos":"alitas","Combos clásicos":"alitas","Combos Dúo":"alitas","Alitas con actitud":"alitas","Boneless con actitud":"alitas","Papas a la francesa":"alitas","Papas gajo":"alitas","Papas fritas":"alitas","Papas locas":"alitas",
"Combo Korean Total":"tacos","Combo Yin Yang coreanas":"tacos","Banderillas coreanas":"tacos","Banderillas clásicas":"tacos","Chimichangas":"tacos","Salchipulpos":"tacos","Nachos":"tacos",
"Banderillas dulces":"postres","Refrescos":"caja","Calpis":"caja"};

/* Condiciones por producto (tomadas de los flyers) */
const COC="Cocción al momento. Tiempo aproximado: 25 a 35 min.";
const meta={
"Combo Banda":{p1:"Tu combo",c:["Incluye 6 alitas, 8 boneless, papas grandes, refresco de 1.75 L y 2 salsas a elegir."]},
"Maxi-Combo boneless y alitas":{p1:"Tu combo",c:["Incluye 12 alitas, 18 boneless, papas a la francesa grandes, refresco de 1.75 L y 3 salsas a elegir."]},
"Paquetes exóticos":{p1:"Elige tu paquete",c:["Cada paquete incluye alitas (6 piezas) o boneless (200 g), papas y refresco de 600 ml.",COC]},
"Combos clásicos":{p1:"Elige tu combo",c:["Todos los combos incluyen papas y refresco de 600 ml.","Aderezos o salsas aparte se cobrarán $15 extras.","Aderezos extras $5 · Unicel extra $5 · BBQ o sabores extra $15.","Cambia tu refresco por Calpis por solo +$10 más."]},
"Combos Dúo":{p1:"Elige tu dúo",c:["Platillo en una mitad y papas de 100 g en la otra.","Aderezos y unicels extras $5 · Salsas BBQ extras $15.","Agrega refresco Pepsi de 400 mL por $15."]},
"Combo Korean Total":{p1:"Tu combo",c:["Edición especial: estilo coreano, sabor de barrio."]},
"Combo Yin Yang coreanas":{p1:"Tu combo",c:["Un solo antojo, el equilibrio perfecto: una salada y una dulce."]},
"Banderillas coreanas":{p1:"Elige tu banderilla",c:["Banderillas coreanas estilo Korean Style, con la cubierta que elijas."]},
"Banderillas clásicas":{p1:"Elige tu banderilla",c:["Suaves: tempura clásico, fritas en aceite.","Crujientes: tempura y empanizadas con panko, fritas en aceite.","Agrega por solo $40 una porción de papas y un refresco de 400 ml."]},
"Banderillas dulces":{p1:"Elige tu banderilla",c:["El antojo también es dulce."]},
"Alitas con actitud":{p1:"Elige tu tipo de sabor",c:[COC,"Papas con historia, sabor de barrio."]},
"Boneless con actitud":{p1:"Elige tu tipo de sabor",c:[COC,"Papas con historia, sabor de barrio."]},
"Papas a la francesa":{p1:"Elige tu tamaño",c:["Cambia el sabor de tus papas por +$15."]},
"Papas gajo":{p1:"Elige tu tamaño",c:["Crujientes y con el sabor que elijas."]},
"Papas fritas":{p1:"Elige tu bolsa",c:["Crujientes, frescas y con el mejor sabor."]},
"Papas locas":{p1:"Elige tu tamaño",c:["+$5 agrega queso."]},
"Nachos":{p1:"Tus nachos",c:["Queso, catsup, salsa o chiles."]},
"Chimichangas":{p1:"Tu chimichanga",c:["Pastor, choriqueso, hawaianas o tres quesos. Precio por pieza."]},
"Salchipulpos":{p1:"Tu orden",c:["Orden de 6 piezas."]},
"Refrescos":{p1:"Elige tu tamaño",c:["Pepsi, Manzana, Mirinda, 7up, Squirt o Sangría."]},
"Calpis":{p1:"Tu Calpis",c:["Cambia tu refresco por Calpis en combos clásicos por solo +$10 más."]}
};

/* Sabores (sección "Nuestros sabores" del menú) */
const SABORES=[
 {t:"Clásicos",n:"Los de siempre, los que nunca fallan.",l:CLAS.map(([a])=>[a,""])},
 {t:"Sabores",n:"Más sabor, más flow, más antojo.",l:SABS.map(([a])=>[a,""])},
 {t:"Exóticos",n:"Sabores que no encuentras en cualquier lado.",l:[["Honey Dragon","Inspirada en las sopas instantáneas coreanas extremadamente picantes."],["Ajo parmesano","Crema de ajo con queso parmesano."],["Cajún","Especias del sur de Estados Unidos."],["Blue cheese","Salsa cremosa de queso azul."],["Mezcal chilmón","Mezcal, chile y limón. México en una alita."],["BBQ whisky","BBQ con un toque de whisky."]]}
];

const cats=[
 {id:"paquetes",nombre:"Paquetes",nota:"Pa’ toda la banda",thumb:"th-paquetes.jpg",promos:[["combo-banda.jpg","Combo Banda"],["maxi-combo.jpg","Maxi-Combo boneless y alitas"],["paquetes-exoticos.jpg","Paquetes exóticos"]]},
 {id:"combos",nombre:"Combos",nota:"Cada quien lo suyo",thumb:"th-combos.jpg",promos:[["combo-korean-total.jpg","Combo Korean Total"],["combos-clasicos.jpg","Combos clásicos"],["combo-yin-yang.jpg","Combo Yin Yang coreanas"],["combos-duo.jpg","Combos Dúo"]]},
 {id:"banderillas",nombre:"Banderillas",nota:"Estilo coreano, sabor de barrio",thumb:"th-banderillas.jpg",promos:[["banderillas-coreanas.jpg","Banderillas coreanas"],["banderillas-dulces.jpg","Banderillas dulces"],["banderillas-clasicas.jpg","Banderillas clásicas"]]},
 {id:"alitas",nombre:"Alitas y boneless",nota:"Con actitud",thumb:"th-alitas.jpg",promos:[["alitas.jpg","Alitas con actitud"],["boneless.jpg","Boneless con actitud"]]},
 {id:"papas",nombre:"Papas",nota:"Crujientes y frescas",thumb:"th-papas.jpg",promos:[["papas-locas.jpg","Papas locas"],["papas-francesa.jpg","Papas a la francesa"],["papas-gajo.jpg","Papas gajo"],["papas-fritas.jpg","Papas fritas"],["nachos.jpg","Nachos"]]},
 {id:"antojos",nombre:"Antojos y bebidas",nota:"¡Pásate, chilango!",thumb:"th-antojos.jpg",promos:[["chimichangas.jpg","Chimichangas"],["salchipulpos.jpg","Salchipulpos"],["calpis.jpg","Calpis"],["refrescos.jpg","Refrescos"]]}
];
const sinCategoria=[];
Object.entries(variantes).forEach(([k,l])=>{
  const c=RUTA[k];if(!c)sinCategoria.push(k);
  l.forEach(x=>{x.categoria=c||"alitas";x.basePrecio=x.precio;x.agotado=false});
});
if(sinCategoria.length)console.warn("Productos sin categoría:",sinCategoria);

const MENU_CACHE_KEY="lcp_menu_cache";
function applyOverride(data,save=true){
  if(!data||typeof data!=="object")return false;
  const prices=data.prices&&typeof data.prices==="object"?data.prices:{};
  const disabled=data.disabled&&typeof data.disabled==="object"?data.disabled:{};
  Object.values(variantes).forEach(list=>list.forEach(v=>{
    const p=Number(prices[v.id]);
    v.precio=Number.isFinite(p)&&p>0?p:v.basePrecio;
    v.agotado=!!disabled[v.id];
  }));
  if(Array.isArray(data.dips)&&data.dips.length===3){
    const valid=data.dips.every(d=>Array.isArray(d)&&typeof d[0]==="string"&&Number.isFinite(Number(d[1]))&&Number(d[1])>=0);
    if(valid)BW.cfg.dips=data.dips.map(([n,p])=>[n,Number(p)]);
  }
  if(Number.isFinite(Number(data.min))&&Number(data.min)>0)BW.cfg.min=Number(data.min);
  BW.catalog.menuVersion=Number(data.version)||0;
  BW.catalog.menuUpdatedAt=Number(data.updatedAt)||0;
  if(save){try{localStorage.setItem(MENU_CACHE_KEY,JSON.stringify(data))}catch(_){}}
  return true;
}
function loadCachedMenu(){
  try{const raw=localStorage.getItem(MENU_CACHE_KEY);if(raw)applyOverride(JSON.parse(raw),false)}catch(_){}
}
function snapshotPrices(){
  const prices={},disabled={};
  Object.values(variantes).forEach(list=>list.forEach(v=>{prices[v.id]=v.precio;if(v.agotado)disabled[v.id]=true}));
  return{prices,disabled,dips:BW.cfg.dips,min:BW.cfg.min};
}
BW.catalog={sinCategoria,variantes,cats,meta,heat:HEAT,sabores:SABORES,menuVersion:0,menuUpdatedAt:0,applyOverride,loadCachedMenu,snapshotPrices};
loadCachedMenu();
})();
