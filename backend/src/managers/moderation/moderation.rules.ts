import type { ModerationStatus, RiskLevel } from "../../../../shared/src/types";

const unsafeTerms = [
  "kill",
  "suicide",
  "terror",
  "hate",
  "slur",
  "dox",
  "explicit"
];

export interface ModerationDecision {
  riskLevel: RiskLevel;
  moderationStatus: ModerationStatus;
  publishable: boolean;
  reasons: string[];
}

export function detectSpam(content: string): boolean {
  const normalized = content.trim().toLowerCase();
  if (!normalized) return true;
  if (/(.)\1{7,}/.test(normalized)) return true;
  if (/https?:\/\//.test(normalized)) return true;
  const words = normalized.split(/\s+/);
  return words.length > 4 && new Set(words).size <= 2;
}

export function evaluateContentSafety(content: string): ModerationDecision {
  const lower = content.toLowerCase();
  const reasons: string[] = [];
  if (detectSpam(content)) reasons.push("spam");
  if (unsafeTerms.some((term) => lower.includes(term))) reasons.push("high_risk_term");

  if (reasons.includes("high_risk_term")) {
    return { riskLevel: "high", moderationStatus: "pending_review", publishable: false, reasons };
  }
  if (reasons.includes("spam")) {
    return { riskLevel: "medium", moderationStatus: "rejected", publishable: false, reasons };
  }
  return { riskLevel: "low", moderationStatus: "visible", publishable: true, reasons };
}
