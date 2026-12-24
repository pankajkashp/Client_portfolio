import { site } from "./content";

const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? (vercelHost ? `https://${vercelHost}` : "http://localhost:3000")).replace(/\/$/, "");

export const description = "Turning potential into brands. Piyush Upadhyay is a video editor and AI video maker in Noida, India, cutting reels, ads, motion graphics and short films for brands worldwide.";

export const jsonLd = () => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: site.name,
      jobTitle: "Video editor and AI video maker",
      url: siteUrl,
      address: { "@type": "PostalAddress", addressLocality: "Noida", addressCountry: "IN" },
      sameAs: site.socials.map((s) => s.url),
    },
    {
      "@type": "ProfessionalService",
      "@id": `${siteUrl}/#service`,
      name: `${site.name} — Video editing`,
      url: siteUrl,
      image: `${siteUrl}/og.jpg`,
      founder: { "@id": `${siteUrl}/#person` },
      areaServed: "Worldwide",
      address: { "@type": "PostalAddress", addressLocality: "Noida", addressCountry: "IN" },
      serviceType: ["Video editing", "AI video", "Motion graphics", "Ad editing", "Short film editing"],
    },
  ],
});
