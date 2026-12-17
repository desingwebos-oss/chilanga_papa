/* Configuración general del negocio. Aquí se cambian número, mínimo, redes, tipos de pedido y la conexión de pedidos (Firebase). */
window.BW={cfg:{
  nombre:"La Chilanga Papa",version:"7",wa:"525581198600",waVer:"55 8119 8600",
  min:250,max:99,
  LOCAL_LAT:19.47414969823295,LOCAL_LNG:-99.05980378994497,RADIO_ENTREGA_KM:1,
  /* MAC vacía = imprime en caja */
  impresoras:{caja:"66:32:38:23:B0:27",alitas:"",tacos:"",postres:""},
  categorias:[
    {id:"alitas",nombre:"Alitas, papas y combos",ico:"🍗"},
    {id:"tacos",nombre:"Banderillas y antojos",ico:"🌽"},
    {id:"postres",nombre:"Banderillas dulces",ico:"🍫"},
    {id:"caja",nombre:"Caja (Bebidas)",ico:"🥤"}
  ],
  roles:{
    admin:{nombre:"Administrador"},
    cocina_alitas:{nombre:"Chef Alitas",estacion:"alitas"},
    cocina_tacos:{nombre:"Chef Banderillas",estacion:"tacos"},
    cocina_postres:{nombre:"Chef Dulces",estacion:"postres"},
    repartidor:{nombre:"Repartidor"}
  },
  /* Precio por cada salsa/condimentador EXTRA (más allá de los incluidos). 0 = no se permiten extras. El menú no indica precio. */
  extra:{salsa:0,condimentador:0},
  esperaMs:180000,inactividadMs:600000,captcha:"NEZA",prefijo:"CP",
  colonias:[],
  redes:[
    {id:"ig",nombre:"Instagram",txt:"Instagram @lachilangapapa",url:"https://www.instagram.com/lachilangapapa"},
    {id:"fb",nombre:"Facebook",txt:"Facebook La Chilanga Papa",url:"https://www.facebook.com/share/19zR6GEAGN/"}
  ],
  dips:[],
  /* Tiempo estimado (empieza cuando la cocina confirma el pedido). */
  eta:{domicilio:"25 a 35 min",punto:"25 a 35 min",tienda:"25 a 35 min"},
  tipos:[
    {id:"tienda",nombre:"Recoger en tienda",ico:"🏪",nota:"Pasas por tu pedido a la tienda."},
    {id:"punto",nombre:"Punto de encuentro",ico:"🤝",lugar:"Punto de encuentro",ph:"Lugar donde nos vemos y referencias",nota:"Te entregamos en el punto que nos indiques."},
    {id:"domicilio",nombre:"Envío a domicilio",ico:"🛵",lugar:"Dirección completa",ph:"Calle, número, colonia y referencias",nota:"Pedido mínimo $250 · cobertura 1 km a la redonda de la tienda."}
  ],
  /* Seguimiento del pedido. "nueva" = el cliente lo envió y la cocina aún no lo confirma. */
  estados:[
    {id:"recibida",ico:"📥",nombre:"Recibida"},
    {id:"cocinando",ico:"🍳",nombre:"Cocinando"},
    {id:"lista",ico:"🛍️",nombre:"Orden lista"},
    {id:"enviada",ico:"🛵",nombre:"Enviada",nombreRecoger:"Lista para recoger",icoRecoger:"🛍️"},
    {id:"entregada",ico:"✅",nombre:"Entregada"}
  ],
  /* Conexión de pedidos. Pega aquí la configuración de tu proyecto Firebase (ver SETUP.md).
     Si apiKey queda vacío la app funciona en MODO PRUEBA: los pedidos solo se guardan en este navegador. */
  /* ⚠️ Las llaves de abajo son las del proyecto Firebase que ya tenías. Si La Chilanga Papa usará su propio proyecto, reemplázalas (SETUP.md). */
  backend:{
    firebase:{apiKey:"AIzaSyCQItRxrgLlVhgwT8DstzuHDp2Mn1zDJpc",authDomain:"bonywings-56d9c.firebaseapp.com",projectId:"bonywings-56d9c",appId:"1:727744159907:web:3be3b883ca86b65bac9f16"},
    coleccion:"pedidos",
    demoPass:"chilanga2026"
  }
}};
