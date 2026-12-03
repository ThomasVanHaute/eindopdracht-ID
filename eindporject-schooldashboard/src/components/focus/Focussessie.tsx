import { BellOff, Target, X } from "lucide-react";
import Button from "../ui/Button";
import Kaart from "../ui/Kaart";
import Toets from "../ui/Toets";
import "./Focussessie.css";

export default function Focussessie({ onStop }: { onStop: () => void }) {
  return (
    <Kaart titel="Focussessie" titelId="focussessie-titel" transitie={{ naam: "focussessie", kant: "links" }}>
      <ul className="focussessie__status text-body">
        <li className="focussessie__rij">
          <Target className="focussessie__icoon" aria-hidden="true" />
          Focusmodus staat aan
        </li>
        <li className="focussessie__rij">
          <BellOff className="focussessie__icoon" aria-hidden="true" />
          Meldingen staan uit
        </li>
        <li className="focussessie__rij">
          <Toets label="Esc" />
          <span className="text-soft">om te stoppen</span>
        </li>
      </ul>
      <Button icoon={X} onClick={onStop} className="focussessie__stop">
        Focus stoppen
      </Button>
    </Kaart>
  );
}
