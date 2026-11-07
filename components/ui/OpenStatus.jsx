"use client";

import { useEffect, useState } from "react";
import { getOpenStatus } from "@/lib/hours";
import { formatTime } from "@/lib/format";
import siteConfig from "@/data/siteConfig";

/**
 * Live "Open until …" / "Closed · Opens …" text.
 * Computed in an effect so the server render and the first client render
 * always match, whatever the visitor's clock says.
 */
export default function OpenStatus({ variant = "badge", className = "", style }) {
  const [status, setStatus] = useState(null);

  useEffect(() => {
    const update = () => setStatus(getOpenStatus(new Date()));
    update();
    const id = setInterval(update, 60 * 1000);
    return () => clearInterval(id);
  }, []);

  const nextOpening = status?.opensNext ? describeNextOpening(status.opensNext) : null;

  if (variant === "badge") {
    let label = siteConfig.area;
    if (status?.isOpen) {
      label = `${siteConfig.area} · Open until ${formatTime(status.closesAt)}`;
    } else if (nextOpening) {
      label = `${siteConfig.area} · Opens ${nextOpening}`;
    }

    return (
      <div
        className={`inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel ${className}`}
        style={style}
      >
        <span
          className={`w-1.5 h-1.5 rounded-full ${
            status?.isOpen ? "bg-emerald-400 animate-pulse" : "bg-brand-400"
          }`}
          aria-hidden="true"
        />
        <span className="text-[10px] uppercase tracking-widest text-stone-200 font-medium">
          {label}
        </span>
      </div>
    );
  }

  // variant: "inline"
  let text = "Checking hours…";
  if (status?.isOpen) {
    text = `Open now until ${formatTime(status.closesAt)}`;
  } else if (nextOpening) {
    text = `Closed · Opens ${nextOpening}`;
  } else if (status) {
    text = "Closed";
  }
  return (
    <span className={`inline-flex items-center gap-2 ${className}`} style={style}>
      <span
        className={`w-1.5 h-1.5 rounded-full ${
          status?.isOpen ? "bg-emerald-500" : "bg-stone-400"
        }`}
        aria-hidden="true"
      />
      <span>{text}</span>
    </span>
  );
}

function describeNextOpening(next) {
  const time = formatTime(next.open);
  if (next.offset === 0) return `today at ${time}`;
  if (next.offset === 1) return `tomorrow at ${time}`;
  return `${next.label} at ${time}`;
}
