import { services, site } from "@/config";
import { pageMetadata } from "@/lib/seo";
import PageHero from "@/components/PageHero";
import { Icon } from "@/components/icons";
import Cta from "@/components/Cta";

export const metadata = pageMetadata("Services", site.copy.servicesSeo, "/services/");

export default function Services() {
  return (
    <>
      <PageHero eyebrow="Services" title={site.copy.servicesHeroTitle} text={site.copy.servicesHeroText} />
      <section className="section section--mist">
        <div className="container">
          {services.map((s) => (
            <article className="service" id={s.id} key={s.id}>
              <span className="icon-badge"><Icon name={s.icon} size={34} /></span>
              <div>
                <h2>{s.title}</h2>
                <p>{s.summary}</p>
                <ul className="checklist">{s.details.map((d) => <li key={d}>{d}</li>)}</ul>
              </div>
            </article>
          ))}
        </div>
      </section>
      <Cta />
    </>
  );
}
