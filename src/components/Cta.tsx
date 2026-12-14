import Link from "next/link";
import { whatsappNumber, whatsappLink, site } from "@/config";

export default function Cta() {
  return (
    <section className="cta">
      <div className="container cta__inner">
        <div>
          <h2>{site.copy.ctaTitle}</h2>
          <p>{site.copy.ctaText}</p>
        </div>
        <div style={{ display: "flex", gap: "0.8rem", flexWrap: "wrap" }}>
          <Link href="/contact/" className="btn btn--blue">Demander un devis</Link>
          {whatsappNumber && <a href={whatsappLink("Bonjour, je souhaite un devis.")} className="btn btn--ghost" style={{ color: "var(--ink)", borderColor: "var(--ink)" }} target="_blank" rel="noopener noreferrer">WhatsApp</a>}
        </div>
      </div>
    </section>
  );
}
