# Cómo publicar

## En pruebas (directo, sin pedir permiso)
1. Escribir `## X.Y.Z — AAAA-MM-DD` arriba en `CHANGELOG.md`.
2. `node docs/pruebas-pantallas/publicar.js X.Y.Z "qué cambia"`. Sube la versión, revisa, comprueba que la app de las familias se pueda armar, publica y anota la versión en AHORA. Revisa según lo que cambió: 1 minuto si son documentos o herramientas, unos 3 si es la app. «✋» quiere decir que no pasó.
3. Un JS nuevo va en `index.html` y en `FILES` de `sw.js`; si falta en uno, el control se detiene.
4. Si cambian secciones o botones, subir `TOURVER` (`js/recorrido.js`). `APPVER` y la tarjeta de Novedades, a lo más una vez por entrega y solo con lo valioso para las familias.

## En producción (solo cuando el dueño lo pida)
1. `node docs/pruebas-pantallas/a-produccion.js --rama claude/<tema>`: arma la app sin nada de pruebas, deja la rama en `aprende-con-poli` y la sube.
2. Crear el Pull Request hacia `main`. El Merge lo hace él, o lo pide.
3. **La primera vez** (desde la 3.6.18), además se limpia ese repositorio: salen `docs/`, `CHANGELOG.md`, `PENDIENTES.md`, y quedan un README corto y reglas mínimas. Todo eso ya vive aquí o en `poli-referencias`. Las versiones que ve ese repositorio van de la 3.6.18 a la nueva.
