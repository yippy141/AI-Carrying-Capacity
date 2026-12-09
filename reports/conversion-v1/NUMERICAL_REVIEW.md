# Read-only numerical review — 19 September 2026

Scope: engine.py, adapters.py, run_conversion.py, test_engine.py, conversion-v1 inputs and generated model interpretation. No repository edits. This is AI-assisted code/model review, not human specialist approval. Reviewed the initial 22-test kernel before the integrator's correction pass.

Result: a genuinely integrated conditional model, with three pathways consuming common actor resources, exact exponential retirement, queues, shared prospective irradiation capacity, explicit modeled labor transfer, deterministic export/reproduction and no country-specific kernel coefficients. No duplicated AFM feedback: capability is exogenous and coupled mode fails closed. The default country differences derive from stated opening stock assumptions. The numerical result is scenario-only except fixed reference throughput; historical METR observations are not extrapolated.

## Correction requests

1. **P1 — supplier input validation permits negative physical stocks and services.** `validate()` does not validate either supplier capacity. Setting `irradiation_capacity_shares=-1` returns status=succeeded and exposure falls to -3.5 FPY. Setting `capacity_system_equivalents=-1` with the existing substitution shock returns a service allocation of -1.0. Require finite numeric nonnegative capacities; reject booleans. Add corresponding regression tests. While touching this boundary, validate finite start/end/shock/milestone times, allocation_actor membership and actual boolean rolling_acceptance. These are contract checks, not new model scope.

2. **P1 — a valid changed science target can delete accumulated evidence and create negative power use.** `change(x,'exposure_required',.1,'all',2035)` currently succeeds. Exposure goes from 1.30725 at 2035 to .1 at 2035.25, and science power is -34.492857 MW. `min(target-exposure, rate*dt)` allows negative gain. Freeze exposure_required/analysis_work/analysis_floor per single campaign after initialization (the smallest defensible correction); additionally clamp remaining exposure and its increment nonnegative. If future requirements are intentionally mutable, their versioned campaign/acceptance semantics must be explicit; do not silently requalify an already accepted campaign.

3. **P1 — rolling analysis uses future information within its interval.** The rolling run does five effective engineer-years in [2035.5,2035.75] even though opening exposure is 1.48225 FPY, below its 1.5-FPY eligibility threshold. Eligibility uses exposure after the interval's dose increment and grants a whole interval's labor. Use exposure at interval start, or explicitly prorate only after threshold crossing. Check this with a regression asserting no analysis before eligible opening exposure. The existing conservative exposure completion and post-exposure floor chronology should be preserved.

## Nonblocking implementation limits to state

- `domestic_development_uplift` is registered but unused and held fixed at 1. Reject non-1 values until this route is implemented; do not expose it as an effective slider. Released-weight rights/domestic successor development remain held fixed or unresolved.
- Scientific output means accepted under stipulated access/assay/acceptance rules. Real spectrum/specimen admissibility, PIE validation and legal acceptance remain unestimated. Dates such as 2038 are modeled conditional milestone dates, not predicted scientific approvals.
- The science comparison is one specimen campaign per actor; cumulative science is FPY exposure, not a count of accepted campaigns. The distinct unit is already in differences; UI must preserve it.
- This is a scenario grid, not a joint statistical uncertainty distribution. Formal fitting/holdout checks are unavailable for the all-provisional operator conversion parameters. Benchmark replication checks a reference arithmetic case, not external validity for a national economy.
- Initial-state rows and quarterly interval-average flow rows differ semantically. Chart labels/documentation should make this clear; the first snapshot should not be interpreted as a completed annual output.
- Root non-object JSON should be rejected as a failed schema input; `safe_simulate([])` currently can escape via its exception handler's `.get`. This is defensive importer robustness rather than an observed generated-run defect.

## Independently verified tests and outcomes

`python3 -m unittest scripts.conversion.test_engine -v`: all 22 tests pass (0.326s), including stock/flow ledgers, no double spending, no pre-intervention effects, exact reproduction/tamper rejection, reference throughput, timestep checks and equal actors. The three P1 reproductions above are missing from that suite.

Default 2040 outputs: US archetype 1,837,674.578 vs China archetype 1,814,783.083 reference output tokens/s; both 192,000 useful handling cell-hours/year. Compute sustained threshold begins 2031 vs 2031.25 (confirmed one year later). Both scientific milestones are censored at 2040. Nothing here estimates a national capability total or favored country trajectory.

China +budget ($36m/year from 2030) changes final compute to 2,563,883 and reverses the output lead. +engineers, stalling capability and rapid capability leave default compute unchanged because those inputs are nonbinding. China 5 MW reduces compute to 1,575,422 and useful handling to 96,000 hours/year; 20 MW leaves compute unchanged and raises useful handling to its 300,000-hour demand ceiling. Two prospective irradiation shares or earlier Chinese science commissioning produce modeled scientific completion in 2038 under fixed rules. These findings use chosen assumptions; they are demonstrations of binding constraints, not discovered country advantages.

Service substitution improves throughput during the specified interruption but purchases less owned capital, leaving lower final compute (1,575,678) than disruption alone (1,601,125); this is a derived stock/service tradeoff worth retaining rather than tuning away.

No broader redesign, additional research commission or new optimization model is required for the correction pass. After the three P1 fixes, rerun their regressions, current suite and generated drift check; verify only fixes rather than reopen scope.
