import siteConfig from "@/data/siteConfig";
import { formatHourRange } from "@/lib/format";
import Icon from "@/components/ui/Icon";
import NewsletterForm from "@/components/NewsletterForm";

export default function Footer() {
  const year = new Date().getFullYear();
  const directionsHref =
    siteConfig.address.mapsLink ||
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      siteConfig.address.lines.join(", ")
    )}`;

  return (
    <footer
      className="text-stone-300 bg-espresso-900 border-espresso-800 border-t pt-20 pr-6 pb-20 pl-6"
      id="contact"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        <div className="space-y-6">
          <div className="flex items-center gap-2 text-brand-400">
            <Icon name="sparkle" className="w-6 h-6" />
            <span className="text-xl text-white tracking-tight font-serif">
              {siteConfig.name}
            </span>
          </div>
          <p className="leading-relaxed text-xs font-light text-stone-400 max-w-xs">
            {siteConfig.description}
          </p>
          {siteConfig.socials.length ? (
            <div className="flex gap-4">
              {siteConfig.socials.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${siteConfig.shortName} on ${social.name}`}
                  className="min-h-[44px] min-w-[44px] -ml-2 flex items-center justify-center hover:text-white transition-colors"
                >
                  <Icon name={social.icon} className="w-5 h-5" />
                </a>
              ))}
            </div>
          ) : null}
        </div>

        <div>
          <h3 className="text-white font-medium mb-6 text-sm">Explore</h3>
          <ul className="space-y-1 text-xs font-light">
            {siteConfig.footerLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="min-h-[44px] flex items-center hover:text-brand-400 transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-white font-medium mb-6 text-sm">Contact</h3>
          <ul className="space-y-3 text-xs font-light">
            <li className="flex gap-2 items-start">
              <Icon name="map-pin" className="w-4 h-4 shrink-0 mt-0.5" />
              <span>
                {siteConfig.address.lines.join(", ")}{" "}
                {siteConfig.address.note ? (
                  <span className="text-stone-500">{siteConfig.address.note}</span>
                ) : null}
                <a
                  href={directionsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 min-h-[44px] flex items-center gap-1 text-brand-400 hover:text-brand-300 transition-colors"
                >
                  Get directions
                  <Icon name="arrow-right" className="w-3 h-3" />
                </a>
              </span>
            </li>
            <li>
              <a
                href={siteConfig.phoneHref}
                className="min-h-[44px] flex gap-2 items-center hover:text-white transition-colors"
              >
                <Icon name="phone" className="w-4 h-4 shrink-0" />
                {siteConfig.phone}
              </a>
            </li>
            <li>
              <a
                href={`https://wa.me/${siteConfig.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] flex gap-2 items-center hover:text-white transition-colors"
              >
                <Icon name="whatsapp" className="w-4 h-4 shrink-0" />
                WhatsApp us
              </a>
            </li>
            <li>
              <a
                href={`mailto:${siteConfig.email}`}
                className="min-h-[44px] flex gap-2 items-center hover:text-white transition-colors break-all"
              >
                <Icon name="mail" className="w-4 h-4 shrink-0" />
                {siteConfig.email}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-white font-medium mb-6 text-sm">Opening hours</h3>
          <ul className="space-y-2 text-xs font-light mb-8">
            {siteConfig.hours.map((entry) => (
              <li key={entry.day} className="flex justify-between gap-4">
                <span>{entry.label}</span>
                <span className={entry.open ? "text-stone-300" : "text-stone-500"}>
                  {formatHourRange(entry)}
                </span>
              </li>
            ))}
          </ul>
          <NewsletterForm />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-espresso-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-stone-500">
        <p>
          ©{year} {siteConfig.name}. All rights reserved.
          {siteConfig.demoMode ? (
            <span className="block md:inline md:ml-2 text-stone-600">
              Demo project — fictional salon, prices and reviews.
            </span>
          ) : null}
          <span className="block md:inline md:ml-2 text-stone-600">
            Photos: Unsplash &amp; Pexels.
          </span>
        </p>
        <div className="flex gap-6">
          <a href="#faq" className="hover:text-white transition-colors">
            Policies
          </a>
          <a href="#faq" className="hover:text-white transition-colors">
            FAQ
          </a>
        </div>
      </div>
    </footer>
  );
}
