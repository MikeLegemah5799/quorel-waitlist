import { Compliance } from "./components/Compliance";
import { Industries } from "./components/Industries";
import { Mark } from "./components/Mark";
import { SelfHealing } from "./components/SelfHealing";
import { WaitlistForm } from "./components/WaitlistForm";

const pains = [
  ["01", "Evals run post-deploy", "Most eval tooling watches production traffic after the fact. By the time a dashboard flags a bad response, a real user already saw it."],
  ["02", "No real-time context", "Generic evaluators don't see what your MCP server actually exposes, so they can't tell a legitimate tool call from a prompt-injected one."],
  ["03", "Handoffs have no audit trail", "When one agent hands work to another, most teams have no record of what was claimed or whether it was checked."],
  ["04", "PII leaks look like normal output", "A leaked SSN or account number reads the same as any other sentence to a log parser."],
];

const pillars = [
  ["Continuous Evaluation", "Every entry point, SDK, API, CI/CD pipeline, or agent to agent handoff, runs through the same eval engine. Heuristic checks catch the obvious. Judge tier escalation catches what needs real reasoning."],
  ["Real-time Guardrails", "Policy rules gate every deploy. PII, injection attempts, and ungrounded claims get caught and flagged or blocked, before they reach a customer or an auditor."],
  ["Cost & Latency Optimization", "Deterministic heuristics run first and resolve most checks in milliseconds. Judge tier reasoning only fires when a response actually needs it, so you get rigor without paying for it on every call."],
];

const steps = [
  ["Connect your MCP server", "Point Quorel at your existing server, or use our SDK or CI/CD action if you're not MCP-first yet."],
  ["Agents run as normal", "Every tool call and response routes through the same shared eval path, invisibly, before it executes."],
  ["Get a verdict in real time", "Pass, fail, or escalate, with the reasoning behind it. Gate a build, block a call, or just watch the trend."],
];

const Icon = ({ color, children }: { color: string; children: React.ReactNode }) => (
  <div className="ficon">
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" aria-hidden="true">{children}</svg>
  </div>
);

