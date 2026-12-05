import { ArrowRight } from "lucide-react";
import "./Tekstlink.css";

interface TekstlinkProps {
  label: string;
  href: string;
}

export default function Tekstlink({ label, href }: TekstlinkProps) {
  return (
    <a href={href} className="tekstlink text-body-bold">
      {label}
      <ArrowRight className="tekstlink__icoon" aria-hidden="true" />
    </a>
  );
}
