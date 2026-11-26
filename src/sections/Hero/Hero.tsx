import { useState } from "react";
import ButtonLink from "../../components/Button/Button";
import { ArrowRightIcon, CheckIcon, MessageIcon, ScaleIcon } from "../../components/Icons/Icons";
import { BRAND, HERO, LAWYER, whatsappLink } from "../../content/site";
import "./Hero.css";

export default function Hero() {
  const [photoMissing, setPhotoMissing] = useState(false);
  const words = HERO.title.split(" ");

  return (
    <section id="inicio" className="section hero" aria-labelledby="hero-title">
      <div className="container hero-grid">
        <div className="hero-copy">
          <span className="eyebrow">{BRAND.tagline}</span>
          <h1 id="hero-title">
            {words.slice(0, -1).join(" ")} <em>{words.slice(-1)}</em>
          </h1>
          <p className="lead">{HERO.description}</p>

          <div className="hero-actions">
            <ButtonLink href={whatsappLink()} icon={<MessageIcon size={18} />}>
              Agendar uma conversa
            </ButtonLink>
            <ButtonLink href="#areas" variant="secondary" icon={<ArrowRightIcon size={18} />}>
              Áreas de atuação
            </ButtonLink>
          </div>

          <p className="hero-note">
            <CheckIcon size={16} />
            {HERO.note}
          </p>
        </div>

        <figure className="hero-portrait">
          <div className="hero-portrait-frame">
            {photoMissing ? (
              <div className="hero-portrait-placeholder" role="img" aria-label="Espaço para a foto do advogado">
                <ScaleIcon size={40} strokeWidth={1.2} />
                <span>Foto do advogado</span>
                <small>public/retrato.jpg</small>
              </div>
            ) : (
              <img
                src={LAWYER.photo}
                alt={`${LAWYER.name}, ${LAWYER.role}`}
                width={520}
                height={640}
                onError={() => setPhotoMissing(true)}
              />
            )}
          </div>
          <figcaption className="hero-portrait-caption">
            <strong>{LAWYER.name}</strong>
            <span>
              {LAWYER.role} · {LAWYER.oab}
            </span>
            <ul>
              {LAWYER.credentials.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
