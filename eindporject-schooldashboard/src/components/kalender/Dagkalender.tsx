import type { CSSProperties } from "react";
import type { KalenderItem } from "../../types";
import { formatDuur, formatUur } from "../../utils";
import Kalenderblok from "./Kalenderblok";
import "./Dagkalender.css";

interface DagkalenderProps {
  items: KalenderItem[];
  bereikStart: number;
  bereikEinde: number;
}

const MIN_VRIJE_TIJD_UUR = 1;

/** Fijnheid van het grid: 4 rijen per uur = één rij per kwartier. */
const RIJEN_PER_UUR = 4;

/** Vult gaten van minstens MIN_VRIJE_TIJD_UUR tussen activiteiten op met "Vrij"-blokken. */
function metVrijeTijd(items: KalenderItem[]): KalenderItem[] {
  const gesorteerd = [...items].sort((a, b) => a.start - b.start);
  const resultaat: KalenderItem[] = [];
  gesorteerd.forEach((item, index) => {
    const vorige = gesorteerd[index - 1];
    if (vorige && item.start - vorige.einde >= MIN_VRIJE_TIJD_UUR) {
      const minuten = Math.round((item.start - vorige.einde) * 60);
      resultaat.push({
        id: `vrij-${vorige.id}-${item.id}`,
        titel: `Vrij · ${formatDuur(minuten)}`,
        start: vorige.einde,
        einde: item.start,
        type: "Vrij",
      });
    }
    resultaat.push(item);
  });
  return resultaat;
}

export default function Dagkalender({ items, bereikStart, bereikEinde }: DagkalenderProps) {
  const uren = Array.from({ length: bereikEinde - bereikStart + 1 }, (_, i) => bereikStart + i);
  const blokken = metVrijeTijd(items);
  const naarRijen = (aantalUren: number) => Math.round(aantalUren * RIJEN_PER_UUR);
  /** Rijnummer in het grid voor een tijdstip (grid telt vanaf 1) */
  const rijVan = (uur: number) => naarRijen(uur - bereikStart) + 1;
  const stijl = {
    "--rijen-per-uur": RIJEN_PER_UUR,
    "--aantal-rijen": naarRijen(bereikEinde - bereikStart),
  } as CSSProperties;

  return (
    <div className="dagkalender" style={stijl}>
      <ol className="dagkalender__uren" aria-hidden="true">
        {uren.map((uur) => (
          <li key={uur} className="dagkalender__uur" style={{ "--rij": rijVan(uur) } as CSSProperties}>
            <span className="dagkalender__uurlabel text-small text-soft">{formatUur(uur)}</span>
            <span className="dagkalender__uurlijn" />
          </li>
        ))}
      </ol>
      <ol className="dagkalender__blokken" aria-label="Activiteiten vandaag">
        {blokken.map((blok) => (
          <Kalenderblok
            key={blok.id}
            titel={blok.titel}
            start={blok.start}
            einde={blok.einde}
            rij={rijVan(blok.start)}
            aantalRijen={rijVan(blok.einde) - rijVan(blok.start)}
            type={blok.type}
            lokaal={blok.lokaal}
            toonInfo={blok.einde - blok.start >= 1}
          />
        ))}
      </ol>
    </div>
  );
}
