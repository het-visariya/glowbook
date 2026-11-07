// Every service the salon offers. `price` is a number in the site currency;
// `priceFrom` marks "from ₹X" pricing. `featured` picks the signature three.

export const serviceCategories = [
  {
    id: "hair",
    name: "Hair",
    icon: "scissors",
    tone: "brand",
    items: [
      {
        id: "haircut-styling",
        name: "Haircut & Styling",
        price: 1200,
        priceFrom: false,
        duration: 45,
        description: "Consultation, wash, precision cut and blow-dry finish.",
      },
      {
        id: "signature-blowout",
        name: "Signature Blowout",
        price: 900,
        priceFrom: false,
        duration: 40,
        description: "Scalp massage, wash and long-lasting volume styling.",
      },
      {
        id: "global-colour",
        name: "Global Hair Colour",
        price: 3500,
        priceFrom: true,
        duration: 120,
        description: "Ammonia-free colour for full coverage and rich shine.",
      },
      {
        id: "balayage",
        name: "Balayage",
        price: 6500,
        priceFrom: true,
        duration: 180,
        description:
          "Hand-painted highlights for a soft, natural gradient, plus gloss.",
        featured: true,
        image: "/images/services/balayage.jpg",
        imageAlt:
          "Caramel balayage hand-painted through wavy shoulder-length hair, seen in three-quarter view",
        blurb: "Hand-painted highlights with a soft, natural gradient.",
      },
      {
        id: "keratin",
        name: "Keratin Treatment",
        price: 5500,
        priceFrom: true,
        duration: 150,
        description: "Smooths frizz and adds shine for up to 4 months.",
      },
      {
        id: "hair-spa",
        name: "Hair Spa Ritual",
        price: 1800,
        priceFrom: false,
        duration: 60,
        description: "Deep-conditioning mask, steam and relaxing head massage.",
      },
    ],
  },
  {
    id: "skin",
    name: "Skin",
    icon: "sparkles",
    tone: "accent",
    items: [
      {
        id: "hydra-glow",
        name: "Hydra-Glow Facial",
        price: 3200,
        priceFrom: false,
        duration: 60,
        description:
          "Deep cleanse, exfoliation and hyaluronic infusion for instant glow.",
        featured: true,
        image: "/images/services/hydra-glow-facial.jpg",
        imageAlt:
          "Client in a towel headwrap having a cream hydrating mask smoothed over her cheek",
        blurb: "Deep cleanse and hyaluronic infusion for instant glow.",
      },
      {
        id: "de-tan",
        name: "De-Tan Facial",
        price: 2200,
        priceFrom: false,
        duration: 50,
        description: "Brightening treatment that lifts tan and evens skin tone.",
      },
      {
        id: "clean-up",
        name: "Clean-Up",
        price: 1200,
        priceFrom: false,
        duration: 40,
        description: "Quick cleanse, steam, extraction and calming mask.",
      },
    ],
  },
  {
    id: "nails",
    name: "Nails",
    icon: "hand",
    tone: "brand",
    items: [
      {
        id: "classic-manicure",
        name: "Classic Manicure",
        price: 700,
        priceFrom: false,
        duration: 40,
        description: "Shaping, cuticle care, hand massage and polish.",
      },
      {
        id: "spa-pedicure",
        name: "Spa Pedicure",
        price: 1100,
        priceFrom: false,
        duration: 50,
        description: "Soak, scrub, callus care, massage and polish.",
      },
      {
        id: "gel-polish",
        name: "Gel Polish",
        price: 1200,
        priceFrom: false,
        duration: 45,
        description: "Chip-resistant gel colour that lasts up to 3 weeks.",
      },
      {
        id: "nail-extensions",
        name: "Nail Extensions & Art",
        price: 2000,
        priceFrom: true,
        duration: 90,
        description: "Gel or acrylic extensions with custom nail art.",
      },
    ],
  },
  {
    id: "makeup-bridal",
    name: "Makeup & Bridal",
    icon: "crown",
    tone: "accent",
    items: [
      {
        id: "party-makeup",
        name: "Party Makeup",
        price: 3500,
        priceFrom: false,
        duration: 60,
        description: "Soft glam or bold evening look, including lashes.",
      },
      {
        id: "engagement-look",
        name: "Engagement Look",
        price: 9000,
        priceFrom: false,
        duration: 120,
        description: "HD makeup, hairstyling and draping for your engagement.",
      },
      {
        id: "bridal-hd",
        name: "Bridal Makeup (HD)",
        price: 18000,
        priceFrom: true,
        duration: 180,
        description:
          "Full bridal look with hairstyling, draping and trial session.",
        featured: true,
        image: "/images/services/bridal-makeup.jpg",
        imageAlt:
          "Bride in finished HD makeup with a gold maang tikka, nath and layered temple necklace",
        blurb: "A full bridal look, with hairstyling, draping and a trial.",
      },
    ],
  },
  {
    id: "lashes-brows",
    name: "Lashes & Brows",
    icon: "eye",
    tone: "brand",
    items: [
      {
        id: "eyebrow-threading",
        name: "Eyebrow Threading",
        price: 100,
        priceFrom: false,
        duration: 10,
        description: "Clean, defined brows shaped to your face.",
      },
      {
        id: "lash-lift",
        name: "Lash Lift & Tint",
        price: 2500,
        priceFrom: false,
        duration: 45,
        description:
          "Semi-permanent curl and colour for natural lashes. Patch test required.",
      },
      {
        id: "brow-lamination",
        name: "Brow Lamination",
        price: 2200,
        priceFrom: false,
        duration: 40,
        description: "Brushed-up, fuller-looking brows that hold their shape.",
      },
    ],
  },
  {
    id: "mens-grooming",
    name: "Men's Grooming",
    icon: "razor",
    tone: "accent",
    items: [
      {
        id: "mens-haircut",
        name: "Men's Haircut",
        price: 600,
        priceFrom: false,
        duration: 30,
        description: "Cut, wash and styling with product finish.",
      },
      {
        id: "beard-sculpt",
        name: "Beard Sculpt",
        price: 400,
        priceFrom: false,
        duration: 20,
        description: "Trim, shape, hot towel and beard oil.",
      },
      {
        id: "mens-facial",
        name: "Men's Facial",
        price: 1800,
        priceFrom: false,
        duration: 45,
        description: "Oil-control cleanse, exfoliation and hydrating mask.",
      },
    ],
  },
];

/** Flat list of every service, each tagged with its category. */
export const allServices = serviceCategories.flatMap((category) =>
  category.items.map((item) => ({
    ...item,
    categoryId: category.id,
    categoryName: category.name,
  }))
);

/** The three signature services shown in the featured section. */
export const featuredServices = allServices.filter((item) => item.featured);

export function getServiceById(id) {
  return allServices.find((item) => item.id === id) || null;
}

export default serviceCategories;
