// Small helpers. Dates are written as plain "YYYY-MM-DD" strings and are
// formatted in UTC from their own parts, so the day never shifts by timezone.

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

export function parseDateParts(dateStr) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateStr ?? "");
  if (!match) return null;
  const [, y, m, d] = match.map(Number);
  const weekday = WEEKDAYS[new Date(Date.UTC(y, m - 1, d)).getUTCDay()];
  return { year: y, day: d, month: MONTHS[m - 1], weekday };
}

export function formatLongDate(dateStr) {
  const p = parseDateParts(dateStr);
  return p ? `${p.day} ${p.month} ${p.year}` : "";
}

export function formatTime(time24) {
  const match = /^(\d{1,2}):(\d{2})$/.exec(time24 ?? "");
  if (!match) return "";
  const h = Number(match[1]);
  const suffix = h >= 12 ? "PM" : "AM";
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}:${match[2]} ${suffix}`;
}

// Returns a Date for date + time in the configured UTC offset, or null if invalid.
export function getTargetDate(dateStr, time24, utcOffset) {
  if (!parseDateParts(dateStr) || !/^\d{1,2}:\d{2}$/.test(time24 ?? "")) return null;
  const [h, m] = time24.split(":");
  const target = new Date(`${dateStr}T${h.padStart(2, "0")}:${m}:00${utcOffset}`);
  return Number.isNaN(target.getTime()) ? null : target;
}

export const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  typeof window.matchMedia === "function" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;
