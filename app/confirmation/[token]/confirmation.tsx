'use client';

import { useActionState, useState, startTransition } from 'react';
import { confirmGroup, type ConfirmGroupState } from '../action';
import type { ConfirmationContent } from '@/app/types/content';

interface Song {
  id: number;
  title: string;
  artist: string;
}
interface Guest {
  id: number;
  fullName: string;
  attending: boolean | null;
  songs: { songId: number }[];
}
interface Group {
  id: number;
  label: string | null;
  guests: Guest[];
}
interface GuestAnswer {
  attending: boolean | null;
  songId: number | null;
}

const initialState: ConfirmGroupState = { status: 'idle' };

export default function ConfirmationForm({
  token,
  group,
  songs,
  content,
}: {
  token: string;
  group: Group;
  songs: Song[];
  content: ConfirmationContent;
}) {
  const [state, dispatch, isPending] = useActionState(confirmGroup, initialState);
  const [answers, setAnswers] = useState<Map<number, GuestAnswer>>(
    () =>
      new Map(
        group.guests.map((g) => [
          g.id,
          { attending: g.attending, songId: g.songs[0]?.songId ?? null },
        ])
      )
  );

  if (state.status === 'success') {
    return (
      <p className="our-story__closing-paragraph confirmation__success">
        {state.anyAttending ? content.success.attending : content.success.declined}
      </p>
    );
  }

  const update = (guestId: number, patch: Partial<GuestAnswer>) =>
    setAnswers((prev) => new Map(prev).set(guestId, { ...prev.get(guestId)!, ...patch }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if ([...answers.values()].some((a) => a.attending === null)) return;
    startTransition(() => {
      dispatch({
        token,
        guests: group.guests.map((g) => {
          const a = answers.get(g.id)!;
          return {
            guestId: g.id,
            attending: a.attending === true,
            songId: a.attending ? a.songId : null,
          };
        }),
      });
    });
  };

  return (
    <form onSubmit={handleSubmit} className="confirmation">
      <h1 className="our-story__heading confirmation__title">{content.step1.title}</h1>

      {group.guests.map((guest) => {
        const a = answers.get(guest.id)!;
        return (
          <fieldset key={guest.id} className="confirmation__card">
            <legend className="confirmation__name">{guest.fullName}</legend>

            <div className="confirmation__choices">
              <label className="confirmation__option">
                <input
                  type="radio"
                  name={`attending-${guest.id}`}
                  required
                  checked={a.attending === true}
                  onChange={() => update(guest.id, { attending: true })}
                />
                {content.step1.attendingYes}
              </label>
              <label className="confirmation__option">
                <input
                  type="radio"
                  name={`attending-${guest.id}`}
                  required
                  checked={a.attending === false}
                  onChange={() => update(guest.id, { attending: false, songId: null })}
                />
                {content.step1.attendingNo}
              </label>
            </div>

            {a.attending && (
              <div className="confirmation__songs">
                <span className="confirmation__question">{content.step2.songsLabel}</span>
                {songs.map((song) => (
                  <label key={song.id} className="confirmation__option">
                    <input
                      type="radio"
                      name={`song-${guest.id}`}
                      required
                      checked={a.songId === song.id}
                      onChange={() => update(guest.id, { songId: song.id })}
                    />
                    {song.title} — {song.artist}
                  </label>
                ))}
              </div>
            )}
          </fieldset>
        );
      })}

      {state.status === 'error' && (
        <p role="alert" aria-live="polite" className="login-page__error">
          {state.message}
        </p>
      )}

      <button type="submit" disabled={isPending} className="our-story__btn our-story__btn--primary">
        {isPending ? 'Envoi…' : content.step2.submitLabel}
      </button>
    </form>
  );
}
