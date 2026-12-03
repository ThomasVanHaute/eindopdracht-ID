import { Check } from "lucide-react";
import type { InputHTMLAttributes } from "react";
import "./Checkbox.css";

type CheckboxProps = Omit<InputHTMLAttributes<HTMLInputElement>, "type">;

export default function Checkbox({ className, ...rest }: CheckboxProps) {
  return (
    <span className={["checkbox", className].filter(Boolean).join(" ")}>
      <input type="checkbox" className="checkbox__input" {...rest} />
      <span className="checkbox__vak" aria-hidden="true">
        <Check className="checkbox__vinkje" />
      </span>
    </span>
  );
}
