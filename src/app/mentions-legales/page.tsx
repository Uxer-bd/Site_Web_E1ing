import { site } from "@/config";
import { pageMetadata } from "@/lib/seo";
import PageHero from "@/components/PageHero";

export const metadata = pageMetadata("Mentions légales", `Mentions légales du site ${site.name}.`, "/mentions-legales/");

export default function Legal() {
  const l = site.legal;
  const rows: [string, string][] = [
    ["Raison sociale", l.companyName || site.name], ["Forme juridique", l.legalForm], ["Immatriculation (RCCM / IFU)", l.registration],
    ["Siège social", l.headOffice || [site.address.city, site.address.country].join(", ")], ["Directeur de la publication", l.publisher], ["Hébergeur du site", l.host],
  ];
  return (
    <>
      <PageHero title="Mentions légales" />
      <section className="section">
        <div className="container prose">
          <dl>{rows.map(([k, v]) => (<div key={k} style={{ display: "contents" }}><dt>{k}</dt><dd>{v || <span className="muted">À renseigner</span>}</dd></div>))}</dl>
          <h2>Propriété intellectuelle</h2>
          <p>Les textes, images et logos présentés sur ce site sont la propriété de {site.name}. Toute reproduction sans autorisation est interdite.</p>
          <h2>Données personnelles</h2>
          <p>Les informations saisies dans le formulaire de contact servent uniquement à répondre à votre demande.</p>
        </div>
      </section>
    </>
  );
}
