import "./Badge.css";

interface BadgeProps {
  waarde: number | string;
  label?: string;
}

export default function Badge({ waarde, label }: BadgeProps) {
  return (
    <span className="badge text-small-bold">
      {waarde}
      {label && <span className="visually-hidden"> {label}</span>}
    </span>
  );
}
