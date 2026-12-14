import { projects, gallery, site } from "@/config";
import { pageMetadata } from "@/lib/seo";
import PageHero from "@/components/PageHero";
import { ProjectCard } from "@/components/Cards";
import Cta from "@/components/Cta";

export const metadata = pageMetadata("Réalisations", site.copy.projectsSeo, "/realisations/");

export default function Realisations() {
  return (
    <>
      <PageHero eyebrow="Réalisations" title={site.copy.projectsHeroTitle} text={site.copy.projectsHeroText} />
      <section className="section">
        <div className="container grid grid--3">{projects.map((p) => <ProjectCard key={p.id} p={p} />)}</div>
      </section>
      {gallery.length > 0 && (
      <section className="section section--mist">
        <div className="container">
          <div className="section-head"><span className="eyebrow">Galerie</span><h2>Sur le terrain</h2></div>
          <div className="gallery">
            {gallery.map((g) => (
              <figure key={g.image}>
                <img src={g.image} alt={g.alt} width={g.width} height={g.height} loading="lazy" />
                <figcaption>{g.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
      )}
      <Cta />
    </>
  );
}
