(() => {
 'use strict';
 const home = new URL('https://sabikinavsu1-jpg.github.io/Arena2pc-mobile/');
 const expected = {
  "index.html": "af502c314a083c6088e9e32b4e2be55054df2bf47409371a5a1cbf817eda0895",
  "upgrader.html": "1bc89581f0aea9fc2c18131bf3b5723afca780be88541d8423fa37112aa6e427"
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
