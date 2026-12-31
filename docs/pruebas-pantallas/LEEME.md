# Pruebas de pantallas y preguntas (Playwright)

Scripts para revisar la app en muchos tamaños de pantalla. No se cargan en la app. Usan un servidor local en el puerto 8766
y Playwright (ya instalado en el ambiente de Claude Code), siempre por medio de `navegador.js`, que deja las pruebas **sin sonido**. **El servidor se enciende solo** (`servidor.js`); si en
el puerto ya hay uno de otra carpeta (por ejemplo, de la app de pruebas), la herramienta se detiene y avisa.

## Empezar por aquí: `todo.js`
`node todo.js` corre a la vez lo del día a día (≈ 2 min) y dice PASA o NO PASA; `node todo.js completo`, todo para cerrar una entrega; `node todo.js cambio`, solo lo que toca
según los archivos cambiados. En Windows abre menos navegadores a la vez y con prioridad baja, para no poner lento el PC del dueño: el completo demora ≈ 11 min en vez de 6, con las mismas revisiones (medido el 28-12: procesador en 29 % en promedio en vez de 56 %, y al tope el 2 % del tiempo en vez del 16 %). ✅ bien · 👀 mirar · ✋ falla. Una herramienta que se cae cuenta como falla. Lo que no se mide: `docs/revision-a-ojo.md`.

**Variables** (30-12): `POLI_NAV=webkit` corre la misma herramienta con el motor de Safari (`todo.js completo` ya lo hace; no reemplaza un iPhone de verdad) ·
`POLI_RELOJ=1` adelanta el reloj en las partidas · `POLI_PUERTO=8767` permite revisar otra carpeta a la vez · `POLI_JUNTAS=4` corre más revisiones a la vez.
`node preguntas.js lugar` muestra cuántas veces la correcta es la menor, la del medio o la mayor; falla si una pasa del 60 %.

## Publicar
`publicar.js` publica en pruebas y `a-produccion.js` arma la app de las familias sin nada de pruebas. Paso a paso en `docs/como-publicar.md`.

## `revisar.js`: la revisión principal (rápida, en paralelo, dice «pasa / no pasa»)
```
node revisar.js [modo] [capítulos] [tamaños]
node revisar.js                     # rápido: tablet de pie, celular de pie y acostado · capítulo 5 (≈ 30 s)
node revisar.js completo todos      # 9 tamaños · portada, mapa, premios, adultos y los 5 capítulos (≈ 6 min)
node revisar.js tabV,celH 3,4       # solo esos tamaños y capítulos
```
- **Modos:** `rapido` (tabV, celV, celH) para ir probando; `completo` (9 tamaños) para cerrar cada fase. Tamaños: tabV, tabH, celV, celH,
  bajoV, bajoH1, bajoH2, pc, celV2 (además tabV2, tabV3, pcL).
- **Capítulos:** `5`, `3,4,5`, `todos`, `general` (portada, mapa, premios, medallas, ropa, álbum, Repaso, adultos).
- **Recorre** por capítulo: mapa, Mis stickers, Mi avance, islas, cada paso de cada lección, la primera pantalla de cada juego,
  cada tipo de pregunta y el Gran Desafío. **Cada tipo de pregunta se captura dentro de un juego real** de su isla (con escenario,
  cabecera y barra de avance), no en un marco armado aparte; si ningún juego la usa con opciones, se dibuja como antes y da un aviso.
- **FALLA** (hay que arreglar): error de la app; algo se pasa de la pantalla (salvo donde se permite deslizar: mapa en celular,
  adultos, novedades); un dibujo o texto se sale de su tarjeta o botón; algo queda **cortado** por su caja o **tapado** por otra
  cosa (por ejemplo el «¡Nuevo!» bajo la cabecera).
