import "./Deadline.css";

interface DeadlineProps {
  titel: string;
  vak: string;
  datum: string;
}

export default function Deadline({ titel, vak, datum }: DeadlineProps) {
  return (
    <li className="deadline">
      <div className="deadline__tekst">
        <p className="text-body-bold">{titel}</p>
        <p className="text-small text-soft">{vak}</p>
      </div>
      <p className="deadline__datum text-body-medium">{datum}</p>
    </li>
  );
}
