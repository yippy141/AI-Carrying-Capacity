---
name: AI Conversion Model — Crisp Print-Modern Editorial Design System (ACM v2.3)
description: Whisper-warm archival ground, pure white data & workspace surfaces, plain-English progressive controls, and honest epistemic cues.
colors:
  paper: "#fcfbf8"
  surface: "#ffffff"
  ivory: "#f5f3ee"
  ivory-deep: "#eae6dd"
  rule: "#e2ded5"
  rule-mid: "#cbc5b8"
  rule-strong: "#1e2124"
  ink: "#1a1d20"
  ink-mid: "#3e4348"
  ink-muted: "#5a6066"
  accent-crimson: "#7c1d1d"
  accent-crimson-soft: "#faf1f0"
  us: "#1f4e79"
  cn: "#a63a24"
  observed: "#1b4d3e"
  estimated: "#734c0d"
  official-claim: "#4f3a61"
typography:
  display:
    fontFamily: "Newsreader, Georgia, serif"
    fontSize: "clamp(2.2rem, 4.6vw, 3.6rem)"
    fontWeight: 500
    lineHeight: 1.08
    letterSpacing: "-0.022em"
  section-heading:
    fontFamily: "Newsreader, Georgia, serif"
    fontSize: "clamp(1.5rem, 2.5vw, 2.15rem)"
    fontWeight: 500
    lineHeight: 1.18
  prose:
    fontFamily: "Newsreader, Georgia, serif"
    fontSize: "1.08rem"
    lineHeight: 1.72
  ui-controls:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "14px–15px (0.875rem–0.9375rem)"
    lineHeight: 1.45
  numeric-and-math:
    fontFamily: "IBM Plex Mono, monospace"
    fontSize: "11.5px–13.5px"
    usage: "Strictly numeric readouts, SVG axis ticks, equations, data tables, and quiet evidence tags — never for ordinary interactive buttons or explanatory paragraphs."
---

# Design System: AI Conversion Model (ACM)

## Creative North Star
**"Show the divergence first; let curious readers adjust the mechanism without learning internal jargon."**

This specification governs the live four-route application (`/`, `/model`, `/domains`, `/evidence`) implemented in `components/v2/styles.css` and `components/v2/workbench/`. It supersedes the historical September/October V1 design records.

## Palette & Surfaces
- **Crisp Print-Modern Editorial:** Whisper-warm archival white ground (`#fcfbf8`) paired with pure crisp white (`#ffffff`) chart canvases and simulator control panels separated by subtle 1 px stone hairlines (`#e2ded5`). Avoid heavy beige-on-beige box nesting, gradients, drop shadows, or decorative SaaS cards.
- **Restrained Single Editorial Accent:** Deep oxide crimson (`#7c1d1d`) marks active navigation, tab underlines, modified-state badges, and focus rings.
- **Strict Country Encoding:** Prussian blue (`#1f4e79`, solid stroke) for the United States and burnt vermilion (`#a63a24`, dashed stroke) for China. Country hues never decorate unrelated chrome.
- **Contrast Discipline:** Muted metadata uses `#5a6066` (> 6.1:1 on `#fcfbf8` and `#ffffff`), satisfying WCAG AA across all interactive states.

## Typography & Register
- **Editorial Voice (`Newsreader`):** Page headlines, essay prose, and domain titles.
- **Interactive Controls (`Inter`, 14–15 px):** Scenario selectors, sector pills, view tabs, slider labels, checkboxes, and plain-English interpretation sentences. Interactive targets maintain comfortable height (`34–38 px`) and never shrink into `10–11 px` uppercase monospace terminal chrome.
- **Numbers & Math (`IBM Plex Mono`):** Strictly reserved for tabular numeric figures, SVG tick labels, equations, CSV/table outputs, and quiet epistemic tags (`observed`, `estimated`, `official_claim`, `prior`, `missing`).

## Simulator Layout (`/model`)
- **Above-the-Fold Priority (`1440×900`):** A compact single-row scenario bar (grouped by *Reference*, *Structural hypotheses*, and *Policy interventions*, with zero redundant dates) and sector switcher (`All 5 sectors` plus 5 domains) sit above a `1.85fr / 0.95fr` split (`max-width: 1460px`). The primary trajectory SVG, plain-English headline verdict, and quarter scrubber fit cleanly inside the initial desktop viewport without scrolling.
- **Direct Visual Interaction:** Readers click or drag directly across the trajectory plot to inspect any quarter (`2026 Q4 → 2040 Q4`), lock the Y-axis scale while testing changes, switch to `All 5 sectors` synchronized small multiples, or pin any custom modified run (`Compare run`) with full URL round-tripping (`pin=custom`).
- **Sticky Tabbed Control Rail:** A viewport-bounded right rail (`Assumptions` | `GPU Allocation` | `Export & Data`) keeps GPU allocation bars and sliders visible right next to the live chart. Technical diagnostics (`CES α / σ`, fixed-physical ceiling) and six advanced sliders sit inside an explicit collapsible disclosure (`Model math & advanced parameters`).
- **Honest State & Responsive Ergonomics:** Modifying any control immediately reveals a `Modified from <Preset>` banner listing every changed parameter with a 1-click `Restore preset` action. Below `1040 px`, an inline top toggle directly above the chart opens the full tabbed control drawer so mobile readers adjust assumptions without scrolling past outputs.
