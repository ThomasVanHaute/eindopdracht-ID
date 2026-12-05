import type { KalenderItem } from "../../types";
import Kaart from "../ui/Kaart";
import Tekstlink from "../ui/Tekstlink";
import Dagkalender from "./Dagkalender";
import Dagoverzicht from "./Dagoverzicht";

interface VandaagKaartProps {
  items: KalenderItem[];
  bereikStart: number;
  bereikEinde: number;
  nu: number;
  planningLink: { label: string; href: string };
  /** Mobiel: lijstweergave met link naar de planning, zoals in het mobiele Figma-ontwerp */
  compact?: boolean;
}

export default function VandaagKaart({ items, bereikStart, bereikEinde, nu, planningLink, compact = false }: VandaagKaartProps) {
  return (
    <Kaart
      titel="Vandaag"
      titelId="vandaag-titel"
      transitie={{ naam: "vandaag", kant: "links" }}
      actie={compact ? <Tekstlink label={planningLink.label} href={planningLink.href} /> : undefined}
    >
      {compact ? (
        <Dagoverzicht items={items} nu={nu} />
      ) : (
        <Dagkalender items={items} bereikStart={bereikStart} bereikEinde={bereikEinde} />
      )}
    </Kaart>
  );
}
