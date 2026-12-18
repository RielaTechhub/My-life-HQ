import { cookies } from "next/headers";
import { TZ_COOKIE } from "./session";

export async function getTimeZone() {
  const tz = (await cookies()).get(TZ_COOKIE)?.value;
  try {
    if (tz) {
      new Intl.DateTimeFormat("en-GB", { timeZone: tz });
      return tz;
    }
  } catch {}
  return "UTC";
}

/** Today's date (YYYY-MM-DD) in the owner's time zone. */
export async function today() {
  const tz = await getTimeZone();
  return new Intl.DateTimeFormat("en-CA", { timeZone: tz }).format(new Date());
}

export function addDays(day: string, n: number) {
  const d = new Date(`${day}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}

export function prettyDate(day: string | null | undefined) {
  if (!day) return "";
  const d = new Date(`${day}T00:00:00Z`);
  return d.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" });
}

export async function greeting() {
  const tz = await getTimeZone();
  const h = Number(new Intl.DateTimeFormat("en-GB", { hour: "numeric", hour12: false, timeZone: tz }).format(new Date()));
  if (h < 12) return "Good morning";
  if (h < 17) return "Good afternoon";
  return "Good evening";
}
