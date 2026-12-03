import type { LucideIcon } from "lucide-react";
import Badge from "../ui/Badge";
import "./NavItem.css";

interface NavItemProps {
  label: string;
  icoon: LucideIcon;
  actief?: boolean;
  badge?: number;
  badgeLabel?: string;
  onClick?: () => void;
}

export default function NavItem({ label, icoon: Icoon, actief = false, badge, badgeLabel, onClick }: NavItemProps) {
  return (
    <a
      href="#"
      className="navitem"
      aria-current={actief ? "page" : undefined}
      onClick={(event) => {
        event.preventDefault();
        onClick?.();
      }}
    >
      <Icoon className="navitem__icoon" aria-hidden="true" />
      <span className="navitem__label">{label}</span>
      {badge !== undefined && badge > 0 && <Badge waarde={badge} label={badgeLabel} />}
    </a>
  );
}
