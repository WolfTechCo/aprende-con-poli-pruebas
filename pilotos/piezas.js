'use strict';
/* =========================================================
   PIEZAS PARA LOS TEMAS (TK): dibujos y respuestas que se repiten entre temas. Si una pieza le sirve a otro tema, va aquí;
   si es de uno solo, va en su carpeta. Todas usan el estilo Gel (MG.KIT) y crecen con la pantalla: TK.svg(ancho, alto, dibujo).
   Dos partes que se juntan: lila para la primera y naranja para la segunda (igual que «parte y suma» de Multiplicación).
   ========================================================= */
const TK = (() => {
  const K = MG.KIT, { PAL, DEFS, P, C, E, R, gel, arc } = K;
  const COL = { 1: 'naranja', 2: 'lila' }; // los mismos números que usa Poli al hablar: {2|8 lilas} y {1|5 naranjas}
  const svg = (w, h, g, cls = '', al = '') => `<svg class="tk ${w > h * 1.8 ? 'ancho ' : ''}${cls}" viewBox="0 0 ${w} ${h}" style="--vw:${w};--vh:${h}" ${al ? `role="img" aria-label="${al}"` : 'aria-hidden="true"'}>${DEFS}${g}</svg>`;
  const en = (x, y, s, g, cls = '', at = '') => `<g transform="translate(${x} ${y}) scale(${s})"><g class="${cls}" ${at}>${g}</g></g>`;
  /* cosa suelta de las que ya existen (MG.KIT.ITEM): miden unos 26 de ancho y su centro es 0,0 */
  const cosa = (k, i = 0) => K.ITEM[k](i);
  const num = (x, y, s, t, c = '#2b2d6e') => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Baloo 2,Arial" font-weight="800" font-size="${s}" fill="${c}">${t}</text>`;
  /* ficha redonda de color para contar: cara y brillo */
  const ficha = p => K.piso(11, 9) + gel(C(0, 0, 11), p, 1.4) + arc('M-7 -3.5Q-5.5 -7.5 -1.5 -8.2', 2) + K.face(1, .85);
  /* ---------- tabla de 10: dos filas de 5, se llena de izquierda a derecha y primero la de arriba ----------
     celdas: lista de hasta 10 (1 naranja, 2 lila, 0 vacía) · hueco: marca las vacías · x, y: dónde va dentro de un dibujo más grande */
  const CEL = 34, TW = CEL * 5 + 12, TH = CEL * 2 + 12;
  const centro = (i, x = 0, y = 0) => [x + 6 + CEL * (i % 5) + CEL / 2, y + 6 + CEL * (i / 5 | 0) + CEL / 2];
  const tabla = (celdas, { x = 0, y = 0, hueco = false, cls = '' } = {}) => gel(R(x + 1.5, y + 1.5, TW - 3, TH - 3, 12), 'vainilla', 2.4)
    + Array.from({ length: 10 }, (_, i) => { const [cx, cy] = centro(i, x, y), v = celdas[i] || 0;
      return `<rect x="${cx - CEL / 2 + 1.5}" y="${cy - CEL / 2 + 1.5}" width="${CEL - 3}" height="${CEL - 3}" rx="8" fill="#fff" stroke="${hueco && !v ? PAL.lila[2] : PAL.vainilla[3]}" stroke-width="${hueco && !v ? 2 : 1.2}" ${hueco && !v ? 'stroke-dasharray="4 3.4" class="tkh"' : 'stroke-opacity=".6"'}/>`
        + (v ? en(cx, cy, 1.08, `<rect x="-15.700" y="-15.700" width="31.400" height="31.400" fill="transparent"/>` + ficha(COL[v]), `tkf ${cls}`, `data-i="${i}" data-c="${v}"`) : ''); }).join('');
  const lleno = (a, b = 0) => [...Array(a).fill(2), ...Array(b).fill(1)];
  const tabla10 = (a, b = 0, o = {}) => svg(TW, TH, tabla(lleno(a, b), o), 'tk10', o.al);
  /* dos dibujos que se juntan: de pie, uno bajo el otro; acostado, uno al lado del otro (así las piezas quedan grandes para tocarlas).
     w, h: medida de cada uno (h puede ser [alto1, alto2]) · da: sitio = dónde parte el segundo */
  const acostado = () => innerWidth > innerHeight * 1.15;
  const junto = () => acostado() && innerHeight < 560; // con botones al lado queda menos ancho: uno al lado del otro solo en celular acostado
  const dos = (w, h, g1, g2, cls = '', al = '', conBotones = false) => { const [h1, h2] = Array.isArray(h) ? h : [h, h], L = conBotones ? junto() : acostado(), x = L ? w + 8 : 0, y = L ? 0 : h1 + 8;
    return svg(L ? w * 2 + 8 : w, L ? Math.max(h1, h2) : h1 + h2 + 8, g1 + `<g transform="translate(${x} ${y})">${g2}</g>`, cls, al); };
  const segundo = (w, h) => acostado() ? [w + 8, 0] : [0, h + 8];
  /* dos tablas de 10: celdas1 y celdas2 como en tabla(); dosTablas(a, b) es a en lila y b en naranja */
  const parTablas = (c1, c2, o = {}) => dos(TW, TH, tabla(c1, o), tabla(c2, { cls: o.cls }), 'tk10', o.al, o.botones);
  const dosTablas = (a, b, o = {}) => parTablas(lleno(a), lleno(0, b), o);
  /* ---------- cinta numerada: de «de» a «a»; marca: {número: 1 o 2}; saltos: lista de [desde, hasta]; tapa: números que van con «?» · ciegas: casillas sin número ---------- */
  const cinta = (de, a, { marca = {}, saltos = [], tapa = [], ciegas = [], color = 1, al = '' } = {}) => {
    const W = 34, n = a - de + 1, alto = saltos.length ? 30 : 4, x = v => 4 + (v - de) * W + W / 2;
    const cel = Array.from({ length: n }, (_, i) => { const v = de + i, m = marca[v], q = tapa.includes(v);
      return `<rect x="${x(v) - W / 2 + 1.2}" y="${alto + 4}" width="${W - 2.4}" height="34" rx="8" fill="${m ? `url(#kg-${COL[m]})` : '#fff'}" stroke="${m ? PAL[COL[m]][3] : PAL.lila[1]}" stroke-width="2" ${q ? 'stroke-dasharray="4 3.4"' : ''}/>` + num(x(v), alto + 28, 19, q ? '?' : ciegas.includes(v) ? '' : v, m === 1 ? '#5a2a00' : '#2b2d6e'); }).join('');
    const arco = saltos.map(([p, q]) => `<path class="tks" d="M${x(p)} ${alto + 1}Q${(x(p) + x(q)) / 2} ${alto - 30} ${x(q)} ${alto + 1}" fill="none" stroke="${PAL[COL[color]][2]}" stroke-width="3.4" stroke-linecap="round"/><path d="M${x(q) - 5} ${alto - 7}L${x(q)} ${alto + 1}L${x(q) - 10} ${alto - .5}" fill="none" stroke="${PAL[COL[color]][2]}" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>`).join('');
    return svg(n * W + 8, alto + 42, arco + cel, 'tkcinta', al);
  };
  /* filas parejas de cosas, una bajo la otra y bien alineadas: para comparar uno a uno. filas: [{ k, n, i }] */
  const filas = (L, { paso = 30, al = '' } = {}) => { const m = Math.max(...L.map(f => f.n)); return svg(m * paso + 6, L.length * 34 + 4, L.map((f, r) => Array.from({ length: f.n }, (_, c) => en(3 + c * paso + paso / 2, 18 + r * 34, 1.05, cosa(f.k, f.i || 0), 'tkc', `data-r="${r}" data-c="${c}"`)).join('')).join(''), 'tkfilas', al); };
  /* un grupo de cosas en filas de a 5 (contar sin perderse) */
  const grupo = (k, n, { i = 0, porFila = 5, al = '', cls = '' } = {}) => { const c = Math.min(n, porFila), f = Math.ceil(n / porFila); return svg(c * 30 + 4, f * 32 + 4, Array.from({ length: n }, (_, j) => en(2 + (j % porFila) * 30 + 15, 17 + (j / porFila | 0) * 32, 1.05, cosa(k, i), 'tkc', `data-c="${j}"`)).join(''), 'tkgrupo ' + cls, al); };
  /* ---------- respuestas ---------- */
  /* tres números: el correcto y dos errores que un niño sí cometería (cands: esos errores; si faltan, se completa con vecinos).
     La correcta cae por igual como la menor, la del medio o la mayor: antes era casi siempre la del medio y se adivinaba sin mirar (30-12).
     min y max: rango permitido · solo: usa nada más que cands, cuando un vecino también podría ser correcto */
  const numeros = (bien, cands, voz, pista, { min = 0, max = 20, solo = false } = {}) => {
    const vale = v => Number.isInteger(v) && v !== bien && v >= min && v <= max, L = [...new Set([...shuffle(cands), ...(solo ? [] : [bien + 1, bien - 1, bien + 2, bien - 2])].filter(vale))];
    const bajo = L.filter(v => v < bien), alto = L.filter(v => v > bien), sirve = [0, 1, 2].filter(r => bajo.length >= r && alto.length >= 2 - r), r = sirve.length ? pick(sirve, 1)[0] : -1;
    const w = r < 0 ? L.slice(0, 2) : [...bajo.slice(0, r), ...alto.slice(0, 2 - r)];
    return shuffle([bien, ...w]).map(v => ({ html: v, ok: v === bien, say: voz, hint: typeof pista === 'function' ? pista(v) : pista }));
  };
  const caja = (g, cap = '') => `<div class="nshape">${g}${cap ? `<span class="mcap">${cap}</span>` : ''}</div>`;
  /* cuenta escrita con sus dos partes de color: 8 + 5 = ? */
  const cuenta = (a, b, r = '') => `<span class="tkcuenta"><b class="tk2">${a}</b>\u00a0<i>+</i>\u00a0<b class="tk1">${b}</b>${r === '' ? '' : `\u00a0<i>=</i>\u00a0<b>${r}</b>`}</span>`;
  /* primero se hace y después se responde: cambia el rótulo por los botones. Se llama desde tap.monta */
  const responde = (body, opts, win, miss, cls = '') => { const o = document.createElement('div'); o.className = 'opts'; o.innerHTML = opts.map((x, i) => `<button class="opt ${cls}" data-i="${i}">${x.html}</button>`).join('');
    $('.taphint', body).replaceWith(o); $('.qwrap', body).classList.remove('tapq'); let listo = false;
    $$('.opt', o).forEach(t => t.onclick = () => { if (listo || t.classList.contains('wrong')) return; const x = opts[+t.dataset.i]; if (x.ok) { listo = true; t.classList.add('right'); win(x.say); } else { t.classList.add('wrong'); miss(x.hint); } }); return o; };
  /* «8 + 5» sin que se corte en dos líneas */
  const mas = (a, b) => `${a}\u00a0+\u00a0${b}`;
  /* luz que muestra dónde mirar al equivocarse: hintFx: TK.luz('.tkh') */
  const luz = sel => body => $$(sel, body).forEach(x => { x.classList.remove('tkluz'); void x.getBoundingClientRect(); x.classList.add('tkluz'); });
  return { responde, mas, luz, acostado, dos, segundo, parTablas, K, PAL, P, C, E, R, gel, arc, svg, en, cosa, num, ficha, centro, tabla, tabla10, dosTablas, cinta, filas, grupo, numeros, caja, cuenta, TW, TH, CEL };
})();
