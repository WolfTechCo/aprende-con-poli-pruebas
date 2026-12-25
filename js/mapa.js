/* Mapa, fondos y ambiente (dueño, 25-12: íconos sobre el pasto, Gran Desafío con pedestal, fondo de preguntas con cosas del capítulo y sus nubes y puntos).
   Todo lo que cambia de un ambiente a otro está en TEMAS: colores del mar, del pasto y de la arena, y los adornos. Hoy hay uno solo para toda la app;
   si se deciden los temas (ambiente por capítulo, festividades o premio), se agrega otro aquí y se elige en temaDe() */
const TEMAS = { isla: { mar: ['#9be8f2', '#49c4ea'], pasto: 'verde', arena: 'vainilla', izq: 'palmera', der: 'estrella' } };
const temaDe = () => TEMAS.isla;
const ADORNO = (() => {
  const { PAL, P, C, E, R, gel } = MG.KIT;
  const g = (d, c, w = 1.8) => gel(P(d), c, w), ci = (x, y, r, c, w = 1.4) => gel(C(x, y, r), c, w), ro = (x, y, w, h, r, c, s = 1.6) => gel(R(x, y, w, h, r), c, s);
  const li = (d, c, w = 2, o = 1) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" opacity="${o}"/>`;
  const en = (x, y, k, h) => `<g transform="translate(${x} ${y}) scale(${k})">${h}</g>`;
  /* cada uno se apoya en (0,0) y mide unos 45 de alto */
  const A = {
    palmera: () => li('M0 0Q4 -20 -2 -36', PAL.cafe[3], 6) + li('M0 0Q4 -20 -2 -36', PAL.cafe[1], 3.4) + [[-150, 24], [-30, 24], [-100, 18], [10, 20], [170, 20]].map(([a, l]) => `<g transform="translate(-2 -37) rotate(${a})">${g(`M0 0Q${l * .5} -9 ${l} 3Q${l * .5} 2 0 0Z`, 'hoja', 1.4)}</g>`).join(''),
    estrella: () => `<g transform="translate(0 -9)">${g(`M${starPts(0, 0, 14, 7.5).split(' ').join('L').replace(/,/g, ' ')}Z`, 'naranja')}</g>`,
    pino: () => ro(-3, -8, 6, 10, 2, 'cafe', 1.4) + g('M0 -40L15 -20H-15Z', 'hoja') + g('M0 -28L18 -7H-18Z', 'hoja'),
    casa: () => ro(-12, -20, 22, 22, 4, 'amarillo', 1.8) + g('M-1 -38L11 -21H-13Z', 'rojo') + ro(-4, -11, 7, 12, 2, 'cafe', 1.2),
    cristal: () => g('M0 -42L10 -26L6 0H-6L-10 -26Z', 'agua') + g('M13 -24L20 -14L16 0H8L6 -14Z', 'lila') + li('M-3 -30V-8', '#fff', 2, .8),
    cubo: () => g('M-13 -16L-5 -23H13L5 -16Z', 'azul', 1.6) + g('M5 -16L13 -23V-5L5 2Z', 'azul', 1.6) + ro(-13, -16, 18, 18, 2, 'agua'),
    flor: c => li('M0 0V-20', PAL.hoja[3], 4) + [0, 72, 144, 216, 288].map(a => `<g transform="translate(0 -28) rotate(${a})">${gel(E(0, -9, 6, 8), c || 'rosa', 1.4)}</g>`).join('') + ci(0, -28, 5.5, 'amarillo'),
    hongo: () => ro(-5, -14, 10, 15, 4, 'crema') + g('M-16 -12Q-15 -31 0 -31Q15 -31 16 -12Z', 'rojo') + [[-6, -21, 3], [5, -24, 2.6], [8, -16, 2]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff"/>`).join(''),
    manzano: () => ro(-4, -14, 8, 16, 3, 'cafe') + g('M-20 -22Q-22 -44 0 -45Q22 -44 20 -22Q14 -11 0 -12Q-14 -11 -20 -22Z', 'hoja') + [[-9, -27], [7, -33], [6, -20]].map(([x, y]) => ci(x, y, 4, 'rojo', 1.2)).join(''),
    canasto: () => [-8, 0, 8].map((x, i) => ci(x, -16, 6, ['rojo', 'amarillo', 'verde'][i])).join('') + g('M-14 -13H14L10 2H-10Z', 'naranja', 1.6),
    molino: () => g('M-8 1L-5 -28H5L8 1Z', 'blanco') + g('M-7 -27L0 -38L7 -27Z', 'rojo', 1.6) + `<g transform="translate(0 -27)"><g class="aspas">${[20, 110, 200, 290].map(a => `<g transform="rotate(${a})">${g('M0 0L4 -5L4 -21H-3Z', 'amarillo', 1.2)}</g>`).join('')}</g></g>` + ci(0, -27, 3, 'cafe', 1.2),
    relojsol: () => gel(E(0, -3, 16, 6), 'crema', 1.6) + g('M-2 -4L8 -4L-2 -22Z', 'naranja', 1.6),
  };
  return { ...A, g, ci, ro, li, en };
})();
/* cosas de cada capítulo para el fondo de lecciones y preguntas: esquina izquierda y derecha */
const COSAS = { 1: ['pino', 'casa'], 2: ['cristal', 'cubo'], 3: ['palmera', 'estrella'], 4: ['flor', 'hongo'], 5: ['manzano', 'canasto'], 6: ['molino', 'relojsol'] };
const svgEn = (vb, h, c = '') => `<svg class="${c}" viewBox="${vb}" aria-hidden="true">${MG.KIT.DEFS}${h}</svg>`;

/* ---------- el mapa ---------- */
/* una isla: arena, pasto, adornos y bandera si ya está terminada. El Gran Desafío tiene pedestal, banderines y rayos: se nota que es el final aunque esté cerrado */
function islaSvg({ cerrada, lista, final }) {
  const T = temaDe(), { g, ro, li, en } = ADORNO, { PAL, E, gel, arc } = MG.KIT, pa = cerrada ? 'blanco' : T.pasto, ar = cerrada ? 'blanco' : T.arena;
  const base = '<ellipse cx="100" cy="86" rx="97" ry="36" fill="#fff" opacity=".35"/><ellipse cx="100" cy="85" rx="90" ry="32" fill="#fff" opacity=".45"/>'
    + g('M14 76Q16 54 48 50Q100 34 152 50Q184 54 186 76Q184 100 100 106Q16 100 14 76Z', ar, 2.4) + g('M28 68Q32 50 60 47Q100 36 140 47Q168 50 172 68Q168 86 100 91Q32 86 28 68Z', pa, 2.2) + arc('M40 62Q46 54 62 51', 4, .7);
  if (final) { const p = cerrada ? 'blanco' : 'crema', b = c => cerrada ? 'blanco' : c;
    const esc = (y, r, h) => `<path d="M${100 - r} ${y}V${y + h}Q${100 - r} ${y + h + r * .3} 100 ${y + h + r * .3}Q${100 + r} ${y + h + r * .3} ${100 + r} ${y + h}V${y}Z" fill="url(#kg-${p})" stroke="${PAL[p][3]}" stroke-width="2.2"/>` + gel(E(100, y, r, r * .28), p, 2.2);
    const rayos = cerrada ? '' : `<g class="rayos" fill="#fff3a8">${Array.from({ length: 12 }, (_, i) => `<path d="M100 8L${93} -72H107Z" transform="rotate(${i * 30} 100 8)" opacity="${i % 2 ? .5 : .85}"/>`).join('')}</g>`;
    const asta = (x, q, c) => li(`M${x} 66V-6`, cerrada ? '#a3abca' : '#8d5a2b', 4) + g(`M${x} -5L${x + q * 24} -2L${x + q * 17} 6L${x + q * 24} 14L${x} 12Z`, b(c), 1.6);
    return svgEn('0 -30 200 142', rayos + base + asta(38, -1, 'rojo') + asta(162, 1, 'azul') + esc(66, 50, 9) + esc(51, 35, 9), 'isv fin'); }
  const ado = cerrada ? '' : en(33, 60, 1.05, ADORNO[T.izq]()) + en(168, 76, .95, ADORNO[T.der]()) + '<ellipse cx="100" cy="70" rx="40" ry="8.500" fill="#2b2d6e" opacity=".2"/>';
  const ban = lista && !cerrada ? en(146, 36, 1, li('M0 24V-14', '#8d5a2b', 4) + g('M2 -14L22 -7L2 1Z', 'rojo', 1.6)) : '';
  return svgEn('0 -30 200 142', base + ado + ban, 'isv');
}
const icoIsla = (n, ch) => isIntro(n.id) ? svgEn('0 0 100 100', ADORNO.g(`M${starPts(50, 53, 45, 24).split(' ').join('L').replace(/,/g, ' ')}Z`, 'amarillo', 4) + MG.KIT.arc('M31 44L43 42L48 28', 4, .85))
  : n.free ? icoJuego({ id: 'x', c: '#9b6bff' }, 'paint') : n.isChal ? icoGel('trofeo') : figSvg(FIG[n.id]);
/* camino: lo recorrido se ve lleno y dorado; lo que falta, punteado */
function caminoMapa(ns) {
  const tramo = (a, b) => { const m = (a.x + b.x) / 2; return ` C ${m} ${a.y}, ${m} ${b.y}, ${b.x} ${b.y}`; }, k = ns.findIndex(n => n.current), fin = k < 0 ? ns.length - 1 : k;
  let si = `M ${ns[0].x} ${ns[0].y}`, no = `M ${ns[fin].x} ${ns[fin].y}`; for (let i = 1; i < ns.length; i++) i <= fin ? si += tramo(ns[i - 1], ns[i]) : no += tramo(ns[i - 1], ns[i]);
  return `<svg class="path" viewBox="0 0 100 100" preserveAspectRatio="none"><path class="falta" d="${no}"/><path class="hecho2" d="${si}"/><path class="hecho" d="${si}"/></svg>`;
}

/* ---------- fondos ---------- */
/* 'mapa': mar · 'juego': el cielo de siempre, con sus nubes y puntos en los costados para no estorbar la lectura, y cosas del capítulo abajo · 'cielo': el de siempre */
const JUEGO = ['lesson', 'game', 'challenge', 'build', 'paint', 'hunt', 'island'];
let fondoHoy = '';
function ponFondo() {
  const ch = +curChapter() || 0, tipo = cur.name === 'map' ? 'mapa' : JUEGO.includes(cur.name) && COSAS[ch] ? 'juego' : 'cielo', clave = tipo + (tipo === 'juego' ? ch : '');
  $('#app').dataset.fondo = tipo; $('#app').dataset.vista = cur.name;
  if (clave === fondoHoy) return; fondoHoy = clave;
  $('#bg .extra')?.remove(); if (tipo === 'cielo') return;
  const d = document.createElement('div'); d.className = 'extra ' + tipo; const T = temaDe();
  if (tipo === 'mapa') { const r = i => { const v = Math.sin(i * 91.7) * 4375.5; return v - Math.floor(v); };
    d.style.background = `linear-gradient(180deg,${T.mar[0]},${T.mar[1]})`;
    d.innerHTML = Array.from({ length: 26 }, (_, i) => `<svg class="ola" viewBox="0 0 40 12" style="left:${(r(i) * 96).toFixed(1)}%;top:${(r(i + 50) * 92).toFixed(1)}%"><path d="M2 8q9 -7 18 0t18 0" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/></svg>`).join(''); }
  else { const [a, b] = COSAS[ch], P = MG.KIT.PAL.verde;
    d.innerHTML = `<svg class="loma" viewBox="0 0 100 20" preserveAspectRatio="none"><path d="M0 20V6Q14 0 34 12Q50 17 66 12Q86 0 100 6V20Z" fill="${P[1]}"/><path d="M0 6Q14 0 34 12Q50 17 66 12Q86 0 100 6" fill="none" stroke="${P[3]}" stroke-opacity=".5" stroke-width="2.400" vector-effect="non-scaling-stroke"/></svg>`
      + svgEn('-26 -50 52 54', ADORNO[a](), 'cosa izq') + svgEn('-26 -50 52 54', ADORNO[b](), 'cosa der'); }
  $('#bg').append(d);
}
