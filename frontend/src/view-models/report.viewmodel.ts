export interface ReportViewModel {
  open: boolean;
  reason: string;
  targetId?: string;
  error?: string;
}

export function createReportViewModel(): ReportViewModel {
  return { open: false, reason: "" };
}

export function validateReportReason(reason: string): string | undefined {
  return reason.trim() ? undefined : "Choose or write a reason.";
}
