import { MessageIcon } from "../Icons/Icons";
import { whatsappLink } from "../../content/site";
import "./WhatsAppButton.css";

// Atalho fixo para o WhatsApp, visível em todas as seções.
export default function WhatsAppButton() {
  return (
    <a
      className="whatsapp-fab"
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar pelo WhatsApp"
      title="Falar pelo WhatsApp"
    >
      <MessageIcon size={24} strokeWidth={1.8} />
    </a>
  );
}
