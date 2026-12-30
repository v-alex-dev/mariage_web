'use server';

import { randomUUID } from 'node:crypto';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { prisma } from '@/app/lib/db';
import { verifyPassword } from '@/app/lib/password';
import { decryptSession, encryptSession, SESSION_DURATION_SECONDS } from '@/app/lib/session';

export type LoginState = { status: 'idle' } | { status: 'error'; message: string };

export async function login(_prevState: LoginState, formData: FormData): Promise<LoginState> {
  const username = String(formData.get('username') ?? '');
  const password = String(formData.get('password') ?? '');

  // Le hash est toujours calculé, pour ne pas révéler si l'identifiant existe
  const passwordOk = await verifyPassword(password, process.env.DASHBOARD_PASSWORD_HASH ?? '');
  const isValid = passwordOk && username === process.env.DASHBOARD_USER;

  if (!isValid) {
    return { status: 'error', message: 'Identifiants incorrects.' };
  }

  const sessionId = randomUUID();
  await prisma.session.deleteMany({ where: { expiresAt: { lt: new Date() } } });
  await prisma.session.create({
    data: { id: sessionId, expiresAt: new Date(Date.now() + SESSION_DURATION_SECONDS * 1000) },
  });

  const session = await encryptSession({ user: username, sessionId });
  const cookieStore = await cookies();
  cookieStore.set('session', session, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: SESSION_DURATION_SECONDS,
  });

  redirect('/dashboard');
}

export async function logout() {
  const cookieStore = await cookies();
  const session = await decryptSession(cookieStore.get('session')?.value);
  if (session) await prisma.session.deleteMany({ where: { id: session.sessionId } });
  cookieStore.delete('session');
  redirect('/dashboard/login');
}
