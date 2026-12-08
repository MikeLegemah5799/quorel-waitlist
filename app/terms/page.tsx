import type { Metadata } from "next";
import { LegalPage } from "../components/LegalPage";
import { CONTACT_EMAIL, LEGAL_ENTITY, POLICY_UPDATED } from "../site";

export const metadata: Metadata = {
  title: "Quorel — Waitlist Terms",
  description: "Terms for using the Quorel early-access waitlist page.",
};

export default function Terms() {
  return (
    <LegalPage title="Waitlist Terms" updated={POLICY_UPDATED}>
      <p>
        These terms cover this page and joining the early-access waitlist run by {LEGAL_ENTITY}. They are not the terms of service for the Quorel product, which will be separate when the product opens to you.
      </p>

      <h2>Joining the waitlist</h2>
      <p>Joining is free and is not a purchase, a reservation or a promise of access. We decide who gets early access, and when. You can leave at any time (see the <a href="/privacy">Privacy Notice</a>).</p>

      <h2>What this page says about the product</h2>
      <p>
        The page describes a product in development. Anything marked Coming is not built. Prices shown are planned, may change, and no plan is on sale. Quorel returns pass or block verdicts from heuristic checks, and a judge model reviews scores near a threshold; its accuracy has not been measured, so do not treat a verdict as a guarantee that a response is correct or safe.
      </p>

      <h2>Do not send sensitive data</h2>
      <p>There is no business associate agreement (BAA) yet. Do not send protected health information to us, through this form or otherwise.</p>

      <h2>Acceptable use</h2>
      <p>Give your own email address. Do not submit other people&apos;s details, automate submissions, or try to disrupt the page.</p>

      <h2>No warranty and limits of liability</h2>
      <p>
        The page and any waitlist communications are provided as is, without warranties. To the extent the law allows, {LEGAL_ENTITY} is not liable for losses arising from your use of this page, and nothing here limits liability that cannot be limited by law.
        {/* TODO(founder): governing law and jurisdiction clause, and counsel review of this whole page. Deliberately not invented here. */}
      </p>

      <h2>Contact</h2>
      <p><a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></p>
    </LegalPage>
  );
}
