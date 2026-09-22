# AI Conversion Model 2 — conditional integrated extension

Version conversion-2.0.0; inputs conversion-input-2; output conversion-run-2.
The immutable v1 implementation is scripts/conversion/engine.py and its original
JSONs. scripts/conversion/extension.py is the new authoritative kernel. The
browser renders outputs and sends bounded JSON to Python; it has no calculator.

## Scope and upstream boundary

Two programme coordinators control their own stipulated portfolios, money and
staff. Local delivered power cannot move between actors. Dedicated validation
rigs, externally contracted irradiation slots and alternate compute supply have
separate constraints. Staff shares denote suitably qualified staff assigned to
research, expansion, qualification and operation; the available mix is assumed,
not measured national labor fungibility. Scope records contain geographic unit,
coverage, denominator, ownership/access, missing weights and external resources.
Reference controls use neutral names. Evidence cases anchor selected model
benchmark passage; future resource envelopes remain hypothetical. Comparative
futures are country-linked selected cases, not national totals or rankings.

The horizon paths are independent conditional constructions retained from the
prior batch, not AFM evaluations or August preset reconstructions. No feedback
from this engine is added to AFM/GATE. Existing boundary work identified a pinned
AFM repository but could not identify the original forecast version; that does
not block these separately named scenarios. METR historical measurements remain
in conversion-v1/metr-import.json and are not fitted into a future national line.

## Task bridge

For actor a, p0 is benchmark passage on the exact recorded task/scaffold, or a
neutral reference assumption. With H(t) a separate scenario horizon and beta a
provisional transfer exponent, odds factor F(t)=m(t)[H(t)/H(2026)]^beta.
The log-odds family is p(t)=p0 F/(1-p0+p0 F); the rival linear family is
min(1,p0 F). No-transfer removes horizon growth but retains an explicitly applied
odds intervention. Evidence-anchored mode also removes horizon growth.

Attempts per interval are the minimum of stipulated demand, allocated
reference-equivalent inference, triage staff hours and remaining operating cash.
All attempts, including failures, consume their full stipulated resources. Valid
work is expected attempts times the observed/provisional *joint benchmark passage*
rate. It is not decomposed into invented independent reliability components.

After a fixed 0.25-year eligibility delay, valid work is reviewed subject to
qualified staff capacity. Conditional receiving acceptance given benchmark-valid
work is a separate provisional parameter (0.9 default). This is a conditional
probability, not an independence assertion. Rejected work consumes review labor
and creates no verified output. After a further fixed 0.25-year release delay,
verified work deploys subject to operation staff and demand. Queues conserve
flow; no same-interval bypass. No retry-independence or guaranteed eventual
solution is assumed. Expected issue flows are not realized breakthroughs.

The reference-equivalent tokens/attempt mapping is deliberately provisional.
MLPerf Llama2 serving throughput does not measure these agents' inference speed.
Historical API costs and calls are reported separately, never transformed into
owned-system FLOPs or future tariffs. Benchmark contamination and flawed tests
limit p0's interpretation; downstream production validation is absent.

## Asset, allocation and operating closure

Opening assets operate during an interval. Continuous retirement uses exact
interval mean stock. Paid orders require both integration work and a physical
minimum delay; commissioned stock operates next interval. Each actor reserves
power fractions .25/.15/.60 for compute/industry/science, after any route-lab
power. Unused power does not automatically cross purpose or borders.

Staff cost is paid first. The remaining budget is allocated to research,
capacity expansion, qualification and operation. Named schedules change the
first five years, then return to balanced. Their shares and stages are in the
source. Operating cash pays electricity and all attempted-task consumables;
a 65% reserve ceiling for energy is an explicit dispatch assumption. Scarce
operating cash can idle otherwise installed assets. Spending, staff, power,
source-time, failed attempts, pipelines and unspent resources are exported.

Science buys a hypothetical local irradiation-service access installation;
it does not buy or commission the full international source. The source has an
independent readiness date and global slot bound. Time shares can be fractional;
no specimen exceeds one source slot or one FPY per calendar year. Examination
requires its own staff and minimum post-exposure time. Missing temperature,
spectrum qualification, protocol/evaluator records prevent an unconditional
admissibility claim. The UI labels the default true flag as a stipulation.

Industry outputs accepted-equivalent cell-hours at stipulated utilization and
conditional acceptance, not observed future part counts. Figure/BMW evidence
supports the defined application context; it does not calibrate 4,000 annual
hours, 0.8 utilization, 0.98 acceptance or the future investment programme.

## Alternative route

The application is a hypothetical FeN auxiliary-drive subcohort, not every robot
actuator. Proposal -> replication -> performance -> application qualification ->
pilot commissioning -> procurement/use. All stages need separately funded work,
expenditure and elapsed time. Laboratory stages additionally require dedicated
rig slots and operating power. AI affects proposal/design productivity only;
it does not shorten downstream physical testing. The candidate and later success
conditions are stipulated, not discovered by the model or assigned probabilities.
Replication/qualification-failure cases spend resources and stop.

The pilot is a hypothetical qualification/commissioning cell. Its completion
makes a stipulated *external qualified supply contract* eligible: 10 kits/year
by default, procured within each new cell's capex. It is not free owned production;
ongoing supplier production costs are included only through assumed unit prices.
Supplier capacity is an independent conditional assumption and must be replaced
before actual manufacturing claims. Niron's 1,500t/year / 2027 company targets do
not enter this arithmetic. MatNex/DREAM is a separate process analogy.

## Access, cost and international dependence

Owned and purchased compute remain separate. A stipulated hardware/drive supply
interruption has a date and duration, never a country-dependent probability.
After the chosen lag, substitution diverts expansion spending and consumes
receiving engineering. Requests are bounded by receiving capacity before finite
shared source allocation; aggregate service is actual delivered service.

Annual team-quota equivalents served = min(deployed fixes/12,
1,000 * access * affordability_given_access, purchaser_budget / charge / 12).
Default recipient budget $250,000/year and charge $100/fix are independent
scenario conditions. Recipient payment is a transfer, not an additional physical
production cost. These are team-quota equivalents, not unique people or welfare.
Access and control remain separate from accepted technical output.

Costs cover stipulated salaries, electricity, attempt consumables, asset capex,
route stages and purchased compute. Land, full maintenance, financing, taxes,
market prices, profits, reinvestment and household incidence are not closed.
No profitability or welfare conclusion is computed.

## Computation and interfaces

`python3 scripts/run_conversion_v2.py` generates 20 runs, a 12-cell response
matrix, a matched 2x2 and three resolutions. `--check` rejects drift;
`--reproduce path` compares every output field. `--stdin` accepts one bounded
input or {action:run|compare, inputs:...}; it performs no file mutation/network.
No sampling is used, so no random seed or confidence interval is manufactured.

The matched 2x2 starts all interventions in 2026. It doubles task-success odds
and halves triage/review hours within supported bounds. The two-variable matrix
uses the selected intervention date, changes actor A and holds B fixed. Neither
is an empirical causal estimate. Parameter ranges and structural rivals are
explicit scenario experiments, not probability forecasts.

`npm run start:model -- --port 3180` enables local calculation only. The endpoint
requires explicit opt-in, review-preview mode, loopback Host/Origin and no cloud
deployment marker; requests are size bounded, at most two execute concurrently,
and Python is killed after five seconds. No shell interpolation or paid service.
Ordinary npm start is read-only. Publication retains all prior checks and adds
an artifact-bound v2 exact-use review; current records remain pending.
