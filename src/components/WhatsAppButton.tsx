import { whatsappNumber, whatsappLink, site } from "@/config";
import { WhatsappIcon } from "./icons";

export default function WhatsAppButton() {
  if (!whatsappNumber) return null;
  return (
    <a className="whatsapp-float" href={whatsappLink(`Bonjour ${site.name}, je souhaite des informations.`)} target="_blank" rel="noopener noreferrer" aria-label="Nous écrire sur WhatsApp">
      <WhatsappIcon size={30} />
    </a>
  );
}