const groups: {
  label: string;
  wide?: boolean;
  cards: (string | React.ReactNode)[][];
}[] = [
  {
    label: "Developer experience & integration",
    cards: [
      ["Native MCP compliance", "Wire in as a tool-call middleware, not a bolted-on wrapper. Your MCP server's existing tool schema just works.", <Icon key="i" color="#78dce8"><circle cx="12" cy="12" r="9" /><path d="M12 3a9 9 0 0 1 0 18" /></Icon>],
      ["CLI & SDK, not just MCP", "Not MCP-first yet? The same eval path is reachable from a plain SDK call or a CI/CD action.", <Icon key="i" color="#78dce8"><polyline points="4 17 10 11 4 5" /><line x1="12" y1="19" x2="20" y2="19" /></Icon>],
      ["Millisecond fast path", "Heuristic checks resolve in milliseconds. Judge-tier reasoning only runs when a call is genuinely ambiguous.", <Icon key="i" color="#78dce8"><path d="M13 2 3 14h7l-1 8 10-12h-7z" /></Icon>],
    ],
  },
  {
    label: "Evaluation mechanics",
    cards: [
      ["Real-time guardrails", "Prompt injection, PII leakage, toxicity, groundedness, and semantic similarity, checked on every tool call, not sampled.", <Icon key="i" color="#ff6188"><path d="M12 9v4M12 17h.01M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0Z" /></Icon>],
      ["A2A trust boundaries", "Catches the failure mode generic evaluators miss entirely: one agent acting on another's claim without verifying it.", <Icon key="i" color="#ff6188"><rect x="3" y="11" width="18" height="10" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></Icon>],
      ["Custom benchmarks", "Define your own pass/fail thresholds per policy, per agent, per environment. Nothing generic-by-default.", <Icon key="i" color="#ff6188"><path d="M9 11l3 3 8-8" /><path d="M20 12v6a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h9" /></Icon>],
    ],
  },
  {
    label: "Analytics & observability",
    cards: [
      ["Live dashboard", "Eval score trends, active alerts, and recent runs, updated in real time as your agents actually operate.", <Icon key="i" color="#a9dc76"><path d="M3 3v18h18" /><path d="M18 17V9M13 17V5M8 17v-3" /></Icon>],
      ["Drift alerts", "Get told the moment a score trend breaks its baseline, routed to Slack, email, or a webhook.", <Icon key="i" color="#a9dc76"><path d="M12 22s8-4.5 8-11V5l-8-3-8 3v6c0 6.5 8 11 8 11Z" /></Icon>],
      ["Immutable audit trail", "Every gate decision logged append-only and hash-chained, tied to model version, policy, and timestamp. The record an auditor actually accepts.", <Icon key="i" color="#a9dc76"><path d="M9 12l2 2 4-4" /><circle cx="12" cy="12" r="9" /></Icon>],
    ],
  },
  {
    label: "Self-healing",
    wide: true,
    cards: [
      ["Fix suggestions", "Repeat gates carry a suggested_fix: the pattern, how often it recurred, what to try next.", <Icon key="i" color="#ffd866"><path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.2 1 2V17h6v-.3c0-.8.4-1.5 1-2A7 7 0 0 0 12 2Z" /></Icon>],
      ["PII auto-redaction", "Redact the exact flagged span, re-run only the PII check, keep the original for audit.", <Icon key="i" color="#ffd866"><path d="M4 7h16M4 12h10M4 17h16" /></Icon>],
      ["A2A reference restore", "Relink a lost source reference only when the claim already passed groundedness.", <Icon key="i" color="#ffd866"><path d="M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1" /><path d="M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1" /></Icon>],
      ["Healed status", "Healed is its own status, with an audit entry linked to the original gate event.", <Icon key="i" color="#ffd866"><path d="M20 6 9 17l-5-5" /></Icon>],
    ],
  },
  {
    label: "Workflow & surfaces",
    cards: [
      ["Live eval runs", "Watch eval runs as your agents operate.", <Icon key="i" color="#fc9867"><polygon points="6 4 20 12 6 20 6 4" /></Icon>],
      ["Policies", "Define the rules each agent and environment is gated against.", <Icon key="i" color="#fc9867"><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" /><path d="M14 3v6h6" /></Icon>],
      ["Reports & CSV export", "Reports on eval results, exportable to CSV.", <Icon key="i" color="#fc9867"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" /></Icon>],
      ["Alert rules", "Set the conditions that fire an alert.", <Icon key="i" color="#fc9867"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 0 1-3.4 0" /></Icon>],
      ["CI/CD deploy gates", "Block a deploy when an eval fails.", <Icon key="i" color="#fc9867"><circle cx="6" cy="6" r="3" /><circle cx="6" cy="18" r="3" /><path d="M6 9v6M18 9a9 9 0 0 1-9 9" /><circle cx="18" cy="6" r="3" /></Icon>],
      ["Search", "Find runs, handoffs, and gate decisions.", <Icon key="i" color="#fc9867"><circle cx="11" cy="11" r="7" /><path d="m21 21-4.3-4.3" /></Icon>],
    ],
  },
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
            <div className="eyebrow"><span className="dot" /> EARLY ACCESS · MCP-NATIVE EVAL GATING</div>
            <h1 className="display">Stop finding out your agent hallucinated <span className="accent">from a support ticket.</span></h1>
            <p className="sub">Quorel plugs into your MCP server, SDK, or CI/CD pipeline and grades every agent response for hallucination, prompt injection, PII leaks, and unverified handoffs, before it ships. Not after your customer notices. Quorel also self-heals what it can prove (PII spans, verified references) and gates the rest.</p>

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
                  <span className="fname">MCP tool call → Quorel eval path</span>
                </div>
                <div className="hv-body">
                  <pre>
<span className="c">{"// agent calls a tool over MCP"}</span>{"\n"}
<span className="k">tool_call</span>: <span className="s">&quot;underwriting.approve_claim&quot;</span>{"\n"}
<span className="k">args</span>: {"{ claim_id: "}<span className="s">&quot;CL-88213&quot;</span>{", approved: "}<span className="n">true</span>{" }"}
                  </pre>
                  <div className="hv-arrow-block">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M12 5v14M19 12l-7 7-7-7" /></svg>
                    <span>routed through the shared Quorel eval path before execution</span>
                  </div>
                  <div className="hv-verdict">
                    <div className="vlabel">✕ GATED — reference_retention 0.0</div>
                    <div className="vsub">Underwriting claim approved without a retained source reference from Claims Triage. Blind-faith handoff blocked before the tool call executed.</div>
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
              <div className="slabel">THE MCP-NATIVE FIX</div>
              <h3 className="display">One eval path, wired directly into your MCP server.</h3>
              <p>Quorel sits inside the protocol your agents already speak. Every tool call and response is graded in real time, heuristically first, escalating to judge-tier reasoning only when a call actually needs it, so gating adds milliseconds, not seconds.</p>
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
            <p className="section-lead">If you already have an MCP server, you&apos;re most of the way there.</p>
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
            <p className="section-lead">Every early-access cohort gets the full platform, not a limited preview.</p>
            {groups.map((g) => (
              <div className="feat-group" key={g.label}>
                <div className="feat-group-label">{g.label}</div>
                <div className={g.wide ? "feat-bento feat-bento-wide" : "feat-bento"}>
                  {g.cards.map(([t, b, icon]) => (
                    <div className="feat-card" key={t as string}>
                      {icon}
                      <h4 className="display">{t}</h4>
                      <p>{b as string}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <Compliance />

        <section className="final-cta">
          <div className="wrap">
            <div className="panel">
              <h2 className="display">Be in the first cohort.</h2>
              <p className="sub">Early access opens in small batches, starting with teams already running MCP-connected agents in regulated environments.</p>
              <div className="incentive-row">
                <div className="incentive-pill"><span className="inum">$100</span> in eval credits for everyone in the first cohort at launch</div>
                <div className="incentive-pill"><span className="inum">#1</span> refer a team and move both of you up the list</div>
                <div className="incentive-pill"><span className="inum">1:1</span> onboarding call with the founding engineer, not a support queue</div>
              </div>
              <p className="plans-note">Self-healing is included on paid plans: fix suggestions and PII redaction from Team, A2A reference restore from Business. Not part of Free.</p>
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
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
            <a href="mailto:security@quorel.dev">security@quorel.dev</a>
          </div>
          <div className="fcopy">© 2026 Quorel · mleg.tech</div>
        </div>
      </footer>
    </>
  );
}
