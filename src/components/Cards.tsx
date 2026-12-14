import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { Icon } from "./icons";
import type { Service, Project } from "@/config/types";

export function ServiceCard({ s }: { s: Service }) {
  return (
    <Link href={`/services/#${s.id}`} className="card">
      <span className="icon-badge"><Icon name={s.icon} size={28} /></span>
      <h3>{s.title}</h3>
      <p>{s.summary}</p>
      <span className="card__link">En savoir plus <ArrowRight size={16} /></span>
    </Link>
  );
}

export function ProjectCard({ p }: { p: Project }) {
  return (
    <article className="card project">
      <div className="project__top"><span className="pill">{p.category}</span></div>
      <div className="project__body">
        {p.location && <div className="project__place"><MapPin size={16} />{p.location}</div>}
        <h3>{p.title}</h3>
        <p>{p.summary}</p>
      </div>
    </article>
  );
}
