import Avatar from "../ui/Avatar";
import Logo from "./Logo";
import "./Topbar.css";

interface TopbarProps {
  datum: string;
  initialen: string;
  naam: string;
}

export default function Topbar({ datum, initialen, naam }: TopbarProps) {
  return (
    <header className="topbar">
      {/* Op mobiel verdwijnt de sidebar, dan staat het logo hier */}
      <div className="topbar__logo">
        <Logo />
      </div>
      <p className="topbar__datum text-body text-soft">{datum}</p>
      <div className="topbar__acties">
        <Avatar initialen={initialen} naam={naam} />
      </div>
    </header>
  );
}
