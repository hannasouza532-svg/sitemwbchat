"use client";

import { useState } from "react";
import { PlusIcon, WhatsAppIcon } from "./Icons";
import { whatsappUrl } from "@/lib/site";

interface QA { q: string; a: string; }

const ITEMS: QA[] = [
  { q: "Quanto tempo leva para o site ficar pronto?",       a: "Uma landing page fica pronta em 7 a 10 dias úteis. Sites institucionais completos levam de 3 a 5 semanas, dependendo da quantidade de páginas e do volume de conteúdo." },
  { q: "Vocês cuidam do domínio e da hospedagem?",          a: "Sim. Cuidamos do registro do domínio .com.br em seu nome, configuração de hospedagem (Vercel/AWS) e do email profissional @seudominio.com.br. Esses serviços são cobrados separadamente, via orçamento." },
  { q: "E se eu já tiver um site? Vocês fazem manutenção?", a: "Atendemos sites existentes, principalmente em Next.js, React, WordPress e similares. Fazemos auditoria e enviamos um plano de manutenção mensal, com valores fixos." },
  { q: "Posso editar o site sozinho depois?",               a: "Sim. Entregamos um painel simples para você atualizar textos, fotos e posts de blog. Para mudanças estruturais, continuamos disponíveis." },
  { q: "Vocês também fazem o conteúdo (textos e fotos)?",   a: "Podemos. Trabalhamos com redatores e fotógrafos parceiros, ou aceitamos materiais que você já tem. Tudo entra na proposta de forma transparente." },
  { q: "Que tecnologias vocês usam?",                       a: "Next.js 15+ com TypeScript, hospedagem em Vercel/AWS, banco de dados gerenciado quando necessário. Tudo otimizado para velocidade, SEO e segurança (LGPD)." },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section className="s" id="faq">
      <div className="wrap faq-wrap">
        <div className="s-head left reveal" style={{ marginBottom: 0 }}>
          <span className="eyebrow"><span className="dot" /> Perguntas frequentes</span>
          <h2 style={{ marginTop: 16 }}>Tudo o que normalmente perguntam — antes de perguntar.</h2>
          <p style={{ marginTop: 16 }}>
            Ainda restou dúvida? Manda mensagem no WhatsApp — respondemos em até 1 dia útil, sem robôs (apesar do nosso mascote 🤖).
          </p>
          <a className="btn btn-primary" href={whatsappUrl()} target="_blank" rel="noreferrer" style={{ marginTop: 28 }}>
            <WhatsAppIcon /> Falar agora
          </a>
        </div>

        <div className="faq-list reveal">
          {ITEMS.map((it, i) => (
            <div key={it.q} className={`faq-item ${openIndex === i ? "open" : ""}`}>
              <button
                className="faq-q"
                aria-expanded={openIndex === i}
                onClick={() => setOpenIndex(openIndex === i ? -1 : i)}
              >
                <span>{it.q}</span>
                <span className="chev"><PlusIcon /></span>
              </button>
              <div className="faq-a">
                <div className="faq-a-inner">{it.a}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
