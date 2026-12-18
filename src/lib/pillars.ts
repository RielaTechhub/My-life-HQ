export const PILLARS = [
  { id: "spiritual", name: "Spiritual", color: "#7c5cbf", purpose: "Deepen relationship with God and practise faith consistently." },
  { id: "intellectual", name: "Intellectual", color: "#2f6fb0", purpose: "Become more informed, curious and capable of independent thought." },
  { id: "physical", name: "Health & wellness", color: "#2e8b57", purpose: "Build sustainable habits that support wellbeing." },
  { id: "professional", name: "Professional", color: "#c27c0e", purpose: "Strengthen skills, confidence and career opportunities." },
  { id: "financial", name: "Financial", color: "#0f8a8a", purpose: "Improve financial awareness and build healthier money habits." },
  { id: "personal", name: "Personal", color: "#c2410c", purpose: "Grow in discipline, character, relationships and self-awareness." },
] as const;

export type PillarId = (typeof PILLARS)[number]["id"];

export function pillar(id: string | null | undefined) {
  return PILLARS.find((p) => p.id === id);
}

export const HORIZONS = ["long-term", "annual", "quarterly", "monthly", "weekly", "daily"] as const;

export const THOUGHT_CATEGORIES = [
  "unsorted",
  "business idea",
  "personal reflection",
  "question",
  "learning topic",
  "problem",
  "decision",
  "creative idea",
  "plan",
] as const;
