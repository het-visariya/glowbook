// Gallery images and before/after pairs.
// Every file lives in /public/images and is a real, free-licence photograph
// from Pexels — see /public/images/CREDITS.md for photographer and source.
// Width and height match the optimised files exactly (see
// `node scripts/optimize-images.mjs`, which prints them) so next/image can
// reserve space and avoid layout shift.

export const galleryImages = [
  {
    src: "/images/gallery/hair-01.jpg",
    alt: "Side profile of a woman with long, glossy honey-highlighted hair against a pale wall",
    category: "Hair",
    width: 1200,
    height: 1798,
  },
  {
    src: "/images/gallery/hair-02.jpg",
    alt: "Stylist blow-drying long brown hair over a round brush under warm salon lights",
    category: "Hair",
    width: 1200,
    height: 800,
  },
  {
    src: "/images/gallery/makeup-01.jpg",
    alt: "Makeup artist sweeping blush onto a model with sleek, straightened dark hair",
    category: "Makeup",
    width: 1200,
    height: 1800,
  },
  {
    src: "/images/gallery/bridal-01.jpg",
    alt: "Bride in an embroidered red lehenga seated in an armchair in a warm, softly lit room",
    category: "Bridal",
    width: 1200,
    height: 1847,
  },
  {
    src: "/images/gallery/nails-01.jpg",
    alt: "Hands with deep wine-coloured manicured nails resting in a white spa bowl",
    category: "Nails",
    width: 1200,
    height: 800,
  },
  {
    src: "/images/gallery/skin-01.jpg",
    alt: "Close-up of a woman with clear, glowing skin resting her hand against her cheek",
    category: "Skin",
    width: 1200,
    height: 1494,
  },
  {
    src: "/images/gallery/grooming-01.jpg",
    alt: "Barber shaping a man's beard line along the jaw with a straight razor",
    category: "Grooming",
    width: 1200,
    height: 1800,
  },
];

/** Filter chips, derived from the images so the two can never drift apart. */
export const galleryCategories = [
  "All",
  ...Array.from(new Set(galleryImages.map((image) => image.category))),
];

// Both frames are the same client in the same session, shot by the same
// photographer, so the slider compares like with like. Both files are
// optimised to exactly 1600x900 so the wipe lines up.
export const beforeAfterPairs = [
  {
    id: "curl-shape-up",
    label: "Curl shape-up",
    before: {
      src: "/images/before-after/curls-before.jpg",
      alt: "Client's curls loose and unshaped before the cut, stylist assessing the length",
    },
    after: {
      src: "/images/before-after/curls-after.jpg",
      alt: "The same client after the cut, curls shaped and lifted into a defined round silhouette",
    },
  },
];

// The hero file itself is imported statically in components/Hero.jsx — that is
// what lets next/image build a blur placeholder for it — so only the alt text
// lives here, and the path is never written down twice.
export const heroImage = {
  alt: "Woman in a white-and-gold Kerala saree with temple jewellery and jasmine in her hair, lit by warm afternoon light",
};

export const interiorImages = [
  {
    src: "/images/interior/collection.jpg",
    alt: "Salon interior with tan leather chairs, a wood counter and a trailing plant in low afternoon sun",
  },
  {
    src: "/images/interior/location.jpg",
    alt: "Warmly lit salon floor seen through glass doors, styling chairs under brass pendant lamps",
  },
];

export default galleryImages;
