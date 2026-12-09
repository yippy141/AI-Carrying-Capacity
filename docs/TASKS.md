# Tasks

## UI/UX Redesign Pass 1 (`/model` & Crisp Print-Modern Editorial) — 2026-12-09

- [x] Shift visual tokens (`components/v2/styles.css`) to Crisp Print-Modern Editorial (`#fcfbf8` ground, `#ffffff` pure white data/workspace surfaces, `14–15px` Inter UI controls, `IBM Plex Mono` strictly for numeric data/math) and update `DESIGN.md` & `PRODUCT.md`.
- [x] Reconstruct `/model` into modular components (`ScenarioToolbar`, `OutcomeHeadline`, `SmallMultiplesGrid`, `ControlRail`, slim `ModelWorkbench`) keeping the main trajectory SVG 100% above the fold on `1440×900`.
- [x] Add `All 5 sectors` synchronized small-multiples mode, direct chart click/drag quarter scrubbing, `Lock Y-axis`, docked sticky `GPU Allocation` + `Export & Data` tabs, and mobile top drawer above the chart.
- [x] Fix verified UI/state defects: `Modified from <Preset>` diff strip, custom pinned-run URL round-tripping (`pin=custom`), unambiguous `describeRelativeState()` & `"None by 2040"` copy, and debounced Monte Carlo (`140ms`) + URL sync (`180ms`).
- [ ] **UI/UX Pass 2 (queued after user inspection of Pass 1):** Bespoke visual opening on `/` + unbundled Step 3 toggles (fixing Defect D), qualitative pipeline index on `/domains`, bespoke empirical charts for `biomed-health` & `science-materials` + inline `<SourceLink>` citations across all 5 dossiers, and claim-to-parameter deep links on `/evidence`.

## ACM v2.2.0 pre-publication polish — 2026-12-09

- [x] Fix UI/engine `sigmaUsed` mismatch via single-source `effectiveSigma()` lifting all five sectors strictly above `σ = 1.0` under Broad Automation.
- [x] Auto-generate `/evidence#equations` directly from `parameters.json` (`formatCoreEquationsText()`) with automated consistency test; set linear `powerGridExponent = 1.00`.
- [x] Flip default starting stocks to `Own 2026 Q4 = 100` for both US & China (experimental opt-in toggle for stylized relative opening levels).
- [x] Streamline `/` into a publication-first narrative (3 real-world cases upfront, 3-step comparison + invariants + BIS policy decision box, move detailed macro/margins to `/evidence#macro`), remove synthetic velocity aggregate from macro benchmarks, add primary IFMIF-DONES & ORNL irradiation citations, add HSTS header, and prepend individual AI-review disclaimers to all staged review files.

## ACM v2.1.0 audit remediation — 2026-12-09

- [x] Privacy history scrub: permanently removed `2026-11-17-advantest-h1-fy2026-results.md` and `2026-11-17-automation-leaders-value-capture.md` from Git history and `origin/main` (`3fbac33`).
- [x] Core accounting & math hardening: strict 100% quarterly compute conservation across all 5 domains + R&D + assurance, `2026 Q4` CTS anchor, single-source `10.8×` State Command with zero double-haircut, non-runnable `allied_mfg`, strict `E = min(C, P)` + `14%/yr` FLOPS/W + grid-coupled domestic power, default `cohort_queue` with orthogonal `deliveryMode × substitutabilityRegime` switches and exact opening WIP drainage, scale-normalized log-space CES, exact null counterfactual (`0.00` ΔY & velocity lift), Amdahl verification share `v`, `clockLocked` nuclear/clinical floors, per-domain log-ratio shift (retiring the hidden 5-domain Powell composite), censored catch-up lag, and 13 acceptance suites incl. `< 1e-9` recursive TS ↔ Python parity across 28 runs.
- [x] Citations, UI/UX, a11y & security fixes: basis-specific Figure 1 bars incl. CTS App. G `4.9×` BW & `2024–2026` history, single-baseline Study walkthrough, symmetric 4-slider US/CN allocation bars, grouped external macro tables, unpriced input sensitivities, Army capacity / Niron Sep 2025 / ITER #1 / Rentosertib 18-patient arm / Epoch R&D compute / Fed computer NX / IFR Nov 2026 (`US 323 / CN 193`) / non-pooled grid pipelines, modal focus trap + ARIA tabpanel + mobile denominators + clipboard fallback, removed legacy `/api/conversion` Python handler, replaced `/countries/[iso]` V0 placeholder, indexed six AI-assisted specialist reviews in `reports/README.md`.

## Corporate strategy and investor review — 2026-12-09

