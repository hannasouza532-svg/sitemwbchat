import { WhatsAppIcon } from "./Icons";
import { whatsappUrl } from "@/lib/site";

export function FloatingWhatsApp() {
  return (
    <a
      className="wa-float"
      href={whatsappUrl("Olá! Vim pelo site da Mwebchat.")}
      aria-label="Conversar no WhatsApp"
      target="_blank"
      rel="noreferrer"
    >
      <WhatsAppIcon />
    </a>
  );
}
