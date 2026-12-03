import "./Groepstitel.css";

interface GroepstitelProps {
  titel: string;
  aantal: number;
  id?: string;
}

export default function Groepstitel({ titel, aantal, id }: GroepstitelProps) {
  return (
    <h3 id={id} className="groepstitel text-small-bold text-soft">
      {titel} · {aantal}
    </h3>
  );
}
