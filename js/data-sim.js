// Simulador: situaciones reales. El cliente habla (c), y hay que elegir la mejor respuesta.
// a = respuesta correcta, w = respuestas incorrectas, ces/aes = traducciones.
window.SCENARIOS = [
  {
    id: "s1", icon: "🧳", title: "Llegan dos turistas", who: "👩‍🦰", unlock: "u3",
    turns: [
      { c: "Hi! Table for two, please.", ces: "¡Hola! Mesa para dos, por favor.", a: "Sure! Inside or outside?", aes: "¡Claro! ¿Adentro o afuera?", w: ["Card or cash?", "Cheers!"] },
      { c: "Inside, please.", ces: "Adentro, por favor.", a: "Follow me, please. Here's the menu.", aes: "Síganme, por favor. Aquí está la carta.", w: ["The bathroom is at the back.", "Last call!"] },
      { c: "Thanks! Can I get a beer?", ces: "¡Gracias! ¿Me trae una cerveza?", a: "Draft or bottle?", aes: "¿Schop o botella?", w: ["Do you have a reservation?", "Sorry for the wait."] },
      { c: "Draft, please. What do you have?", ces: "Schop, por favor. ¿Qué tienen?", a: "We have lager, amber and IPA.", aes: "Tenemos rubia, ámbar e IPA.", w: ["It comes with rice.", "Where are you from?"] },
      { c: "A lager, please.", ces: "Una rubia, por favor.", a: "Perfect, I'll bring it right away.", aes: "Perfecto, se la traigo altiro.", w: ["I'm allergic to shrimp.", "Together or separate?"] }
    ]
  },
  {
    id: "s2", icon: "🍟", title: "Pedido de comida", who: "🧔", unlock: "u4",
    turns: [
      { c: "What do you recommend?", ces: "¿Qué me recomienda?", a: "I recommend the chorrillana. It's for sharing.", aes: "Le recomiendo la chorrillana. Es para compartir.", w: ["Card or cash?", "Follow me, please."] },
      { c: "What's in it?", ces: "¿Qué lleva?", a: "French fries, beef, onion and fried egg.", aes: "Papas fritas, carne, cebolla y huevo frito.", w: ["Pisco, lemon and sugar.", "Ten percent."] },
      { c: "Is it big?", ces: "¿Es grande?", a: "The large one is for four people.", aes: "La grande es para cuatro personas.", w: ["It's sweet and fruity.", "Debit or credit?"] },
      { c: "Great, a large one, please.", ces: "Genial, una grande, por favor.", a: "Good choice! Anything else?", aes: "¡Buena elección! ¿Algo más?", w: ["Sorry, we're full.", "Neat or on the rocks?"] },
      { c: "That's all, thanks.", ces: "Eso es todo, gracias.", a: "Perfect. It will be ready in fifteen minutes.", aes: "Perfecto. Estará lista en quince minutos.", w: ["Can I see your ID?", "Welcome to Chile!"] }
    ]
  },
  {
    id: "s3", icon: "⚠️", title: "Cliente con alergia", who: "👱‍♀️", unlock: "u7",
    turns: [
      { c: "Excuse me, I'm allergic to shrimp.", ces: "Disculpe, soy alérgica al camarón.", a: "No problem. Let me check with the kitchen.", aes: "No hay problema. Déjeme consultar con la cocina.", w: ["Cheers!", "It's happy hour."] },
      { c: "Does the chorrillana especial have shrimp?", ces: "¿La chorrillana especial tiene camarón?", a: "Yes, it has shrimp. The clásica doesn't.", aes: "Sí, tiene camarón. La clásica no.", w: ["It comes with rice.", "Here's your change."] },
      { c: "OK, the clásica then.", ces: "Ok, la clásica entonces.", a: "Perfect. Anything to drink?", aes: "Perfecto. ¿Algo para tomar?", w: ["I'm so sorry.", "Is this your first time in Chile?"] },
      { c: "My friend is vegan. Is the pisco sour OK?", ces: "Mi amigo es vegano. ¿El pisco sour está bien?", a: "The pisco sour has egg white. I recommend a mojito.", aes: "El pisco sour tiene clara de huevo. Le recomiendo un mojito.", w: ["Yes, no problem.", "Small or large?"] }
    ]
  },
  {
    id: "s4", icon: "🍹", title: "Happy hour y tragos", who: "🧑‍🦱", unlock: "u5",
    turns: [
      { c: "Is it happy hour now?", ces: "¿Es happy hour ahora?", a: "Yes! Two cocktails for a special price.", aes: "¡Sí! Dos cócteles a precio especial.", w: ["Sorry, we don't have that.", "Follow me, please."] },
      { c: "What is a terremoto?", ces: "¿Qué es un terremoto?", a: "It's a Chilean drink: wine, pineapple ice cream and grenadine.", aes: "Es un trago chileno: vino, helado de piña y granadina.", w: ["It's French fries with beef.", "It's ten percent."] },
      { c: "Is it strong?", ces: "¿Es fuerte?", a: "Yes, it's a strong drink!", aes: "¡Sí, es un trago fuerte!", w: ["Card or cash?", "Table for how many?"] },
      { c: "Two terremotos, please!", ces: "¡Dos terremotos, por favor!", a: "Great! I'll be right back.", aes: "¡Genial! Vuelvo enseguida.", w: ["Sorry, that's my mistake.", "The bathroom is on the left."] },
      { c: "Wow, this is good! Same again, please.", ces: "¡Wow, está bueno! Lo mismo otra vez, por favor.", a: "Another round? Of course!", aes: "¿Otra ronda? ¡Por supuesto!", w: ["Do you have a reservation?", "It has gluten."] }
    ]
  },
  {
    id: "s5", icon: "💳", title: "La cuenta", who: "👨‍🦳", unlock: "u9",
    turns: [
      { c: "Can we get the check, please?", ces: "¿Nos trae la cuenta, por favor?", a: "Of course. Together or separate?", aes: "Por supuesto. ¿Junta o separada?", w: ["Do you need more time?", "With ice?"] },
      { c: "Separate, please.", ces: "Separada, por favor.", a: "No problem. Card or cash?", aes: "No hay problema. ¿Tarjeta o efectivo?", w: ["It's for sharing.", "Welcome!"] },
      { c: "Card. Is the tip included?", ces: "Tarjeta. ¿La propina está incluida?", a: "No, it's not included. Would you like to add ten percent?", aes: "No, no está incluida. ¿Desea agregar el diez por ciento?", w: ["Yes, it's spicy.", "Follow me, please."] },
      { c: "Yes, sure.", ces: "Sí, claro.", a: "Thank you! You can tap your card here.", aes: "¡Gracias! Puede acercar su tarjeta aquí.", w: ["Last call!", "Inside or outside?"] },
      { c: "Thanks, everything was great!", ces: "¡Gracias, todo estuvo genial!", a: "Thank you! Come back soon!", aes: "¡Gracias! ¡Vuelvan pronto!", w: ["Sorry for the wait.", "What would you like?"] }
    ]
  },
  {
    id: "s6", icon: "😠", title: "Un reclamo", who: "🧑", unlock: "u10",
    turns: [
      { c: "Excuse me, my food is cold.", ces: "Disculpe, mi comida está fría.", a: "I'm so sorry. Let me change it for you.", aes: "Lo siento mucho. Déjeme cambiárselo.", w: ["Good choice!", "Cheers!"] },
      { c: "And we've been waiting for our drinks for twenty minutes.", ces: "Y llevamos veinte minutos esperando los tragos.", a: "Sorry for the wait. I'll bring them right away.", aes: "Perdón por la espera. Se los traigo altiro.", w: ["Do you have a reservation?", "Small or large?"] },
      { c: "OK. When will the food be ready?", ces: "Ok. ¿Cuándo estará lista la comida?", a: "Your food will be ready in five minutes.", aes: "Su comida estará lista en cinco minutos.", w: ["Last call!", "Where are you from?"] },
      { c: "Thank you for your help.", ces: "Gracias por su ayuda.", a: "You're welcome. Enjoy!", aes: "De nada. ¡Que lo disfrute!", w: ["Debit or credit?", "It's a strong drink."] }
    ]
  },
  {
    id: "s7", icon: "🌎", title: "Charla en la barra", who: "👩", unlock: "u11",
    turns: [
      { c: "Hi! This bar is so cool!", ces: "¡Hola! ¡Este bar es muy bacán!", a: "Thank you! Welcome! Where are you from?", aes: "¡Gracias! ¡Bienvenida! ¿De dónde eres?", w: ["Debit or credit?", "Sorry, the kitchen is closed."] },
      { c: "I'm from Australia.", ces: "Soy de Australia.", a: "Nice! Is this your first time in Chile?", aes: "¡Qué bueno! ¿Es tu primera vez en Chile?", w: ["It has gluten.", "Here's your change."] },
      { c: "Yes! Any tips for my trip?", ces: "¡Sí! ¿Algún consejo para mi viaje?", a: "You should visit Valparaíso.", aes: "Deberías visitar Valparaíso.", w: ["It's a strong drink.", "Together or separate?"] },
      { c: "Your English is really good!", ces: "¡Tu inglés es muy bueno!", a: "Thank you! I'm learning English.", aes: "¡Gracias! Estoy aprendiendo inglés.", w: ["Inside or outside?", "Sorry, we're full."] }
    ]
  },
  {
    id: "s8", icon: "🤯", title: "¡No entendí nada!", who: "🧑‍🦰", unlock: "u1",
    turns: [
      { c: "Hey, could we possibly get a couple more of those and some fries for the table?", ces: "Oye, ¿nos podrías traer un par más de esos y unas papas para la mesa?", a: "Sorry, can you speak more slowly, please?", aes: "Perdón, ¿puede hablar más lento, por favor?", w: ["Cheers!", "Here's the bill."] },
      { c: "Sure! Two more beers. And French fries.", ces: "¡Claro! Dos cervezas más. Y papas fritas.", a: "So, two beers and French fries. Correct?", aes: "Entonces, dos cervezas y papas fritas. ¿Correcto?", w: ["Debit or credit?", "Welcome to Chile!"] },
      { c: "Yes, perfect.", ces: "Sí, perfecto.", a: "Small or large?", aes: "¿Chica o grande?", w: ["I'm so sorry.", "Do you have a reservation?"] },
      { c: "Large, please.", ces: "Grande, por favor.", a: "Perfect, I'll be right back.", aes: "Perfecto, vuelvo enseguida.", w: ["The tip is not included.", "Follow me, please."] }
    ]
  }
];

