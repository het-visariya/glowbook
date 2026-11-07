"use client";

import Image from "next/image";
import { useState } from "react";
import { galleryImages, galleryCategories } from "@/data/gallery";

export default function GalleryGrid() {
  const [active, setActive] = useState("All");

  const visible =
    active === "All"
      ? galleryImages
      : galleryImages.filter((image) => image.category === active);

  return (
    <div>
      <div
        className="flex flex-wrap gap-2 justify-center mb-8 reveal-on-scroll"
        role="group"
        aria-label="Filter the gallery by category"
      >
        {galleryCategories.map((category) => {
          const isActive = category === active;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setActive(category)}
              aria-pressed={isActive}
              className={`min-h-[44px] px-4 py-2 rounded-full text-xs font-medium tracking-wide transition-colors border ${
                isActive
                  ? "bg-brand-500 text-white border-brand-500"
                  : "bg-white text-stone-600 border-stone-200 hover:border-brand-400 hover:text-brand-700"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
        {visible.map((image, index) => (
          <div
            key={image.src}
            className={`break-inside-avoid rounded-xl overflow-hidden relative group reveal-on-scroll ${
              index % 2 === 1 ? "delay-100" : ""
            }`}
          >
            <Image
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="w-full h-auto object-cover"
            />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity flex items-center justify-center">
              <span className="text-white font-serif text-xl italic">
                {image.category}
              </span>
            </div>
          </div>
        ))}
      </div>

      {!visible.length ? (
        <p className="text-center text-sm text-stone-500 py-12">
          Nothing in this category yet.
        </p>
      ) : null}
    </div>
  );
}
