import { useEffect, useEffectEvent, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { breakpoints } from "../breakpoints";
import DeadlinesKaart from "../components/deadlines/DeadlinesKaart";
import Focusbalk from "../components/focus/Focusbalk";
import Focussessie from "../components/focus/Focussessie";
import Studiemateriaal from "../components/focus/Studiemateriaal";
import FocustijdKaart from "../components/focustijd/FocustijdKaart";
import VandaagKaart from "../components/kalender/VandaagKaart";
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
  nu,
  planningLink,
  startTaakId,
  taken as startTaken,
  vandaag,
  vrijeFocusMinuten,
} from "../data/dashboard";
import { useMediaQuery } from "../hooks/useMediaQuery";
import type { FocusStatus } from "../types";
import { cx } from "../utils";
import "./Dashboard.css";

/**
 * Voert een state-wijziging uit binnen een view transition (als de browser dat kan).
 * Geeft een promise terug die klaar is zodra de DOM bijgewerkt is.
 */
function metTransitie(wijziging: () => void): Promise<void> {
  if (!document.startViewTransition) {
    flushSync(wijziging);
    return Promise.resolve();
  }
  return document.startViewTransition(() => flushSync(wijziging)).updateCallbackDone;
}

/** Tijdstip binnen x minuten, als "HH:MM". */
function tijdOver(minuten: number): string {
  const tijd = new Date(Date.now() + minuten * 60_000);
  return tijd.toLocaleTimeString("nl-BE", { hour: "2-digit", minute: "2-digit" });
}