// Vocabulario para armar la carta de cualquier bar (Mi carta → Agregar).
window.INGREDIENTS = [
  ["carne", "beef"], ["pollo", "chicken"], ["cerdo", "pork"], ["pescado", "fish"], ["salmón", "salmon"],
  ["camarón", "shrimp"], ["mariscos", "seafood"], ["chorizo", "chorizo sausage"], ["salchicha", "sausage"],
  ["tocino", "bacon"], ["jamón", "ham"], ["carne mechada", "shredded beef"], ["huevo", "egg"], ["huevo frito", "fried egg"],
  ["queso", "cheese"], ["queso cheddar", "cheddar cheese"], ["mozzarella", "mozzarella"], ["palta", "avocado"],
  ["tomate", "tomato"], ["cebolla", "onion"], ["lechuga", "lettuce"], ["champiñones", "mushrooms"], ["pimentón", "peppers"],
  ["choclo", "corn"], ["aceitunas", "olives"], ["ajo", "garlic"], ["cilantro", "cilantro"], ["papas fritas", "French fries"],
  ["arroz", "rice"], ["ensalada", "salad"], ["pan", "bread"], ["mayonesa", "mayo"], ["salsa de soya", "soy sauce"],
  ["salsa BBQ", "barbecue sauce"], ["salsa picante", "spicy sauce"], ["merkén", "merkén (smoked chili)"],
  ["pisco", "pisco"], ["ron", "rum"], ["vodka", "vodka"], ["gin", "gin"], ["tequila", "tequila"], ["whisky", "whisky"],
  ["vino tinto", "red wine"], ["vino blanco", "white wine"], ["espumante", "sparkling wine"], ["cerveza", "beer"],
  ["limón", "lemon"], ["azúcar", "sugar"], ["menta", "mint"], ["hielo", "ice"], ["soda", "soda"], ["tónica", "tonic"],
  ["ginger ale", "ginger ale"], ["Coca-Cola", "Coke"], ["jugo de naranja", "orange juice"], ["jugo de piña", "pineapple juice"],
  ["granadina", "grenadine"], ["frutilla", "strawberry"], ["frambuesa", "raspberry"], ["mango", "mango"],
  ["maracuyá", "passion fruit"], ["piña", "pineapple"], ["coco", "coconut"], ["crema", "cream"], ["leche", "milk"],
  ["clara de huevo", "egg white"], ["helado", "ice cream"], ["chocolate", "chocolate"], ["café", "coffee"]
];

window.CATEGORIES = {
  cerveza: { es: "Cervezas", en: "beer", icon: "🍺" },
  coctel: { es: "Cócteles", en: "cocktail", icon: "🍸" },
  sinalcohol: { es: "Sin alcohol", en: "drink", icon: "🧃" },
  destilado: { es: "Destilados", en: "drink", icon: "🥃" },
  comida: { es: "Comida", en: "dish", icon: "🍽️" }
};
