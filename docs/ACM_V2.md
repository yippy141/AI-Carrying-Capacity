# AI Conversion Model — v2.2 Specification

**Release:** 9 December 2026 (`acm-v2.2.0`) · **Evidence cutoff:** 8 December 2026  
**Code:** `lib/acm-v2/engine.ts` (client-side TypeScript) & `scripts/acm_v2_engine.py` (independent Python mirror)  
**Parameters:** `lib/acm-v2/parameters.json` · **Sources:** `lib/acm-v2/sources.ts`

## What changed in ACM v2.2.0 (pre-publication red-team fixes)

1. **Single-source `effectiveSigma()` & genuine `σ > 1` Broad Automation:** Fixed a `v2.1` mismatch where `ModelWorkbench.tsx` computed `Math.max(1.22, ...)` while `engine.ts` kept all five sectors below `1.0` under Broad Automation. Both engine and UI now read one shared formula (`1.0 + 0.95 * sigma_d * scale` clamped to `[1.12, 2.20]`), putting all five sectors strictly above `1.0` under Broad Automation and eliminating fixed-physical ceilings.
2. **Zero-drift public equations (`formatCoreEquationsText()`):** Moved all equation exponents (`powerGridExponent = 1.00`, `softUsableBonusCoeff = 0.10`, `rdToolCapabilityExponent = 0.48`, `rdForeignToolWeight = 0.65`, `inferenceScaleExponent = 0.20`, `domainComputeFloorRatio = 0.04`, `startsVelocityExponent = 0.72`) into `parameters.json` and rendered `/evidence#equations` directly from `PARAMS.globals` with an automated consistency test.
3. **Opening-stock neutrality (`Own 2026 Q4 = 100` default):** Defaulted all presets to `asymmetricOpeningLevels: false` so both US and China start indexed to `100` (own 2026 Q4 baseline) with zero invented opening capability rankings; stylized relative opening levels (`CN 68/96/112/78/66 vs US 100`) are now opt-in experimental controls.
4. **Linear grid power coupling & symmetric Monte Carlo:** Replaced `powerGridExponent = 1.45` with linear `1.00`, split CTS `interval80` sampling symmetrically across US and China, relabeled bands transparently as illustrative parameter sensitivity bands (not calibrated probability intervals), and removed the synthetic aggregate velocity lift from macro comparator tables.
5. **Editorial & citation upgrades:** Restructured `/` to lead with three concrete real-world cases before introducing model controls, added direct IFMIF-DONES & ORNL neutron-irradiation primary sources (50 external sources + 2 internal syntheses), separated permanent magnets from fusion materials in `/domains/science-materials`, added HSTS in `next.config.ts`, and added individual AI-assisted review banners to all staged review Markdown files.

## What changed in ACM v2.1.0 (following the Dec 9 multi-audit pass)

Following the initial `v2.0.0` release, independent code/equation audits, specialist domain reviews, and blind web red-team audits identified P0/P1 accounting, arithmetic, date-alignment, and citation defects. `v2.1.0` resolves all P0 and substantive P1 items:

