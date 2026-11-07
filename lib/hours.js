import siteConfig from "@/data/siteConfig";

/** "09:30" -> 570 (minutes since midnight) */
export function toMinutes(value) {
  if (!value) return null;
  const [h, m] = value.split(":").map(Number);
  return h * 60 + m;
}

export function getHoursForDay(dayIndex) {
  return siteConfig.hours.find((entry) => entry.day === dayIndex) || null;
}

export function isClosedOn(dayIndex) {
  const entry = getHoursForDay(dayIndex);
  return !entry || !entry.open || !entry.close;
}

/**
 * Open/closed status for a given moment.
 * Returns { isOpen, entry, closesAt, opensNext }.
 * Always call this from the client (or from an effect) so the server and the
 * browser cannot disagree about "now" and cause a hydration mismatch.
 */
export function getOpenStatus(now = new Date()) {
  const entry = getHoursForDay(now.getDay());
  const minutes = now.getHours() * 60 + now.getMinutes();

  const isOpen =
    !!entry &&
    !!entry.open &&
    !!entry.close &&
    minutes >= toMinutes(entry.open) &&
    minutes < toMinutes(entry.close);

  let opensNext = null;
  for (let offset = isOpen ? 1 : 0; offset <= 7; offset++) {
    const dayIndex = (now.getDay() + offset) % 7;
    const candidate = getHoursForDay(dayIndex);
    if (!candidate || !candidate.open) continue;
    if (offset === 0 && minutes >= toMinutes(candidate.open)) continue;
    opensNext = { ...candidate, offset };
    break;
  }

  return {
    isOpen,
    entry,
    closesAt: isOpen ? entry.close : null,
    opensNext,
  };
}

/**
 * Bookable start times for a date, given how long the appointment runs.
 * Slots step by `slotStepMinutes` and must finish before closing time.
 * Past slots are dropped when the date is today.
 */
export function getSlotsForDate(date, totalDuration = 30, now = new Date()) {
  const entry = getHoursForDay(date.getDay());
  if (!entry || !entry.open || !entry.close) return [];

  const step = siteConfig.booking.slotStepMinutes;
  const open = toMinutes(entry.open);
  const close = toMinutes(entry.close);
  const duration = Math.max(Number(totalDuration) || 0, step);

  const isToday = isSameDay(date, now);
  const nowMinutes = now.getHours() * 60 + now.getMinutes();

  const slots = [];
  // Start on the first step boundary at or after opening time.
  let start = Math.ceil(open / step) * step;
  for (; start + duration <= close; start += step) {
    if (isToday && start <= nowMinutes) continue;
    const h = Math.floor(start / 60);
    const m = start % 60;
    slots.push(`${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`);
  }
  return slots;
}

export function isSameDay(a, b) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

export function startOfDay(date) {
  const copy = new Date(date);
  copy.setHours(0, 0, 0, 0);
  return copy;
}

/** Calendar grid for a month, padded to whole weeks starting on Sunday. */
export function getMonthGrid(year, month) {
  const first = new Date(year, month, 1);
  const days = [];
  const leading = first.getDay();
  for (let i = 0; i < leading; i++) days.push(null);
  const last = new Date(year, month + 1, 0).getDate();
  for (let d = 1; d <= last; d++) days.push(new Date(year, month, d));
  while (days.length % 7 !== 0) days.push(null);
  return days;
}
