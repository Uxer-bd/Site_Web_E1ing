import { site, siteUrl } from "@/config";

export default function JsonLd() {
  const sameAs = Object.values(site.social).filter(Boolean);
  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": site.copy.schemaType,
    name: site.name,
    description: site.description,
    url: siteUrl,
    logo: `${siteUrl}/logo.png`,
    image: `${siteUrl}/og-image.jpg`,
    address: { "@type": "PostalAddress", addressLocality: site.address.city, addressCountry: site.address.countryCode },
    areaServed: site.copy.areaServed,
  };
  if (site.address.street) (data.address as Record<string, unknown>).streetAddress = site.address.street;
  if (site.contact.phone) data.telephone = site.contact.phone;
  if (site.contact.email) data.email = site.contact.email;
  if (sameAs.length) data.sameAs = sameAs;
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
