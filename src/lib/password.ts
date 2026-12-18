import { randomBytes, scryptSync, timingSafeEqual } from "node:crypto";

export function hashPassword(password: string) {
  const salt = randomBytes(16).toString("hex");
  const hash = scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${hash}`;
}

function safeEqual(a: Buffer, b: Buffer) {
  return a.length === b.length && timingSafeEqual(a, b);
}

/** Checks a password against a stored hash; the original owner (no hash yet) falls back to OWNER_PASSWORD. */
export function checkUserPassword(password: string, user: { id: number; password_hash: string | null }) {
  if (user.password_hash) {
    const [salt, hash] = user.password_hash.split(":");
    return safeEqual(scryptSync(password, salt, 64), Buffer.from(hash, "hex"));
  }
  const envPw = process.env.OWNER_PASSWORD;
  if (user.id !== 1 || !envPw) return false;
  return safeEqual(Buffer.from(password), Buffer.from(envPw));
}

export function randomPassword() {
  const words = randomBytes(9).toString("base64").replace(/[^a-zA-Z0-9]/g, "").slice(0, 12);
  return words.padEnd(12, "7");
}
