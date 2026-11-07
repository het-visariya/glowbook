import siteConfig from "@/data/siteConfig";

export default function robots() {
  // The demo build asks search engines to stay away: the salon is fictional
  // and should not be indexed as a real business.
  if (siteConfig.demoMode) {
    return {
      rules: [{ userAgent: "*", disallow: "/" }],
    };
  }

  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: `${siteConfig.url}/sitemap.xml`,
  };
}
