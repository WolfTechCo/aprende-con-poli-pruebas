'use strict';
/* =========================================================
   SOLO PARA EL AMBIENTE DE PRUEBAS. NO pasar a la app final.
   Modo revisión (idea 50 de la dueña): tocar la etiqueta «🧪 ✏️» de arriba, tocar lo que se ve mal, escribir una frase y seguir jugando.
   Cada nota guarda la pantalla exacta (su dibujo, el tamaño y el punto tocado), sin el nombre del jugador, en este aparato (IndexedDB aparte del
   progreso). «Enviar» arma un archivo para adjuntarlo en el chat; se mira con docs/pruebas-pantallas/revision-ver.js.
   ========================================================= */
(() => {
  const tag = document.querySelector('#pruebasTag'); if (!tag) return;
  const st = document.createElement('style');
  st.textContent = `#pruebasTag{pointer-events:auto;cursor:pointer;border:0;padding:4px 14px 5px}#pruebasTag::after{content:"";position:absolute;inset:-4px -26px -16px}
#rvVelo{position:fixed;inset:0;z-index:9990;cursor:crosshair;box-shadow:inset 0 0 0 5px #ff8a3d;touch-action:none}#rvVelo b{position:absolute;left:50%;bottom:18px;transform:translateX(-50%);width:max-content;max-width:92vw}
#rvAro{position:fixed;z-index:9991;width:54px;height:54px;margin:-27px;border:4px solid #ff0050;border-radius:50%;box-shadow:0 0 0 3px #fff;pointer-events:none}
.rvP{position:fixed;z-index:9992;left:50%;bottom:0;transform:translateX(-50%);width:min(560px,100vw);max-height:88dvh;overflow:auto;box-sizing:border-box;background:#fff;color:#2b2d6e;border-radius:24px 24px 0 0;padding:16px 18px calc(16px + env(safe-area-inset-bottom));box-shadow:0 -8px 30px #2b2d6e55;font:500 16px/1.4 "Baloo 2",Arial,sans-serif}.rvP.ar{bottom:auto;top:0;border-radius:0 0 24px 24px}
.rvP h2{font-size:21px;margin:0 0 8px;color:#2b2d6e;text-shadow:none}.rvP textarea{width:100%;box-sizing:border-box;min-height:84px;font:inherit;padding:10px 12px;border:2px solid #c9cdf2;border-radius:14px;color:inherit}.rvP .f{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}
.rvP button,#rvVelo b{font:700 16px "Baloo 2",Arial,sans-serif;min-height:46px;padding:6px 18px;border-radius:23px;border:2px solid #6a45f0;background:#fff;color:#4a32c4}.rvP .p{background:#6a45f0;color:#fff}#rvVelo b{background:#ff8a3d;border-color:#ff8a3d;color:#3a1c00;min-height:0}.rvP ol{padding-left:22px;margin:6px 0}.rvP li{margin:8px 0}.rvP li button{min-height:44px;padding:0 12px;margin-left:8px;border-color:#c9cdf2}`;
  document.head.append(st);
  const db = f => new Promise((ok, mal) => { const q = indexedDB.open('poli-revision', 1); q.onupgradeneeded = () => q.result.createObjectStore('notas', { keyPath: 'id' }); q.onerror = () => mal(q.error); q.onsuccess = () => { const t = q.result.transaction('notas', 'readwrite'), r = f(t.objectStore('notas')); t.oncomplete = () => { ok(r.result); q.result.close(); }; t.onerror = () => mal(t.error); }; });
  const todas = () => db(s => s.getAll()), esc = t => t.replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c]);
  const cuenta = async () => { const n = (await todas()).length; tag.textContent = `🧪 ✏️${n ? ' ' + n : ''}`; };
  const quita = () => document.querySelectorAll('#rvVelo,#rvAro,.rvP').forEach(e => e.remove());
  const panel = (h, arriba) => { const p = document.createElement('div'); p.className = 'rvP' + (arriba ? ' ar' : ''); p.setAttribute('role', 'dialog'); p.innerHTML = h; document.body.append(p); return p; };
  /* la pantalla tal cual, sin el nombre del jugador y sin lo de revisión */
  const foto = () => { const n = typeof save !== 'undefined' && save && save.name; let h = document.querySelector('#app').outerHTML; if (n && n.length > 1) h = h.split(n).join('Ana'); return h; };
  const marca = () => { quita(); const v = document.createElement('div'); v.id = 'rvVelo'; v.innerHTML = '<b>Toca lo que quieres comentar</b>'; document.body.append(v);
    v.onclick = e => { const x = e.clientX, y = e.clientY; v.remove(); const d = document.elementFromPoint(x, y), nota = { id: Date.now(), x, y, w: innerWidth, h: innerHeight, dpr: devicePixelRatio, vista: typeof cur !== 'undefined' ? JSON.parse(JSON.stringify(cur, (k, z) => typeof z === 'function' ? undefined : z)) : {}, version: (document.querySelector('script[src*="app.js"]')?.src.match(/v=(\d+)/) || [])[1], que: d ? (d.closest('button,[class]')?.outerHTML || '').slice(0, 160) : '', html: foto(), cuerpo: document.body.className, texto: '' };
      const a = document.createElement('div'); a.id = 'rvAro'; a.style.left = x + 'px'; a.style.top = y + 'px'; document.body.append(a);
      const p = panel('<h2>¿Qué ves aquí?</h2><textarea aria-label="Tu comentario" placeholder="Por ejemplo: la puerta topa con la rueda"></textarea><div class="f"><button class="p">Guardar</button><button class="n">Cancelar</button></div>', y > innerHeight * .5), t = p.querySelector('textarea'); t.focus();
      p.querySelector('.n').onclick = quita; p.querySelector('.p').onclick = async () => { nota.texto = t.value.trim(); if (!nota.texto) return t.focus(); await db(s => s.put(nota)); quita(); cuenta(); }; }; };
  const lista = async () => { quita(); const L = await todas(), p = panel(`<h2>Revisión${L.length ? ` · ${L.length} nota${L.length > 1 ? 's' : ''}` : ''}</h2>${L.length ? `<ol>${L.map(n => `<li>${esc(n.texto)}<button data-b="${n.id}" aria-label="Borrar esta nota">Borrar</button></li>`).join('')}</ol>` : '<p>Toca «Marcar algo», después lo que ves mal, y escribe una frase.</p>'}<div class="f"><button class="p m">Marcar algo</button>${L.length ? '<button class="e">Enviar notas</button>' : ''}<button class="n">Cerrar</button></div><p class="r" role="status"></p>`);
    p.querySelector('.m').onclick = marca; p.querySelector('.n').onclick = quita; p.querySelectorAll('[data-b]').forEach(b => b.onclick = async () => { await db(s => s.delete(+b.dataset.b)); cuenta(); lista(); });
    if (L.length) p.querySelector('.e').onclick = async () => { const f = new File([JSON.stringify({ notas: L })], `revision-poli-${new Date().toISOString().slice(0, 10)}.txt`, { type: 'text/plain' }), r = p.querySelector('.r');
      try { if (navigator.canShare?.({ files: [f] })) await navigator.share({ files: [f] }); else { const a = document.createElement('a'); a.href = URL.createObjectURL(f); a.download = f.name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); } r.textContent = 'Listo. Adjunta ese archivo en el chat. Tus notas siguen aquí hasta que las borres.'; } catch (e) { if (e.name !== 'AbortError') r.textContent = 'No se pudo compartir. Prueba de nuevo.'; } }; };
  tag.removeAttribute('aria-hidden'); tag.setAttribute('role', 'button'); tag.tabIndex = 0; tag.setAttribute('aria-label', 'Modo revisión'); tag.onclick = lista; tag.onkeydown = e => e.key === 'Enter' && lista(); cuenta();
})();
