import type { CSSProperties } from "react";
import type { KalenderType } from "../../types";
import { formatUur } from "../../utils";
import "./Kalenderblok.css";

interface KalenderblokProps {
  titel: string;
  start: number;
  einde: number;
  bereikStart: number;
  type: KalenderType;
  lokaal?: string;
  toonInfo?: boolean;
}

export default function Kalenderblok({ titel, start, einde, bereikStart, type, lokaal, toonInfo = true }: KalenderblokProps) {
  const stijl = {
    "--start": start - bereikStart,
    "--duur": einde - start,
  } as CSSProperties;

  const tijd = `${formatUur(start)} – ${formatUur(einde)}`;

  if (type === "Vrij") {
    return (
      <li className="kalenderblok kalenderblok--vrij" style={stijl}>
        <p className="text-small text-soft">{titel}</p>
      </li>
    );
  }

  return (
    <li className={`kalenderblok kalenderblok--${type.toLowerCase()}`} style={stijl} aria-current={type === "Volgende" ? "time" : undefined}>
      <p className="kalenderblok__titel text-small-bold">{titel}</p>
      {toonInfo && (
        <p className="kalenderblok__info text-small">
          <time>{tijd}</time>
          {lokaal && ` · ${lokaal}`}
        </p>
      )}
    </li>
  );
}
