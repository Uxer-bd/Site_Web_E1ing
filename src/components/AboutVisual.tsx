import { gallery, site } from "@/config";

/** Photo si l'entreprise en a, sinon un encadré avec sa vision. */
export default function AboutVisual({ which }: { which: "home" | "page" }) {
  const index = (which === "home" ? site.about.photoHome : site.about.photoPage) ?? 0;
  const g = gallery.length ? gallery[index % gallery.length] : null;
  if (g) {
    return (
      <div className="photo-frame">
        <img src={g.image} alt={g.alt} width={g.width} height={g.height} loading="lazy" />
      </div>
    );
  }
  return (
    <div className="vision-panel">
      {site.logoShape === "wide" ? <img className="vision-panel__wide" src="/logo-wide.png" alt={site.name} /> : <img src="/logo.png" alt="" width={72} height={72} />}
      <strong>{site.about.missionLabel}</strong>
      <p>{site.about.mission}</p>
    </div>
  );
}
