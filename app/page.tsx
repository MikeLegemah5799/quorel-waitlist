import { Coming } from "./components/Coming";
import { Compliance } from "./components/Compliance";
import { Industries } from "./components/Industries";
import { Mark } from "./components/Mark";
import { Pricing } from "./components/Pricing";
import { SelfHealing } from "./components/SelfHealing";
import { WaitlistForm } from "./components/WaitlistForm";

const pains = [
  ["01", "Evals run post-deploy", "Most eval tooling watches production traffic after the fact. By the time a dashboard flags a bad response, a real user already saw it."],
  ["02", "No real-time context", "Generic evaluators don't see the context your agent worked from, so they can't tell a grounded answer from an invented one."],
  ["03", "Handoffs have no audit trail", "When one agent hands work to another, most teams have no record of what was claimed or whether it was checked."],
  ["04", "PII leaks look like normal output", "A leaked SSN or account number reads the same as any other sentence to a log parser."],
];

const pillars = [
  ["Continuous Evaluation", "SDK, REST API, and CI/CD evals run through the same eval engine, and agent-to-agent handoffs get their own trust-boundary audit. Heuristic checks run first. Judge-tier escalation handles scores near a threshold."],
  ["Real-time Guardrails", "Policy rules check each response you send for PII, injection attempts, and ungrounded claims, and return a pass or block decision. Your code or pipeline enforces it."],
  ["Cost & Latency Optimization", "Deterministic heuristics run first, with no model call. Judge-tier reasoning only fires when a score lands near a threshold, so you don't pay for it on every call."],
];

