import Link from "next/link";
import { Mascot } from "./Mascot";
import { InstagramIcon, MailIcon, WhatsAppIcon } from "./Icons";
import { instagramUrl, mailtoUrl, NAV, SITE, whatsappUrl } from "@/lib/site";

export function Footer() {
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="foot-grid">
          <div>
            <Link href="/" className="brand">
              <span className="brand-mark"><Mascot size={28} /></span>
              <span className="brand-name">m<span className="mw-accent">web</span>chat</span>
            </Link>
            <p className="desc">Sites, landing pages e portfólios que valorizam o trabalho de profissionais e pequenas empresas.</p>
            <div className="socials">
              <a href={whatsappUrl()} aria-label="WhatsApp" target="_blank" rel="noreferrer"><WhatsAppIcon /></a>
              <a href={instagramUrl} aria-label="Instagram" target="_blank" rel="noreferrer"><InstagramIcon /></a>
              <a href={mailtoUrl} aria-label="Email"><MailIcon /></a>
            </div>
          </div>

          <div>
            <h4>Serviços</h4>
            <div className="links">
              <a href="#pricing">Landing Pages</a>
              <a href="#pricing">Sites institucionais</a>
              <a href="#pricing">Portfólio online</a>
              <a href="#platform">Multiatendimento</a>
              <a href="#cta">Manutenção</a>
            </div>
          </div>

          <div>
            <h4>{SITE.brand}</h4>
            <div className="links">
              {NAV.map((n) => <a key={n.href} href={n.href}>{n.label}</a>)}
            </div>
          </div>

          <div>
            <h4>Contato</h4>
            <div className="links">
              <a href={whatsappUrl()} target="_blank" rel="noreferrer">WhatsApp</a>
              <a href={instagramUrl} target="_blank" rel="noreferrer">Instagram</a>
              <a href={mailtoUrl}>{SITE.email}</a>
            </div>
          </div>
        </div>

        <div className="foot-bottom">
          <div>© {new Date().getFullYear()} {SITE.brand}. Todos os direitos reservados.</div>
          <div>Feito com 🧡 no Brasil</div>
        </div>
      </div>
    </footer>
  );
}
