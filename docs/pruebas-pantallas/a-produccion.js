/* a-produccion.js: arma la app de las familias a partir de la de pruebas (dueño, 25-12: «en productivo solo la app»).
     node docs/pruebas-pantallas/a-produccion.js                arma y revisa en una carpeta aparte; no cambia nada (lo corre también publicar.js)
     node docs/pruebas-pantallas/a-produccion.js --rama <rama>  además deja la rama lista en ../aprende-con-poli y la sube. El Pull Request lo pide el dueño
   Copia solo los archivos de la app, quita lo «solo de pruebas» y se detiene si queda algún rastro: no depende de que alguien se acuerde. */
const fs = require('fs'), os = require('os'), path = require('path'), { execFileSync, spawnSync } = require('child_process');
const PRU = path.join(__dirname, '..', '..'), APP = path.resolve(PRU, '..', 'aprende-con-poli'), git = (d, ...a) => execFileSync('git', ['-C', d, ...a], { encoding: 'utf8' }).trim();
/* lo que es la app. Los íconos, el manifiesto, el README y las reglas de producción son propios de ese repositorio y no se tocan */
const ES_APP = f => /^(index\.html|sw\.js|\.nojekyll)$|^(js|css|fonts)\//.test(f) && !/^js\/pruebas/.test(f);
const armar = dir => {
  const mal = [], F = git(PRU, 'ls-files').split('\n').filter(ES_APP);
  for (const f of F) { fs.mkdirSync(path.dirname(path.join(dir, f)), { recursive: true }); fs.copyFileSync(path.join(PRU, f), path.join(dir, f)); }
  const cambia = (f, L) => { let s = fs.readFileSync(path.join(dir, f), 'utf8'); for (const [a, b] of L) { if (!(a instanceof RegExp ? a.test(s) : s.includes(a))) mal.push(`${f}: no encontré «${a}» para quitarlo`); s = s.replace(a, b); } fs.writeFileSync(path.join(dir, f), s); };
  cambia('index.html', [[/<!-- pilotos -->[^]*?<!-- \/pilotos -->\r?\n/g, ''], ['content="Poli pruebas"', 'content="Aprende con Poli"'], [/<script src="js\/pruebas-clave\.js[^\n]*\n/, ''], [/<script src="js\/pruebas\.js[^\n]*\n/, ''], [/<script src="js\/pruebas-revision\.js[^\n]*\n/, '']]);
  cambia('sw.js', [["const CACHE = 'pruebas-poli-' + VERSION", "const CACHE = 'poli-' + VERSION"], ['`./js/pruebas-clave.js?v=${VERSION.slice(1)}`, ', ''], [/ `\.\/js\/pruebas\.js[^\n]*\n/, '\n'], ["k.startsWith('pruebas-poli-')", '/^poli-v\\d+$/.test(k)']]);
  /* control: nada de pruebas, todo lo que pide index y sw existe, una sola versión y JS sin errores */
  const leer = f => fs.readFileSync(path.join(dir, f), 'utf8'), ix = leer('index.html'), sw = leer('sw.js');
  for (const f of F) { const s = /\.(js|html|css)$/.test(f) ? leer(f) : ''; if (/pilotos\/|js\/pruebas|ayuda-revision|pruebasTag|POLI_KEY *=|poli-revision/.test(s)) mal.push(`${f}: queda algo solo de pruebas`); if (f.endsWith('.js') && spawnSync('node', ['--check', path.join(dir, f)]).status) mal.push(`${f}: error de JavaScript`); }
  if (/pruebas-poli-' *\+/.test(sw) || /🧪|Poli pruebas/.test(ix)) mal.push('queda el nombre de pruebas en index.html o sw.js');
  const pide = [...ix.matchAll(/(?:src|href)="((?:js|css)\/[^"?]+)/g), ...sw.matchAll(/[`']\.\/((?:js|css|fonts)\/[^`'?]+)/g)].map(m => m[1]); for (const f of new Set(pide)) if (!fs.existsSync(path.join(dir, f))) mal.push(`falta ${f}`);
  for (const f of F.filter(f => /^js\//.test(f))) if (!ix.includes(f)) mal.push(`${f} no está en index.html`); else if (!sw.includes(f)) mal.push(`${f} no está en sw.js: no funcionaría sin internet`);
  const v = new Set([...ix.matchAll(/\?v=(\d+)/g)].map(m => m[1])); if (v.size !== 1 || !sw.includes(`const VERSION = 'v${[...v][0]}'`)) mal.push('las versiones de index.html y sw.js no coinciden');
  return { mal, F }; };
module.exports = { armar };
if (require.main === module) {
  const k = process.argv.indexOf('--rama'), rama = k > 0 ? process.argv[k + 1] : '';
  if (rama && (rama === 'main' || rama.startsWith('-'))) { console.error('✋ Producción se actualiza con una rama y un Pull Request, nunca directo en main'); process.exit(1); }
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'poli-prod-')), { mal, F } = armar(tmp);
  if (mal.length) { console.error('✋ NO SE PUEDE PASAR:\n- ' + mal.join('\n- ')); process.exit(1); }
  console.log(`✅ La app de las familias se arma bien: ${F.length} archivos, sin nada de pruebas.`);
  if (rama) {
    if (git(APP, 'status', '--porcelain')) { console.error('✋ aprende-con-poli tiene cambios sin guardar'); process.exit(1); }
    git(APP, 'fetch', '-q', 'origin', 'main'); git(APP, 'checkout', '-q', '-B', rama, 'origin/main');
    for (const f of git(APP, 'ls-files').split('\n').filter(f => ES_APP(f) && !F.includes(f))) git(APP, 'rm', '-q', f); // lo que la app ya no usa
    for (const f of F) { fs.mkdirSync(path.dirname(path.join(APP, f)), { recursive: true }); fs.copyFileSync(path.join(tmp, f), path.join(APP, f)); }
    const ver = (fs.readFileSync(path.join(APP, 'js/actualiza.js'), 'utf8').match(/APP_VER = '([^']+)'/) || [])[1]; git(APP, 'add', '-A'); git(APP, 'commit', '-q', '-m', `${ver}: desde pruebas ${git(PRU, 'rev-parse', '--short', 'HEAD')}${process.env.POLI_FIRMA ? '\n\n' + process.env.POLI_FIRMA : ''}`); git(APP, 'push', '-q', '-u', 'origin', rama);
    console.log(`Rama ${rama} subida (${ver}). Falta el Pull Request hacia main, cuando el dueño lo pida.`);
  }
  fs.rmSync(tmp, { recursive: true, force: true });
}
