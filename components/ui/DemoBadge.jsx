import siteConfig from "@/data/siteConfig";

/**
 * Small, always-visible note making clear this is a portfolio demo and that
 * the salon, prices, reviews and contact details are fictional.
 */
export default function DemoBadge() {
  if (!siteConfig.demoMode) return null;

  return (
    <div className="fixed bottom-4 left-4 z-40 pointer-events-none pb-[env(safe-area-inset-bottom)]">
      <p className="rounded-full bg-espresso-900/90 px-3 py-1.5 text-[10px] font-medium uppercase tracking-widest text-brand-200 shadow-lg backdrop-blur-sm">
        Demo project — fictional salon
      </p>
    </div>
  );
}
