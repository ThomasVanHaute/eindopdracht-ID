import type { CSSProperties, ReactNode } from "react";
import "./Kaart.css";

interface KaartProps {
  titel: string;
  titelId?: string;
  ondertitel?: string;
  actie?: ReactNode;
  kop?: ReactNode;
  children?: ReactNode;
  className?: string;
  /** Naam en kant voor de view transition van de focusmodus */
  transitie?: { naam: string; kant: "links" | "rechts" | "onder" };
}

export default function Kaart({ titel, titelId, ondertitel, actie, kop, children, className, transitie }: KaartProps) {
  return (
    <section
      className={["kaart", transitie && `kaart--transitie-${transitie.kant}`, className].filter(Boolean).join(" ")}
      style={transitie ? ({ "--transitie-naam": transitie.naam } as CSSProperties) : undefined}
      aria-labelledby={titelId}
    >
      <header className="kaart__kop">
        <div className="kaart__titelrij">
          <div className="kaart__titel">
            <h2 id={titelId} className="text-heading-3">{titel}</h2>
            {ondertitel && <p className="text-small text-soft">{ondertitel}</p>}
          </div>
          {actie}
        </div>
        {kop}
      </header>
      {children}
    </section>
  );
}
