import { Coming } from "./Coming";

// Mirrors the product repo's pricing-cards.tsx and feature-matrix.tsx.
// `coming: true` marks anything not built yet.
type Feature = { label: string; coming?: boolean };

const plans: {
  name: string;
  description: string;
  price: string;
  suffix?: string;
  note: string;
  features: Feature[];
}[] = [
  {
    name: "Free",
    description: "Try it on a real integration.",
    price: "$0",
    suffix: "/mo",
    note: "",
    features: [
      { label: "500 eval runs and 100 judge calls / month" },
      { label: "REST API access" },
      { label: "TypeScript SDK on npm", coming: true },
      { label: "MCP access", coming: true },
      { label: "1 project", coming: true },
      { label: "Community support", coming: true },
    ],
  },
  {
    name: "Team",
    description: "Ongoing monitoring for a shipping team.",
    price: "$199",
    suffix: "/mo",
    note: "or $159/mo billed annually",
    features: [
      { label: "10,000 eval runs / month" },
      { label: "Dashboard & trend history" },
      { label: "CI/CD deploy gating (quorel-verify CLI)", coming: true },
      { label: "Slack & webhook alerting" },
      { label: "Email alerting", coming: true },
      { label: "Self-healing: fix suggestions & PII redaction" },
    ],
  },
  {
    name: "Business",
    description: "Audit-ready, for regulated buyers.",
    price: "$1,499",
    suffix: "/mo",
    note: "or $1,199/mo billed annually",
    features: [
      { label: "Everything in Team" },
      { label: "Audit exports (CSV)" },
      { label: "PDF audit reports", coming: true },
      { label: "Separate engineer & compliance views", coming: true },
      { label: "SSO", coming: true },
      { label: "A2A trust-boundary evals" },
      { label: "A2A reference restore (self-healing)" },
    ],
  },
  {
    name: "Enterprise",
    description: "Dedicated infra, custom SLA.",
    price: "Custom",
    note: "",
    features: [
      { label: "Everything in Business" },
      { label: "Dedicated infrastructure", coming: true },
      { label: "Data residency by region", coming: true },
      { label: "SOC 2 evidence package", coming: true },
      { label: "Dedicated onboarding & SLA", coming: true },
    ],
  },
];

type Cell = boolean | string;
type Row = [label: string, team: Cell, business: Cell, enterprise: Cell, coming?: boolean];

const matrix: { heading: string; rows: Row[] }[] = [
  {
    heading: "OBSERVABILITY",
    rows: [
      ["Eval runs included", "10,000 / mo", "15,000 / mo", "Custom"],
      ["Judge-tier calls included", "2,000 / mo", "5,000 / mo", "Custom"],
      ["Dashboard & trend history", true, true, true],
      ["A2A trust-boundary evals", false, true, true],
    ],
  },
  {
    heading: "LATENCY & PERFORMANCE",
    rows: [
      ["Per-run latency tracking", true, true, true],
      ["CI/CD deploy gating", true, true, true, true],
      ["Historical version comparison", false, true, true, true],
    ],
  },
  {
    heading: "SECURITY & COMPLIANCE",
    rows: [
      ["RBAC: engineer / compliance views", false, true, true, true],
      ["SSO", false, true, true, true],
      ["Audit exports (CSV)", false, true, true],
      ["Audit exports (PDF)", false, true, true, true],
      ["SOC 2 evidence package", false, false, true, true],
      ["Dedicated data residency", false, false, true, true],
    ],
  },
  {
    heading: "SELF-HEALING",
    rows: [
      ["Fix suggestions (suggested_fix)", true, true, true],
      ["PII auto-redaction", true, true, true],
      ["A2A reference restore", false, true, true],
    ],
  },
  {
    heading: "SUPPORT",
    rows: [["Support channel & SLA", "Community", "Email, 1 business day", "Dedicated Slack + SLA", true]],
  },
];

const MatrixCell = ({ value }: { value: Cell }) => {
  if (typeof value === "string") return <td>{value}</td>;
  return (
    <td className={value ? "yes" : "no"}>
      <span aria-hidden="true">{value ? "✓" : "—"}</span>
      <span className="sr-only">{value ? "Included" : "Not included"}</span>
    </td>
  );
};

export function Pricing() {
  return (
    <section>
      <div className="wrap">
        <div className="section-eyebrow">PLANNED PRICING</div>
        <h2 className="section-title display">Planned pricing</h2>
        <p className="section-lead">No plan is on sale yet, and these may change before launch. Anything marked Coming isn&apos;t built yet.</p>

        <div className="price-grid">
          {plans.map((p) => (
            <div className="price-card" key={p.name}>
              <h3 className="display">{p.name}</h3>
              <p className="price-desc">{p.description}</p>
              <div className="price-amount">
                <span className="display">{p.price}</span>
                {p.suffix && <small>{p.suffix}</small>}
              </div>
              <div className="price-note">{p.note}</div>
              <ul>
                {p.features.map((f) => (
                  <li key={f.label}>
                    <span className="gmark" aria-hidden="true">{f.coming ? "○" : "✓"}</span>
                    <span>{f.label} {f.coming && <Coming />}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="selfhost">
          <p>On-prem available for Enterprise, talk to us <Coming /></p>
        </div>

        <div className="matrix-scroll">
          <table className="matrix">
            <caption className="sr-only">Planned features in Team, Business and Enterprise</caption>
            <thead>
              <tr>
                <td />
                <th scope="col" className="display">Team</th>
                <th scope="col" className="display">Business</th>
                <th scope="col" className="display">Enterprise</th>
              </tr>
            </thead>
            {matrix.map((g) => (
              <tbody key={g.heading}>
                <tr>
                  <th colSpan={4} scope="colgroup" className="matrix-group">{g.heading}</th>
                </tr>
                {g.rows.map(([label, team, business, enterprise, coming]) => (
                  <tr key={label}>
                    <th scope="row">{label} {coming && <Coming />}</th>
                    <MatrixCell value={team} />
                    <MatrixCell value={business} />
                    <MatrixCell value={enterprise} />
                  </tr>
                ))}
              </tbody>
            ))}
          </table>
        </div>
      </div>
    </section>
  );
}
