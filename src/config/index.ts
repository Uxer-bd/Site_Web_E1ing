/**
 * Point d'entrée de la configuration.
 *
 * Un seul code, plusieurs entreprises : chaque entreprise a son dossier dans /content
 * (site.json, services.json, projects.json, partners.json, gallery.json).
 * Pour ajouter une entreprise : créer content/<clé>/ (mêmes fichiers + assets/), l'importer ici
 * et la déclarer dans `bundles`. On choisit le site à construire avec NEXT_PUBLIC_SITE.
 */
import type { SiteBundle } from "./types";

import ndSite from "../../content/nd-energy/site.json";
import ndServices from "../../content/nd-energy/services.json";
import ndProjects from "../../content/nd-energy/projects.json";
import ndPartners from "../../content/nd-energy/partners.json";
import ndGallery from "../../content/nd-energy/gallery.json";

import e1Site from "../../content/e1ing/site.json";
import e1Services from "../../content/e1ing/services.json";
import e1Projects from "../../content/e1ing/projects.json";
import e1Partners from "../../content/e1ing/partners.json";
import e1Gallery from "../../content/e1ing/gallery.json";

const bundles: Record<string, SiteBundle> = {
  "nd-energy": {
    site: ndSite,
    services: ndServices,
    projects: ndProjects,
    partners: ndPartners,
    gallery: ndGallery,
  },
  e1ing: {
    site: e1Site,
    services: e1Services,
    projects: e1Projects,
    partners: e1Partners,
    gallery: e1Gallery,
  },
};

const key = process.env.NEXT_PUBLIC_SITE ?? "nd-energy";
const bundle = bundles[key];

if (!bundle) {
  throw new Error(
    `Site inconnu : "${key}". Valeurs possibles : ${Object.keys(bundles).join(", ")}.`
  );
}

export const { site, services, projects, partners, gallery } = bundle;

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");
export const formEndpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT ?? "";

export const nav = [
  { href: "/", label: "Accueil" },
  { href: "/a-propos/", label: "À propos" },
  { href: "/services/", label: "Services" },
  { href: "/realisations/", label: "Réalisations" },
  { href: "/partenaires/", label: "Partenaires" },
  { href: "/contact/", label: "Contact" },
];

/** Numéro WhatsApp réduit aux chiffres (format international sans « + »). */
export const whatsappNumber = site.contact.whatsapp.replace(/\D/g, "");
export const whatsappLink = (message = "Bonjour, je souhaite obtenir des informations.") =>
  whatsappNumber ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}` : "";
