import SectionHeading from "../../components/SectionHeading/SectionHeading";
import ButtonLink from "../../components/Button/Button";
import { ArrowRightIcon, ShieldCheckIcon } from "../../components/Icons/Icons";
import { ABOUT, BRAND } from "../../content/site";
import "./About.css";

export default function About() {
  return (
    <section id="sobre" className="panel about" aria-labelledby="about-title">
      <div className="about-grid">
        <div className="about-copy">
          <SectionHeading eyebrow="Sobre o escritório" title={ABOUT.title} />
          <div className="about-text">
            {ABOUT.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <div className="about-actions">
            <ButtonLink href="#areas" variant="secondary" icon={<ArrowRightIcon size={18} />}>
              Conheça as áreas de atuação
            </ButtonLink>
          </div>
        </div>

        <aside className="about-values tile" aria-labelledby="values-title">
          <div className="about-values-head">
            <span className="disc" aria-hidden="true">
              <ShieldCheckIcon size={22} />
            </span>
            <div>
              <span className="eyebrow">Desde {BRAND.since}</span>
              <h3 id="values-title">Nossos valores</h3>
            </div>
          </div>
          <ul>
            {ABOUT.values.map((value, index) => (
              <li key={value.label}>
                <span className="about-value-index" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h4>{value.label}</h4>
                  <p>{value.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  );
}
