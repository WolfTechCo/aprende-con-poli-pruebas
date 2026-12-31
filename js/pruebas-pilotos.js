'use strict';
/* =========================================================
   SOLO PARA EL AMBIENTE DE PRUEBAS. NO pasar a la app final (a-produccion.js lo quita, junto con la carpeta pilotos/).
   Pilotos: lecciones nuevas que se prueban antes de reemplazar a las de hoy (dueño, 31-12: «así manejo una de cada ambiente»).
   Se abren desde la etiqueta «🧪 ✏️», botón «Pilotos». Jugar un piloto no cambia el progreso: usa una copia que se bota al salir.
   ========================================================= */
{
  let guardado = null; const _go = go, _ver = viewLesson;
  const sale = () => { if (!guardado) return; const v = save.voice, f = save.fx; save = guardado; save.voice = v; save.fx = f; guardado = null; demoMode = false; persist(); };
  POLI.abrePiloto = k => { const P = POLI.pilotos[k]; if (!P || !root.cur) return false; if (!guardado) { guardado = save; save = structuredClone(save); demoMode = true; } prog(P.id).lesson = false; _go('lesson', { id: P.id, piloto: k }); return true; };
  viewLesson = () => cur.piloto ? runSteps(POLI.pilotos[cur.piloto].pasos(), () => go('map'), FIG[cur.id].d) : _ver();
  const _tit = titleFor; titleFor = () => (cur.piloto && POLI.pilotos[cur.piloto].titulo) || _tit();
  go = (n, p = {}) => { sale(); _go(n, p); };
}
