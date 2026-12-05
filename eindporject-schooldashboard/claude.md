# total task completion card

-use react
-each component is a file
-components are grouped by folder
-use native css with custom properties
-use default html elements
-use typescript
-never add any external libraries
-use lucide icons
-no hardcoded values make the flexible
-sync the figma and the porject so they look the same

## Figma

- File: https://www.figma.com/design/IoFTApRPVPbP4pEdXgRr7g/Eindopdracht (page "design")
- Frames: Dashboard – desktop (64:298), Focusmodus – desktop (70:502), Dashboard – mobiel (86:598), Focusmodus – mobiel (88:640), Studiemateriaal – uitgeklapt (91:2087)

## Assignment requirements (Deel 2: Frontend), always keep these true

- Native first: use HTML/CSS without JS when possible (commandfor, <details>, popover, :has(), scroll snapping, view transitions). Only use React when native can't do it.
- Accessibility:
  - Respect the user's font size: rem/em for text, sizes and spacing. No fixed px for text. Media queries in em.
  - Contrast WCAG AA in BOTH themes (text 4.5:1, UI borders/graphics 3:1). Check new colors.
  - Fully keyboard operable, visible focus, logical tab order (DOM order = reading order; place visually with grid-template-areas, not `order`).
  - Semantic HTML: nav, main, headings in correct order (h1 → h2 → h3), lists as lists.
  - aria where needed (aria-current, aria-expanded, aria-label, aria-controls).
  - The data visualisation needs a text alternative (hidden table in Staafgrafiek).
  - Respect prefers-reduced-motion (styles/animations.css).
- CSS variables in two layers in src/styles/tokens.css: base tokens (raw values), then design tokens (Figma names) that reference them. Components only use design tokens.
- Light/dark theme follows the OS: color-scheme + light-dark() in the design tokens.
- Responsive: at least mobile and desktop (breakpoints in tokens.css comment + src/breakpoints.ts, keep them in sync).
- At least 2 interactive parts with a good micro-interaction and animation (hover doesn't count). Current: check off a step, switch week/semester in the chart.
- At least 2 new CSS features: container queries and :has() (also light-dark()). Native nesting and interpolate-size do NOT count.
- At least 1 view transition: starting/stopping focus mode.
- The data visualisation must be a custom SVG (components/focustijd/Staafgrafiek.tsx).
- Mock data lives in a separate file (src/data/dashboard.ts) and is rendered through React components.
- Favicon must also work in the dark theme (public/favicon.svg uses prefers-color-scheme).
- README.md: how to start, which 2 interactions, which 2 CSS features, which view transition (and where), deviations from the design. Update it when any of these change.
