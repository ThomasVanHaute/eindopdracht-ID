import type { CSSProperties } from "react";
import type { FocusDag } from "../../types";
import { cx, formatDuur, formatDuurLang } from "../../utils";
import "./Staafgrafiek.css";

/** Vaste vormen van de staven (in px, zoals in Figma). Hoogtes zijn procenten van het plotvlak. */
const STAAF = {
  breedte: 20,
  radius: 6,
  leegHoogte: 4,
};

interface StaafgrafiekProps {
  dagen: FocusDag[];
  label: string;
  /** Kolomkop van de verborgen tabel, bv. "Dag" of "Week" */
  eenheid: string;
}

/**
 * Custom SVG-staafgrafiek.
 * - Het plotvlak is het content-vak van de <svg>; de padding eromheen biedt
 *   plaats aan de aslabels. Alle y-posities zijn procenten, dus de grafiek
 *   schaalt mee met de hoogte uit de CSS (in rem).
 * - Een verborgen <table> is het tekstalternatief voor schermlezers.
 */
export default function Staafgrafiek({ dagen, label, eenheid }: StaafgrafiekProps) {
  const maxUren = Math.max(1, Math.ceil(Math.max(...dagen.map((d) => d.minuten)) / 60));
  const stap = maxUren > 4 ? Math.ceil(maxUren / 2) : 1;
  const schaalUren = Math.ceil(maxUren / stap) * stap;
  const lijnen = Array.from({ length: schaalUren / stap + 1 }, (_, i) => i * stap);
  const kolomBreedte = 100 / dagen.length;
  const procent = (minuten: number) => (minuten / (schaalUren * 60)) * 100;

  return (
    <figure className="staafgrafiek">
      <figcaption className="visually-hidden">{label}</figcaption>

      <svg className="staafgrafiek__svg text-small" aria-hidden="true" focusable="false">
        {/* Rasterlijnen met aslabels */}
        <g className="staafgrafiek__raster">
          {lijnen.map((uur) => {
            const y = `${100 - (uur / schaalUren) * 100}%`;
            return (
              <g key={uur}>
                <line
                  x1="0"
                  x2="100%"
                  y1={y}
                  y2={y}
                  className={cx("staafgrafiek__rasterlijn", uur === 0 && "staafgrafiek__rasterlijn--nul")}
                />
                <text x="-0.6em" y={y} className="staafgrafiek__as-label" textAnchor="end" dominantBaseline="middle">
                  {uur === 0 ? "0" : `${uur} u`}
                </text>
              </g>
            );
          })}
        </g>

        {/* Eén kolom per dag (of week) */}
        {dagen.map((dag, index) => {
          const hoogte = procent(dag.minuten);
          const top = `${100 - hoogte}%`;
          const stijl = { "--index": index } as CSSProperties;
          const x = `${index * kolomBreedte}%`;
          const breedte = `${kolomBreedte}%`;
          return (
            <g
              key={dag.label}
              className={cx(
                "staafgrafiek__kolom",
                dag.isVandaag && "staafgrafiek__kolom--vandaag",
                dag.isToekomst && "staafgrafiek__kolom--toekomst",
              )}
              style={stijl}
            >
              {/* Geclipte laag: de staaf loopt door onder de nullijn zodat
                  alleen de bovenhoeken afgerond zijn */}
              <svg x={x} width={breedte} height="100%" overflow="hidden">
                {dag.isToekomst ? (
                  <rect
                    className="staafgrafiek__staaf"
                    x="50%"
                    y="100%"
                    width={STAAF.breedte}
                    height={STAAF.leegHoogte}
                    transform={`translate(${-STAAF.breedte / 2} ${-STAAF.leegHoogte})`}
                  />
                ) : (
                  <rect
                    className="staafgrafiek__staaf"
                    x="50%"
                    y={top}
                    width={STAAF.breedte}
                    height="100%"
                    rx={STAAF.radius}
                    transform={`translate(${-STAAF.breedte / 2} 0)`}
                  />
                )}
              </svg>

              {/* Labels mogen buiten het plotvlak vallen */}
              <svg x={x} width={breedte} height="100%" overflow="visible">
                {!dag.isToekomst && (
                  <text className="staafgrafiek__waarde" x="50%" y={top} dy="-0.5em" textAnchor="middle">
                    {formatDuur(dag.minuten)}
                  </text>
                )}
                <text className="staafgrafiek__dag" x="50%" y="100%" dy="1.6em" textAnchor="middle">
                  {dag.label}
                </text>
                {dag.isVandaag && (
                  <text className="staafgrafiek__vandaag" x="50%" y="100%" dy="3.1em" textAnchor="middle">
                    vandaag
                  </text>
                )}
              </svg>
            </g>
          );
        })}
      </svg>

      {/* Tekstalternatief */}
      <table className="visually-hidden">
        <caption>{label}</caption>
        <thead>
          <tr>
            <th scope="col">{eenheid}</th>
            <th scope="col">Focustijd</th>
          </tr>
        </thead>
        <tbody>
          {dagen.map((dag) => (
            <tr key={dag.label}>
              <th scope="row">
                {dag.label}
                {dag.isVandaag && " (vandaag)"}
              </th>
              <td>{dag.isToekomst ? "nog niet" : formatDuurLang(dag.minuten)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  );
}
