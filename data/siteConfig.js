// Single source of truth for everything about the business.
// Nothing here may be duplicated inside a component.

export const siteConfig = {
  // Fictional salon used for a portfolio / pitch demo. When true the site
  // renders a small "Demo project — fictional salon" note.
  demoMode: true,

  name: "Aurelia Salon & Studio",
  shortName: "Aurelia",
  tagline: "Where every look tells your story.",
  description:
    "A boutique hair, skin and bridal studio in the heart of Indiranagar. Expert stylists, premium products and a calm space made for you.",
  area: "Indiranagar, Bengaluru",

  address: {
    lines: ["2nd Floor, 14 Lotus Arcade", "100 Feet Road, Indiranagar", "Bengaluru 560038"],
    locality: "Bengaluru",
    region: "Karnataka",
    postalCode: "560038",
    country: "IN",
    note: "(fictional)",
    // [TODO: owner to supply a Google Maps link] — the location section falls
    // back to a styled static placeholder while this is empty.
    mapsLink: "",
    geo: null, // [TODO: latitude / longitude for JSON-LD, if available]
  },

  phone: "+91 83694 77594",
  phoneHref: "tel:+910000012345",
  whatsapp: "918369477594",
  email: "hello@aurelia-salon.example",

  // 0 = Sunday, to match Date.prototype.getDay().
  hours: [
    { day: 0, label: "Sunday", open: "11:00", close: "18:00" },
    { day: 1, label: "Monday", open: "10:00", close: "20:00" },
    { day: 2, label: "Tuesday", open: null, close: null },
    { day: 3, label: "Wednesday", open: "10:00", close: "20:00" },
    { day: 4, label: "Thursday", open: "10:00", close: "20:00" },
    { day: 5, label: "Friday", open: "10:00", close: "21:00" },
    { day: 6, label: "Saturday", open: "09:30", close: "21:00" },
  ],

  socials: [
    { name: "Instagram", href: "https://instagram.com/", icon: "instagram" },
    { name: "Facebook", href: "https://facebook.com/", icon: "facebook" },
  ],

  currency: "₹",
  locale: "en-IN",
  language: "English only",

  booking: {
    // "whatsapp" | "phone" | "email" | "external"
    method: "whatsapp",
    externalUrl: "",
    depositPolicy:
      "No deposit for regular services. 20% advance for bridal and engagement bookings.",
    cancellationPolicy:
      "Free cancellation or rescheduling up to 24 hours before your appointment. Late arrivals beyond 15 minutes may need to be rescheduled.",
    slotStepMinutes: 30,
    monthsAhead: 2,
  },

  policies: [
    {
      title: "Deposit",
      body: "No deposit for regular services. 20% advance for bridal and engagement bookings.",
    },
    {
      title: "Cancellation",
      body: "Free cancellation or rescheduling up to 24 hours before your appointment.",
    },
    {
      title: "Late arrival",
      body: "Arriving more than 15 minutes late may mean we have to reschedule you.",
    },
    {
      title: "Patch test",
      body: "A patch test is required at least 48 hours before any first-time colour, lash or brow tint.",
    },
  ],

  nav: [
    { label: "Services", href: "#services" },
    { label: "Gallery", href: "#portfolio" },
    { label: "Team", href: "#team" },
    { label: "Reviews", href: "#reviews" },
    { label: "Contact", href: "#contact" },
  ],

  footerLinks: [
    { label: "Services", href: "#services" },
    { label: "Full menu", href: "#all-services" },
    { label: "Offers", href: "#offers" },
    { label: "Gallery", href: "#portfolio" },
    { label: "Hours & location", href: "#location" },
    { label: "FAQ", href: "#faq" },
  ],

  cta: {
    primary: { label: "Book Appointment", href: "#booking" },
    secondary: { label: "View Services", href: "#services" },
  },

  // [TODO: confirm the production domain before launch]
  url: "https://aurelia-salon.example",
  ogImage: "/images/og/og-image.jpg",
};

export default siteConfig;
