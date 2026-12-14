import Link from "next/link";
import { MapPin, Phone, Mail } from "lucide-react";
import { site, nav } from "@/config";
import { FacebookIcon, LinkedinIcon } from "./icons";

export default function Footer() {
  const { contact, social, address } = site;
  const place = [address.street, address.city, address.country].filter(Boolean).join(", ");
  return (
    <footer className="site-footer">
      <div className="container footer__grid">
        <div>
          {site.logoShape === "wide" ? (
            <div className="footer__brand footer__brand--wide"><img src="/logo-wide.png" alt={site.name} /></div>
          ) : (
            <div className="footer__brand"><img src="/logo.png" alt="" /><strong>{site.name}</strong></div>
          )}
          <p>{/[.!?]$/.test(site.tagline) ? site.tagline : `${site.tagline}.`}</p>
          <div className="socials">
            {social.facebook && <a href={social.facebook} aria-label="Facebook" target="_blank" rel="noopener noreferrer"><FacebookIcon size={20} /></a>}
            {social.linkedin && <a href={social.linkedin} aria-label="LinkedIn" target="_blank" rel="noopener noreferrer"><LinkedinIcon size={20} /></a>}
          </div>
        </div>
        <div>
          <h3>Navigation</h3>
          <ul>{nav.map((n) => <li key={n.href}><Link href={n.href}>{n.label}</Link></li>)}</ul>
        </div>
        <div>
          <h3>Contact</h3>
          <ul className="footer__contact">
            <li><MapPin size={18} /><span>{place}</span></li>
            {contact.phone && <li><Phone size={18} /><a href={`tel:${contact.phone.replace(/\s/g, "")}`}>{contact.phone}</a></li>}
            {contact.email && <li><Mail size={18} /><a href={`mailto:${contact.email}`}>{contact.email}</a></li>}
          </ul>
        </div>
      </div>
      <div className="container footer__bottom">
        <span>© {new Date().getFullYear()} {site.name}. Tous droits réservés.</span>
        <Link href="/mentions-legales/">Mentions légales</Link>
      </div>
    </footer>
  );
}
