// Contenido universal: sirve en cualquier bar o restorán.
// Cada frase: id, en (inglés), es (español), p (pronunciación aproximada en español), k (frase clave para "Modo turno").
// En la pronunciación: "z" = lengua entre los dientes (como "th"), "j" = j suave aspirada, la tilde marca dónde va la fuerza.
window.CORE_UNITS = [
  {
    id: "u1", icon: "👋", title: "Lo básico", desc: "Saludar, agradecer y pedir que repitan",
    tip: "Si no entiendes, no pasa nada: di \"Sorry, can you repeat that, please?\" Los turistas lo agradecen y te hablan más lento.",
    phrases: [
      { id: "hello", en: "Hi! Good evening.", es: "¡Hola! Buenas noches.", p: "jái! gud ívnin", k: 1 },
      { id: "welcome", en: "Welcome!", es: "¡Bienvenidos!", p: "uélcom!" },
      { id: "thanks", en: "Thank you.", es: "Gracias.", p: "zénk iu", k: 1 },
      { id: "yw", en: "You're welcome.", es: "De nada.", p: "iur uélcom" },
      { id: "please", en: "Please.", es: "Por favor.", p: "plíis" },
      { id: "moment", en: "One moment, please.", es: "Un momento, por favor.", p: "uán móument, plíis", k: 1 },
      { id: "repeat", en: "Sorry, can you repeat that, please?", es: "Perdón, ¿puede repetirlo, por favor?", p: "sóri, can iu ripít dat, plíis?", k: 1 },
      { id: "slowly", en: "Can you speak more slowly, please?", es: "¿Puede hablar más lento, por favor?", p: "can iu spík mor slóuli, plíis?", k: 1 },
      { id: "noproblem", en: "No problem.", es: "No hay problema.", p: "nóu próblem" },
      { id: "ofcourse", en: "Of course.", es: "Por supuesto.", p: "ov kórs" },
      { id: "rightback", en: "I'll be right back.", es: "Vuelvo enseguida.", p: "ail bi ráit bák", k: 1 },
      { id: "excuse", en: "Excuse me.", es: "Disculpe / Permiso.", p: "ekskiús mi" },
      { id: "enjoy", en: "Enjoy!", es: "¡Que lo disfrute!", p: "enyói!" },
      { id: "goodnight", en: "Have a good night!", es: "¡Que tenga buena noche!", p: "jav a gud náit!" }
    ]
  },
  {
    id: "u2", icon: "💵", title: "Números y precios", desc: "Decir precios en pesos sin enredarse",
    tip: "Ojo: thirTEEN (13) lleva la fuerza al final; THIRty (30) al inicio. Lo mismo con fifteen/fifty, sixteen/sixty. En inglés no se dice \"mil doscientos\": se dice \"one thousand two hundred\".",
    phrases: [
      { id: "n1", en: "One, two, three, four, five.", es: "Uno, dos, tres, cuatro, cinco.", p: "uán, tú, zrí, fór, fáiv" },
      { id: "n2", en: "Six, seven, eight, nine, ten.", es: "Seis, siete, ocho, nueve, diez.", p: "siks, séven, éit, náin, ten" },
      { id: "n3", en: "Eleven, twelve, thirteen, fifteen, twenty.", es: "Once, doce, trece, quince, veinte.", p: "iléven, tuélv, zertín, fiftín, tuénti" },
      { id: "n4", en: "Thirty, forty, fifty, sixty, seventy, eighty, ninety.", es: "Treinta, cuarenta, cincuenta, sesenta, setenta, ochenta, noventa.", p: "zérti, fórti, fífti, síksti, séventi, éiti, náinti" },
      { id: "n5", en: "One hundred. One thousand.", es: "Cien. Mil.", p: "uán jándred. uán záusand" },
      { id: "p1", en: "That's four thousand two hundred pesos.", es: "Son cuatro mil doscientos pesos.", p: "dats fór záusand tú jándred péisos", k: 1 },
      { id: "p2", en: "The total is twenty-five thousand pesos.", es: "El total es veinticinco mil pesos.", p: "de tóutal is tuénti fáiv záusand péisos", k: 1 },
      { id: "p3", en: "It's five thousand each.", es: "Son cinco mil cada uno.", p: "its fáiv záusand ích" },
      { id: "p4", en: "It's for two people.", es: "Es para dos personas.", p: "its for tú pípol" },
      { id: "p5", en: "Small or large?", es: "¿Chica o grande?", p: "smól or lárch?", k: 1 },
      { id: "p6", en: "Five or ten empanadas?", es: "¿Cinco o diez empanadas?", p: "fáiv or ten empanádas?" }
    ]
  },
  {
    id: "u3", icon: "🚪", title: "Recibir clientes", desc: "Saludar, ubicar en la mesa y entregar la carta",
    tip: "La primera impresión es todo: sonrisa, contacto visual y una frase corta. No necesitas más.",
    phrases: [
      { id: "howmany", en: "Table for how many?", es: "¿Mesa para cuántos?", p: "téibol for jáu méni?", k: 1 },
      { id: "reservation", en: "Do you have a reservation?", es: "¿Tiene reserva?", p: "du iu jav a reservéishon?", k: 1 },
      { id: "name", en: "What's the name, please?", es: "¿A nombre de quién?", p: "uáts de néim, plíis?" },
      { id: "inside", en: "Inside or outside?", es: "¿Adentro o afuera?", p: "insáid or autsáid?", k: 1 },
      { id: "follow", en: "Follow me, please.", es: "Sígame, por favor.", p: "fólou mi, plíis", k: 1 },
      { id: "menu", en: "Here's the menu.", es: "Aquí está la carta.", p: "jíers de méniu", k: 1 },
      { id: "server", en: "My name is {name}. I'll be your server tonight.", es: "Me llamo {name}. Yo los atiendo esta noche.", p: "mai néim is {name}. ail bi iur sérver tunáit" },
      { id: "sitany", en: "You can sit anywhere.", es: "Pueden sentarse donde quieran.", p: "iu can sit éniuer" },
      { id: "bar", en: "Would you like to sit at the bar?", es: "¿Quiere sentarse en la barra?", p: "ud iu láik tu sit at de bar?" },
      { id: "full", en: "Sorry, we're full right now.", es: "Lo siento, estamos llenos ahora.", p: "sóri, uír ful ráit náu" },
      { id: "wait", en: "The wait is about fifteen minutes.", es: "La espera es de unos quince minutos.", p: "de uéit is abáut fiftín mínits" },
      { id: "qr", en: "The menu is on the QR code.", es: "La carta está en el código QR.", p: "de méniu is on de kiú ar kóud" }
    ]
  },
  {
    id: "u4", icon: "📝", title: "Tomar el pedido", desc: "Preguntar, recomendar y confirmar",
    tip: "Truco de garzona pro: repite siempre el pedido al final (\"So, two beers and one burger. Correct?\"). Evita errores y te da seguridad.",
    phrases: [
      { id: "ready", en: "Are you ready to order?", es: "¿Están listos para pedir?", p: "ar iu rédi tu órder?", k: 1 },
      { id: "drink", en: "Can I get you something to drink?", es: "¿Les traigo algo para tomar?", p: "can ai guet iu sámzing tu drink?", k: 1 },
      { id: "what", en: "What would you like?", es: "¿Qué le gustaría?", p: "uát ud iu láik?", k: 1 },
      { id: "moretime", en: "Do you need more time?", es: "¿Necesitan más tiempo?", p: "du iu níid mor táim?" },
      { id: "recommend", en: "I recommend the pisco sour.", es: "Le recomiendo el pisco sour.", p: "ai rekoménd de písko sáuer", k: 1 },
      { id: "popular", en: "This one is very popular.", es: "Este es muy popular.", p: "dis uán is véri pópiular" },
      { id: "goodchoice", en: "Good choice!", es: "¡Buena elección!", p: "gud chóis!" },
      { id: "anything", en: "Anything else?", es: "¿Algo más?", p: "énizing els?", k: 1 },
      { id: "sides", en: "It comes with French fries or rice.", es: "Viene con papas fritas o arroz.", p: "it kams uiz french fráis or ráis", k: 1 },
      { id: "share", en: "Is it to share?", es: "¿Es para compartir?", p: "is it tu shér?" },
      { id: "confirm", en: "So, one burger and two beers. Correct?", es: "Entonces, una hamburguesa y dos cervezas. ¿Correcto?", p: "sóu, uán bérguer and tú bíirs. koréct?", k: 1 },
      { id: "bring", en: "I'll bring it right away.", es: "Se lo traigo altiro.", p: "ail bring it ráit euéi" },
      { id: "nothave", en: "Sorry, we don't have that today.", es: "Lo siento, hoy no tenemos eso.", p: "sóri, uí dóunt jav dat tudéi", k: 1 }
    ]
  },
  {
    id: "u5", icon: "🍹", title: "Bebidas y alcohol", desc: "Cervezas, tragos, hielo, happy hour y carnet",
    tip: "\"Draft beer\" es el schop. \"Neat\" es solo, sin hielo; \"on the rocks\" es con hielo. Y en Chile hay que pedir carnet si el cliente parece menor de 18.",
    phrases: [
      { id: "draft", en: "Draft or bottle?", es: "¿Schop o botella?", p: "draft or bótel?", k: 1 },
      { id: "beertypes", en: "We have lager, amber and IPA.", es: "Tenemos rubia, ámbar e IPA.", p: "uí jav láguer, ámber and ái pi éi" },
      { id: "ice", en: "With ice?", es: "¿Con hielo?", p: "uiz áis?", k: 1 },
      { id: "neat", en: "Neat or on the rocks?", es: "¿Solo o con hielo?", p: "nít or on de roks?" },
      { id: "mixer", en: "With Coke, Sprite, tonic or ginger ale?", es: "¿Con Coca, Sprite, tónica o ginger?", p: "uiz kóuk, spráit, tónik or yínyer éil?" },
      { id: "water", en: "Still or sparkling water?", es: "¿Agua sin gas o con gas?", p: "stil or spárkling uóter?", k: 1 },
      { id: "happy", en: "It's happy hour: two drinks for a special price.", es: "Es happy hour: dos tragos a precio especial.", p: "its jápi áuer: tú drinks for a spéshal práis", k: 1 },
      { id: "nonalc", en: "We have non-alcoholic cocktails.", es: "Tenemos cócteles sin alcohol.", p: "uí jav non-alkojólik kókteils" },
      { id: "id", en: "Can I see your ID, please?", es: "¿Me muestra su carnet, por favor?", p: "can ai sí iur ái dí, plíis?", k: 1 },
      { id: "strong", en: "It's a strong drink.", es: "Es un trago fuerte.", p: "its a strong drink" },
      { id: "sweet", en: "It's sweet and fruity.", es: "Es dulce y frutal.", p: "its suít and frúti" },
      { id: "another", en: "Another round?", es: "¿Otra ronda?", p: "anóder ráund?", k: 1 },
      { id: "cheers", en: "Cheers!", es: "¡Salud!", p: "chíirs!" },
      { id: "lastcall", en: "Last call! The bar closes in thirty minutes.", es: "¡Última ronda! El bar cierra en treinta minutos.", p: "last kol! de bar klóusis in zérti mínits" },
      { id: "cutoff", en: "I'm sorry, I can't serve you more alcohol.", es: "Lo siento, no puedo servirle más alcohol.", p: "aim sóri, ai kant serv iu mor álkojol" }
    ]
  },
  {
    id: "u6", icon: "🍟", title: "La comida", desc: "Explicar platos chilenos y lo que llevan",
    tip: "No traduzcas los nombres (chorrillana, empanada, Barros Luco): di el nombre en español y explica qué lleva. A los turistas les encanta.",
    phrases: [
      { id: "meats", en: "Beef, chicken, pork, fish, shrimp.", es: "Vacuno, pollo, cerdo, pescado, camarón.", p: "bíif, chíken, pork, fish, shrimp", k: 1 },
      { id: "veggies", en: "Tomato, avocado, onion, mushrooms, cheese.", es: "Tomate, palta, cebolla, champiñones, queso.", p: "toméito, avokádo, ónion, máshrums, chíis" },
      { id: "chorrillana", en: "Chorrillana is French fries with beef, onion and fried egg.", es: "La chorrillana es papas fritas con carne, cebolla y huevo frito.", p: "chorriyána is french fráis uiz bíif, ónion and fráid eg", k: 1 },
      { id: "forsharing", en: "It's for sharing.", es: "Es para compartir.", p: "its for shéring", k: 1 },
      { id: "sizes", en: "The small one is for two. The large one is for four.", es: "La chica es para dos. La grande es para cuatro.", p: "de smól uán is for tú. de lárch uán is for fór" },
      { id: "empanadas", en: "Empanadas are pastries filled with cheese, meat or seafood.", es: "Las empanadas son masas rellenas de queso, carne o mariscos.", p: "empanádas ar péistris fild uiz chíis, míit or sífud" },
      { id: "italiano", en: "Italiano means tomato, avocado and mayo, like the Italian flag.", es: "Italiano significa tomate, palta y mayo, como la bandera italiana.", p: "italiáno míins toméito, avokádo and méio, láik di itálian flag" },
      { id: "pobre", en: "A lo pobre means with fries, fried onions and fried eggs.", es: "A lo pobre significa con papas fritas, cebolla frita y huevo frito.", p: "a lo póbre míins uiz fráis, fráid ónions and fráid egs" },
      { id: "mechada", en: "Mechada is slow-cooked shredded beef.", es: "La mechada es carne deshilachada cocinada lento.", p: "mecháda is slóu-kukt shrédid bíif" },
      { id: "luco", en: "Barros Luco is a beef and melted cheese sandwich.", es: "El Barros Luco es un sándwich de carne con queso derretido.", p: "bárros lúco is a bíif and méltid chíis sánduich" },
      { id: "spicy", en: "It's a little spicy.", es: "Es un poco picante.", p: "its a lítel spáisi", k: 1 },
      { id: "meat", en: "How would you like your meat? Medium or well done?", es: "¿Cómo quiere la carne? ¿A punto o bien cocida?", p: "jáu ud iu láik iur míit? mídium or uél dan?" },
      { id: "pebre", en: "Pebre is a Chilean salsa with tomato, onion and cilantro.", es: "El pebre es una salsa chilena con tomate, cebolla y cilantro.", p: "pébre is a chílean sálsa uiz toméito, ónion and silántro" }
    ]
  },
  {
    id: "u7", icon: "⚠️", title: "Alergias y dietas", desc: "Lo más importante: la seguridad del cliente",
    tip: "Si no estás 100% segura de un ingrediente, NUNCA digas \"yes\". Di \"Let me check with the kitchen\" y pregunta. Una alergia puede ser grave.",
    phrases: [
      { id: "allergies", en: "Do you have any allergies?", es: "¿Tiene alguna alergia?", p: "du iu jav éni álerchis?", k: 1 },
      { id: "check", en: "Let me check with the kitchen.", es: "Déjeme consultar con la cocina.", p: "let mi chek uiz de kíchen", k: 1 },
      { id: "vegetarian", en: "This dish is vegetarian.", es: "Este plato es vegetariano.", p: "dis dish is veyetérian", k: 1 },
      { id: "nomeat", en: "It has no meat, but it has cheese.", es: "No tiene carne, pero tiene queso.", p: "it jas nóu míit, bat it jas chíis" },
      { id: "egg", en: "The pisco sour has egg white.", es: "El pisco sour tiene clara de huevo.", p: "de písko sáuer jas eg uáit", k: 1 },
      { id: "dairy", en: "It has dairy: milk and cream.", es: "Tiene lácteos: leche y crema.", p: "it jas déiri: milk and kríim" },
      { id: "gluten", en: "It has gluten.", es: "Tiene gluten.", p: "it jas glúten" },
      { id: "shrimp", en: "It has shrimp.", es: "Tiene camarón.", p: "it jas shrimp" },
      { id: "without", en: "Without onion? No problem.", es: "¿Sin cebolla? No hay problema.", p: "uizáut ónion? nóu próblem", k: 1 },
      { id: "side", en: "The sauce on the side?", es: "¿La salsa aparte?", p: "de sos on de sáid?" },
      { id: "notspicy", en: "It's not spicy.", es: "No es picante.", p: "its not spáisi" }
    ]
  },
  {
    id: "u8", icon: "🍽️", title: "Durante la comida", desc: "Atender la mesa mientras comen y toman",
    tip: "Pasa por la mesa 2 o 3 minutos después de servir y pregunta \"How is everything?\". Es la frase que más propina genera.",
    phrases: [
      { id: "hereyougo", en: "Here you go.", es: "Aquí tiene.", p: "jíir iu góu", k: 1 },
      { id: "careful", en: "Careful, the plate is hot.", es: "Cuidado, el plato está caliente.", p: "kérful, de pléit is jot", k: 1 },
      { id: "howis", en: "How is everything?", es: "¿Cómo está todo?", p: "jáu is évrizing?", k: 1 },
      { id: "take", en: "Can I take this?", es: "¿Puedo retirar esto?", p: "can ai téik dis?", k: 1 },
      { id: "finished", en: "Are you finished?", es: "¿Terminaron?", p: "ar iu fínisht?" },
      { id: "onemore", en: "Would you like another one?", es: "¿Quiere otro?", p: "ud iu láik anóder uán?", k: 1 },
      { id: "napkins", en: "Here are some napkins.", es: "Aquí tiene servilletas.", p: "jíir ar sam nápkins" },
      { id: "bathroom", en: "The bathroom is at the back, on the left.", es: "El baño está al fondo, a la izquierda.", p: "de bázrum is at de bak, on de left", k: 1 },
      { id: "togo", en: "Would you like it to go?", es: "¿Se lo envuelvo para llevar?", p: "ud iu láik it tu góu?" },
      { id: "smoke", en: "Smoking is only allowed outside.", es: "Solo se puede fumar afuera.", p: "smóuking is ónli aláud autsáid" },
      { id: "wifi", en: "The Wi-Fi password is on the menu.", es: "La clave del Wi-Fi está en la carta.", p: "de uái-fái pásuerd is on de méniu" }
    ]
  },
  {
    id: "u9", icon: "💳", title: "La cuenta y la propina", desc: "Cobrar, dividir y explicar la propina",
    tip: "Muchos turistas no saben que en Chile la propina es un 10% sugerido. Explícalo con amabilidad: \"The tip is not included. It's ten percent.\"",
    phrases: [
      { id: "bill", en: "Here's the bill.", es: "Aquí está la cuenta.", p: "jíirs de bil", k: 1 },
      { id: "together", en: "Together or separate?", es: "¿Juntos o separado?", p: "tuguéder or sépareit?", k: 1 },
      { id: "split", en: "How do you want to split it?", es: "¿Cómo quieren dividirla?", p: "jáu du iu uánt tu split it?" },
      { id: "card", en: "Card or cash?", es: "¿Tarjeta o efectivo?", p: "kard or kash?", k: 1 },
      { id: "debit", en: "Debit or credit?", es: "¿Débito o crédito?", p: "débit or krédit?" },
      { id: "tap", en: "You can tap your card here.", es: "Puede acercar su tarjeta aquí.", p: "iu can tap iur kard jíir", k: 1 },
      { id: "tip", en: "The tip is not included. It's ten percent.", es: "La propina no está incluida. Es el diez por ciento.", p: "de tip is not inklúdid. its ten persént", k: 1 },
      { id: "addtip", en: "Would you like to add the ten percent tip?", es: "¿Desea agregar el diez por ciento de propina?", p: "ud iu láik tu ad de ten persént tip?", k: 1 },
      { id: "change", en: "Here's your change.", es: "Aquí está su vuelto.", p: "jíirs iur chéinch" },
      { id: "receipt", en: "Do you need a receipt?", es: "¿Necesita boleta?", p: "du iu níid a risít?" },
      { id: "pesos", en: "Sorry, we only accept Chilean pesos.", es: "Lo siento, solo aceptamos pesos chilenos.", p: "sóri, uí ónli aksépt chílean péisos" },
      { id: "comeback", en: "Thank you! Come back soon!", es: "¡Gracias! ¡Vuelvan pronto!", p: "zénk iu! kam bak súun!", k: 1 }
    ]
  },
  {
    id: "u10", icon: "🙏", title: "Problemas y reclamos", desc: "Disculparse y solucionar con calma",
    tip: "Ante un reclamo: 1) disculpa (\"I'm so sorry\"), 2) solución (\"Let me change it for you\"), 3) tiempo (\"Five minutes\"). Nunca discutas.",
    phrases: [
      { id: "sorry", en: "I'm so sorry.", es: "Lo siento mucho.", p: "aim sóu sóri", k: 1 },
      { id: "fix", en: "I'll fix it right away.", es: "Lo soluciono enseguida.", p: "ail fiks it ráit euéi", k: 1 },
      { id: "changeit", en: "Let me change it for you.", es: "Déjeme cambiárselo.", p: "let mi chéinch it for iu", k: 1 },
      { id: "sorrywait", en: "Sorry for the wait.", es: "Perdón por la espera.", p: "sóri for de uéit", k: 1 },
      { id: "fivemin", en: "Your food will be ready in five minutes.", es: "Su comida estará lista en cinco minutos.", p: "iur fud uil bi rédi in fáiv mínits" },
      { id: "mistake", en: "Sorry, that's my mistake.", es: "Perdón, fue mi error.", p: "sóri, dats mai mistéik" },
      { id: "understand", en: "I understand.", es: "Entiendo.", p: "ai anderstánd" },
      { id: "manager", en: "Let me call my manager.", es: "Déjeme llamar a mi encargado.", p: "let mi kol mai mánayer" },
      { id: "kitchen", en: "Sorry, the kitchen is closed.", es: "Lo siento, la cocina está cerrada.", p: "sóri, de kíchen is klóusd" },
      { id: "closing", en: "We're closing soon.", es: "Vamos a cerrar pronto.", p: "uír klóusing súun" }
    ]
  },
  {
    id: "u11", icon: "💬", title: "Conversar con el cliente", desc: "Charla simple que sube las propinas",
    tip: "Decir \"I'm learning English\" es un superpoder: los turistas se vuelven pacientes y simpáticos contigo.",
    phrases: [
      { id: "from", en: "Where are you from?", es: "¿De dónde son?", p: "uér ar iu from?", k: 1 },
      { id: "first", en: "Is this your first time in Chile?", es: "¿Es su primera vez en Chile?", p: "is dis iur ferst táim in chíli?", k: 1 },
      { id: "howlong", en: "How long are you staying?", es: "¿Cuánto tiempo se quedan?", p: "jáu long ar iu stéing?" },
      { id: "welcomechile", en: "Welcome to Chile!", es: "¡Bienvenidos a Chile!", p: "uélcom tu chíli!" },
      { id: "likefood", en: "Do you like Chilean food?", es: "¿Le gusta la comida chilena?", p: "du iu láik chílean fud?" },
      { id: "visit", en: "You should visit Valparaíso.", es: "Deberían visitar Valparaíso.", p: "iu shud vísit valparaíso" },
      { id: "spanish", en: "Your Spanish is very good!", es: "¡Su español es muy bueno!", p: "iur spánish is véri gud!" },
      { id: "taxi", en: "You can take an Uber or a taxi.", es: "Pueden tomar un Uber o un taxi.", p: "iu can téik an úber or a táksi" },
      { id: "metro", en: "The metro station is very close.", es: "La estación de metro está muy cerca.", p: "de métrou stéishon is véri klóus" },
      { id: "phone", en: "Be careful with your phone on the street.", es: "Cuidado con el celular en la calle.", p: "bi kérful uiz iur fóun on de strít" },
      { id: "learning", en: "I'm learning English.", es: "Estoy aprendiendo inglés.", p: "aim lérning ínglish", k: 1 },
      { id: "myenglish", en: "Sorry, my English is not very good.", es: "Perdón, mi inglés no es muy bueno.", p: "sóri, mai ínglish is not véri gud", k: 1 }
    ]
  },
  {
    id: "u12", icon: "👂", title: "Lo que te dirán los clientes", desc: "Entender lo que piden (escuchar es la mitad)",
    listen: true,
    tip: "No necesitas decir estas frases, solo reconocerlas al oído. Escúchalas varias veces con distintos acentos.",
    phrases: [
      { id: "check", en: "Can we get the check, please?", es: "¿Nos trae la cuenta, por favor?" },
      { id: "recommend", en: "What do you recommend?", es: "¿Qué me recomienda?" },
      { id: "restroom", en: "Where's the restroom?", es: "¿Dónde está el baño?" },
      { id: "split", en: "Can we split the bill?", es: "¿Podemos dividir la cuenta?" },
      { id: "tipincl", en: "Is the tip included?", es: "¿La propina está incluida?" },
      { id: "couldi", en: "Could I have a pisco sour?", es: "¿Me podría dar un pisco sour?" },
      { id: "illhave", en: "I'll have the burger.", es: "Yo quiero la hamburguesa." },
      { id: "round", en: "Another round, please!", es: "¡Otra ronda, por favor!" },
      { id: "allergic", en: "I'm allergic to shrimp.", es: "Soy alérgico al camarón." },
      { id: "whatsin", en: "What's in it?", es: "¿Qué lleva?" },
      { id: "cards", en: "Do you take cards?", es: "¿Aceptan tarjeta?" },
      { id: "noice", en: "No ice, please.", es: "Sin hielo, por favor." },
      { id: "isstrong", en: "Is it strong?", es: "¿Es fuerte?" },
      { id: "happytime", en: "Until what time is happy hour?", es: "¿Hasta qué hora es el happy hour?" },
      { id: "vegopt", en: "Do you have anything vegetarian?", es: "¿Tienen algo vegetariano?" },
      { id: "same", en: "Same again, please.", es: "Lo mismo otra vez, por favor." },
      { id: "togo", en: "Can I get this to go?", es: "¿Me lo puede envolver para llevar?" },
      { id: "wifi", en: "Do you have Wi-Fi?", es: "¿Tienen Wi-Fi?" }
    ]
  }
];
