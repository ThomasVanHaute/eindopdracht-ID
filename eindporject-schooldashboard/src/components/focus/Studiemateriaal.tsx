import { ChevronDown, ChevronUp, PanelRight, PanelRightOpen } from "lucide-react";
import type { BestandGroep } from "../../types";
import { cx } from "../../utils";
import Groepstitel from "../ui/Groepstitel";
import IconButton from "../ui/IconButton";
import Kaart from "../ui/Kaart";
import Kruimelpad from "../ui/Kruimelpad";
import Bestand from "./Bestand";
import "./Studiemateriaal.css";

interface StudiemateriaalProps {
  kruimelpad: string[];
  groepen: BestandGroep[];
  ingeklapt: boolean;
  onToggle: () => void;
  /** Mobiel: bottom sheet onderaan het scherm in plaats van een kaart in de rechterkolom */
  sheet?: boolean;
}

export default function Studiemateriaal({ kruimelpad, groepen, ingeklapt, onToggle, sheet = false }: StudiemateriaalProps) {
  const aantal = groepen.reduce((totaal, groep) => totaal + groep.bestanden.length, 0);
  const iconen = sheet ? { open: ChevronDown, dicht: ChevronUp } : { open: PanelRight, dicht: PanelRightOpen };
  const ondertitel =
    sheet && ingeklapt ? `${aantal} bestanden · blijft beschikbaar tijdens je focus` : "Blijft beschikbaar tijdens je focus";

  return (
    <Kaart
      className={cx("studiemateriaal", ingeklapt && "studiemateriaal--ingeklapt", sheet && "studiemateriaal--sheet")}
      titel="Studiemateriaal"
      titelId="studiemateriaal-titel"
      ondertitel={ondertitel}
      transitie={{ naam: "studiemateriaal", kant: sheet ? "onder" : "rechts" }}
      actie={
        <IconButton
          icoon={ingeklapt ? iconen.dicht : iconen.open}
          label={ingeklapt ? "Studiemateriaal uitklappen" : "Studiemateriaal inklappen"}
          aria-expanded={!ingeklapt}
          aria-controls="studiemateriaal-inhoud"
          onClick={onToggle}
        />
      }
    >
      <div id="studiemateriaal-inhoud" className="studiemateriaal__inhoud" inert={ingeklapt}>
        <div className="studiemateriaal__binnen">
          <Kruimelpad niveaus={kruimelpad} />
          <div className="studiemateriaal__bestanden">
            {groepen.map((groep, index) => {
              const id = `materiaal-groep-${index}`;
              return (
                <section key={groep.titel} aria-labelledby={id}>
                  <Groepstitel id={id} titel={groep.titel} aantal={groep.bestanden.length} />
                  <ul>
                    {groep.bestanden.map((b) => (
                      <Bestand key={b.id} titel={b.titel} info={b.info} type={b.type} href={b.href} />
                    ))}
                  </ul>
                </section>
              );
            })}
          </div>
        </div>
      </div>
    </Kaart>
  );
}
