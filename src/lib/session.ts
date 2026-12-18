import { SignJWT, jwtVerify } from "jose";

export const SESSION_COOKIE = "lhq_session";
export const TZ_COOKIE = "lhq_tz";
const MAX_AGE_DAYS = 30;

function key() {
  const secret = process.env.SESSION_SECRET;
  if (!secret || secret.length < 16) throw new Error("SESSION_SECRET is not set");
  return new TextEncoder().encode(secret);
}

export async function createSessionToken(userId: number) {
  return new SignJWT({ uid: userId })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${MAX_AGE_DAYS}d`)
    .sign(key());
}

/** The signed-in user's id, or null. */
export async function sessionUserId(token: string | undefined) {
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, key());
    return typeof payload.uid === "number" ? payload.uid : null;
  } catch {
    return null;
  }
}

export async function verifySessionToken(token: string | undefined) {
  return (await sessionUserId(token)) !== null;
}

export const sessionMaxAge = MAX_AGE_DAYS * 24 * 60 * 60;
