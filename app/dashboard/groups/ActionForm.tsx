'use client';

import { useActionState } from 'react';
import type { ActionState } from './actions';

interface ActionFormProps {
  action: (prev: ActionState, formData: FormData) => Promise<ActionState>;
  children?: React.ReactNode;
  submitLabel: string;
  /** Si renseigné, demande une confirmation avant l'envoi */
  confirmMessage?: string;
}

export default function ActionForm({
  action,
  children,
  submitLabel,
  confirmMessage,
}: ActionFormProps) {
  const [state, formAction, isPending] = useActionState(action, {});

  return (
    <form
      action={formAction}
      onSubmit={(e) => {
        if (confirmMessage && !window.confirm(confirmMessage)) e.preventDefault();
      }}
      className="dashboard-form__guest-row"
    >
      {children}
      <button
        type="submit"
        disabled={isPending}
        className="customizer-btn customizer-btn--secondary"
      >
        {submitLabel}
      </button>
      {state.error && (
        <p role="alert" className="login-page__error">
          {state.error}
        </p>
      )}
    </form>
  );
}
