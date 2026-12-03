import { PanelRight, PanelRightOpen } from "lucide-react";
import type { BestandGroep } from "../../types";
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
}

export default function Studiemateriaal({ kruimelpad, groepen, ingeklapt, onToggle }: StudiemateriaalProps) {
  return (
    <Kaart
      className={`studiemateriaal ${ingeklapt ? "studiemateriaal--ingeklapt" : ""}`}
      titel="Studiemateriaal"
      titelId="studiemateriaal-titel"
      ondertitel="Blijft beschikbaar tijdens je focus"
      transitie={{ naam: "studiemateriaal", kant: "rechts" }}
      actie={
        <IconButton
          icoon={ingeklapt ? PanelRightOpen : PanelRight}
          label={ingeklapt ? "Paneel uitklappen" : "Paneel inklappen"}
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
