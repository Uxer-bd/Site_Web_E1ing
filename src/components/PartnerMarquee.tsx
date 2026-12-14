import { partners } from "@/config";

export default function PartnerMarquee() {
  const items = [...partners.references, ...partners.suppliers];
  const row = [...items, ...items];
  return (
    <div className="marquee" aria-label="Nos partenaires et références">
      <div className="marquee__track">
        {row.map((p, i) => (
          <div className="partner-chip" key={i} aria-hidden={i >= items.length ? true : undefined}>
            {p.logo ? <img src={p.logo} alt={p.name} /> : <strong>{p.name}</strong>}
            {p.role && <span>{p.role}</span>}
          </div>
        ))}
      </div>
    </div>
  );
}
