const crypto = require('node:crypto');
const fs = require('node:fs');

const envPath = '.env';
if (!fs.existsSync(envPath)) {
  if (!fs.existsSync('.env.example')) throw new Error('.env.example nao encontrado.');
  fs.copyFileSync('.env.example', envPath, { flag: 'wx' });
}
let contents = fs.readFileSync(envPath, 'utf8');
if (/^JWT_SECRET=\s*$/m.test(contents)) {
  contents = contents.replace(/^JWT_SECRET=.*$/m, `JWT_SECRET=${crypto.randomBytes(48).toString('hex')}`);
  fs.writeFileSync(envPath, contents, { mode: 0o600 });
}
