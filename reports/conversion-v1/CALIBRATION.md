# FINF model-led V1 — bounded calibration lane

Read-only research; checked 19 September 2026. No repository records, codings, approvals or author beliefs changed. This memo supplies evidence and candidate assumptions for the integrator, not source promotion or author assent. Existing Batch A corpus was inspected first, especially `research/strategic-futures/full-v1/v1/{sources,observations}.json` and the fusion evidence/adjudication bank.

## Decisive implementation recommendation

Use a common achieved serving configuration as a reference unit, a defined sheet-metal handling cell measured in scenario-qualified operating hours, and a DONES-like irradiation campaign followed by explicit examination/acceptance. Two geographically labelled operator portfolios may share these reference task definitions; their future resources, transfer factors and access are separately labelled scenario assumptions. These are not national estimates. Comparable Chinese/US observed outcomes were not located across all three cases in this bounded search. Missing comparison data do not identify an inferior actor.

### A. Fixed-workload serving reference

Pinned result: **21,605.79 completed output tokens/s** for MLPerf Inference v4.1, closed NVIDIA DGX H100, 8×H100-SXM-80GB, Llama2-70b-99, Server. Result is VALID. This is achieved vendor-submitted benchmark performance, not a target, peak FLOPS, training rate, measured national stock or sustained customer throughput.

All NVIDIA repository locators below use commit **198fc46799b3328b36ee4bcbdebfa2db5a8e6183** (current repository head verified 19 September 2026; commit date 24 July 2025; result belongs to historical v4.1 round). Base URL: `https://raw.githubusercontent.com/mlcommons/inference_results_v4.1/198fc46799b3328b36ee4bcbdebfa2db5a8e6183/closed/NVIDIA/`.

