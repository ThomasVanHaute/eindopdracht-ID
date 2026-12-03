import Checkbox from "../ui/Checkbox";
import "./StapItem.css";

interface StapItemProps {
  id: string;
  label: string;
  done: boolean;
  onToggle: (id: string) => void;
}

export default function StapItem({ id, label, done, onToggle }: StapItemProps) {
  const inputId = `stap-${id}`;
  return (
    <li className="stap">
      <Checkbox id={inputId} checked={done} onChange={() => onToggle(id)} />
      <label htmlFor={inputId} className={`stap__label text-body ${done ? "stap__label--done" : ""}`}>
        <span className="stap__tekst">{label}</span>
      </label>
    </li>
  );
}
