# Design — current AI Conversion Model workspace

22 September 2026. The owner's continuation explicitly replaces the old default
presentation. This document describes the built UI, not source/method authority.

## Current surface

`/` and `/model` are an Operate surface for a reader testing a comparative
mechanism. Inter carries headings, controls and prose; no oversized serif hero.
The work scene is a researcher reading and editing assumptions on a laptop or
phone under ordinary light. White working space and pale cool-gray controls
separate editing from calculated output. Teal and amber distinguish neutral
programme traces; they are not evidence of national calibration.

Five modes share selected/pinned input and output state. Controls sit beside the
plot on desktop and before it on mobile. The mobile quick view exposes both
actors' capability odds; More assumptions expands review/allocation and other
parameters. Changed inputs do not silently relabel the old plot: a dirty-state
message requires Run changes. The single Python kernel supplies all numbers.

Ticks use readable magnitudes, raw precision remains in JSON, and overlapping
series have a common line with an explicit equality label. Solid/dashed encodes
selected/pinned; a text comparison table disambiguates coincident final values.
Task, quality limits and conditional-projection status remain adjacent to charts.
Science uses exposure plus a phase ledger and explicit unreached acceptance.

## Tokens and interaction

- Background #ffffff; control surface #eef3f5; ink #192b34; muted #465b64;
  rule #cbd6da; active/Portfolio A #146c70; Portfolio B #995400.
- Body 15px desktop,14px mobile; primary title26px/21px; secondary headings20px.
- Native number fields and selects, clear labels and focus outlines.
- No decorative imagery, animation, new fonts or color-based country score.
- Reduced motion disables transitions. Static initial output and download links
  survive no-JS. Print captures the selected view and pinned summary.

Desktop and390px screenshots are in reports/conversion-v2/screenshots. The
mechanical detector's two warnings concern selected-tab and legend line borders;
these are data/navigation encodings with zero-rounded tabs, not accented cards.
Its output is not an aesthetic approval. Root performed the bounded visual check
and corrections; the user explicitly limited delegation to read-only research
and numerical review, so no extra UI-writing agent was created.

The archived `/model/reference-v1`, narrative and evidence retain their original
figure language. The previous design record follows for historical context.

---

# Design

## Direction

Frontier Is Not Fate uses an editorial, evidence-first visual system. The
figure is the primary publication unit. Restraint, visible provenance, and
unambiguous evidence encoding carry the brand.

The public surface is a reading experience, not a dashboard. It uses one thin
navigation bar, a warm paper field, ruled figure frames, and generous vertical
separation. It does not use gradients, shadows, decorative imagery, emoji,
entrance animation, KPI cards, or dashboard chrome.

## Tokens

- `--paper`: `#FBFAF7`
- `--ink`: `#1C1B1A`
- `--ink-soft`: `#57534B`
- `--hairline`: `#E7E2D9`
- `--surface`: `#F4F1EA`
- `--us`: `#3E63DD`
- `--cn`: `#C4442A`
- `--comparator`: `#9C958B`
- `--accent`: `#1F6F5C`

United States and China hues are reserved for country encoding. Comparator
gray carries other geographies. Interactive states and links use the green
accent; it never encodes data. Figures without a country dimension use ink and
gray only.

## Typography

- Display: Newsreader, weights 500 and 600.
- Body and UI: Inter, weights 400, 500, and 600.
- Data, axes, metadata, and labels: IBM Plex Mono, weights 400 and 500.
- Numeric text uses tabular figures.
- Body text is 17px with 1.55 line height and a maximum prose measure of 66ch.
- The scale is 13, 15, 17, 21, 26, 34, 46, and 60px.

## Evidence Basis

Evidence basis and review status are orthogonal. The eight public bases are:

1. Observed
2. Model estimate
3. Scenario
4. Official target
5. Company target
6. Expert-coded
7. Historical analogy
8. Hypothesis

