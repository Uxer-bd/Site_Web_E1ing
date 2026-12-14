import type { Metadata, Viewport } from "next";
import type { CSSProperties } from "react";
import "./globals.css";
import { site, siteUrl } from "@/config";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import JsonLd from "@/components/JsonLd";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: `${site.name} | ${site.tagline}`, template: `%s | ${site.name}` },
  description: site.description,
  keywords: site.keywords,
  applicationName: site.name,
  openGraph: {
    type: "website", locale: "fr_FR", siteName: site.name, title: site.name, description: site.description,
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: site.name }],
  },
  twitter: { card: "summary_large_image", title: site.name, description: site.description, images: ["/og-image.jpg"] },
  robots: { index: true, follow: true },
};
export const viewport: Viewport = { themeColor: site.theme.blueDark, width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const t = site.theme;
  const vars = {
    "--blue": t.blue, "--blue-dark": t.blueDark, "--blue-deep": t.blueDeep, "--orange": t.orange,
    "--orange-dark": t.orangeDark, "--ink": t.ink, "--mist": t.mist, "--sand": t.sand,
    "--logo-radius": site.logoShape === "square" ? "10px" : "50%",
  } as CSSProperties;
  return (
    <html lang="fr" style={vars} className={site.decor === "plain" ? "decor-plain" : undefined}>
      <body>
        <a className="skip-link" href="#contenu">Aller au contenu</a>
        <Header />
        <main id="contenu">{children}</main>
        <Footer />
        <WhatsAppButton />
        <JsonLd />
      </body>
    </html>
  );
}
