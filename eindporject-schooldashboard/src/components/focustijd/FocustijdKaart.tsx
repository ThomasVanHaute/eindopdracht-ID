import { useState } from "react";
import type { FocusPeriode } from "../../types";
import { focusMelding, formatDuurLang } from "../../utils";
import Kaart from "../ui/Kaart";
import PositieveMelding from "../ui/PositieveMelding";
import Tabgroep from "../ui/Tabgroep";
import Voortgangsbalk from "../ui/Voortgangsbalk";
import Staafgrafiek from "./Staafgrafiek";
import "./FocustijdKaart.css";

type Periode = "week" | "semester";

interface FocustijdKaartProps {
  data: Record<Periode, FocusPeriode>;
}

export default function FocustijdKaart({ data }: FocustijdKaartProps) {
  const [periode, setPeriode] = useState<Periode>("week");
  const huidig = data[periode];
  const procent = Math.round((huidig.totaalMinuten / huidig.doelMinuten) * 100);
  const doelNaam = huidig.doelLabel.toLowerCase();

  return (
    <Kaart
      titel="Focustijd"
      titelId="focustijd-titel"
      transitie={{ naam: "focustijd", kant: "rechts" }}
      kop={
        <Tabgroep<Periode>
          label="Periode focustijd"
          controls="focustijd-paneel"
          geselecteerd={periode}
          onChange={setPeriode}
          opties={[
            { waarde: "week", label: "Week" },
            { waarde: "semester", label: "Semester" },
          ]}
        />
      }
    >
      <div id="focustijd-paneel" role="tabpanel" className="focustijd">
        <PositieveMelding tekst={focusMelding(procent, doelNaam)} />
        <div className="focustijd__samenvatting">
          <div className="focustijd__cijfers">
            <div className="focustijd__totaal">
              <p className="text-heading-2">{formatDuurLang(huidig.totaalMinuten)}</p>
              <p className="text-small text-soft">{huidig.bijschrift}</p>
            </div>
            <div className="focustijd__doel">
              <p className="text-body-bold">
                {huidig.doelLabel} {formatDuurLang(huidig.doelMinuten)}
              </p>
              <p className="text-small text-soft">{procent}% bereikt</p>
            </div>
          </div>
          <Voortgangsbalk waarde={huidig.totaalMinuten} max={huidig.doelMinuten} label={`${huidig.doelLabel} voortgang`} />
        </div>
        <Staafgrafiek key={periode} dagen={huidig.dagen} label={`Focustijd per ${periode === "week" ? "dag" : "week"}`} />
      </div>
    </Kaart>
  );
}
