import { useEffect, useState } from "react";
import type { ReportDto } from "../../../shared/src/types";
import { moderationService } from "../services/moderation.service";
import { highRiskReports, openReports } from "../view-models/moderation.viewmodel";

export function ModerationDashboardPage() {
  const [reports, setReports] = useState<ReportDto[]>([]);
  const [error, setError] = useState<string>();

  async function loadReports() {
    const result = await moderationService.listReports();
    setReports(result.reports);
  }

  useEffect(() => {
    void loadReports().catch((err) => setError(err instanceof Error ? err.message : "Could not load reports."));
  }, []);

  async function resolve(report: ReportDto, actionType: "hide" | "unhide" | "resolve" | "reject") {
    await moderationService.recordAction({
      reportId: report.id,
      targetType: report.targetType,
      targetId: report.targetId,
      actionType,
      reason: `Moderator selected ${actionType}`
    });
    await loadReports();
  }

  const visibleReports = openReports(reports);
  return (
    <main className="page moderation-page stack">
      <div className="page-title-row">
        <div>
          <p className="eyebrow">Safety workspace</p>
          <h1>Moderation</h1>
        </div>
        <span className="story-count">{highRiskReports(reports).length} high risk</span>
      </div>
      <p className="muted">Review reports, hide risky content, and keep public story chains playable.</p>
      {error ? <p className="error">{error}</p> : null}
      <section className="moderation-summary" aria-label="Moderation summary">
        <div className="summary-card">
          <span>Open reports</span>
          <strong>{visibleReports.length}</strong>
        </div>
        <div className="summary-card">
          <span>High risk</span>
          <strong>{highRiskReports(reports).length}</strong>
        </div>
        <div className="summary-card">
          <span>Total reviewed</span>
          <strong>{reports.length}</strong>
        </div>
      </section>
      <section className="report-list stack" aria-label="Open reports">
        {visibleReports.length === 0 ? <p className="empty-state">No open reports.</p> : null}
        {visibleReports.map((report) => (
          <article className="panel report-card" key={report.id}>
            <div className="report-main">
              <strong>{report.reason}</strong>
              <span className="muted">
                {report.targetType} {report.targetId}
              </span>
            </div>
            <span className={`risk-pill risk-${report.riskLevel}`}>{report.riskLevel}</span>
            <div className="row report-actions">
              <button onClick={() => resolve(report, "hide")}>Hide</button>
              <button onClick={() => resolve(report, "unhide")}>Unhide</button>
              <button className="primary" onClick={() => resolve(report, "resolve")}>
                Resolve
              </button>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}
