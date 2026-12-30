(() => {
 'use strict';
 const home = new URL('https://sabikinavsu1-jpg.github.io/Arena2pc-mobile/');
 const expected = {
  "index.html": "bf85d06f2d403cdb9d736904d712b592f54cfa88ea8416c0148711e8f4e53d33",
  "upgrader.html": "0f6fabf30eb059a8daa95efa820291c451036068a5b3d39928607da9e21fd064"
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
