// The AI companion's look, shared by the server (saving) and the browser (drawing).

export const SKIN_TONES = [
  { id: "porcelain", label: "Porcelain", color: "#f7dcc9" },
  { id: "light", label: "Light", color: "#efc4a4" },
  { id: "tan", label: "Tan", color: "#dca277" },
  { id: "golden", label: "Golden brown", color: "#c3845a" },
  { id: "brown", label: "Brown", color: "#9d6441" },
  { id: "deep", label: "Deep brown", color: "#6f4229" },
] as const;

export const HAIR_COLORS = [
  { id: "black", label: "Black", color: "#1d1a22" },
  { id: "dark-brown", label: "Dark brown", color: "#3b2519" },
  { id: "brown", label: "Brown", color: "#6b4126" },
  { id: "auburn", label: "Auburn", color: "#8e3b22" },
  { id: "blonde", label: "Blonde", color: "#d6ae62" },
  { id: "navy", label: "Midnight blue", color: "#22325e" },
] as const;

export const HAIR_STYLES = [
  { id: "braids", label: "Long braids" },
  { id: "long", label: "Long and straight" },
  { id: "curls", label: "Long curls" },
  { id: "bun", label: "Top bun" },
  { id: "bob", label: "Bob" },
  { id: "afro", label: "Afro" },
  { id: "short-curls", label: "Short curls" },
  { id: "locs", label: "Locs" },
  { id: "fade", label: "Short fade" },
  { id: "swept", label: "Swept fringe" },
] as const;

export const OUTFITS = [
  { id: "blazer", label: "Blazer" },
  { id: "hoodie", label: "Hoodie" },
  { id: "sweater", label: "Sweater" },
  { id: "shirt", label: "Shirt" },
] as const;

export const OUTFIT_COLORS = [
  { id: "navy", label: "Navy", color: "#17284d" },
  { id: "ocean", label: "Ocean blue", color: "#1f5b9c" },
  { id: "icy", label: "Icy blue", color: "#b9d6ee" },
  { id: "cream", label: "Cream", color: "#efe4cf" },
  { id: "champagne", label: "Champagne", color: "#cdb07a" },
  { id: "charcoal", label: "Charcoal", color: "#33363d" },
] as const;

export const EXPRESSIONS = [
  "smiling", "laughing", "thinking", "curious", "surprised",
  "listening", "teaching", "celebrating", "encouraging", "serious", "winking",
] as const;
export type Expression = (typeof EXPRESSIONS)[number];

export type Companion = {
  v: 1;
  gender: "female" | "male";
  name: string;
  skin: string;
  hairStyle: string;
  hairColor: string;
  outfit: string;
  outfitColor: string;
  glasses: boolean;
  earrings: boolean;
  bow: boolean;
  photo?: string | null;
  usePhoto?: boolean;
};

export const PRESETS: { id: string; label: string; look: Companion }[] = [
  { id: "nia", label: "Nia", look: { v: 1, gender: "female", name: "Nia", skin: "golden", hairStyle: "braids", hairColor: "dark-brown", outfit: "blazer", outfitColor: "navy", glasses: false, earrings: true, bow: true } },
  { id: "theo", label: "Theo", look: { v: 1, gender: "male", name: "Theo", skin: "brown", hairStyle: "short-curls", hairColor: "black", outfit: "hoodie", outfitColor: "navy", glasses: false, earrings: false, bow: false } },
  { id: "amara", label: "Amara", look: { v: 1, gender: "female", name: "Amara", skin: "tan", hairStyle: "long", hairColor: "black", outfit: "sweater", outfitColor: "ocean", glasses: false, earrings: true, bow: false } },
  { id: "kai", label: "Kai", look: { v: 1, gender: "male", name: "Kai", skin: "golden", hairStyle: "afro", hairColor: "black", outfit: "blazer", outfitColor: "navy", glasses: true, earrings: false, bow: false } },
];

export const defaultCompanion = (gender?: string | null): Companion =>
  structuredClone(gender === "male" ? PRESETS[1].look : PRESETS[0].look);

const ids = (list: readonly { id: string }[]) => list.map((x) => x.id);

/** Keeps only known values, so a saved look can always be drawn. */
export function cleanCompanion(raw: unknown): Companion | null {
  if (!raw || typeof raw !== "object") return null;
  const r = raw as Record<string, unknown>;
  const pick = (v: unknown, list: string[], fallback: string) => (typeof v === "string" && list.includes(v) ? v : fallback);
  const gender = r.gender === "male" ? "male" : "female";
  const base = defaultCompanion(gender);
  const photo = typeof r.photo === "string" && /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(r.photo) && r.photo.length < 220_000 ? r.photo : null;
  return {
    v: 1,
    gender,
    name: typeof r.name === "string" && r.name.trim() ? r.name.trim().slice(0, 24) : base.name,
    skin: pick(r.skin, ids(SKIN_TONES), base.skin),
    hairStyle: pick(r.hairStyle, ids(HAIR_STYLES), base.hairStyle),
    hairColor: pick(r.hairColor, ids(HAIR_COLORS), base.hairColor),
    outfit: pick(r.outfit, ids(OUTFITS), base.outfit),
    outfitColor: pick(r.outfitColor, ids(OUTFIT_COLORS), base.outfitColor),
    glasses: r.glasses === true,
    earrings: r.earrings === true,
    bow: r.bow === true,
    photo,
    usePhoto: !!photo && r.usePhoto === true,
  };
}

/** What the companion says when something happens. */
export const REACTIONS: Record<string, { expression: Expression; lines: string[] }> = {
  "task-done": { expression: "laughing", lines: ["Look at you! Another win!", "Done and dusted. Nice work!", "That's one more promise kept."] },
  "habit-done": { expression: "encouraging", lines: ["Small steps, every day. Love it.", "Your habit streak thanks you!"] },
  missed: { expression: "encouraging", lines: ["Let's figure out what happened and get back on track."] },
  "quiz-done": { expression: "teaching", lines: ["Great work! Let's see what you've learned."] },
  achievement: { expression: "celebrating", lines: ["I'm proud of your progress!", "A perfect score! You're on fire!"] },
  "all-done": { expression: "celebrating", lines: ["Everything for today is done. I'm proud of your progress!"] },
  saved: { expression: "smiling", lines: ["Saved! I like this look."] },
};
