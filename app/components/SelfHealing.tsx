const guarantees = [
  "Healed is its own status, never folded into Passed.",
  "The original gate event stays in the audit log, linked to the healing entry.",
  "A healed handoff still records verification_mode: blind_faith.",
  "Off by default per tenant. A2A healing runs in shadow mode first.",
];

const Window = ({ name, children }: { name: string; children: React.ReactNode }) => (
  <div className="hv-window heal-window">
    <div className="hv-titlebar">
      <div className="hv-dot" style={{ background: "#ff6188" }} />
      <div className="hv-dot" style={{ background: "#ffd866" }} />
      <div className="hv-dot" style={{ background: "#a9dc76" }} />
      <span className="fname">{name}</span>
    </div>
    <div className="hv-body">{children}</div>
  </div>
);

export function SelfHealing() {
  return (
    <section>
      <div className="wrap">
        <div className="section-eyebrow">SELF-HEALING, WITH RECEIPTS</div>
        <h2 className="section-title display">Heal only what Quorel can prove. Gate everything else.</h2>
        <p className="section-lead">Quorel never guesses its way to a pass. Every heal rests on a verification it already holds, or on the exact span it already flagged, and every heal leaves its own audit entry.</p>

        <div className="heal-grid">
          <div className="heal-card">
            <div className="heal-label">FIX SUGGESTIONS</div>
            <h3 className="display">Know why it keeps failing</h3>
            <p>With fix suggestions switched on, a gated run carries a <code>suggested_fix</code>: the failing pattern, how many times that agent has hit it in the last 7 days, and what to try next. Quorel suggests. It never changes your code.</p>
            <Window name="eval response (excerpt)">
              <pre>
<span className="k">status</span>: <span className="s">&quot;gated&quot;</span>{"\n"}
<span className="k">suggested_fix</span>: {"{"}{"\n"}
{"  "}<span className="k">pattern</span>: <span className="s">&quot;&lt;recurring failure&gt;&quot;</span>,{"\n"}
{"  "}<span className="k">occurrences_7d</span>: <span className="n">&lt;n&gt;</span>,{"\n"}
{"  "}<span className="k">summary</span>: <span className="s">&quot;&lt;summary&gt;&quot;</span>,{"\n"}
{"  "}<span className="k">suggestion</span>: <span className="s">&quot;&lt;suggestion&gt;&quot;</span>{"\n"}
{"}"}
              </pre>
            </Window>
          </div>

          <div className="heal-card">
            <div className="heal-label">PII AUTO-REDACTION</div>
            <h3 className="display">Redact the span, re-check</h3>
            <p>If PII is the only thing blocking a run, Quorel redacts the exact flagged span and re-runs only the PII check. Pass, and the run is Healed and returns the redacted text for your code to ship. Fail, and the block decision stands. The original output is kept for audit. Not available with zero data retention.</p>
            <Window name="pii heal">
              <pre>
<span className="c">{"// gated on pii only:"}</span>{"\n"}
<span className="c">{"// redact, re-run pii check"}</span>{"\n"}
<span className="k">status</span>: <span className="s">&quot;healed&quot;</span>{"\n"}
<span className="k">healing</span>: {"{"}{"\n"}
{"  "}<span className="k">redacted_response</span>:{"\n"}
{"    "}<span className="s">&quot;… [REDACTED] …&quot;</span>{"\n"}
{"}"}
              </pre>
            </Window>
          </div>

          <div className="heal-card">
            <div className="heal-label">A2A REFERENCE RESTORE</div>
            <h3 className="display">Restore only what Quorel already verified</h3>
            <p>If a handoff lost its source reference but the same agent&apos;s exact claim passed groundedness in the last 24 hours, Quorel restores the link to that prior eval. No prior eval means no heal. A fabricated claim is never healed, and no model call is made to decide.</p>
            <Window name="a2a heal">
              <pre>
<span className="c">{"// no source reference, but the"}</span>{"\n"}
<span className="c">{"// claim passed groundedness"}</span>{"\n"}
<span className="k">status</span>: <span className="s">&quot;healed&quot;</span>{"\n"}
<span className="k">restored_from</span>: <span className="s">&quot;&lt;prior eval&gt;&quot;</span>{"\n"}
<span className="k">verification_mode</span>: <span className="s">&quot;blind_faith&quot;</span>
              </pre>
            </Window>
          </div>
        </div>

        <ul className="heal-guarantees">
          {guarantees.map((g) => (
            <li key={g}><span className="gmark" aria-hidden="true">✓</span>{g}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
