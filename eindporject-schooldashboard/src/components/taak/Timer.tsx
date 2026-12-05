import { formatTimer } from "../../utils";
import "./Timer.css";

interface TimerProps {
  seconden: number;
  bijschrift: string;
}

/** Focustimer die optelt. Geen aftelling en geen voortgangsring: geen tijdsdruk. */
export default function Timer({ seconden, bijschrift }: TimerProps) {
  return (
    <div className="timer" role="timer" aria-live="off">
      <div className="timer__midden">
        <p className="timer__tijd text-display">{formatTimer(seconden)}</p>
        <p className="text-body text-soft">{bijschrift}</p>
      </div>
    </div>
  );
}
