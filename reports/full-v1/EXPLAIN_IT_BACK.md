# Explain the four cases

This is a reading aid for Jinhua, not a record of his assent. All scenarios and new exact uses remain staged. Read the case question, change one input, and inspect the changed requirement before interpreting the result.

## Compute: what does a released model let someone do?

The evidence is a disclosed DeepSeek H800 training workload, NVIDIA engineering specifications and bounded research-optimization results. Training allocation and serving feasibility are separate panels.

Eight advertised 80 GB H100 memories sum to 640 GB. The simplified one-byte storage scenario for 671 billion parameters requires 671 GB before overhead. Sixteen devices clear nominal capacity, but do not prove throughput. The default serving sensitivity also declares operations, memory traffic, communication, efficiency, power and availability. It is not a measured V3 benchmark.

The model takes the smallest declared resource ceiling. At the default communication assumption, doubling nominal arithmetic peak leaves the ceiling unchanged. Remove the network-bandwidth estimate and usable task output becomes unknown. A hosted route can still work when the local route fails.

The strongest objection is that a smaller or remotely supplied model may meet the real task better. The author’s inference is that the location of useful access and of infrastructure rents need not move together. Repeated research gains are an extra uncertain response; no rate comes from AlphaEvolve’s reported saving.

## Robots: which change produces useful delivery?

The empirical panels compare matched IFR annual installations and operational stock. They do not measure humanoids, magnet intensity, utilization or output per worker.

In the material sensitivity, 20 actuators × 0.1 kg each = 2 kg finished magnets per robot. Capacity × ramp × qualification yield gives 24,000 kg/year. Subtract 10,000 kg/year of competing demand and add a 1,000 kg draw from the specified inventory: 15,000 kg can support 7,500 robots. Assembly can support 9,000, but integration supports only 5,000. Delivery is therefore 5,000.

Doubling magnet capacity leaves delivery unchanged. Raising integration to 8,000 permits 7,500 deliveries, where magnets bind. With the specified opening stock, retirements, new-cohort operating fraction, hours and uptime, modeled operating hours change from 5.44 million to 7.44 million. Every input in this paragraph is a scenario. A robot operating hour is not a worker-hour saved or a unit of welfare.

The strongest objection is that the wrong machine form factor has been chosen. The author’s inference concerns substitutable and shifting constraints, not the inevitability of humanoids or a permanent magnet bottleneck.

## Science: what does passing one requirement establish?

The real TCV loop gives a 100-microsecond period, with a 50-microsecond algorithm budget. A stipulated worst-case runtime of 40 passes this timing condition; 70 fails. Neither result certifies safe transfer to another machine. Accepted conventional control is a separate alternative.

The DONES design target uses three full-power years for the specified dose/volume. At stipulated 75% achieved availability, exposure alone requires four calendar years after the service is available. This is not a completion date. Preparation, examination and acceptance remain outside that arithmetic.

Turn on a separately accepted alternative assurance route. The materials requirement becomes met even if the named irradiation path remains unknown. Electricity can remain unknown because fuel, heat extraction, commissioning, reliability and connection have independent requirements.

The strongest objection is that a new design changes the physical path itself. The model explicitly permits this, but requires the redesign’s validation as a response assumption. The author’s inference is that information gains can raise demand for scarce accepted physical evidence.

## Political economy: who benefits, and who gets an entry route?

The support study’s outcome is issues resolved per hour among employed agents. The US employment exhibit concerns ages 22–25 in different exposure groups. Their respective starting employment levels are each normalized to 100. Rounded source changes produce 89 and 110. The 21-index-point difference is distinct from the roughly 19% shortfall relative to keeping pace.

A gain for retained novices does not establish that employers keep hiring novices. Change demand expansion and effective training separately. The model permits useful service while entry-learning continuity fails. It also permits price benefits under concentrated ownership, and failed service execution despite a public procurement allocation.

For public agencies, the Chinese guideline’s shared resources and competitive suppliers overlap with US pooled procurement mechanisms. Neither policy text measures citizen outcomes. Local data, quality checking, operating resources and acceptance remain necessary.

The strongest objection is that education, composition and general hiring conditions explain the employment divergence. The author’s pipeline inference remains a hypothesis awaiting firm-linked longitudinal evidence. No national political-quality score is constructed.

## How to run the foundations

From this worktree, with the existing dependencies available:

```sh
npm run build:full-v1
npm run check:full-v1
npm run test:evidence
```

`research/strategic-futures/full-v1/v1/workbench-inputs.json` is the input/provenance record. `worked-examples.json` contains outputs and prerequisite traces. `design-content-fixture.json` contains real records; `changed-scenario-fixture.json` is deliberately separate and labelled hypothetical.

For interactive integration, `runCaseModel` is the entry point. Change upstream workbench inputs or independent scenario assumptions, then recompute. Do not overwrite `industrial_service`, `user_benefit_channel` or other derived results. `exportScenario` / `importScenario` preserve categorical assumptions. `exportCaseState` / `importCaseState` preserve the complete selected case, actor, scenario and workbench inputs with validated round-trip serialization. Batch B should use that complete state for its URL/export interaction.

The three possible requirement states mean: **met within the declared model**, **this route not met**, or **unknown**. They do not mean observed success, impossible in the world, or false. No model result gives a probability, national rank, or author approval.
