import type { KeyboardEvent } from "react";
import "./Tabgroep.css";

interface TabOptie<T extends string> {
  waarde: T;
  label: string;
}

interface TabgroepProps<T extends string> {
  label: string;
  opties: TabOptie<T>[];
  geselecteerd: T;
  onChange: (waarde: T) => void;
  controls?: string;
  vol?: boolean;
}

export default function Tabgroep<T extends string>({ label, opties, geselecteerd, onChange, controls, vol = true }: TabgroepProps<T>) {
  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const index = opties.findIndex((o) => o.waarde === geselecteerd);
    if (event.key === "ArrowRight") onChange(opties[(index + 1) % opties.length].waarde);
    if (event.key === "ArrowLeft") onChange(opties[(index - 1 + opties.length) % opties.length].waarde);
  }

  return (
    <div role="tablist" aria-label={label} className={["tabgroep", vol && "tabgroep--vol"].filter(Boolean).join(" ")} onKeyDown={onKeyDown}>
      {opties.map((optie) => {
        const actief = optie.waarde === geselecteerd;
        return (
          <button
            key={optie.waarde}
            type="button"
            role="tab"
            aria-selected={actief}
            aria-controls={controls}
            tabIndex={actief ? 0 : -1}
            className="tab"
            onClick={() => onChange(optie.waarde)}
          >
            {optie.label}
          </button>
        );
      })}
    </div>
  );
}
