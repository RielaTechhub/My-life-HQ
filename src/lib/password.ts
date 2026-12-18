import { randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
import { getSetting } from "./db";

export function hashPassword(password: string) {
  const salt = randomBytes(16).toString("hex");
  const hash = scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${hash}`;
}

function safeEqual(a: Buffer, b: Buffer) {
  return a.length === b.length && timingSafeEqual(a, b);
}

export async function checkPassword(password: string) {
  const stored = await getSetting<string | null>("password_hash", null);
  if (stored) {
    const [salt, hash] = stored.split(":");
    return safeEqual(scryptSync(password, salt, 64), Buffer.from(hash, "hex"));
  }
  const envPw = process.env.OWNER_PASSWORD;
  if (!envPw) return false;
  return safeEqual(Buffer.from(password), Buffer.from(envPw));
}
