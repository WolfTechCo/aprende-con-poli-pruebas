const { chromium } = require('./navegador');
/* preguntas donde el lugar de la correcta lo manda el contenido, revisadas a mano. «node preguntas.js lugar» muestra menor/medio/mayor de todas */
const NO_ADIVINA = ['ca_dias']; // los días de un mes: 28, 30 o 31
(async () => {
  await require('./servidor')(); // enciende solo el servidor local si no está andando
  const b = await chromium.launch(), p = await b.newPage(); const errs = [];
  p.on('pageerror', e => errs.push(e.message));
  await p.goto(`http://127.0.0.1:${process.env.POLI_PUERTO || 8766}/`); await p.waitForTimeout(500);
  const r = await p.evaluate(NO_ADIVINA => {
    const keys = Object.keys(N_TOPIC).filter(k => /^m[s2e5]_|^p[cf]_|^vtoca$|^(ca|fe|re|ti|ob|cm|pk|pn|pe)_/.test(k)), out = {};
    const twoOk = new Set(['re_ampm', 'cm_um', 'cm_metro', 'ob_comp', 'pn_crece', 'pe_mira', 'pe_kg', 'pe_estima', 'cm_aprox', 'cm_clar']); // preguntas de 2 opciones (AM o PM, cm o m, más o menos de 1 metro, cuál de los dos)
    const txt = h => String(h).replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
    for (const k of keys) {
      let bad = 0, ex = '';
      for (let i = 0; i < 3000; i++) {
        const q = NQ[k](), oks = q.opts.filter(o => o.ok), hs = q.opts.map(o => o.html);
        const nums = q.opts.map(o => o.html).filter(h => typeof h === 'number');
        let prob = '';
        if (oks.length !== 1) prob = 'correctas=' + oks.length;
        else if (new Set(hs.map(String)).size !== hs.length) prob = 'repetidas';
        else if (q.opts.length !== 3 && !(twoOk.has(k) && q.opts.length === 2)) prob = 'opciones=' + q.opts.length;
        else if (/undefined|NaN/.test(txt(q.prompt) + (q.voice || '') + hs.map(txt).join('') + (q.shape || ''))) prob = 'undefined';
        /* se muestra solo lo que se pregunta (dueño, 02-12 y 24-12): una niña o un metro al lado son otras medidas y confunden */
        else if (/mo-(nino|metro)\b/.test((q.shape || '') + hs.join(''))) prob = 'otra medida al lado (niña o metro)';
        else if (nums.some(v => !Number.isInteger(v) || v <= 0 || v > 100)) prob = 'numero fuera ' + nums;
        else if (/[·]/.test((q.voice || '') + q.opts.map(o => (o.say || '') + (o.hint || '')).join(''))) prob = 'voz con punto';
        else { // nunca la multiplicación dada vuelta como opción incorrecta
          const exs = hs.map(txt).filter(t => /^\d+ ?· ?\d+$/.test(t)).map(t => t.split('·').map(s => +s.trim()));
          const right = txt(oks[0].html);
          if (/·/.test(right)) { const [a, c] = right.split('·').map(s => +s.trim()); if (a !== c && exs.some(([x, y]) => x === c && y === a)) prob = 'dada vuelta'; }
        }
        if (prob) { bad++; ex = prob + ' :: ' + txt(q.prompt) + ' | ' + hs.map(txt).join(' / '); }
      }
      out[k] = bad ? `${bad} malas, ej: ${ex}` : 'ok';
    }
    /* la correcta no se adivina por su lugar (30-12): si las respuestas son números, tiene que ser la menor, la del medio o la mayor más o menos por igual */
    const FIJA = new Set(NO_ADIVINA), num = h => { if (/<svg/.test(h)) return NaN; const m = txt(h).match(/^\$?(\d+)( ?(cm|m|kg))?$/); return m ? +m[1] : NaN; }, sesgo = [], lista = [];
    for (const k of Object.keys(N_TOPIC)) { const r = [0, 0, 0]; let n = 0;
      for (let i = 0; i < 1500; i++) { const q = NQ[k] && NQ[k](); if (!q || q.opts.length !== 3 || q.tap && !q.opts[0].say) break; const v = q.opts.map(o => num(o.html)); if (v.some(isNaN)) continue; const b = num(q.opts.find(o => o.ok).html); r[v.filter(x => x < b).length]++; n++; }
      if (n < 200) continue; const p = r.map(x => Math.round(100 * x / n)); lista.push(`${k} ${p.join('/')}`); if (Math.max(...p) > 60 && !FIJA.has(k)) sesgo.push(`${k}: menor ${p[0]} %, medio ${p[1]} %, mayor ${p[2]} %`); }
    out['se adivina por el lugar'] = sesgo.length ? sesgo.join(' · ') : 'ok'; window.__lista = lista;
    return out;
  }, NO_ADIVINA);
  if (process.argv.includes('lugar')) console.log((await p.evaluate(() => window.__lista)).join('\n'));
  console.log(JSON.stringify(r, null, 1)); console.log('errores', errs);
  await b.close();
})();
