import "./Toets.css";

export default function Toets({ label }: { label: string }) {
  return <kbd className="toets text-small-bold">{label}</kbd>;
}
