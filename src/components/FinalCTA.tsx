import Image from "next/image";
import { InstagramIcon, WhatsAppIcon } from "./Icons";
import { instagramUrl, whatsappUrl } from "@/lib/site";

export function FinalCTA() {
  return (
    <section className="s" id="cta" style={{ paddingTop: 40, paddingBottom: 80 }}>
      <div className="wrap">
        <div className="cta-card reveal">
          <Image src="/mascot.png" alt="" width={220} height={220} className="cta-mascot" />
          <span className="eyebrow"><span className="dot" style={{ background: "var(--mw-orange-400)" }} /> Vamos começar</span>
          <h2>Pronto para um site que trabalha por você?</h2>
          <p>Conta o que você faz e a gente desenha uma proposta sob medida em até 1 dia útil. Sem compromisso.</p>
          <div className="actions">
            <a className="btn wa-btn" href={whatsappUrl("Olá! Vim pelo site da Mwebchat e quero um orçamento.")} target="_blank" rel="noreferrer">
              <WhatsAppIcon /> Pedir orçamento no WhatsApp
            </a>
            <a className="btn btn-ghost" href={instagramUrl} target="_blank" rel="noreferrer" style={{ borderColor: "rgba(255,255,255,.25)", color: "white" }}>
              <InstagramIcon /> @mwebchat
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
