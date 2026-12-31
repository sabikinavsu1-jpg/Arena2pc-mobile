(() => {
 'use strict';
 const home = new URL('https://sabikinavsu1-jpg.github.io/Arena2pc-mobile/');
 const expected = {
  "index.html": "e08946a4a06e858291baf9a216e70d10ba6e522f42396ae9ce48e75ea82e9181",
  "upgrader.html": "65c4efaec412e5894a6cf17e0f27e0b4264a2f063de5e1d3bd166168f883a213"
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