- [x] Reproduced five investor-facing interpretation issues and assembled a [source-linked research register](../research/deep-research/2026-12/2026-12-09-investor-evidence.json). See the [review, database design and 2028 tests](../reports/acm-v2-investor-review.md).
- [x] Reconcile the start quarter with the CTS compute vintages and size contractual cloud exposure separately from a full withdrawal scenario (`2026 Q4` anchor + CTS App. F 15% vs. 28.6% severe BIS cutoff in `ACM v2.1.0`).
- [x] Correct the output-sensitivity and capex-growth labels. Reconcile overlapping domain compute exposures before using them for metered GPU-hours or cash flows (`ACM v2.1.0`).
- [ ] Follow one merchant-cloud cohort, one lab marketplace sale and one industrial deployment through renewal. Record ultimate payer, subsidy or guarantee, and the data needed to distinguish buyer savings from supplier returns.

## Defense acquisition and force-structure review — 2026-12-09

- [x] Reproduce the state-command arithmetic, industrial crossover sensitivity and cutoff discrepancy. Stage 16 public sources and 24 scoped observations or documented gaps. [Review and evidence tables](../reports/defense-acquisition-review-2026-12-09/REVIEW.md)
- [x] Reconcile the 5.4× state-command headline with the displayed factor product (`4.91M vs 0.45M = 10.8×`), and check the cutoff outcome from a common opening stock and interruption date (`ACM v2.1.0`).
- [x] Show the industrial comparison under uncertainty in supply depth and investment. Distinguish lead duration from time to reach a fixed historical output level (`computeCatchUpAtYear` + Equal Starting Priors + 4-structure whiskers in `ACM v2.1.0`).
- [ ] Validate an originally funded cohort's due and fully accepted quantities. Preserve provisional acceptance, undisclosed outcomes and the original accounting basis. Track coalition transfers separately from annual production capacity.

## Oncology and health economics review — 2026-12-09

- [x] Trace the biomedical assumptions, reproduce the national starting-input sensitivity, and stage a [peer review](../research/notes/biomed-health-2026-12-09/REVIEW.md) and [source-linked evidence extract](../research/notes/biomed-health-2026-12-09/evidence.json).
- [x] Reconcile the clinical source records (18-patient 60 mg QD arm vs. 17 placebo, `n=71` 4-arm safety primary endpoint) and the oncology signpost, and clock-lock human clinical follow-up (`ACM v2.1.0`).
- [ ] Evaluate the US–China starting assumptions against separately defined research, regulatory and patient-access outcomes. Pilot one indication with eligibility, treatment and household-cost denominators, including evidence from India where comparable.

## AI takeoff and research feedback review — 2026-12-09

- [x] Reproduce the pacing comparisons, check the year of the opening compute estimate, sum the domain allocations, and run a constant-frontier attribution test. Stage the [candidate evidence records](../research/source-register/2026-12-09-takeoff-observation-candidates.csv) for review.
- [x] Match the opening compute stock to its source quarter (`2026 Q4`). Report the intended uncapped share, coverage and policy start date (`2027 Q1`) in both pacing comparisons (`ACM v2.1.0`).
- [x] Account for domain GPU-hours once per period and test that a control preserving both actors' model quality and opening inference produces zero quality-attributable output (`ACM v2.1.0`).
- [x] Compare an elapsed-and-verified research cycle (`L_eff = H / (v + (1-v)/S)`), report the first quarter each preset hits the frontier ceiling (`capHitYear`), and include legally usable foreign research tools (`0.65` weight) in domestic R&D (`ACM v2.1.0`).
- [x] Separate assurance spending from idle capacity (`safety_assurance`), propagate CTS `interval80` and 4-structure uncertainty bands (`ACM v2.1.0`).
- [ ] Record dated release, acceptance and deployment outcomes for software and comparable physical projects. Retain withdrawals, failures and projects still pending at the observation cutoff.

## Fusion and strategic materials review — 2026-12-09

- [x] Stage the [expanded review and claim-level evidence bank](../research/fusion-evidence/acm-v2-2026-12/README.md), with matched checks on cohort timing, opening stocks and cutoff resilience.
- [x] Connect source-scoped claims to the v2 dossier, display the opening-stock and delivery-time rivals, and separate fusion first-wall qualification from commercial magnet substitution in copy and mechanics (`ACM v2.1.0`).
- [x] Separate first-wall alloy qualification from the magnet substitution switch (`clockLocked: true`, `bypassEligible: false` verified in automated test 8 — irradiation stays strictly at `2.400 yr` under bypass and floor relaxation in `ACM v2.1.0`).
- [x] Correct the Niron Sartell groundbreaking to September 26, 2025 and distinguish it from the March 2026 site search for a separate plant; correct ITER July 2026 lift to module #1, the sixth installed (`ACM v2.1.0`).
- [ ] Test magnet substitution against application-specific motor qualification and accepted commercial tonnage deliveries as Niron / MagNex scale through 2027–2028.

