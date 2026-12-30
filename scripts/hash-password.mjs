import { randomBytes, scryptSync } from 'node:crypto';
import { createInterface } from 'node:readline/promises';

const rl = createInterface({ input: process.stdin, output: process.stdout });
const password = await rl.question('Mot de passe : ');
rl.close();

if (password.length < 12) {
  console.error('12 caractères minimum.');
  process.exit(1);
}

const salt = randomBytes(16);
const hash = scryptSync(password, salt, 64, { N: 32768, r: 8, p: 3, maxmem: 64 * 1024 * 1024 });
console.log(`DASHBOARD_PASSWORD_HASH="${salt.toString('base64')}:${hash.toString('base64')}"`);
