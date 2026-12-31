'use strict';
/* Dibujos de la heladería (piloto del 31-12). Estilo Gel, por partes: silueta, partes y al final uniones y detalles.
   HELA.clienta(i): osito de medio cuerpo tras el mostrador, 200 × 190, piso en y = 190 · HELA.bola(sabor) centrada en 0,0, unos 50 de ancho
   HELA.copa.atras / .frente: el pocillo en dos capas, para que las bolitas queden adentro · HELA.toldo, HELA.meson, HELA.cubeta */
POLI.hela = (() => {
  const { PAL, gel, P, C, E, R, arc } = MG.KIT, li = (d, c, w = 3, o = 1) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" opacity="${o}"/>`, fo = (d, c, o = 1) => `<path d="${d}" fill="${c}" opacity="${o}"/>`;
  const ojo = (x, y, a = 8, b = 10.500) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="url(#kg-ojo)"/><circle cx="${x + a * .32}" cy="${y - b * .38}" r="${a * .4}" fill="#fff"/><circle cx="${x - a * .3}" cy="${y + b * .4}" r="${a * .19}" fill="#fff"/>`, mej = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="11" ry="7" fill="url(#kg-mej)"/>`;
  /* lo que lleva puesto cada cliente: así se nota que llegó otro */
  const LLEVA = [
    () => gel(P('M100 137Q82 122 74 131Q69 140 76 150Q86 156 100 143Q114 156 124 150Q131 140 126 131Q118 122 100 137Z'), 'rojo', 2.6) + gel(C(100, 140, 6.500), 'rojo', 2.200),
    () => gel(P('M60 45Q62 12 100 11Q138 12 140 45Q100 32 60 45Z'), 'azul', 3) + gel(P('M56 47Q56 38 66 37Q100 27 134 37Q144 38 144 47Q143 55 134 52Q100 42 66 52Q57 55 56 47Z'), 'blanco', 2.600) + gel(C(100, 12, 9), 'blanco', 2.400),
    () => gel(P('M124 31Q112 16 105 25Q101 36 112 42Q118 43 124 35Q130 43 137 41Q147 35 142 24Q135 16 124 31Z'), 'rosa', 2.600) + gel(C(124, 33, 5.500), 'vainilla', 2),
  ];
  const clienta = (i = 0, contento = false) => {
    const pelo = ['cafe', 'crema', 'cafe'][i % 3], osc = PAL[pelo][3], panza = pelo === 'cafe' ? '#f8dfc0' : '#fffdf6';
    /* cuerpo y brazos: una sola silueta; las patitas se apoyan en el mostrador */
    return `<g>${gel(P('M100 116Q134 116 146 140Q154 158 156 196H44Q46 158 54 140Q66 116 100 116Z'), pelo, 3.200)}<ellipse cx="100" cy="166" rx="29" ry="25" fill="${panza}" opacity=".9"/>`
      + gel(P('M62 138Q44 146 40 172Q38 188 50 190Q64 191 66 176Q67 160 74 150'), pelo, 3.200) + gel(P('M138 138Q156 146 160 172Q162 188 150 190Q136 191 134 176Q133 160 126 150'), pelo, 3.200)
      + gel(C(56, 38, 19), pelo, 3.200) + gel(C(144, 38, 19), pelo, 3.200) + `<circle cx="56" cy="39" r="10" fill="#ffc8b0"/><circle cx="144" cy="39" r="10" fill="#ffc8b0"/>`
      + gel(P('M100 22Q154 22 157 76Q157 126 100 126Q43 126 43 76Q46 22 100 22Z'), pelo, 3.400) + arc('M62 56Q70 38 88 33', 5, .6)
      + `<ellipse cx="100" cy="96" rx="25" ry="19" fill="${panza}"/>` + (contento ? li('M68 76Q76 65 84 76M116 76Q124 65 132 76', '#3a1f3a', 5) : ojo(76, 74) + ojo(124, 74)) + mej(58, 94) + mej(142, 94)
      + `<path d="M91 86Q100 81 109 86Q109 93 100 97Q91 93 91 86Z" fill="#4a2a3a"/><ellipse cx="97" cy="87" rx="3" ry="1.600" fill="#fff" opacity=".7"/>` + (contento ? `<path d="M88 100Q100 104 112 100Q110 115 100 115Q90 115 88 100Z" fill="#7a2a44"/><path d="M93 109Q100 105 107 109Q105 114.500 100 114.500Q95 114.500 93 109Z" fill="#ff8fab"/>` : li('M100 97V101M90 101Q95 107.500 100 101.500Q105 107.500 110 101', '#5a2a44', 3))
      + LLEVA[i % 3]() + `</g>`;
  };
  const SAB = [['rosa', '#fff0f6', '#b02a66'], ['vainilla', '#fffdf0', '#b09030'], ['menta', '#effff9', '#1d7a5c'], ['cafe', '#ffe9cf', '#6e4220']];
  /* una bolita servida: redonda arriba y con el borde rizado que deja la cuchara abajo */
  const bola = (s = 0) => { const [c, , o] = SAB[s % 4]; return gel(P('M0 -25Q23 -25 25 -3Q31 1 28 8Q24 14 18 10Q14 17 7 12Q0 19 -7 12Q-14 17 -18 10Q-24 14 -28 8Q-31 1 -25 -3Q-23 -25 0 -25Z'), c, 2.400) + li('M-21 1Q-14 6 -9 2M4 4Q11 8 18 1', o, 1.800, .45) + arc('M-14 -8Q-12 -17 -3 -19', 4, .85) + (s % 4 === 2 ? [[8, -14, 30], [-3, -5, -40], [14, -4, 70]].map(([x, y, r]) => `<rect x="${x - 3}" y="${y - 1.400}" width="6" height="2.800" rx="1.400" fill="#6e4220" transform="rotate(${r} ${x} ${y})"/>`).join('') : s % 4 === 0 ? [[9, -13], [-2, -7], [15, -3]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="1.700" ry="2.500" fill="#d42645"/>`).join('') : ''); };
  /* pocillo de vidrio de colores: boca ancha, pared curva y pie. 0,0 es el centro de la boca */
  const copa = { atras: () => `<ellipse cx="0" cy="62" rx="46" ry="8" fill="url(#kg-piso)"/>` + gel(E(0, 0, 64, 15), 'agua', 2.800) + `<ellipse cx="0" cy="2" rx="54" ry="10" fill="#5ab4ea" opacity=".35"/>`,
    frente: () => gel(P('M-64 0Q-62 15 0 15Q62 15 64 0Q62 34 26 43Q12 46 11 50Q12 54 28 56Q34 58 33 62Q31 67 0 67Q-31 67 -33 62Q-34 58 -28 56Q-12 54 -11 50Q-12 46 -26 43Q-62 34 -64 0Z'), 'agua', 2.800) + arc('M-49 19Q-42 31 -27 36', 5, .85) + li('M-14 41Q0 44 14 41', PAL.agua[3], 1.800, .45) };
  const toldo = W => { const n = Math.floor(W / 124) * 2 + 1, a = W / n; return `<g>${Array.from({ length: n }, (_, i) => gel(P(`M${i * a} 0H${(i + 1) * a}V34Q${(i + 1) * a} 58 ${(i + .5) * a} 58Q${i * a} 58 ${i * a} 34Z`), i % 2 ? 'blanco' : 'rosa', 2.600)).join('')}${gel(R(-2, -9, W + 4, 15, 7), 'lila', 2.600)}</g>`; };
  /* cubierta: se ve su cara de arriba, donde apoyan los pocillos (también desde arriba) */
  const cubierta = W => gel(P(`M18 -22H${W - 18}Q${W - 10} -22 ${W - 6} -14L${W + 4} 6H-4L6 -14Q10 -22 18 -22Z`), 'crema', 2.600) + gel(R(-8, 2, W + 16, 18, 9), 'cafe', 2.800) + arc(`M8 8H${W * .4}`, 3.500, .55);
  const meson = (W, h) => gel(R(0, 16, W, h, 14), 'vainilla', 2.800) + Array.from({ length: Math.round(W / 74) - 1 }, (_, i) => li(`M${(i + 1) * W / Math.round(W / 74)} 40V${h + 8}`, PAL.vainilla[3], 2, .35)).join('') + cubierta(W);
  const cubeta = (W, h, s) => gel(R(0, 0, W, h, 20), 'blanco', 3) + `<rect x="9" y="9" width="${W - 18}" height="${h - 18}" rx="14" fill="${SAB[s % 4][1]}" stroke="${PAL.blanco[2]}" stroke-width="2"/>` + arc(`M20 5H${W * .35}`, 2.500, .9);
  return { clienta, bola, copa, toldo, meson, cubierta, cubeta, sabores: ['frutilla', 'vainilla', 'menta con chispas', 'chocolate'] };
})();
