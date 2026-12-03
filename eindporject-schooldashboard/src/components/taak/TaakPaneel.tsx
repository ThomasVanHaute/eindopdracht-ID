import { Calendar, Pause, Play, X } from "lucide-react";
import type { FocusStatus, Taak } from "../../types";
import Button from "../ui/Button";
import Schatting from "./Schatting";
import StapItem from "./StapItem";
import Stappenbalk from "./Stappenbalk";
import Timer from "./Timer";
import "./TaakPaneel.css";

interface TaakPaneelProps {
  taak: Taak;
  seconden: number;
  status: FocusStatus;
  onStart: () => void;
  onStop: () => void;
  onPauzeToggle: () => void;
  onAndereTaak?: () => void;
  onToggleStap: (id: string) => void;
}

const bijschriften: Record<FocusStatus, string> = {
  gestopt: "nog niet gestart",
  actief: "verstreken",
  gepauzeerd: "gepauzeerd",
};

export default function TaakPaneel({ taak, seconden, status, onStart, onStop, onPauzeToggle, onAndereTaak, onToggleStap }: TaakPaneelProps) {
  const klaar = taak.stappen.filter((s) => s.done).length;

  return (
    <section className="taakpaneel" aria-labelledby="taak-titel">
      <div className="taakpaneel__meta text-body text-soft">
        <span>{taak.vak}</span>
        <span className="taakpaneel__punt" aria-hidden="true" />
        <span className="taakpaneel__deadline">
          <Calendar className="taakpaneel__deadline-icoon" aria-hidden="true" />
          Deadline {taak.deadline}
        </span>
      </div>

      <h1 id="taak-titel" className="taakpaneel__titel text-heading-1">
        <span className="text-soft">Taak:</span> {taak.titel}
      </h1>

      <Timer seconden={seconden} bijschrift={bijschriften[status]} />

      <div className="taakpaneel__acties">
        {status === "gestopt" ? (
          <>
            <Button variant="primary" icoon={Play} onClick={onStart}>
              Start focus
            </Button>
            <Button variant="secondary" onClick={onAndereTaak}>
              Andere taak kiezen
            </Button>
          </>
        ) : (
          <>
            <Button variant="primary" icoon={X} onClick={onStop}>
              Stoppen
            </Button>
            <Button variant="secondary" icoon={status === "actief" ? Pause : Play} onClick={onPauzeToggle}>
              {status === "actief" ? "Pauze" : "Hervatten"}
            </Button>
          </>
        )}
      </div>

      <Schatting tijd={taak.schatting} uitleg={taak.schattingUitleg} />

      <hr className="taakpaneel__scheiding" />

      <div className="taakpaneel__stappen">
        <div className="taakpaneel__stappenkop text-body">
          <h2 className="text-body-bold">Stappen</h2>
          <p className="text-soft">
            {klaar} van {taak.stappen.length} klaar
          </p>
        </div>
        <Stappenbalk stappen={taak.stappen} />
        <ul className="taakpaneel__lijst">
          {taak.stappen.map((stap) => (
            <StapItem key={stap.id} id={stap.id} label={stap.label} done={stap.done} onToggle={onToggleStap} />
          ))}
        </ul>
      </div>
    </section>
  );
}
