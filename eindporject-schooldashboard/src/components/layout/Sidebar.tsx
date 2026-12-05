import { BookOpen, Calendar, ChartColumn, House, Mail, SlidersHorizontal } from "lucide-react";
import { useState } from "react";
import Logo from "./Logo";
import NavItem from "./NavItem";
import "./Sidebar.css";

const hoofdnavigatie = [
  { id: "dashboard", label: "Dashboard", icoon: House },
  { id: "planning", label: "Planning", icoon: Calendar },
  { id: "vakken", label: "Vakken", icoon: BookOpen },
  { id: "resultaten", label: "Resultaten", icoon: ChartColumn },
  { id: "berichten", label: "Berichten", icoon: Mail },
];

interface SidebarProps {
  berichtenOngelezen?: number;
}

export default function Sidebar({ berichtenOngelezen = 0 }: SidebarProps) {
  const [actief, setActief] = useState("dashboard");

  return (
    <aside className="sidebar">
      <div className="sidebar__boven">
        <div className="sidebar__logo">
          <Logo />
        </div>
        <nav aria-label="Hoofdnavigatie">
          <ul className="sidebar__lijst">
            {hoofdnavigatie.map((item) => (
              <li key={item.id}>
                <NavItem
                  label={item.label}
                  icoon={item.icoon}
                  actief={actief === item.id}
                  badge={item.id === "berichten" ? berichtenOngelezen : undefined}
                  badgeLabel="ongelezen"
                  onClick={() => setActief(item.id)}
                />
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <ul className="sidebar__lijst sidebar__extra">
        <li>
          <NavItem
            label="Instellingen"
            icoon={SlidersHorizontal}
            actief={actief === "instellingen"}
            onClick={() => setActief("instellingen")}
          />
        </li>
      </ul>
    </aside>
  );
}
