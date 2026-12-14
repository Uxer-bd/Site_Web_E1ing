import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { site, services, projects, gallery } from "@/config";
import AboutVisual from "@/components/AboutVisual";
import { ServiceCard, ProjectCard } from "@/components/Cards";
import PartnerMarquee from "@/components/PartnerMarquee";
import Cta from "@/components/Cta";

export default function Home() {
  const g = gallery;
  const photos = site.hero.visual === "photos" && g.length >= 2;
  return (
    <>
      <section className="hero">
        <div className="container hero__grid">
          <div>
            <span className="eyebrow">{site.hero.eyebrow}</span>
            <h1>{site.hero.title}</h1>
            <p className="hero__subtitle">{site.hero.subtitle}</p>
            <div className="hero__actions">
              <Link href="/contact/" className="btn btn--orange">{site.hero.primaryCta}</Link>
              <Link href="/services/" className="btn btn--ghost">{site.hero.secondaryCta}</Link>
            </div>
          </div>
          {photos ? (
            <div className="hero__visual">
              <img className="photo-main" src={g[0].image} alt={g[0].alt} width={g[0].width} height={g[0].height} />
              <img className="photo-badge" src={g[1].image} alt={g[1].alt} width={g[1].width} height={g[1].height} />
            </div>
          ) : (
            <div className="hero__visual">
              <div className="logo-card">
                <img src="/logo-wide.png" alt={site.name} />
                {site.hero.badge && <span className="pill">{site.hero.badge}</span>}
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="stats" aria-label="Repères">
        <div className="container stats__grid">
          {site.stats.map((s) => (
            <div className="stat" key={s.label}><span className="stat__value">{s.value}</span><span className="stat__label">{s.label}</span></div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Nos services</span>
            <h2>{site.copy.servicesTitle}</h2>
            <p>{site.copy.servicesText}</p>
          </div>
          <div className="grid grid--4">{services.map((s) => <ServiceCard key={s.id} s={s} />)}</div>
        </div>
      </section>

      <section className="section section--mist">
        <div className="container split">
          <div>
            <span className="eyebrow">À propos</span>
            <h2>{site.tagline}</h2>
            <p>{site.about.intro[0]}</p>
            <p>{site.about.intro[1]}</p>
            <Link href="/a-propos/" className="btn btn--blue">Découvrir l&apos;entreprise</Link>
          </div>
          <AboutVisual which="home" />
        </div>
      </section>

      {projects.length > 0 && (
      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Réalisations</span>
            <h2>{site.copy.projectsTitle}</h2>
          </div>
          <div className="grid grid--3">{projects.map((p) => <ProjectCard key={p.id} p={p} />)}</div>
          <p style={{ marginTop: "2rem" }}><Link href="/realisations/" className="card__link">Voir toutes les réalisations <ArrowRight size={16} /></Link></p>
        </div>
      </section>
      )}

      <section className="section section--sand">
        <div className="container">
          <div className="section-head section-head--center">
            <span className="eyebrow">Partenaires</span>
            <h2>Ils nous font confiance</h2>
          </div>
          <PartnerMarquee />
        </div>
      </section>
      <Cta />
    </>
  );
}