## Power systems and energy economics review — 2026-12-09

- [x] Reconcile the physical power ledger (`E = min(C, P)` + `0.14`/yr FLOPS/W + grid-coupled `powerCap`) and starting quarter (`2026 Q4`), decouple chip-only vs. power-only perturbations, retain surplus chips as idle inventory (`idleChipB300e`), and separate NERC / BPC Cleanview / ERCOT RFI pipelines into non-pooled panels (`ACM v2.1.0`).
- [ ] Review the [candidate energy observations](../reports/energy-grid-review-2026-12-09/evidence.json) and build matched project-phase histories for a 2028 firm-service comparison. Track withdrawals, unobservable outcomes, competing loads and household cost incidence.

## ACM v2.0 consolidation — 2026-12-09

- [x] Snapshot dirty `main` state onto `archive/dec-8-main-snapshot` (`16835b3`) and branch `feat/acm-v2-flagship` from `e08e54a`.
- [x] Bank the three 8 December 2026 Deep Research reports under `research/deep-research/2026-12/`.
- [x] Streamline `AGENTS.md` to lock product altitude, calibrated transparency (`observed / estimated / official_claim / prior / missing`), and one-gate review convergence.
- [x] Build `lib/acm-v2/engine.ts` + mirrored `scripts/acm_v2_engine.py` + `lib/acm-v2/parameters.json` + `lib/acm-v2/sources.ts` and verify `< 1e-9` parity across preset × structure runs.
- [x] Build warm-paper editorial print-instrument UI across `/`, `/model`, `/domains`, `/domains/[slug]`, and `/evidence`.
- [x] Import 22 clean Group A/B historical reports into `research/deep-research/archive/` (excluding unrelated and personal-finance notes) and prune 12 redundant stale worktrees (~1.4 GB).
- [x] Merge and push flagship ACM v2 into `main` / Vercel production deployment.
- [ ] Draft and publish companion Substack launch essay with live deep-links to `/model?v=2.1&...`.
- [ ] Conduct uncoached human reader beta (5 domain/lay readers) and elicit calibrated author probability bands for the revised 2028 signposts (`SP-2`, `SP-4`).

## Active delivery — model-led V1 Task 1, 19 September 2026

Execution amendment: `EXEC-2026-09-19` in DECISIONS; no method-authority change.

- [x] Inspect main, draft PR #43 and all local worktrees; preserve unpushed Batch A and uncommitted old worktree files.
- [x] Continue Batch A ancestry in isolated `codex/conversion-v1`; leave main and PR #43 unchanged.
- [x] Two actual read-only research lanes; primary-source workload and historical trajectory contracts.
- [x] Shared multi-actor dynamic kernel: orders, physical build floors, engineering qualification, retirement, usable operation, finite investment/power/labor/supplier allocations.
- [x] Distinct compute, industrial operation and materials-campaign outcomes; scoped access/substitution, fixed/priority/responsive allocation rules.
- [x] Versioned source/parameter/assumption records; genuine METR import, separate future paths and unavailable AFM historical replication recorded.
- [x] Reproducible scenario/parameter/structural grid with explicit right censoring and failed-run preservation.
- [x] Connected root/model chart, actor/pathway selection, baseline/change, resource history, provenance and export/restore.
- [x] Numerical critic and one correction verification; all three reported P1 issues fixed.
- [x] Complete browser/publication/history validation; save local commit and exact continuation checkpoint (see VALIDATION/CONTINUATION).
- [ ] Next empirical work: matched production serving transfer, matched industrial qualification logs, irradiation access/acceptance protocol. No national calibration currently established.
- [ ] Task 1 extension: independently modeled access/weight-transfer/adaptation routes and empirically identified scientific acceptance remain unresolved; current held-fixed assumptions are documented.
- [ ] Task 2: complete five-mode navigation, broad landscape, model-derived guided paper, richer geographic context and full-product review on this branch.
- [ ] Optional AFM follow-on: obtain the archived August engine, or label a pinned current-code evaluation as new; never claim older preset reproduction from its name alone.
- [ ] Coupled frontier feedback, successor-training dynamics and benefit-transmission models remain unimplemented; no UI implies they run.


## Current batch — restored strategic direction, 6 September 2026

- [x] Verify existing draft PR #43 and local/remote head e0eb839; preserve branch work.
- [x] Record explicit owner-directed scope and separate scenario-schema/display amendment.
- [x] Build strategic opening, strong compounding trajectory, four proposed futures,
  one persistent canvas, four consequential controls and pinned comparison.
