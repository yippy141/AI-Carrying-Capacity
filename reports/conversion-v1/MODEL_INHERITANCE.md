# FINF read-only lane 1: model boundaries and implementable contracts

Checked 2026-09-19. Research returned to integrator; no repository edits, source promotion, historical recoding, or author approval. Existing Batch A inspected in `.worktrees/product-full-v1/research/strategic-futures/full-v1/v1` and `reports/full-v1/RESEARCH_SYNTHESIS.md`; the requested `research/full-v1` directory does not exist.

## Decisive recommendation

Build FINF's conditional conversion kernel independently. Accept optional versioned external upstream paths, with complete run/sample identity. Do not embed a second research-uplift loop on top of AFM output. Use one accounting ledger for power, qualified integration hours, procurement budget and competing uses. Physical commissioning and accepted evidence are events after resource-consuming stages. Country labels describe actors and must never choose equations. Independently specified slow/stalling, intermediate and rapid paths remain essential because a model-led product must not depend on accepting AFM assumptions.

The Batch A empirical observations and source locators are useful. Its independent memory-fit, magnet-delivery and irradiation arithmetic are mechanism/unit checks, not a comparative time-evolution engine. The integration should carry these boundaries forward while replacing independent resource accounts with shared allocations.

## Verified boundaries and versions

### AFM

