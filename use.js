const load = require('./custom-modules/loader');
const sort = require('./custom-modules/sortStrings');
const fs = require('./fs-module');

(async () => {
  const { data } = await load('https://jsonplaceholder.typicode.com/users');

  fs.mkdir('users');
  fs.writeSync('users/names.txt', sort(data.map(u => u.name)).join('\n'));
  fs.writeSync('users/emails.txt', data.map(u => u.email).join('\n'));
})();
