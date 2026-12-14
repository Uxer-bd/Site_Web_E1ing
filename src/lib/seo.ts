import type { Metadata } from "next";
import { site, siteUrl } from "@/config";

/** Métadonnées d'une page : titre, description, URL canonique, Open Graph (Facebook, LinkedIn). */
export function pageMetadata(title: string, description: string, path: string): Metadata {
  const url = `${siteUrl}${path}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "fr_FR",
      siteName: site.name,
      title: `${title} | ${site.name}`,
      description,
      url,
      images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: `${site.name} – ${site.tagline}` }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${site.name}`,
      description,
      images: ["/og-image.jpg"],
    },
  };
}
