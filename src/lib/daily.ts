/**
 * Picks each person's own item of the day from a list.
 * Every person walks through the whole list in a different place, so on any given day
 * people see different items (guaranteed while there are fewer people than items), an item
 * stays the same all day, and nobody sees a repeat until they've been through the whole list.
 */
export function dayNumber(day: string) {
  const [y, m, d] = day.split("-").map(Number);
  return Math.floor(Date.UTC(y, m - 1, d) / 86400000);
}

const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a);

/** A step that never repeats a place before covering the whole list. */
function stride(len: number) {
  let s = Math.max(1, Math.floor(len * 0.618));
  while (gcd(s, len) !== 1) s++;
  return s;
}

/** Index into a list of `len` items for this person on this day. `salt` keeps lists out of step with each other. */
export function personalIndex(len: number, day: string, user: number, salt = 0) {
  if (len <= 0) return 0;
  const offset = ((user % len) * stride(len) + salt) % len;
  return (((dayNumber(day) + offset) % len) + len) % len;
}
