/* El navegador de todas las herramientas, EN SILENCIO (dueño, 28-12: escuchaba la app «mientras trabajo en otras cosas […] ideal que no se escuche»).
   La portada saluda apenas se abre, antes de que la herramienta alcance a poner save.voice = false, y la voz del sistema suena aunque la ventana no se vea.
   Aquí la voz sale con volumen 0: habla y termina igual que siempre, así las pruebas de tiempos no cambian. Los demás sonidos ya los apaga Playwright.
   En una herramienta:  const { chromium } = require('./navegador');   nunca require('playwright') directo (todo.js lo revisa) */
/* POLI_NAV=webkit: la misma revisión con el motor de Safari (piloto del 30-12). POLI_PUERTO=8767: otra carpeta a la vez, sin chocar */
const real = require('playwright')[process.env.POLI_NAV || 'chromium'];
const callar = () => { const P = window.SpeechSynthesis && SpeechSynthesis.prototype; if (!P) return; const habla = P.speak; P.speak = function (u) { u.volume = 0; return habla.call(this, u); }; };
/* POLI_RELOJ=1 (piloto del 30-12): las esperas fijas no se esperan, se adelanta el reloj de la página lo mismo. Solo para partidas: no sirve para medir voz ni animaciones */
const adelantar = async x => { const pg = async p => { await p.clock.install(); p.waitForTimeout = ms => p.clock.runFor(ms); return p; }; if (x.pages) { const abre = x.newPage.bind(x); x.newPage = async () => pg(await abre()); } else await pg(x); };
const launch = async o => { const b = await real.launch(o); for (const k of ['newPage', 'newContext']) { const abre = b[k].bind(b); b[k] = async (...a) => { const x = await abre(...a); await x.addInitScript(callar); if (process.env.POLI_RELOJ) await adelantar(x); return x; }; } return b; };
module.exports = { chromium: { launch } };
