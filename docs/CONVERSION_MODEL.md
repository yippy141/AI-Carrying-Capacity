# Conversion engine 1.0.0

Implementation/boundary document for EXEC-2026-09-19. This is not a new authority
manifest. Historical S/C definitions, codings, observations and approval states
are unchanged. The 18 September specification is proposed scope, not evidence.

## Question and scope

Given an external AI capability path, which **specified operator portfolios**
can sustain a common serving workload, operate qualified handling cells, or finish
one materials specimen campaign? What changes when investment, access, physical
commissioning or shared resources change? There is no country-total denominator,
national power score, equilibrium economy or welfare forecast here.

Two US/China-labelled hypothetical portfolios have identical parameters except
16 versus 8 opening compute systems. That difference is a stipulation, not an
observation. Location, ownership, jurisdiction, provider, customer and beneficiary
fields are distinct. An arbitrary label permutation leaves calculations unchanged.
The common reference configuration's actual lawful access in either geography is
unestimated. It is assumed for these private reference-task comparisons.

Source-backed anchor: MLPerf Inference v4.1 Llama2-70b-99 Server on DGX H100,
8 H100 SXM 80GB, FP8 weights/cache, four TP2 replicas, TensorRT10.2/CUDA12.4,
Open Orca task, 99%-of-reference ROUGE quality category, TTFT≤2s and TPOT≤0.2s.
The submitted result is 21,605.79 completed output tokens/s. It is a producer
benchmark, not a production service, autonomous task horizon or national metric.
Hardware/software/quality/latency metadata remain one joint configuration.
Deployment transfer is a separate provisional factor. Training and successor
training are not inferred from serving or released-weight access.

Industrial task: retrieve/position sheet metal on a welding fixture. The Figure/
BMW evidence supplies an actual task and reported runtime. Its >99% placement
and zero-intervention requirements are **targets**, not achieved quality data.
The model's qualified cell-hours assume a task-specific acceptance protocol;
actual hours satisfying it remain unmeasured. No conversion to parts, worker-hours
or material kg is made. Magnet intensity remains unestimated and is not selected
as a bottleneck simply because Batch A had a material calculator.

Science: a source design target of 50 dpa in 100 cm³ of initially RAFM/Eurofer97
specimens over three full-power years, followed by assumed examination and
acceptance. Operating DONES capacity is not asserted. One prospective shared
third-country service is a scenario input; user portfolios book fractional service
capacity after resource-constrained commissioning. Spectrum/admissibility/legal
access and real acceptance are unresolved. Output means **modeled accepted
specimen campaign under assumed rules**, never a fusion plant or electricity date.

## Common contract and accounting

The kernel uses quarterly steps over [2026,2040]. Parameters carry units, origin,
actor/task/time scope, range, transformation, source locator, author identity and
update trigger. `null` in an active parameter produces a failed run; it never
becomes zero. Known missing distribution transmission remains null and is unused.
Contract/preset assumptions are documented below and inside each saved input.

Money is a stipulated **constant-2026-USD discretionary capital/service budget**,
not estimated lifecycle cost. Wages, electricity prices, financing equilibrium,
full operating costs and asset price responses are outside the accounting.
Unspent allocation is reported, does not carry forward, and is not silently spent
on another pathway. Defaults per portfolio: $24m/year, 40 engineer-years/year,
10 MW of contracted power. Capital shares are .45/.25/.30, engineering shares
.40/.35/.25 and power shares .25/.15/.60 for compute/industry/science. These are
model-proposed policy allocations, not observed political preferences. The MW
budget is an assumed simultaneous procurement envelope across the sites, not a
claim that physical electricity is instantly transferable between countries.

For each pathway, cohort orders consume capital once. Remaining integration
work consumes the pathway's allocated engineering budget once. Commissioning
requires both work completion and the calendar floor. It occurs at the interval
end and supplies operation only in subsequent intervals. Fractional systems/cells
are portfolio equivalents, a divisible-capacity approximation. Science capacity
purchases stop after one share per portfolio; qualified contracts persist.

```
orders = admissible allocated capital / unit capital cost
K_close = K_open exp(-retirement_rate * dt) + commissioned
K_mean = K_open (1-exp(-retirement_rate*dt))/(retirement_rate*dt)
```

`K_mean=K_open` when retirement is zero. This integrates survival exactly for
opening stock; cohort commissioning and work are discrete. Timestep tests compare
quarterly, eighth-year and sixteenth-year integration. Presentation is quarterly,
not evidence of quarterly empirical resolution.

All three pathways share each portfolio's money, labor and power budgets.
External service requests additionally share a supplier pool (80 system-equivalent
slots by stipulation). Scientific exposure additionally shares **one prospective
irradiation-service share across both actors**. Requests are scaled proportionally
when oversubscribed. No portfolio can independently spend the entire shared pool.
These supplier numbers are assumptions, not measured global capacity.

