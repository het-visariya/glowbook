"use client";

import { useEffect, useState } from "react";
import siteConfig from "@/data/siteConfig";
import Icon from "@/components/ui/Icon";

/**
 * Mobile-only WhatsApp / call shortcut. Appears once the hero is behind you
 * so it never covers the hero CTAs, and sits clear of the demo badge.
 */
export default function FloatingContact() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`md:hidden fixed bottom-4 right-4 z-40 flex flex-col gap-3 pb-[env(safe-area-inset-bottom)] pr-[env(safe-area-inset-right)] transition-opacity duration-300 ${
        visible ? "opacity-100" : "opacity-0 pointer-events-none"
      }`}
    >
      <a
        href={siteConfig.phoneHref}
        aria-label={`Call ${siteConfig.name}`}
        className="h-12 w-12 rounded-full bg-white text-espresso-900 shadow-lg border border-stone-200 flex items-center justify-center"
      >
        <Icon name="phone" className="w-5 h-5" />
      </a>
      <a
        href={`https://wa.me/${siteConfig.whatsapp}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Message ${siteConfig.name} on WhatsApp`}
        className="h-14 w-14 rounded-full bg-brand-500 text-white shadow-xl flex items-center justify-center hover:bg-brand-600 transition-colors"
      >
        <Icon name="whatsapp" className="w-6 h-6" />
      </a>
    </div>
  );
}
