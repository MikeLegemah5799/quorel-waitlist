"use client";

import { useActionState } from "react";
import { CONTACT_EMAIL } from "../site";
import { joinWaitlist, type WaitlistState } from "../actions";

const initial: WaitlistState = { status: "idle" };

export function WaitlistForm({ id }: { id: string }) {
  const [state, action, pending] = useActionState(joinWaitlist, initial);

  if (state.status === "success") {
    return (
      <div className="waitlist-success" role="status">
        <div className="check">✓</div>
        <h3 className="display">You&apos;re on the list</h3>
        <p>We&apos;ll email you once, when your cohort opens. To be removed, email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</p>
      </div>
    );
  }

  const hasError = state.status === "error";
  return (
    <form action={action} className="waitlist-form" noValidate>
      <div className="form-row">
        <label htmlFor={`${id}-email`} className="hp">Work email</label>
        <input
          id={`${id}-email`}
          name="email"
          type="email"
          placeholder="you@company.com"
          autoComplete="email"
          required
          className={hasError ? "error" : undefined}
          aria-invalid={hasError}
        />
        <input type="hidden" name="source" value={id} />
        <input name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hp" />
        <button className="btn btn-primary" type="submit" disabled={pending}>
          {pending ? <span className="spinner" aria-label="Submitting" /> : "Join the waitlist"}
        </button>
      </div>
      {hasError && <div className="field-error" role="alert">{state.message}</div>}
      <div className="form-micro">
        No spam. One email when your cohort opens. To be removed, email{" "}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. By joining you agree to our{" "}
        <a href="/privacy">Privacy Policy</a> and <a href="/terms">Terms</a>.
      </div>
    </form>
  );
}
