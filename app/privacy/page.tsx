import type { Metadata } from "next";
import { LegalPage } from "../components/LegalPage";
import { CONTACT_EMAIL, LEGAL_ADDRESS, LEGAL_ENTITY, POLICY_UPDATED } from "../site";

export const metadata: Metadata = {
  title: "Quorel — Waitlist Privacy Notice",
  description: "What the Quorel early-access waitlist collects, why, where it is stored, and how to have it deleted.",
};

export default function Privacy() {
  return (
    <LegalPage title="Waitlist Privacy Notice" updated={POLICY_UPDATED}>
      <p>
        This notice covers this early-access waitlist page only. It is not the policy for the Quorel product or its customers&apos; data. {LEGAL_ENTITY} (&quot;we&quot;) is responsible for the data described here.
        {/* TODO(founder): name the registered legal entity and postal address in app/site.ts; the product repo's policy still says "operated by mleg.tech". */}
        {LEGAL_ADDRESS ? ` Address: ${LEGAL_ADDRESS}.` : ""}
      </p>

      <h2>What we collect</h2>
      <ul>
        <li><strong>Your work email address</strong>, which you type into the form.</li>
        <li><strong>A consent timestamp</strong>: the date and time you submitted the form, and the version of this notice in force at that moment.</li>
        <li><strong>Source</strong>: which of the two forms on the page you used.</li>
      </ul>
      <p>
        To limit spam, the server briefly counts submissions per network address in memory. We do not write that address to the waitlist. Our hosting provider may keep standard request logs. We do not collect your name, company or anything else, and we ask you not to send us sensitive data, including protected health information.
      </p>

      <h2>Why we collect it</h2>
      <p>To email you once when your cohort opens, and to contact you about early access. We do not sell the list or use it for advertising.</p>

      <h2>Where it is stored, and who processes it</h2>
      <p>
        Submissions are written to a private Google Sheet through a Google Apps Script web app, so Google is our processor for the list. The page runs no analytics or advertising trackers and sets no cookies, so your email address is not sent to any analytics service.
        {/* TODO(founder): name the hosting provider (the code comments suggest Vercel) once confirmed, and any email-sending tool you add. */}
      </p>

      <h2>How long we keep it</h2>
      <p>
        We keep your email until you ask us to delete it, or until we close the waitlist and delete it, whichever comes first.
        {/* TODO(founder): confirm this retention promise, or set a fixed period. There is no automatic deletion today; deletion is manual. */}
      </p>

      <h2>Unsubscribing, access and deletion</h2>
      <p>
        We do not send emails from this page yet, so there is no unsubscribe link. To be removed, to see what we hold about you, or to have it deleted, email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> from the address you signed up with. We remove it by hand from the sheet. If you are in the EU, UK or a similar region, you also have the right to object, to complain to your data-protection authority, and to withdraw consent at any time. Withdrawing does not affect what we did before.
      </p>

      <h2>Changes</h2>
      <p>If this notice changes in a way that matters, we will update the date above and the version recorded with new signups.</p>

      <h2>Contact</h2>
      <p><a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></p>
    </LegalPage>
  );
}