- **Aviso** (mirar): preguntas que usan menos del 70 % del alto; respuestas que no se ven parejas con el contenido (regla del dueño:
  casi iguales, o el contenido un poco más grande); lecciones bajo 55 %; pantallas que **empeoraron** 15 puntos o más respecto
  de la pasada anterior (`capturas/ultima.json`; las preguntas salen al azar, por eso solo se avisan bajas grandes).
  «se ve chico»: el dibujo podría crecer ×1,6 o más con el espacio que sobra (30 % del alto o más).
- **Deja** capturas en `capturas/<tamaño>/`, una **lámina por tamaño** (`capturas/lamina-<tamaño>.jpg`) para mirar todo de una vez,
  y el informe en `capturas/informe.txt`. Revisa varios tamaños a la vez (uno por procesador, hasta 4 en el ambiente de Claude Code).
- **Para mejorarla:** las reglas están en `juzgar()` y `recortes()` (revisar.js) y la medida de ocupación en `metrica.js`. Cuando
  aparezca un error que la revisión no vio (como las bicicletas fuera de su tarjeta), agregar la regla que lo detecta.

## Normas y lenguaje (pendiente 34): revisar contra reglas que ya existen, no solo contra errores ya vistos
```
node revisar.js rapido todos normas     # además de lo de siempre: tamaño de lo que se toca, letras chicas y contraste (≈ 1 min y medio)
node lenguaje.js                        # todo lo que se escribe y se dice, por el corrector LanguageTool (≈ 40 s)
node voz.js                             # lo que la voz leería mal + reglas de lenguaje (≈ 25 s)
```
- `normas.js`: las reglas, cada una con la norma que la pide (WCAG 2.2, Apple, Google). Deja el resumen en `capturas/normas.txt`, una línea por
  cosa con su peor caso y en cuántas pantallas sale. Es información para decidir: no hace fallar la revisión. Usa axe-core.
- `lenguaje.js`: ortografía, género y número. Necesita Java y Maven. Al salir una palabra correcta que no conoce, agregarla a `BIEN`.
- `voz.js` avisa además «1 + palabra» que sonaría «uno» (agregar la palabra a `UNO_EL` o `UNO_LA` de `js/app.js`), «son la una» y palabras repetidas.
- De dónde sale cada regla, con fuentes: repositorio privado, `referencias/normas/normas.md`.
- axe-core y LanguageTool se bajan solos la primera vez a `capturas/normas` (no se suben).

## Otros
- `actualizar.js`: control de actualización. Simula a un niño que ya jugaba (todo lo de antes ganado) y a uno nuevo, y revisa que
  no se pierdan estrellas, stickers, medallas ni rango, que las islas nuevas digan «¡Nuevo!», que el Gran Desafío ganado siga abierto
  y que el respaldo conserve lo nuevo. Correrlo antes de publicar cualquier versión que agregue, renombre, una o elimine islas.
- `partida.js [capítulo]`: juega un capítulo de punta a punta (por defecto el 5): la lección de inicio, **la lección de cada isla**
  y sus juegos, y el Gran Desafío. Sabe hacer todos los pasos propios (tocar cubitos, dígitos, días, meses, regla y pesas; armar
  patrones y números; buscar en la tabla). Cada isla va en su pestaña, todas a la vez (≈ 1 min). En los capítulos 1 y 2 también construye, pinta y encuentra. **`partida.js todos`** juega los 6 capítulos y resume uno por línea. Dice `false` en lo que no se pudo terminar y deja la captura `capturas/partida-pegada-*.jpg`.
- `piloto.js <msuma|heladeria> [tamaños|voz]`: juega un piloto entero, arrastrando y tocando, y comprueba que la ayuda salga cuando corresponde, que vuelva lo que costó y que el progreso no cambie. Con `voz`, mira el ritmo con una voz de mentira lenta y otra rápida. Correrlo al tocar algo de `pilotos/`.
- `repaso.js [alto|capturas|temas]`: todo lo del Repaso: si algo se pasa en celulares bajos, capturas para mirarlo y elegir temas.
- `siguiente.js`: comprueba cuándo aparece «Siguiente», con una voz de mentira.
- `colores.js`: avisa si la misma cosa sale de un color en el dibujo de la pregunta y de otro en la tarjeta de respuesta (≈ 10 s).
- `preguntas.js`: genera miles de preguntas al azar por tipo y comprueba que haya una sola respuesta correcta, opciones distintas,
  números de 1 a 100 y que no aparezca la multiplicación dada vuelta como respuesta incorrecta (capítulo 5).
