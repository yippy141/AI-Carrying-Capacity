# Project History & Iteration Log — AI Conversion Model (ACM)

**Author:** Jinhua Yip  
**Span:** May – December 2026 (22+ merged pull requests, 8 major architectural prototypes, 38 archived research reports)  
**Purpose:** Record how this project evolved from an initial research question into **ACM v2.2.0** — documenting false starts, scope drift, real mathematical bugs caught in audit, retired branding, and why each design choice was kept or dropped.

Every commit hash below is verifiable in `git log` (preserving branch refs for unmerged prototypes such as `codex/acm-commissioning` and `archive/dec-8-main-snapshot`).

---

## 1. Original Question & Persistent Tension

The project began in May–June 2026 with a single macro-strategic question:

> *If the United States or China acquires $X$ additional usable frontier AI compute, how much actual national capability, economic output, scientific progress, and strategic resilience does it gain, how soon, and for how long before rivals close the gap?*

Across six months of drafting, coding, literature review, and informal debate with colleagues and domain readers, **four recurring tensions** shaped every redesign:

1. **Altitude drift vs. measurement discipline:** Whenever verification tightened, prototypes drifted downward into what was easiest to count — first enterprise-adoption survey tables (July), then single-factory accepted cartons and power cells (September–November), then a proposed single-winter utility weather-forecast replay (December 8). Each time, the core national-power question had to be restored without sacrificing empirical honesty.
2. **Compounding lead vs. rapid network diffusion:** One hypothesis treats frontier intelligence as a compounding asset (faster AI accelerates chips, software, and research). A competing hypothesis — echoing historical PC, mainframe, and networking cycles — argues that capabilities commoditize and diffuse across networks quickly via open weights and distillation, pushing durable rents and leverage upstream into hard-to-substitute hardware, energy, and distribution. This tension forced ACM v2 to separate **three outcomes** instead of one score: absolute gain ($\Delta Y$), lead duration (quarters before rival spillover catches up), and cutoff resilience (what survives severed foreign supply chains).
3. **Expenditure vs. productivity:** Early economic framing treated GDP as a single $y$-axis. Disaggregating national accounts showed that near-term measured AI GDP growth is heavily weighted toward capital formation ($I$, chips, data-center structures, net of imports) rather than realized total factor productivity ($A$). ACM v2 plots both separately.
4. **Speed vs. governance, stability, and dual-use friction:** Faster capability progress does not travel friction-free into benign outcomes. Dual-use security pullbacks (such as the June 2026 18-day suspension of a frontier model after an export-control directive), domestic permitting pauses, and classic international-relations commitment dilemmas (Powell's rapid shift rate in bargaining power) affect real conversion speed and strategic stability.

---

## 2. Chronological Iteration Log (Verifiable via Git)

### Phase 0 — Background Supply-Chain & Critical-Minerals Research (May 2026)
- Compiled early background research packs on **semiconductor tooling talent** (May 6–27) and **rare-earth mine-to-magnet concentration, export controls, and Pax Silica** (May 13).
- Archived verbatim in `research/deep-research/archive/`. These later grounded ACM v2's cutoff-resilient floor and rare-earth-free magnet substitute bypass (MagNex / Niron FeN route).

### Phase 1 — `v0` Scaffold & Evidence Guardrails (26–27 June 2026)
- **Commits:** `4ac644b` → `aa117f3` → `f142b86` → `62b3fa4` → `1abb104` → `b909240` → `17ec852` (PR #18 merged `f4cd790`, 5 July)
- **What we built:** Initial Next.js app (`AI Conversion Atlas`), V0 CSV data layer, 8 June 26 Deep Research syntheses (`research/deep-research/2026-06-26-*.md`), automated repo/source/indicator validators, and scenario assumption browser.
- **What changed:** Six parallel early agent worktrees (`aicc-*`) proved unnecessary and froze at `f142b86`; source-promotion scripts introduced strict separation between staged research candidates and canonical observed records.

### Phase 2 — Launch Essay & *Frontier Is Not Fate* Reset (5–12 July 2026)
- **Commits:** `7161a54` → `36d2349` → `e4ebdc2` → `489d82e` (PR #20 `d4e8bef`), `835d962` → `0635839` → `5b12ec7` (PR #21 `778b803`), `59ea2b9` → `edb831c` (PR #22 `a9ee3e8`, 21 Aug)
- **What we built:** 30-claim ledger, frontier-sensitivity scatter, July 5 & July 11 research packs, renamed study *Frontier Is Not Fate*, and **canonical Figure 1** (*"Reported use has several meanings"*, preserving non-harmonized ECB, U.S. Census, and Eurostat denominators rather than faking a composite).
- **Critique caught:** The title *"Frontier Is Not Fate"* felt sloganeering and derivative (later retired in Dec 2026). The site read mostly like an enterprise-adoption index and prose database rather than a quantitative national-capability model.

### Phase 3 — Editorial Design Refit, Method Gate & Structural Profiles (27 Aug – 6 Sep 2026)
- **Commits:**
  - PR #23 (`478c6f0`, 27 Aug): Design System v2 (`Newsreader`, `Inter`, `IBM Plex Mono`, warm paper ground, `FigureShell`, `EvidenceChip`).
  - PR #24 (`32124d1`, 27 Aug) & PR #25 (`197ab79`, 29 Aug): WP1.5 Method Gate & executive amendments — shifted unit of analysis from whole sector to **sector × stage**; retired fabricated `80/40/15` compressibility shares (and added `scripts/validate_design_placeholders.py` to reject them in code); introduced 5 direction-consistent intrinsic dimensions (`S1–S5`); locked owner signpost probability bands (`55–65%`, `55–70%`, `70–85%`).
  - PR #28 (`c2a5c53`, 30 Aug) & PR #34 (`b4c0d3f`, 31 Aug): Structural Profiles coding worksheet, dual independent coding provenance, and owner reconciliation (`proposed_by` attribution).
  - PR #36 (`081d40e`), PR #38 (`a85267c`), PR #40 (`e6edd06`, 1–3 Sep): Fusion evidence bank, source promotion, and bounded AI-assisted fusion review (reclassifying EAST's 1,066-second pulse as a facility milestone rather than an AI result).
  - PR #42 (`5dcf523`, 6 Sep): Targeted S5 adjudication (last commit merged onto `main` before December).
- **Lesson learned:** Methodological governance got genuinely strong, *but* multi-round review gates slowed product iteration to a crawl — motivating the later "One-Gate Convergence" rule in `AGENTS.md`.

### Phase 4 — Strategic Futures Prototype & First Reader Edition (6–9 Sep 2026)
- **Commits:** `6b0afce` → `2f737ea` → `1dee9c1` → `e0eb839` → `b6177e5` (`release/first-reader-edition`), `ccec909` → `fb67b41` (`product/full-v1`)
- **What we built:** Restored the US–China divergent-futures framing via a 4-control qualitative branch explorer; added strict fail-closed publication gates (`scripts/build_reader.ts`) so unreviewed drafts could not accidentally deploy to production.
- **Why superseded:** Qualitative rules could not answer marginal-return ("+X compute → +Y capability") or sensitivity questions.

### Phase 5 — `conversion-v1` Integrated Model (19–22 Sep 2026)
- **Commits:** `2caa65f` → `1c70ff9` → `509a994` → `82ef42d` (`codex/conversion-v1`)
- **What we built:** First shared-resource Python/Next.js simulation (`29` reproducible runs, METR horizon import, local loopback-only `/api/conversion` route).
- **Bug / defect caught on inspection:** Both baseline archetypes shared identical industrial inputs and retirement rules, producing virtually parallel compute lines (`1.838M` vs `1.815M tokens/s` in 2040) and **identical overlapping industrial curves** (`192,000 cell-hours/yr` each). Confusing for readers expecting an empirical US–China comparison.

### Phase 6 — `acm-flagship-v1` Macro Simulation Prototype (16 Oct 2026)
- **Commit:** `e08e54a` (`codex/acm-flagship-v1`)
- **What we built:** Moved back to national macro comparison with client-side TypeScript (`lib/conversionEngine.ts`).
- **Critical mathematical bugs caught in December autopsy:**
  1. **Silent `min(1)` compute clamp (`lib/conversionEngine.ts:122`):** `Math.min(1, (compute / requirement) ** 0.35)` discarded surplus US compute in **33 of 41 quarters**. Giving the US **100×** more starting compute raised 2035 software by only `+0.06%` and robotics by `+0.01%`.
  2. **Illustrative opening compute ratio:** Set `CN = 0.55` vs `US = 1.0` (`1.82×`), bearing no relation to published estimates (`8.1×–11×`).
  3. **Copy-pasted sector parameters:** Assigned identical `alpha = 0.25, sigma = 0.32` to both power grid and fusion (hard-capping infinite-AI velocity at `1.145×`).
  4. **Empty initial project pipeline:** Allowed unrealistic quarter-1 behavior without steady-state work-in-progress.

### Phase 7 — `acm-commissioning` Micro-Case & Scope Drift (27 Nov 2026)
- **Commits:** `51c34bf` → `4ffb0ab` (`codex/acm-commissioning`, preserved as a Git branch ref)
- **What we built:** Separated reusable method qualification from site commissioning in factory, compute, and fusion micro-exhibits.
- **Why not merged as front door:** Measuring accepted cartons inside a single factory fixed local measurement precision but shrunk the product away from national power. Its strongest modeling insight — an explicit **age-bucketed commissioning cohort queue** preventing instant partial commissioning — was salvaged into ACM v2 as the third structural rival (`cohort_queue`).

### Phase 8 — Restock, Dec 2026 Research & `ACM v2.0.0` Rebuild (8–9 Dec 2026)
- **Commits:** `4c27ba6` (`feat/acm-v2-flagship`, privacy-scrubbed merge `3fbac33` on `main`; prior `435542b` / `5fd87f8` rewritten to remove two Nov 17 portfolio files from history)
- **External benchmarks studied:** `aifuturesmodel.com` (AI Futures Project v2 sensitivity, tornado plots, dated analyst presets, URL state sharing), *Pacing AI via Compute Reallocation* (Larsen & Dean, Nov 2026, `pacing-ai.com`), Center for Technology & Statecraft *US–China Net Assessment in AI Compute* (Dec 4, 2026), OECD.AI Index Technical Paper (2026 — borrowing Annex B missingness transparency while noting why single-region cloud saturation and 38-member scope omit China), Epoch AI chip-arrival data, and METR time-horizon studies.
- **Three fresh cross-lingual (EN/ZH/JP) Deep Research packs** (8 Dec 2026, `research/deep-research/2026-12/`) plus **22 archived May–Nov 2026 reports** (`research/deep-research/archive/`).
- **What changed in ACM v2.0.0:**
  - Retired *"Frontier Is Not Fate"* permanently; shipped as **AI Conversion Model (`ACM v2.0.0`)**.
  - Built the 4-layer compute hierarchy, 5-bucket allocation bars, endogenous R&D + spillover, 3 structural modes, tornado sensitivity, Monte Carlo bands, and 4-route warm-paper editorial interface (`Study · Model · Domains · Evidence`).

### Phase 9 — Independent Red-Team Audits, Privacy Purge & `ACM v2.1.0` Hardening (9 Dec 2026)
- **Audit trigger:** Immediately after publishing `v2.0.0`, 10 independent external AI audits (1 full code/equation/citation audit, 6 specialist domain reviews, 2 blind web red-team reviews, and 1 security/privacy audit) exposed critical accounting, arithmetic, date-alignment, citation, and privacy flaws that had passed `v2.0`'s initial TS/Python parity tests.
- **Privacy history purge (`3fbac33`):** Permanently excised two incidental Nov 17 investment notes containing personal portfolio sizing from Git history and `origin/main`.
- **Key mathematical & empirical fixes shipped in `ACM v2.1.0`:**
  - **100% compute conservation:** Fixed overlapping domain compute draws (was 159% US / 161% CN) by partitioning shared buckets cleanly across domains.
  - **Honest `2026 Q4` anchor:** Started forward simulation at `2026 Q4` directly on CTS's end-2026 estimates (instead of growing end-2026 stocks from 2025 Q1) while displaying CTS `2024 → 2025 → 2026` history in Figure 1.
  - **State-Command reconciliation:** Replaced the mismatched `0.91M` (`5.4×`) China typo with single-source computation (`4.91M` vs `0.45M` = `10.8×`) and eliminated the double utilization/stack haircut; made `allied_mfg` (`73×`) evidence-only.
  - **Physical power & cohort queue defaults:** Replaced soft `(C/P)^0.16` with strict `min(C, P)` + `14%/yr` FLOPS/W efficiency gain + grid-coupled domestic power; made `cohort_queue` default with orthogonal `deliveryMode × substitutabilityRegime` switches and exact opening WIP drainage; clock-locked nuclear irradiation (`2.40 yr`) and clinical follow-up (`3.20 yr`).
  - **Counterfactual, CES, macro & citation rigor:** Froze opening inference productivity so null runs yield exact `0.00` ΔY and `0.00%` velocity lift; moved CES to log-space; replaced heuristic TFP/capex lines with grouped external tables; replaced the hidden 5-domain Powell composite with per-domain log-ratio shifts; separated live crossover from censored fixed-level catch-up; fixed Army capacity, Niron Sep 2025, ITER module #1, Rentosertib 18-patient arm, Epoch R&D compute, Fed computer net exports, CTS App. F/G (`15%` BIS / `4.9×` BW), IFR Nov 2026 (`US 323 / CN 193`), and non-pooled grid pipelines; deleted legacy `/api/conversion` Python handler.
  - **Verification:** Expanded to **13 automated acceptance tests** including whole-object `< 1e-9` TS ↔ Python parity across **28 runs**, plus Playwright + `@axe-core/playwright` verification on desktop (`1440×900`) and mobile (`390×844`).
  - **Staged specialist reviews retained:** Six AI-assisted specialist review packs are archived and clearly labeled in `reports/README.md` for future empirical follow-up.

### Phase 10 — Pre-Publication Hardening & Editorial Refit (`ACM v2.2.0`, 9 Dec 2026)
- **Trigger:** A final pre-publication red-team audit caught two source-confirmed discrepancies in `v2.1.0` (`ModelWorkbench.tsx` recomputed `effSigma` as `>= 1.22` while `engine.ts` left all five Broad Automation elasticities `< 1`; `/evidence#equations` still printed stale exponents `0.65 / 0.22 / 0.12` vs. implemented `0.48 / 0.20 / 0.10`), plus three core framing weaknesses (invented opening CN capability indices `68/96/112/78/66` as default, synthetic `+97.6% / +124.7%` velocity lift placed beside TFP/GDP tables, and an overloaded dashboard homepage).
- **What changed in `ACM v2.2.0`:**
  - Unified `effectiveSigma()` in engine and UI so Broad Automation genuinely tests `σ > 1` (`1.29–1.72`) across all five sectors; auto-generated `/evidence#equations` directly from `parameters.json` (`formatCoreEquationsText()`).
  - Flipped default starting stocks to `Own 2026 Q4 = 100` for both US and China (moving stylized relative opening levels behind an explicit experimental checkbox); switched grid power scaling to linear (`1.00`); made Monte Carlo CTS ratio sampling symmetric and relabeled it transparently as an illustrative parameter sensitivity band.
  - Streamlined `/` into a readable publication opening with three concrete real-world cases (Software, Materials/Fusion, Electricity), removed synthetic velocity aggregates from macro tables, added primary IFMIF-DONES & ORNL neutron-irradiation sources (50 external + 2 internal), split `/domains/science-materials` into distinct magnet vs. fusion case studies, added HSTS in `next.config.ts`, and prepended individual AI-review banners to all staged specialist review files.
  - Expanded acceptance tests to **15 suites across 29 TS ↔ Python parity runs**, ready for uncoached human reader and specialist review.

---

## 3. Retired Ideas & Why They Were Dropped

| Retired artifact / idea | Period | Why dropped |
|---|---|---|
| Single composite national AI power score / leaderboard | Jun 2026 onward | Collapses absolute capability, lead duration, and cutoff resilience into one opaque number. |
| `"80 / 40 / 15"` compressible share claims | Aug 2026 | Fabricated precision without primary measurement; now blocked by `validate_design_placeholders.py`. |
| `"Frontier Is Not Fate"` brand title | Jul–Dec 2026 | Read like an AI-generated antithesis slogan rather than an analytical model. |
| Single-factory accepted cartons as homepage subject | Nov 2026 | Accurate locally, wrong altitude for a national-capability model. |
| Winter solar/weather forecast replay as opening screen | Dec 8 2026 | Uses `0.3%` of physics-model compute (not constrained by national GPU supply); kept strictly as a counter-example inside `/domains/energy-grid`. |
| Quantum computing inside quantitative engine | Dec 2026 | Software benchmark horizons show no demonstrated transfer to fault-tolerant logical qubits; noted explicitly on `/domains`. |
| Hard fail-closed September `build_reader.ts` gate on `main` | Sep → Dec 2026 | Blocked Vercel production deploys using legacy *Frontier Is Not Fate* string assertions; script preserved for audit, `npm run build` updated to compile ACM v2 cleanly. |

---

## 4. Role of AI & Epistemic Boundary

Frontier AI coding and research assistants (Claude, ChatGPT / Codex, Gemini) were used extensively for bilingual literature discovery, schema validation, simulation implementation, parity testing, and interface engineering. The project author directed the research questions, altitude resets, preset design, naming decisions, parameter prioritization, and acceptance/rejection of agent proposals across every phase above.

Automated tests verify **internal mathematical consistency** (conservation, monotonicity, symmetry, `< 1e-9` TS/Python parity) — not empirical truth. Simulated multi-persona AI critiques used during development are **AI role-play**, not peer review or endorsement by named human domain experts.
