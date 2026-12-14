import { site } from "@/config";
import AboutVisual from "@/components/AboutVisual";
import { pageMetadata } from "@/lib/seo";
import PageHero from "@/components/PageHero";
import { Icon } from "@/components/icons";
import Cta from "@/components/Cta";

export const metadata = pageMetadata("À propos", site.copy.aboutSeo, "/a-propos/");

export default function About() {
  const { about, complementarity: c } = site;
  return (
    <>
      <PageHero eyebrow="À propos" title={`Qui est ${site.name} ?`} text={site.tagline} />
      <section className="section">
        <div className="container split">
          <div>
            {about.intro.map((t, i) => <p key={i}>{t}</p>)}
            <div className="callout"><strong>{about.missionLabel}</strong><p>{about.mission}</p></div>
          </div>
          <AboutVisual which="page" />
        </div>
      </section>
      <section className="section section--mist">
        <div className="container">
          <div className="section-head"><span className="eyebrow">Nos atouts</span><h2>Ce qui fait notre force</h2></div>
          <div className="grid grid--3">
            {about.strengths.map((s) => (
              <div className="card" key={s.title}>
                <span className="icon-badge"><Icon name={s.icon} size={28} /></span>
                <h3>{s.title}</h3><p>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="section-head"><h2>{c.title}</h2><p>{c.text}</p></div>
          <div className="duo">
            {[c.left, c.right].map((s) => (
              <div className="duo__side" key={s.label}>
                <div className="duo__head"><strong>{s.label}</strong><span>{s.role}</span></div>
                <ul>{s.items.map((i) => <li key={i}>{i}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Cta />
    </>
  );
}
