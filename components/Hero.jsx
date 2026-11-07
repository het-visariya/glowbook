import Image from "next/image";
// Static import so next/image can generate the blur placeholder at build time.
import heroImg from "@/public/images/hero/hero-main.jpg";
import siteConfig from "@/data/siteConfig";
import { heroImage } from "@/data/gallery";
import offers from "@/data/offers";
import Icon from "@/components/ui/Icon";
import OpenStatus from "@/components/ui/OpenStatus";

export default function Hero() {
  // The headline keeps the template's two-tone treatment: the last clause is
  // set in italic wine. Split from the tagline so there is still one source.
  const [headlineLead, headlineTail] = splitTagline(siteConfig.tagline);
  const highlight = offers[0] || null;

  return (
    <header
      id="top"
      className="relative w-full min-h-[100svh] h-[100svh] overflow-hidden bg-espresso-900"
    >
      <div className="absolute inset-0 w-full h-full animate-zoom-slow">
        <Image
          src={heroImg}
          alt={heroImage.alt}
          fill
          priority
          sizes="100vw"
          placeholder="blur"
          // The subject sits centre-right; holding the crop there keeps her in
          // frame from 375px through 1920px and leaves the left clear for the
          // headline.
          className="object-cover object-[72%_center] md:object-[62%_center]"
        />

        {/* Layered scrims. Text readability is the point, so these are sized
            against the brightest part of the photo, not the average. */}
        {/* Side scrim. Gentler below md, where the text is stacked over the
            photo and the vertical scrim below does the work instead. */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-espresso-900/75 via-espresso-900/55 to-espresso-900/25 md:from-espresso-900/90 md:via-espresso-900/70 md:to-espresso-900/10"
        />
        {/* Below lg the headline runs nearly the full width and crosses the
            bright stonework, so tablets need the stacked scrim as much as
            phones do. It fades out at the top to keep her face lit. */}
        <div
          aria-hidden="true"
          className="absolute inset-0 lg:hidden bg-gradient-to-t from-espresso-900 via-espresso-900/90 to-espresso-900/20"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-espresso-900/30 via-transparent to-espresso-900"
        />
      </div>

      <div className="flex flex-col z-10 h-full max-w-7xl mr-auto ml-auto pr-6 pl-6 relative justify-center">
        <div className="max-w-2xl mt-16">
          <OpenStatus
            className="mb-8 animate-fade-in-up"
            style={{ animationDelay: "100ms" }}
          />

          <h1
            className="md:text-7xl lg:text-8xl leading-[0.95] md:leading-[0.9] animate-fade-in-up text-4xl sm:text-5xl text-white tracking-tight font-serif mb-6 md:mb-8 [text-shadow:0_2px_24px_rgb(28_25_23_/_0.55)]"
            style={{ animationDelay: "200ms" }}
          >
            {headlineLead}{" "}
            <span className="italic font-light text-brand-300">{headlineTail}</span>
          </h1>

          <p
            className="text-base md:text-lg text-stone-200 font-light max-w-md mb-10 leading-relaxed animate-fade-in-up"
            style={{ animationDelay: "300ms" }}
          >
            {siteConfig.description}
          </p>

          <div
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 animate-fade-in-up"
            style={{ animationDelay: "400ms" }}
          >
            <a
              href={siteConfig.cta.primary.href}
              className="w-full sm:w-auto min-h-[52px] px-8 py-4 bg-brand-500 text-white rounded-full text-sm font-semibold hover:bg-brand-600 transition-colors text-center inline-flex items-center justify-center"
            >
              {siteConfig.cta.primary.label}
            </a>
            <a
              href={siteConfig.cta.secondary.href}
              className="w-full sm:w-auto min-h-[52px] px-8 py-4 glass-panel text-white rounded-full text-sm font-medium hover:bg-white/10 transition-colors flex items-center justify-center gap-2 group"
            >
              {siteConfig.cta.secondary.label}
              <Icon
                name="arrow-right"
                className="w-4 h-4 group-hover:translate-x-1 transition-transform"
              />
            </a>
          </div>
        </div>

        {highlight ? (
          <div
            className="hidden lg:block absolute right-6 bottom-32 animate-fade-in-up"
            style={{ animationDelay: "600ms" }}
          >
            <div className="glass-panel p-6 rounded-2xl max-w-xs backdrop-blur-xl border border-white/10">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-medium text-brand-300 uppercase tracking-wider">
                  This month
                </span>
                <Icon name="sparkle" className="w-4 h-4 text-brand-300" />
              </div>
              <p className="text-lg text-white font-serif mb-1">{highlight.name}</p>
              <p className="text-xs text-stone-300 mb-4 leading-relaxed">
                {highlight.details}
              </p>
              <OpenStatus variant="inline" className="text-xs text-brand-200" />
            </div>
          </div>
        ) : null}

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-60 animate-pulse">
          <span className="text-[10px] uppercase tracking-widest text-white">Scroll</span>
          <div className="w-px h-12 bg-gradient-to-b from-white to-transparent" />
        </div>
      </div>
    </header>
  );
}

/** "Where every look tells your story." -> ["Where every look", "tells your story."] */
function splitTagline(tagline) {
  const words = tagline.trim().split(/\s+/);
  if (words.length < 4) return [tagline, ""];
  const splitAt = Math.ceil(words.length / 2);
  return [words.slice(0, splitAt).join(" "), words.slice(splitAt).join(" ")];
}
