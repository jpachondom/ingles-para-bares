# 🍸 Inglés para Bares

App gratuita para aprender el inglés que se usa atendiendo en bares y restoranes de Chile: recibir clientes, tomar pedidos, explicar la carta, manejar alergias, cobrar, explicar la propina y conversar con turistas.

Funciona en el celular (iPhone o Android) desde el navegador, se instala como app y funciona sin internet. No necesita cuenta. El progreso queda guardado en el teléfono.

## Cómo instalarla en iPhone

1. Abrir el link de la app en **Safari**.
2. Tocar **Compartir** (cuadrado con flecha hacia arriba).
3. Elegir **"Agregar a pantalla de inicio"**.

## Qué trae

- **12 lecciones** (unas 150 frases) con audio, traducción y pronunciación escrita "a la chilena".
- **Repaso espaciado**: cada frase vuelve justo antes de olvidarse (1, 3, 7, 14, 30 y 60 días).
- **Ejercicios variados**: escuchar, elegir la traducción, ordenar palabras y decirlo con el micrófono.
- **Simulador de clientes**: 8 situaciones reales con acentos gringo, británico y australiano.
- **¿Cuánto es?**: juego para entender precios en pesos (thirteen vs thirty…).
- **Modo turno**: repaso exprés de 3 minutos antes de entrar a trabajar.
- **Mi carta**: viene cargada con la carta de Bar Volcán. Se puede borrar y armar la carta de cualquier otro bar, eligiendo los ingredientes, y compartirla con compañeras mediante un código.

## En qué se basa

- **Frases completas (lexical approach)**: buena parte del inglés hablado son frases hechas. Para atender sirven más 150 frases automáticas que la gramática.
- **Recuperación activa y repaso espaciado**: intentar recordar antes de ver la respuesta, en intervalos crecientes, es de lo más respaldado por la investigación para fijar vocabulario.
- **Producción en voz alta**: repetir y decir las frases en voz alta funciona mejor que solo leer o escuchar.
- **Aprendizaje por tareas**: practicar situaciones completas (llegada, pedido, cuenta, reclamo) en vez de listas de palabras.

## Para desarrolladores

Es HTML, CSS y JavaScript sin dependencias ni compilación. Se publica tal cual con GitHub Pages.

- `js/data-core.js`: las lecciones universales.
- `js/data-carta-volcan.js`: la carta precargada.
- `js/data-sim.js`: el simulador y el vocabulario de ingredientes.
- `js/app.js`: la app.

Para probarla en local: `python3 -m http.server` y abrir `http://localhost:8000`.
