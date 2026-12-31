'use strict';
/* =========================================================
   ENSEÑAR (piloto del 31-12-2026): lo que se cuenta, pasa en pantalla en ese momento; y si algo cuesta, Poli lo enseña.
   Todo cuelga de un solo nombre global, POLI (norma de nombres del plan):
     POLI.guion(body, [{ say, hace }], fin)   Poli dice una línea, pasa algo, y sigue con la próxima. Tocar la pantalla adelanta.
     POLI.ecuacion(el)                        un solo bloque que se transforma: 4 + 4 + 4 → 3 veces 4 → 3 · 4 = 12
     POLI.reparto(caja, {...})                ositos con platos y una bandeja: se arrastra o se toca
     POLI.motor(body, ctx, clase)             la ayuda: pista, enseñar, una parecida
   Lo usan las lecciones nuevas; las de hoy no cambian.
   ========================================================= */
self.POLI = self.POLI || {};
{
  const { PAL, gel, R, C, E } = MG.KIT, calma = () => matchMedia('(prefers-reduced-motion:reduce)').matches;

  /* ---------- guion ---------- */
  POLI.guion = (body, L, fin) => {
    let i = -1, tk = 0;
    const sigue = () => {
      if (!body.isConnected) return; i++; const n = ++tk;
      if (i >= L.length) { removeEventListener('pointerdown', adelanta, true); if (fin) fin(); return; }
      const x = L[i], t0 = Date.now(), min = (x.min || 700) * (POLI.prisa || 1); /* prisa: solo las pruebas automáticas */ poli.say(typeof x.say === 'function' ? x.say() : x.say); if (x.hace) x.hace();
      esperaPoli(() => setTimeout(() => { if (n === tk && body.isConnected) sigue(); }, Math.max(0, min - (Date.now() - t0)))); adelanta.desde = Date.now();
    };
    /* igual que en los juegos: tocar la pantalla no corta el dibujo, solo la espera */
    const adelanta = e => { if (!body.isConnected) return removeEventListener('pointerdown', adelanta, true); if (e.target.closest('#bar,#dock,.rvP,#pruebasTag') || Date.now() - adelanta.desde < 500) return; e.stopPropagation(); tregua(250); sigue(); };
    adelanta.desde = Date.now(); addEventListener('pointerdown', adelanta, true); sigue();
  };

  /* un número (o una palabra) que viaja de un lugar a otro, por encima de todo */
  POLI.vuela = (de, a, html, cls = '', fin) => {
    if (!de || !a || calma()) return fin && fin();
    const p = de.getBoundingClientRect(), q = a.getBoundingClientRect(), s = document.createElement('span'); s.className = 'en-v ' + cls; s.innerHTML = html; document.querySelector('#app').append(s);
    s.style.fontSize = getComputedStyle(a).fontSize; const w = s.offsetWidth, h = s.offsetHeight, x = r => r.left + r.width / 2 - w / 2, y = r => r.top + r.height / 2 - h / 2;
    s.animate([{ transform: `translate(${x(p)}px,${y(p)}px) scale(.8)`, opacity: .4 }, { transform: `translate(${(x(p) + x(q)) / 2}px,${Math.min(y(p), y(q)) - 18}px) scale(1.25)`, opacity: 1, offset: .55 }, { transform: `translate(${x(q)}px,${y(q)}px) scale(1)`, opacity: 1 }], { duration: 760, easing: 'cubic-bezier(.4,.1,.3,1)', fill: 'forwards' }).onfinish = () => { s.remove(); if (fin) fin(); };
  };

  /* ---------- ecuación: fichas con clave. Lo que tiene la misma clave se mueve a su lugar nuevo; lo demás entra o se va suave ---------- */
  POLI.ecuacion = el => {
    el.classList.add('mbig', 'pec'); let act = [];
    const pinta = L => { el.innerHTML = L.map(([k, t, c = '']) => `<span class="en-t ${c}" data-k="${k}">${t}</span>`).join(''); el.hidden = !L.length; };
    const E2 = { el, ficha: k => el.querySelector(`[data-k="${k}"]`),
      /* junta: { nueva: [viejas] }: varias fichas viejas viajan hasta la misma ficha nueva (los tres 4 se vuelven un solo 4) */
      pon(L, { junta = {} } = {}) {
        const antes = new Map(act.map(([k]) => [k, E2.ficha(k)?.getBoundingClientRect()])), texto = new Map(act.map(([k, t, c]) => [k, [t, c]])), primera = !act.length; act = L; pinta(L);
        if (calma()) return; if (primera) { el.classList.remove('nace'); void el.offsetWidth; el.classList.add('nace'); }
        for (const [k] of L) { const f = E2.ficha(k), a = antes.get(k), b = f.getBoundingClientRect();
          if (a) f.animate([{ transform: `translate(${a.left - b.left}px,${a.top - b.top}px)` }, { transform: 'none' }], { duration: 700, easing: 'cubic-bezier(.4,.1,.3,1)' });
          else f.animate([{ opacity: 0, transform: 'scale(.4)' }, { opacity: 0, transform: 'scale(.4)', offset: junta[k] ? .75 : .35 }, { opacity: 1, transform: 'none' }], { duration: 950, easing: 'ease-out' });
          for (const v of junta[k] || []) { const r = antes.get(v); if (!r) continue; const s = document.createElement('span'); s.className = 'en-v ' + (texto.get(v)[1] || ''); s.textContent = texto.get(v)[0]; s.style.fontSize = getComputedStyle(el).fontSize; document.querySelector('#app').append(s);
            s.animate([{ transform: `translate(${r.left}px,${r.top}px)`, opacity: 1 }, { transform: `translate(${b.left}px,${b.top}px)`, opacity: 1, offset: .85 }, { transform: `translate(${b.left}px,${b.top}px)`, opacity: 0 }], { duration: 900, easing: 'cubic-bezier(.4,.1,.3,1)', fill: 'forwards' }).onfinish = () => s.remove(); } } },
      salta(k) { const f = E2.ficha(k); if (f && !calma()) f.animate([{ transform: 'none' }, { transform: 'translateY(-.18em) scale(1.35)' }, { transform: 'none' }], { duration: 620, easing: 'ease-in-out' }); } };
    pinta([]); return E2;
  };

  /* ---------- reparto ----------
     platos: cuántos hay al partir · lugares: cuántos caben (para armar solo) · de: cuántas van en cada uno (marca los espacios) · frutas: total
     piel: { cosa(), plato(), frente(), alto, base, bandeja(w, h) } cambia los ositos y frutillas por otra cosa (la heladería)
     llenos: { plato: cantidad } al partir · toca: false, 'llenar' (hasta «de») o 'libre' (pone, quita y agrega platos) · cambia(R) después de cada movimiento */
  POLI.reparto = (caja, { platos = 3, lugares = platos, de = 0, frutas = 0, llenos = {}, toca = false, cambia, topa, piel } = {}) => {
    const F = [], R1 = { platos, toca, activo: 0 }; let G = null;
    caja.innerHTML = `<svg class="tk rp" role="img">${MG.KIT.DEFS}<g class="rpb"></g><g class="rpc"></g><g class="rpm"></g><g class="rpf"></g><g class="rpd"></g></svg>`;
    const Z = { cosa: () => `<g transform="scale(1.75)">${TK.cosa('fruti', 0)}</g>`, plato: () => `<g class="rpo">${TK.en(0, 60, 3.3, TK.cosa('osito', 0))}</g>${gel(E(0, 190, 78, 34), 'blanco', 2.6)}<ellipse cx="0" cy="186" rx="60" ry="22" fill="${PAL.azul[0]}"/>`, frente: null, alto: 268, base: 170, num: 250, paso: 50, bandeja: (x, y, w, h) => gel(R(x, y, w, h, 26), 'vainilla', 3), ...piel };
    const svg = caja.firstElementChild, q = s => svg.querySelector(s);
    for (let i = 0; i < frutas; i++) { const g = document.createElementNS('http://www.w3.org/2000/svg', 'g'); g.setAttribute('class', 'rpi'); g.innerHTML = `<g class="rpii">${Z.cosa()}</g>`; q('.rpf').append(g); F.push({ g, en: -1, o: i }); }
    { let i = 0; for (const [p, n] of Object.entries(llenos)) for (let j = 0; j < n; j++) F[i++].en = +p; }
    const enP = i => F.filter(f => f.en === i).sort((a, b) => a.o - b.o), SITIO = { 1: [[0, 2]], 2: [[-25, 2], [25, 2]], 3: [[-26, 10], [26, 10], [0, -24]], 4: [[-27, 14], [27, 14], [-25, -20], [25, -20]], 5: [[-38, 10], [0, 12], [38, 10], [-20, -26], [20, -26]], 6: [[-38, 10], [0, 12], [38, 10], [-38, -28], [0, -28], [38, -28]] };
    const sitio = (n, k) => ((Z.sitio || SITIO)[Math.min(6, Math.max(1, n))][k] || [0, -40 - k * 3]);
    /* medidas según la forma del espacio: se vuelven a sacar al girar la pantalla */
    /* cuántas casillas se ven: los platos puestos y, si se puede, la del «+» (así todo queda centrado y no sobra una fila vacía) */
    const vistas = () => lugares > platos || toca === 'libre' ? R1.platos + (R1.toca === 'libre' && R1.platos < lugares ? 1 : 0) : Math.max(platos, 1);
    const mide = () => {
      const m = Math.max(lugares, 1), v = vistas(), M = caja.closest('.ens') || caja, pie = M.clientHeight > M.clientWidth * .95, cols = pie ? (m <= 3 ? m : m === 4 ? 2 : 3) : m, filas = Math.ceil(v / cols), W = pie ? Math.max(340, cols * 172) : Math.max(620, Math.max(v, Math.min(m, 4)) * 190), an = Math.min(pie && cols === 2 ? 220 : 190, W / cols), al = Z.alto, hayB = frutas > Object.values(llenos).reduce((a, b) => a + b, 0) || toca, fb = pie && frutas > 8 ? 2 : 1, hb = hayB ? 26 + 58 * fb + 18 : 0;
      G = { W, filas, H: filas * al + hb, an, al, cols, m, hb, fb, bw: Math.min(W - 20, Math.max(5, Math.min(9, Math.ceil(frutas / fb))) * Z.paso + 44), by: filas * al + 12 };
      svg.setAttribute('viewBox', `0 0 ${G.W} ${G.H}`); caja.style.setProperty('--vw', G.W); caja.style.setProperty('--vh', G.H);
    };
    const celda = i => { const r = i / G.cols | 0, enFila = Math.min(G.cols, vistas() - r * G.cols); return [G.W / 2 + (i % G.cols - (enFila - 1) / 2) * (G.an + (G.W - G.an * G.cols > 60 ? Math.min(26, (G.W - G.an * G.cols) / G.cols) : 0)), r * G.al]; };
    const plato = i => { const [x, y] = celda(i), n = enP(i).length;
      return `<g class="rpp${R1.toca === 'libre' && i === R1.activo ? ' act' : ''}" data-p="${i}" transform="translate(${x} ${y})"><rect class="rpq" x="${-G.an / 2 + 4}" y="4" width="${G.an - 8}" height="${G.al - 10}" rx="26"/>${Z.plato(i)}`
        + (de ? Array.from({ length: de }, (_, k) => k < n ? '' : `<circle class="rph" cx="${sitio(de, k)[0]}" cy="${Z.base + sitio(de, k)[1]}" r="20"/>`).join('') : '')
        + `<g class="rpv">${gel(C(-G.an / 2 + 30, 32, 21), 'naranja', 2.4)}${TK.num(-G.an / 2 + 30, 41, 26, i + 1, '#5a2a00')}</g><g class="rpnn">${TK.num(0, Z.num, 34, n || '', '#0f776b')}</g></g>`; };
    R1.marcas = new Set(); R1.cuentas = new Set();
    R1.dibuja = () => {
      mide(); q('.rpb').innerHTML = (Z.fondo ? Z.fondo(G) : '') + (G.hb && (R1.toca || piel || F.some(f => f.en < 0)) ? Z.bandeja((G.W - G.bw) / 2, G.by, G.bw, G.hb - 18) : '');
      if (Z.frente) q('.rpd').innerHTML = Array.from({ length: R1.platos }, (_, i) => { const [x, y] = celda(i); return `<g transform="translate(${x} ${y})">${Z.frente(i, enP(i).length, R1.cuentas.has(i))}</g>`; }).join('');
      q('.rpc').innerHTML = Array.from({ length: R1.platos }, (_, i) => plato(i)).join('');
      q('.rpm').innerHTML = R1.toca !== 'libre' ? '' : (R1.platos < lugares ? (([x, y]) => `<g class="rpmas" data-mas transform="translate(${x} ${y})"><rect x="${-G.an / 2 + 16}" y="${G.al * .24}" width="${G.an - 32}" height="${G.al * .52}" rx="26"/>${TK.num(0, G.al * .5 + 20, 62, '+', '#4f36a8')}</g>`)(celda(R1.platos)) : '')
        + (R1.platos > 1 ? (([x, y]) => `<g class="rpmen" data-menos transform="translate(${x + G.an / 2 - 34} ${y + 34})"><circle r="34" fill="transparent"/><circle r="19" fill="#fff" stroke="#c7c9f0" stroke-width="3"/><path d="M-8 0H8" stroke="#a03050" stroke-width="5" stroke-linecap="round"/></g>`)(celda(R1.platos - 1)) : '');
      R1.marcas.forEach(i => q(`[data-p="${i}"]`)?.classList.add('on')); R1.cuentas.forEach(i => q(`[data-p="${i}"]`)?.classList.add('num')); pon();
    };
    const pon = () => { const b = F.filter(f => f.en < 0).sort((x, y) => x.o - y.o), porFila = Math.ceil(b.length / G.fb) || 1, paso = Math.min(Z.paso, (G.bw - 50) / Math.max(1, porFila));
      b.forEach((f, k) => { const r = k / porFila | 0, n = Math.min(porFila, b.length - r * porFila); f.x = G.W / 2 + (k % porFila - (n - 1) / 2) * paso; f.y = G.by + 38 + r * 58; });
      for (let i = 0; i < R1.platos; i++) { const [x, y] = celda(i), L = enP(i); L.forEach((f, k) => { const [a, d] = sitio(de || L.length, k); f.x = x + a; f.y = y + Z.base + d; }); }
      F.forEach(f => { f.g.style.transform = `translate(${f.x}px,${f.y}px)`; }); };
    const nums = () => { for (let i = 0; i < R1.platos; i++) { const t = q(`[data-p="${i}"] .rpnn text`); if (t) t.textContent = enP(i).length || ''; } };
    R1.cuantas = i => enP(i).length; R1.todas = () => Array.from({ length: R1.platos }, (_, i) => enP(i).length); R1.svg = svg; R1.num = i => q(`[data-p="${i}"] .rpnn`); R1.medalla = i => q(`[data-p="${i}"] .rpv`);
    R1.mete = (i, n = 1) => { for (let j = 0; j < n; j++) { const f = F.filter(x => x.en < 0).sort((a, b) => a.o - b.o)[0]; if (!f) return; f.en = i; f.o = 1000 + i * 50 + enP(i).length; } R1.dibuja(); };
    R1.saca = (i, n = 1) => { enP(i).slice(-n).forEach(f => { f.en = -1; f.o = Math.random(); }); R1.dibuja(); };
    R1.masPlato = () => { if (R1.platos < lugares) { R1.platos++; R1.dibuja(); } }; R1.menosPlato = () => { if (R1.platos > 1) { R1.saca(R1.platos - 1, 99); R1.platos--; R1.activo = Math.min(R1.activo, R1.platos - 1); R1.dibuja(); } };
    R1.marca = i => { R1.marcas.add(i); q(`[data-p="${i}"]`)?.classList.add('on'); }; R1.cuenta = i => { R1.cuentas.add(i); if (Z.frente) return R1.dibuja(); q(`[data-p="${i}"]`)?.classList.add('num'); }; R1.limpia = () => { R1.marcas.clear(); R1.cuentas.clear(); R1.dibuja(); };
    R1.brinca = i => { if (calma()) return; enP(i).forEach((f, k) => f.g.firstElementChild.animate([{ transform: 'none' }, { transform: 'translateY(-16px) scale(1.12)' }, { transform: 'none' }], { duration: 560, delay: k * 60, easing: 'ease-in-out' })); q(`[data-p="${i}"] .rpo`)?.animate([{ transform: 'none' }, { transform: 'translateY(-8px)' }, { transform: 'none' }], { duration: 560 }); };
    /* poner una en un plato (con el dedo o tocando) */
    const cabe = i => !de || R1.toca !== 'llenar' || enP(i).length < de;
    const entra = (f, i) => { if (!cabe(i)) { pon(); return topa && topa(i); } if (enP(i).length >= 6 && f.en !== i) { pon(); return topa && topa(i); } if (f.en === i) return pon(); f.en = i; f.o = 1000 + i * 50 + enP(i).length; R1.activo = i; R1.dibuja(); sfx.tap(enP(i).length); if (cambia) cambia(R1, i); };
    const vuelve = f => { f.en = -1; f.o = Math.random(); R1.dibuja(); sfx.pop(); if (cambia) cambia(R1, -1); };
    /* arrastrar o tocar, siempre los dos. Se elige la frutilla más cercana al dedo, así no hay que apuntar justo */
    let D = null; const pt = e => { const m = svg.getScreenCTM().inverse(); return [e.clientX * m.a + e.clientY * m.c + m.e, e.clientX * m.b + e.clientY * m.d + m.f]; }, dePlato = (x, y) => { for (let i = 0; i < R1.platos; i++) { const [a, b] = celda(i); if (Math.abs(x - a) < G.an / 2 + 8 && y > b - 10 && y < b + G.al) return i; } return -1; };
    const libreEn = () => R1.toca === 'llenar' ? Array.from({ length: R1.platos }, (_, i) => i).find(i => enP(i).length < de) ?? -1 : R1.activo;
    svg.addEventListener('pointerdown', e => { if (!R1.toca || D) return; const [x, y] = pt(e);
      if (e.target.closest('[data-menos]')) { sfx.pop(); R1.menosPlato(); return cambia && cambia(R1, -1); } if (e.target.closest('[data-mas]')) { sfx.pop(); R1.masPlato(); R1.activo = R1.platos - 1; R1.dibuja(); return cambia && cambia(R1, -1); }
      const cerca = F.filter(f => R1.toca === 'libre' || f.en < 0).map(f => [Math.hypot(f.x - x, f.y - y), f]).sort((a, b) => a[0] - b[0])[0], enB = G.hb && y > G.by - 14;
      if (cerca && (cerca[0] < 40 || enB && cerca[1].en < 0)) { D = { f: cerca[1], x, y, id: e.pointerId, mov: false }; try { svg.setPointerCapture(e.pointerId); } catch (z) { } D.f.g.classList.add('mano'); q('.rpf').append(D.f.g); e.preventDefault(); return; }
      const i = dePlato(x, y); if (i >= 0) { const f = F.filter(a => a.en < 0).sort((a, b) => a.o - b.o)[0]; R1.activo = i; if (f) entra(f, i); } });
    svg.addEventListener('pointermove', e => { if (!D || e.pointerId !== D.id) return; const [x, y] = pt(e); if (!D.mov && Math.hypot(x - D.x, y - D.y) < 10) return; D.mov = true; D.f.g.style.transform = `translate(${x}px,${y - 14}px)`; const i = dePlato(x, y); svg.querySelectorAll('.rpp').forEach(p => p.classList.toggle('sobre', +p.dataset.p === i)); });
    const suelta = e => { if (!D || e.pointerId !== D.id) return; const { f, mov } = D, [x, y] = pt(e); D = null; f.g.classList.remove('mano'); svg.querySelectorAll('.sobre').forEach(p => p.classList.remove('sobre'));
      if (e.type === 'pointercancel') return pon(); if (mov) { const i = dePlato(x, y); return i >= 0 ? entra(f, i) : f.en >= 0 && R1.toca === 'libre' ? vuelve(f) : pon(); }
      if (f.en >= 0) return vuelve(f); const i = libreEn(); if (i >= 0) entra(f, i); };
    svg.addEventListener('pointerup', suelta); svg.addEventListener('pointercancel', suelta);
    const ro = new ResizeObserver(() => { if (!svg.isConnected) return ro.disconnect(); if (!D) R1.dibuja(); }); ro.observe(caja.closest('.ens') || caja); R1.dibuja(); nums(); return R1;
  };

  /* ---------- motor de ayuda ----------
     clase: { tipo, nueva(): datos, monta(caja, datos, api), ensena(caja, datos, fin), juntos(caja, datos, fin) }
     api.bien(frase) · api.mal(pista, luz). Primer error, pista; segundo, Poli lo enseña con el mismo dibujo y viene una parecida, sin ayuda.
     Si también cuesta esa, la hacen juntos y se sigue: nunca más de una extra. Con dos respuestas se enseña al primer error (ya no queda qué elegir).
     POLI.costo[tipo] cuenta lo que hubo que enseñar, y el próximo juego lo vuelve a preguntar. No vence por tiempo: se va cuando sale a la primera.
     En el piloto dura mientras la app esté abierta; guardarlo con el progreso es de la app completa */
  POLI.costo = {};
  POLI.motor = (body, ctx, K) => {
    let extra = false, previa = '';
    const parte = intro => { let d, t = 0; do d = K.nueva(); while (JSON.stringify(d) === previa && ++t < 20); previa = JSON.stringify(d); let fallas = 0, cerrada = false; const tope = d.opciones === 2 ? 1 : 2; body.innerHTML = ''; body.dataset.motor = extra ? 'extra' : 'pregunta';
      const listo = frase => { cerrada = true; if (!fallas && !extra) delete POLI.costo[K.tipo]; sfx.ok(); poli.cheer(frase); body.dataset.motor = 'bien'; ctx.unlock(); };
      K.monta(body, d, { intro, bien: f => { if (!cerrada) listo(f); }, cerrada: () => cerrada,
        mal: (pista, luz) => { if (cerrada) return; fallas++; sfx.bad(); if (luz) luz(); if (fallas < tope) return poli.oops(pista); cerrada = true; POLI.costo[K.tipo] = (POLI.costo[K.tipo] || 0) + 1; body.dataset.motor = 'ensena';
          setTimeout(() => { if (!body.isConnected) return; if (extra) return (K.juntos || K.ensena)(body, d, () => { body.dataset.motor = 'bien'; ctx.unlock(); }); K.ensena(body, d, () => { extra = true; parte('Ahora prueba con esta, que es parecida.'); }); }, 900); } }); };
    parte(K.intro || '');
  };
}
