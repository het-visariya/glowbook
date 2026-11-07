import offers from "@/data/offers";
import { formatPrice } from "@/lib/format";
import SectionHeading from "@/components/ui/SectionHeading";
import Icon from "@/components/ui/Icon";

export default function Offers() {
  if (!offers.length) return null;

  return (
    <section id="offers" className="py-24 px-6 bg-white border-t border-stone-200">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          className="mb-12 reveal-on-scroll"
          eyebrow="Offers & packages"
          title="Worth knowing about"
        />

        <ul className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {offers.map((offer, index) => (
            <li
              key={offer.id}
              className={`reveal-on-scroll ${index === 1 ? "delay-100" : index === 2 ? "delay-200" : ""}`}
            >
              <div
                className={`h-full flex flex-col p-6 rounded-2xl glass-card-hover ${
                  offer.highlight
                    ? "bg-espresso-900 text-white"
                    : "bg-brand-50 text-espresso-900 border border-brand-100"
                }`}
              >
                {offer.highlight ? (
                  <span className="inline-flex self-start items-center gap-1.5 mb-4 px-3 py-1 rounded-full bg-brand-500/20 text-brand-300 text-[10px] font-bold uppercase tracking-widest">
                    <Icon name="sparkle" className="w-3 h-3" />
                    Most booked
                  </span>
                ) : null}

                <h3
                  className={`text-xl font-serif mb-2 ${
                    offer.highlight ? "text-white" : "text-espresso-900"
                  }`}
                >
                  {offer.name}
                </h3>
                <p
                  className={`text-xs font-light leading-relaxed mb-6 flex-1 ${
                    offer.highlight ? "text-stone-300" : "text-stone-600"
                  }`}
                >
                  {offer.details}
                </p>

                <div className="flex items-end justify-between gap-4">
                  <span
                    className={`text-sm font-medium ${
                      offer.highlight ? "text-brand-300" : "text-brand-700"
                    }`}
                  >
                    {offer.price ? (
                      <>
                        {formatPrice(offer.price)}
                        {offer.priceNote ? (
                          <span className="font-light"> {offer.priceNote}</span>
                        ) : null}
                      </>
                    ) : (
                      "Ask in salon"
                    )}
                  </span>
                  <a
                    href="#booking"
                    className={`inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-full text-xs font-medium transition-colors ${
                      offer.highlight
                        ? "bg-white text-espresso-900 hover:bg-brand-100"
                        : "bg-espresso-900 text-white hover:bg-brand-600"
                    }`}
                  >
                    Enquire
                    <Icon name="arrow-right" className="w-3.5 h-3.5" />
                    <span className="sr-only"> about {offer.name}</span>
                  </a>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