```
compute tokens/s = min(demand,
  min(mean installed systems, allocated MW / MW per system)
  * benchmark tokens/s/system * deployment availability
  + paid foreign service equivalents * benchmark rate * service transfer)
industrial useful hours/year = min(demand,
  min(mean qualified cells, allocated MW / MW per cell)
  * scheduled hours/year/cell * availability)
exposure FPY += min(remaining exposure,
  min(mean commissioned share, allocated MW / MW per share,
      assigned shared source slot, 1 specimen) * availability * dt)
```

Science's three FPY are accumulated once, never annually recounted. After exposure,
allocated labor completes examination work and an independent calendar floor must
pass. The rolling-examination structural alternative starts work after half the
exposure is already present **at the interval opening**; full exposure and the
post-exposure floor still apply. Requirements are frozen at initialization;
a changed target is a separate run/campaign, not permission to erase accumulated
history. Neither alternative proves an authority will accept the evidence.

Compute/industry milestones require every quarter in a one-year window above the
same target (1m tokens/s or 100,000 cell-hours/year). Report window start and later
confirmation separately. Scientific acceptance is a discrete end-of-interval
event. A missed threshold is right-censored, with a null timing difference.
A sustained milestone does not promise permanent service: a later disruption may
lower output. Cumulative outputs integrate tokens (billions), cell-hours and FPY
separately; accepted campaign stocks are not summed repeatedly.

## Upstream closure and response

Only `conditional-extension` executes. The independently proposed stalling,
intermediate and rapid paths are exogenous human-task-horizon scenario coordinates,
not imported AFM forecasts. Their task-specific bridge is:

```
labor efficiency = min(assumed cap,
  1 + transfer coefficient * max(0, log2(horizon(t)/horizon(2026))))
```

Default coefficient .25 and cap 2 are unestimated assumptions; the no-additional-AI
control sets transfer to zero. Efficiency changes integration/examination labor,
not benchmark tokens per GPU, neutron dose rate or welfare. The fixed serving AI
workload still exists in the no-additional-assistance control. Domestic development
and licensed released-weight compatibility are held fixed; changing their dormant
parameter fails explicitly. Substitution supplies a paid alternate serving route
after one year of adaptation, at .7 performance and $0.18m/system-equivalent-year,
using 30% of the compute investment allocation. These are separate assumptions.
No successor-training, endogenous R&D or software-port labor estimator is hidden
inside that delay. Third-country service has its own finite supplier envelope;
its external electricity is outside domestic MW, not free domestic capacity.

The disruption scenario applies to one named actor from 2030 to 2033: .2
availability for the .8 exposed share of new hardware orders and .6 of its power
envelope. Existing installed hardware is not confiscated. These are hypothetical
scope/duration/compliance assumptions, not a forecast of actual law. Conditional
lawful service substitution requires an independently available provider. No claim
of sanctions circumvention, coercive power or coalition compliance follows.

Alternative allocation policies from 2030 move capital/engineering toward industry,
science, or a bounded response to the previous interval's unmet compute demand.
Power shares remain fixed. Ownership/customer allocation is held fixed; no universal
benevolent planner, optimization, equilibrium or household-benefit outcome runs.

## Inheritance and reproducibility

Python `scripts/conversion/engine.py` is the only numerical implementation. The
frontend validates typed JSON and draws raw series; it cannot calculate arbitrary
new parameters. Offline generation produces 29 input-complete runs plus a catalog,
including a 3×3 budget/engineering grid. Custom JSON inputs can be run through the
same CLI. Export/restore accepts matching versioned generated runs and rejects
modified outputs. Every run stores all inputs, source records and an input hash;
the catalog also pins the implementation SHA256. A generated-drift check is part
of every supported app build.

The METR adapter imports four real historical fitted measurements and preserves
source SHA256, suite version, release dates, scaffolds, units and marginal bounds.
It rejects future extrapolation. The exact AFM requested URL is recorded in
MODEL_INHERITANCE: `daniel-08-16-26` plus `acam=time-horizon`, distinct from the
stored `uplift-solved` default. Archived August metadata has `modelVersion:null`;
a matching historical run is unavailable. No fake AFM series, spliced percentile
trajectory or duplicated AFM/GATE research feedback is present. Coupled mode fails
rather than silently acting as a working feedback model.

All new source uses and assumptions remain staged. Existing publication/author
checks survive; new exact model-use approval is bound to the generated catalog
hash, which includes source/parameter and implementation versions. Old approval
cannot silently authorize changed model artifacts. No human reviewer has approved
this model. The read-only AI critic is identified as AI, not a simulated specialist.

Resource requirements to a reached milestone are reported in each run's
`summary[actor].resources_to_milestone`: pathway investment/service spend in
million constant-2026 USD, engineering-years, and operating MWh through the
confirmation date. These are requirements **along this policy path**, not
minimum costs or full lifecycle costs; unfinished targets have null requirements.
The catalog's disruption comparison uses the baseline as explicit reference:
service retained over 2030–2033, then the first full year at ≥95% of reference
service after disruption. Recovery stays null if not achieved by the horizon.
Contract and preset assumption provenance is in `assumptions.json` alongside
numerical parameter records; it does not create a second computation.
