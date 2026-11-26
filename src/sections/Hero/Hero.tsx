import ButtonLink from "../../components/Button/Button";
import { ArrowRightIcon, CheckIcon, MessageIcon } from "../../components/Icons/Icons";
import { BRAND, HERO, whatsappLink } from "../../content/site";
import "./Hero.css";

export default function Hero() {
  return (
    <section id="inicio" className="panel hero" aria-labelledby="hero-title">
      <div className="hero-grid">
        <div className="hero-copy">
          <span className="eyebrow">{BRAND.tagline}</span>
          <h1 id="hero-title">
            {HERO.title.split(" ").slice(0, -1).join(" ")}{" "}
            <em>{HERO.title.split(" ").slice(-1)}</em>
          </h1>
          <p className="lead">{HERO.description}</p>

          <div className="hero-actions">
            <ButtonLink href={whatsappLink()} icon={<MessageIcon size={18} />}>
              Agendar uma conversa
            </ButtonLink>
            <ButtonLink href="#areas" variant="secondary" icon={<ArrowRightIcon size={18} />}>
              Ver áreas de atuação
            </ButtonLink>
          </div>

          <ul className="hero-facts" aria-label="Números do escritório">
            {HERO.facts.map((fact) => (
              <li key={fact.label}>
                <strong>{fact.value}</strong>
                <span>{fact.label}</span>
              </li>
            ))}
          </ul>
        </div>

        <aside className="hero-card tile" aria-labelledby="hero-card-title">
          <span className="eyebrow">Como funciona</span>
          <h2 id="hero-card-title">Do primeiro contato à estratégia</h2>
          <ol className="hero-steps">
            {HERO.steps.map((step, index) => (
              <li key={step.title}>
                <span className="disc hero-step-number" aria-hidden="true">
                  {index + 1}
                </span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="hero-card-note">
            <CheckIcon size={16} />
            Sem compromisso na primeira conversa.
          </p>
        </aside>
      </div>
    </section>
  );
}
