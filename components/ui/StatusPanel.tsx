import { Pill } from "./Pill";

export function StatusPanel() {
  return (
    <div className="eng-status-panel">
      <div className="eng-status-head">
        <div className="eng-status-title">infra-status.yaml</div>
        <div style={{ display: "flex", gap: 6 }}>
          <span style={{ width: 9, height: 9, borderRadius: "50%", background: "#f87171" }} />
          <span style={{ width: 9, height: 9, borderRadius: "50%", background: "#fbbf24" }} />
          <span style={{ width: 9, height: 9, borderRadius: "50%", background: "#34d399" }} />
        </div>
      </div>
      <div className="eng-status-body">
        <div className="eng-status-row">
          <span className="k">Platform status</span>
          <span className="v">
            <Pill tone="good">real Next.js build</Pill>
          </span>
        </div>
        <div className="eng-status-row">
          <span className="k">Data source</span>
          <span className="v eng-mono">mock services (swap-ready)</span>
        </div>
        <div className="eng-status-row">
          <span className="k">Deployment</span>
          <span className="v eng-mono">S3 + CloudFront</span>
        </div>
      </div>
      <div className="eng-status-foot">$ services: jenkins, nexus, github, youtube — all mocked</div>
    </div>
  );
}
