import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { prisma } from '@/app/lib/db';
import { requireSession } from '@/app/lib/auth';
import ActionForm from '../ActionForm';
import { addGuest, deleteGroup, deleteGuest, updateGroup, updateGuest } from '../actions';

export const metadata: Metadata = { robots: { index: false, follow: false } };

export default async function EditGroupPage({ params }: { params: Promise<{ id: string }> }) {
  await requireSession();

  const id = Number((await params).id);
  if (!Number.isInteger(id) || id <= 0) notFound();

  const group = await prisma.group.findUnique({
    where: { id },
    include: { guests: { orderBy: { id: 'asc' } } },
  });
  if (!group) notFound();

  return (
    <div className="dashboard-page">
      <div className="dashboard-form">
        <Link href="/dashboard">← Retour au tableau de bord</Link>
        <h1 className="dashboard-page__title">Modifier le groupe</h1>

        <ActionForm action={updateGroup.bind(null, group.id)} submitLabel="Enregistrer">
          <input name="label" defaultValue={group.label ?? ''} aria-label="Nom du groupe" />
        </ActionForm>

        <h2 className="dashboard-page__section-title">Invités</h2>
        {group.guests.map((guest) => (
          <div key={guest.id} className="dashboard-form__guests">
            <ActionForm action={updateGuest.bind(null, guest.id)} submitLabel="Renommer">
              <input name="fullName" defaultValue={guest.fullName} aria-label="Nom" required />
            </ActionForm>
            <ActionForm
              action={deleteGuest.bind(null, group.id, guest.id)}
              submitLabel={`Supprimer ${guest.fullName}`}
              confirmMessage={`Supprimer ${guest.fullName} et sa réponse ?`}
            />
          </div>
        ))}

        <h2 className="dashboard-page__section-title">Ajouter un invité</h2>
        <ActionForm action={addGuest.bind(null, group.id)} submitLabel="Ajouter">
          <input name="fullName" placeholder="Nom et prénom" aria-label="Nom" required />
        </ActionForm>

        <ActionForm
          action={deleteGroup.bind(null, group.id)}
          submitLabel="Supprimer le groupe"
          confirmMessage="Supprimer ce groupe, ses invités et son lien ? Action définitive."
        />
      </div>
    </div>
  );
}
