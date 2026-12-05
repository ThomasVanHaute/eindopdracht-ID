import "./Deadline.css";

interface DeadlineProps {
  titel: string;
  vak: string;
  datum: string;
  /** Deze deadline hoort bij de taak die nu open staat */
  actief?: boolean;
  onOpen: () => void;
}

/** Deadline als knop: klikken maakt de bijhorende taak de actieve taak. */
export default function Deadline({ titel, vak, datum, actief = false, onOpen }: DeadlineProps) {
  return (
    <li className="deadline">
      <button type="button" className="deadline__knop" aria-current={actief ? "true" : undefined} onClick={onOpen}>
        <span className="deadline__tekst">
          <span className="visually-hidden">Taak openen: </span>
          <span className="text-body-bold">{titel}</span>
          <span className="text-small text-soft">{vak}</span>
        </span>
        <span className="deadline__datum text-body-medium">{datum}</span>
        {actief && <span className="visually-hidden"> (actieve taak)</span>}
      </button>
    </li>
  );
}
