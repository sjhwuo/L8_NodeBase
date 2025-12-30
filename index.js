const dotenv = require('dotenv');

const env =
  process.env.NODE_ENV === 'production'
    ? '.env.production'
    : process.env.NODE_ENV === 'domain'
    ? '.env.domain'
    : '.env.development';

dotenv.config({ path: env });

console.log(process.env.MODE);
console.log(process.env.NAME, process.env.SURNAME, process.env.GROUP, process.env.NUMBER);
