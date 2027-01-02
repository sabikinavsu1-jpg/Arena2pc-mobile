(() => {
 'use strict';
 const home = new URL('https://sabikinavsu1-jpg.github.io/Arena2pc-mobile/');
 const expected = {
  "index.html": "76436c88b0b3ba61660293be1518c8aad38f30eccf1b0292df92a8859aea2036",
  "upgrader.html": "3a50c71d0ee51708fb72a869b09b5bdf1466c859a2eb07c9a8533c0aed378d51"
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
