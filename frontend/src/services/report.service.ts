import type { ReportDto, ReportRequest } from "../../../shared/src/types";
import { apiFetch } from "./http";

export const reportService = {
  report(input: ReportRequest) {
    return apiFetch<ReportDto>("/reports", {
      method: "POST",
      body: JSON.stringify(input)
    });
  }
};
