import type { AnchorHTMLAttributes, ReactNode } from "react";
import "./Button.css";

interface ButtonLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: "primary" | "secondary";
  icon?: ReactNode;
  children: ReactNode;
}

// Botão em cápsula, no mesmo relevo dos controles do dash. É sempre um link:
// todas as ações do site levam para WhatsApp, e-mail ou uma âncora da página.
export default function ButtonLink({
  variant = "primary",
  icon,
  children,
  className = "",
  ...props
}: ButtonLinkProps) {
  const external = props.href?.startsWith("http") || props.href?.startsWith("mailto:");
  return (
    <a
      className={`btn btn-${variant} ${className}`.trim()}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...props}
    >
      {icon && <span className="btn-icon">{icon}</span>}
      <span>{children}</span>
    </a>
  );
}
