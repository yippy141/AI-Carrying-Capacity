# AI Conversion Model — v2.0 Specification

**Release:** 9 December 2026 (`acm-v2.0.0`) · **Evidence cutoff:** 8 December 2026  
**Code:** `lib/acm-v2/engine.ts` (client-side TypeScript) & `scripts/acm_v2_engine.py` (independent Python mirror)  
**Parameters:** `lib/acm-v2/parameters.json` · **Sources:** `lib/acm-v2/sources.ts`

## What changed from October ACM v1 (`e08e54a`)

| Flaw in v1 | Fix in v2 |
|---|---|
| `Math.min(1, (compute / requirement)^0.35)` discarded surplus US compute in 33 of 41 quarters (100× starting US compute added only +0.06% to 2035 software). | Removed the `min(1, ...)` clamp. Compute enters both endogenous R&D effort ($C_{\text{rd}}^\alpha L^{1-\alpha}$) and parallel domain inference ($C_{\text{dom}}^{0.22}$). Verified by strict monotonicity tests. |
| Opening ratio was hard-coded at US `1.0` vs CN `0.55` (`1.82×`). | Parameterized with CTS's 4 December 2026 B300-equivalent hierarchy: `73×` allied fabrication (`33×` designer, `44×` bandwidth), `11×` installed (`5.6×` bandwidth; Epoch cross-check `7.6×`), `8.1×` company use, plus an explicit 4-factor **State Command** layer (`jurisdiction × stack × utilization × legal/contractual re-taskability`). |
| `grid_energy` and `fusion_materials` shared copy-pasted identical `alpha = 0.25, sigma = 0.32` (capping even infinite AI at `1.145×` physical inputs). | Distinct sector parameters across all 5 domains + selectable **3 structural rivals** (`bottleneck_ces`, `broad_automation` GATE-inspired, and `cohort_queue`). |
| Exogenous `frontierAt()` prevented modeling pacing or compute reallocation. | Endogenous frontier capability growth fed by a conserved 5-bucket **Compute Allocation** (`capabilities_rd`, `science_rd`, `industrial_inference`, `strategic_cyber`, `safety_idle`) plus a 1-click **VCAD 20% Cap** adapted from Larsen & Dean (`pacing-ai.com`, Nov 2026). |
| Empty opening pipeline and mean-residence `P/D` let projects partially commission in quarter 1. | Nonzero steady-state opening WIP across all modes, plus an exact quarterly age-bucketed `cohort_queue` rival enforcing minimum residence durations. |
| Asymmetric nationality logic (`US.coDesign = 0`). | Symmetric `ActorConfig` schema; swapping US and CN configs swaps outputs identically (`< 1e-10`). |
| Single deterministic curves labeled "binding stage" by longest serial duration. | Seeded Monte Carlo `P10–P90` uncertainty bands, 10-parameter **Tornado sensitivity** sweeps, and **finite-difference `+10%` shadow-price bottleneck elasticities**. |
| Shared `#run=` link dropped active chart tab, domain, actor, and quarter. | Full URL query-parameter serialization (`?v=2&preset=...&view=...&domain=...&actor=...&y=...`). |

## Core Equations

1. **Energized & Usable Compute (million B300e):**
   - Remote-access cutoff: for actors carrying `remoteCutoffDrop > 0`, post-2027 Q1 (`year >= 2027.25`, reflecting the BIS §744.24 window expiring 17 Feb 2027) multiplies chip stock by `(1 - remoteCutoffDrop)`.
   - Power-chip envelope: when `C <= P`, `E = C`; when `C > P`, `E = P * (C / P)^0.16` (reflecting higher FLOPS-per-watt inside tight grid envelopes without claiming free power).
   - `usable = E * utilization(t) * stackEfficiency * (1 + 0.12 * ln(1 + softGain))`.
2. **Endogenous Frontier Capability:**
   - `effortFlow = (rdCompute / 4.2)^alpha_rd * (humanLabor * (1 + feedback * (ownCap^0.48 - 1)))^(1 - alpha_rd)`.
   - `d(ln A_own) = baseAlgoGrowth * effortFlow^(1 - phi) * dt`.
   - Delayed cross-actor spillover: `accessibleRaw = max(ownCap, 1 + (otherOwnCap(t - lag) - 1) * spilloverShare)`.
   - Dual-use compliance disruption (modeled after June 2026 Fable 5 18-day suspension): damped by `safety_idle` allocation.
3. **Domain Output & 6-Part Delivery Time:**
   - `T_delivery = T_cognitive + T_tooling + T_materials + T_verification + T_regulatory + T_deployment`.
   - Each domain runs a CES velocity aggregator (falling back smoothly to Cobb-Douglas near `sigma = 1`) paired with steady-state WIP or hard `cohort_queue` commissioning.
4. **National Accounts Separation:**
   - Expenditure-side `I` net of imported compute (`netCapexPp = grossCapexPp * (1 - importShare)`) is reported strictly separately from production-side `annualTfpPp`.
