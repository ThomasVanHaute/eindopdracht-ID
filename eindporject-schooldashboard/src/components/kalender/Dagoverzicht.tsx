import { Check } from "lucide-react";
import { Fragment } from "react";
import type { KalenderItem } from "../../types";
import { cx, formatDuur, formatUur } from "../../utils";
import "./Dagoverzicht.css";

interface DagoverzichtProps {
  items: KalenderItem[];
  /** Huidig tijdstip als decimaal uur */
  nu: number;
}

/** Mobiele weergave van vandaag: een lijst met een "Nu"-markering in plaats van een tijdsrooster. */
export default function Dagoverzicht({ items, nu }: DagoverzichtProps) {
  const gesorteerd = [...items].sort((a, b) => a.start - b.start);
  const volgendeIndex = gesorteerd.findIndex((item) => item.start >= nu);
  const volgende = gesorteerd[volgendeIndex];
  const bezig = gesorteerd.some((item) => item.start <= nu && item.einde > nu);
  const vrijMinuten = volgende && !bezig ? Math.round((volgende.start - nu) * 60) : 0;

  const nuMarkering = (
    <li key="nu" className="dagoverzicht__nu text-small-bold" aria-current="time">
      <span className="dagoverzicht__nu-punt" aria-hidden="true" />
      <span>
        Nu{vrijMinuten > 0 && ` · ${formatDuur(vrijMinuten)} vrij`}
      </span>
      <span className="dagoverzicht__nu-lijn" aria-hidden="true" />
    </li>
  );

  return (
    <ol className="dagoverzicht" aria-label="Activiteiten vandaag">
      {gesorteerd.map((item, index) => (
        <Fragment key={item.id}>
          {index === volgendeIndex && nuMarkering}
          <li className={cx("dagoverzicht__item", `dagoverzicht__item--${item.type.toLowerCase()}`)}>
            <p className="dagoverzicht__tijd">
              <time className="text-body-bold">{formatUur(item.start)}</time>
              <span className="visually-hidden"> tot </span>
              <time className="text-small text-soft">{formatUur(item.einde)}</time>
            </p>
            <div className="dagoverzicht__info">
              <p className="text-body-bold">{item.titel}</p>
              <p className="text-small text-soft">{[item.soort, item.lokaal].filter(Boolean).join(" · ")}</p>
              {item.type === "Voorbij" && (
                <p className="dagoverzicht__status text-small">
                  <Check className="dagoverzicht__status-icoon" aria-hidden="true" />
                  Afgelopen
                </p>
              )}
            </div>
          </li>
        </Fragment>
      ))}
      {volgendeIndex === -1 && nuMarkering}
    </ol>
  );
}
