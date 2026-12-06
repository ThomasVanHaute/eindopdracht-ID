# Kalm – studiedashboard

## Opstarten

```bash
npm install
npm run dev
```

## Interacties

1. **Een stap afvinken** (`components/taak/StapItem`): het vinkje springt in, de doorhaling groeit over de tekst en het segment in de stappenbalk vult zich.
2. **Focustijd wisselen tussen week en semester** (`components/focustijd/Staafgrafiek`): de staven van de SVG-grafiek groeien gestaffeld omhoog uit de nullijn.

In het Figma-prototype zijn beide interacties interactieve componenten: klik op een **Stap** om ze af te vinken (en terug), klik in de **Focustijd-kaart** (component Focustijdkaart, varianten Week en Semester voor desktop en mobiel) op de andere tab: de semesterdata verschijnt en de staven groeien met Smart animate naar hun nieuwe hoogte.

## CSS-features

1. **Container queries**: elke kaart is een container. In een smalle kaart komen de cijfers bij Focustijd en de datum bij een deadline onder elkaar (`FocustijdKaart.css`, `Deadline.css`). De timer gebruikt `cqi` om nooit breder te zijn dan het taakpaneel (`Timer.css`).
2. **`:has()`**: een afgevinkte stap wordt gestijld met `.stap:has(input:checked)` (`StapItem.css`), de filter met `.tab:has(input:checked)` (`Tabgroep.css`).

## View transition

**Focusmodus starten en stoppen** (`metTransitie()` in `pages/Dashboard.tsx`, CSS in `styles/animations.css`). De kaarten links en rechts schuiven uit en de focuskaarten schuiven in. Op mobiel schuift het studiemateriaal van onderen in.

## Afwijkingen van het design

- **Focustab** (verticale tab rechts) is niet gebouwd. De focus start via "Start focus".
- **"Starten zonder taak"** vervangt "Andere taak kiezen": de focus start zonder taak, met alleen de timer.
- **Deadlines zijn klikbaar**: een klik maakt de bijhorende taak de actieve taak.
- **Status in de dagkalender niet alleen via kleur**: een afgelopen blok krijgt een vinkje, het volgende blok een pijl, met een verborgen tekst voor schermlezers. Ook zo in de Figma-component Kalenderblok.
- **Uurlijnen in het donkere thema**: `border-color/soft` is in dark `gray/80` (was `gray/90`, even donker als de kaart). Aangepast in Figma en in `tokens.css`.
