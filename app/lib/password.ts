import { scrypt, timingSafeEqual } from 'node:crypto';

// Mêmes paramètres que scripts/hash-password.mjs
const OPTIONS = { N: 32768, r: 8, p: 3, maxmem: 64 * 1024 * 1024 };

export function verifyPassword(password: string, stored: string): Promise<boolean> {
  const [salt, hash] = stored.split(':');
  if (!salt || !hash) return Promise.resolve(false);
  const expected = Buffer.from(hash, 'base64');
  if (expected.length !== 64) return Promise.resolve(false);

  return new Promise((resolve, reject) => {
    scrypt(password, Buffer.from(salt, 'base64'), 64, OPTIONS, (error, derived) => {
      if (error) reject(error);
      else resolve(timingSafeEqual(derived, expected));
    });
  });
}
