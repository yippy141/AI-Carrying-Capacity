# ACM flagship V1

Local review implementation, 15 October 2026. Branch `codex/acm-flagship-v1`
descends directly from `codex/conversion-v1` at `82ef42d`. The main branch,
PR #43, historical registers, and v1/v2 engine code and tests are preserved.

## Product and routes

`/` and `/model` share the quarterly macro scenario workspace. Five guided
chapters set the active scenario and plot; manual edits pause guided changes.
Desktop has a 40:60 narrative/canvas split. Mobile puts the canvas first after
the chapter navigation. Four plots expose trajectories, CES speedup/ceilings,
serial stage durations, and structural velocity divergence. Six primary controls
are complemented by advanced software-feedback, bypass-delay and failure controls.
The baseline remains pinned when controls change. Charts expose data tables.
Share links carry versioned controls; JSON exports include assumptions, actor
records and every quarterly result. Restores recompute results. Custom actor
records are supported by the engine/Python API, not silently accepted in the UI.

`/evidence` retains the corrected source-specific figure and use restrictions.
The opening chapter shows a source-linked ECB excerpt and the complete original
adoption figure. NBS stays unplotted. `/methods` explains the new engine;
`/methods/archive` retains the prior methods. `/model/programme` retains the v2
workspace and `/model/reference-v1` retains the original reference.

## Numerical contract

`lib/conversionEngine.ts` and `scripts/acm_engine.py` independently implement the
same equations using `lib/acm/parameters.json`. Forty Euler updates produce 41
quarterly snapshots from 2025 Q1 through 2035 Q1. A run reads opening-quarter
stocks before updating any actor or domain. All rates use years as time units.

Five distinct domains: software/R&D, robotics/manufacturing, energized grid
capacity, fusion/materials qualification, and bio/health. Each stock is indexed
to US 2025 = 100 in its own sector; stocks cannot be summed. The grid is a
GW-index, not a measured GW inventory. Every national initial condition,
integration value, investment, stage duration and feedback coefficient is a
scenario assumption, not an estimate inferred from adoption surveys or profiles.

The negative-rho CES ceiling is `(1-alpha)^(1/rho) * physical`. Cognitive input
is `A^beta * integration/integrationReference`. Actor-relative velocity uses
`v(t)/v(2025)`, while starts and operating stocks use common sector units.

Scalable factors enter CES. Serial permitting latency enters stage duration
only, acting on non-floor time for manufacturing/grid/materials. This separates
physical factor availability from serial delay rather than dividing by the same
physical index twice. Stage durations sum to D. Starts = investment × velocity;
P receives starts and loses P/D; operating K receives P/D and depreciates.

**The PM-prescribed P/D pipeline is a mean-residence approximation.** It does
not enforce a minimum age for every project: the opening pipeline is empty,
starts in one quarter can partly commission in the next, and changes in D affect
all pending work. Dmin bounds aggregate mean duration. Initial operating stock
therefore dips before the empty pipeline fills. Cohort-specific hard completion
gates would require a separate structural variant, not a cosmetic change.

Grid K supports usable compute; robotics K supports engineering capacity;
software K optionally improves effective compute efficiency. Fusion K does not
produce grid electricity. Chip and power ceilings constrain compute separately.
Frontier capability remains exogenous under all feedback settings. The three
reference paths hit the requested endpoints and are not calibrated forecasts.

The route bypass is a separate fixed elapsed-time qualification gate: cumulative
software cognitive-input years trigger discovery; three years plus selected
delay must elapse; failure gives no relief. Success changes eligible stage floors
and the configured robotics supply factor. This is a stipulated route, not a
prediction about FeN, HTS, or national technical success. Resource costs and
application-specific route gates remain inspectable in preserved v2.

## Interpretation and sensitivity

Crossovers are the first quarterly sample at which CN catches US after starting
below it in the same domain. Equality at inception is not a crossover. They are
not interpolated dates or calibrated forecasts. National labels never enter the
kernel; identical actor configurations produce identical trajectories and
swapping actor records swaps outputs.

Default outputs: robotics 2029 Q2; grid/power 2030 Q4; fusion/materials 2032 Q3;
software and bio/health do not cross by 2035. These differ from the discarded
spike because commissioning now follows the coupled qualification pipeline.
A 24-month diffusion lag delays robotics to 2030 Q1. Maximum US reform or the
tightest China chip setting each delays it to 2029 Q3. None is tuned to a target.

The fourth plot compares software and robotics relative velocity and fusion
D2025/D. It does not model offense/defense advantage, price formation, wages,
cost-disease incidence or welfare. Benjamin Jones (NBER w34312) is the conceptual
R&D reference; the coefficients are not attributed to that paper.

## Local operation

- `npm run test:acm`: numerical properties and full TS/Python parity.
- `npm run test:evidence`: all TypeScript tests, including ACM.
- `npm run test:model` and `npm run test:model:v2`: unchanged legacy engine suites.
- `npm run build -- --preview`: local preview build and rendered gates.
- `npm run start:model -- --port 3190`: loopback preview, including legacy Python bridge.
- `npm run test:acm-browser`: run desktop/mobile Chromium checks against port 3190.
- `python3 scripts/acm_engine.py`: read controls, exported run or batch on stdin.

Publication remains separate. `lib/acm/review.json` records pending exact-use
review; a publication build additionally requires an artifact digest covering
parameters, both engines, narrative, charts and methods. Existing source/author
and v1/v2 publication gates remain in force. No source approval, human review,
owner belief, byline assent or publication permission is manufactured here.
