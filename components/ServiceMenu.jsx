"use client";

import Image from "next/image";
import { useState } from "react";
import { serviceCategories } from "@/data/services";
import { interiorImages } from "@/data/gallery";
import { formatPrice, formatDuration } from "@/lib/format";
import { useBooking } from "@/components/BookingContext";
import Icon from "@/components/ui/Icon";

const TONES = {
  brand: "bg-brand-100 text-brand-700",
  accent: "bg-accent-100 text-accent-600",
};

export default function ServiceMenu() {
  const [activeCategory, setActiveCategory] = useState(serviceCategories[0]?.id);
  const { selectService, selectedIds } = useBooking();
  const interior = interiorImages[0];

  return (
    <section
      className="py-24 px-6 bg-ivory border-t border-stone-200"
      id="all-services"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 xl:gap-20">
          <div className="lg:col-span-5 relative">
            <div className="sticky top-32 flex flex-col gap-6 reveal-on-scroll">
              <div className="relative aspect-[3/4] w-full rounded-3xl overflow-hidden shadow-2xl">
                <Image
                  src={interior.src}
                  alt={interior.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover opacity-95 hover:scale-105 transition-transform duration-1000"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                <div className="absolute bottom-0 left-0 p-6 md:p-8 w-full">
                  <div className="bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-2xl">
                    <h3 className="text-2xl font-serif text-white italic mb-2">
                      The Collection
                    </h3>
                    <p className="text-white/80 text-xs font-light leading-relaxed mb-4">
                      Hair, skin, nails, makeup and grooming, all under one roof.
                      Not sure what you need? Book a consultation and we&apos;ll
                      plan it together.
                    </p>
                    <a
                      href="#booking"
                      className="inline-flex items-center gap-2 text-white text-xs font-medium tracking-wide uppercase hover:text-brand-300 transition-colors min-h-[44px]"
                    >
                      Book Consultation
                      <Icon name="arrow-right" className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="flex flex-col gap-10 lg:gap-16">
              <div className="flex flex-col gap-2 border-b border-stone-200 pb-8 reveal-on-scroll">
                <span className="text-brand-700 font-bold text-[10px] tracking-[0.2em] uppercase">
                  Service Menu
                </span>
                <h2 className="text-4xl md:text-5xl font-serif text-espresso-900">
                  Curated Treatments
                </h2>
              </div>

              {/* Mobile and tablet: one category at a time. */}
              <div
                className="lg:hidden -mx-6 px-6 overflow-x-auto no-scrollbar"
                role="tablist"
                aria-label="Service categories"
              >
                <div className="flex gap-2 w-max pb-1">
                  {serviceCategories.map((category) => {
                    const isActive = category.id === activeCategory;
                    return (
                      <button
                        key={category.id}
                        type="button"
                        role="tab"
                        id={`tab-${category.id}`}
                        aria-selected={isActive}
                        aria-controls={`panel-${category.id}`}
                        onClick={() => setActiveCategory(category.id)}
                        className={`min-h-[44px] whitespace-nowrap px-4 py-2 rounded-full text-xs font-medium border transition-colors ${
                          isActive
                            ? "bg-brand-500 text-white border-brand-500"
                            : "bg-white text-stone-600 border-stone-200"
                        }`}
                      >
                        {category.name}
                      </button>
                    );
                  })}
                </div>
              </div>

              {serviceCategories.map((category, categoryIndex) => (
                <div
                  key={category.id}
                  id={`panel-${category.id}`}
                  role="tabpanel"
                  aria-labelledby={`tab-${category.id}`}
                  className={`reveal-on-scroll ${
                    categoryIndex === 0 ? "delay-100" : "delay-200"
                  } ${category.id === activeCategory ? "" : "hidden lg:block"}`}
                >
                  <div className="flex items-center gap-4 mb-6">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center ${
                        TONES[category.tone] || TONES.brand
                      }`}
                    >
                      <Icon name={category.icon} className="w-4 h-4" />
                    </div>
                    <h3 className="text-xl font-medium tracking-tight text-espresso-900">
                      {category.name}
                    </h3>
                  </div>

                  <div className="grid gap-3">
                    {category.items.map((item) => {
                      const isSelected = selectedIds.includes(item.id);
                      return (
                        <div
                          key={item.id}
                          className="group relative p-5 rounded-2xl bg-white border border-transparent hover:border-stone-200 transition-all duration-300 glass-card-hover"
                        >
                          <div className="flex justify-between items-start gap-4 mb-1">
                            <span className="text-base font-medium text-espresso-900">
                              {item.name}
                            </span>
                            <span className="text-sm font-medium text-espresso-900 whitespace-nowrap">
                              {formatPrice(item.price, { from: item.priceFrom })}
                            </span>
                          </div>
                          <div className="flex justify-between items-end gap-4">
                            <p className="text-xs text-stone-500 font-light max-w-[80%]">
                              {item.description}
                            </p>
                            <span className="text-[10px] text-stone-400 font-mono whitespace-nowrap">
                              {formatDuration(item.duration)}
                            </span>
                          </div>
                          <div className="mt-4 flex justify-end">
                            <a
                              href="#booking"
                              onClick={() => selectService(item.id)}
                              className={`inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-full text-xs font-medium transition-colors ${
                                isSelected
                                  ? "bg-brand-100 text-brand-700"
                                  : "bg-espresso-900 text-white hover:bg-brand-600"
                              }`}
                            >
                              {isSelected ? (
                                <>
                                  <Icon name="check" className="w-3.5 h-3.5" />
                                  Added
                                </>
                              ) : (
                                <>
                                  Book
                                  <Icon name="arrow-right" className="w-3.5 h-3.5" />
                                </>
                              )}
                              <span className="sr-only"> {item.name}</span>
                            </a>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
