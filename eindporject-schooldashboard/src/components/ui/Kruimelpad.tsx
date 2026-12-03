import { ChevronRight } from "lucide-react";
import { Fragment } from "react";
import "./Kruimelpad.css";

interface KruimelpadProps {
  niveaus: string[];
}

export default function Kruimelpad({ niveaus }: KruimelpadProps) {
  return (
    <nav aria-label="Kruimelpad" className="kruimelpad">
      <ol className="kruimelpad__lijst">
        {niveaus.map((niveau, index) => {
          const laatste = index === niveaus.length - 1;
          return (
            <Fragment key={niveau}>
              <li className="kruimelpad__item">
                {laatste ? (
                  <span aria-current="page" className="text-small-bold">{niveau}</span>
                ) : (
                  <a href="#" className="kruimelpad__link text-small text-soft">{niveau}</a>
                )}
              </li>
              {!laatste && (
                <li aria-hidden="true" className="kruimelpad__scheiding">
                  <ChevronRight />
                </li>
              )}
            </Fragment>
          );
        })}
      </ol>
    </nav>
  );
}
