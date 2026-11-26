import SectionHeading from "../../components/SectionHeading/SectionHeading";
import ButtonLink from "../../components/Button/Button";
import {
  ArrowUpRightIcon,
  ClockIcon,
  MailIcon,
  MapPinIcon,
  MessageIcon,
  PhoneIcon,
} from "../../components/Icons/Icons";
import { CONTACT, MAPS_LINK, whatsappLink } from "../../content/site";
import "./Contact.css";

export default function Contact() {
  return (
    <section id="contato" className="section contact" aria-labelledby="contact-title">
      <div className="container contact-grid">
        <div className="contact-info">
          <SectionHeading
            eyebrow="Contato"
            title="Vamos conversar sobre o seu caso."
            lead="Escolha o canal mais prático. O primeiro contato serve para entender a situação e indicar o melhor caminho."
          />

          <ul className="contact-list">
            <li>
              <span className="icon-accent" aria-hidden="true">
                <PhoneIcon size={20} />
              </span>
              <div>
                <span className="contact-label">Telefone e WhatsApp</span>
                <a href={`tel:+${CONTACT.whatsapp}`}>{CONTACT.phoneDisplay}</a>
              </div>
            </li>
            <li>
              <span className="icon-accent" aria-hidden="true">
                <MailIcon size={20} />
              </span>
              <div>
                <span className="contact-label">E-mail</span>
                <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
              </div>
            </li>
            <li>
              <span className="icon-accent" aria-hidden="true">
                <MapPinIcon size={20} />
              </span>
              <div>
                <span className="contact-label">Endereço</span>
                <a href={MAPS_LINK} target="_blank" rel="noopener noreferrer">
                  {CONTACT.address}
                  <br />
                  {CONTACT.city}
                </a>
              </div>
            </li>
            <li>
              <span className="icon-accent" aria-hidden="true">
                <ClockIcon size={20} />
              </span>
              <div>
                <span className="contact-label">Horário de atendimento</span>
                <span className="contact-value">{CONTACT.hours}</span>
              </div>
            </li>
          </ul>
        </div>

        <aside className="contact-card tile">
          <span className="icon-accent contact-card-icon" aria-hidden="true">
            <MessageIcon size={22} />
          </span>
          <h3>Atendimento rápido pelo WhatsApp</h3>
          <p>
            Envie uma mensagem com um resumo da situação. Retornamos em horário comercial para
            agendar a consulta, presencial ou remota.
          </p>
          <div className="contact-card-actions">
            <ButtonLink href={whatsappLink()} icon={<MessageIcon size={18} />}>
              Abrir WhatsApp
            </ButtonLink>
            <ButtonLink href={`mailto:${CONTACT.email}`} variant="secondary" icon={<MailIcon size={18} />}>
              Enviar e-mail
            </ButtonLink>
          </div>
          <a className="contact-card-map" href={MAPS_LINK} target="_blank" rel="noopener noreferrer">
            Ver no mapa
            <ArrowUpRightIcon size={16} />
          </a>
        </aside>
      </div>
    </section>
  );
}
