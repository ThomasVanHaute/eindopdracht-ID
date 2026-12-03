import type { ButtonHTMLAttributes } from "react";
import type { LucideIcon } from "lucide-react";
import "./IconButton.css";

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icoon: LucideIcon;
  label: string;
}

export default function IconButton({ icoon: Icoon, label, className, type = "button", ...rest }: IconButtonProps) {
  return (
    <button type={type} aria-label={label} title={label} className={["icoonknop", className].filter(Boolean).join(" ")} {...rest}>
      <Icoon className="icoonknop__icoon" aria-hidden="true" />
    </button>
  );
}