export default function Dashboard() {
  const isMobiel = useMediaQuery(breakpoints.mobiel);
  const [taken, setTaken] = useState(startTaken);
  const [actieveTaakId, setActieveTaakId] = useState(startTaakId);
  // Focus zonder taak: het taakpaneel toont alleen de timer, studiemateriaal verdwijnt
  const [zonderTaak, setZonderTaak] = useState(false);
  const titelRef = useRef<HTMLHeadingElement>(null);
  const [status, setStatus] = useState<FocusStatus>("gestopt");
  // Timer op basis van tijdstempels: werkt ook als de browser timers in een
  // achtergrond-tabblad vertraagt (dan zou "tikken tellen" achterlopen)
  const [opgebouwdMs, setOpgebouwdMs] = useState(0); // tijd van vorige stukken (voor een pauze)
  const [gestartOp, setGestartOp] = useState<number | null>(null); // start van het lopende stuk
  const [klok, setKlok] = useState(() => Date.now()); // laatst opgehaald tijdstip
  const [materiaalIngeklapt, setMateriaalIngeklapt] = useState(false);
  const [meldingenTot, setMeldingenTot] = useState("");

  const focusModus = status !== "gestopt";
  const actieveTaak = taken.find((t) => t.id === actieveTaakId) ?? taken[0];
  const taak = zonderTaak ? null : actieveTaak;
  const lopendMs = gestartOp === null ? 0 : Math.max(0, klok - gestartOp);
  const seconden = Math.floor((opgebouwdMs + lopendMs) / 1000);

  // Zolang de timer loopt: elke seconde het huidige tijdstip ophalen zodat het
  // scherm ververst. De interval telt zelf niets, de tijd komt uit Date.now().
  useEffect(() => {
    if (gestartOp === null) return;
    const interval = window.setInterval(() => setKlok(Date.now()), 1000);
    return () => window.clearInterval(interval);
  }, [gestartOp]);

  /** Start (of hervat) het lopende stuk van de timer. */
  function startTimer() {
    const tijd = Date.now();
    setGestartOp(tijd);
    setKlok(tijd);
  }

  function startFocus(metTaak = true) {
    metTransitie(() => {
      setZonderTaak(!metTaak);
      setOpgebouwdMs(0);
      startTimer();
      setStatus("actief");
      setMeldingenTot(tijdOver(metTaak ? actieveTaak.schattingMinuten : vrijeFocusMinuten));
      // Op mobiel start het studiemateriaal als ingeklapte sheet
      setMateriaalIngeklapt(isMobiel);
    });
  }

  function stopFocus() {
    metTransitie(() => {
      setStatus("gestopt");
      setGestartOp(null);
      setOpgebouwdMs(0);
      // Na het stoppen staat de laatst gekozen taak weer klaar
      setZonderTaak(false);
    });
  }

  /** Klik op een deadline: die taak wordt actief en de focus springt naar de titel. */
  function openTaak(taakId: string) {
    // Na de wissel: focus (en scroll op mobiel) naar de titel van de nieuwe taak
    metTransitie(() => setActieveTaakId(taakId)).then(() => titelRef.current?.focus());
  }

  function togglePauze() {
    if (status === "actief" && gestartOp !== null) {
      // Pauze: het lopende stuk bij de opgebouwde tijd tellen en de klok stilzetten
      setOpgebouwdMs((ms) => ms + (Date.now() - gestartOp));
      setGestartOp(null);
      setStatus("gepauzeerd");
    } else {
      startTimer();
      setStatus("actief");
    }
  }

  // Esc stopt de focusmodus. useEffectEvent: de handler ziet altijd de nieuwste
  // stopFocus, zonder dat de listener bij elke render opnieuw gekoppeld wordt.
  const onEscape = useEffectEvent((event: KeyboardEvent) => {
    if (event.key === "Escape") stopFocus();
  });

  useEffect(() => {
    if (!focusModus) return;
    const onKeyDown = (event: KeyboardEvent) => onEscape(event);
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [focusModus]);

  function toggleStap(id: string) {
    setTaken((lijst) =>
      lijst.map((t) =>
        t.id === actieveTaakId
          ? { ...t, stappen: t.stappen.map((s) => (s.id === id ? { ...s, done: !s.done } : s)) }
          : t,
      ),
    );
  }

  /** Vinkt de eerstvolgende open stap af (knop "Stap afgerond" op mobiel). */
  function rondStapAf() {
    const volgende = taak?.stappen.find((s) => !s.done);
    if (volgende) toggleStap(volgende.id);
  }

  return (
    <div className={cx("dashboard", focusModus && "dashboard--focus")}>
      <a href="#inhoud" className="skiplink">
        Naar de inhoud
      </a>

      <Sidebar berichtenOngelezen={berichtenOngelezen} />

      <main id="inhoud" className="dashboard__main" tabIndex={-1}>
        {focusModus && isMobiel ? (
          <Focusbalk meldingenTot={meldingenTot} onStop={stopFocus} />
        ) : (
          <Topbar datum={vandaag} initialen={gebruiker.initialen} naam={gebruiker.naam} />
        )}

        {/* DOM-volgorde = belangrijkste eerst (de taak). Op desktop plaatst
            grid-template-areas de kolommen visueel links/midden/rechts. */}
        <div className="dashboard__kolommen">
          <div className="dashboard__midden">
            <TaakPaneel
              key={taak?.id ?? "zonder-taak"}
              taak={taak}
              titelRef={titelRef}
              seconden={seconden}
              status={status}
              compact={isMobiel}
              onStart={() => startFocus(true)}
              onStartZonderTaak={() => startFocus(false)}
              onStop={stopFocus}
              onPauzeToggle={togglePauze}
              onToggleStap={toggleStap}
              onStapAfgerond={rondStapAf}
            />
          </div>

          {!(focusModus && isMobiel) && (
            <div className="dashboard__links">
              {focusModus ? (
                <Focussessie onStop={stopFocus} />
              ) : (
                <VandaagKaart
                  items={kalender}
                  bereikStart={kalenderBereik.start}
                  bereikEinde={kalenderBereik.einde}
                  nu={nu}
                  planningLink={planningLink}
                  compact={isMobiel}
                />
              )}
            </div>
          )}

          <div className="dashboard__rechts">
            {/* Zonder taak is er geen studiemateriaal: het paneel wordt niet getoond */}
            {focusModus ? (
              taak && (
                <Studiemateriaal
                  kruimelpad={taak.kruimelpad}
                  groepen={taak.studiemateriaal}
                  ingeklapt={materiaalIngeklapt}
                  sheet={isMobiel}
                  onToggle={() => setMateriaalIngeklapt((i) => !i)}
                />
              )
            ) : (
              <>
                <DeadlinesKaart deadlines={deadlines} actieveTaakId={actieveTaakId} onOpenTaak={openTaak} />
                <FocustijdKaart data={focustijd} />
              </>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
