# Aprende con Poli (pruebas)

**Las reglas del proyecto están en el `CLAUDE.md` de `aprende-con-poli`** (https://github.com/WolfTechCo/aprende-con-poli/blob/main/CLAUDE.md): leerlo primero. Aquí solo va lo propio de pruebas, para no mantener dos copias (aprobado por el dueño, 23-12-2026).

## ⚠️ Este es el AMBIENTE DE PRUEBAS (`aprende-con-poli-pruebas`)
- Se publica en https://wolftechco.github.io/aprende-con-poli-pruebas/ con la etiqueta "🧪 Pruebas". La app final está en el repositorio `aprende-con-poli` (la que usan las familias).
- Aquí **se puede subir directo a `main`** para que el dueño pruebe después; no hace falta Pull Request. La regla de rama y Pull Request es para el repositorio final.
- `main` de pruebas = lo que se está probando **más** las cosas solo de pruebas. Lo publica `node docs/pruebas-pantallas/publicar.js` desde la rama de `aprende-con-poli`.
- **Solo de pruebas, NUNCA pasar a la app final:** este bloque del `CLAUDE.md`, `js/pruebas.js` (etiqueta 🧪), `js/pruebas-revision.js` (modo revisión: se toca la etiqueta y se dejan notas; su tutorial usa `ayuda-revision/`), `js/pruebas-clave.js` (progreso aparte de la app final), sus líneas en `index.html` y `sw.js`, el prefijo `pruebas-poli-` del `sw.js`, el aviso de ambiente de pruebas al inicio del `README.md`, los íconos de `icons/` (con franja "PRUEBAS"), `manifest.webmanifest` (nombre "Poli (pruebas)") y el `apple-mobile-web-app-title`.
- Para pasar algo a la app final: rama en `aprende-con-poli` con solo los commits aprobados (`cherry-pick`, sin lo anterior) y Pull Request hacia su `main`. Los dos repositorios comparten historia.
- Respaldos (desde el 02-12-2026 son **etiquetas**, ya no ramas): `respaldo/integrada-2.8.6` (todo lo hecho antes de reordenar), `respaldo/produccion` (copia de `main` de la app final al sembrar), `respaldo/feature-*` y `respaldo/ccr-2ea131ef-01fax2`. Para mirar uno: `git checkout respaldo/<nombre>` (o crear una rama desde la etiqueta). Ramas: solo `main`.
- El progreso de cada app se guarda aparte (direcciones distintas).
