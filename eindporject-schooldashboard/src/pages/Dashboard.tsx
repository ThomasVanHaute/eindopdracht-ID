import { useEffect, useState } from "react";
import { flushSync } from "react-dom";
import DeadlinesKaart from "../components/deadlines/DeadlinesKaart";
import Focussessie from "../components/focus/Focussessie";
import Studiemateriaal from "../components/focus/Studiemateriaal";
import FocustijdKaart from "../components/focustijd/FocustijdKaart";
import VandaagKaart from "../components/kalender/VandaagKaart";
import Focustab from "../components/layout/Focustab";
import Sidebar from "../components/layout/Sidebar";
import Topbar from "../components/layout/Topbar";
import TaakPaneel from "../components/taak/TaakPaneel";
import {
  berichtenOngelezen,
  deadlines,
  focustijd,
  gebruiker,
  kalender,
  kalenderBereik,
  kruimelpad,
  studiemateriaal,
  taak as startTaak,
  vandaag,
} from "../data/dashboard";
import type { FocusStatus } from "../types";
import "./Dashboard.css";

/** Voert een state-wijziging uit binnen een view transition (als de browser dat kan). */
function metTransitie(wijziging: () => void) {
  if (!document.startViewTransition) {
    wijziging();
    return;
  }
  document.startViewTransition(() => flushSync(wijziging));
}

export default function Dashboard() {
  const [taak, setTaak] = useState(startTaak);
  const [status, setStatus] = useState<FocusStatus>("gestopt");
  const [seconden, setSeconden] = useState(0);
  const [materiaalIngeklapt, setMateriaalIngeklapt] = useState(false);

  const focusModus = status !== "gestopt";

  // Timer telt alleen op zolang de focus actief is (niet bij pauze)
  useEffect(() => {
    if (status !== "actief") return;
    const interval = window.setInterval(() => setSeconden((s) => s + 1), 1000);
    return () => window.clearInterval(interval);
  }, [status]);

  function startFocus() {
    metTransitie(() => {
      setSeconden(0);
      setStatus("actief");
    });
  }

  function stopFocus() {
    metTransitie(() => {
      setStatus("gestopt");
      setSeconden(0);
    });
  }

  function togglePauze() {
    setStatus((s) => (s === "actief" ? "gepauzeerd" : "actief"));
  }

  // Esc stopt de focusmodus
  useEffect(() => {
    if (!focusModus) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") stopFocus();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [focusModus]);

  function toggleStap(id: string) {
    setTaak((t) => ({
      ...t,
      stappen: t.stappen.map((s) => (s.id === id ? { ...s, done: !s.done } : s)),
    }));
  }

  return (
    <div className={`dashboard ${focusModus ? "dashboard--focus" : ""}`}>
      <Sidebar berichtenOngelezen={berichtenOngelezen} />

      <main className="dashboard__main">
        <Topbar datum={vandaag} initialen={gebruiker.initialen} naam={gebruiker.naam} />

        <div className="dashboard__kolommen">
          <div className="dashboard__links">
            {focusModus ? (
              <Focussessie onStop={stopFocus} />
            ) : (
              <VandaagKaart items={kalender} bereikStart={kalenderBereik.start} bereikEinde={kalenderBereik.einde} />
            )}
          </div>

          <div className="dashboard__midden">
            <TaakPaneel
              taak={taak}
              seconden={seconden}
              status={status}
              onStart={startFocus}
              onStop={stopFocus}
              onPauzeToggle={togglePauze}
              onToggleStap={toggleStap}
            />
          </div>

          <div className="dashboard__rechts">
            {focusModus ? (
              <Studiemateriaal
                kruimelpad={kruimelpad}
                groepen={studiemateriaal}
                ingeklapt={materiaalIngeklapt}
                onToggle={() => setMateriaalIngeklapt((i) => !i)}
              />
            ) : (
              <>
                <DeadlinesKaart deadlines={deadlines} />
                <FocustijdKaart data={focustijd} />
              </>
            )}
          </div>
        </div>
      </main>

      {/* Zoals in Figma: de Focustab opent de focusmodus en is verborgen tijdens de focus */}
      {!focusModus && <Focustab onClick={startFocus} />}
    </div>
  );
}