| Audit finding in v2.0.0 | Fix in v2.1.0 |
|---|---|
| **Compute overspent across domains (159% US / 161% CN):** Multiple domains drew from overlapping buckets without splitting shares. | Added strictly conserved `domainBucketShare` weights summing to `1.0` inside each bucket (`industrial_inference` 62% industrial / 38% grid; `science_rd` 50% science / 50% biomed; `strategic_cyber` 100% software). Verified quarterly to `< 1e-11` across every preset. |
| **End-2026 compute data initialized in 2025 Q1:** Caused ~72% US / ~58% CN pre-anchor accumulation before the evidence date. | Anchored simulation directly at **`2026 Q4` (`2026.75 → 2040.75`, 57 quarters)** using CTS's verified end-2026 estimates while showing CTS's `2024 → 2025 → 2026` historical series explicitly in Figure 1. |
| **State-Command arithmetic mismatch & double-haircut:** Displayed China factors multiplied to `0.453M` (`10.82×`), not hardcoded `0.91M` (`5.4×`), and `engine.ts` applied utilization/stack efficiency a second time. | Computed Layer 04 directly from `computeStateCommandMetrics()` (`4.91M` vs `0.45M` = `10.8×`) with zero hardcoded totals; under `state_command`, `engine.ts` enters at effective throughput via `mobilizationFactor` (`legalReach × contractualRetask30d`) without double-counting utilization or stack factors. |
| **Allied chip fabrication (`73×`) treated as runnable US fleet:** Put allied production onto US power and allocation paths. | Marked `allied_mfg` `"runnable": false` (supply-evidence-only in Figure 1; removed from workbench fleet dropdown). |
| **Non-zero null counterfactual & heuristic TFP/capex outputs:** Disabling frontier growth/inference still gave positive `annualTfpPp` (+0.17 / +0.25 pp) and non-zero opening `deltaY`. | Frozen counterfactual now holds both frontier capability AND exact actor/domain opening inference productivity fixed (`deltaY === 0` and `aiVelocityGainPct === 0` in the null run). Replaced heuristic `annualTfpPp`/`netCapexPp` with counterfactual `aiVelocityGainPct` and grouped external macro tables (no shared axis across incompatible units). |
| **Soft power elasticity `(C/P)^0.16` & power-coupled chip sensitivity:** Raising chips auto-scaled power; chips could draw output without grid megawatts. | Replaced with strict physical **`E_dom = min(C_dom, P_cap)`**, grid-coupled `P_cap = P_0 * (GridStock/GridStock_0)^1.45 * exp(0.14 * x)` (explicit 14%/yr FLOPS/W efficiency gain), separate offshore cloud rentals, and isolated chip-only vs. power-only perturbations. |
| **Cohort WIP opening mismatch & non-default pipeline:** Rounded discrete cohort bins differed from continuous `flow × duration`, leaving non-zero drain residuals; `continuous_flow` was default. | Made **`cohort_queue`** the default physical mechanic with orthogonal `deliveryMode × substitutabilityRegime` switches. Opening WIP equals the exact sum of initial `Math.ceil(T_0/dt)` cohort bins (verified exact zero drain residual under zero starts). |
| **CES underflow near `sigma → 0`:** `cesVelocity(2, 4, 0.5, 1e-4)` returned `1.003` (below `min = 2`). | Rewrote `cesVelocity()` in scale-normalized log-space handling exact limits `0`, `1`, and `Infinity`; strictly verified `min(c,p) <= CES <= max(c,p)`. |
| **R&D verification missing, 0% R&D positive growth, nuclear/clinical floor leaks:** `rdB300e = 0` clamped to `0.02`; magnet bypass shortened nuclear irradiation (`2.40 → 1.73 yr`). | Added Amdahl verification bottleneck `L_eff = H / (v + (1-v)/S_ai)` with foreign open-weight tool weight (`0.65`), exact `0` R&D growth at `rdB300e === 0`, exposed `capHitYear` (`frontierCap = 1000`), and added `clockLocked: true` on nuclear irradiation (`2.40 yr`, non-bypassable) and clinical trials (`3.20 yr`). |
| **Misleading labels & hidden composite:** `powellShiftRatePerYr` hid a 5-domain composite; `leadQuarters2035` conflated catch-up lag with live lead duration; `"Shadow prices"` implied economic ROI; BIS cutoff paradox at `dependence = 0`. | Replaced `powellShiftRatePerYr` with per-domain `logRatioShiftPerYr`; replaced `leadQuarters2035` with `computeCatchUpAtYear()` (censored `null` when unreached); renamed `"Shadow prices"` → `"Input sensitivity"` (unpriced +10%); fixed `cutoffHaircut` to retain 100% at zero dependence; aligned BIS rule with CTS Appendix F (`15%` median / `28.6%` severe). |
| **Empirical & citation corrections + server-side API removal:** Corrected Figure 1 basis bars & CTS App. G `4.9×` BW ratio, Army 155 mm *capacity*, Niron *Sep 26, 2025* vs. Mar 2026, ITER *module #1 (6th installed)*, Rentosertib *18-patient 60 mg QD* arm, Epoch *R&D compute*, Fed *adjusted net exports of computers/peripherals/parts*, IFR Nov 2026 (`US 323 / CN 193`), and non-pooled grid pipelines. | Landed across `sources.ts`, `ComputeLayerChart.tsx`, `DomainCharts.tsx`, `StudyHome.tsx`, and domain dossiers; deleted legacy `app/api/conversion/route.ts` and replaced `/countries/[iso]` V0 placeholder with `US`/`CN` redirects and `404` for unknown codes. |

