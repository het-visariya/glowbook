import siteConfig from "@/data/siteConfig";
import { formatPrice, formatDuration, formatTime } from "@/lib/format";

/**
 * The single integration point for bookings.
 *
 * Phase 1 has no backend: this hands the request off through whatever channel
 * `siteConfig.booking.method` names. To connect a real backend later, replace
 * the body of this function with a fetch() to your API — nothing in the UI
 * needs to change, because the whole app only ever calls submitBooking().
 *
 * payload: { services, date, time, name, phone, email, notes, agreed }
 * returns: { ok, channel, url?, message, error? }
 */
export async function submitBooking(payload) {
  const message = buildBookingMessage(payload);
  const method = siteConfig.booking.method;

  try {
    if (method === "whatsapp") {
      const url = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(message)}`;
      openUrl(url);
      return { ok: true, channel: "whatsapp", url, message };
    }

    if (method === "email") {
      const subject = `Appointment request — ${payload.name || "New client"}`;
      const url = `mailto:${siteConfig.email}?subject=${encodeURIComponent(
        subject
      )}&body=${encodeURIComponent(message)}`;
      openUrl(url);
      return { ok: true, channel: "email", url, message };
    }

    if (method === "phone") {
      openUrl(siteConfig.phoneHref);
      return { ok: true, channel: "phone", url: siteConfig.phoneHref, message };
    }

    if (method === "external" && siteConfig.booking.externalUrl) {
      openUrl(siteConfig.booking.externalUrl);
      return {
        ok: true,
        channel: "external",
        url: siteConfig.booking.externalUrl,
        message,
      };
    }

    return {
      ok: false,
      channel: method,
      message,
      error: "No booking channel is configured.",
    };
  } catch (error) {
    return {
      ok: false,
      channel: method,
      message,
      error: error?.message || "Something went wrong.",
    };
  }
}

/** Human-readable summary sent through the chosen channel. */
export function buildBookingMessage(payload) {
  const { services = [], date, time, name, phone, email, notes } = payload;

  const lines = [`New appointment request — ${siteConfig.name}`, ""];

  if (name) lines.push(`Name: ${name}`);
  if (phone) lines.push(`Phone: ${phone}`);
  if (email) lines.push(`Email: ${email}`);

  if (services.length) {
    lines.push("", "Services:");
    for (const service of services) {
      lines.push(
        `• ${service.name} — ${formatPrice(service.price, {
          from: service.priceFrom,
        })} (${formatDuration(service.duration)})`
      );
    }
    const total = services.reduce((sum, s) => sum + (s.price || 0), 0);
    const minutes = services.reduce((sum, s) => sum + (s.duration || 0), 0);
    const anyFrom = services.some((s) => s.priceFrom);
    lines.push(
      `Total: ${formatPrice(total, { from: anyFrom })} · ${formatDuration(minutes)}`
    );
  }

  if (date) {
    lines.push("", `Preferred date: ${formatLongDate(date)}`);
  }
  if (time) {
    lines.push(`Preferred time: ${formatTime(time)}`);
  }
  if (notes) {
    lines.push("", `Notes: ${notes}`);
  }

  lines.push("", "Sent from the website booking form.");
  return lines.join("\n");
}

export function formatLongDate(date) {
  const value = date instanceof Date ? date : new Date(date);
  return value.toLocaleDateString(siteConfig.locale, {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

/**
 * Newsletter sign-up.
 * TODO: connect provider (Mailchimp / Brevo / Buttondown) — until then this
 * resolves successfully without sending anything anywhere.
 */
export async function subscribeNewsletter(email) {
  if (!isValidEmail(email)) {
    return { ok: false, error: "Please enter a valid email address." };
  }
  // TODO: connect provider.
  return {
    ok: true,
    pending: true,
    message: "Thanks! We'll be in touch with news and offers.",
  };
}

export function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(value || "").trim());
}

/**
 * Accepts Indian mobile numbers with or without +91, and generic
 * international numbers of 8–15 digits.
 */
export function isValidPhone(value) {
  const digits = String(value || "").replace(/[^\d]/g, "");
  if (digits.length < 8 || digits.length > 15) return false;
  return /^[+\d][\d\s()\-.]{6,}$/.test(String(value).trim());
}

function openUrl(url) {
  if (typeof window === "undefined") return;
  window.open(url, "_blank", "noopener,noreferrer");
}
