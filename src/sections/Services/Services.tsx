import type { ComponentType } from "react";
import SectionHeading from "../../components/SectionHeading/SectionHeading";
import {
  ArrowUpRightIcon,
  BriefcaseIcon,
  BuildingIcon,
  CartIcon,
  HomeIcon,
  ReceiptIcon,
  ScaleIcon,
} from "../../components/Icons/Icons";
import { SERVICES, whatsappLink, type ServiceIcon } from "../../content/site";
import "./Services.css";

const ICONS: Record<ServiceIcon, ComponentType<{ size?: number }>> = {
  scale: ScaleIcon,
  briefcase: BriefcaseIcon,
  building: BuildingIcon,
  receipt: ReceiptIcon,
  home: HomeIcon,
  cart: CartIcon,
};

export default function Services() {
  return (
    <section id="areas" className="panel services" aria-labelledby="services-title">
      <SectionHeading
        eyebrow="Áreas de atuação"
        title="Assistência jurídica especializada em cada área do Direito."
        lead="Cada caso recebe a atenção de quem conhece a área. Toque em uma área para falar sobre ela diretamente pelo WhatsApp."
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
                <div className="service-card-top">
                  <span className="disc" aria-hidden="true">
                    <Icon size={22} />
                  </span>
                  <span className="service-card-arrow" aria-hidden="true">
                    <ArrowUpRightIcon size={18} />
                  </span>
                </div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </a>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
