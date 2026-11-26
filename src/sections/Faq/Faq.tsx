import { useState } from "react";
import SectionHeading from "../../components/SectionHeading/SectionHeading";
import ButtonLink from "../../components/Button/Button";
import { ArrowRightIcon, ChevronDownIcon } from "../../components/Icons/Icons";
import { FAQ } from "../../content/site";
import "./Faq.css";

export default function Faq() {
  const [openId, setOpenId] = useState<string | null>(FAQ[0]?.id ?? null);

  return (
    <section id="duvidas" className="section section-alt faq" aria-labelledby="faq-title">
      <div className="container faq-grid">
        <div className="faq-intro">
          <SectionHeading
            eyebrow="Dúvidas frequentes"
            title="Respostas para as perguntas mais comuns."
            lead="Se a sua dúvida não estiver aqui, fale com o escritório. Respondemos com a mesma clareza."
          />
          <ButtonLink href="#contato" variant="secondary" icon={<ArrowRightIcon size={18} />}>
            Falar com o escritório
          </ButtonLink>
        </div>

        <ul className="faq-list">
          {FAQ.map((item) => {
            const open = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-button-${item.id}`;
            return (
              <li key={item.id} className={`faq-item ${open ? "is-open" : ""}`.trim()}>
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    className="faq-question"
                    aria-expanded={open}
                    aria-controls={panelId}
                    onClick={() => setOpenId(open ? null : item.id)}
                  >
                    <span>{item.question}</span>
                    <span className="faq-chevron" aria-hidden="true">
                      <ChevronDownIcon size={18} />
                    </span>
                  </button>
                </h3>
                <div id={panelId} role="region" aria-labelledby={buttonId} className="faq-answer">
                  <div className="faq-answer-inner">
                    <p>{item.answer}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
