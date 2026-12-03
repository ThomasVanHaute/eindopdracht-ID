import Avatar from "../ui/Avatar";
import "./Topbar.css";

interface TopbarProps {
  datum: string;
  initialen: string;
  naam: string;
}

export default function Topbar({ datum, initialen, naam }: TopbarProps) {
  return (
    <header className="topbar">
      <p className="text-body text-soft">{datum}</p>
      <div className="topbar__acties">
        <Avatar initialen={initialen} naam={naam} />
      </div>
    </header>
  );
}
