---
name: AI Conversion Model — flagship V1
description: A ruled simulation canvas beside an authored explanation of AI conversion.
colors:
  ink: "#182d38"
  muted: "#52636b"
  paper: "#ffffff"
  line: "#d8e1e5"
  wash: "#f0f4f5"
  control-surface: "#f4f7f8"
  primary: "#203c4d"
  link: "#245c7e"
  focus: "#2869b1"
  us: "#3e63dd"
  cn: "#c4442a"
  grid-energy: "#997019"
  fusion-materials: "#257763"
  bio-health: "#80639b"
  stage-locked: "#243d4b"
  stage-remaining: "#6b8897"
  stage-saved: "#e1ece7"
typography:
  display:
    fontFamily: "Inter, sans-serif"
    fontSize: "clamp(28px, 2.7vw, 43px)"
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Newsreader, Georgia, serif"
    fontSize: "clamp(24px, 2vw, 32px)"
    fontWeight: 500
    lineHeight: 1.18
    letterSpacing: "-0.025em"
  lead:
    fontFamily: "Newsreader, Georgia, serif"
    fontSize: "clamp(22px, 1.8vw, 29px)"
    fontWeight: 500
    lineHeight: 1.32
    letterSpacing: "-0.015em"
  body:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "15px"
    lineHeight: 1.65
  label:
    fontFamily: "Inter, sans-serif"
    fontSize: "11px"
  equation:
    fontFamily: "IBM Plex Mono, monospace"
    fontSize: "11px"
    lineHeight: 1.8
rounded:
  control: "3px"
  switch: "14px"
spacing:
  control-gap: "14px"
  panel-inset: "20px"
  compact-inset: "12px"
  column-gap: "36px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.paper}"
    rounded: "{rounded.control}"
    padding: "7px 10px"
  button-secondary:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "7px 10px"
  select:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "6px"
  evidence-preview:
    backgroundColor: "{colors.wash}"
    textColor: "{colors.ink}"
    padding: "22px"
---

# Design System: AI Conversion Model

## Overview

**Creative North Star: "Read a mechanism, run its scenario, inspect the assumptions."**

The flagship uses the user-selected AFM-style Operate/Read composition: an authored story beside a persistent simulation. White working space, blue and rust traces, restrained rules and inherited publication typography make the model inspectable. The atmosphere is careful and exacting, with compact controls and generous narrative spacing.

This record merges the previous design guidance with the implemented flagship at `/` and `/model` (15 October 2026). Its normative tokens describe `components/acm/acm.css`, `Workspace.tsx` and `Charts.tsx`; fonts come from `app/layout.tsx`. The preserved programme, reference, narrative and evidence surfaces retain their existing designs. This document records visual behavior, not method authority, calibration or publication approval.

**Key Characteristics:**
- An authored narrative paired with one persistent simulation canvas.
- Flat white and cool-gray surfaces separated by fine rules.
- Serif chapter voices, sans-serif controls, and monospaced equations.
- Labels, units, baseline styles and data tables that make encodings inspectable.

## Colors

The flagship pairs blue-gray working neutrals with explicit chart colors.

### Primary

Deep blue-gray carries the primary export action; a quieter blue carries links. Focus blue is reserved for visible keyboard outlines. Country traces use US blue and China rust in the national trajectory view; color is an identifier, not a performance judgment.

### Secondary

Sector views reuse blue for software and rust for robotics, with ochre for grid/energy, green for fusion/materials and violet for bio/health. Every chart carries its own legend: a hue does not have one universal meaning across views. Critical-path bars distinguish a dark locked floor, a slate remaining duration and pale green saved time with a dashed outline.

### Neutral

White holds the main working area. Ink and muted ink separate claims from supporting labels; pale wash frames empirical context and the control surface groups editing. Hairlines provide boundaries without shadows.

**The Local Legend Rule.** Read colors through the current chart's labels and units; never infer country, empirical status or superiority from a hue alone.

Preserved evidence surfaces keep the warm-paper, dark-ink, green-interaction and country-color tokens defined in `app/globals.css`. The programme workspace retains its neutral teal/amber portfolio encodings. Do not apply the flagship palette globally to those surfaces.

## Typography

Inter carries the product title, prose, controls and plot labels. Newsreader gives chapter titles and lead sentences their authored voice. IBM Plex Mono is used for chapter indices and model equations. All three font families are bundled locally; numeric text inherits tabular figures.

The frontmatter captures desktop roles. Narrative paragraphs stop at 66ch. At 600px and below, body copy becomes 14px, the product title 27px, chapter titles 27px and chapter leads 25px. Compact canvas labels range from 9–13px in mobile CSS; SVG axis labels increase to 21 viewBox units to compensate for scaling. These are observed densities, not a recommendation to shrink future labels further.

