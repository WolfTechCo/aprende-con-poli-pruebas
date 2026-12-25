/* Publicar en PRUEBAS con un solo comando. Desde el 25-12-2026 se trabaja directo en este repositorio (antes, en una rama de la app final). Uso:
     node docs/pruebas-pantallas/publicar.js 3.18.0 "Qué cambia (para el mensaje del commit)"
     opciones: --sin-revisar (salta revisar.js y actualizar.js) · --no-esperar (no espera a que GitHub termine de publicar)
   Antes: escribir a mano la entrada «## X.Y.Z — AAAA-MM-DD» arriba en CHANGELOG.md (la herramienta le pone «(archivos vNN)»).
   Hace, en orden (y se detiene con un mensaje claro si algo falla):
     1. Sube la versión en los 3 lugares: ?v= de index.html, VERSION de sw.js (+1) y APP_VER de js/actualiza.js.
     2. Revisa: revisar.js rápido con todos los capítulos, actualizar.js y que la app de las familias se pueda armar (a-produccion.js).
     3. Commit con todo lo pendiente, push al `main` de pruebas y espera a que GitHub termine de publicar.
     4. Anota la versión en poli-referencias/planes/AHORA.md, si ese repositorio está al lado.
   A producción no pasa nada: eso es a-produccion.js y un Pull Request que une el dueño. */