const steps = [
  ["Connect your stack", "Call the REST API, use the TypeScript SDK, or run the quorel-verify CLI in CI. MCP tools are coming."],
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
        ["MCP tools", <><Coming /> Tools your agent or orchestrator calls to get a verdict before a response ships.</>, <Icon key="i" color="#78dce8"><circle cx="12" cy="12" r="9" /><path d="M12 3a9 9 0 0 1 0 18" /></Icon>],
        ["REST API", "Send evals and handoff audits straight to the API, authenticated with scoped API keys.", <Icon key="i" color="#78dce8"><path d="M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5a2 2 0 0 0 2 2h1M16 3h1a2 2 0 0 1 2 2v5a2 2 0 0 0 2 2 2 2 0 0 0-2 2v5a2 2 0 0 1-2 2h-1" /></Icon>],
        ["SDK & CLI", "A TypeScript client and the quorel-verify CLI call the same eval path as the REST API.", <Icon key="i" color="#78dce8"><polyline points="4 17 10 11 4 5" /><line x1="12" y1="19" x2="20" y2="19" /></Icon>],
        ["Heuristic fast path", "Deterministic checks run first, with no model call. Judge-tier reasoning is for scores that land near a policy threshold.", <Icon key="i" color="#78dce8"><path d="M13 2 3 14h7l-1 8 10-12h-7z" /></Icon>],
      ],
    },
    {
      label: "Evaluation mechanics",
      cards: [
        ["Real-time guardrails", "Prompt injection, PII (SSNs, card numbers, IBANs), toxicity, groundedness against your context, and lexical similarity, scored on every eval request you send, not sampled.", <Icon key="i" color="#ff6188"><path d="M12 9v4M12 17h.01M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0Z" /></Icon>],
        ["A2A trust boundaries", "Audit agent-to-agent handoffs. A claim that arrives without a resolvable source reference gets a block decision.", <Icon key="i" color="#ff6188"><rect x="3" y="11" width="18" height="10" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></Icon>],
        ["Custom thresholds", "Set thresholds and actions per policy, and choose the policy on each request.", <Icon key="i" color="#ff6188"><path d="M9 11l3 3 8-8" /><path d="M20 12v6a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h9" /></Icon>],
      ],
    },
    {
      label: "Analytics & observability",
      cards: [
        ["Dashboard", "Eval score trends, active alerts, and recent runs from your own eval traffic.", <Icon key="i" color="#a9dc76"><path d="M3 3v18h18" /><path d="M18 17V9M13 17V5M8 17v-3" /></Icon>],
        ["Failure alerts", <>Alerts on a failed run, flagged run, PII failure, mean score below 0.85, or agent-to-agent violation, sent to Slack or a webhook. Email alerts: <Coming /></>, <Icon key="i" color="#a9dc76"><path d="M12 22s8-4.5 8-11V5l-8-3-8 3v6c0 6.5 8 11 8 11Z" /></Icon>],
        ["Immutable audit trail", "Every gate decision logged append-only and hash-chained, tied to policy and timestamp.", <Icon key="i" color="#a9dc76"><path d="M9 12l2 2 4-4" /><circle cx="12" cy="12" r="9" /></Icon>],
      ],
    },
    {
      label: "Self-healing",
      wide: true,
      cards: [
        ["Fix suggestions", "When switched on, gated runs carry a suggested_fix: the pattern, how often it occurred in 7 days, what to try next.", <Icon key="i" color="#ffd866"><path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.2 1 2V17h6v-.3c0-.8.4-1.5 1-2A7 7 0 0 0 12 2Z" /></Icon>],
        ["PII auto-redaction", "Redact the exact flagged span, re-run only the PII check, keep the original for audit.", <Icon key="i" color="#ffd866"><path d="M4 7h16M4 12h10M4 17h16" /></Icon>],
        ["A2A reference restore", "Relink a lost source reference only when the claim already passed groundedness.", <Icon key="i" color="#ffd866"><path d="M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1" /><path d="M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1" /></Icon>],
        ["Healed status", "Healed is its own status, with an audit entry linked to the original gate event.", <Icon key="i" color="#ffd866"><path d="M20 6 9 17l-5-5" /></Icon>],
      ],
    },
    {
      label: "Teams, data & delivery",
      wide: true,
      cards: [
        ["Signed webhooks", "Alert webhooks are signed with HMAC-SHA256, so your receiver can verify they came from Quorel.", <Icon key="i" color="#ab9df2"><path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z" /></Icon>],
        ["Team invites & roles", "Invite teammates with a link and assign Admin, Engineer, Compliance, or Viewer roles.", <Icon key="i" color="#ab9df2"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8" /><circle cx="9" cy="7" r="4" /></Icon>],
        ["Per-tenant data isolation", "Postgres row-level security scopes every tenant's data to that tenant.", <Icon key="i" color="#ab9df2"><ellipse cx="12" cy="5" rx="8" ry="3" /><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" /></Icon>],
        ["Zero data retention", "A per-tenant option: prompt, response, and context text from eval runs isn't stored, and judge-tier escalation and PII healing are skipped. Claims sent to the handoff audit are still stored.", <Icon key="i" color="#ab9df2"><path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6M10 11v5M14 11v5" /></Icon>],
      ],
    },
    {
      label: "Workflow & surfaces",
      cards: [
        ["Eval runs", "Browse eval runs and open each one's scores and result.", <Icon key="i" color="#fc9867"><polygon points="6 4 20 12 6 20 6 4" /></Icon>],
        ["Policies", "Define the rules a request is gated against.", <Icon key="i" color="#fc9867"><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" /><path d="M14 3v6h6" /></Icon>],
        ["Reports & CSV export", "Reports on eval results, exportable to CSV.", <Icon key="i" color="#fc9867"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" /></Icon>],
        ["Alert rules", "Set the conditions that fire an alert.", <Icon key="i" color="#fc9867"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 0 1-3.4 0" /></Icon>],
        ["CI/CD deploy gates", "quorel-verify exits non-zero when a case is gated, so your pipeline can block the deploy.", <Icon key="i" color="#fc9867"><circle cx="6" cy="6" r="3" /><circle cx="6" cy="18" r="3" /><path d="M6 9v6M18 9a9 9 0 0 1-9 9" /><circle cx="18" cy="6" r="3" /></Icon>],
        ["Search", "Find runs, policies, and reports.", <Icon key="i" color="#fc9867"><circle cx="11" cy="11" r="7" /><path d="m21 21-4.3-4.3" /></Icon>],
      ],
    },
  ];

const upcoming = [
  "SSO",
  "Separate engineer and compliance views",
  "PDF audit reports (CSV export works today)",
  "Historical version comparison",
  "Policy-as-code with quorel.yml",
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
            <div className="eyebrow"><span className="dot" /> EARLY ACCESS · EVAL GATING · MCP TOOLS COMING</div>
            <h1 className="display">Stop finding out your agent hallucinated <span className="accent">from a support ticket.</span></h1>
            <p className="sub">Quorel checks the agent responses you send it for hallucination, prompt injection, and PII leaks, audits agent-to-agent handoffs, and returns a pass or block decision your code enforces before anything ships. Connect over REST, SDK, or CI/CD. Where self-healing is switched on, Quorel repairs only what it can prove.</p>
            <p className="mcp-line"><Coming /> MCP tools your agent or orchestrator calls to get a verdict before a response ships.</p>

            <WaitlistForm
              id="hero"
              micro="No spam. One email when your cohort opens. Unsubscribe anytime."
              successNote="We'll email you the moment your cohort opens, along with your early-access perks below."
            />

            <div className="trust-row">
              <div className="trust-stat"><strong>12% → 0%</strong> hallucination rate on a Fortune 500 contact-center AI platform</div>
              <div className="trust-caption">Built by the team that ran that eval pipeline in production at AWS. Same thesis, now a product.</div>
            </div>

            <div className="hero-visual">
              <div className="hv-window">
                <div className="hv-titlebar">
                  <div className="hv-dot" style={{ background: "#ff6188" }} />
                  <div className="hv-dot" style={{ background: "#ffd866" }} />
                  <div className="hv-dot" style={{ background: "#a9dc76" }} />
                  <span className="fname">Illustration: planned MCP flow</span>
                  <Coming />
                </div>
                <div className="hv-body">
                  <pre>
                    <span className="c">{"// before replying, the agent calls a tool over MCP"}</span>{"\n"}
                    <span className="k">tool_call</span>: <span className="s">&quot;check_groundedness&quot;</span>{"\n"}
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
              <div className="slabel">THE MCP-LED FIX <Coming /></div>
              <h3 className="display">One eval path your agent can call over MCP.</h3>
              <p>MCP tools are coming: your agent or orchestrator will call them to get a verdict before a response ships. Today the same checks are available over REST, SDK, and CLI, heuristics first and judge-tier reasoning only when a score lands near a threshold.</p>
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
            <p className="section-lead">Connect over REST, SDK, or CLI today. MCP tools are coming.</p>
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
              <p className="sub">Early access opens in small batches, starting with teams already running MCP-connected agents in regulated environments.</p>
              <div className="incentive-row">
                <div className="incentive-pill"><span className="inum">$100</span> in eval credits for everyone in the first cohort at launch</div>
                <div className="incentive-pill"><span className="inum">#1</span><span><Coming /> refer a team and move both of you up the list</span></div>
                <div className="incentive-pill"><span className="inum">1:1</span> onboarding call with the founding engineer, not a support queue</div>
              </div>
              <p className="plans-note">Planned pricing puts self-healing on paid plans: fix suggestions and PII redaction from Team, A2A reference restore from Business. Not part of Free.</p>
              <WaitlistForm
                id="cta"
                micro="No spam. One email when your cohort opens."
                successNote="We'll email you the moment your cohort opens, along with your early-access perks above."
              />
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="wrap">
          <div className="flinks">
          </div>
          <div className="fcopy">© 2026 Quorel · mleg.tech</div>
        </div>
      </footer>
    </>
  );
}
