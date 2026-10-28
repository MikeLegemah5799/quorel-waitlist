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
            <p>When the same agent is gated repeatedly on the same vector, the gate decision carries a <code>suggested_fix</code>: the pattern, how many times it recurred this week, and what to try next. Quorel suggests. It never changes your code.</p>
            <Window name="gate decision">
              <pre>
<span className="k">decision</span>: <span className="s">&quot;gated&quot;</span>{"\n"}
<span className="k">suggested_fix</span>: {"{"}{"\n"}
{"  "}<span className="k">pattern</span>: <span className="s">&quot;&lt;recurring failure&gt;&quot;</span>,{"\n"}
{"  "}<span className="k">recurred_this_week</span>: <span className="n">&lt;n&gt;</span>,{"\n"}
{"  "}<span className="k">try_next</span>: <span className="s">&quot;&lt;suggestion&gt;&quot;</span>{"\n"}
{"}"}
              </pre>
            </Window>
          </div>

          <div className="heal-card">
            <div className="heal-label">PII AUTO-REDACTION</div>
            <h3 className="display">Redact the span, re-check, ship</h3>
            <p>If PII is the only thing blocking a run, Quorel redacts the exact flagged span and re-runs only the PII check. Pass, and the run is Healed with the redacted text. Fail, and the hard gate stands. The original output is kept for audit.</p>
            <Window name="pii heal">
              <pre>
<span className="c">{"// before"}</span>{"\n"}
<span className="k">status</span>: <span className="s">&quot;gated&quot;</span>, <span className="k">span</span>: <span className="s">&quot;&lt;flagged PII&gt;&quot;</span>{"\n"}
<span className="c">{"// re-run pii check only"}</span>{"\n"}
<span className="k">status</span>: <span className="s">&quot;healed&quot;</span>{"\n"}
<span className="k">output</span>: <span className="s">&quot;… [REDACTED] …&quot;</span>{"\n"}
<span className="k">original</span>: <span className="s">&quot;kept for audit&quot;</span>
              </pre>
            </Window>
          </div>

          <div className="heal-card">
            <div className="heal-label">A2A REFERENCE RESTORE</div>
            <h3 className="display">Restore only what Quorel already verified</h3>
            <p>If a handoff lost its source reference but the exact claim passed groundedness earlier, Quorel restores the link to that prior eval. No prior eval means no heal. A fabricated claim is never healed, and no model call is made to decide.</p>
            <Window name="a2a heal">
              <pre>
<span className="c">{"// before"}</span>{"\n"}
<span className="k">status</span>: <span className="s">&quot;gated&quot;</span>, <span className="k">source_ref</span>: <span className="n">null</span>{"\n"}
<span className="c">{"// claim passed groundedness earlier"}</span>{"\n"}
<span className="k">status</span>: <span className="s">&quot;healed&quot;</span>{"\n"}
<span className="k">source_ref</span>: <span className="s">&quot;&lt;prior eval&gt;&quot;</span>{"\n"}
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
