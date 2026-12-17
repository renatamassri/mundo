/* Catálogo editable: el índice de cada opción corresponde a su dibujo en draw.js. */
window.Renata = (() => {
  const names = {
    species:['Persona','Gatito','Conejo','Perrito','Dinosaurio'],
    face:['Redonda','Ovalada','Corazón','Suave','Ancha'],
    hair:['Sin pelo','Flequillo','Melena','Rulos','Dos colitas','Rodete','Trenzas','Corto','Puntas','Ondas'],
    eyes:['Brillantes','Almendra','Dormilones','Redondos','Estrellas','Guiño','Grandes','Alegres'],
    nose:['Botón','Chiquita','Redonda','Triángulo','Pecas'],
    mouth:['Sonrisa','Sonrisota','Boquita','Traviesa','Corazón','Asombro'],
    top:['Remera','Buzo','Camisa','Chaleco','Vestido','Campera','Jardinero','Rayas','Estrellitas','Monstruo','Vestido de fiesta','Vestido de flores','Vestido de ballet','Vestido de gala','Vestido a lunares','Vestido arcoíris','Vestido jardinero'],
    bottom:['Pantalón','Short','Falda','Jean roto','Acampanado','Leggings','Pantalón cargo','Tutú','Bombacha','Jogging','Palazzo','Pijama','Jean con parches','Short con tiradores','Pantalón a cuadros'],
    shoes:['Zapatillas','Botas','Pantuflas','Converse','Zapatos','Arcoíris','Garras','Patines'],
    hat:['Ninguno','Gorrito','Boina','Gorra','Corona','Galera','Sombrero','Orejas','Tiara','Corona real','Casco espacial','Sombrero gaucho','Casco de aviadora','Sombrero pirata'],
    glasses:['Ninguno','Redondos','Corazón','Rectangulares','De sol','Estrellas','Monóculo'],
    scarf:['Ninguna','Bufanda','Lazo','Pañuelo','Bufanda larga','Rayada','Cuello','Moño'],
    extra:['Ninguno','Mochila','Alas','Varita','Cartera','Guitarra','Flor','Capa'],
    costume:['Sin disfraz','Astronauta','Momia','Gaucho','Zombi','Aviadora','Superhéroe','Princesa','Reina','Mago','Pirata'],
    earrings:['Sin aros','Argollitas','Perlas','Estrellas','Corazones','Flores','Gotas','Lunas','Aros largos','Mariposas'],
    bracelet:['Sin pulsera','Brazalete','Perlitas','Estrellas','Corazones','Reloj','Pulseras dobles','Flores'],
    necklace:['Sin collar','Perlas','Corazón','Estrella','Gargantilla','Medallón','Cristal','Luna','Collar de flores'],
    rings:['Sin anillos','Alianza','Diamante','Corazón','Estrella','Flor','Luna','Anillos dobles'],
    gloves:['Sin guantes','Manoplas','Largos','Sin dedos','De astronauta','De gala','Rayados','Garras'],
    scene:['Jardín','Playa','Espacio','Arcoíris','Bosque','Nieve','Estudio','Castillo']
  };
  const categories={
    species:['Tipo de personaje','Tipo'],face:['Forma de la cara','Cara'],hair:['Peinados','Pelo'],eyes:['Ojos','Ojos'],nose:['Nariz y pecas','Nariz'],mouth:['Expresiones','Boca'],body:['Proporciones','Cuerpo'],
    costume:['Disfraces completos','Disfraces'],earrings:['Aros y aritos','Aritos'],bracelet:['Pulseras y relojes','Pulseras'],necklace:['Collares','Collares'],rings:['Anillos','Anillos'],gloves:['Guantes','Guantes'],
    top:['Prendas de arriba','Arriba'],bottom:['Prendas de abajo','Abajo'],shoes:['Calzado','Calzado'],hat:['Gorros y sombreros','Gorros'],glasses:['Anteojos','Anteojos'],scarf:['Bufandas y lazos','Bufandas'],extra:['Accesorios especiales','Extras'],scene:['Fondos','Fondos'],album:['Mi álbum','Álbum']
  };
  const tabs=[['person','😊','Personaje',['species','face','hair','eyes','nose','mouth','body']],['clothes','👕','Ropa',['top','bottom','shoes','costume']],['accessories','🎀','Accesorios',['hat','glasses','scarf','extra','gloves']],['jewelry','💎','Joyas',['earrings','bracelet','necklace','rings']],['background','🌈','Escena',['scene']],['album','📒','Álbum',['album']]];
  const colorKeys={species:'skin',face:'skin',hair:'hairColor',eyes:'eyeColor',top:'topColor',bottom:'bottomColor',shoes:'shoeColor',hat:'hatColor',glasses:'glassesColor',scarf:'scarfColor',extra:'extraColor',costume:'costumeColor',earrings:'earringColor',bracelet:'braceletColor',necklace:'necklaceColor',rings:'ringColor',gloves:'gloveColor'};
  const palette=['#f58eae','#e95c79','#f7af58','#fae27c','#9fce85','#66b8a4','#6aa6dd','#9a80d9','#dfb7f1','#fff4dc','#4f4768','#8c614d'];
  const skinPalette=['#ffdfbe','#efbc98','#d89669','#b77755','#80523f','#623f42','#fcdbec','#e7eff4','#baae9c','#e8ba69','#96c795','#ad94d8'];
  const hairPalette=['#624236','#372f3c','#b67848','#dfae69','#f6db9d','#9c4d42','#d788ad','#8b75c5','#6ec4bf','#a6ca79','#ffffff','#333c64'];
  const costumeColors=['#f58eae','#f2eee2','#e4d2a9','#9e584d','#95b77a','#a66f4a','#8a75d3','#ee9fc8','#7aa9cb','#7965a9','#bd625b'];
  const jewelPalette=['#f4c65a','#cbd4e2','#fff4dc','#dfa5c8','#9a80d9','#6aa6dd','#66b8a4','#f58eae','#e95c79','#f7af58','#4f4768','#ffffff'];
  const defaults={name:'Mi personaje',species:0,face:0,hair:2,eyes:0,nose:0,mouth:0,bodyWidth:1,bodyHeight:1,top:0,bottom:0,shoes:0,hat:0,glasses:0,scarf:0,extra:0,scene:0,costume:0,earrings:0,bracelet:0,necklace:0,rings:0,gloves:0,costumeColor:'#f58eae',earringColor:'#f4c65a',braceletColor:'#f4c65a',necklaceColor:'#f4c65a',ringColor:'#f4c65a',gloveColor:'#fff4dc',skin:'#efbc98',hairColor:'#624236',eyeColor:'#71564a',topColor:'#f58eae',bottomColor:'#6aa6dd',shoeColor:'#fff4dc',hatColor:'#f7af58',glassesColor:'#9a80d9',scarfColor:'#f58eae',extraColor:'#9a80d9'};
  return {names,categories,tabs,colorKeys,palette,skinPalette,hairPalette,costumeColors,jewelPalette,defaults};
})();
