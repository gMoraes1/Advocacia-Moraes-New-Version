import type { ReactNode } from "react";
import "./SectionHeading.css";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  lead?: ReactNode;
  align?: "start" | "center";
}

export default function SectionHeading({ eyebrow, title, lead, align = "start" }: SectionHeadingProps) {
  return (
    <header className={`section-heading section-heading-${align}`}>
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {lead && <p className="lead">{lead}</p>}
    </header>
  );
}
