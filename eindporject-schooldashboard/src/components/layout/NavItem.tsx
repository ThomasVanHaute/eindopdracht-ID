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
  const toonBadge = badge !== undefined && badge > 0;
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
      <span className="navitem__icoonvak">
        <Icoon className="navitem__icoon" aria-hidden="true" />
      </span>
      <span className="navitem__label">{label}</span>
      {/* Op mobiel staat de badge rechtsboven op het icoon, op desktop achteraan (zie CSS) */}
      {toonBadge && (
        <span className="navitem__badge">
          <Badge waarde={badge} label={badgeLabel} />
        </span>
      )}
    </a>
  );
}
