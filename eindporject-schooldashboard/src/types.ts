export type KalenderType = "Voorbij" | "Volgende" | "Gepland" | "Werk" | "Vrij";

export interface KalenderItem {
  id: string;
  titel: string;
  start: number; // uur als decimaal, bv. 8.5 = 08:30
  einde: number;
  lokaal?: string;
  /** Soort activiteit, bv. "Les" of "Werk" (getoond in het mobiele dagoverzicht) */
  soort?: string;
  type: KalenderType;
}

export interface Stap {
  id: string;
  label: string;
  done: boolean;
}

export interface Taak {
  id: string;
  titel: string;
  vak: string;
  deadline: string;
  schatting: string;
  /** Geschatte duur in minuten: bepaalt tot wanneer meldingen uit staan tijdens de focus */
  schattingMinuten: number;
  schattingUitleg: string;
  stappen: Stap[];
  /** Pad naar de taak in Leho, getoond boven het studiemateriaal */
  kruimelpad: string[];
  studiemateriaal: BestandGroep[];
}

export type DeadlineStatus = "niet-ingediend" | "ingediend";

export interface DeadlineItem {
  id: string;
  titel: string;
  vak: string;
  datum: string;
  status: DeadlineStatus;
  /** Taak die opent als je op de deadline klikt */
  taakId: string;
}

export interface FocusDag {
  label: string;
  minuten: number;
  isVandaag?: boolean;
  isToekomst?: boolean;
}

export interface FocusPeriode {
  totaalMinuten: number;
  doelMinuten: number;
  bijschrift: string;
  doelLabel: string;
  dagen: FocusDag[];
}

export type BestandType = "Presentatie" | "PDF" | "Video" | "Indienen";

export interface BestandItem {
  id: string;
  titel: string;
  info: string;
  type: BestandType;
  href?: string;
}

export interface BestandGroep {
  titel: string;
  bestanden: BestandItem[];
}

export type FocusStatus = "gestopt" | "actief" | "gepauzeerd";
