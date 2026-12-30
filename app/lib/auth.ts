import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { prisma } from '@/app/lib/db';
import { decryptSession } from '@/app/lib/session';

export async function requireSession() {
  const cookieStore = await cookies();
  const session = await decryptSession(cookieStore.get('session')?.value);

  if (!session) redirect('/dashboard/login');

  // Révocation côté serveur : la session doit encore exister en base
  const stored = await prisma.session.findUnique({ where: { id: session.sessionId } });
  if (!stored || stored.expiresAt < new Date()) redirect('/dashboard/login');

  return session;
}
