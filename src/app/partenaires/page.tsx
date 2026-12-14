import { partners, site } from "@/config";
import { pageMetadata } from "@/lib/seo";
import PageHero from "@/components/PageHero";
import PartnerMarquee from "@/components/PartnerMarquee";
import Cta from "@/components/Cta";
import type { Partner } from "@/config/types";

export const metadata = pageMetadata("Partenaires", `Les clients de référence et les fournisseurs partenaires de ${site.name}.`, "/partenaires/");

function List({ title, items }: { title: string; items: Partner[] }) {
  return (
    <>
      <h2>{title}</h2>
      <div className="grid grid--4" style={{ marginBottom: "3rem" }}>
        {items.map((p) => (
          <div className="card" key={p.name}>
            {p.logo && <img src={p.logo} alt={p.name} style={{ maxHeight: 48, marginBottom: "1rem" }} />}
            <h3>{p.name}</h3>{p.role && <p>{p.role}</p>}
          </div>
        ))}
      </div>
    </>
  );
}

export default function Partenaires() {
  return (
    <>
      <PageHero eyebrow="Partenaires" title="Ils nous font confiance" text="Des partenaires nationaux et internationaux, des clients de référence." />
      <section className="section">
        <div className="container">
          <PartnerMarquee />
          <div style={{ height: "3rem" }} />
          <List title="Références" items={partners.references} />
          {partners.suppliers.length > 0 && <List title="Fournisseurs et marques" items={partners.suppliers} />}
        </div>
      </section>
      <Cta />
    </>
  );
}
