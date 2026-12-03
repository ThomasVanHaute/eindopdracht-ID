import { Clock } from "lucide-react";
import "./Schatting.css";

interface SchattingProps {
  tijd: string;
  uitleg: string;
}

export default function Schatting({ tijd, uitleg }: SchattingProps) {
  return (
    <div className="schatting">
      <Clock className="schatting__icoon" aria-hidden="true" />
      <p className="schatting__tekst">
        <span className="text-body-bold">
          <span className="visually-hidden">Geschatte duur: </span>
          {tijd}
        </span>
        <span className="text-small text-soft">{uitleg}</span>
      </p>
    </div>
  );
}
