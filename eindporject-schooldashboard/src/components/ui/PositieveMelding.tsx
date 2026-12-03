import { Target } from "lucide-react";
import "./PositieveMelding.css";

/**
 * Eén vaste meldingszone (role="status"): bij een nieuwe tekst wordt de oude
 * vervangen in plaats van een tweede melding toe te voegen.
 */
export default function PositieveMelding({ tekst }: { tekst: string }) {
  return (
    <p className="positieve-melding text-small-bold" role="status">
      <Target className="positieve-melding__icoon" aria-hidden="true" />
      <span key={tekst} className="positieve-melding__tekst">
        {tekst}
      </span>
    </p>
  );
}
