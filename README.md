# AI Conversion Model (ACM v2.0)

An interactive research study and client-side quantitative model examining how usable frontier AI compute converts into national capability, economic output, scientific discovery, cutoff resilience, and broadly distributed welfare (United States vs. China, 2025–2040).

Built to continue downstream from upstream frontier-capability models (such as `aifuturesmodel.com` and `pacing-ai.com`) and compute-stock net assessments (`techstatecraft.org/compute/`). Every input is tagged visibly as `observed`, `estimated`, `official_claim`, `prior`, or `missing`. The model never collapses countries into a single composite score.

- **Full project lineage & iteration history:** [docs/PROJECT_HISTORY.md](docs/PROJECT_HISTORY.md)
- **Model equations & October v1 bug audit:** [docs/ACM_V2.md](docs/ACM_V2.md)
- **Current checkpoint & decisions:** [docs/PROJECT_STATE.md](docs/PROJECT_STATE.md) · [docs/DECISIONS.md](docs/DECISIONS.md) · [docs/TASKS.md](docs/TASKS.md)

## Routes

- `/` — **Study:** Three strategic outcomes, Figure 1 (four-layer compute switcher with Peak B300e / Memory BW / Epoch toggles and post-17 Feb 2027 BIS §744.24 remote-access rule), 5-step interactive guided spine, macro expenditure (`I`) vs. productivity (`TFP`) comparator, stack rents, historical GPT precedents, and 4 falsifiable 2028 signposts.
- `/model` — **Workbench:** Quarterly 2025–2040 client-side simulator with 6 dated worldview presets, 5 domains, 3 structural rivals (`bottleneck_ces`, `broad_automation`, `cohort_queue`), conserved 5-bucket allocation bars (with 1-click VCAD 20% R&D cap), tornado sensitivity, 6-stage delivery breakdown, shadow prices, deterministic Monte Carlo bands, CSV/JSON export, and full URL share-state roundtripping.
- `/domains` & `/domains/[slug]` — **Domain Dossiers:** Primary evidence, additive delivery paths, and US–China asymmetries across `software-cyber`, `industrial-defense`, `energy-grid`, `science-materials`, and `biomed-health`.
- `/evidence` — **Evidence Atlas:** Searchable 44-record curated primary source register (EN / ZH / JP), OECD-style 14-row missingness matrix, model equations, transparent audit of October v1 bugs removed in v2, BibTeX citation, and AI assistance disclosure.

## Repository layout

- `lib/acm-v2/` — Core TypeScript simulation kernel (`engine.ts`), `parameters.json` (`acm-v2.0.0`), 44 primary source records (`sources.ts`), and automated unit/parity test suite (`engine.test.ts`).
- `scripts/acm_v2_engine.py` — Independent Python reference mirror verified to `< 1e-9` maximum field divergence against `lib/acm-v2/engine.ts` across all 6 presets × 3 structural rivals (18 runs).
- `components/v2/` & `app/` — Warm-paper editorial Next.js 16 interface (`Newsreader`, `Inter`, `IBM Plex Mono` bundled via `@fontsource`).
- `research/deep-research/2026-12/` — Three December 8, 2026 cross-lingual primary-source Deep Research reports directly informing ACM v2.0.
- `research/deep-research/archive/` — 22 indexed historical background research reports (May–November 2026) covering conversion economics, China industrial/robotics/semiconductor deployment, rare-earth mine-to-magnet chokepoints, export controls, and semiconductor tooling talent.
- `data/` & `research/fusion-evidence/` & `research/structural-profiles-pilot/` — Preserved canonical empirical datasets (including `adoption_depth.csv`) and earlier reviewed evidence banks from Phases 1–3.

## Develop & verify locally

Requires Node.js 22+ and Python 3.9+ (plus `openpyxl` for workbook/repo validators).

```sh
npm ci
npm run dev
```

Build and preview production statically:

```sh
npm run build
npm run start -- --port 3100
```

Run checks:

```sh
npm run typecheck
npm run test:acm:v2          # 8 tests incl. < 1e-9 TS <-> Python parity (18 runs)
npm run lint                 # placeholder validator + eslint --max-warnings=0
python3 scripts/validate_repo.py
```

## Epistemic & AI disclosure

Frontier AI systems assisted with bilingual literature discovery, simulation coding, automated parity testing, and UI engineering under author direction. Automated tests confirm mathematical consistency, not empirical certainty. Conditional scenario trajectories are **not** forecasts, and simulated multi-persona reviews are **not** peer review or expert endorsement. Spot an error or broken source link? Please open a GitHub issue.
