"use client";

import { useRef } from "react";
import testimonials from "@/data/testimonials";
import StarRating from "@/components/ui/StarRating";
import Icon from "@/components/ui/Icon";

export default function Testimonials() {
  const trackRef = useRef(null);

  if (!testimonials.length) return null;

  const scrollByCard = (direction) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector("[data-review]");
    const amount = card ? card.offsetWidth + 24 : track.clientWidth * 0.8;
    track.scrollBy({ left: amount * direction, behavior: "smooth" });
  };

  return (
    <section className="bg-ivory overflow-hidden pt-24 pb-24" id="reviews">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex reveal-on-scroll mb-12 items-end justify-between gap-4">
          <h2 className="text-3xl font-serif text-espresso-900">Client Stories</h2>
          <div className="flex gap-2 shrink-0">
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              aria-label="Previous reviews"
              className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full border border-stone-200 hover:bg-white hover:border-brand-400 transition-colors"
            >
              <Icon name="arrow-left" className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard(1)}
              aria-label="Next reviews"
              className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full border border-stone-200 hover:bg-white hover:border-brand-400 transition-colors"
            >
              <Icon name="arrow-right" className="w-5 h-5" />
            </button>
          </div>
        </div>

        <ul
          ref={trackRef}
          className="flex gap-6 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-8 reveal-on-scroll delay-100"
        >
          {testimonials.map((review) => (
            <li
              key={review.id}
              data-review
              className="min-w-[280px] sm:min-w-[320px] md:min-w-[400px] bg-white rounded-2xl p-8 snap-center border border-stone-100"
            >
              <StarRating rating={review.rating} className="mb-4" />
              <blockquote className="text-lg font-serif italic mb-6 text-espresso-800">
                &ldquo;{review.text}&rdquo;
              </blockquote>
              <div className="flex items-center gap-3">
                <span
                  className="w-10 h-10 rounded-full bg-brand-100 text-brand-700 flex items-center justify-center text-sm font-medium shrink-0"
                  aria-hidden="true"
                >
                  {review.name.charAt(0)}
                </span>
                <div>
                  <p className="text-sm font-medium text-espresso-900">{review.name}</p>
                  <p className="text-xs text-stone-400">{review.source}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
