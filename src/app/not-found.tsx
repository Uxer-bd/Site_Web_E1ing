import Link from "next/link";
import PageHero from "@/components/PageHero";

export default function NotFound() {
  return (
    <>
      <PageHero title="Page introuvable" text="La page demandée n'existe pas ou a été déplacée." />
      <section className="section"><div className="container"><Link href="/" className="btn btn--blue">Retour à l&apos;accueil</Link></div></section>
    </>
  );
}
