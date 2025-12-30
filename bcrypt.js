const bcrypt = require('bcrypt');

(async () => {
  for (let i = 0; i < 13; i++) {
    const t = Date.now();
    await bcrypt.hash(`pass${i}`, 10);
    console.log(Date.now() - t);
  }
})();
