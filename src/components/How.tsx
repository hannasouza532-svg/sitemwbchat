import { CogIcon, LayoutIcon, PhoneIcon, ServerIcon } from "./Icons";
import type { ReactNode } from "react";

interface Step { ic: ReactNode; ttl: string; desc: string; }

const STEPS: Step[] = [
  { ic: <PhoneIcon />,  ttl: "Conversa inicial",       desc: "Bate-papo rápido no WhatsApp ou call. Entendemos seu negócio, objetivo e referências." },
  { ic: <LayoutIcon />, ttl: "Proposta e layout",      desc: "Enviamos um escopo claro, prazo e o primeiro rascunho visual em até 3 dias." },
  { ic: <CogIcon />,    ttl: "Desenvolvimento",        desc: "Construímos em Next.js + TypeScript: rápido, indexável e fácil de manter." },
  { ic: <ServerIcon />, ttl: "Publicação e suporte",   desc: "Domínio, hospedagem e email configurados. Acompanhamos a evolução todo mês." },
];

export function How() {
  return (
    <section className="s" id="how">
      <div className="wrap">
        <div className="s-head reveal">
          <span className="eyebrow"><span className="dot" /> Como funciona</span>
          <h2>Do briefing ao ar em 4 passos simples.</h2>
          <p>Um processo enxuto, sem reuniões intermináveis nem entregas que se arrastam por meses.</p>
        </div>

        <div className="steps">
          {STEPS.map((s, i) => (
            <article className="step reveal" key={s.ttl}>
              <div className="num">Passo {String(i + 1).padStart(2, "0")}</div>
              <div className="ic">{s.ic}</div>
              <h3>{s.ttl}</h3>
              <p>{s.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
