import Image from "next/image";

const runtimeFacts = [
  {
    state: "Assigned",
    detail: "Billing resolution agent",
    evidence: "owner_policy / 09:41:02Z",
    tone: "assigned",
  },
  {
    state: "Loaded",
    detail: "Runtime acknowledged v1.4.0",
    evidence: "agent_runtime / 09:41:08Z",
    tone: "loaded",
  },
  {
    state: "Invoked",
    detail: "Step 04 · compile evidence pack",
    evidence: "trace_7f3a / 09:43:17Z",
    tone: "invoked",
  },
  {
    state: "Succeeded",
    detail: "Guardrails passed · response delivered",
    evidence: "receipt_218c / 09:43:21Z",
    tone: "succeeded",
  },
  {
    state: "Unknown",
    detail: "Downstream refund confirmation",
    evidence: "No connected evidence source",
    tone: "unknown",
  },
];

const metadata = [
  ["ID", "cap.travel.chargeback.evidence"],
  ["Version", "v1.4.0"],
  ["Provenance", "Support Ops / 14 reviewed runs"],
  ["Freshness", "Updated 02 Aug 2026"],
  ["Receipt", "receipt_218c.a91d"],
];

export function OwnerConsole() {
  return (
    <section
      className="owner-console-section"
      id="owner-console"
      aria-label="Owner Console"
      data-theme="dark-operational"
    >
      <div className="console-intro page-shell">
        <p className="eyebrow eyebrow--dark">
          <span>03</span> Proofline / Owner Console
        </p>
        <div className="console-intro-copy">
          <h2>Know what happened. Know what didn’t.</h2>
          <p>
            Assignment is intent. Runtime evidence is proof. Skillonomia keeps the
            distinction legible all the way to the outcome.
          </p>
        </div>
      </div>

      <div className="console-frame page-shell">
        <div className="console-topbar">
          <div className="console-wordmark">
            <Image
              className="console-wordmark-image"
              src="/brand/skillonomia-wordmark.svg"
              alt="Skillonomia"
              width={2208}
              height={268}
              unoptimized
            />
            <span className="console-product">OWNER CONSOLE</span>
          </div>
          <div className="console-actions">
            <div className="illustrative-badge">
              <span aria-hidden="true" /> Illustrative operational data
            </div>
            <span className="console-system-state">
              <span aria-hidden="true" /> All systems operational
            </span>
            <button className="console-capture" type="button">+ Capture</button>
          </div>
        </div>

        <div className="console-layout">
          <aside className="console-sidebar" aria-label="Console navigation">
            <p>Workspace</p>
            <nav>
              <a href="#capability-record">Fleet <span>08</span></a>
              <a href="#capability-record" aria-current="page">Capabilities <span>01</span></a>
              <a href="#proofline">Assignments <span>14</span></a>
              <a href="#proofline">Inbox <span>03</span></a>
              <a href="#outcome-summary">Outcomes <span>08</span></a>
              <a href="#outcome-summary">Receipts <span>22</span></a>
            </nav>
            <div className="sidebar-owner">
              <span>OW</span>
              <div>
                <strong>Owner workspace</strong>
                <small>support-ops</small>
              </div>
            </div>
          </aside>

          <div className="console-main" id="capability-record">
            <div className="console-heading-row">
              <div>
                <p className="console-kicker">CAPABILITY RECORD / VERIFIED</p>
                <h3>Chargeback evidence pack</h3>
              </div>
              <span className="verified-state"><span aria-hidden="true" /> Verified</span>
            </div>

            <dl className="metadata-strip">
              {metadata.map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>

            <div className="proof-area" id="proofline">
              <div className="proof-heading">
                <div>
                  <p className="console-kicker">PROOFLINE / RUN 000184</p>
                  <h4>Runtime facts</h4>
                </div>
                <p>Assigned ≠ loaded ≠ invoked ≠ succeeded.</p>
              </div>

              <ol className="runtime-facts">
                {runtimeFacts.map((fact, index) => (
                  <li className={`runtime-fact runtime-fact--${fact.tone}`} key={fact.state}>
                    <div className="proof-node" aria-hidden="true">
                      <span>{String(index + 1).padStart(2, "0")}</span>
                    </div>
                    <div className="fact-state">
                      <span className="state-signal" aria-hidden="true" />
                      <strong>{fact.state}</strong>
                    </div>
                    <p>{fact.detail}</p>
                    <code>{fact.evidence}</code>
                  </li>
                ))}
              </ol>
            </div>

            <div className="outcome-card" id="outcome-summary">
              <div>
                <p className="console-kicker">HUMAN-READABLE OUTCOME SUMMARY</p>
                <h4>The evidence pack was produced and delivered within policy.</h4>
              </div>
              <p>
                The capability was assigned, loaded, invoked, and completed successfully.
                Refund confirmation remains unknown because the downstream payment system
                is not connected to this receipt.
              </p>
            </div>
          </div>
        </div>
      </div>

      <footer className="site-footer page-shell">
        <p>Skillonomia / Capabilities that carry their evidence.</p>
        <a href="#top">Back to atlas <span aria-hidden="true">↑</span></a>
      </footer>
    </section>
  );
}
