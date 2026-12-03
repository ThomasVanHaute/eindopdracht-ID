import type { KalenderItem } from "../../types";
import Kaart from "../ui/Kaart";
import Dagkalender from "./Dagkalender";

interface VandaagKaartProps {
  items: KalenderItem[];
  bereikStart: number;
  bereikEinde: number;
}

export default function VandaagKaart({ items, bereikStart, bereikEinde }: VandaagKaartProps) {
  return (
    <Kaart titel="Vandaag" titelId="vandaag-titel" transitie={{ naam: "vandaag", kant: "links" }}>
      <Dagkalender items={items} bereikStart={bereikStart} bereikEinde={bereikEinde} />
    </Kaart>
  );
}
