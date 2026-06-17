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
    <main className="page stack">
      <div>
        <h1>Moderation</h1>
        <p className="muted">{highRiskReports(reports).length} high-risk reports need fast review.</p>
      </div>
      {error ? <p className="error">{error}</p> : null}
      <section className="stack">
        {visibleReports.length === 0 ? <p className="muted">No open reports.</p> : null}
        {visibleReports.map((report) => (
          <article className="panel stack" key={report.id}>
            <strong>{report.reason}</strong>
            <span className="muted">
              {report.targetType} {report.targetId} - {report.riskLevel}
            </span>
            <div className="row">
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
