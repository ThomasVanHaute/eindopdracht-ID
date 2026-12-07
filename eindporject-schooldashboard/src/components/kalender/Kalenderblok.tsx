import type { CSSProperties } from "react";
import { ArrowRight, Check, type LucideIcon } from "lucide-react";
import type { KalenderType } from "../../types";
import { formatUur } from "../../utils";
import "./Kalenderblok.css";

interface KalenderblokProps {
  titel: string;
  start: number;
  einde: number;
  /** Eerste rij in het grid van de dagkalender */
  rij: number;
  /** Aantal rijen dat het blok beslaat (= de duur) */
  aantalRijen: number;
  type: KalenderType;
  lokaal?: string;
  toonInfo?: boolean;
}

/** Status niet alleen via kleur: een icoon voor wie kijkt, een verborgen tekst voor schermlezers. */
const STATUS: Partial<Record<KalenderType, { icoon: LucideIcon; tekst: string }>> = {
  Voorbij: { icoon: Check, tekst: "Afgelopen" },
  Volgende: { icoon: ArrowRight, tekst: "Volgende activiteit" },
};

export default function Kalenderblok({ titel, start, einde, rij, aantalRijen, type, lokaal, toonInfo = true }: KalenderblokProps) {
  const stijl = {
    "--rij": rij,
    "--span": aantalRijen,
  } as CSSProperties;

  const tijd = `${formatUur(start)} – ${formatUur(einde)}`;

  if (type === "Vrij") {
    return (
      <li className="kalenderblok kalenderblok--vrij" style={stijl}>
        <p className="text-small text-soft">{titel}</p>
      </li>
    );
  }

  const status = STATUS[type];
  const Icoon = status?.icoon;

  return (
    <li className={`kalenderblok kalenderblok--${type.toLowerCase()}`} style={stijl} aria-current={type === "Volgende" ? "time" : undefined}>
      <p className="kalenderblok__titel text-small-bold">
        {status && <span className="visually-hidden">{status.tekst}: </span>}
        {titel}
      </p>
      {toonInfo && (
        <p className="kalenderblok__info text-small">
          <time>{tijd}</time>
          {lokaal && ` · ${lokaal}`}
        </p>
      )}
      {Icoon && <Icoon className="kalenderblok__status" aria-hidden="true" />}
    </li>
  );
}
