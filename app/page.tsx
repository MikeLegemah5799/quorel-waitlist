import { Coming } from "./components/Coming";
import { Compliance } from "./components/Compliance";
import { Industries } from "./components/Industries";
import { Mark } from "./components/Mark";
import { Pricing } from "./components/Pricing";
import { SelfHealing } from "./components/SelfHealing";
import { WaitlistForm } from "./components/WaitlistForm";
import { CONTACT_EMAIL, LEGAL_ENTITY } from "./site";

const pains = [
  ["01", "Evals run post-deploy", "Most eval tooling watches production traffic after the fact. By the time a dashboard flags a bad response, a real user already saw it."],
  ["02", "No view of your context", "Generic evaluators don't see the context your agent worked from, so they can't tell a grounded answer from an invented one."],
  ["03", "Handoffs have no audit trail", "When one agent hands work to another, most teams have no record of what was claimed or whether it was checked."],
  ["04", "PII leaks look like normal output", "A leaked SSN or account number reads the same as any other sentence to a log parser."],
];

const pillars = [
  ["Continuous evaluation", "REST API evals run through the eval engine today (the TypeScript SDK and CLI for CI/CD are on npm as @quorel/sdk), and agent-to-agent handoffs get their own trust-boundary audit. Heuristic checks run first. Judge-tier escalation handles scores near a threshold."],
  ["Pass-or-block gate", "Policy rules check each response you send for PII, injection attempts, and ungrounded claims, and return a pass or block verdict. A request that names a policy uses it; otherwise Quorel uses the one active policy whose \"Applies to\" scope lists the agent, or the default policy. Your code or pipeline enforces the verdict."],
  ["Heuristics first, judge only near a threshold", "Deterministic heuristics run first, with no model call. A judge model reviews only scores that land near a threshold, and it can answer asynchronously (HTTP 202, collect the result by run id)."],
];

const steps = [
  ["Connect your stack", "Call the REST API, or install the TypeScript SDK and quorel-verify CLI from npm (@quorel/sdk). MCP tools work today too: evaluate_response, get_eval_run and audit_handoff."],
  ["Send what your agent produced", "Your code sends the prompt, response, and context, or the handoff, before acting on it."],
  ["Enforce the verdict", "Quorel returns a pass or block decision with the reason. Your code or pipeline enforces it."],
];

const Icon = ({ color, children }: { color: string; children: React.ReactNode }) => (
  <div className="ficon">
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" aria-hidden="true">{children}</svg>
  </div>
);

