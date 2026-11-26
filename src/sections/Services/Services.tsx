import type { ComponentType } from "react";
import SectionHeading from "../../components/SectionHeading/SectionHeading";
import {
  ArrowRightIcon,
  BriefcaseIcon,
  BuildingIcon,
  CartIcon,
  HomeIcon,
  ReceiptIcon,
  ScaleIcon,
} from "../../components/Icons/Icons";
import { SERVICES, whatsappLink, type ServiceIcon } from "../../content/site";
import "./Services.css";

const ICONS: Record<ServiceIcon, ComponentType<{ size?: number; strokeWidth?: number }>> = {
  scale: ScaleIcon,
  briefcase: BriefcaseIcon,
  building: BuildingIcon,
  receipt: ReceiptIcon,
  home: HomeIcon,
  cart: CartIcon,
};

export default function Services() {
  return (
    <section id="areas" className="section services" aria-labelledby="services-title">
      <div className="container">
        <SectionHeading
          eyebrow="Áreas de atuação"
          title="Assistência jurídica especializada em cada área do Direito."
          lead="Cada caso recebe a atenção de quem conhece a área. Escolha uma delas para falar sobre o seu caso pelo WhatsApp."
        />

        <ul className="services-grid">
          {SERVICES.map((service) => {
            const Icon = ICONS[service.icon];
            return (
              <li key={service.id}>
                <a
                  className="service-card"
                  href={whatsappLink(`Olá! Gostaria de falar sobre ${service.title}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${service.title}: falar pelo WhatsApp`}
                >
                  <span className="icon-accent" aria-hidden="true">
                    <Icon size={20} strokeWidth={1.6} />
                  </span>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <span className="service-card-link">
                    Falar sobre esta área
                    <ArrowRightIcon size={16} />
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
