import Image from "next/image";
import { BoltIcon, BotIcon, PhoneIcon, TrendingUpIcon, WhatsAppIcon } from "./Icons";
import type { ReactNode } from "react";

interface Capability { ic: ReactNode; ttl: string; desc: string; }

const CAPS: Capability[] = [
  { ic: <WhatsAppIcon />,    ttl: "Múltiplos atendentes",    desc: "Vários atendentes em um só número de WhatsApp — sem perder o histórico." },
  { ic: <PhoneIcon />,       ttl: "Omnichannel",              desc: "WhatsApp, Instagram, Facebook, Rocket.Chat e TikTok no mesmo painel." },
  { ic: <BotIcon />,         ttl: "Chatbot inteligente",      desc: "Atende 24/7, qualifica leads e transfere para o humano só quando precisa." },
  { ic: <TrendingUpIcon />,  ttl: "Dashboard em tempo real", desc: "Métricas de atendimento, filas e desempenho da equipe a qualquer momento." },
  { ic: <BoltIcon />,        ttl: "Campanhas e automação",   desc: "Envio em massa, respostas rápidas e fluxos automatizados sob medida." },
];

function PadlockIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#16A34A" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="11" width="18" height="11" rx="2" />
      <path d="M7 11V7a5 5 0 0110 0v4" />
    </svg>
  );
}

export function Platform() {
  return (
    <section className="s" id="platform">
      <div className="wrap">
        <div className="s-head reveal">
          <span className="eyebrow"><span className="dot" /> Nossa plataforma</span>
          <h2>Mais que sites: atendemos seus clientes também.</h2>
          <p>O Mwebchat é nossa plataforma de multiatendimento — quem fecha um site com a gente pode integrar todo o atendimento no mesmo lugar.</p>
        </div>

        <div className="platform-duo reveal">
          {/* ── Atendimentos com blur na coluna de conversas ── */}
          <div className="platform-stage">
            <div className="platform-bar">
              <span className="dot" />
              <span className="dot" />
              <span className="dot" />
              <span className="url">
                <PadlockIcon />
                app.mwebchat.com.br / atendimentos
              </span>
            </div>
            <div className="platform-screen">
              <Image
                src="/platform-atendimentos.png"
                alt="Plataforma Mwebchat — tela de atendimentos"
                width={1910}
                height={909}
                sizes="(max-width: 860px) 100vw, 660px"
              />
              <div className="convo-blur" />
            </div>
          </div>

          {/* ── Home / Dashboard ───────────────────────────── */}
          <div className="platform-stage">
            <div className="platform-bar">
              <span className="dot" />
              <span className="dot" />
              <span className="dot" />
              <span className="url">
                <PadlockIcon />
                app.mwebchat.com.br / home
              </span>
            </div>
            <div className="platform-screen">
              <Image
                src="/platform-home.png"
                alt="Plataforma Mwebchat — home / dashboard"
                width={1906}
                height={906}
                sizes="(max-width: 860px) 100vw, 560px"
              />
            </div>
          </div>
        </div>

        <div className="platform-caps">
          {CAPS.map((c) => (
            <article className="platform-cap reveal" key={c.ttl}>
              <div className="ic">{c.ic}</div>
              <h3>{c.ttl}</h3>
              <p>{c.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
