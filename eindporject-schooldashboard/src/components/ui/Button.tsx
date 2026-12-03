import type { ButtonHTMLAttributes } from "react";
import type { LucideIcon } from "lucide-react";
import "./Button.css";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary";
  icoon?: LucideIcon;
}

export default function Button({ variant = "secondary", icoon: Icoon, children, className, type = "button", ...rest }: ButtonProps) {
  return (
    <button type={type} className={["knop", `knop--${variant}`, "text-body-bold", className].filter(Boolean).join(" ")} {...rest}>
      {Icoon && <Icoon className="knop__icoon" aria-hidden="true" />}
      {children}
    </button>
  );
}
