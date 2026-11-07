import siteConfig from "@/data/siteConfig";
import { allServices } from "@/data/services";

/**
 * HairSalon JSON-LD, built entirely from siteConfig + services so the
 * structured data can never drift from what the page shows.
 */
export default function StructuredData() {
  const prices = allServices.map((service) => service.price).filter(Boolean);
  const data = {
    "@context": "https://schema.org",
    "@type": "HairSalon",
    name: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.url,
    telephone: siteConfig.phone,
    email: siteConfig.email,
    image: `${siteConfig.url}${siteConfig.ogImage}`,
    priceRange: prices.length
      ? `${siteConfig.currency}${Math.min(...prices)}–${siteConfig.currency}${Math.max(...prices)}`
      : undefined,
    currenciesAccepted: "INR",
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address.lines.join(", "),
      addressLocality: siteConfig.address.locality,
      addressRegion: siteConfig.address.region,
      postalCode: siteConfig.address.postalCode,
      addressCountry: siteConfig.address.country,
    },
    geo: siteConfig.address.geo
      ? {
          "@type": "GeoCoordinates",
          latitude: siteConfig.address.geo.lat,
          longitude: siteConfig.address.geo.lng,
        }
      : undefined,
    hasMap: siteConfig.address.mapsLink || undefined,
    sameAs: siteConfig.socials.map((social) => social.href),
    openingHoursSpecification: siteConfig.hours
      .filter((entry) => entry.open && entry.close)
      .map((entry) => ({
        "@type": "OpeningHoursSpecification",
        dayOfWeek: `https://schema.org/${entry.label}`,
        opens: entry.open,
        closes: entry.close,
      })),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Service menu",
      itemListElement: allServices.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.name,
          description: service.description,
          category: service.categoryName,
        },
        price: service.price,
        priceCurrency: "INR",
      })),
    },
  };

  return (
    <script
      type="application/ld+json"
      // Structured data is static, built from our own data files.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
