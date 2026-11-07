import Image from "next/image";
import siteConfig from "@/data/siteConfig";
import { interiorImages } from "@/data/gallery";
import { formatHourRange } from "@/lib/format";
import SectionHeading from "@/components/ui/SectionHeading";
import OpenStatus from "@/components/ui/OpenStatus";
import TodayRow from "@/components/ui/TodayRow";
import Icon from "@/components/ui/Icon";

export default function HoursLocation() {
  const map = interiorImages[1] || interiorImages[0];
  const addressText = siteConfig.address.lines.join(", ");
  const directionsHref =
    siteConfig.address.mapsLink ||
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(addressText)}`;

  return (
    <section
      id="location"
      className="py-24 px-6 bg-brand-50 border-t border-stone-200"
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          className="mb-12 reveal-on-scroll"
          eyebrow="Visit us"
          title="Hours & location"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="reveal-on-scroll bg-white rounded-2xl p-6 md:p-8 border border-stone-100">
            <OpenStatus
              variant="inline"
              className="text-xs font-medium text-espresso-900 mb-6"
            />
            <ul className="divide-y divide-stone-100">
              {siteConfig.hours.map((entry) => (
                <TodayRow key={entry.day} day={entry.day}>
                  <span className="font-medium">{entry.label}</span>
                  <span className={entry.open ? "text-stone-600" : "text-stone-400"}>
                    {formatHourRange(entry)}
                  </span>
                </TodayRow>
              ))}
            </ul>

            <div className="mt-8 pt-6 border-t border-stone-100 space-y-3 text-sm">
              <p className="flex gap-2 items-start text-stone-600">
                <Icon name="map-pin" className="w-4 h-4 shrink-0 mt-0.5 text-brand-600" />
                <span>
                  {addressText}{" "}
                  {siteConfig.address.note ? (
                    <span className="text-stone-400">{siteConfig.address.note}</span>
                  ) : null}
                </span>
              </p>
              <a
                href={siteConfig.phoneHref}
                className="min-h-[44px] flex gap-2 items-center text-stone-600 hover:text-brand-700 transition-colors"
              >
                <Icon name="phone" className="w-4 h-4 shrink-0 text-brand-600" />
                {siteConfig.phone}
              </a>
            </div>
          </div>

          <div className="reveal-on-scroll delay-100">
            <a
              href={directionsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="group block relative aspect-[4/3] lg:aspect-auto lg:h-full min-h-[18rem] rounded-2xl overflow-hidden border border-stone-100"
            >
              <Image
                src={map.src}
                alt={
                  siteConfig.address.mapsLink
                    ? `Map showing ${siteConfig.name} at ${addressText}`
                    : `Placeholder map image for ${siteConfig.name} — replace with a static map once a Google Maps link is available.`
                }
                fill
                loading="lazy"
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-espresso-900/90 via-espresso-900/30 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <p className="text-white font-serif text-xl mb-1">
                  {siteConfig.area}
                </p>
                <span className="inline-flex items-center gap-2 text-brand-300 text-xs font-medium uppercase tracking-wide">
                  Get directions
                  <Icon name="arrow-right" className="w-4 h-4" />
                </span>
              </div>
            </a>
            {!siteConfig.address.mapsLink ? (
              <p className="text-[11px] text-stone-400 mt-3">
                [TODO: add a Google Maps link in siteConfig to replace this
                placeholder with an embedded map.]
              </p>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
