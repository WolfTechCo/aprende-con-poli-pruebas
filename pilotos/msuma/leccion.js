'use strict';
/* PILOTO «Sumas que se repiten», versión nueva (31-12-2026). La lección de hoy sigue igual en su isla (js/multiplicacion.js).
   Una idea en tres momentos: Poli lo hace, lo hacen juntos, lo hace solo. Después, dos preguntas con el motor de ayuda.
   Fuente: SM Savia 2° básico, Texto p102-105 (grupos iguales, suma de iguales, «veces» y el punto); Mineduc 2°, OA 11. Cuentos, números y dibujos propios.
   Colores de la app: naranja cuántas veces, verde azulado cuánto hay en cada uno. Comentarios del dueño: poli-referencias, bloque-30-12/leccion-sumas */
{
  const VEZ = ['', 'una vez', 'dos veces', 'tres veces', 'cuatro veces', 'cinco veces'], ORD = ['', 'el primero', 'el segundo', 'el tercero', 'el cuarto'];
  const suma = (g, n, hasta = g) => Array.from({ length: g }, (_, i) => [...(i ? [['p' + i, '+', 'en-op']] : []), ['s' + i, i < hasta ? n : '<u></u>', i < hasta ? 'mn' : '']]).flat();
  const veces = (g, n) => [['g', g, 'mv'], ['v', 'veces', 'mv'], ['n', n, 'mn']], punto = (g, n, r) => [['g', g, 'mv'], ['v', '·', 'en-op'], ['n', n, 'mn'], ...(r ? [['e', '=', 'en-op'], ['r', g * n]] : [])];
  const marco = b => { b.innerHTML = '<div class="ens"><div class="ensd"></div><div class="ensp"><div class="ense"></div><div class="ensb"></div></div></div>'; return [$('.ensd', b), POLI.ecuacion($('.ense', b)), $('.ensb', b)]; };
  const masSuma = (g, n) => Array(g).fill(n).join(' más ');
  /* repetir lo que Poli explicó, cuantas veces quiera (dueño, 31-12) */
  const otraVez = (caja, f) => { caja.innerHTML = '<button class="btn sm ghost ensv">Ver otra vez</button>'; $('.ensv', caja).onclick = () => { sfx.pop(); caja.innerHTML = ''; f(); }; };

  /* 1 · Poli lo hace: cada frase llena un plato y escribe su número en la suma */
  const poliLoHace = (b, ctx) => {
    const g = 3, n = 2, corre = () => { const [d, ec, bot] = marco(b), r = POLI.reparto(d, { platos: g, frutas: g * n });
      const da = i => () => { r.mete(i, n); setTimeout(() => { if (!b.isConnected) return; r.cuenta(i); POLI.vuela(r.num(i), ec.ficha('s' + (i - 1)) || ec.el, n, 'mn', () => ec.pon([...suma(i + 1, n)])); }, calmaMs(620)); };
      POLI.guion(b, [
        { say: `Vienen ${g} ositos a tomar once, y a cada uno le vamos a dar ${n} frutillas.` },
        { say: 'Dos para el primero,', hace: da(0), min: 1500 }, { say: 'dos más para el segundo,', hace: da(1), min: 1500 }, { say: 'y dos más para el tercero.', hace: da(2), min: 1700 },
        { say: `Como a todos les dimos lo mismo, sumamos ${masSuma(g, n)},`, hace: () => { for (let i = 0; i < g; i++) setTimeout(() => { if (b.isConnected) { r.brinca(i); ec.salta('s' + i); } }, 700 + i * 500); }, min: 2400 },
        { say: `y en total son ${g * n}.`, hace: () => ec.pon([...suma(g, n), ['e', '=', 'en-op'], ['r', g * n]]), min: 1300 },
      ], () => { if (!ec.ficha('r')) ec.pon([...suma(g, n), ['e', '=', 'en-op'], ['r', g * n]]); for (let i = 0; i < g; i++) r.cuenta(i); ctx.unlock(); otraVez(bot, corre); }); };
    corre();
  };
  const calmaMs = ms => matchMedia('(prefers-reduced-motion:reduce)').matches ? 60 : ms;

  /* de la suma a «veces» y al punto: todo en el mismo bloque, que se transforma */
  const transforma = (b, r, ec, g, n, fin) => POLI.guion(b, [
    { say: `¡Quedaron todos iguales! Entonces, ${masSuma(g, n)} son ${g * n}.`, hace: () => { ec.pon([...suma(g, n), ['e', '=', 'en-op'], ['r', g * n]]); }, min: 1800 },
    { say: `Y fíjate cuántas veces pusimos ${n}:`, min: 1100 },
    ...Array.from({ length: g }, (_, i) => ({ say: i === g - 1 ? `¡y ${VEZ[i + 1]}!` : `${VEZ[i + 1]},`, hace: () => { r.marca(i); r.brinca(i); ec.salta('s' + i); }, min: 950 })),
    { say: `Por eso también podemos decir ${g} veces ${n}.`, hace: () => { ec.pon(veces(g, n), { junta: { n: Array.from({ length: g }, (_, i) => 's' + i) } }); POLI.vuela(r.medalla(g - 1), ec.ficha('g'), g, 'mv'); }, min: 2300 },
    { say: 'Y como escribir «veces» es largo,', min: 900 }, { say: 'en su lugar ponemos un punto.', hace: () => ec.pon(punto(g, n)), min: 1500 }, { say: `Se lee ${g} por ${n}, y es ${g * n}.`, hace: () => ec.pon(punto(g, n, true)), min: 1500 },
    { say: `Así que ${g} por ${n} es lo mismo que sumar ${masSuma(g, n)}, pero más corto. ¡Eso es multiplicar!`, hace: () => { if (!ec.ficha('r')) ec.pon(punto(g, n, true)); setTimeout(() => ec.salta('g'), 300); setTimeout(() => ec.salta('n'), 900); } },
  ], fin);

  /* 2 · Lo hacen juntos: Poli llena el primero y el niño, los demás */
  const juntos = (b, ctx) => {
    const g = 3, n = 4, [d, ec, bot] = marco(b), r = POLI.reparto(d, { platos: g, de: n, frutas: g * n, cambia: (R, i) => {
      const c = R.cuantas(i), llenos = R.todas().filter(x => x === n).length; if (c < n) return speak(String(c)); R.cuenta(i); R.brinca(i); ec.pon(suma(g, n, llenos)); if (llenos < g) { poli.say(`¡Eso, ${n}! Ahora el que falta.`); return; }
      R.toca = false; R.dibuja(); sfx.ok(); setTimeout(() => b.isConnected && fin(), 700); }, topa: () => poli.say(`Ese plato ya tiene ${n}. Llena el otro.`) });
    const repite = () => { r.limpia(); for (let i = 0; i < g; i++) r.cuenta(i); ec.pon(suma(g, n)); transforma(b, r, ec, g, n, listo); }, listo = () => { ctx.unlock(); otraVez(bot, repite); }, fin = () => transforma(b, r, ec, g, n, listo);
    b.__juega = () => { for (let i = 1; i < g; i++) for (let j = 0; j < n; j++) toca(r, 0); };
    POLI.guion(b, [{ say: `Ahora hazlo conmigo: yo le pongo ${n} a este osito,`, hace: () => { r.mete(0, n); r.cuenta(0); ec.pon(suma(g, n, 1)); }, min: 1500 }],
      () => { r.toca = 'llenar'; poli.say('¿y me ayudas con los otros dos? Arrastra las frutillas o tócalas.'); });
  };
  /* un toque de verdad en la bandeja: lo usan las pruebas automáticas */
  const toca = r => { const m = r.svg.getScreenCTM(), f = [...r.svg.querySelectorAll('.rpi')].map(x => x.style.transform.match(/([-\d.]+)px, ?([-\d.]+)px/).slice(1).map(Number)).sort((a, b) => b[1] - a[1])[0], o = { bubbles: true, pointerId: 1, clientX: f[0] * m.a + m.e, clientY: f[1] * m.d + m.f }; for (const t of ['pointerdown', 'pointerup']) r.svg.dispatchEvent(new PointerEvent(t, o)); };

  /* explicación con el mismo dibujo: se llena o se marca plato por plato */
  const cuentaVeces = (b, r, g, n, abre, cierra, fin) => { r.limpia(); POLI.guion(b, [{ say: abre, min: 1200 },
    ...Array.from({ length: g }, (_, i) => ({ say: i === g - 1 ? `y ${VEZ[i + 1]}.` : `${VEZ[i + 1]},`, hace: () => { r.marca(i); r.cuenta(i); r.brinca(i); }, min: 1000 })), { say: cierra, hace: () => { for (let i = 0; i < g; i++) setTimeout(() => b.isConnected && r.brinca(i), i * 160); }, min: 2000 }], fin); };

  /* 3 · Lo hace solo: decide cuántos platos y cuántas en cada uno */
  const PARES = [[4, 2], [2, 5], [4, 3], [2, 3], [3, 5]];
  const armar = { tipo: 'veces', nueva: () => { const [g, n] = pick(PARES, 1)[0]; return { g, n }; },
    monta: (b, { g, n }, api) => { const [d, ec, bot] = marco(b); b.__r = POLI.reparto(d, { platos: 1, lugares: 5, frutas: Math.min(20, g * n + 3), toca: 'libre', cambia: (R, i) => { if (i >= 0) speak(String(R.cuantas(i))); $('.enslisto', b).disabled = !R.todas().some(Boolean); }, topa: () => poli.say('En ese plato ya no caben más.') });
      ec.pon(veces(g, n)); bot.innerHTML = '<button class="btn enslisto" disabled>¡Listo!</button>'; const r = b.__r;
      b.__juega = () => { while (r.platos < g) r.masPlato(); while (r.platos > g) r.menosPlato(); r.todas().forEach((c, i) => c < n ? r.mete(i, n - c) : c > n && r.saca(i, c - n)); $('.enslisto', b).disabled = false; $('.enslisto', b).onclick(); };
      b.__falla = () => { r.saca(0, 9); r.mete(0, n + 1 > 6 ? 1 : n + 1); $('.enslisto', b).disabled = false; $('.enslisto', b).onclick(); };
      poli.say(`${api.intro} Arma ${g} veces ${n}: pon los platos que necesites y reparte las frutillas.`.trim());
      $('.enslisto', b).onclick = () => { if (api.cerrada()) return; const T = r.todas(), malo = T.findIndex(c => c !== n);
        if (T.length === g && malo < 0) { r.toca = false; r.dibuja(); for (let i = 0; i < g; i++) { r.marca(i); r.cuenta(i); setTimeout(() => b.isConnected && r.brinca(i), i * 180); } ec.pon(punto(g, n, true)); bot.innerHTML = ''; return api.bien(`¡Eso es! Son ${g} platos con ${n} en cada uno, así que ${g} veces ${n} son ${g * n}.`); }
        api.mal(T.length !== g ? `Pusiste ${T.length === 1 ? 'un plato' : `${T.length} platos`}. ¿Cuántas veces dice arriba?`.replace('arriba', 'el cartel') : `Los platos están bien. Ahora mira cuántas frutillas van en cada uno.`, () => { ec.salta(T.length !== g ? 'g' : 'n'); if (T.length === g) r.brinca(malo); }); }; },
    ensena: (b, { g, n }, fin) => { const r = b.__r, ec = $('.pec', b); $('.enslisto', b)?.remove(); r.toca = false; for (let i = 0; i < r.platos; i++) r.saca(i, 99); while (r.platos > 1) r.menosPlato(); r.dibuja(); const s = k => ec.querySelector(`[data-k="${k}"]`)?.animate([{ transform: 'none' }, { transform: 'scale(1.35)' }, { transform: 'none' }], { duration: 650 });
      POLI.guion(b, [{ say: `Mira, hagámoslo paso a paso. Primero, los platos: como son ${g} veces, ponemos ${g}.`, hace: () => { s('g'); for (let i = 1; i < g; i++) setTimeout(() => b.isConnected && r.masPlato(), 900 + i * 420); }, min: 1400 + g * 420 },
        { say: `Y ahora, ${n} frutillas en cada uno,`, hace: () => { s('n'); for (let i = 0; i < g; i++) setTimeout(() => { if (b.isConnected) { r.mete(i, n); r.marca(i); r.cuenta(i); } }, 500 + i * 650); }, min: 900 + g * 650 }, { say: `y listo: eso es ${g} veces ${n}.`, hace: () => { for (let i = 0; i < g; i++) setTimeout(() => b.isConnected && r.brinca(i), i * 160); }, min: 1900 }], fin); } };

  /* preguntas con el dibujo a la vista. Nunca se ofrece la multiplicación dada vuelta como error (regla de la app) */
  const elige = ({ tipo, prompt, voz, html, pista, abre, cierra, bien, visto }) => ({ tipo, nueva: () => { let g = rnd(2, 4), n = rnd(2, 5); if (g === n) n = n === 5 ? 3 : n + 1; const mal = shuffle([[g + 1, n], [g, n + 1], [g, n - 1], [g - 1, n], [g + 2, n], [g, n + 2]].filter(([a, c]) => a > 1 && c > 1 && a !== c && !(a === n && c === g))).slice(0, 2); return { g, n, op: shuffle([[g, n], ...mal]) }; },
    monta: (b, { g, n, op }, api) => { b.innerHTML = `<div class="ens ensq"><h2 class="q">${prompt(g, n)}</h2><div class="ensd"></div><div class="opts">${op.map(([a, c], i) => `<button class="opt txt" data-i="${i}">${html(a, c)}</button>`).join('')}</div></div>`; const r = b.__r = POLI.reparto($('.ensd', b), { platos: g, frutas: g * n, llenos: Object.fromEntries(Array.from({ length: g }, (_, i) => [i, n])) });
      const bs = $$('.opt', b); b.__juega = () => bs[op.findIndex(([a, c]) => a === g && c === n)].onclick(); b.__falla = () => bs.find((x, i) => !(op[i][0] === g && op[i][1] === n) && !x.classList.contains('wrong'))?.onclick();
      if (visto) for (let i = 0; i < g; i++) r.cuenta(i);
      poli.say(`${api.intro} ${voz(g, n)}`.trim()); bs.forEach((x, i) => x.onclick = () => { if (api.cerrada() || x.classList.contains('wrong')) return; const [a, c] = op[i];
        if (a === g && c === n) { x.classList.add('right'); for (let k = 0; k < g; k++) { r.marca(k); r.cuenta(k); setTimeout(() => b.isConnected && r.brinca(k), k * 160); } return api.bien(bien(g, n)); }
        x.classList.add('wrong'); api.mal(pista(a !== g, g, n), () => { for (let k = 0; k < g; k++) a !== g ? r.marca(k) : r.cuenta(k); }); }); },
    ensena: (b, { g, n, op }, fin) => cuentaVeces(b, b.__r, g, n, abre(g, n), cierra(g, n), () => { $$('.opt', b)[op.findIndex(([a, c]) => a === g && c === n)].classList.add('right'); setTimeout(fin, 1400); }) });
  const V = (a, c) => `<span class="nb"><span class="mv">${a} veces</span> <span class="mn">${c}</span></span>`, X = (a, c) => `<span class="nb"><span class="mv">${a}</span> · <span class="mn">${c}</span></span>`;
  const cuantasVeces = elige({ tipo: 'veces', prompt: () => '¿Cuál dice lo mismo que el dibujo?', voz: () => 'Mira los platos y las frutillas. ¿Cuál dice lo mismo que el dibujo?', html: V,
    pista: p => p ? 'Cuenta los platos: cada plato es una vez.' : 'Ahora cuenta las frutillas de un solo plato.', abre: () => 'Veámoslo juntos. Cada plato cuenta como una vez:', cierra: (g, n) => `Y como en cada plato hay ${n}, son ${g} veces ${n}.`, bien: (g, n) => `¡Sí! Hay ${g} platos con ${n} en cada uno, así que son ${g} veces ${n}.` });
  const conPunto = elige({ tipo: 'punto', visto: true, prompt: (g, n) => `¿Cómo se escribe <span class="nb">${g} veces ${n}</span>?`, voz: (g, n) => `Aquí hay ${g} veces ${n}. ¿Cómo se escribe con el punto?`, html: X,
    pista: p => p ? 'El primer número dice cuántas veces. Cuenta los platos.' : 'El segundo número dice cuánto hay en cada plato.', abre: () => 'Veámoslo juntos. El primer número dice cuántas veces:', cierra: (g, n) => `Y el segundo dice cuánto hay en cada plato, que son ${n}. Por eso se escribe ${g} por ${n}.`, bien: (g, n) => `¡Sí! ${g} veces ${n} se escribe ${g} por ${n}, y son ${g * n}.` });
  const conMotor = K => ({ gate: true, say: '', render: (b, c) => POLI.motor(b, c, K) });

  (POLI.pilotos = POLI.pilotos || {}).msuma = { nombre: 'Sumas que se repiten', sub: 'Capítulo 5 · la lección nueva', id: 'msuma', pasos: () => [
    { gate: true, say: '', render: poliLoHace }, { gate: true, say: '', render: juntos }, conMotor({ ...armar, intro: 'Te toca a ti.' }), conMotor(cuantasVeces), conMotor(conPunto),
    { say: () => `¡Lo lograste, ${save.name}! Ya sabes que sumar lo mismo varias veces es multiplicar.`, render: b => { b.innerHTML = `<div class="col trophy"><h2>¡Lección completa!</h2><div class="star-big">${starSvg(true, 180)}</div><button class="btn enshel">Jugar a la heladería</button></div>`; $('.enshel', b).onclick = () => { sfx.pop(); POLI.abrePiloto('heladeria'); }; sfx.win(); confetti(); } },
  ] };
}
