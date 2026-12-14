import { MapPin, Phone, Mail } from "lucide-react";
import { site, services, whatsappNumber, whatsappLink } from "@/config";
import { pageMetadata } from "@/lib/seo";
import PageHero from "@/components/PageHero";
import ContactForm from "@/components/ContactForm";
import { WhatsappIcon } from "@/components/icons";

export const metadata = pageMetadata("Contact", `Contactez ${site.name} à Bobo-Dioulasso pour un devis ou une information.`, "/contact/");

export default function Contact() {
  const { contact, address } = site;
  const place = [address.street, address.city, address.country].filter(Boolean).join(", ");
  return (
    <>
      <PageHero eyebrow="Contact" title="Parlons de votre projet" text="Décrivez-nous votre besoin : nous revenons vers vous rapidement." />
      <section className="section">
        <div className="container contact-grid">
          <div>
            <ul className="info-list">
              <li><span className="icon-badge"><MapPin size={22} /></span><div><strong>Adresse</strong>{place}</div></li>
              {contact.phone && <li><span className="icon-badge"><Phone size={22} /></span><div><strong>Téléphone</strong><a href={`tel:${contact.phone.replace(/\s/g, "")}`}>{contact.phone}</a></div></li>}
              {contact.email && <li><span className="icon-badge"><Mail size={22} /></span><div><strong>E-mail</strong><a href={`mailto:${contact.email}`}>{contact.email}</a></div></li>}
              {whatsappNumber && <li><span className="icon-badge"><WhatsappIcon size={22} /></span><div><strong>WhatsApp</strong><a href={whatsappLink("Bonjour, je souhaite des informations.")} target="_blank" rel="noopener noreferrer">Nous écrire</a></div></li>}
            </ul>
          </div>
          <ContactForm services={services.map((s) => s.title)} />
        </div>
      </section>
    </>
  );
}
