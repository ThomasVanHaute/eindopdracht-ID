export function formatDuur(minuten: number): string {
  const u = Math.floor(minuten / 60);
  const m = minuten % 60;
  if (u === 0) return `${m} min`;
  if (m === 0) return `${u} u`;
  return `${u} u ${m}`;
}

export function formatDuurLang(minuten: number): string {
  const u = Math.floor(minuten / 60);
  const m = minuten % 60;
  if (u === 0) return `${m} min`;
  if (m === 0) return `${u} u`;
  return `${u} u ${m} min`;
}

export function formatUur(uur: number): string {
  const u = Math.floor(uur);
  const m = Math.round((uur - u) * 60);
  return `${String(u).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

export function formatTimer(seconden: number): string {
  const m = Math.floor(seconden / 60);
  const s = seconden % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export function cx(...classes: (string | false | null | undefined)[]): string {
  return classes.filter(Boolean).join(" ");
}

/** Altijd positieve statusboodschap bij de focustijd, afhankelijk van hoe ver je staat. */
export function focusMelding(procent: number, doelNaam: string): string {
  if (procent >= 100) return `Top! Je hebt je ${doelNaam} gehaald.`;
  if (procent >= 50) return `Goed bezig! Je hebt al meer dan de helft van je ${doelNaam} gehaald.`;
  if (procent >= 25) return `Mooi op weg! Je zit al aan ${procent}% van je ${doelNaam}.`;
  if (procent > 0) return `Goed begonnen! Elke focussessie brengt je dichter bij je ${doelNaam}.`;
  return `Klaar om te starten? Elke minuut focus telt mee voor je ${doelNaam}.`;
}