Review status is canonical, reviewed, staged, superseded, or rejected.
Canonical and reviewed material may render publicly. Staged, superseded, and
rejected material does not render publicly.

Evidence chips use IBM Plex Mono at 11px with letterspaced uppercase text.
Observed is solid ink; model estimate is hairline gray; scenario is gray with a
dashed border; official and company targets are solid- and dashed-outline
respectively; expert-coded is dotted; historical analogy is double-rule; and
hypothesis is a hairline ghost.

## Figure Frame

Every public figure uses `FigureShell` in this order:

1. Claim-title with an epistemic prefix.
2. Subtitle naming unit, denominator, and universe.
3. Chart with a text alternative and direct annotations where useful.
4. Hairline footer with source line, evidence-basis chip, definition warning,
   permalink, and PNG/SVG export.

`AnnotationLayer` places one to three Inter 13px notes directly on a chart with
hairline leaders. Incompatible denominators receive separate panels and axes.
Bars start at zero. Charts use horizontal hairlines only, direct labels where
series count permits, and no rounded bar caps, dual axes, 3D, icons, pie/donut,
radar, or decorative effects.

## Motion and Accessibility

Only data-state changes may animate, at 160–240ms ease-out. There are no
entrance or ambient animations. `prefers-reduced-motion` reduces all motion.
Keyboard focus is visible, interactions are reachable, contrast targets WCAG
AA, and every figure has a text alternative that states its claim and values.

## First reader edition extension

The primary surface is Read mode: four continuous figure scenes with optional
source detail and a shared paper view. Preserve the established font families,
paper/ink rules and country-only US/China colors. New mechanism and outcome
figures use ink/gray, labeled units and meaningful state changes. No entrance
animation or forced reading time. Model-generated qualitative assessments use
“Analyst assessment · AI-assisted” with actual review state separately visible;
historical raw evidence labels remain intact.

At 390px, multi-panel figures stack; source tables alone scroll horizontally.
Native range inputs, radio choices, visible focus, live result text, reset,
reduced-motion rules and printable equations support the mechanism. Fonts are
bundled locally. Curated browser captures live under `reports/reader-edition/`.

## Strategic prototype amendment — 2026-09-06

Keep Newsreader, Inter, IBM Plex Mono and the existing paper/ink/country tokens.
The main publication unit is now an authored trajectory beside one persistent
qualitative actor/dependency canvas. Fixed node positions and equal-width lines
carry no measured magnitude. Both national actor groups research and deploy;
country hues label actors, not performance. Changed nodes are outlined and a
before/after text table remains available without relying on color. Dashed lines
mark changeable scenario feedback. Every connection in this canvas belongs to
scenario construction, not the accepted empirical coupling graph. The canvas
moves above the trajectory on mobile, remains sticky beside it on desktop, and
prints with its default premises. Controls are native keyboard-accessible selects;
no forced animation or new decorative asset system. The four work figures keep
their separate empirical/illustrative encodings at `/work`.

## Model view extension — implemented 19 September 2026

`/` and `/model` now use Operate/Read mode: the trajectory is the central object,
with native pathway/actor controls, a right-hand scenario panel and a pinned
comparison. This extends the existing visual system without a new brand or a
whole-page identity exercise. The user specified the chart-led composition.
Keep Newsreader, Inter, Plex, paper/ink, and country colors. Solid lines show
selected scenario output, dashed lines show the pinned run; units and a reference
target remain visible. These curves encode numerical scenario output, not measured
national performance. The historical narrative remains at `/narrative`.

On mobile, the concise opening and collapsed task definition bring the chart into
the initial viewport. SVG label sizes compensate for the viewport scale; controls
stack after the figure and scrollable data tables receive keyboard focus. Neutral
resource bars separate the three technical allocations. Changed print keeps the
current/pinned numerical comparison. Source details and full parameter records
are adjacent views of the same run. Actual bounded review and correction records
are in `reports/conversion-v1/UI_CORRECTION.md`; no visual variants, paid tooling
or design-runtime CDN were introduced.
