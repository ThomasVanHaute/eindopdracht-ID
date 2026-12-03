import type {
  BestandGroep,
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

export const kalender: KalenderItem[] = [
  { id: "db", titel: "Databases", start: 8.5, einde: 10.5, lokaal: "A.1.204", type: "Voorbij" },
  { id: "webdev", titel: "Webdevelopment", start: 13.5, einde: 15.5, lokaal: "B.3.012", type: "Volgende" },
  { id: "prog", titel: "Programmeren 1", start: 16, einde: 17.5, lokaal: "B.2.110", type: "Gepland" },
  { id: "job", titel: "Studentenjob", start: 18.5, einde: 21.5, type: "Werk" },
];

export const taak: Taak = {
  titel: "Wireframes afwerken",
  vak: "UX Design",
  deadline: "vr 22 nov · 23:59",
  schatting: "± 45 min",
  schattingUitleg: "geschat op basis van je vorige taken",
  stappen: [
    { id: "s1", label: "Schetsen van de startpagina", done: true },
    { id: "s2", label: "Wireframe startpagina", done: false },
    { id: "s3", label: "Wireframe detailpagina", done: false },
    { id: "s4", label: "Wireframe mobiele versie", done: false },
    { id: "s5", label: "Feedback vragen aan een medestudent", done: false },
  ],
};

export const deadlines: DeadlineItem[] = [
  { id: "d1", titel: "Wireframes", vak: "UX Design", datum: "vr 22 nov", status: "niet-ingediend" },
  { id: "d2", titel: "Oefenreeks functies", vak: "Programmeren 1", datum: "wo 27 nov", status: "niet-ingediend" },
  { id: "d3", titel: "Labo 4: SQL joins", vak: "Databases", datum: "ma 25 nov", status: "ingediend" },
  { id: "d4", titel: "Persona’s en scenario’s", vak: "UX Design", datum: "do 28 nov", status: "ingediend" },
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

export const kruimelpad = ["Vakken", "UX Design", "Taken", "Wireframes"];

export const studiemateriaal: BestandGroep[] = [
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
];

export const berichtenOngelezen = 2;
