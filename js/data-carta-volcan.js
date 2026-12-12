// Carta precargada: Bar Volcán (Av. Manuel Montt 282, Providencia). Fuente: barvolcan282.cl
// Cada ítem: id, name, cat, price (precio base), happy (precio happy hour, 2 tragos), sizes ([chica, grande]),
// en (cómo explicarlo en inglés), es (lo mismo en español).
// La app permite borrar esta carta y crear la de otro bar.
window.CARTA_VOLCAN = {
  bar: "Bar Volcán",
  items: [
    // ---------- CERVEZAS ----------
    { id: "stella", cat: "cerveza", name: "Stella Artois", price: 4200, happy: 7300, en: "It's a lager beer, draft, half a liter.", es: "Es cerveza rubia de schop, medio litro." },
    { id: "heineken", cat: "cerveza", name: "Heineken", price: 4200, happy: 7300, en: "It's a lager beer, draft, half a liter.", es: "Es cerveza rubia de schop, medio litro." },
    { id: "royal", cat: "cerveza", name: "Royal", price: 4200, happy: 7300, en: "It's a Chilean lager beer, draft.", es: "Es una cerveza rubia chilena de schop." },
    { id: "torobayo", cat: "cerveza", name: "Kunstmann Torobayo", price: 5000, happy: 8900, en: "It's a Chilean amber beer from the south.", es: "Es una cerveza ámbar chilena del sur." },
    { id: "calafate", cat: "cerveza", name: "Austral Calafate", price: 5000, happy: 8900, en: "It's a dark amber beer from Patagonia.", es: "Es una cerveza ámbar oscura de la Patagonia." },
    { id: "kross", cat: "cerveza", name: "Kross Golden", price: 4700, happy: 8500, en: "It's a golden Chilean craft beer.", es: "Es una cerveza artesanal chilena dorada." },
    { id: "tubinger", cat: "cerveza", name: "Tübinger IPA", price: 5200, happy: 9400, en: "It's an IPA. It's a little bitter.", es: "Es una IPA. Es un poco amarga." },
    { id: "corona", cat: "cerveza", name: "Corona", price: 3000, en: "It's a lager beer in a small bottle.", es: "Es cerveza rubia en botella chica." },
    { id: "sinalcohol", cat: "cerveza", name: "Kunstmann sin alcohol", price: 3500, en: "It's a beer with zero alcohol.", es: "Es una cerveza sin alcohol." },
    { id: "michelada", cat: "cerveza", name: "Michelada", price: 1500, en: "We add lemon, salt, merkén, Tabasco and Worcestershire sauce to your beer.", es: "Le agregamos a tu cerveza limón, sal, merkén, Tabasco y salsa inglesa." },
    { id: "mangochelada", cat: "cerveza", name: "Mango Chelada", price: 2000, en: "We add lemon, salt and mango to your beer.", es: "Le agregamos a tu cerveza limón, sal y pulpa de mango." },

    // ---------- CÓCTELES ----------
    { id: "piscosour", cat: "coctel", name: "Pisco Sour", price: 4300, happy: 7100, en: "Our national cocktail: pisco, lemon, sugar and egg white.", es: "Nuestro cóctel nacional: pisco, limón, azúcar y clara de huevo." },
    { id: "piscosoursab", cat: "coctel", name: "Pisco Sour de sabores", price: 5100, happy: 7900, en: "A pisco sour with fruit: strawberry, raspberry, mango, passion fruit, blueberry or pineapple.", es: "Un pisco sour con fruta: frutilla, frambuesa, mango, maracuyá, arándano o piña." },
    { id: "terremoto", cat: "coctel", name: "Terremoto", price: 3800, happy: 6800, en: "A Chilean classic: sweet white wine, pineapple ice cream, grenadine and fernet. Be careful, it's strong!", es: "Un clásico chileno: vino pipeño, helado de piña, granadina y fernet. ¡Cuidado, es fuerte!" },
    { id: "mojito", cat: "coctel", name: "Mojito Cubano", price: 4200, happy: 7500, en: "Rum, mint, lemon, sugar and soda.", es: "Ron, menta, limón, azúcar y soda." },
    { id: "mojitosab", cat: "coctel", name: "Mojito de sabores", price: 5300, happy: 8500, en: "A mojito with fruit: strawberry, raspberry, mango, passion fruit or pineapple.", es: "Un mojito con fruta: frutilla, frambuesa, mango, maracuyá o piña." },
    { id: "jarramojito", cat: "coctel", name: "Jarra de Mojito", price: 13500, en: "A one-liter pitcher of mojito, for sharing.", es: "Una jarra de un litro de mojito, para compartir." },
    { id: "volcan", cat: "coctel", name: "Volcán", price: 7200, en: "Our house cocktail: whisky, Campari, gin, triple sec and lemon.", es: "El trago de la casa: whisky, Campari, gin, triple sec y limón." },
    { id: "hastamanana", cat: "coctel", name: "Hasta Mañana", price: 7500, en: "Tequila, vodka, triple sec, lemon and strawberry.", es: "Tequila, vodka, triple sec, limón y frutilla." },
    { id: "pinacolada", cat: "coctel", name: "Piña Colada", price: 6500, happy: 11500, en: "White rum, pineapple juice, coconut milk and sugar.", es: "Ron blanco, jugo de piña, leche de coco y azúcar." },
    { id: "aperol", cat: "coctel", name: "Aperol Spritz", price: 5200, happy: 8900, en: "Aperol, sparkling wine, soda and orange.", es: "Aperol, espumante, agua con gas y naranja." },
    { id: "caipirinha", cat: "coctel", name: "Caipirinha", price: 5100, happy: 8300, en: "Cachaça from Brazil, lime and sugar. With vodka, it's a caipiroska.", es: "Cachaza de Brasil, limón y azúcar. Con vodka es caipiroska." },
    { id: "margarita", cat: "coctel", name: "Tequila Margarita", price: 5100, happy: 8200, en: "Tequila, lemon, sugar and salt.", es: "Tequila, limón, azúcar y sal." },
    { id: "sunrise", cat: "coctel", name: "Tequila Sunrise", price: 5100, happy: 8200, en: "Tequila, orange juice and grenadine.", es: "Tequila, jugo de naranja y granadina." },
    { id: "longisland", cat: "coctel", name: "Long Island", price: 6200, happy: 9900, en: "Vodka, tequila, rum, gin, triple sec, lemon and Coke. It's very strong!", es: "Vodka, tequila, ron, gin, triple sec, limón y Coca-Cola. ¡Es muy fuerte!" },
    { id: "moscowmule", cat: "coctel", name: "Moscow Mule", price: 7800, happy: 13800, en: "Vodka, lemon, ginger beer and sugar.", es: "Vodka, limón, ginger beer y azúcar." },
    { id: "pinktonic", cat: "coctel", name: "Pink Tonic", price: 8500, happy: 14500, en: "Pink gin, pink tonic and strawberry.", es: "Gin rosado, tónica rosada y frutilla." },
    { id: "negroni", cat: "coctel", name: "Negroni", price: 7500, happy: 13400, en: "Gin, Campari and red vermouth. It's bitter and strong.", es: "Gin, Campari y vermut rojo. Es amargo y fuerte." },
    { id: "whiskysour", cat: "coctel", name: "Whisky Sour", price: 7200, en: "Johnnie Walker, lemon, sugar and egg white.", es: "Johnnie Walker, limón, azúcar y clara de huevo." },
    { id: "sangria", cat: "coctel", name: "Sangría", price: 6000, en: "Red wine, gin, orange, apple and sugar. A glass or a pitcher.", es: "Vino tinto, gin, naranja, manzana y azúcar. En copa o jarra." },
    { id: "daiquiri", cat: "coctel", name: "Daiquiri de sabores", price: 5100, happy: 8200, en: "Rum, lemon and sugar, with the fruit you like.", es: "Ron, limón y azúcar, con la fruta que quieras." },
    { id: "russo", cat: "coctel", name: "Russo Blanco", price: 4500, happy: 8300, en: "Vodka, coffee liqueur and cream. Without cream, it's a Russo Negro.", es: "Vodka, licor de café y crema. Sin crema es Russo Negro." },

    // ---------- SIN ALCOHOL ----------
    { id: "londonzero", cat: "sinalcohol", name: "London Mule sin alcohol", price: 8500, happy: 15500, en: "Alcohol-free gin, lemon, ginger beer and sugar.", es: "Gin sin alcohol, limón, ginger beer y azúcar." },
    { id: "mojitozero", cat: "sinalcohol", name: "Mojito sin alcohol", price: 4200, happy: 7500, en: "Mint, lemon, sugar, soda and ice. No alcohol.", es: "Menta, limón, azúcar, soda y hielo. Sin alcohol." },
    { id: "pinazero", cat: "sinalcohol", name: "Piña Colada sin alcohol", price: 6500, happy: 11500, en: "Pineapple juice, coconut cream and milk cream. No alcohol.", es: "Jugo de piña, crema de coco y crema de leche. Sin alcohol." },
    { id: "jugos", cat: "sinalcohol", name: "Jugo natural", price: 3500, en: "Fresh juice: mango, pineapple, strawberry, raspberry, passion fruit or cherimoya.", es: "Jugo natural: mango, piña, frutilla, frambuesa, maracuyá o chirimoya." },
    { id: "bebidas", cat: "sinalcohol", name: "Bebida", price: 2000, en: "Coke, Coke Zero, Sprite, Fanta, tonic or ginger ale.", es: "Coca-Cola, Coca Zero, Sprite, Fanta, tónica o ginger ale." },
    { id: "agua", cat: "sinalcohol", name: "Agua", price: 2000, en: "Still or sparkling water.", es: "Agua sin gas o con gas." },

    // ---------- DESTILADOS ----------
    { id: "pisco", cat: "destilado", name: "Pisco Alto del Carmen 35°", price: 4300, happy: 7500, en: "Chilean pisco. With Coke, it's a piscola, the most popular drink in Chile.", es: "Pisco chileno. Con Coca-Cola es piscola, el trago más popular de Chile." },
    { id: "johnnie", cat: "destilado", name: "Johnnie Walker Red Label", price: 6200, en: "Scotch whisky. Neat, on the rocks or with a mixer.", es: "Whisky escocés. Solo, con hielo o con bebida." },
    { id: "jack", cat: "destilado", name: "Jack Daniel's", price: 6900, en: "American whiskey. We also have Honey and Fire.", es: "Whiskey americano. También hay Honey y Fire." },
    { id: "botella", cat: "destilado", name: "Botella de pisco + 6 bebidas", price: 70000, en: "A one-liter bottle of pisco with six soft drinks, for the table.", es: "Una botella de pisco de un litro con seis bebidas, para la mesa." },

    // ---------- COMIDA ----------
    { id: "chorriclasica", cat: "comida", name: "Chorrillana Clásica", sizes: [15300, 18900], en: "French fries with beef, chorizo, onion, soy sauce and egg. It's for sharing.", es: "Papas fritas con carne, chorizo, cebolla, salsa de soya y huevo. Es para compartir." },
    { id: "chorrimixta", cat: "comida", name: "Chorrillana Mixta", sizes: [18900, 21500], en: "French fries with beef, chicken, chorizo, onion and egg.", es: "Papas fritas con carne, pollo, chorizo, cebolla y huevo." },
    { id: "chorriespecial", cat: "comida", name: "Chorrillana Especial", sizes: [21500, 24800], en: "French fries with beef, chicken and shrimp, onion and egg.", es: "Papas fritas con lomo, pollo y camarón, cebolla y huevo." },
    { id: "chorriveg", cat: "comida", name: "Chorrillana Vegetariana", sizes: [14900, 17800], en: "French fries with mushrooms, zucchini, eggplant, peppers and carrot. No meat.", es: "Papas fritas con champiñón, zapallo italiano, berenjena, pimentón y zanahoria. Sin carne." },
    { id: "combo", cat: "comida", name: "Combo Chorrillana + 2 Royal", price: 19990, en: "A classic chorrillana with two Royal draft beers.", es: "Una chorrillana clásica con dos schop Royal." },
    { id: "papasqueso", cat: "comida", name: "Papas Queso", sizes: [7400, 9500], en: "French fries with cheddar cheese sauce.", es: "Papas fritas con salsa de queso cheddar." },
    { id: "papasbacon", cat: "comida", name: "Papas Bacon", sizes: [11000, 13500], en: "French fries with cheddar cheese sauce and bacon.", es: "Papas fritas con salsa de queso cheddar y tocino." },
    { id: "papasbravas", cat: "comida", name: "Papas Bravas", price: 7200, en: "French fries with cheddar cheese and spicy sauce.", es: "Papas fritas con salsa de queso cheddar y salsa picante." },
    { id: "salchipapas", cat: "comida", name: "Salchipapas", sizes: [7500, 9100], en: "French fries with sausages.", es: "Papas fritas con salchichas." },
    { id: "lomosaltado", cat: "comida", name: "Lomo Saltado", price: 11800, en: "Beef strips with tomato and red onion, with French fries or rice. It's a Peruvian dish.", es: "Carne salteada con tomate y cebolla morada, con papas fritas o arroz. Es un plato peruano." },
    { id: "lomopobre", cat: "comida", name: "Lomo a lo Pobre", price: 11200, en: "Grilled beef steak with fried onions, French fries and fried eggs.", es: "Lomo a la plancha con cebolla caramelizada, papas fritas y huevos fritos." },
    { id: "salmon", cat: "comida", name: "Salmón a la Mantequilla", price: 11600, en: "Grilled salmon with butter sauce, with rice or French fries.", es: "Salmón a la plancha con salsa de mantequilla, con arroz o papas fritas." },
    { id: "chaufa", cat: "comida", name: "Arroz Chaufa", price: 11800, en: "Fried rice with beef, chicken, shrimp, egg and soy sauce.", es: "Arroz salteado con carne, pollo, camarón, huevo y salsa de soya." },
    { id: "quesadilla", cat: "comida", name: "Quesadilla de Pollo", price: 8800, en: "A tortilla with cheese and chicken. There is also beef or vegetarian.", es: "Tortilla con queso y pollo. También hay de carne o vegetariana." },
    { id: "italiano", cat: "comida", name: "Churrasco Italiano", price: 9100, en: "A beef sandwich with tomato, avocado and mayo, with French fries.", es: "Sándwich de carne con tomate, palta y mayo, con papas fritas." },
    { id: "luco", cat: "comida", name: "Luco", price: 7300, en: "A beef sandwich with melted cheese, with French fries.", es: "Sándwich de carne con queso derretido, con papas fritas." },
    { id: "mechadapobre", cat: "comida", name: "Mechada a lo Pobre", price: 10500, en: "A shredded beef sandwich with cheese and fried egg.", es: "Sándwich de carne mechada con queso y huevo frito." },
    { id: "empqueso", cat: "comida", name: "Empanadas de Queso", sizes: [5500, 7800], en: "Small cheese empanadas. Five or ten units.", es: "Empanaditas de queso. Cinco o diez unidades." },
    { id: "empcamaron", cat: "comida", name: "Empanadas Queso Camarón", sizes: [7900, 12900], en: "Small empanadas with cheese and shrimp. Five or ten units.", es: "Empanaditas de queso y camarón. Cinco o diez unidades." },
    { id: "pizzapep", cat: "comida", name: "Pizza Pepperoni", price: 15500, en: "Mozzarella cheese, tomato sauce, oregano, parmesan and pepperoni.", es: "Queso mozzarella, salsa de tomate, orégano, parmesano y pepperoni." },
    { id: "pizzamarg", cat: "comida", name: "Pizza Margarita", price: 15900, en: "Mozzarella cheese, tomato sauce and basil. It's vegetarian.", es: "Queso mozzarella, salsa de tomate y albahaca. Es vegetariana." },
    { id: "tablavolcan", cat: "comida", name: "Tabla El Volcán", price: 28800, en: "A big board with beef, pork and chicken, French fries, salad and pebre. For sharing.", es: "Una tabla grande con lomo, cerdo y pollo, papas fritas, ensalada y pebre. Para compartir." },
    { id: "tablacrujiente", cat: "comida", name: "Tabla Crujiente", price: 21900, en: "Chicken nuggets, fried calamari, fries, tequeños and bacon, with three sauces.", es: "Nuggets de pollo, calamares apanados, papas fritas, tequeños y tocino, con tres salsas." },
    { id: "burger", cat: "comida", name: "Burger Americano", price: 11500, en: "A beef burger with cheddar, bacon, tomato and lettuce, with French fries.", es: "Hamburguesa de carne con cheddar, tocino, tomate y lechuga, con papas fritas." },
    { id: "alitas", cat: "comida", name: "Alitas BBQ", price: 8800, en: "Chicken wings with barbecue sauce.", es: "Alitas de pollo con salsa barbacoa." },
    { id: "tequenos", cat: "comida", name: "Tequeños", sizes: [6000, 8900], en: "Fried cheese sticks. Five or ten units.", es: "Palitos de queso fritos. Cinco o diez unidades." },
    { id: "ceviche", cat: "comida", name: "Ceviche", price: 11900, en: "Raw fish cooked in lemon juice, with onion and cilantro.", es: "Pescado crudo cocido en jugo de limón, con cebolla y cilantro." },
    { id: "ajillo", cat: "comida", name: "Camarón al Ajillo", price: 16800, en: "Fifteen shrimp with garlic, merkén and white wine.", es: "Quince camarones con ajo, merkén y vino blanco." },
    { id: "costillas", cat: "comida", name: "Costillas BBQ", price: 14500, en: "Pork ribs with barbecue sauce.", es: "Costillas de cerdo con salsa barbacoa." }
  ]
};
