/* Enciende solo el servidor local de la app (puerto 8766) si no está andando, para que las herramientas no fallen con
   «ERR_CONNECTION_REFUSED». Uso dentro de una herramienta:  await require('./servidor')();
   Sirve la carpeta de la app (dos niveles arriba de esta). El servidor queda andando para las siguientes herramientas.
   Si en el puerto ya hay un servidor de OTRA carpeta (por ejemplo la app de pruebas), se detiene con un aviso: si no,
   la revisión miraría una app distinta de la que se está cambiando.
   En Windows se usa «python»: ahí «python3» suele ser solo el acceso directo de Microsoft Store y no enciende nada.
   Además, con varias herramientas a la vez Windows rechaza las conexiones que no caben en la fila (5 por defecto; Linux las reintenta): allá la fila es de 256. */
const http = require('http'), fs = require('fs'), path = require('path'), { spawn } = require('child_process');
const PUERTO = +process.env.POLI_PUERTO || 8766, RAIZ = path.join(__dirname, '..', '..');
const ORDEN = process.platform === 'win32'
  ? ['python', ['-c', `import http.server as h; h.ThreadingHTTPServer.request_queue_size = 256; h.ThreadingHTTPServer(('127.0.0.1', ${PUERTO}), h.SimpleHTTPRequestHandler).serve_forever()`]]
  : ['python3', ['-m', 'http.server', String(PUERTO), '--bind', '127.0.0.1']];
const leer = () => new Promise(ok => { const r = http.get({ host: '127.0.0.1', port: PUERTO, path: '/sw.js', timeout: 1500 }, s => { let t = ''; s.on('data', d => t += d); s.on('end', () => ok(s.statusCode === 200 ? t : null)); }); r.on('error', () => ok(null)); r.on('timeout', () => { r.destroy(); ok(null); }); });
module.exports = async function asegurarServidor() {
  const local = fs.readFileSync(path.join(RAIZ, 'sw.js'), 'utf8');
  let t = await leer();
  if (t === null) {
    spawn(...ORDEN, { cwd: RAIZ, detached: true, windowsHide: true, stdio: 'ignore' }).unref();
    for (let i = 0; i < 40 && t === null; i++) { await new Promise(r => setTimeout(r, 150)); t = await leer(); }
    if (t === null) throw new Error(`No se pudo encender el servidor local en el puerto ${PUERTO} (carpeta ${RAIZ})`);
  }
  if (t !== local) throw new Error(`En el puerto ${PUERTO} hay un servidor de otra carpeta (su sw.js no es el de ${RAIZ}). Apágalo (por ejemplo: pkill -f "http.server ${PUERTO}") y vuelve a correr.`);
};
