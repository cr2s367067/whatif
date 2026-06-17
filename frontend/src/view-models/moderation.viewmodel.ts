import type { ReportDto } from "../../../shared/src/types";

export function openReports(reports: ReportDto[]) {
  return reports.filter((report) => report.status !== "resolved");
}

export function highRiskReports(reports: ReportDto[]) {
  return reports.filter((report) => report.riskLevel === "high");
}
