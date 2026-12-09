# Agent Instructions — AI Conversion Model (ACM)

All AI assistants working in this repo must follow `docs/AGENT_BRIEF.md` alongside the operating rules below.

## Mission & Altitude
This project models how usable AI compute and frontier capabilities convert into national capability, economic output, scientific progress, strategic resilience, and broadly distributed welfare (United States, China, and comparators).

- Do **not** shrink the flagship product into an enterprise-adoption survey dashboard or an isolated single-factory/single-utility toy unless explicitly scoped as a supporting micro-case inside a domain dossier.
- Keep separate: (1) frontier capability, (2) chip fabrication vs. installed capacity vs. corporate use vs. state/coalition drawable command, (3) compute allocation, (4) domain conversion capacity, (5) access and governance friction, (6) three distinct strategic outcomes (absolute ΔY, lead duration, cutoff resilience), and (7) welfare and distribution.
- Never collapse countries into a single composite score or leaderboard.

## Epistemic Standard (Calibrated Transparency, Not Paralysis)
- Never fabricate data, citations, DOIs, quotes, or indicator values. Do not use Wikipedia.
- Tag every quantitative input visibly in data and UI:
  1. `observed` — directly measured primary quantity with unit, denominator, period, and URL.
  2. `estimated` — published third-party model estimate with author, date, and interval.
  3. `official_claim` — government, company, or programme target/statement not independently demonstrated.
  4. `prior` — explicit author/analyst judgmental range (`p10 / p50 / p90`) with a one-sentence rationale.
  5. `missing` — unmeasurable from public records; never silently imputed.
- Missing empirical elasticities do **not** forbid scenario modeling: declare an explicit `prior`, test at least one rival model structure, and expose sensitivity (tornado plot and uncertainty bands).
- Treat US–China advantages as hypotheses to test, not conclusions to assume. Never silently clamp surplus inputs to zero; verify monotonicity and boundary behavior with automated tests.
- Distinguish AI role-play, independent model review, and actual human domain review. Model upgrades do not confer subject-matter approval.

## Repository & Privacy Hygiene
- Check `git status`, active branch, and `docs/PROJECT_STATE.md` before editing. Do not spawn duplicate product editions across orphan worktrees.
- Keep private conversations, unrelated projects, secrets, tokens, and API keys out of Git.
- Public web surfaces must compute strictly client-side (no server-side Python execution on public routes).
- Update `docs/DECISIONS.md` for methodology, naming, scoring, or architecture decisions, and `docs/TASKS.md` when tasks are completed or discovered.
- Run `python3 scripts/validate_repo.py` after scaffold or data-structure changes.

## Writing & Visual Discipline
- Use plain, concrete language (actors, verbs, units). Never leak internal repository jargon into reader-facing copy.
- Avoid repetitive antithesis slogans ("X is not Y. Z is.").
- Visual grammar: warm archival paper ground, crisp hairlines, restrained single editorial accent (reserve country colors strictly for country encodings). No decorative gradients, drop shadows, SaaS metric card walls, or empty "Planned figure" placeholders.
- Every shared URL must restore the full reading state (preset, controls, active tab, domain, actor, inspected quarter) on desktop and 390 px mobile.

## Pace Rule (One-Gate Convergence)
For every work package: **build one substantial batch → run automated checks → one substantive review → one fix pass (P0/P1 blockers only) → merge.** Log P2/P3 polish to `docs/TASKS.md`.