## Core Equations (`acm-v2.2.0`)

1. **Physical Power-Chip Envelope & Usable Compute (million B300e):**
   - Domestic firm power ceiling scales linearly with domestic energy-grid stock and explicit hardware efficiency: `P_cap(t) = openingPower * (GridStock(t) / GridStock_0)^1.00 * exp(0.14 * x)`.
   - `E_dom(t) = min(C_dom(t), P_cap(t))`, with `idleChipB300e = max(0, C_dom(t) - P_cap(t))`.
   - Offshore remote cloud `C_remote(t)` sits outside the domestic grid envelope; post-2027 Q1 (`year >= 2027.0`), BIS §744.24 reduces at-risk Chinese remote rentals (`15%` CTS Appendix F median, or `28.6%` severe toggle).
   - `usable(t) = (E_dom + C_remote) * util(t) * stackEfficiency * mobilizationFactor * (1 + 0.10 * ln(1 + softGain))`.
2. **Strict Compute Conservation:**
   - Every quarter, per actor: `sum_d(domainComputeB300e_d) + rdB300e + safetyB300e === usableB300e`.
3. **Verification-Limited Endogenous Frontier R&D:**
   - `A_tool = max(A_own, 1 + 0.65 * spillover * max(0, A_other(t - lag) - 1))`.
   - `S_ai = 1 + aiRdFeedback * (A_tool^0.48 - 1)`.
   - `L_eff = humanRdLabor / (v + (1 - v) / S_ai)` (bounded by `1/v` as `S_ai → ∞`).
   - If `rdB300e <= 0`, `effortFlow = 0` and own capability growth halts. Otherwise `effortFlow = (rdB300e / 4.2)^alpha_rd * L_eff^(1 - alpha_rd)` and `d(ln A_own) = 0.28 * effortFlow^(1 - 0.42) * dt` (capped at `frontierCap = 1000`, recording `capHitYear` if hit).
4. **Scale-Normalized Log-Space CES & Six-Stage Cohort Queue:**
   - `inf = max(0.04, domCompute / 1.8)^0.20` (`0.04` represents legacy/non-AI compute floor).
   - `sigma = clamp(sigma_d * scale, 0.18, 0.94)` under Weak-Link CES; `clamp(1.0 + 0.95 * sigma_d * scale, 1.12, 2.20)` under Broad Automation (`sigma > 1` in all 5 sectors).
   - `vel = CES(cog, phys; alpha, sigma)` strictly bounded in `[min(cog, phys), max(cog, phys)]` for all `sigma ∈ [0, ∞]`.
   - `Starts = annualCommissioning_d * vel^0.72`; `T_delivery = sum_j(T_j)` (minimum elapsed time fixed on nuclear irradiation `2.40 yr` and human clinical follow-up `3.20 yr`).
   - Under default `cohort_queue`, starts enter discrete quarter bin `step + ceil(T_delivery / dt)` and opening WIP equals the exact sum of initial bins (note: enforces per-vintage elapsed time without shared-facility congestion queues).
5. **Exact Matched Counterfactual (`ΔY`):**
   - Frozen counterfactual pins both frontier capability (`1.0`) and each actor/domain's exact opening `infFactor` from step 0 (`deltaY === 0.00` identically in the null experiment).
