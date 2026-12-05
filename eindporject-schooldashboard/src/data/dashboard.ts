import type {
  DeadlineItem,
  FocusPeriode,
  KalenderItem,
  Taak,
} from "../types";

export const gebruiker = {
  initialen: "LV",
  naam: "Lotte Vermeulen",
};

export const vandaag = "Donderdag 21 november · week 9 van het semester";

export const kalenderBereik = { start: 8, einde: 22 };

/** Huidig tijdstip van de mock (11:50), als decimaal uur */
export const nu = 11 + 50 / 60;

export const planningLink = { label: "Hele planning", href: "#planning" };

export const kalender: KalenderItem[] = [
  { id: "db", titel: "Databases", start: 8.5, einde: 10.5, lokaal: "A.1.204", soort: "Les", type: "Voorbij" },
  { id: "webdev", titel: "Webdevelopment", start: 13.5, einde: 15.5, lokaal: "B.3.012", soort: "Les", type: "Volgende" },
  { id: "prog", titel: "Programmeren 1", start: 16, einde: 17.5, lokaal: "B.2.110", soort: "Les", type: "Gepland" },
  { id: "job", titel: "Studentenjob", start: 18.5, einde: 21.5, soort: "Werk", type: "Werk" },
];

/** Eén taak per deadline. Klik je op een deadline, dan wordt die taak de actieve taak. */
export const taken: Taak[] = [
  {
    id: "wireframes",
    titel: "Wireframes afwerken",
    vak: "UX Design",
    deadline: "vr 22 nov · 23:59",
    schatting: "± 45 min",
    schattingMinuten: 45,
    schattingUitleg: "geschat op basis van je vorige taken",
    stappen: [
      { id: "s1", label: "Schetsen van de startpagina", done: true },
      { id: "s2", label: "Wireframe startpagina", done: false },
      { id: "s3", label: "Wireframe detailpagina", done: false },
      { id: "s4", label: "Wireframe mobiele versie", done: false },
      { id: "s5", label: "Feedback vragen aan een medestudent", done: false },
    ],
    kruimelpad: ["Vakken", "UX Design", "Taken", "Wireframes"],
    studiemateriaal: [
      {
        titel: "Presentaties",
        bestanden: [{ id: "b1", titel: "Les 6: Wireframing", info: "Slides · 34 dia’s", type: "Presentatie" }],
      },
      {
        titel: "Theorie",
        bestanden: [
          { id: "b2", titel: "Hoofdstuk 4: Informatiearchitectuur", info: "PDF · 12 pagina’s", type: "PDF" },
          { id: "b3", titel: "Opdrachtfiche Wireframes", info: "PDF · 2 pagina’s", type: "PDF" },
        ],
      },
      {
        titel: "Video’s",
        bestanden: [
          { id: "b4", titel: "Van schets naar wireframe", info: "Video · 14 min", type: "Video" },
          { id: "b5", titel: "Figma: frames en auto layout", info: "Video · 9 min", type: "Video" },
        ],
      },
      {
        titel: "Indienen",
        bestanden: [{ id: "b6", titel: "Wireframes indienen", info: "Leho · vr 22 nov, 23:59", type: "Indienen" }],
      },
    ],
  },
  {
    id: "functies",
    titel: "Oefenreeks functies maken",
    vak: "Programmeren 1",
    deadline: "wo 27 nov · 23:59",
    schatting: "± 1 u 30",
    schattingMinuten: 90,
    schattingUitleg: "geschat op basis van je vorige oefenreeksen",
    stappen: [
      { id: "f1", label: "Theorie over functies herlezen", done: false },
      { id: "f2", label: "Oefeningen 1 tot 4 maken", done: false },
      { id: "f3", label: "Oefeningen 5 tot 8 maken", done: false },
      { id: "f4", label: "Code testen met de voorbeelden", done: false },
    ],
    kruimelpad: ["Vakken", "Programmeren 1", "Taken", "Oefenreeks functies"],
    studiemateriaal: [
      {
        titel: "Presentaties",
        bestanden: [{ id: "f-b1", titel: "Les 7: Functies", info: "Slides · 28 dia’s", type: "Presentatie" }],
      },
      {
        titel: "Theorie",
        bestanden: [{ id: "f-b2", titel: "Oefenreeks 5: functies", info: "PDF · 4 pagina’s", type: "PDF" }],
      },
      {
        titel: "Video’s",
        bestanden: [{ id: "f-b3", titel: "Parameters en returnwaarden", info: "Video · 11 min", type: "Video" }],
      },
      {
        titel: "Indienen",
        bestanden: [{ id: "f-b4", titel: "Oefenreeks indienen", info: "Leho · wo 27 nov, 23:59", type: "Indienen" }],
      },
    ],
  },
  {
    id: "sql-joins",
    titel: "Labo 4: SQL joins",
    vak: "Databases",
    deadline: "ma 25 nov · 23:59",
    schatting: "± 1 u",
    schattingMinuten: 60,
    schattingUitleg: "geschat op basis van je vorige labo’s",
    stappen: [
      { id: "j1", label: "Databank importeren", done: true },
      { id: "j2", label: "Queries met INNER JOIN", done: true },
      { id: "j3", label: "Queries met LEFT JOIN", done: true },
      { id: "j4", label: "Verslag uploaden", done: true },
    ],
    kruimelpad: ["Vakken", "Databases", "Taken", "Labo 4"],
    studiemateriaal: [
      {
        titel: "Theorie",
        bestanden: [
          { id: "j-b1", titel: "Hoofdstuk 6: Joins", info: "PDF · 18 pagina’s", type: "PDF" },
          { id: "j-b2", titel: "Opgave labo 4", info: "PDF · 3 pagina’s", type: "PDF" },
        ],
      },
      {
        titel: "Indienen",
        bestanden: [{ id: "j-b3", titel: "Labo 4 indienen", info: "Leho · ingediend op 20 nov", type: "Indienen" }],
      },
    ],
  },
  {
    id: "personas",
    titel: "Persona’s en scenario’s",
    vak: "UX Design",
    deadline: "do 28 nov · 23:59",
    schatting: "± 2 u",
    schattingMinuten: 120,
    schattingUitleg: "geschat op basis van je vorige taken",
    stappen: [
      { id: "p1", label: "Interviews uitschrijven", done: true },
      { id: "p2", label: "Twee persona’s uitwerken", done: true },
      { id: "p3", label: "Scenario per persona schrijven", done: true },
    ],
    kruimelpad: ["Vakken", "UX Design", "Taken", "Persona’s"],
    studiemateriaal: [
      {
        titel: "Presentaties",
        bestanden: [{ id: "p-b1", titel: "Les 4: Persona’s", info: "Slides · 22 dia’s", type: "Presentatie" }],
      },
      {
        titel: "Theorie",
        bestanden: [{ id: "p-b2", titel: "Sjabloon persona", info: "PDF · 1 pagina", type: "PDF" }],
      },
      {
        titel: "Indienen",
        bestanden: [{ id: "p-b3", titel: "Persona’s indienen", info: "Leho · ingediend op 19 nov", type: "Indienen" }],
      },
    ],
  },
];

