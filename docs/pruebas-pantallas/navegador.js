/* El navegador de todas las herramientas, EN SILENCIO (dueño, 28-12: escuchaba la app «mientras trabajo en otras cosas […] ideal que no se escuche»).
   La portada saluda apenas se abre, antes de que la herramienta alcance a poner save.voice = false, y la voz del sistema suena aunque la ventana no se vea.
   Aquí la voz sale con volumen 0: habla y termina igual que siempre, así las pruebas de tiempos no cambian. Los demás sonidos ya los apaga Playwright.
   En una herramienta:  const { chromium } = require('./navegador');   nunca require('playwright') directo (todo.js lo revisa) */
const { chromium: real } = require('playwright');
const callar = () => { const P = window.SpeechSynthesis && SpeechSynthesis.prototype; if (!P) return; const habla = P.speak; P.speak = function (u) { u.volume = 0; return habla.call(this, u); }; };
const launch = async o => { const b = await real.launch(o); for (const k of ['newPage', 'newContext']) { const abre = b[k].bind(b); b[k] = async (...a) => { const x = await abre(...a); await x.addInitScript(callar); return x; }; } return b; };
module.exports = { chromium: { launch } };