const groups: {
  label: string;
  wide?: boolean;
  cards: [title: string, body: React.ReactNode, icon: React.ReactNode][];
}[] = [
    {
      label: "Developer experience & integration",
      wide: true,
      cards: [
        ["MCP tools", "Tools your agent or orchestrator calls to get a verdict before a response ships: evaluate_response, get_eval_run and audit_handoff.", <Icon key="i" color="#78dce8"><circle cx="12" cy="12" r="9" /><path d="M12 3a9 9 0 0 1 0 18" /></Icon>],
        ["MCP manifest scan, pin & drift gate", <>You submit an MCP server&apos;s tools/list manifest; Quorel scans it for injection-style tool descriptions, hashes it, and can pin an approved version and flag drift when it changes. A human approves a pin. A dashboard shows a servers list, a server detail with check history and pin history, and a check review screen with a diff against the pinned version and the approve action; it appears only in workspaces where the feature is switched on. Quorel never connects to your MCP server. Limits: tools only, scanning can be evaded, and a pin approves a manifest, not behavior. Enabled per workspace (off by default). REST works today; the quorel-verify mcp CLI command and the GitHub Action option are <Coming /> with the npm publish.</>, <Icon key="i" color="#78dce8"><path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z" /><path d="m9 12 2 2 4-4" /></Icon>],
        ["REST API", "Send evals and handoff audits straight to the API, authenticated with scoped API keys. An API key can be limited to a named set of agents, fixed at creation; it applies to REST and MCP calls.", <Icon key="i" color="#78dce8"><path d="M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5a2 2 0 0 0 2 2h1M16 3h1a2 2 0 0 1 2 2v5a2 2 0 0 0 2 2 2 2 0 0 0-2 2v5a2 2 0 0 1-2 2h-1" /></Icon>],
        ["SDK & CLI", <>The TypeScript SDK and the quorel-verify CLI are published on npm as @quorel/sdk. They call the same eval path as the REST API and MCP tools. Hosted access opens with early access.</>, <Icon key="i" color="#78dce8"><polyline points="4 17 10 11 4 5" /><line x1="12" y1="19" x2="20" y2="19" /></Icon>],
        ["Promptfoo results import", <><Coming /> Feed a Promptfoo results file to quorel-verify with --from-promptfoo (or the GitHub Action). Quorel re-scores each probe on its own; Promptfoo&apos;s verdict is stored and signed into the receipt beside it and never changes Quorel&apos;s verdict, and a probe Promptfoo failed makes the CLI gate stricter, never looser. It ships with the next SDK release and has only been tested on a synthetic file so far.</>, <Icon key="i" color="#78dce8"><path d="M4 4h16v6H4zM4 14h16v6H4z" /></Icon>],
        ["Heuristic fast path", "Deterministic checks run first, with no model call. Judge-tier reasoning is for scores that land near a policy threshold.", <Icon key="i" color="#78dce8"><path d="M13 2 3 14h7l-1 8 10-12h-7z" /></Icon>],
      ],
    },
    {
      label: "Evaluation mechanics",
      cards: [
        ["Pass-or-block checks", "Prompt injection, PII (pattern-based: SSNs, card numbers, IBANs), toxicity, groundedness (word overlap with your documents), and lexical similarity, scored on every eval request you send, not sampled. Workspaces can opt in to embedding scores from Voyage AI. They are recorded next to the lexical scores and never gate a decision, because there is no calibration data for them yet. They also carry an advisory injection signal (nearest attack family and margin), which is recorded only and changes no score or verdict. Nothing is sent to Voyage AI for zero-retention workspaces.", <Icon key="i" color="#ff6188"><path d="M12 9v4M12 17h.01M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0Z" /></Icon>],
        ["A2A trust boundaries", "Audit agent-to-agent handoffs. A claim that arrives without a resolvable source reference gets a block decision.", <Icon key="i" color="#ff6188"><rect x="3" y="11" width="18" height="10" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></Icon>],
        ["Custom thresholds", "Set thresholds and actions per policy. A request that names a policy always uses it. Otherwise it uses the one active policy whose \"Applies to\" scope lists its agent_id, narrowed by the policy trigger (Production, CI/CD or Manual, set by the API key's scope), or else the default policy.", <Icon key="i" color="#ff6188"><path d="M9 11l3 3 8-8" /><path d="M20 12v6a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h9" /></Icon>],
        ["Cost & latency budgets", "A policy can set max_latency_ms and max_cost_usd budgets, plus a maximum rise over the last passed run of the same case_id, each with a block, flag or alert action. Callers report latency_ms, token counts and cost_usd when they submit an eval; a figure that wasn't reported is flagged \"not reported\", never failed. Budget breaches are reported separately from score regressions, and a budget block cannot be healed past by PII redaction. Suite and per-agent aggregates are available over REST.", <Icon key="i" color="#ff6188"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></Icon>],
        ["Regression checks", "A policy can fail a run whose score dropped more than a set amount against the last passed run of the same case_id, even if it still clears the threshold. Runs can be grouped into suites. Works through the REST API today.", <Icon key="i" color="#ff6188"><polyline points="22 17 13.5 8.5 8.5 13.5 2 7" /><polyline points="16 17 22 17 22 11" /></Icon>],
      ],
    },
    {
      label: "Analytics & observability",
      cards: [
        ["Dashboard", "Eval score trends, active alerts, and recent runs from your own eval traffic.", <Icon key="i" color="#a9dc76"><path d="M3 3v18h18" /><path d="M18 17V9M13 17V5M8 17v-3" /></Icon>],
        ["Failure alerts", <>Alert triggers: any failed result, any flagged result, a failed PII check, an agent-to-agent trust violation, an undeclared agent-to-agent pathway, agent card drift, or an eval score below 0.85. Sent to Slack, a webhook, or email. Email goes to the addresses of current workspace members.</>, <Icon key="i" color="#a9dc76"><path d="M12 22s8-4.5 8-11V5l-8-3-8 3v6c0 6.5 8 11 8 11Z" /></Icon>],
        ["Signed verdict receipts", "Where receipts are switched on, a verdict comes with a signed receipt that anyone can verify without an account, against Quorel's published public keys.", <Icon key="i" color="#a9dc76"><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" /><path d="m9 15 2 2 4-4" /></Icon>],
        ["A2A anomaly and repeat-blind-faith flags", "A handoff that cited a receipt which could not be used to heal it shows an Anomaly panel with the recorded reason. An agent that has received 3 or more blind-faith handoffs in 7 days is flagged on the topology. Both are visibility only: neither changes a gate or a verdict.", <Icon key="i" color="#a9dc76"><path d="M12 3 2 20h20z" /><path d="M12 10v4M12 17h.01" /></Icon>],
        ["Immutable audit trail", "Every gate decision logged append-only and hash-chained, tied to policy and timestamp.", <Icon key="i" color="#a9dc76"><path d="M9 12l2 2 4-4" /><circle cx="12" cy="12" r="9" /></Icon>],
      ],
    },
    {
      label: "Self-healing",
      wide: true,
      cards: [
        ["Fix suggestions", "When switched on, gated runs carry a suggested_fix: the pattern, how often it occurred in 7 days, what to try next.", <Icon key="i" color="#ffd866"><path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.2 1 2V17h6v-.3c0-.8.4-1.5 1-2A7 7 0 0 0 12 2Z" /></Icon>],
        ["PII auto-redaction", "Redact the exact flagged span, re-run only the PII check, keep the original for audit. Admins can set the replacement text (up to 32 characters; the default is [REDACTED]).", <Icon key="i" color="#ffd866"><path d="M4 7h16M4 12h10M4 17h16" /></Icon>],
        ["A2A reference restore", "Relink a lost source reference only when the claim already passed groundedness.", <Icon key="i" color="#ffd866"><path d="M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1" /><path d="M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1" /></Icon>],
        ["Healed status", "Healed is its own status, with an audit entry linked to the original gate event.", <Icon key="i" color="#ffd866"><path d="M20 6 9 17l-5-5" /></Icon>],
      ],
    },
    {
      label: "Teams, data & delivery",
      wide: true,
      cards: [
        ["Signed webhooks", "Alert webhooks are signed with HMAC-SHA256, so your receiver can verify they came from Quorel.", <Icon key="i" color="#ab9df2"><path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z" /></Icon>],
        ["Team invites & roles", "Invite teammates with a link and assign Admin, Engineer, Compliance, or Viewer roles. The Compliance role is on Business and Enterprise.", <Icon key="i" color="#ab9df2"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8" /><circle cx="9" cy="7" r="4" /></Icon>],
        ["Email notifications & invitations", "Members can opt in to a per-category notification email digest. It is off by default, with one-click unsubscribe. Onboarding invitations are emailed.", <Icon key="i" color="#ab9df2"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></Icon>],
        ["Single sign-on (Business and Enterprise)", "An Admin claims an email domain, proves it with a DNS TXT record, and people with a verified address on that domain join the workspace automatically with a default role. Sign-in uses an enterprise SAML/OIDC connection configured for your workspace.", <Icon key="i" color="#ab9df2"><rect x="4" y="11" width="16" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></Icon>],
        ["Evidence packs & public verifier", "Admins and Compliance can request a signed evidence pack for a date range: a zip with a manifest, per-control coverage, run and gate CSVs, receipts, audit checkpoints, a summary PDF and a VERIFY.md. It holds no prompt or response text. Anyone can check a pack against Quorel's published keys on a public verify page, with no account. Limits: coverage is mapped to two frameworks only, OWASP Top 10 for LLM Applications 2025 and NIST AI RMF 1.0. Every mapping is partial or evidence-based, and none is a claim of conformance or certification. EU AI Act, ISO 42001 and SOC 2 are not offered. This is not a SOC 2 evidence package. Evidence packs are API-only today, with no dashboard screen yet.", <Icon key="i" color="#ab9df2"><path d="M21 8v13H3V8M1 3h22v5H1zM10 12h4" /></Icon>],
        ["Waivers: gate exceptions with a paper trail", "A blocked CI/CD or manual run can be waived by a named person for a bounded time. A waiver is an immutable record scoped to one policy and case (and optionally one commit), covering only the exact blocking reasons. Human sessions only: API keys can't request or decide one, and nobody approves their own waiver (Admin and Compliance decide; Admin, Engineer and Compliance request). The run keeps its stored BLOCK decision and signed receipt; the API returns status \"waived\" with ALLOW_DEPLOYMENT and a waiver object, and a waived run is never counted as a pass. A dashboard has a list and a detail screen. Limits: system failures, such as the judge being unavailable, can't be waived, and production-trigger runs are excluded.", <Icon key="i" color="#ab9df2"><path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z" /><path d="M9 12h6" /></Icon>],
        ["Payload retention setting", "Business and Enterprise Admins set how long stored prompt, response and context text is kept (default 365 days, between 180 and 2,555). Each change is written to the audit log. Deleting expired text is switched on by Quorel, not by the customer.", <Icon key="i" color="#ab9df2"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></Icon>],
        ["Workspace erasure on request", "Quorel can erase a whole workspace's data when asked. It is run by Quorel staff, not a self-serve button.", <Icon key="i" color="#ab9df2"><path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6" /></Icon>],
        ["Per-tenant data isolation", "Postgres row-level security scopes every tenant's data to that tenant.", <Icon key="i" color="#ab9df2"><ellipse cx="12" cy="5" rx="8" ry="3" /><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" /></Icon>],
        ["Zero data retention", "A per-tenant option: prompt, response, and context text from eval runs isn't stored, and judge-tier escalation and PII healing are skipped. Claims sent to the handoff audit are still stored.", <Icon key="i" color="#ab9df2"><path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6M10 11v5M14 11v5" /></Icon>],
      ],
    },
    {
      label: "Workflow & surfaces",
      cards: [
        ["Eval runs", "Browse eval runs and open each one's scores and result.", <Icon key="i" color="#fc9867"><polygon points="6 4 20 12 6 20 6 4" /></Icon>],
        ["Policies", "Define the rules a request is gated against.", <Icon key="i" color="#fc9867"><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" /><path d="M14 3v6h6" /></Icon>],
        ["Reports, exportable to CSV or PDF", "Reports on eval results, exportable to CSV or PDF. PDF reports are capped at 5,000 rows. This is a plain report, not a signed assurance report.", <Icon key="i" color="#fc9867"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" /></Icon>],
        ["Alert rules", "Set the conditions that fire an alert.", <Icon key="i" color="#fc9867"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 0 1-3.4 0" /></Icon>],
        ["CI/CD deploy gates", <>quorel-verify exits non-zero when a case is gated, so your pipeline can block the deploy. A GitHub Action that runs it and comments on the pull request is built but not yet published. <Coming /></>, <Icon key="i" color="#fc9867"><circle cx="6" cy="6" r="3" /><circle cx="6" cy="18" r="3" /><path d="M6 9v6M18 9a9 9 0 0 1-9 9" /><circle cx="18" cy="6" r="3" /></Icon>],
        ["Search", "Find runs, policies, reports, and A2A handoffs.", <Icon key="i" color="#fc9867"><circle cx="11" cy="11" r="7" /><path d="m21 21-4.3-4.3" /></Icon>],
      ],
    },
  ];

const upcoming = [
  "Historical version comparison",
  "quorel.yml: a stricter-only gate file for quorel-verify (built, ships in the next SDK release)",
  "Encryption details",
  "Data residency regions",
  "SOC 2 evidence package",
  "SLA and support levels",
];

export default function Home() {
  return (
    <>
      <nav>
        <div className="inner">
          <div className="brand">
            <Mark />
            <span className="word display">Quorel</span>
          </div>
          <span className="nav-cta">Early access opens soon</span>
        </div>
      </nav>

      <main>
        <section className="hero">
          <div className="wrap">
            <div className="eyebrow"><span className="dot" /> EARLY ACCESS · EVAL GATING · REST + MCP</div>
            <h1 className="display">Stop finding out your agent hallucinated <span className="accent">from a support ticket.</span></h1>
            <p className="sub">Quorel scores the agent responses you send it for groundedness against your documents, prompt injection, and PII, audits agent-to-agent handoffs, and returns a pass or block verdict your code enforces before anything ships. The REST API and MCP tools work today, and the SDK and CLI are on npm. Where self-healing is switched on, Quorel repairs only what it can prove.</p>
            <p className="mcp-line">MCP tools your agent or orchestrator calls to get a verdict before a response ships.</p>

            <WaitlistForm id="hero" />

            <div className="trust-row">
              {/* TODO(founder): ask before keeping this. The 12% -> 0% figure is prior work, the customer is
                  unnamed, and the product repo's investor Q&A still lists a reference call and test-set size as open. */}
              <div className="trust-caption">Founder background: led an eval pipeline for a multi-agent contact-center platform; reported pre-production hallucination fell from 12% to 0%. Prior work, not a Quorel result.</div>
            </div>

            <div className="hero-visual">
              <div className="hv-window">
                <div className="hv-titlebar">
                  <div className="hv-dot" style={{ background: "#ff6188" }} />
                  <div className="hv-dot" style={{ background: "#ffd866" }} />
                  <div className="hv-dot" style={{ background: "#a9dc76" }} />
                  <span className="fname">Illustration: MCP flow</span>
                </div>
                <div className="hv-body">
                  <pre>
                    <span className="c">{"// before replying, the agent calls a tool over MCP"}</span>{"\n"}
                    <span className="k">tool_call</span>: <span className="s">&quot;evaluate_response&quot;</span>{"\n"}
                    <span className="k">response</span>: <span className="s">&quot;Claim CL-88213 is confirmed closed.&quot;</span>{"\n"}
                    <span className="k">context</span>: <span className="s">&quot;CL-88213: under review.&quot;</span>
                  </pre>
                  <div className="hv-arrow-block">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M12 5v14M19 12l-7 7-7-7" /></svg>
                    <span>verdict returned to the agent or orchestrator, before the response ships</span>
                  </div>
                  <div className="hv-verdict">
                    <div className="vlabel">✕ BLOCK: claim not supported by context</div>
                    <div className="vsub">The agent or orchestrator holds the response. Quorel returns the verdict; your code enforces it.</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <Industries />

        <section>
          <div className="wrap">
            <div className="section-eyebrow">THE PROBLEM</div>
            <h2 className="section-title display">Evals that happen after your agent already shipped aren&apos;t evals. They&apos;re incident reports.</h2>
            <p className="section-lead">Every team building with MCP-connected agents runs into the same four walls.</p>
            <div className="ps-grid ps-grid-4">
              {pains.map(([n, t, b]) => (
                <div className="pain-card" key={n}>
                  <div className="pnum">{n}</div>
                  <h3 className="display">{t}</h3>
                  <p>{b}</p>
                </div>
              ))}
            </div>
            <div className="solution-banner">
              <div className="slabel">THE MCP-LED FIX</div>
              <h3 className="display">One eval path your agent can call over MCP.</h3>
              <p>Your agent or orchestrator calls the MCP tools to get a verdict before a response ships. The same checks are available over the REST API, SDK and CLI, heuristics first and judge-tier reasoning only when a score lands near a threshold.</p>
            </div>
            <div className="section-eyebrow pillars-eyebrow">THREE PILLARS</div>
            <div className="ps-grid">
              {pillars.map(([t, b]) => (
                <div className="pain-card" key={t}>
                  <h3 className="display">{t}</h3>
                  <p>{b}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <SelfHealing />

        <section>
          <div className="wrap">
            <div className="section-eyebrow">HOW IT WORKS</div>
            <h2 className="section-title display">Three steps. No new infrastructure.</h2>
            <p className="section-lead">The REST API and MCP tools work today. The TypeScript SDK and quorel-verify CLI are on npm.</p>
            {/* TODO(founder): link the product's dual-tier docs page (/docs/dual-tier-eval-architecture) here once it is public. */}
            <p className="section-lead">What the first tier can and can&apos;t tell: groundedness is word overlap with your documents and similarity is a lexical comparison, so neither understands meaning. Opt-in embedding scores are recorded beside them but never gate a decision, because there is no calibration data for them yet. Explicit negation is caught; a contradiction in different words can still pass. Prompt-injection detection is pattern-based and catches canonical wording; on our own held-out test it missed most unseen phrasings, so treat it as a tripwire, not a defense. A judge model reviews only scores near a threshold. Accuracy has not been measured yet.</p>
            <div className="steps-row">
              {steps.map(([t, b], i) => (
                <div className="step-item" key={t}>
                  <div className="step-num">{i + 1}</div>
                  <h3 className="display">{t}</h3>
                  <p>{b}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section>
          <div className="wrap">
            <div className="section-eyebrow">WHAT YOU GET</div>
            <h2 className="section-title display">Built for engineers, provable to auditors.</h2>
            <p className="section-lead">Anything marked Coming isn&apos;t built yet.</p>
            {groups.map((g) => (
              <div className="feat-group" key={g.label}>
                <div className="feat-group-label">{g.label}</div>
                <div className={g.wide ? "feat-bento feat-bento-wide" : "feat-bento"}>
                  {g.cards.map(([t, b, icon]) => (
                    <div className="feat-card" key={t}>
                      {icon}
                      <h4 className="display">{t}</h4>
                      <p>{b}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
            <div className="feat-group">
              <div className="feat-group-label">Coming</div>
              <ul className="industry-row">
                {upcoming.map((u) => (
                  <li className="industry-pill coming-pill" key={u}>{u}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <Compliance />

        <Pricing />

        <section className="final-cta">
          <div className="wrap">
            <div className="panel">
              <h2 className="display">Be in the first cohort.</h2>
              <p className="sub">Early access opens in small batches, starting with teams already running agents in regulated environments.</p>
              {/* TODO(founder): the 1:1 onboarding call is not backed by anything in the product repo. Keep only if you will do it.
                  The referral perk was dropped: no referral mechanism exists. */}
              <div className="incentive-row">
                <div className="incentive-pill"><span className="inum">500</span> Free plan: 500 eval runs and 100 judge calls per month</div>
                <div className="incentive-pill"><span className="inum">1:1</span> onboarding call with the founding engineer, not a support queue</div>
              </div>
              <p className="plans-note">Planned pricing puts self-healing on paid plans: fix suggestions and PII redaction from Team, A2A reference restore from Business. Not part of Free.</p>
              <WaitlistForm id="cta" />
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="wrap">
          <div className="flinks">
            <a href="/privacy">Privacy</a>
            <a href="/terms">Terms</a>
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          </div>
          <div className="fcopy">© 2026 {LEGAL_ENTITY}</div>
        </div>
      </footer>
    </>
  );
}
