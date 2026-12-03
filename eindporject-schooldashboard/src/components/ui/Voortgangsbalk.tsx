import type { CSSProperties } from "react";
import "./Voortgangsbalk.css";

interface VoortgangsbalkProps {
  waarde: number;
  max: number;
  label: string;
}

export default function Voortgangsbalk({ waarde, max, label }: VoortgangsbalkProps) {
  const procent = Math.min(100, Math.max(0, (waarde / max) * 100));
  return (
    <div
      className="voortgangsbalk"
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={waarde}
      style={{ "--voortgang": `${procent}%` } as CSSProperties}
    >
      <span className="voortgangsbalk__voortgang" />
    </div>
  );
}