- [x] Keep accepted eight couplings, historical crosswalk and all S/profile records intact.
- [x] Retain productivity study and paper as supporting routes with original exports/tests.
- [x] Verify nine selective source/account uses; keep new wording and Chinese translation staged.
- [x] Explain every rule and first-person draft in ordinary author-facing Markdown.
- [x] Complete current build, historical checks, scenario browser journeys and artifacts.
- [x] Prepare the same draft PR update with source notes, test evidence and screenshots; no merge/publication.

No new expert recruitment, generalized red team, sector programme or worksheet
gate is required for this labelled prototype. Human feedback has not occurred.

## Done

- [x] Create repo scaffold for research, data, docs, content, scripts, and future app work.
- [x] Add VS Code workspace settings and tasks.
- [x] Add assistant guardrails for Codex, Copilot, and Cursor.
- [x] Add empty source register and indicator catalog.
- [x] Add validation script for scaffold integrity.
- [x] Add source register and indicator catalog data-layer validators.
- [x] Seed source and indicator CSVs with non-evidentiary placeholder rows.
- [x] Add V0 processed metadata build script.
- [x] Document how to add a new indicator.
- [x] Initialize the root Next.js TypeScript app with App Router and Tailwind.
- [x] Build initial V0 pages for methodology, sources, scenarios, sectors, and country profiles.
- [x] Add reusable layout and evidence-status UI components.
- [x] Render placeholder data as visibly missing rather than scored.
- [x] Add commissioned Deep Research reports to `research/deep-research/`.
- [x] Extract Deep Research reports into staged source-register additions.
- [x] Extract Deep Research reports into staged indicator-candidate additions.
- [x] Write first synthesis memo from the research reports.
- [x] Build V0 interactive visual system components and wire homepage, manufacturing, scenarios, and sources pages.
- [x] Add staged local JSON for visual hypotheses, evidence states, missingness, and source-backed claim examples.
- [x] Draft V0 methodology note with scope, evidence labels, and missingness policy.
- [x] Create first content layer for launch essay, China and United States briefs, and manufacturing and compute-energy module briefs.
- [x] Add AI Conversion Atlas to the Jinhua portfolio project data and localization.
- [x] Create V0 red-team review with launch blockers, risks, and proposed fixes.
- [x] Create GitHub issue board for Wave 0, Wave 1, Wave 2, and final red-team work.
- [x] Merge Wave 0 control-plane branch with `docs/AGENT_LOCKS.md`, `docs/AGENT_RUNBOOK.md`, and `reports/PM_STATUS.md`.
- [x] Add CI and launch-readiness checks. See issue #2.
- [x] Upgrade canonical source schema and source validation. See issue #3.
- [x] Upgrade indicator schema, missingness taxonomy, and attribution rules. See issue #4.
- [x] Add METR/Epoch capability-horizon module. See issue #5.
- [x] Redesign scenario simulator as a scenario assumption browser. See issue #8.
- [x] Add staged visual evidence banners and source-card claim-status guardrails. See issue #9.
- [x] Bank 2026-07-05 Deep Research reports (China AI+ diffusion outcomes; AI macro adoption/capex/capability) with staged source additions.
- [x] Populate V0 claim ledger with 30 claims. See issue #7 and `reports/claim-ledger-v0.md`.
- [x] Verify and correct the China robot-density figure against the live IFR source (166/10k revised; supersedes 470/567). See clm-0003.
- [x] Land launch essay v1.1 with corrected robotics passage and claim-ledger cross-references. See issue #10 (publication still gated on staged-source promotion).
- [x] Add Figure 1 `FrontierSensitivityScatter` (from Claude Design mockup) and wire it into the homepage.
- [x] Bank 2026-07-11 Deep Research (evidence review; China evidence map) with staged source additions.
- [x] Product reset: rebuild public product as the Frontier Is Not Fate study with Study/Findings/Evidence/Forecasts/Methods/About IA. See `docs/PRODUCT_RESET.md`.
- [x] Add forecast register (`data/forecasts/`) and `/forecasts` tracker with draft author ranges.
- [x] Add figure register and type every public figure (empirical/modeled/conceptual/forecast). See `docs/FIGURE_REGISTER.md`.
- [x] Move legacy dashboard views to `/lab`; redirect `/methodology` to `/methods`.
- [x] Repair PR #21 evidence semantics: gate staged claims, type chips by claim semantics, and separate product status.
- [x] Move the empty build-versus-harvest prototype out of the numbered public narrative.
- [x] Migrate the 2026-07-11 staged source additions to the canonical schema and add the METR February 2026 update.
- [x] Hide draft forecast ranges pending author review and flag fc-0006 for a resolve/rebase/retire decision.
- [x] Bank the 2026-07-11 adoption-depth source-verification report with an explicit transient-citation provenance header.
- [x] Verify and promote 12 primary ECB, Eurostat, Census, and NBS sources for the first empirical figure; reject duplicate media and superseded rows.
- [x] Add 13 canonical adoption-depth observations with exact denominators, survey universes, evidence labels, and comparability classes; retain the China NBS value as context-only and unplotted.
- [x] Add adoption-depth schema validation, source-integrity checks, BTOS wording-break guards, and figure-data tests.
- [x] Ship empirical Figure 1, “Adoption is not integration,” with responsive source-specific panels and SVG/PNG export.
- [x] Update the study, What we know page, claim ledger, Figure 3 uptake anchors, README, PM status, methods, and figure register.
- [x] Close GitHub issues #7 and #10 as completed without rewriting their history.
- [x] Mark the research lab noindex/no-follow for the private preview.
- [x] Reverify PR #22 against post-PR-#21 main; refresh 12 promoted source rows, living-source metadata, denominator safeguards, and the concise README architecture summary.

