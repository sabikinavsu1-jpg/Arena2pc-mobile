(() => {
 'use strict';
 const home = new URL('https://sabikinavsu1-jpg.github.io/Arena2pc-mobile/');
 const expected = {
  "index.html": "0893c15333de28af16c33c7b5d277b395afed6c2c51ec82e69c406abb4f30af6",
  "upgrader.html": "a9b600454c66fc506a17f6d8ec31d5006e8151db05aed91a52729b95b0bbc96b"
};
 const file = location.pathname === home.pathname ? 'index.html' :
   Object.keys(expected).find(name => location.pathname === home.pathname + name);
 if (location.origin !== home.origin || !file) return;
 async function launch() {
   const source = JSON.parse(document.getElementById('game-source').textContent);
   const bytes = new TextEncoder().encode(source);
   const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', bytes));
   const hex = Array.from(digest, n => n.toString(16).padStart(2,'0')).join('');
   if (hex !== expected[file]) throw Error('Несовпадение версии игры');
   document.open();
   document.write(source);
   document.close();
 }
 launch().catch(error => {
   console.error(error);
   document.querySelector('[role=status]')?.remove();document.querySelector('main').hidden=false;
   document.getElementById('reason').textContent='Не удалось проверить файлы игры. Обновите страницу или откройте официальный сайт.';
 });
})();
