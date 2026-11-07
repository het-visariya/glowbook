import siteConfig from "@/data/siteConfig";

/**
 * Format a price in the site currency.
 * formatPrice(6500, { from: true }) -> "from ₹6,500"
 */
export function formatPrice(amount, options = {}) {
  const { from = false, currency = siteConfig.currency, locale = siteConfig.locale } =
    options;

  if (amount === null || amount === undefined || Number.isNaN(Number(amount))) {
    return "";
  }

  const formatted = new Intl.NumberFormat(locale, {
    maximumFractionDigits: 0,
  }).format(Number(amount));

  return `${from ? "from " : ""}${currency}${formatted}`;
}

/** formatDuration(180) -> "3h"; formatDuration(45) -> "45m"; formatDuration(90) -> "1h 30m" */
export function formatDuration(minutes) {
  const total = Number(minutes);
  if (!total || Number.isNaN(total)) return "";
  const hours = Math.floor(total / 60);
  const mins = total % 60;
  if (!hours) return `${mins}m`;
  if (!mins) return `${hours}h`;
  return `${hours}h ${mins}m`;
}

/** "09:30" -> "9:30 AM" */
export function formatTime(value) {
  if (!value) return "";
  const [h, m] = value.split(":").map(Number);
  const period = h >= 12 ? "PM" : "AM";
  const hour12 = h % 12 === 0 ? 12 : h % 12;
  return `${hour12}:${String(m).padStart(2, "0")} ${period}`;
}

/** "10:00"–"20:00" -> "10:00 AM – 8:00 PM"; closed -> "Closed" */
export function formatHourRange(entry) {
  if (!entry || !entry.open || !entry.close) return "Closed";
  return `${formatTime(entry.open)} – ${formatTime(entry.close)}`;
}
