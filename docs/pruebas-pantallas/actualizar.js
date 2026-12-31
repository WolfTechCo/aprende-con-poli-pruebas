/* Control de actualización: que un niño que ya jugaba NO pierda nada al llegar contenido nuevo, y que lo nuevo se vea.
   Uso (servidor local en 8766): node actualizar.js
   Simula un jugador «antiguo» (todo lo de antes ganado, sin save.isles) y uno nuevo, y revisa:
   - estrellas, stickers, medallas y rango iguales o mayores que antes (nada se pierde);
   - las islas que no conocía salen con «¡Nuevo!» y el Gran Desafío ya jugado sigue abierto con sus estrellas;
   - un jugador nuevo no ve marcas «¡Nuevo!» dentro del mapa;
   - el respaldo (exportar e importar) conserva save.isles y save.chalN;
   - un guardado cortado se recupera de la copia, y dos pestañas abiertas no se borran el avance.
   Correr antes de publicar cualquier versión que agregue, renombre, una o elimine islas (ver «Publicar una versión» en CLAUDE.md).
   Si se renombra o une una isla, agregar su nombre antiguo en ANTES con el paso de MIGRATIONS ya escrito. */
const { chromium } = require('./navegador');
/* guardado dañado y dos pestañas abiertas (30-12): lo ganado no se pierde */
const guardado = async (b, URL, di) => {
  const listo = p => p.evaluate(() => { for (const k of ['poli-recorrido-visto', 'poli-recorrido-ajustes-visto']) localStorage.setItem(k, '99'); localStorage.setItem('poli-novedades-visto', '9.9.9'); });
  const c = await b.newContext(), p = await c.newPage(); await p.goto(URL); await listo(p); await p.reload(); await p.waitForTimeout(300);
  await p.evaluate(() => { addProfile('Ana', 'a'); addProfile('Luis', 'o'); switchProfile(root.order[0]); prog('tri').lesson = true; persist(); }); await p.reload(); await p.waitForTimeout(300);
  /* 1. el texto queda cortado a la mitad */
  await p.evaluate(() => { const t = localStorage.getItem(KEY); localStorage.setItem(KEY, t.slice(0, t.length / 2 | 0)); }); await p.reload(); await p.waitForTimeout(300);
  const r = await p.evaluate(() => ({ n: root.order.length, tri: !!root.profiles[root.order[0]]?.prog.tri?.lesson, roto: JSON.parse(localStorage.getItem(ROTO) || '{}'), bien: !!leerRoot(localStorage.getItem(KEY)).order.length }));
  di(r.n === 2 && r.tri && r.bien, 'guardado cortado: vuelven los 2 jugadores con su avance'); di(r.roto.ok && r.roto.texto.length > 20, 'guardado cortado: el texto dañado queda aparte');
  /* 2. dañado y sin copia: no inventa jugadores, pero no pierde el texto */
  await p.evaluate(() => { localStorage.removeItem(COPIA); localStorage.setItem(KEY, '[1,2'); }); await p.reload(); await p.waitForTimeout(300);
  di(await p.evaluate(() => root.order.length === 0 && JSON.parse(localStorage.getItem(ROTO)).texto === '[1,2'), 'sin copia: parte vacío y guarda aparte lo dañado');
  /* 3. dos pestañas con el mismo jugador; sin avisos entre ellas (la otra dormida) y con avisos */
  for (const dormida of [true, false]) {
    await p.evaluate(() => { localStorage.clear(); }); await listo(p); await p.reload(); await p.waitForTimeout(200);
    await p.evaluate(() => { addProfile('Ana', 'a'); addProfile('Luis', 'o'); switchProfile(root.order[0]); });
    const q = await c.newPage(); if (dormida) await q.addInitScript(() => addEventListener('storage', e => e.stopImmediatePropagation(), true));
    await q.goto(URL); await q.waitForTimeout(300);
    await p.evaluate(() => { award('lesson', 'tri'); award('build', 'tri'); }); await q.waitForTimeout(150);
    await q.evaluate(() => { award('lesson', 'sq'); }); await p.waitForTimeout(150);
    await p.evaluate(() => { deleteProfile(root.order[1]); }); await q.waitForTimeout(150); await q.evaluate(() => { award('hunt', 'sq'); }); await p.waitForTimeout(150);
    await p.evaluate(() => { award('hunt', 'tri'); });
    const s = await p.evaluate(() => { const g = leerRoot(localStorage.getItem(KEY)), x = g.profiles[g.order[0]].prog; return { n: g.order.length, x: [x.tri?.lesson, x.tri?.build, x.tri?.hunt, x.sq?.lesson, x.sq?.hunt].map(Boolean), copia: (localStorage.getItem(COPIA) || '').includes('Luis') }; });
    di(s.x.every(Boolean), `dos pestañas${dormida ? ', una dormida' : ''}: queda lo que ganó cada una ${JSON.stringify(s.x)}`); di(s.n === 1 && !s.copia, `dos pestañas${dormida ? ', una dormida' : ''}: el jugador borrado no vuelve`); await q.close();
  }
  await c.close();
};
(async () => {
  await require('./servidor')(); // enciende solo el servidor local si no está andando
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 820, height: 1180 } }), out = [], err = [];
  p.on('pageerror', e => err.push(e.message));
  await p.goto(`http://127.0.0.1:${process.env.POLI_PUERTO || 8766}/`);
  await p.evaluate(() => { localStorage.clear(); localStorage.setItem('poli-recorrido-visto', '99'); localStorage.setItem('poli-novedades-visto', '9.9.9'); });
  await p.reload();
  const r = await p.evaluate(() => {
    const res = {}, nuevos = () => [...document.querySelectorAll('.node.isnew')].map(n => n.dataset.id);
    // jugador antiguo: tenía ganado todo lo que había ANTES (islas que ya conocía) y los desafíos en 3 estrellas
    addProfile('Antigua', 'a'); save.voice = false;
    const ANTES = Object.values(CH).flatMap(C => C.figs.map(F => F.id)).filter(id => !ISLES_340.includes(id));
    for (const C of Object.values(CH)) { prog(C.intro).lesson = true; save[C.chal] = 3; }
    for (const id of ANTES) Object.assign(prog(id), { lesson: true, build: true, paint: true, hunt: true, g1: true, g2: true });
    save.badges = ['c5', 'c6', 'mente', 'rey']; delete save.isles; delete save.chalN; persist();
    const antes = { estrellas: totalStars(), stickers: stickerCount(), medallas: medalsEarned().length, rango: rankOf() };
    const fallas = [];
    for (const ch of Object.keys(CH)) {
      save.ch = +ch; go('map');
      const C = CH[ch], esperadas = C.figs.map(F => F.id).filter(id => !ANTES.includes(id)), vistas = nuevos();
      for (const id of esperadas) if (!vistas.includes(id)) fallas.push(`capítulo ${ch}: la isla nueva ${id} no dice «¡Nuevo!»`);
      if (esperadas.length && !vistas.includes(C.chal)) fallas.push(`capítulo ${ch}: el Gran Desafío no dice «¡Nuevo!»`);
      if (document.querySelector(`.node[data-id="${C.chal}"]`).classList.contains('locked')) fallas.push(`capítulo ${ch}: el Gran Desafío ya ganado quedó cerrado`);
      for (const id of vistas) if (id !== C.chal && !esperadas.includes(id)) fallas.push(`capítulo ${ch}: ${id} dice «¡Nuevo!» y no lo es`);
    }
    const despues = { estrellas: totalStars(), stickers: stickerCount(), medallas: medalsEarned().length, rango: rankOf() };
    for (const k of ['estrellas', 'stickers', 'medallas']) if (despues[k] < antes[k]) fallas.push(`se perdieron ${k}: ${antes[k]} → ${despues[k]}`);
    if (despues.rango !== antes.rango) fallas.push(`cambió el rango: ${antes.rango} → ${despues.rango}`);
    const copia = restoreFrom({ app: 'aprende-con-poli', perfiles: [JSON.parse(JSON.stringify(save))] })[0];
    if (!Array.isArray(copia.isles) || copia.isles.length !== save.isles.length) fallas.push('el respaldo no conserva save.isles');
    if (JSON.stringify(copia.chalN || {}) !== JSON.stringify(save.chalN || {})) fallas.push('el respaldo no conserva save.chalN');
    res.antiguo = { antes, despues };
    // jugador nuevo: no debe ver marcas dentro del mapa
    addProfile('Nuevo', 'o'); save.voice = false;
    for (const ch of Object.keys(CH)) { save.ch = +ch; go('map'); const v = nuevos(); if (v.length) fallas.push(`jugador nuevo ve «¡Nuevo!» en el capítulo ${ch}: ${v.join(', ')}`); }
    res.fallas = fallas;
    return res;
  });
  out.push('Jugador antiguo · antes: ' + JSON.stringify(r.antiguo.antes) + ' · después: ' + JSON.stringify(r.antiguo.despues));
  await guardado(b, `http://127.0.0.1:${process.env.POLI_PUERTO || 8766}/`, (c, t) => { if (!c) r.fallas.push(t); });
  if (err.length) r.fallas.push(...err.map(e => 'error de la app: ' + e));
  out.push(r.fallas.length ? 'NO PASA:\n- ' + r.fallas.join('\n- ') : 'PASA: nada se pierde, lo nuevo se ve y el respaldo lo conserva.');
  console.log(out.join('\n')); await b.close();
  process.exit(r.fallas.length ? 1 : 0);
})();
