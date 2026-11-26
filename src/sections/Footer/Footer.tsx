import { ArrowUpIcon, InstagramIcon, MailIcon, MapPinIcon, PhoneIcon } from "../../components/Icons/Icons";
import { BRAND, CONTACT, NAV_LINKS, SERVICES } from "../../content/site";
import "./Footer.css";

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="footer" aria-label="Rodapé">
      <div className="container footer-grid">
        <div className="footer-brand">
          <span className="eyebrow">{BRAND.tagline}</span>
          <strong>{BRAND.name}</strong>
          <p>
            Excelência jurídica e compromisso com a defesa dos interesses de cada cliente, desde{" "}
            {BRAND.since}.
          </p>
          <a
            className="footer-social"
            href={CONTACT.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram do escritório"
          >
            <InstagramIcon size={18} />
          </a>
        </div>

        <nav className="footer-column" aria-label="Seções">
          <h3>Navegação</h3>
          <ul>
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <a href={`#${link.id}`}>{link.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="footer-column">
          <h3>Áreas</h3>
          <ul>
            {SERVICES.map((service) => (
              <li key={service.id}>
                <a href="#areas">{service.title}</a>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-column">
          <h3>Contato</h3>
          <ul className="footer-contact">
            <li>
              <MapPinIcon size={16} />
              <span>
                {CONTACT.address}, {CONTACT.city}
              </span>
            </li>
            <li>
              <PhoneIcon size={16} />
              <a href={`tel:+${CONTACT.whatsapp}`}>{CONTACT.phoneDisplay}</a>
            </li>
            <li>
              <MailIcon size={16} />
              <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>
          © {new Date().getFullYear()} {BRAND.name}. Todos os direitos reservados.
        </p>
        <p>
          Desenvolvido por <span>{BRAND.developer}</span>
        </p>
        <button type="button" className="footer-top" onClick={scrollToTop} aria-label="Voltar ao topo">
          <ArrowUpIcon size={18} />
        </button>
      </div>
    </footer>
  );
}
