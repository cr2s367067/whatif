export interface ValidationResult {
  valid: boolean;
  reason?: string;
  code?: string;
  wordCount: number;
}

const abbreviationPattern = /\b(?:mr|mrs|ms|dr|prof|sr|jr|st|vs|etc|e\.g|i\.e|u\.s|u\.k)\.$/i;

export function countWords(content: string): number {
  return content
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
}

export function looksLikeOneSentence(content: string): boolean {
  const normalized = content.trim();
  if (!normalized) return false;

  let sentenceEnds = 0;
  const tokens = normalized.split(/\s+/);
  for (const token of tokens) {
    if (/[.!?]+["')\]]*$/.test(token) && !abbreviationPattern.test(token.toLowerCase())) {
      sentenceEnds += 1;
    }
  }
  if (sentenceEnds > 1) return false;

  const bareSeparators = normalized.match(/[.!?]\s+[A-Z0-9]/g) ?? [];
  return bareSeparators.length <= 1;
}

export function validateStoryLine(content: string): ValidationResult {
  const trimmed = content.trim();
  const wordCount = countWords(trimmed);

  if (!trimmed) {
    return { valid: false, code: "empty_line", reason: "Write one short sentence before publishing.", wordCount };
  }

  if (!/[A-Za-z0-9]/.test(trimmed)) {
    return { valid: false, code: "punctuation_only", reason: "Use words, not only punctuation.", wordCount };
  }

  if (wordCount > 30) {
    return { valid: false, code: "too_many_words", reason: "Keep each line to 30 words or fewer.", wordCount };
  }

  if (!looksLikeOneSentence(trimmed)) {
    return { valid: false, code: "multiple_sentences", reason: "Add exactly one sentence at a time.", wordCount };
  }

  return { valid: true, wordCount };
}
