import { ArrowIcon, CheckIcon, WhatsAppIcon } from "./Icons";
import { Mascot } from "./Mascot";
import { whatsappUrl } from "@/lib/site";

export function Hero() {
  return (
    <section className="hero">
      <div className="wrap hero-grid">
        <div>
          <div className="hero-pill">
            <span className="badge">novo</span>
            Sites, landing pages &amp; portfólios profissionais
          </div>

          <h1 className="hero-title">
            Seu trabalho merece um site <span className="accent">à altura</span>.
          </h1>

          <p className="hero-sub">
            Na Mwebchat criamos landing pages e sites completos que mostram quem você é, o que faz e por que vale o que cobra — sem complicação, prontos para vender.
          </p>

          <div className="hero-actions">
            <a className="btn btn-primary btn-lg" href={whatsappUrl("Olá! Quero um orçamento de site/landing page.")} target="_blank" rel="noreferrer">
              <WhatsAppIcon /> Pedir orçamento no WhatsApp
            </a>
            <a className="btn btn-ghost btn-lg" href="#platform">
              Conhecer nossa plataforma <ArrowIcon />
            </a>
          </div>

          <div className="hero-actions" style={{ marginTop: 18 }}>
            <span className="note">
              <CheckIcon style={{ color: "#16A34A" }} /> Resposta em até 1 dia útil
            </span>
            <span className="note">
              <CheckIcon style={{ color: "#16A34A" }} /> Sem custo para a 1ª conversa
            </span>
          </div>

          <div className="hero-meta">
            <div className="stat">
              <div className="num">7 dias</div>
              <div className="lbl">Entrega média</div>
            </div>
            <div className="stat">
              <div className="num">100%</div>
              <div className="lbl">Responsivo</div>
            </div>
            <div className="stat">
              <div className="num">9.6/10</div>
              <div className="lbl">PageSpeed</div>
            </div>
          </div>
        </div>

        {/* Placeholder para o personagem que será adicionado depois — por enquanto, mascote */}
        <div className="mascot-stage" aria-hidden="false">
          <div className="mascot-blob" />
          <div className="mascot-img">
            <Mascot size={400} priority />
          </div>
        </div>
      </div>
    </section>
  );
}
