import { Target } from "lucide-react";
import "./Focustab.css";

interface FocustabProps {
  onClick: () => void;
}

export default function Focustab({ onClick }: FocustabProps) {
  return (
    <button type="button" className="focustab" onClick={onClick}>
      <Target className="focustab__icoon" aria-hidden="true" />
      <span className="focustab__label text-body-bold">Focus</span>
    </button>
  );
}
