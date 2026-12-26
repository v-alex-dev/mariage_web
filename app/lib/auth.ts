import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { decryptSession } from '@/app/lib/session';

export async function requireSession() {
  const cookieStore = await cookies();
  const session = await decryptSession(cookieStore.get('session')?.value);

  if (!session) redirect('/dashboard/login');

  return session;
}
