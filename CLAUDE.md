# Aprende con Poli · pruebas y desarrollo

App web estática (HTML, CSS y JS puro, sin build) de matemática para educación básica, guiada por la mascota Poli. **Aquí se trabaja desde el 25-12-2026:** la app, sus herramientas y su historial.

| Repositorio | Para qué | Cómo cambia |
|---|---|---|
| `aprende-con-poli-pruebas` (público) | Desarrollo, herramientas y app de pruebas | Directo a `main` |
| `aprende-con-poli` (público) | Solo la app que usan las familias | Pull Request que pide o une el dueño |
| `poli-referencias` (privado) | Información: en qué estamos, pendientes, decisiones y libros | Su rama y `main` |

Al empezar: leer `poli-referencias/planes/AHORA.md` (se carga sola si ese repositorio está conectado; si no, conectarlo) y la decisión del tema en `planes/decisiones/`. **Un solo lugar escribe a la vez, nube o PC:** antes de tocar algo, `git pull` en los tres; al cerrar, subir todo y actualizar `AHORA.md`.

## Con el dueño
- Explicar en simple y en español de Chile. Citarlo textual; lo que encuentran las herramientas se dice aparte.
- **Primero bocetos con capturas** (2 o 3 opciones y una recomendada) en dibujos nuevos (cuáles sí y cuáles avanzan solos: `docs/como-dibujar.md`), diseño o lo que toque todos los capítulos; después se construye. Lo que no necesita decisión se avanza solo.
- **Páginas con botones, solo para juntar varias decisiones.** Las rondas de diseño se muestran en el panel, o como imagen en el chat si estamos en la nube. Si ya vio algo, mostrar «Antes» y «Ahora».
- Revisa él solo: lo que le llega ya pasó por las herramientas y por una revisión a ojo.
- Al empezar una etapa, avisar qué modelo conviene.

## Cómo habla la app
- Para el niño o la niña en sí, no para una edad fija: textos cortos que inviten a descubrir. Lo de adultos va aparte.
- El nombre, al saludar y al celebrar; `gx('campeona', 'campeón')` para niña o niño.
- **Poli no repite el título:** lee la pregunta y da una pista de cómo mirar (`PISTAS`), nunca la respuesta. En el Gran Desafío no hay pistas.
- Una idea por pantalla en lo difícil: título corto y dibujo antes que números.
- Lo que Poli nombra se ilumina o salta, y con su color si hay partes que distinguir (`{1|día}`). Al equivocarse, la pista es corta y también se ve.
- Comparaciones con «que»; en las frases «un» o «una», en los rótulos el número. Sin «número: número» en la voz, porque lo lee como hora.

## Cómo se ve
- **Todo cabe sin deslizar y llena bien el espacio,** salvo el mapa en celular, el Rincón de adultos y las novedades. Planear cada pantalla por tamaño antes de construir: acostado, dibujo a un lado y respuestas al otro; de pie, sin que quede chico y espaciado. Si no cabe, proponer ideas antes de dejar que se deslice.
- Lo que se toca, 44 px o más; las letras, 12 px o más (excepto las 100 casillas de la tabla del 1000 y rótulos dentro de dibujos). Contraste 4,5 a 1, o 3 a 1 si son grandes, medido sobre el fondo real.
- **Botones:** morado avanza, blanco secundario, rojo suave borra. El verde es solo «correcto» y el dorado solo premios, para que el color signifique siempre lo mismo.
- La flecha es un paso atrás y la islita vuelve a la isla. Usar los diseños que ya existen antes de inventar otro.
- Dibujar: `docs/como-dibujar.md`.

## Cómo funciona
- Lo ganado nunca se pierde. La clave `poligonos-magicos-v1` no cambia, porque ahí está el progreso de las familias; renombrar, unir o eliminar una isla exige un paso en `MIGRATIONS`.
- Ejercicios al azar, sin repetir en la sesión (`freshQ`), con una sola respuesta correcta.
- No cortar a Poli: avanzar con `afterSay`. «Siguiente» aparece cuando termina.
- Lo nuevo va completo: lección, juegos, Gran Desafío, stickers, Repaso, Mi avance y medallas.
- Caras, aristas y vértices salen de `stats(id)`.
- Hoy nada sale del aparato (CSP `'self'`); los datos externos se limpian (`cleanName`, `cleanProfile`). Si algo va a salir, primero las condiciones del punto 36b, en la historia de `poli-referencias`.
- Dependencias: pocas y guardadas dentro de la app, para que funcione sin internet.
- Las imágenes de terceros nunca entran a los repositorios públicos.

## Probar y publicar
- **Una sola orden:** `node docs/pruebas-pantallas/todo.js` para ir probando y `todo.js completo` para cerrar una entrega. El detalle de cada herramienta está en su `LEEME.md`.
- **Antes de mostrar algo, la revisión a ojo** (`docs/revision-a-ojo.md`), porque las herramientas no ven si algo es lindo, natural o se entiende.
- **Las pruebas no se escuchan,** en PC ni en celular (dueño, 28-12). Las herramientas usan `navegador.js`, que calla la voz. Si se abre la app en un navegador visible, silenciarla apenas cargue; y en lo que se le muestra al dueño, el sonido parte apagado y él lo enciende.
- **Agentes:** para mirar partes separadas a la vez, como un agente por capítulo en la revisión completa, y para criticar un dibujo a ciegas. Solo miran y anotan; los cambios los hace uno solo, porque si varios tocan los mismos archivos se pisan. No sirven para correr `todo.js`, que ya va en paralelo.
- **Revisión externa:** un chat nuevo, sin el historial, mira el trabajo y cuestiona también el método. Se propone en tres momentos: algo lleva más de dos rondas sin salir, antes de pasar una versión grande a las familias, y antes de partir algo grande. Solo lectura; el texto para pedirla está en `docs/revision-externa.md`.
- **Herramienta nueva, solo si el mismo error se escapó dos veces y se puede medir.** La primera vez se anota en `docs/revision-a-ojo.md` o se suma a una que ya existe. Mejorarlas, juntarlas o archivarlas para que la caja siga ordenada.
- Publicar: `docs/como-publicar.md`. Lo «solo de pruebas» (`js/pruebas*.js`, `ayuda-revision/`, íconos con franja, nombre y prefijo `pruebas-poli-`) lo quita `a-produccion.js`, que se detiene si queda algo.
