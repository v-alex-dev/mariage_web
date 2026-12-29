'use server';

import { z } from 'zod';
import { redirect } from 'next/navigation';
import { prisma } from '@/app/lib/db';
import { requireSession } from '@/app/lib/auth';
import { revalidatePath } from 'next/cache';

const createGroupSchema = z.object({
  label: z.string().trim().max(100).optional(),
  guestNames: z
    .array(z.string().trim().min(1).max(100))
    .min(1, 'Ajoutez au moins un invité.')
    .max(30),
});

export type CreateGroupState = { status: 'idle' } | { status: 'error'; message: string };

export async function createGroup(
  _prev: CreateGroupState,
  input: { label: string; guestNames: string[] }
): Promise<CreateGroupState> {
  await requireSession();
  const parsed = createGroupSchema.safeParse({
    label: input.label || undefined,
    guestNames: input.guestNames.filter((n) => n.trim().length > 0),
  });

  if (!parsed.success) {
    return { status: 'error', message: parsed.error.issues[0]?.message ?? 'Données invalides.' };
  }

  let created = false;
  try {
    await prisma.group.create({
      data: {
        label: parsed.data.label ?? null,
        guests: { create: parsed.data.guestNames.map((fullName) => ({ fullName })) },
      },
    });
    created = true;
  } catch (error) {
    console.error('[createGroup] Erreur Prisma:', error);
    return { status: 'error', message: 'Une erreur est survenue. Merci de réessayer.' };
  }

  if (created) redirect('/dashboard'); // ⚠️ toujours HORS du try/catch, voir note plus bas
  return { status: 'idle' };
}

export type ActionState = { error?: string };

const nameSchema = z.string().trim().min(1, 'Le nom est obligatoire.').max(100, 'Nom trop long.');
const labelSchema = z.string().trim().max(100, 'Libellé trop long.');
const idSchema = z.number().int().positive();

function refresh(): ActionState {
  revalidatePath('/dashboard', 'layout');
  return {};
}

export async function updateGroup(
  groupId: number,
  _prev: ActionState,
  formData: FormData
): Promise<ActionState> {
  await requireSession();
  const id = idSchema.parse(groupId);
  const label = labelSchema.safeParse(formData.get('label'));
  if (!label.success) return { error: label.error.issues[0].message };

  await prisma.group.update({ where: { id }, data: { label: label.data || null } });
  return refresh();
}

export async function addGuest(
  groupId: number,
  _prev: ActionState,
  formData: FormData
): Promise<ActionState> {
  await requireSession();
  const id = idSchema.parse(groupId);
  const fullName = nameSchema.safeParse(formData.get('fullName'));
  if (!fullName.success) return { error: fullName.error.issues[0].message };

  await prisma.guest.create({ data: { groupId: id, fullName: fullName.data } });
  return refresh();
}

export async function updateGuest(
  guestId: number,
  _prev: ActionState,
  formData: FormData
): Promise<ActionState> {
  await requireSession();
  const id = idSchema.parse(guestId);
  const fullName = nameSchema.safeParse(formData.get('fullName'));
  if (!fullName.success) return { error: fullName.error.issues[0].message };

  await prisma.guest.update({ where: { id }, data: { fullName: fullName.data } });
  return refresh();
}

export async function deleteGuest(groupId: number, guestId: number): Promise<ActionState> {
  await requireSession();
  const id = idSchema.parse(guestId);
  const group = idSchema.parse(groupId);

  // Un groupe vide serait invisible dans le dashboard : on garde au moins un invité
  const count = await prisma.guest.count({ where: { groupId: group } });
  if (count <= 1) return { error: 'Dernier invité : supprimez plutôt le groupe.' };

  await prisma.guest.deleteMany({ where: { id, groupId: group } });
  return refresh();
}

export async function deleteGroup(groupId: number): Promise<ActionState> {
  await requireSession();
  await prisma.group.delete({ where: { id: idSchema.parse(groupId) } });
  revalidatePath('/dashboard', 'layout');
  redirect('/dashboard');
}
