import type { CSSProperties } from "react";
import type { FocusDag } from "../../types";
import { formatDuur } from "../../utils";
import "./Staafgrafiek.css";

interface StaafgrafiekProps {
  dagen: FocusDag[];
  label: string;
}

export default function Staafgrafiek({ dagen, label }: StaafgrafiekProps) {
  const maxUren = Math.max(1, Math.ceil(Math.max(...dagen.map((d) => d.minuten)) / 60));
  const stap = maxUren > 4 ? Math.ceil(maxUren / 2) : 1;
  const schaalUren = Math.ceil(maxUren / stap) * stap;
  const lijnen = Array.from({ length: schaalUren / stap + 1 }, (_, i) => i * stap);

  return (
    <figure className="staafgrafiek" aria-label={label}>
      <div className="staafgrafiek__plot">
        <ul className="staafgrafiek__raster" aria-hidden="true">
          {lijnen.map((uur) => (
            <li
              key={uur}
              className={`staafgrafiek__rasterlijn ${uur === 0 ? "staafgrafiek__rasterlijn--nul" : ""}`}
              style={{ "--positie": uur / schaalUren } as CSSProperties}
            >
              <span className="staafgrafiek__as-label text-small text-soft">{uur === 0 ? "0" : `${uur} u`}</span>
            </li>
          ))}
        </ul>
        <ol className="staafgrafiek__staven">
          {dagen.map((dag, index) => {
            const waarde = dag.isToekomst ? "nog niet" : formatDuur(dag.minuten);
            return (
              <li
                key={dag.label}
                className={[
                  "staafgrafiek__kolom",
                  dag.isVandaag && "staafgrafiek__kolom--vandaag",
                  dag.isToekomst && "staafgrafiek__kolom--toekomst",
                ]
                  .filter(Boolean)
                  .join(" ")}
                style={{ "--waarde": dag.minuten / (schaalUren * 60), "--index": index } as CSSProperties}
              >
                <span className="staafgrafiek__waarde text-small">{dag.isToekomst ? "" : waarde}</span>
                <span className="staafgrafiek__staaf" />
                <span className="staafgrafiek__dag text-small">
                  {dag.label}
                  {dag.isVandaag && <span className="staafgrafiek__vandaag">vandaag</span>}
                  {dag.isToekomst && <span className="visually-hidden">: nog niet</span>}
                </span>
              </li>
            );
          })}
        </ol>
      </div>
    </figure>
  );
}