const { execSync, spawnSync } = require('child_process');
const fs = require('fs'), path = require('path');
const APP = path.join(__dirname, '..', '..');
const args = process.argv.slice(2), opt = n => args.find(a => a.startsWith('--' + n));
const [ver, msg = ''] = args.filter(a => !a.startsWith('--'));
const sh = (c, cwd = APP) => execSync(c, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
const paso = t => console.log(`\n▶ ${t}`);
const alto = t => { console.error(`\n✋ ${t}`); process.exit(1); };
const leer = f => fs.readFileSync(path.join(APP, f), 'utf8'), escribir = (f, s) => fs.writeFileSync(path.join(APP, f), s);
const COAUTOR = process.env.POLI_FIRMA || ''; // líneas finales del commit (por ejemplo Co-Authored-By y Claude-Session)

if (!/^\d+\.\d+\.\d+$/.test(ver || '')) alto('Falta la versión X.Y.Z. Ejemplo: node docs/pruebas-pantallas/publicar.js 3.6.16 "Arreglo del toque"');
if (!fs.existsSync(path.join(APP, 'js/pruebas.js'))) alto('Esto se corre en aprende-con-poli-pruebas, no en la app final.');

/* versión de archivos dentro de index.html y sw.js de una carpeta */
const versionesDe = dir => ({ v: [...new Set((fs.readFileSync(path.join(dir, 'index.html'), 'utf8').match(/\?v=(\d+)/g) || []))], sw: (fs.readFileSync(path.join(dir, 'sw.js'), 'utf8').match(/const VERSION = 'v(\d+)'/) || [])[1] });
const ponerVersion = (dir, n) => {
  const ix = path.join(dir, 'index.html'), sw = path.join(dir, 'sw.js');
  fs.writeFileSync(ix, fs.readFileSync(ix, 'utf8').replace(/\?v=\d+/g, `?v=${n}`));
  fs.writeFileSync(sw, fs.readFileSync(sw, 'utf8').replace(/const VERSION = 'v\d+'/, `const VERSION = 'v${n}'`));
};

(async () => {
  /* 1. versión */
  paso('1 · Versión');
  if (sh('git rev-parse --abbrev-ref HEAD') !== 'main') alto('Pruebas se publica desde main.');
  sh('git fetch -q origin main'); if (+sh('git rev-list --count HEAD..origin/main')) alto('Hay cambios publicados que no tienes aquí: git pull --ff-only origin main');
  const ant = versionesDe(APP);
  if (ant.v.length !== 1 || ant.v[0] !== `?v=${ant.sw}`) alto(`index.html (${ant.v.join(' ')}) y sw.js (v${ant.sw}) no coinciden: revísalos antes.`);
  // se calcula desde lo publicado, así correrlo de nuevo da la misma versión
  const n = +(sh('git show origin/main:sw.js').match(/const VERSION = 'v(\d+)'/) || [])[1] + 1;
  let ch = leer('CHANGELOG.md');
  const cab = ch.match(/^## (\d+\.\d+\.\d+)[^\n]*/m);
  if (!cab || cab[1] !== ver) alto(`La primera entrada de CHANGELOG.md es «${cab ? cab[0] : '—'}». Escribe arriba «## ${ver} — ${new Date().toISOString().slice(0, 10)}» con lo que cambia.`);
  ch = ch.replace(cab[0], cab[0].replace(/\s*\(archivos v\d+[^)]*\)/, '') + ` (archivos v${n})`); escribir('CHANGELOG.md', ch);
  ponerVersion(APP, n);
  escribir('js/actualiza.js', leer('js/actualiza.js').replace(/const APP_VER = '[^']*'/, `const APP_VER = '${ver}'`));
  console.log(`  ${ver} · archivos v${n} (estaba en v${n - 1})`);

  /* 2. revisión */
  if (!opt('sin-revisar')) {
    paso('2 · Revisión (revisar.js rápido, todos los capítulos, y actualizar.js)');
    for (const [script, a] of [['revisar.js', ['rapido', 'todos']], ['actualizar.js', []]]) {
      const r = spawnSync('node', [path.join(__dirname, script), ...a], { cwd: __dirname, encoding: 'utf8', timeout: 900000 });
      const salida = (r.stdout || '') + (r.stderr || '');
      // fallas ya anotadas como pendientes (fallas-conocidas.txt) no detienen; cualquier otra sí
      const conocidas = new Set(fs.readFileSync(path.join(__dirname, 'fallas-conocidas.txt'), 'utf8').split('\n').map(l => l.replace(/#.*/, '').trim().replace(/\s+/g, ' ')).filter(Boolean));
      const fallas = salida.split('\n').filter(l => l.startsWith('FALLA')), nuevas = fallas.filter(l => !conocidas.has(l.split(/\s+/).slice(1, 3).join(' ')));
      const resumen = salida.split('\n').filter(l => /^(NO PASA|PASA)|ERROR/.test(l));
      console.log('  ' + [...nuevas, ...resumen].slice(-8).join('\n  ') + (fallas.length > nuevas.length ? `\n  (${fallas.length - nuevas.length} fallas ya conocidas, en fallas-conocidas.txt)` : ''));
      const malo = script === 'revisar.js' ? nuevas.length > 0 || /ERROR|error de la app/.test(salida) || !resumen.length : r.status !== 0 || !/PASA/.test(salida) || /NO PASA/.test(salida);
      if (malo) alto(`${script} no pasa: arréglalo y vuelve a correr publicar.js (la versión ya quedó puesta; se vuelve a calcular igual).`);
    }
  } else paso('2 · Revisión saltada (--sin-revisar)');
  { const p = spawnSync('node', [path.join(__dirname, 'a-produccion.js')], { encoding: 'utf8' }); console.log('  ' + (p.stdout + p.stderr).trim().split('\n').join('\n  ')); if (p.status) alto('La app de las familias no se podría armar con esto: arréglalo antes de publicar.'); }

  /* 3. commit y push de la app */
  paso('3 · Commit y push al main de pruebas');
  sh('git add -A');
  const titulo = `${ver}: ${msg || 'publicar en pruebas'} (archivos v${n})`;
  if (sh('git status --porcelain')) {
    fs.writeFileSync(path.join(__dirname, '.msg'), titulo + (COAUTOR ? `\n\n${COAUTOR}` : ''));
    sh(`git commit -q -F "${path.join(__dirname, '.msg')}"`); fs.unlinkSync(path.join(__dirname, '.msg'));
  }
  if (!/pruebas-poli-/.test(leer('sw.js'))) alto('El sw.js perdió el prefijo pruebas-poli-: revisa antes de subir.');
  sh('git push -q origin main');
  const sha = sh('git rev-parse HEAD');
  console.log(`  ${sha.slice(0, 7)} subido`);
  if (!opt('no-esperar')) {
    process.stdout.write('  esperando a GitHub Pages');
    const repo = (sh('git remote get-url origin').match(/github\.com[/:]([^/]+\/[^/.]+)/) || [])[1];
    let estado = '';
    for (let i = 0; i < 40 && !/completed/.test(estado); i++) {
      await new Promise(r => setTimeout(r, 15000)); process.stdout.write('.');
      try { estado = sh(`gh api "repos/${repo}/actions/runs?per_page=10" --jq '.workflow_runs[] | select(.head_sha=="${sha}") | .status + " " + (.conclusion // "")'`).split('\n')[0] || ''; } catch (e) { estado = 'sin acceso'; break; }
    }
    console.log(`\n  GitHub Pages: ${estado || 'no se vio terminar (revisar después)'}`);
  }
  /* la versión queda anotada en AHORA; el estado y lo que sigue los escribe quien trabaja */
  const ah = path.join(APP, '..', 'poli-referencias', 'planes', 'AHORA.md');
  if (fs.existsSync(ah)) { fs.writeFileSync(ah, fs.readFileSync(ah, 'utf8').replace(/pruebas \d+\.\d+\.\d+ \(v\d+\)/, `pruebas ${ver} (v${n})`)); console.log('  AHORA: versión anotada. Falta revisar qué sigue, guardar y correr revisar-orden.js en poli-referencias.'); }
  console.log(`\n✅ Pruebas en ${ver} (archivos v${n}). La app de pruebas se actualiza sola al abrirla.`);
})().catch(e => alto(e.stderr || e.message));