Source checkout: `/tmp/finf-aifm-public`, commit `1c40ecdb246c25980515441a66571931c5604e11`, initial public release 2026-09-09. [Pinned guide](https://github.com/AI-Futures-Project/aifm-public/blob/1c40ecdb246c25980515441a66571931c5604e11/progress_model/README.md).

AFM integrates log10 cumulative effective training compute (OOM) and software research stock (effort-years). Exogenous series supply human coding labor, inference, experiment and frontier-training capacity. Automation, coding CES/parallel penalties, research taste and experiment/coding CES generate research effort, which improves software efficiency. Reported horizons, ECI and revenue are transformations of progress, not independent mechanisms. Calibration reconstructs historical uplift, rescales the software exponent and makes one correction pass; rebasing does not guarantee all final dynamics reproduce elicited anchors. Resource budgets remain exogenous. Distinguish realized resource-varying multipliers from `*_ref_present_day` fixed-resource multipliers. `etsp_rates` is not the growth rate of accumulated progress.

Its equations are:

```
SE = r_software * log10(RS/RS0)
EC_rate_log10 = TC_rate_log10(t) + SE
 d(logE)/dt = 10**(EC_rate_log10-logE)/ln(10)
 dRS/dt = research_effort(t,logE,RS)
```

This is the model's research feedback, not a national production function. [Pinned implementation guide](https://github.com/AI-Futures-Project/aifm-public/blob/1c40ecdb246c25980515441a66571931c5604e11/progress_model/README.md).

Rate/stock trap: `training_H100e` denotes active equivalent training capacity; converting completed-run FLOP directly by FLOP/H100e-year yields chip-years, not that capacity. The repository explicitly warns that frontend progress rebasing and backend accumulated effective compute have different conventions. Preserve native metrics and units. [Pinned input provenance](https://github.com/AI-Futures-Project/aifm-public/blob/1c40ecdb246c25980515441a66571931c5604e11/docs/input-series-provenance.md).

### Exact requested preset remains distinct

Requested URL: https://www.aifuturesmodel.com/p?v=2&base=daniel-08-16-26&acam=time-horizon

The web reader could not evaluate this dynamic URL. Current repository preset `daniel-08-16-26` exists, but its default anchor is `uplift-solved`; the requested URL overrides that with `time-horizon`. Inspected frozen values:

| Field | Raw value | Meaning |
|---|---:|---|
| `present_horizon` | 186 | minutes, p80 horizon convention |
| `horizon_reference_date` | 2026.269178 | decimal year |
| `present_doubling_time` | 0.3328402169209725 | years |
| `ac_time_horizon_minutes` | 5.079181246047625 | UI log10(minutes), hence 120,000 minutes |
| `doubling_difficulty_growth_factor` | 0.92 | dimensionless assumption |
| `present_day` | 2026.578082 | decimal year |
| `serial_uplift_at_reference_date` | 2.0 | elicited multiplier |
| `excess_uplift_doubling_time` | 5.0 | months; role depends on anchor mode |

These are Daniel's source-provided subjective parameters, not Jinhua's beliefs or measured task performance. Current code at the September commit is not established as the August execution version. [Pinned preset](https://github.com/AI-Futures-Project/aifm-public/blob/1c40ecdb246c25980515441a66571931c5604e11/constants/parameters.ts#L404).

The archived `daniel-08-16-26/metadata.json` reports `modelVersion:null`, export `2026-08-10T20:06:18.623067`, 10,000 samples, seed 20260810 and source run `20260810_192534`. Therefore it cannot pin the older engine. The archived time-horizon AC summary has 2,526 component rollouts, 2,520 achieved, six not achieved, zero failed; p10/p50/p90 are 2027.0526/2028.0780/2031.4429. This is a component's milestone distribution, NOT a path at median parameters, NOT a full joint trajectory, and NOT an all-things-considered forecast. It should not feed FINF as if it were a coherent time series. [Metadata](https://github.com/AI-Futures-Project/aifm-public/blob/1c40ecdb246c25980515441a66571931c5604e11/app/forecast/data/simulations/daniel-08-16-26/metadata.json), [summary data](https://github.com/AI-Futures-Project/aifm-public/blob/1c40ecdb246c25980515441a66571931c5604e11/app/forecast/data/simulations/daniel-08-16-26/milestone_pdfs_mode_breakout_statistics.csv).

The August update says forecasts are conditional on progressing as fast as technically feasible and distinguishes author adjustments from model outputs. It explains the different anchoring methods and retraining friction. Use it to interpret source judgments, not as an independent empirical parameter estimate. [Originating August update](https://blog.aifutures.org/p/q25-2026-timelines-update-uplift).

### GATE

Verified paper: arXiv:2503.04941v2, 12 March 2025. Its states include labor (workers), capital (real USD), hardware capacity (FLOP/year), hardware/software efficiency, cumulative largest-training-run effective FLOP and effective compute capacity. Capital depreciates; investment raises stocks after adjustment costs; R&D changes efficiency. CES tasks combine human and AI labor, and a consumption-maximizing representative planner allocates output among consumption and compute, R&D and conventional investment. Automation and output feed further investment; do not multiply its output by AFM uplift and call that a combined forecast. Defaults/ranges are calibration choices. Outputs include production, consumption, investment and automation. Exogenous broader TFP and population growth, static task space, polar labor-reallocation cases and missing market structure constrain interpretation. It already models compute/economic feedback and bottlenecks; FINF's prospective extension is actor-specific access, qualification and operational evidence. [Paper, §§3–5 and 8](https://arxiv.org/html/2503.04941v2).

Official documentation explicitly says default outputs are conditional exercises rather than Epoch forecasts, warns of optimization failures, and excludes task-specific robotics constraints. No matching current public GATE code repository/commit or code license was verified in this bounded search. `epoch-research/ftm` is a separate Full Takeoff Model and must not be silently relabeled GATE. [Official docs](https://epoch.ai/gate/docs).

### ECI and METR

ECI fits a logistic relation between a model's latent capability and benchmark difficulty/slope; current scale pins Claude 3.5 Sonnet=130 and GPT-5=150. The scale is arbitrary, so 150/130 is not a productivity ratio. Current methodology reports 90% bootstrap intervals and 500 resamples. A task probability needs that task's fitted difficulty/slope, with transfer error outside the benchmarks. [Methodology](https://epoch.ai/data/eci-documentation/methodology).

METR TH1.1 measures human-expert task duration at selected fitted success probability, primarily on software/ML/cyber tasks. It is neither autonomous runtime nor a universal work-hour exchange rate. Measurements above 16 hours are unreliable with the present task suite; domain transfer and contextual work remain open. Website static prose says updated 8 May 2026, but the live YAML should be hashed rather than assigned that prose's date automatically. The site's GPT-5 prose example differs from current YAML; prefer exact versioned raw records without silently reconciling vintages. [Method](https://metr.org/time-horizons/).

## Legitimate import/export example

Primary raw file downloaded intact to `/tmp/finf-metr-benchmark-results-1-1.yaml` from https://metr.org/assets/benchmark_results_1_1.yaml (16,255 bytes).

SHA256: `aae31902b0519a4da73e16643915e5e8aca13cd3315c3aac893ce3d6dfe92ad9`

Dataset: `METR-Horizon-v1.1`; `long_tasks_version=799cc9c4b4483a93fc3445623a49ea1bd74fdeb2`. The following JSON is a legitimate historical fitted-measurement adapter record. Do not label it a future trajectory. Marginal confidence bounds are not joint trajectory samples.

```json
{
  "schema_version": "finf-upstream-1",
  "source_project": "METR",
  "source_model_version": "METR-Horizon-v1.1",
  "source_commit": "799cc9c4b4483a93fc3445623a49ea1bd74fdeb2",
  "source_commit_role": "long_tasks_version",
  "source_url": "https://metr.org/assets/benchmark_results_1_1.yaml",
  "retrieved_at": "2026-09-19",
  "raw_sha256": "aae31902b0519a4da73e16643915e5e8aca13cd3315c3aac893ce3d6dfe92ad9",
  "record_kind": "historical_fitted_measurement",
  "parameter_preset": null,
  "anchor_mode": null,
  "sample_id": null,
  "joint_sample_available": false,
  "time_coordinate": "model_release_date",
  "metric": "p50_horizon_length",
  "unit": "human_expert_minutes",
  "task_domain": "METR TH1.1 software/ML/cyber task suite",
  "interpolation": "none",
  "extrapolation": "forbidden",
  "observations": [
    {"model_id":"claude_3_5_sonnet_20240620_inspect","date":"2024-06-20","value":11.395377,"ci_low":5.489734,"ci_high":22.384214},
    {"model_id":"claude_3_5_sonnet_20241022_inspect","date":"2024-10-22","value":20.522872,"ci_low":10.144026,"ci_high":40.82028},
    {"model_id":"claude_3_7_sonnet_inspect","date":"2025-02-24","value":60.388937,"ci_low":33.006168,"ci_high":104.226017},
    {"model_id":"gpt_5_2025_08_07_inspect","date":"2025-08-07","value":203.012577,"ci_low":112.641357,"ci_high":405.551565}
  ],
  "transformation": "Select raw central estimate and bounds; no scaling, trend extrapolation or domain transfer",
  "author_approval": "not_adopted"
}
```

A round-trip test should export this JSON, reimport it, compare all metadata and numbers exactly, verify the raw hash, preserve nulls, and reject conversion to a 2026–2040 trajectory unless a separate, explicit scenario/transfer record is supplied. Preserve source scaffolds from the full YAML if importing other than this tiny exhibit.

For actual future AFM trajectories require: source commit AND input-data hash; preset plus URL overrides; source run ID and original sample ID; time unit and grid; per-field native unit and reference base; success/failure/censoring status; interpolation/extrapolation rules; conditionality; closure; source author; and transformation/transfer IDs. Group all fields by `(source_run_id,sample_id)` so different draws cannot be mixed. Export selected runs rather than a pointwise median assembled across samples. Model-proposed FINF paths must identify FINF as source and `provisional_assumption`, not AFM.

## Reuse and attribution

- AFM code license verified MIT, copyright 2026 AI Futures Project. Reuse requires retaining its notice. Prefer an adapter first; do not import the whole changing solver until parity is tested. [License](https://github.com/AI-Futures-Project/aifm-public/blob/1c40ecdb246c25980515441a66571931c5604e11/LICENSE).
- ECI fitting code verified MIT at HEAD `e937446cd8ac0e910ea578516b1cab2b00c06d25`, copyright 2025 Epoch AI. Preserve notice if reused. This is code licensing, not a blanket license for every benchmark. [License](https://github.com/epoch-research/eci-public/blob/e937446cd8ac0e910ea578516b1cab2b00c06d25/LICENSE).
- GATE paper is CC BY 4.0. Attribute any adapted equations; no matching code license verified.
- METR repository README refers to LICENSE, but the root listing inspected contains no LICENSE file. No code-reuse license verified; retain factual citation/data provenance and independently implement the adapter. Do not assume AFM's MIT license relicenses upstream METR data.

## Minimal kernel and serious alternative (FINF proposals, not source estimates)

For each actor and resource, maintain usable stock K, pending cohorts, inventory where meaningful, budget and trained integration capacity. Use exact retirement `K_next=K*exp(-delta*dt)+commissioned` with delta in year^-1. Cohorts advance only after time AND work requirements, plus accepted qualification. Orders consume money; installation consumes finite engineering hours; energy is allocated as MW with energy consumption MWh=MW*hours. Completed increments may contribute only in subsequent operational intervals. Sum every concurrent use before checking limits.

Task outputs use `q=min(demand, utilization*accepted_yield*min_j(allocated_j/requirement_j))` only for engineering processes with fixed requirements and matching output-rate units. Keep optional accepted substitute processes as different recipes, with availability, qualification time and switching cost. Science accumulates exposures/test completions in native units and returns dated milestones, not synthetic science output. An exposure target does not prove the regulator or customer accepts the material. Report missing acceptance separately.

A serious alternative is finite alternative-process substitution (a small linear resource-allocation problem), optionally with CES only for a clearly divisible labor/compute research sub-process. Alternative recipes can trade more maintenance/labor/energy for less scarce equipment after qualification; use the same ledger and demand target. Under fixed proportions, slack resources have zero local marginal effect and a binding resource has a kink. Alternative-process capacity can soften or move the kink. CES can produce positive output with severe shortages and should never replace physical impossibility constraints. Compare those observable implications, not just scenario labels. Neither form should force takeoff: cap task gains, let upstream progress stall and let investments fail or demand bind.

Priority mappings to vary independently: (1) measured software ability to real integration labor saving; (2) labor saving to accepted quality; (3) AI proposal speed to physical test campaign throughput; (4) access rights to sustained provider service; (5) software/weights transfer to local workload performance; (6) investment to commissioned stock; (7) substitutes' qualification time and yield; (8) output gains to prices/wages/public coverage. Until estimated, each remains a provisional FINF assumption or unresolved output.

## Error-revealing checks

1. Equal actors and permuted country labels must have identical results; no hard-coded national winner.
2. With zero new orders, stock follows the analytic survival solution; raising budget alone creates no immediate output.
3. All three technical pathways jointly respect shared MW, budget and integration-hour limits; allocation shares need not sum to one if there is idle capacity, but cannot exceed one.
4. Delayed intervention has no pre-event effect; post-shock substitution cannot arrive before its qualification lead time.
5. Doubling a slack physical resource has no local effect under the fixed-recipe baseline; deliberate substitution may change that result.
6. Zero operating capacity yields zero operational output despite free model access; missing parameters yield explicit missingness, not zero capability.
7. Sustained thresholds require every interval of the stated duration; failure to cross by 2040 stays right-censored.
8. Halving dt should converge stocks, integrals and milestone intervals; compare sampled series using consistent end/start-of-step semantics.
9. Import/export preserves native units, hashes and joint sample IDs; reject AFM ECI/progress mismatches and unpinned model versions for claimed replication.
10. Historical backchecks should test achieved workload throughput, commissioning dates and test-campaign progress against held-out records; robot stock or policy intent cannot validate accepted industrial output.

Next exact AFM continuation: obtain an archived engine commit for the August run, or explicitly run `daniel-08-16-26` with `ac_anchor_mode=time-horizon` at pinned September commit as a NEW evaluation. Export complete results and parameters from the same run, retain calibration diagnostics and compare against website behavior. Never label that new run as reproducing the old August forecast merely because the preset name matches.
