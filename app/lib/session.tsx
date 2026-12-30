import { SignJWT, jwtVerify } from 'jose';

const ISSUER = 'mariage-web';
const AUDIENCE = 'dashboard';

export const SESSION_DURATION_SECONDS = 60 * 60 * 8;

export function getSessionKey(): Uint8Array {
  const secret = process.env.SESSION_SECRET ?? '';
  // openssl rand -base64 32 produit 44 caractères
  if (secret.length < 43) {
    throw new Error('SESSION_SECRET absent ou trop court (openssl rand -base64 32).');
  }
  return new TextEncoder().encode(secret);
}

export async function encryptSession({ user, sessionId }: { user: string; sessionId: string }) {
  return new SignJWT()
    .setProtectedHeader({ alg: 'HS256' })
    .setSubject(user)
    .setJti(sessionId)
    .setIssuer(ISSUER)
    .setAudience(AUDIENCE)
    .setIssuedAt()
    .setExpirationTime(`${SESSION_DURATION_SECONDS}s`)
    .sign(getSessionKey());
}

export async function decryptSession(token: string | undefined) {
  if (!token) return null;
  const key = getSessionKey();
  try {
    const { payload } = await jwtVerify(token, key, {
      algorithms: ['HS256'],
      issuer: ISSUER,
      audience: AUDIENCE,
      subject: process.env.DASHBOARD_USER,
      requiredClaims: ['exp', 'iat', 'sub', 'jti'],
      maxTokenAge: SESSION_DURATION_SECONDS,
    });
    return { user: payload.sub as string, sessionId: payload.jti as string };
  } catch {
    return null;
  }
}