Legacy publication figures retain their own Newsreader/Inter/Plex hierarchy, 17px body text, 1.55 line height and 66ch reading measure.

## Layout

At 1100px and above, the flagship uses a 2:3 narrative/canvas grid within a 1560px maximum width. The default column gap is 36px; outer padding is 40px. The narrative has ruled chapters with a 600px minimum height. The simulation sticks 16px from the viewport top, with a viewport-bounded internal scroll area. This 40:60 composition belongs to the flagship surface, not every route.

At 1250px and below, outer padding and the column gap reduce to 24px. At 1700px and above, outer padding becomes 60px and the gap 50px. Below 1100px, the canvas appears before the story, loses sticky positioning and internal height limits, and expands into normal document flow. A Read chapter link returns from the canvas to the active narrative chapter. At 600px and below, page gutters become 14px, chapter navigation wraps into three columns, metrics use two columns plus a full-width binding-stage row, and assumption controls remain a two-column grid.

Print expands the story and canvas into normal flow and hides editing controls and chapter navigation. Data tables may scroll inside their own bounded containers on screen.

## Elevation & Depth

The flagship has no shadows, gradients or decorative imagery. Depth comes from a white plot, pale control bands, a thin outer canvas border and horizontal rules. The evidence preview is a flat wash, not a floating card. Critical-path binding stages use a pale warm row highlight as an analytical state.

Buttons and switch thumbs transition over 180ms ease-out. Explicit chapter navigation scrolls smoothly unless reduced motion is requested. Reduced-motion styling removes transitions and restores automatic scrolling; there is no ambient or entrance animation.

## Shapes

The canvas, evidence preview and chart tracks have square corners. Native selects and small action buttons use restrained 3px rounding. Circles are reserved for numbered chapter markers, plot points and switch thumbs; the switch track is pill-shaped. Rules, underlines and solid/dashed strokes carry hierarchy and state.

## Components

### Navigation

Numbered chapter buttons show the active chapter with a filled ink circle and stronger text. Desktop scrolling loads the relevant guided scenario when a chapter crosses the reading threshold. Editing assumptions pauses automatic chapter changes; choosing a chapter resumes guided mode. Four chart tabs use an ink bottom rule and heavier label for selection, with a pale hover wash.

### Buttons and inputs

The primary action is Share / Export Run JSON; Reset to baseline is a bordered white secondary action. Both use compact padding and a pale hover state. Native selects, range inputs and checkbox-based switches retain labels, numeric outputs and visible focus outlines. Focus uses a 2px outline with a 3px offset. The share-link field and JSON textarea are read-only; import and export notices occupy a live status region.

### Simulation canvas

The canvas contains a story-state strip, three summary metrics, chart tabs, plot, quarterly inspection control, data disclosure, assumptions and advanced disclosures. Units and scope stay near the output. Current trajectories are solid; a changed run adds faint dashed pinned-baseline traces. SVG titles/descriptions and the View chart data table provide alternatives to visual reading. The final x-axis tick aligns inward to avoid clipping.

The critical-path view separates locked floor, remaining time, saved time and reference marker. Its binding row has both text and a warm wash. Sector speedup, operating capacity and critical-path duration retain separate labels and units.

### Evidence and disclosures

The narrative's adoption preview is a source-specific flat panel with denominator context and an expandable inherited figure. Model equations, advanced settings & evidence sources is a native details disclosure, followed by a separate link to the preserved programme workspace. New flagship controls recalculate immediately; the programme workspace's Run changes contract remains confined to that legacy view.

Preserved evidence figures keep `FigureShell`: epistemic claim-title; unit, denominator and universe; accessible figure; source/status footer and exports. Evidence basis and actual review status remain distinct. Their mono evidence chips retain solid, dashed, dotted and double-rule treatments. That inherited evidence grammar is not replaced by scenario chart styling.

## Do's and Don'ts

### Do:
- **Do** preserve the flagship's narrative/canvas relationship and its mobile reading return path.
- **Do** label each chart's scope, units and local color meanings.
- **Do** retain textual values, visible focus and reduced-motion behavior alongside visual interactions.
- **Do** keep legacy evidence and programme styles scoped to their preserved surfaces.

### Don't:
- **Don't** present conditional scenario traces or summary metrics as observed national performance.
- **Don't** erase baseline distinctions, stage floors or source-specific denominator context for visual simplicity.
- **Don't** add gradients, shadows or decorative imagery to the flagship's ruled working surface.
- **Don't** treat this visual record as evidence approval or permission to publish.
