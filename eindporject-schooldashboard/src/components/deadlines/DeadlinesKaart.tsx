import { useState } from "react";
import type { DeadlineItem, DeadlineStatus } from "../../types";
import Kaart from "../ui/Kaart";
import Groepstitel from "../ui/Groepstitel";
import Deadline from "./Deadline";
import Filter from "./Filter";
import "./DeadlinesKaart.css";

type FilterWaarde = "alle" | DeadlineStatus;

const groepen: { status: DeadlineStatus; titel: string }[] = [
  { status: "niet-ingediend", titel: "Niet ingediend" },
  { status: "ingediend", titel: "Ingediend" },
];

interface DeadlinesKaartProps {
  deadlines: DeadlineItem[];
  actieveTaakId?: string;
  onOpenTaak: (taakId: string) => void;
}

export default function DeadlinesKaart({ deadlines, actieveTaakId, onOpenTaak }: DeadlinesKaartProps) {
  const [filter, setFilter] = useState<FilterWaarde>("alle");
  const zichtbareGroepen = groepen.filter((g) => filter === "alle" || g.status === filter);

  return (
    <Kaart
      titel="Deadlines"
      titelId="deadlines-titel"
      transitie={{ naam: "deadlines", kant: "rechts" }}
      kop={
        <Filter<FilterWaarde>
          legende="Filter deadlines"
          naam="deadline-filter"
          geselecteerd={filter}
          onChange={setFilter}
          opties={[
            { waarde: "alle", label: "Alle" },
            { waarde: "niet-ingediend", label: "Niet ingediend" },
            { waarde: "ingediend", label: "Ingediend" },
          ]}
        />
      }
    >
      <div className="deadlines__lijst">
        {zichtbareGroepen.map((groep) => {
          const items = deadlines.filter((d) => d.status === groep.status);
          const id = `deadlines-${groep.status}`;
          return (
            <section key={`${filter}-${groep.status}`} className="deadlines__groep" aria-labelledby={id}>
              <Groepstitel id={id} titel={groep.titel} aantal={items.length} />
              <ul>
                {items.map((d) => (
                  <Deadline
                    key={d.id}
                    titel={d.titel}
                    vak={d.vak}
                    datum={d.datum}
                    actief={d.taakId === actieveTaakId}
                    onOpen={() => onOpenTaak(d.taakId)}
                  />
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </Kaart>
  );
}