/** Taak die bij het openen van het dashboard actief is */
export const startTaakId = "wireframes";

/** Duur van een focussessie zonder taak (bepaalt tot wanneer meldingen uit staan) */
export const vrijeFocusMinuten = 25;

export const deadlines: DeadlineItem[] = [
  { id: "d1", titel: "Wireframes", vak: "UX Design", datum: "vr 22 nov", status: "niet-ingediend", taakId: "wireframes" },
  { id: "d2", titel: "Oefenreeks functies", vak: "Programmeren 1", datum: "wo 27 nov", status: "niet-ingediend", taakId: "functies" },
  { id: "d3", titel: "Labo 4: SQL joins", vak: "Databases", datum: "ma 25 nov", status: "ingediend", taakId: "sql-joins" },
  { id: "d4", titel: "Persona’s en scenario’s", vak: "UX Design", datum: "do 28 nov", status: "ingediend", taakId: "personas" },
];

export const focustijd: Record<"week" | "semester", FocusPeriode> = {
  week: {
    totaalMinuten: 320,
    doelMinuten: 600,
    bijschrift: "gefocust deze week",
    doelLabel: "Weekdoel",
    dagen: [
      { label: "ma", minuten: 90 },
      { label: "di", minuten: 60 },
      { label: "wo", minuten: 120 },
      { label: "do", minuten: 50, isVandaag: true },
      { label: "vr", minuten: 0, isToekomst: true },
      { label: "za", minuten: 0, isToekomst: true },
      { label: "zo", minuten: 0, isToekomst: true },
    ],
  },
  semester: {
    totaalMinuten: 2580,
    doelMinuten: 5400,
    bijschrift: "gefocust dit semester",
    doelLabel: "Semesterdoel",
    dagen: [
      { label: "w5", minuten: 240 },
      { label: "w6", minuten: 420 },
      { label: "w7", minuten: 300 },
      { label: "w8", minuten: 480 },
      { label: "w9", minuten: 320, isVandaag: true },
      { label: "w10", minuten: 0, isToekomst: true },
      { label: "w11", minuten: 0, isToekomst: true },
    ],
  },
};

export const berichtenOngelezen = 2;
