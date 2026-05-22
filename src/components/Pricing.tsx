import { CheckIcon, WhatsAppIcon } from "./Icons";
import { whatsappUrl } from "@/lib/site";

export function Pricing() {
  return (
    <section className="s" id="pricing">
      <div className="wrap">
        <div className="s-head reveal">
          <span className="eyebrow"><span className="dot" /> Planos</span>
          <h2>Escolha o plano que cabe no seu momento.</h2>
          <p>Valores de referência — toda proposta é personalizada conforme o escopo. Sem letras miúdas.</p>
        </div>

        <div className="price-grid">
          {/* ── Plano 1: Landing Page ────────────────────────── */}
          <article className="price-card reveal">
            <h3>Landing Page</h3>
            <p className="desc">Uma página única, focada em converter um objetivo: leads, vendas ou agendamentos.</p>
            <div className="price"><span className="curr">a partir de R$</span>800</div>
            <div className="price-meta">hospedagem + manutenção via orçamento</div>
            <ul>
              <li><CheckIcon /> Até 7 seções otimizadas</li>
              <li><CheckIcon /> Formulário + integração WhatsApp</li>
              <li><CheckIcon /> Design responsivo e SEO básico</li>
              <li><CheckIcon /> Pixel da Meta e Google Analytics</li>
              <li className="muted"><CheckIcon /> Blog e área de cliente</li>
              <li className="muted"><CheckIcon /> SEO técnico avançado</li>
            </ul>
            <div className="cta-row">
              <a className="btn btn-ghost" href={whatsappUrl("Olá! Quero orçamento do plano Landing Page.")} target="_blank" rel="noreferrer">
                Começar pelo WhatsApp
              </a>
            </div>
          </article>

          {/* ── Plano 2 (destaque): Site Profissional ─────────── */}
          <article className="price-card featured reveal">
            <div className="badge-pop">Mais escolhido</div>
            <h3>Site Profissional com Portfólio</h3>
            <p className="desc">Site institucional completo, com portfólio, blog e tudo o que valoriza o seu trabalho.</p>
            <div className="price"><span className="curr">a partir de R$</span>1.500</div>
            <div className="price-meta">hospedagem + manutenção via orçamento</div>
            <ul>
              <li><CheckIcon /> Até 12 páginas internas</li>
              <li><CheckIcon /> Blog gerenciável</li>
              <li><CheckIcon /> Portfólio com galerias</li>
              <li><CheckIcon /> Formulários + WhatsApp</li>
              <li><CheckIcon /> SEO técnico avançado</li>
              <li><CheckIcon /> Painel de métricas (GA4)</li>
            </ul>
            <div className="cta-row">
              <a className="btn btn-primary" href={whatsappUrl("Olá! Quero o plano Site Profissional com Portfólio.")} target="_blank" rel="noreferrer">
                <WhatsAppIcon /> Quero esse plano
              </a>
            </div>
          </article>

          {/* ── Plano 3: Sob medida ──────────────────────────── */}
          <article className="price-card reveal">
            <h3>Sob medida</h3>
            <p className="desc">E-commerce, área logada, integrações específicas, sistemas internos — orçamento personalizado.</p>
            <div className="price"><span className="curr">a partir de R$</span>5k</div>
            <div className="price-meta">hospedagem + manutenção via orçamento</div>
            <ul>
              <li><CheckIcon /> Tudo do plano Profissional</li>
              <li><CheckIcon /> Integrações sob demanda</li>
              <li><CheckIcon /> Área de cliente / login</li>
              <li><CheckIcon /> Painel administrativo</li>
              <li><CheckIcon /> Acompanhamento mensal</li>
              <li><CheckIcon /> Suporte prioritário</li>
            </ul>
            <div className="cta-row">
              <a className="btn btn-dark" href={whatsappUrl("Olá! Tenho um projeto sob medida para conversar.")} target="_blank" rel="noreferrer">
                Falar com um especialista
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
