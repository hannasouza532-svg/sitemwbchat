import { BoltIcon, BriefcaseIcon, SearchIcon, ShieldIcon, TrendingUpIcon } from "./Icons";

export function Why() {
  return (
    <section className="s" id="why">
      <div className="wrap">
        <div className="s-head reveal">
          <span className="eyebrow"><span className="dot" /> Por que ter um site profissional</span>
          <h2>Estar no Instagram é bom.<br />Ter um site é o que te coloca em outro nível.</h2>
          <p>Um site profissional reduz fricção, transmite credibilidade e funciona como vitrine 24/7 — sem depender de algoritmo.</p>
        </div>

        <div className="why-grid">
          <article className="why-card reveal">
            <div className="ic"><TrendingUpIcon /></div>
            <h3>Credibilidade que converte</h3>
            <p>75% das pessoas julgam a credibilidade de um negócio pelo site. Ter o seu é o atalho mais curto para o &quot;sim&quot;.</p>
          </article>

          <article className="why-card featured reveal">
            <div className="stat-big">+218<span className="pct">%</span></div>
            <h3>É a média de aumento</h3>
            <p>...em contatos qualificados dos nossos clientes nos 90 dias após a publicação do site.</p>
          </article>

          <article className="why-card reveal">
            <div className="ic"><SearchIcon /></div>
            <h3>Apareça no Google</h3>
            <p>Quem busca seu serviço precisa te encontrar. Sites otimizados começam a aparecer em buscas locais já no 1º mês.</p>
          </article>

          <article className="why-card reveal">
            <div className="ic"><BriefcaseIcon /></div>
            <h3>Portfólio sempre à mão</h3>
            <p>Um link curto, bonito e seu — para mandar em qualquer conversa, proposta ou cartão de visita.</p>
          </article>

          <article className="why-card reveal">
            <div className="ic"><ShieldIcon /></div>
            <h3>Sem depender de rede social</h3>
            <p>Conta bloqueada? Algoritmo mudou? Seu site é território próprio — ninguém te derruba.</p>
          </article>

          <article className="why-card reveal">
            <div className="ic"><BoltIcon /></div>
            <h3>Atendimento sem ruído</h3>
            <p>WhatsApp, formulário, agendamento — tudo direto. Menos perguntas repetidas, mais clientes pagantes.</p>
          </article>
        </div>
      </div>
    </section>
  );
}