- Las carpetas `capturas` y `propuesta` no se suben (están en `.gitignore`).

- `vistas.js [app]`: calcula el auto y el bus en vista media desde un cuerpo 3D (ruedas, parachoques, parabrisas y espejos con la misma perspectiva). Con `app` lo escribe al final de `js/objetos.js`. Vale hasta que entren las fotos: el diseño final está en `modelos/vehiculos/` de `poli-referencias`, y lo nuevo parte de ahí.
- `foto3d.js [modelos] [carpeta]`: saca la foto fija de un modelo 3D, con el borde fino de la regla (≈ 8 s). Lee los modelos y el dibujante de `poli-referencias` (`modelos/vehiculos`) y deja las fotos en `capturas/fotos3d`; no toca la app.
  **Falta para publicar una foto:** (1) copiarla a `img/` de la app; (2) sumarla a `FILES` de `sw.js`, para que funcione sin internet; (3) agregar `img` a lo que copia `a-produccion.js`, que hoy solo lleva `js`, `css` y `fonts`; (4) probar sin conexión; (5) medir en la app el tamaño más grande en que sale (ancho en pantalla × densidad), en PC, notebook y tablet: la foto debe tener más puntos que eso.
- `huecos.js [modelos]`: gira cada vehículo 3D la vuelta completa y mide si el foco pasa sobre el hueco de la rueda (≈ 20 s). Correrlo al tocar un modelo.
- `lamina-dibujos.js mirar [grupo]`: **el armado de los cuerpos** (`armado.js`, ≈ 4 s): piezas que se topan, pegadas o apenas unidas. Deja en `capturas/mirar-*.png` solo
  lo marcado, con un aro, la silueta y el dibujo a 48 px. Marca dónde mirar, no decide: lo revisado y correcto se anota en `BIEN`.
- `botones.js`: cada botón se puede tocar en 44 px (≈ 10 s).
- `fondo.js`: letras contra el fondo real (nubes y sol incluidos) y títulos repetidos, en toda la app (≈ 1 min).
- `revision-ver.js <archivo>`: muestra las notas del **modo revisión** de la app de pruebas (`js/pruebas-revision.js`): rearma la pantalla exacta y pone el aro.
- `lamina-dibujos.js revisar`: busca sola los errores de dibujo (≈ 3 s): ojos que cruzan el borde, dibujos cortados, piezas sueltas y bordes de
  distinto grosor. Correrla cada vez que se cambie un dibujo. Lo que es suelto a propósito se anota en `SUELTAS`.
- `cambios.js [versión] [capítulos]`: **antes y después**. Muestra solo las pantallas y los dibujos que cambiaron entre dos versiones (≈ 12 s para
  todo), con el azar fijo → `capturas/cambios.jpg` y `capturas/cambios-dibujos.jpg`. Sin nada compara con lo último subido; `v3.10.0`, con esa versión.
- `velocidad.js <selector> <carpeta>`: compara qué tan fluido y pesado es algo en 3D (cuadros, peor pausa, imagen que se repinta). Correrla antes
  de llevar 3D a la app. Reglas aprendidas: repintar solo la cara, 30 cuadros por segundo, pausa al escribir y fuera de la vista.
- **Mantener esta caja ordenada** (dueño, 24-12: «Siempre hay que estar mejorando las herramientas, fusionando/eliminando herramientas si aplica»):
  las de bocetos ya construidos se guardan en el repositorio privado, `planes/herramientas-antiguas/`.
