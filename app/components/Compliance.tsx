import { Coming } from "./Coming";

// TODO(founder): SOC 2 wording. Only change to "SOC 2 Type II in progress" once
// an auditor engagement is signed (auditor, letter, dates). Until then it stays "not started".
const badges = [
  "Per-tenant row-level security",
  "Append-only, hash-chained audit trail",
  "Signed verdict receipts anyone can verify without an account",
];

const limits = [
  "SOC 2: not started; evidence package planned",
  "No BAA yet: don't send protected health information",
];

const comingBadges = [
  "Data residency regions",
  "Dedicated per-tenant database on Enterprise",
];

export function Compliance() {
  return (
    <section>
      <div className="wrap">
        <div className="section-eyebrow">ENTERPRISE SECURITY &amp; COMPLIANCE</div>
        <h2 className="section-title display">Built for the industries that can&apos;t afford to guess.</h2>
        <p className="section-lead">Every eval decision is logged to an append-only, hash-chained audit trail, tied to policy and timestamp. Built for the record you hand an auditor, not just the dashboard you check yourself.</p>
        <ul className="badge-row">
          {badges.map((b) => (
            <li className="badge-pill" key={b}><span className="gmark" aria-hidden="true">✓</span>{b}</li>
          ))}
          {limits.map((b) => (
            <li className="badge-pill coming-pill" key={b}>{b}</li>
          ))}
          {comingBadges.map((b) => (
            <li className="badge-pill coming-pill" key={b}>{b} <Coming /></li>
          ))}
        </ul>
      </div>
    </section>
  );
}
