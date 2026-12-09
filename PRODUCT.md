# Product — AI Conversion Model (ACM)

## Mission & Core Question
**What does an 8× compute lead actually buy a country?**

The AI Conversion Model (ACM) is a public interactive research publication and transparent scenario simulator investigating how usable AI compute, strategic allocation, physical supply chains, permitting, and governance convert frontier AI progress into national capability across five domains (2026 Q4–2040 Q4).

## Target Readers
1. **Informed policy, economics, and strategy readers** seeking a clear, honest visual argument before diving into equations.
2. **Domain and national-security specialists** auditing concrete bottlenecks in software/cyber, industrial/defense manufacturing, power/grid infrastructure, fusion/materials science, and biomedicine.
3. **Forecasters and quantitative modelers** stress-testing structural assumptions (`weak_link` vs. `broad_automation`, `cohort_queue` vs. `continuous_flow`), conserved GPU allocation trade-offs, and parameter sensitivity.

## Live Four-Route Architecture
- **`/` (Study):** Concise visual and editorial argument introducing the cross-sector conversion thesis with concrete real-world cases, the four compute denominators, and a live guided experiment.
- **`/model` (Scenario Simulator):** Full client-side TypeScript quarterly simulator (verified against an independent Python mirror to `< 10⁻⁹`) with grouped scenario experiments, `All 5 sectors` synchronized small multiples, direct chart scrubbing, Y-axis locking, custom run comparison (`pin=custom`), docked conserved GPU allocation bars, sensitivity analysis, and CSV/JSON export.
- **`/domains` & `/domains/[slug]` (Sector Dossiers):** Five concrete domain dossiers pairing empirical delivery clocks, primary-source charts, and falsifiable 2028 signposts.
- **`/evidence` (Sources, Equations & Disclosures):** Curated 50-source evidence register, auto-generated single-source model equations, missingness register, external macroeconomic benchmarks kept strictly separate from ACM's sectoral index, and full AI-assisted vs. human-review disclosures.

## Epistemic & UX Guardrails
- **No composite country leaderboard:** Never collapse the United States and China into a single national power score.
- **Own-baseline default (`2026 Q4 = 100`):** Default charts show indexed growth from each country's own late-2026 baseline alongside plain-English disclaimers; stylized asymmetric opening levels remain an explicit opt-in experimental toggle.
- **Calibrated transparency:** Every quantitative assumption carries a visible evidence tag (`observed`, `estimated`, `official_claim`, `prior`, `missing`) and primary-source link. Conditional scenario outputs are explicitly distinguished from empirical forecasts.
- **Full shareable state:** Every shared `/model?...` URL restores preset, parameter edits, active sector (or `All 5 sectors`), analytical tab, inspected quarter, overlays, and custom pinned comparison runs.

*(Historical product specifications from June–September 2026 are preserved in `docs/PROJECT_HISTORY.md` and `docs/DECISIONS.md`.)*