## Active Protocol

- [x] Use one GitHub issue and one branch per agent.
- [x] Keep Wave 1 work separate from Wave 2 work until schema and validation guardrails are merged.
- [x] Merge Wave 1 evidence-infrastructure branch before source promotion or public-copy rewrite.
- [x] Merge Wave 2 UI guardrails branch before public-preview review.
- [x] Review source-promotion PR before merging because canonical source rows become downstream evidence dependencies. (PR #18 merged 2026-06-27.)
- [ ] Review the 19 rows still staged in `research/source-register/2026-07-05-deep-research-source-additions.csv` before clearing remaining essay dependencies.
- [ ] Review the 22 rows still staged in `research/source-register/2026-07-11-deep-research-source-additions.csv`; IEA, LBNL-media, and ECB-media duplicate families are now rejected.
- [ ] Wire first canonical series into `BuildoutVsPayoffFigure` before assigning it a public figure number.
- [ ] Review forecast-register ranges once against resolution sources; flip rows from draft_unreviewed to active.
- [ ] Author decision for fc-0006: current TH1.1 public data may already satisfy the 8-hour threshold; resolve, rebase, or retire without silently revising the range.
- [ ] Remap or retire staged `src-v0-dr-*` IDs in `v0_visual_system.json` so public-pilot readiness can pass.
- [ ] Move six superseded content drafts intact to `research/archive/` in a scoped cleanup; do not delete their useful research material or cosmetically clear TODOs.
- [ ] Obtain native-language human review for the contextual NBS source src-0049 before a public pilot.
- [x] Adopt a living-evidence protocol with evidence vintages, explicit revisit triggers, and lead-only treatment for anonymous social-media claims.
- [x] Adopt the one-primary-review, one-correction-pass convergence rule; backlog P2/P3 findings when no P0/P1 blocker remains.
- [ ] Triage Anthropic's 2026-08-27 Model Hardware Standard preview into source staging as C2/C3, pathway-integration, and assurance evidence; do not automatically recode S1-S5.

## Next

- [x] Verify and promote first reviewed URL/DOI-backed source rows into `data/sources/source_register.csv`. See issue #6.
- [x] Spot-check Issue #6 source-promotion PR rows before merge. See `reports/source-promotion-30.md`.
- [ ] Review indicators and merge approved rows into `data/indicators/indicator_catalog.csv`. See issue #4 and later data work.
- [x] Populate V0 claim ledger before public launch copy. See issue #7.
- [ ] Review staged visual JSON against canonical sources before treating visual states as publishable evidence. See issue #9.
- [ ] Replace source placeholders in V0 content with reviewed source IDs after canonical source promotion. See issue #10.
- [ ] Define a country-level indicator value schema before generating non-placeholder country profiles.
- [ ] Add reviewed source rows before publishing any country or sector values. See issue #6.
- [ ] Add page-level tests once the V0 data schema stabilizes.
- [ ] Run final adversarial launch review. See issue #11.

## Later

- [ ] Create V0 country profile schema.
- [ ] Create V0 sector module schema.
- [ ] Add tests once data transformation scripts exist.
- [ ] Add source-driven charts only after reviewed indicators exist.
- [ ] Narrow the dynamic filesystem trace through `next.config.ts` / `lib/registers.ts` so Turbopack no longer warns that the whole project may be included in the NFT list.

## WP1 — Design grammar refit

- [x] Create `design/system-v2` from merged Figure 1 main.
- [x] Replace public color and typography tokens with design system v2.
- [x] Refit `EvidenceChip` to eight evidence bases with an orthogonal review gate.
- [x] Refit `FigureShell` and add `AnnotationLayer` plus PNG/SVG export actions.
- [x] Restyle Figure 1 as four source-specific panels with a context-only China panel.
- [x] Add and integrate the design-reference placeholder-value validator.
- [x] Remove gradients, shadows, emoji, and ambient entrance animation from app code.
- [x] Record chart grammar and integrity checks in `docs/DESIGN_QA.md`.
- [x] Capture and inspect 1440px and 390px screenshots of Figure 1.
- [x] Open draft PR #23 after screenshot acceptance is complete.

## WP1.5 — Structural Profiles method gate

- [x] Review S1-S5 directionality and isolate the opposite-direction legacy `conversion drag` field.
- [x] Accept the non-aggregation rule for correlated S2/S3/S4 dimensions.
- [x] Review all sixteen draft sector bands; amend cybersecurity to Band 2 and materials science to Band 4.
- [x] Freeze amended software, manufacturing, and magnetic-confinement fusion stage lists before coding.
- [x] Accept and tighten model-provenance, independent-review, and disagreement rules.
- [x] Review and amend the three signposts; record reviewer probabilities without activating them as owner forecasts.
- [x] Confirm the anchor-only governance overlay and add functional-assurance provenance fields.
- [x] Confirm eight coupling edges, equal widths, and separate categorical magnitude from magnitude confidence.
- [x] Confirm the four-scenario premise-audit ledger with a six-assumption cap.
- [x] Harmonize evidence basis, public review status, and separate coding status.
- [x] Bank the canonical method, gate review, intellectual lineage, third-party data policy, license register, and verified related-work register.
- [x] Obtain Jinhua's provisional probability judgment for the three method signposts; keep them pre-activation until measurement specifications are frozen.
- [x] Add the authoritative-document manifest and mark conflicting earlier Fable/Spectrum/package documents as historical proposals.
- [x] Clarify S1, S3, qualitative band logic, ordered-band semantics, and public display boundaries.
- [x] Add the stage taxonomy and separate coder-submission schema; preserve disagreement by S-dimension.
- [x] Add actor/subnational country scope, key governance to `profile_id`, and freeze the three initial anchor pathways.
- [x] Record MHS routing and close the final bounded WP1.5 synchronization without starting WP2.
- [ ] Verify the six staged or underspecified lineage leads before moving any into the canonical related-work register.

## WP2 — Three-anchor Structural Profiles pilot

- [ ] Update the WP2 prompt for stable profile IDs, parent stages, pathway/application/lifecycle scope, explicit pathway variants, and ex ante C8 commercialization conditions.
- [x] Create the blank pilot taxonomy and owner-reviewable worksheet package that the original WP2 prompt incorrectly assumes already exists; keep Fable and blind templates separate and value-free.
- [x] Add `coding_as_of`, `last_reviewed`, and `revisit_triggers` to the blank WP2 worksheet templates, schemas, and validators; keep all freshness values unpopulated until coding begins.
- [x] Create blank country-modifier and governance templates; defer C1-C8 and governance population to a limited evidence-backed WP2 mini-pilot.
- [x] Freeze judgment-free stage descriptions, owner-approved primary V1 lifecycle contexts, shared 0/2/4 coding guidance, blind-review provenance, and the 155-comparison reconciliation contract for the coding handoff.
- [x] Validate the separate Claude Code / Claude Opus 5 seed and Codex / GPT-5.6 extra-high independent submissions; pin their corrected heads, preserve immutable normalized copies, and generate the 155-row reconciliation audit, owner-only exception package, and 18-profile fusion queue.
- [x] Complete the delegated 23-row owner-exception review, adopt every entered disposition and rationale, clarify the bounded S5 convention, and record `clarify_S5_then_targeted_S5_adjudication` without pre-approving canonical rows.
- [x] Inventory, verify, and bank relevant evidence from the internal Fusion Test pack; retain provisional candidate IDs and defer canonical IDs to source-register review. See `research/fusion-evidence/` and issue #35.
- [x] Complete the bounded issue #35 P1 correction pass: fix the PRC final-law locator, resolve the HEAT-ML/ITER/NSTX-U locators, add targeted IFMIF-DONES materials evidence, correct licensing S2/S4 support, and type legal status precisely without reopening S1-S5.
- [x] Complete issue #37 source-record promotion after merged PR #36: 44 staged records reviewed and promoted with stable IDs; zero new deferrals; two excluded candidates remain out. Add the decision ledger, promotion note, and source-only integrity guards without approving claims/profiles.
- [x] Verify issue #37 source-promotion PR #38 merged before fusion domain review, including exact head `3c8987175f6975347cc01a768c21d3386ff27cd6` in main (merge `a85267ce3a0c6ec598554e45b9bc4a82a74f9e95`).
- [ ] Preserve native-language/specialist quotation and translated-wording blocks; refresh the STEP living page successfully before public/load-bearing target use (promotion-time TLS certificate failure).
- [x] Complete issue #39's AI-assisted technical/domain review of all 18 frozen fusion profiles and 90 separate S cells using the reviewed canonical evidence; record `model_domain_synthesis`, preserve all nine empirical gaps, and produce the five review outputs plus validators/tests. No S implementation, human expert sign-off, canonical approval or WP2 work.
- [x] Complete issue #39's one substantive PM review and bounded correction pass: accept 88 recommendations unchanged, correct construction and tritium/fuel-cycle S2, retain nine gaps, and update the 28 owner exceptions without reopening M1.5.
- [x] Add `docs/PROJECT_STATE.md` as a derived execution checkpoint and synchronize the roadmap, PM status, agent brief, and README pointer without changing the authority order or frozen method.
- [ ] Pursue the 19 exact named-specialist questions through six coordinated outreach packages. They block approved/canonical and unqualified public use, while `EXPERT-CODED · DRAFT` public-pilot rows, private use, and staged WP2 construction remain permitted with all method caveats visible. Scope six technical-variant cells and two licensing-jurisdiction cells without changing shared S values by country.
- [ ] Preserve and revisit the nine load-bearing fusion empirical gaps; model recommendations do not supply missing qualification, fuel-cycle, blanket, commissioning, reliability, licensing or grid outcomes.
- [x] Complete targeted S5 adjudication for exactly 19 affected rows using the clarified boundary convention, the seven owner-routed S5 decisions, and the preserved 12-row audit trail: 12 provisional points, six preserved ranges, and one preserved disagreement; do not reopen S1-S4.
- [x] Define the human/domain-review plan by retaining six fusion packages and adding one software and one manufacturing package; all eight block canonical approval, not private use, staged WP2, or visibly labelled draft display.
- [ ] Create the profile CSV schemas from `docs/METHOD_PROFILES.md` after the method-gate branch is reviewed and merged.
- [ ] Obtain at least one independent coding or named expert review before any pilot row becomes approved/canonical.
- [ ] Implement and wire the Structural Profiles validators described in the canonical method.

## WP3–WP5 prompt corrections

- [ ] Revise WP3 sector hover behavior to show stage distributions or ranges, never a synthetic whole-sector S profile.
- [ ] Keep signposts in `designing` or equivalent pre-activation status until their measurement contracts are complete.
- [ ] Run the fusion evidence commission as source inventory and structured extraction first, followed by verification and only then synthesis.
- [ ] Add economic-regime, distribution, adaptation, and topology-change assumptions to WP5 premise auditing.
- [ ] Limit WP5 v1 to six shared premise dimensions across the four anchor scenarios.
- [ ] Evaluate `citrini_2028_gic` as a staged stress test and seek counter-scenarios; do not treat it as a finding or fifth anchor by default.
- [ ] Add dated premise and coupling reviews plus event-triggered refresh rules to the revised WP3–WP5 prompts.
- [ ] Defer automated source monitoring and any public freshness dashboard until after the three-anchor pilot identifies load-bearing sources.

## First reader edition — 2026-09-06

- [x] Verify merged PR #42 and its adjudication/checkpoint on current main; create `release/first-reader-edition`.
- [x] Adopt finite release scope; separate this edition from completion of all country/sector/expert/forecast work.
- [x] Build 31 staged profiles, 62 original review rows and 155 linked dispositions; carry only 12 historical S5 selections and keep all other selections null.
- [x] Amend model-assessment display wording and nullable schema without altering historical raw codings or S definitions.
- [x] Build continuous four-figure study, shared paper/print view, finite evidence access and draft contribution statement.
- [x] Preserve legacy scatter and unfinished routes in the public archive; correct NBS unplotted presentation without modifying observations.
- [x] Stage the finite QJE/METR source set and three exact operational/fusion uses with caveats, tool vintage, quality, uncertainty, reuse and actual review state.
- [x] Separate historical snapshot integrity, current runtime/provenance/publication checks and PR scope; retain original expected hashes.
- [x] Write author explanation and proposed comprehension tasks; do not invent human feedback.
- [x] Complete local browser/security/build verification, with 12 browser checks and zero known lockfile vulnerabilities; record results and real limitations.
- [x] Open draft PR #43; verify hosted CI passes, and check the existing automatic Vercel preview redirects unauthenticated requests to sign-in.
- [ ] Jinhua reads QJE Table II/design, METR original plus February update, and TCV task-to-plant boundary; edits the plain Markdown author brief passages and makes the byline/publication decision.
- [ ] Obtain five actual outside-reader attempts once recipients/channels are supplied; record hesitation rather than simulated reactions.
- [ ] Choose root code and original-content/data terms; do not call an unlicensed repository open source.

Earlier broad profile-UI/country/expert tasks remain backlog work, not hidden
release dependencies. Human review of restricted translated wording and any
publisher-figure/raw-dataset reuse still blocks those specific uses.

## Draft PR #43 integrated revision — 2026-09-06

- [x] Resolve head at start: unchanged from reviewed `1dee9c186972d06b1e75ff92bb8ee192a9650d68`; preserve existing branch/PR.
- [x] Add one production-aware build pipeline and negative/positive synthetic publication tests; keep real approvals pending.
- [x] Explain the access-versus-upgrade boundary, mechanisms/alternatives and contribution in the visible reading path.
- [x] Verify support-case geography; add actor map, separate normalized operational comparisons and original TCV loop.
- [x] Add optional incremental project overhead with correct shorter/unchanged/longer wording; keep capacity independent, binding station marked and scale fixed.
- [x] Reread the finite QJE/METR/TCV passages; correct locators and TCV article-level permissions; retain staged exact uses.
- [x] Provide editable Markdown author paragraphs and three understanding-focused reader tasks; no new generalized review requirement.
- [ ] Owner reads/edits headline uses and author copy, confirms byline and decides publication; separate from model verification.
- [ ] Optional future evidence lead: a within-workflow comparison of model versions would address the upgrade question more directly. Do not start it in this revision.

## Full-V1 Batch A — 9 September 2026

- [x] Verify PR #43 exact head and isolate `product/full-v1`; preserve main and the original release branch.
- [x] Inventory existing research and use three actual bounded read-only lanes with one integrator.
- [x] Integrate four substantive pathway arguments, rivals, source-backed exhibit data, mechanisms and signposts.
- [x] Implement bounded compute and material/delivery workbenches plus science constraints, three-valued alternatives and traced scenario outcomes.
- [x] Preserve exact source/coding/approval history; add versioned records, fixtures and explain-it-back material.
- [x] Validate executable examples, countercases and historical preservation; record validation in the handoff.
- [ ] Batch B: connect the five product modes, selected actor/case/model state, four event trajectories, sharing and accessible/print/browser journeys using these foundations.
- [ ] Consequential evidence: matched achieved serving workload; qualified robot task/intensity; accepted alternative fusion assurance; repeatable research effects; distribution/entry/public-service outcomes. Missing values remain visible; no blanket source-promotion gate before interface work.
- [ ] At Batch B’s authorized conclusion, prepare one replacement draft PR against main; no duplicate partial PR from Batch A.


## AI Conversion Model continuation — 22 September 2026

- [x] Preserve main, draft PR43, existing unpushed work and immutable v1 inputs/runs.
- [x] Make before-edit local review bundle and audit assumption-to-output behavior.
- [x] Implement task passage, conditional receiving review, fixed-duration queues,
  shared allocation, conditional alternate route, source/receiver bounds and access.
- [x] Add matched experiments, evidence-anchored/country-linked case scope and
  reproducible within-benchmark check; retain external-validation limitations.
- [x] Connect five-mode workspace to the Python engine with local-only execution.
- [ ] Author and specialist review of task transfer, specimen admissibility and
  auxiliary-drive application; no approval is inferred from implementation/tests.
- [ ] Identify representative national cohorts/weights before any national total.
- [ ] Complete empirical production validation and full economic closure before
  profit, reinvestment or household-benefit claims.
- [ ] Address exact remaining items in reports/conversion-v2/CONTINUATION.md.

- [x] Finish the substantive review/correction, desktop/mobile and export tests,
  preserve original v1 screenshots, verify an extracted review ZIP, and record
  exact continuation with material missing mechanisms and national coverage.

## 2026-10-15 — ACM flagship V1

- [x] Continue in isolated descendant of `82ef42d`; preserve main, PR #43 and legacy engines/registers.
- [x] Five-domain deterministic quarterly TS/Python model with common sector units, coupled pipeline, separate grid/fusion, qualification delay/failure and symmetry invariants.
- [x] Root/model narrative workspace, four plots, six primary controls, advanced settings, pinned baseline, share/export/restore and inspectable programme model.
- [x] Keep adoption source corrections and NBS restriction; label national inputs as assumptions.
- [x] Document mean-residence pipeline limitation, exogenous paths, task-velocity interpretation and Benjamin Jones reference.
- [ ] Future structural variant: age-structured project cohorts if a hard minimum qualification time per project is required.
- [ ] Future empirical work: calibrate national initial stocks, investment and integration before treating crossover dates as forecasts.
- [x] Verify full TS/Python mirror, legacy Python, desktop/mobile browser and accessibility checks, preview/publication gates, and protected-file integrity; save screenshots and local review report.
- [x] Fresh visual review and one correction batch: mobile final tick, advanced-settings discoverability and chapter-reading link; final verdict pass.
- [ ] P2: enlarge secondary mobile stage labels in a future responsive legibility pass.
