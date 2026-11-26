import { useEffect, useState } from "react";
import { BRAND, NAV_LINKS, whatsappLink } from "../../content/site";
import { useActiveSection } from "../../hooks/useActiveSection";
import { CloseIcon, MenuIcon, MessageIcon } from "../Icons/Icons";
import ButtonLink from "../Button/Button";
import "./Header.css";

const SECTION_IDS = NAV_LINKS.map((link) => link.id);

export default function Header() {
  const [open, setOpen] = useState(false);
  const active = useActiveSection(SECTION_IDS);

  // Fecha o menu ao alargar a tela ou ao apertar Esc.
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const media = window.matchMedia("(min-width: 901px)");
    const onResize = () => {
      if (media.matches) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    media.addEventListener("change", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      media.removeEventListener("change", onResize);
    };
  }, [open]);

  return (
    <header className="site-header">
      <div className="container site-header-bar">
        <a href="#inicio" className="site-brand" onClick={() => setOpen(false)}>
          <strong>{BRAND.name}</strong>
          <span>{BRAND.tagline}</span>
        </a>

        <nav className="site-nav" aria-label="Seções do site">
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={`site-nav-link ${active === link.id ? "is-active" : ""}`.trim()}
              aria-current={active === link.id ? "true" : undefined}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="site-header-actions">
          <ButtonLink href={whatsappLink()} icon={<MessageIcon size={18} />} className="site-header-cta">
            Falar no WhatsApp
          </ButtonLink>
          <button
            type="button"
            className="site-menu-button"
            aria-expanded={open}
            aria-controls="site-menu"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <CloseIcon size={22} /> : <MenuIcon size={22} />}
          </button>
        </div>
      </div>

      <div id="site-menu" className={`site-menu ${open ? "is-open" : ""}`.trim()} hidden={!open}>
        <div className="container site-menu-inner">
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={`site-menu-link ${active === link.id ? "is-active" : ""}`.trim()}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <ButtonLink href={whatsappLink()} icon={<MessageIcon size={18} />} className="site-menu-cta">
            Falar no WhatsApp
          </ButtonLink>
        </div>
      </div>
    </header>
  );
}
