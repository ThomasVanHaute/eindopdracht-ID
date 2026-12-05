import { BellOff, Target, X } from "lucide-react";
import Button from "../ui/Button";
import "./Focusbalk.css";

interface FocusbalkProps {
  meldingenTot: string;
  onStop: () => void;
}

/** Mobiele variant van de focussessie: compacte balk bovenaan in plaats van een kaart. */
export default function Focusbalk({ meldingenTot, onStop }: FocusbalkProps) {
  return (
    <section className="focusbalk" aria-label="Focussessie">
      <div className="focusbalk__rij">
        <p className="focusbalk__status text-small-bold">
          <Target className="focusbalk__status-icoon" aria-hidden="true" />
          Focusmodus aan
        </p>
        <Button icoon={X} onClick={onStop}>
          Focus stoppen
        </Button>
      </div>
      <p className="focusbalk__meldingen text-small text-soft">
        <BellOff className="focusbalk__meldingen-icoon" aria-hidden="true" />
        Meldingen uit tot {meldingenTot}
      </p>
    </section>
  );
}
