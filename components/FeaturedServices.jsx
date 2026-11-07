import Image from "next/image";
import { featuredServices } from "@/data/services";
import { formatPrice } from "@/lib/format";
import Icon from "@/components/ui/Icon";
import SectionHeading from "@/components/ui/SectionHeading";

const DELAYS = ["delay-100", "delay-200", "delay-300"];

export default function FeaturedServices() {
  if (!featuredServices.length) return null;

  return (
    <section className="bg-ivory pt-24 pr-6 pb-24 pl-6" id="services">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          className="mb-16 reveal-on-scroll"
          eyebrow="Signature"
          title="What we're known for"
          description="Three treatments our clients come back for."
          action={
            <a
              href="#all-services"
              className="hidden md:inline-flex items-center gap-2 text-sm font-medium text-espresso-900 hover:text-brand-700 transition-colors min-h-[44px]"
            >
              View Full Menu
              <Icon name="arrow-right" className="w-4 h-4" />
            </a>
          }
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredServices.map((service, index) => (
            <a
              key={service.id}
              href="#booking"
              className={`group block reveal-on-scroll ${DELAYS[index] || ""}`}
            >
              <div className="aspect-[4/5] overflow-hidden rounded-2xl mb-6 bg-brand-100 relative">
                <Image
                  src={service.image}
                  alt={service.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="flex justify-between items-start gap-4">
                <div>
                  <h3 className="text-xl mb-1 font-serif italic text-espresso-900">
                    {service.name}
                  </h3>
                  <p className="text-stone-500 text-xs">{service.blurb}</p>
                </div>
                <span className="text-sm font-medium text-espresso-900 whitespace-nowrap">
                  {formatPrice(service.price, { from: service.priceFrom })}
                </span>
              </div>
            </a>
          ))}
        </div>

        <a
          href="#all-services"
          className="md:hidden mt-10 inline-flex items-center gap-2 text-sm font-medium text-brand-700 min-h-[44px]"
        >
          View Full Menu
          <Icon name="arrow-right" className="w-4 h-4" />
        </a>
      </div>
    </section>
  );
}
