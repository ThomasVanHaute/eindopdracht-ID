import { Target } from "lucide-react";
import "./Logo.css";

export default function Logo() {
  return (
    <a href="#" className="logo" aria-label="Kalm – naar dashboard">
      <span className="logo__beeldmerk" aria-hidden="true">
        <Target className="logo__symbool" />
      </span>
      <span className="logo__woordmerk" aria-hidden="true">Kalm</span>
    </a>
  );
}
