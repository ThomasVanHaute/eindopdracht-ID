import { Calendar, Check, Pause, Play, X } from "lucide-react";
import type { RefObject } from "react";
import type { FocusStatus, Taak } from "../../types";
import Button from "../ui/Button";
import Schatting from "./Schatting";
import StapItem from "./StapItem";
import Stappenbalk from "./Stappenbalk";
import Timer from "./Timer";
import "./TaakPaneel.css";

interface TaakPaneelProps {
  /** null = focus zonder taak: geen meta, schatting of stappen */
  taak: Taak | null;
  seconden: number;
  status: FocusStatus;
  onStart: () => void;
  onStop: () => void;
  onPauzeToggle: () => void;
  onStartZonderTaak: () => void;
  onToggleStap: (id: string) => void;
  onStapAfgerond?: () => void;
  /** Mobiel: stoppen zit in de focusbalk, dus hier staan Pauze en Stap afgerond */
  compact?: boolean;
  /** Ref naar de titel, zodat de focus erheen kan na het wisselen van taak */
  titelRef?: RefObject<HTMLHeadingElement | null>;
}

const bijschriften: Record<FocusStatus, string> = {
  gestopt: "nog niet gestart",
  actief: "verstreken",
  gepauzeerd: "gepauzeerd",
};

export default function TaakPaneel({
  taak,
  seconden,
  status,
  onStart,
  onStop,
  onPauzeToggle,
  onStartZonderTaak,
  onToggleStap,
  onStapAfgerond,
  compact = false,
  titelRef,
}: TaakPaneelProps) {
  const klaar = taak ? taak.stappen.filter((s) => s.done).length : 0;
  const allesKlaar = taak ? klaar === taak.stappen.length : true;
  const pauzeLabel = status === "actief" ? "Pauze" : "Hervatten";
  const pauzeIcoon = status === "actief" ? Pause : Play;

  return (
    <section className="taakpaneel" aria-labelledby="taak-titel">
      {taak && (
        <div className="taakpaneel__meta text-body text-soft">
          <span>{taak.vak}</span>
          <span className="taakpaneel__punt" aria-hidden="true" />
          <span className="taakpaneel__deadline">
            <Calendar className="taakpaneel__deadline-icoon" aria-hidden="true" />
            Deadline {taak.deadline}
          </span>
        </div>
      )}

      <h1 id="taak-titel" ref={titelRef} tabIndex={-1} className="taakpaneel__titel text-heading-1">
        {taak ? (
          <>
            <span className="text-soft">Taak:</span> {taak.titel}
          </>
        ) : (
          "Focus zonder taak"
        )}
      </h1>

      <Timer seconden={seconden} bijschrift={bijschriften[status]} />

      <div className="taakpaneel__acties">
        {status === "gestopt" ? (
          <>
            <Button variant="primary" icoon={Play} onClick={onStart}>
              Start focus
            </Button>
            <Button variant="secondary" onClick={onStartZonderTaak}>
              Starten zonder taak
            </Button>
          </>
        ) : compact ? (
          <>
            <Button variant="primary" icoon={pauzeIcoon} onClick={onPauzeToggle}>
              {pauzeLabel}
            </Button>
            {taak && (
              <Button variant="secondary" icoon={Check} onClick={onStapAfgerond} disabled={allesKlaar}>
                Stap afgerond
              </Button>
            )}
          </>
        ) : (
          <>
            <Button variant="primary" icoon={X} onClick={onStop}>
              Stoppen
            </Button>
            <Button variant="secondary" icoon={pauzeIcoon} onClick={onPauzeToggle}>
              {pauzeLabel}
            </Button>
          </>
        )}
      </div>

      {taak && (
        <>
          <Schatting tijd={taak.schatting} uitleg={taak.schattingUitleg} />

          <hr className="taakpaneel__scheiding" />

          <div className="taakpaneel__stappen">
            <div className="taakpaneel__stappenkop text-body">
              <h2 className="text-body-bold">Stappen</h2>
              <p className="text-soft" aria-live="polite">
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
        </>
      )}
    </section>
  );
}
