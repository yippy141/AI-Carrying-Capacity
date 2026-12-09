# AI Conversion Model (ACM v2.2)

An interactive research study and strictly client-side quantitative scenario model examining how usable frontier AI compute converts into sectoral capability, scientific qualification, and supply-chain resilience (United States vs. China, 2026 Q4–2040 Q4).

Built downstream from frontier-capability forecasting models (`aifuturesmodel.com`, `pacing-ai.com`) and compute-stock net assessments (`techstatecraft.org/compute/`). Both countries default to `Own 2026 Q4 = 100` (indexed growth with zero invented opening capability rankings; stylized relative opening levels are opt-in experimental controls). Every quantitative input is tagged visibly as `observed`, `estimated`, `official_claim`, `prior`, or `missing`.

- **Live deployment:** [ai-carrying-capacity.vercel.app](https://ai-carrying-capacity.vercel.app)
- **Full project lineage & iteration history:** [docs/PROJECT_HISTORY.md](docs/PROJECT_HISTORY.md)
- **Model equations & v1 → v2.0 → v2.1 → v2.2 audit changelog:** [docs/ACM_V2.md](docs/ACM_V2.md)
- **Current checkpoint & decisions:** [docs/PROJECT_STATE.md](docs/PROJECT_STATE.md) · [docs/DECISIONS.md](docs/DECISIONS.md) · [docs/TASKS.md](docs/TASKS.md) · [reports/README.md](reports/README.md)

## Routes

- `/` — **Study:** Readable editorial overview opening with three concrete sector cases (software, fusion/materials, electricity), Figure 1 (four-layer compute hierarchy with CTS `2024–2026` history, Peak B300e / Memory BW incl. `4.9×` App. G / Epoch cross-checks, post-Feb 2027 BIS rule, and single-source `10.8×` State Command calculator), 3-step interactive walkthrough + what survives across Weak-Link (`σ < 1`) and Broad Automation (`σ > 1`) regimes, applied BIS policy question, historical precedents, 5 sector links, and 4 falsifiable 2028 signposts.
- `/model` — **Workbench:** Quarterly `2026 Q4–2040 Q4` client-side simulator with 6 dated scenario presets, 5 domains, orthogonal `deliveryMode` (`cohort_queue` default vs. `continuous_flow`) × `substitutabilityRegime` (`weak_link` vs. genuine `σ > 1` `broad_automation`), Equal Structural Priors + opt-in experimental asymmetric opening-levels toggles, symmetric US & China 100%-conserved compute allocation bars (with 1-click VCAD 20% R&D cap), exact-quarter tornado sensitivity, 6-stage delivery path with fixed minimum-elapsed-time stages, isolated unpriced +10% input sensitivities, symmetric illustrative parameter sensitivity bands + 4-structure whiskers, CSV/JSON export, and full `?v=2.2` URL share-state roundtripping.
- `/domains` & `/domains/[slug]` — **Domain Dossiers:** Primary evidence, additive delivery paths, non-pooled comparators, and US–China asymmetries across `software-cyber`, `industrial-defense`, `energy-grid`, `science-materials` (split into distinct permanent-magnet and fusion-materials case studies), and `biomed-health`.
- `/evidence` — **Evidence Atlas:** Searchable register of 50 curated external sources (EN / ZH / JP, including IFMIF-DONES and ORNL neutron-irradiation records) plus 2 clearly flagged internal syntheses, OECD-style 14-row missingness matrix, grouped external macro benchmarks & FY2025 stack margins (`#macro`), auto-generated zero-drift equations (`#equations`), transparent audit trail, BibTeX citation, and AI assistance disclosure.

## Repository layout

- `lib/acm-v2/` — Core TypeScript simulation kernel (`engine.ts`), `parameters.json` (`acm-v2.2.0`), curated source records (`sources.ts`), and 15-suite unit/parity/equation/fuzz test runner (`engine.test.ts`).
- `scripts/acm_v2_engine.py` — Independent Python reference mirror verified recursively to `< 1e-9` maximum field divergence against `lib/acm-v2/engine.ts` across all 29 verification runs (6 presets × 4 orthogonal structures + 5 boundary probes).
- `components/v2/` & `app/` — Warm-paper editorial Next.js 16 interface (`Newsreader`, `Inter`, `IBM Plex Mono` bundled via `@fontsource`). Zero server-side Python execution on any route.
- `research/deep-research/2026-12/` — Three December 8, 2026 cross-lingual primary-source Deep Research reports directly informing ACM v2.
- `research/deep-research/archive/` — 22 clean indexed historical background research reports (May–November 2026).
- `reports/` & `research/` — Includes six AI-assisted December 9 specialist review packs indexed in `reports/README.md` alongside earlier preserved evidence banks (`data/`, `research/fusion-evidence/`, `research/structural-profiles-pilot/`).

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
npm run test:acm:v2          # 13 suites incl. < 1e-9 TS <-> Python parity (28 runs)
npm run lint                 # placeholder validator + eslint --max-warnings=0
python3 scripts/validate_repo.py
```

## Epistemic & AI disclosure

Frontier AI systems assisted with bilingual literature discovery, simulation engineering, independent code/equation audits, automated parity testing, and UI work under author direction. Automated tests verify mathematical consistency, not empirical certainty. Conditional scenario trajectories are **not** forecasts, and independent AI audits or AI-assisted specialist reviews archived in `reports/` are **not** human peer review or expert endorsement. Spot an error or broken link? Please open a GitHub issue.