| Record | Definition/value/unit | Epistemic status and exact locator |
|---|---|---|
| A01 | 21,605.79 output tokens/s; 74.42 completed queries/s | Observed benchmark, producer submission. `results/DGX-H100_H100-SXM-80GBx8_TRT/llama2-70b-99/Server/performance/run_1/mlperf_log_summary.txt`, MLPerf Results Summary. |
| A02 | TTFT limit 2 s; TPOT limit 0.2 s | Benchmark acceptance requirements, not achieved latency. Same file, Test Parameters Used. |
| A03 | p99 TTFT 0.461278089 s; p99 TPOT 0.175354317 s | Observed benchmark latencies; transform ns / 1e9. Same file, Additional Stats. Minimum run duration 2,400 s. |
| A04 | 8 GPUs, 80 GB HBM3 each, 1 node, 2 TB host RAM | Submitted hardware configuration. `systems/DGX-H100_H100-SXM-80GBx8_TRT.json`. 18×4th-generation NVLink, 900 GB/s advertised interconnect; PCIe Gen5 x16 host interconnect. |
| A05 | FP8 inference; tensor parallelism 2; four replicas; pipeline parallelism 1; batch cap 1,024 per replica | Submitted software/configuration. `configs/llama2-70b/Server/__init__.py`, H100_SXM_80GB_TP2x1 through TP2x4 inheritance. FP16 starting weights are quantized; do not mislabel execution as unquantized FP16. `code/llama2-70b/tensorrt/README.md`, quantization recipe also specifies FP8 KV cache. |
| A06 | TensorRT 10.2.0, CUDA 12.4, cuDNN 8.9.7, driver 550.54, Ubuntu 22.04.4 | Submitted operating conditions; system JSON. |
| A07 | ROUGE-1 44.5435, ROUGE-2 22.122, ROUGE-L 28.7395; 24,576 generated samples; 290.3 output tokens/sample | Observed quality values, `results/.../Server/accuracy/accuracy.txt`. The directory is the 99%-of-reference quality category, not 99% correctness of answers. |
| A08 | 10.2 kW maximum system power | Vendor design specification, **not observed power for A01**. [NVIDIA SuperPOD planning](https://docs.nvidia.com/dgx-superpod/design-guides/dgx-superpod-data-center-design-h100/latest/planning.html), Table 1. Network/storage/facility overhead require separate provisioning. |

Task definition: Llama-2-70B-Chat-HF serving discrete question-answer pairs from curated Open Orca, maximum input/output 1,024 tokens each, 24,576 validation samples. The benchmark uses ROUGE relative to a reference, with Poisson arrivals in Server mode. This is not an autonomous agent or general intelligence workload. [MLCommons explanation](https://mlcommons.org/2024/03/mlperf-llama2-70b/), sections Choosing a task and a dataset, Choosing accuracy metrics, and Latency constraints. Use pinned v4.1 records as numerical authority rather than assuming unchanged later benchmark rules.

**Exhibit:** the A01 configuration sustains 21,605.79 tokens/s for its submitted benchmark. Multiplying by 3,600 gives 77,780,844 tokens per *benchmark-rate-equivalent hour*. Real delivery equals benchmark rate × commissioned equivalent systems × explicit deployment transfer × utilization, limited by allocated power, demand and access. The multiplication is a scenario bridge; it is not an observed one-hour service total. Alternative hardware needs an independently measured same-task record or an explicit transfer assumption.

Strongest limitation: a carefully optimized one-node, short benchmark does not establish production uptime, distributed scaling, demand, economics or legal access. All A01–A07 belong to one joint run/configuration and must stay together. Update when a matched workload/configuration or measured operating-power record replaces this reference. A future model should not inherit this throughput while silently changing context, quality, precision, latency or task.

The banked DeepSeek-V3 technical report remains useful separate evidence for Chinese pretraining: 14.8 trillion pretraining tokens, 2.664 million H800 GPU-hours, 2,048 H800 allocation (`arxiv.org/html/2412.19437v2`, Abstract/Table1/§3.1). It is not a matched serving comparator. The original Chinese [Ascend AFD announcement](https://www.hiascend.com/activities/dynamic-news/754), 3 August 2026, §5, expressly characterizes its DeepSeek-V3.2 W8A8 A3 comparison as saturated decode throughput rather than online service latency; it also calls the plugin experimental (§1). Do not turn this into A01-equivalent throughput. Numeric matched Chinese serving transfer remains not estimated.

### B. Useful embodied operation

Defined task: retrieve sheet metal and place three parts on a welding fixture; six-axis machines perform the subsequent welding. Figure 02/BMW Spartanburg is the reference operation: US physical location, German-headquartered manufacturing owner, US robot supplier. It cannot represent all US industry.

| Record | Definition/value/unit | Status/locator |
|---|---|---|
| B01 | >90,000 loaded components; >1,250 operating hours | Producer-reported operation, 2025 deployment. [Figure](https://www.figure.ai/news/production-at-bmw), 19 Nov 2025, Deployment Highlights; corroborated by [BMW](https://www.bmwgroup.com/en/news/general/2026/humanoid-robot-in-leipzig.html), 9 Mar 2026, Test run in Spartanburg. |
| B02 | 10-hour shifts, Monday–Friday | Reported schedule, not measured availability. Same highlights. |
| B03 | 84 s complete cycle; 37 s loading phase; 3 parts/cycle | Requirements/task configuration, not published achieved cycle distribution. Figure, Deployment Overview. |
| B04 | >99% correct three-part placement per shift; zero human interventions/shift | Explicit targets, **not observed yield/intervention counts**. Same section. |
| B05 | Test delivery within 6 months, line deployment within 10 months after Figure02 bring-up | Producer chronology, not transferable installation duration. Figure introduction. |
| B06 | China matched accepted cell-hours, uptime, yield, intervention frequency | Not estimated. [UBTECH Chinese Walker S1](https://www.ubtrobot.com/cn/humanoid/products/walker-s1), industrial-scenario section, reports factory training and coordination with logistics systems; supplies no matched operational-hour/accepted-output denominator. |

**Exhibit:** 90,000 / 1,250 = 72 reported parts per reported runtime hour, using rounded lower-bounded totals. This is illustrative arithmetic only: the ratio of two “greater than” quantities is not a lower bound, exact throughput, per-machine rate, or accepted yield. Use original totals as an empirical exhibit; do not insert 72 as an achieved transferable production coefficient. The generic cell outcome can instead be qualified useful operating hours with explicit scenario acceptance criteria.

Limitations and contrary evidence: robot count and downtime denominator are not given; BMW says ten months while Figure calls the overall deployment eleven months, and describes six months of daily runtime. Do not reconcile those into fabricated uptime. Figure identifies forearm electronics/cabling as a hardware failure point. That and UBTECH's Chinese page naming lighting, dynamic-load control and joint cooling challenges contradict any preselected universal magnet bottleneck. Update on matched cell logs, measured yield/interventions, count of operating robots, and integration labour. No material/kg-per-cell coefficient was found; keep physical component demand missing instead of multiplying cost shares by sales.

### C. Scoped fusion milestone

Proposed modeled milestone: complete a **50 dpa irradiation target in 100 cm³ of the initially RAFM/Eurofer97-oriented HFTM campaign, then specified post-irradiation examination and acceptance**. It is not a plant commissioning, tritium self-sufficiency, net-power or all-materials qualification claim.

| Record | Definition/value/unit | Status/locator |
|---|---|---|
| C01 | 50 dpa, 100 cm³, 3 full-power years | Programme design target, not observed exposure. [IAEA contribution PDF](https://conferences.iaea.org/event/406/contributions/37622/contribution.pdf), 4 Sep 2025, p.1 paragraph2. |
| C02 | Alternative target: 20–30 dpa, 300 cm³, 2.5 full-power years | Different joint dose/volume target, not a faster substitute for C01. Same locator. |
| C03 | Initially Eurofer97/other RAFM steels; downstream tests required | Scoped programme design. Same paragraph; banked DOI [10.1088/1741-4326/add172](https://doi.org/10.1088/1741-4326/add172), HFTM/PIE discussions. Publisher direct fetch blocked in this pass; inherited verified bank evidence retained with that limitation. |
| C04 | 2034 anticipated operation in 2025 contribution | Official schedule target, not achieved start or adopted FINF forecast. IAEA PDF p.1 paragraph1. |
| C05 | Preparatory site works started September 2026; substantial main-building completion targeted for 2029 | Current official progress/target separated. [DONES update](https://ifmif-dones.es/dones-updates/ifmif-dones-construction-enters-a-new-phase-with-the-start-of-site-works/), 17 Sep 2026, first and fourth body paragraphs. Site is Granada, Spain. |
| C06 | PIE/acceptance time, campaign availability, US/China legal access and reserved specimen allocation | Not estimated from inspected sources. No completed accepted dataset supplied. |

**Exhibit:** C01 implies 50/3 = 16.6667 dpa per full-power year for this target volume. Once a capable source is commissioned and a campaign obtains allocated beam/specimen capacity, three full-power years require 3/availability calendar years. At assumed availability 1.0/0.75/0.5 this is 3/4/6 years, before PIE and acceptance. These are scenario calculations, not dates. AI may reduce design/preparation or data-analysis requirements under explicit assumptions; it does not simply multiply neutron dose rate. Shared source slots cannot be allocated independently to several portfolios. Partial exposure and unfinished examination remain censored.

## Explicit provisional assumption register candidates

The following ranges are **illustrative stress-test endpoints chosen by this AI research lane**, not empirical intervals, distributions, elicited expertise, national calibration, or Jinhua's beliefs. Integrator may choose other values and must record the choice. They apply equally to either geography unless a scenario deliberately changes a named mechanism. Correlations are unspecified; run a scenario grid, not probability sampling.

| ID | Definition/unit | Candidate sensitivity | Why it matters / update trigger |
|---|---|---|---|
| P01 | Production transfer of A01, dimensionless | 0.5, 0.75, 1.0 | Benchmark-to-operation loss; replace with same workload production logs. No claim that lower bound is empirically justified. |
| P02 | Facility power overhead, power/IT-power | 1.1, 1.3, 1.5 | Converts provisioned system power to facility budget; replace with site's actual PUE and auxiliary allocation. |
| P03 | Procurement + commissioning delay, years/system cohort | 0.5, 1, 2 | Prevents instant investment conversion; replace with dated orders, delivery/energization/acceptance. |
| P04 | Qualified-cell availability, operating/scheduled time | 0.5, 0.75, 0.95 | Demand and availability distinct; replace with installation-level logs. |
| P05 | Cell integration duration, years | 0.25, 0.5, 1 | Separate engineering capacity from equipment shipments; no direct inference from B05. |
| P06 | Irradiation availability, full-power/calendar time | 0.5, 0.75, 1 | Dose accumulation; must include outages and allocated source time without duplicate counting. |
| P07 | PIE/acceptance duration, years | 0.5, 1, 2 | No empirical estimate found; replace with a defined test plan plus acceptance authority. |
| P08 | AI reduction in eligible engineering labour | 0%, 25%, 50% | Global capability transfer unestimated; never apply to unavoidable exposure by default. |
| P09 | Access disruption duration, years | 0, 1, 3 | User-defined contingency, not policy effect forecast; record affected channel, onset and compliance. |
| P10 | Qualified substitute adaptation delay, years | 0.25, 1, 2 | Substitute requires availability plus qualification; replace with documented port and validation. |

Capex costs, finite engineering-hours per asset, initial stocks, annual investment budgets, retirement, demand, spare inventory, channel shares, partner access rights and distributions of benefits remain scenario assumptions or missing. No reliable common cross-case numerical conversion is supplied by these sources. Treat dollars as real resources only with explicit base year/prices. If using normalized investment credits, label them credits and do not report investment dollars.

Model conclusions remain unidentified if they depend on actor-specific costs, transfer, access, qualification acceptance, or benefit transmission without evidence. A transparent common-reference archetype simulation is feasible now; a national forecast is not established.

## Reproducibility and continuation

Raw MLPerf source files are in `/tmp/finf-evidence/`; `manifest.json` gives exact pinned URLs and SHA256 hashes. Files 0–5 are system config, measurement metadata, command README, user.conf, observed accuracy and performance log, respectively. Integrator should persist only the small required public evidence extracts/manifest and original links. No model checkpoint or private data downloaded. Recheck when source version changes; preserve historical record rather than rewriting observations.

Immediate empirical continuation: acquire paired production serving logs at identical quality/latency; one US/China matched sheet-metal cell protocol with robot-count/runtime/yield; a scoped irradiation access contract/test plan and PIE acceptance criteria. Until then, keep scenario assumptions visible and claim no country winner from source transparency.
