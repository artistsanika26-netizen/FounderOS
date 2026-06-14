import type { AgentResultMap, FounderResults } from "@/lib/types";

const stopwords = new Set([
  "a",
  "an",
  "and",
  "app",
  "for",
  "from",
  "in",
  "of",
  "on",
  "system",
  "that",
  "the",
  "to",
  "with"
]);

export function deriveStartupName(idea: string) {
  const words = idea
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((word) => word.length > 2 && !stopwords.has(word));

  const name = words
    .slice(0, 2)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

  return name || "Untitled Venture";
}

export function validationStatus(results: FounderResults) {
  if (!results.analyst) return "Discovery";
  if (results.analyst.opportunityScore >= 75) return "Validated";
  if (results.analyst.opportunityScore >= 50) return "Promising";
  return "Needs sharper validation";
}

export function readinessScore(results: FounderResults) {
  let score = 12;
  if (results.analyst) score += Math.round(results.analyst.opportunityScore * 0.35);
  if (results.architect) score += 28;
  if (results.builder) score += 25;
  return Math.min(score, 100);
}

export function serializeResult(result: AgentResultMap[keyof AgentResultMap]) {
  return JSON.stringify(result, null, 2);
}
