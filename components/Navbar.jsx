"use client";

import { useEffect, useState } from "react";
import siteConfig from "@/data/siteConfig";
import team from "@/data/team";
import testimonials from "@/data/testimonials";
import Icon from "@/components/ui/Icon";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu on Escape.
  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  // Hide links whose section is not rendered.
  const links = siteConfig.nav.filter((link) => {
    if (link.href === "#team") return team.length > 0;
    if (link.href === "#reviews") return testimonials.length > 0;
    return true;
  });

  return (
    <nav className="fixed top-0 w-full z-50 transition-all duration-300" id="navbar">
      <div
        id="nav-bg"
        className={`absolute inset-0 transition-all duration-300 ${
          scrolled
            ? "bg-ivory/90 backdrop-blur-md border-b border-stone-200"
            : "bg-ivory/0 border-b border-transparent"
        }`}
      />
      <div className="relative flex h-20 md:h-24 max-w-7xl mr-auto ml-auto pr-6 pl-6 items-center justify-between">
        <a href="#top" className="flex items-center gap-3 group" aria-label={`${siteConfig.name} — back to top`}>
          <span
            id="logo-icon"
            className={`w-8 h-8 transition-colors ${
              scrolled ? "text-brand-600" : "text-brand-300"
            }`}
          >
            <Icon name="sparkle" className="w-8 h-8" />
          </span>
          <span
            id="logo-text"
            className={`group-hover:opacity-80 transition-all text-lg sm:text-xl font-medium tracking-tight font-serif ${
              scrolled ? "text-espresso-900" : "text-white"
            }`}
          >
            {siteConfig.name}
          </span>
        </a>

        <div
          id="nav-links"
          className="hidden md:flex items-center gap-8 text-sm font-medium"
        >
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`transition-colors ${
                scrolled
                  ? "text-stone-600 hover:text-brand-700"
                  : "text-white/80 hover:text-white"
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden md:block">
          <a
            href={siteConfig.cta.primary.href}
            className={`inline-flex items-center min-h-[44px] px-5 py-2.5 rounded-full text-xs font-medium tracking-wide transition-colors ${
              scrolled
                ? "bg-brand-500 text-white hover:bg-brand-600"
                : "bg-white text-espresso-900 hover:bg-brand-100"
            }`}
          >
            {siteConfig.cta.primary.label}
          </a>
        </div>

        <button
          type="button"
          className={`md:hidden p-2 min-h-[44px] min-w-[44px] flex items-center justify-center transition-colors ${
            scrolled ? "text-espresso-900" : "text-white"
          }`}
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
        >
          <Icon name={menuOpen ? "close" : "menu"} className="w-6 h-6" />
        </button>
      </div>

      <div
        id="mobile-menu"
        hidden={!menuOpen}
        className="absolute top-20 left-0 w-full bg-ivory border-b border-stone-200 p-6 flex flex-col gap-1 md:hidden shadow-lg"
      >
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            onClick={() => setMenuOpen(false)}
            className="text-lg font-serif text-espresso-900 py-2 min-h-[44px] flex items-center hover:text-brand-700 transition-colors"
          >
            {link.label}
          </a>
        ))}
        <a
          href={siteConfig.cta.primary.href}
          onClick={() => setMenuOpen(false)}
          className="mt-3 inline-flex items-center justify-center min-h-[44px] px-6 py-3 rounded-full bg-brand-500 text-white text-sm font-medium hover:bg-brand-600 transition-colors"
        >
          {siteConfig.cta.primary.label}
        </a>
      </div>
    </nav>
  );
}
