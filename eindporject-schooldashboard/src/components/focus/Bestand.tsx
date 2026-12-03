import { ChevronRight, FileText, Presentation, Upload, Video } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { BestandType } from "../../types";
import "./Bestand.css";

const iconen: Record<BestandType, LucideIcon> = {
  Presentatie: Presentation,
  PDF: FileText,
  Video: Video,
  Indienen: Upload,
};

interface BestandProps {
  titel: string;
  info: string;
  type: BestandType;
  href?: string;
}

export default function Bestand({ titel, info, type, href = "#" }: BestandProps) {
  const Icoon = iconen[type];
  return (
    <li>
      <a href={href} className="bestand">
        <span className="bestand__typevlak" aria-hidden="true">
          <Icoon className="bestand__icoon" />
        </span>
        <span className="bestand__tekst">
          <span className="text-body-bold">{titel}</span>
          <span className="text-small text-soft">{info}</span>
        </span>
        <ChevronRight className="bestand__actie" aria-hidden="true" />
      </a>
    </li>
  );
}
