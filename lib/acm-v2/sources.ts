export type EvidenceClass =
  | "observed"
  | "estimated"
  | "official_claim"
  | "prior"
  | "missing";

export type SourceRecord = {
  id: string;
  title: string;
  publisher: string;
  date: string;
  language: "EN" | "ZH" | "JP";
  domain: "compute" | "industry" | "energy" | "science" | "biomed" | "cyber" | "macro" | "governance";
  evidenceClass: EvidenceClass;
  keyMetric: string;
  denominator: string;
  caveat: string;
  url: string;
};

export const SOURCES_V2: SourceRecord[] = [
  {
    id: "cts-2026-compute",
    title: "A US–China Net Assessment in AI Compute",
    publisher: "Center for Technology & Statecraft (Pilz & Khan)",
    date: "2026-12-04",
    language: "EN",
    domain: "compute",
    evidenceClass: "estimated",
    keyMetric: "73x allied fab (21M vs 0.3M B300e), 11x installed (7–17x), 8.1x company use (5.2–12.1x)",
    denominator: "Dense 8-bit FP8/INT8 normalized to Nvidia B300 equivalents (end-2026 projection)",
    caveat: "Peak FLOP ratio narrows on memory bandwidth (44x fab; 5.6x installed) and by chip designer (33x). Does not reflect Nov 19 BIS remote-access rule.",
    url: "https://techstatecraft.org/compute/"
  },
  {
    id: "epoch-chips-2026",
    title: "AI Chip Sales & Customs Arrivals Data",
    publisher: "Epoch AI",
    date: "2026-12",
    language: "EN",
    domain: "compute",
    evidenceClass: "estimated",
    keyMetric: "Nvidia 63%, Google 25%, Amazon 5%, AMD 4%, Huawei 3% (Q2 2026); 19.8M vs 2.6M H100e arrivals (~7.6x)",
    denominator: "Cumulative shipments / customs-based arrivals in H100-equivalents (2022–Jun 2026)",
    caveat: "China range is wide (1.9–4.2M H100e). H100e omits CUDA vs Ascend CANN software-stack performance gaps.",
    url: "https://epoch.ai/data/gpu-clusters"
  },
  {
    id: "larsen-dean-2026",
    title: "Pacing AI via Compute Reallocation (VCAD)",
    publisher: "The AI Futures Project (Larsen & Dean)",
    date: "2026-11-18",
    language: "EN",
    domain: "compute",
    evidenceClass: "prior",
    keyMetric: "3x cut to R&D compute delays SAR by ~4–6 mo and TED-AI by ~5–9 mo; alpha = 0.4–0.6; robust audit error ~6%",
    denominator: "Capabilities R&D share of frontier lab H100-equivalent GPU-hours",
    caveat: "Modified AI Futures Model runs and policy judgment; assumes verifier can audit logging across top labs.",
    url: "https://pacing-ai.com/"
  },
  {
    id: "aifm-2026",
    title: "AI Futures Model (v2, public code & sensitivity analysis)",
    publisher: "The AI Futures Project",
    date: "2026-11",
    language: "EN",
    domain: "compute",
    evidenceClass: "prior",
    keyMetric: "Upstream timelines & takeoff model; tornado sensitivity across Daniel/Eli dated presets",
    denominator: "Effective compute (E) and automated coding / research taste milestones",
    caveat: "Models AI R&D feedback inside frontier labs; supplies no direct mapping to downstream physical sectors.",
    url: "https://www.aifuturesmodel.com/analysis"
  },
  {
    id: "bis-ear-744-2026",
    title: "EAR §744 & Interim Remote Access Rule (19 Nov 2026)",
    publisher: "U.S. Bureau of Industry and Security",
    date: "2026-11-19",
    language: "EN",
    domain: "governance",
    evidenceClass: "observed",
    keyMetric: "12M aggregate TPP threshold under §744.24; 90-day transition window ends 17 Feb 2027",
    denominator: "Statutory/regulatory authorization threshold for Country Group D:5 remote compute access",
    caveat: "Legal text observed; actual enforcement compliance and leakage share are not publicly measured.",
    url: "https://www.bis.gov/regulations/ear/744"
  },
  {
    id: "prc-ndml-2026",
    title: "《中华人民共和国国防动员法》 (Revised National Defense Mobilization Law)",
    publisher: "Standing Committee of the National People's Congress (PRC)",
    date: "2026-08-28",
    language: "ZH",
    domain: "governance",
    evidenceClass: "observed",
    keyMetric: "Authorizes county-level and above governments to requisition civilian facilities/equipment upon formal mobilization",
    denominator: "National statutory authority during formally ordered defense mobilization",
    caveat: "Nov 2026 China National Defense News cautions that compute-specific requisition standards and compensation remain under construction.",
    url: "https://www.npc.gov.cn/"
  },
  {
    id: "caict-2026-bluebook",
    title: "《综合算力指数蓝皮书 (2025年)》 & China Computing Power Conference",
    publisher: "China Academy of Information and Communications Technology (CAICT)",
    date: "2026-01",
    language: "ZH",
    domain: "compute",
    evidenceClass: "official_claim",
    keyMetric: "Adds '模力' model sub-index; only 7 provinces exceeded 75% rack occupancy (Sep 2026); earlier Inspur est. ~30% average utilization",
    denominator: "Regional composite index points; rack occupancy (not GPU duty cycle)",
    caveat: "Ecosystem index cannot be treated as physical FLOP throughput; rack occupancy differs from active training utilization.",
    url: "http://www.caict.ac.cn/"
  },
  {
    id: "oecd-ai-index-2026",
    title: "The OECD.AI Index Technical Paper",
    publisher: "OECD",
    date: "2026",
    language: "EN",
    domain: "macro",
    evidenceClass: "observed",
    keyMetric: "28 indicators, 5 components, 38 OECD countries (2023–24); r = 0.94 with PCA first component",
    denominator: "Per working-age population for 7 level indicators; arithmetic equal-weight average (0–1)",
    caveat: "Excludes China; arithmetic aggregation lets treaty signatures offset absent GPU clusters; 2025 cloud indicator caps at 1 top-tier region.",
    url: "https://doi.org/10.1787/32c01014-en"
  },
  {
    id: "nerc-2026-largeload",
    title: "Large-Load Assessment & Data-Center Load Estimate",
    publisher: "North American Electric Reliability Corporation (NERC)",
    date: "2026-06",
    language: "EN",
    domain: "energy",
    evidenceClass: "estimated",
    keyMetric: "41.8 GW active US data-center load + 37.7 GW under construction for end-2027 (79.5 GW total)",
    denominator: "Third-party-backed estimate of US megawatt load (not metered census)",
    caveat: "ERCOT Nov 2026 survey showed 177 GW of requested loads — pipeline requests vastly exceed energized firm power.",
    url: "https://www.nerc.com/"
  },
  {
    id: "iea-powering-ai-2026",
    title: "Powering Artificial Intelligence / Energy and AI",
    publisher: "International Energy Agency (IEA)",
    date: "2026",
    language: "EN",
    domain: "energy",
    evidenceClass: "estimated",
    keyMetric: "Data-center electricity use +17% in 2025; top-5 tech firm capex >$400B in 2025; up to 175 GW global transmission optimization potential",
    denominator: "Global data-center electricity demand and corporate capital expenditure",
    caveat: "Transmission optimization potential is a widespread-adoption model case, not marginal return to extra forecast compute.",
    url: "https://www.iea.org/reports/powering-artificial-intelligence"
  },
  {
    id: "noaa-aigfs-2026",
    title: "NOAA Deploys New Generation of AI-Driven Global Weather Models",
    publisher: "National Oceanic and Atmospheric Administration (NOAA)",
    date: "2025",
    language: "EN",
    domain: "energy",
    evidenceClass: "observed",
    keyMetric: "One 16-day AIGFS forecast uses ~0.3% of the compute of operational physics-based GFS",
    denominator: "Per-run compute cost relative to incumbent numerical weather prediction",
    caveat: "Illustrates why weather forecasting is NOT bottlenecked by million-GPU national compute fleets.",
    url: "https://www.noaa.gov/news-release/noaa-deploys-new-generation-of-ai-driven-global-weather-models"
  },
  {
    id: "nrel-solar-forecast",
    title: "Getting Brighter: Impacts of Improved Day-Ahead Solar Forecasts",
    publisher: "National Renewable Energy Laboratory (US Southeast study)",
    date: "2024",
    language: "EN",
    domain: "energy",
    evidenceClass: "estimated",
    keyMetric: "$0.13/MWh saved ($87M/yr in 2023 USD) in modeled high-solar portfolio",
    denominator: "Production-cost model savings per MWh of load",
    caveat: "Modeled fuel/dispatch cost saving; does not measure extra scarce-hour MWh served from doubling AI inference.",
    url: "https://research-hub.nlr.gov/en/publications/getting-brighter-impacts-of-improved-day-ahead-solar-forecasts-in/"
  },
  {
    id: "army-155mm-2025",
    title: "155mm Artillery Industrial-Base Modernization Releases",
    publisher: "U.S. Army / DoD IG",
    date: "2025",
    language: "EN",
    domain: "industry",
    evidenceClass: "observed",
    keyMetric: "14,000 to 40,000 rounds/month (early 2022–Dec 2024, ~2.9x in 34 mo); 100k/mo goal; $4.6B modernization",
    denominator: "Complete 155mm projectile monthly production capacity",
    caveat: "Acquisition reforms cut paperwork timelines 75–90%, yet physical ramp still took years due to energetics, propellant, and machine tools.",
    url: "https://www.army.mil/article/287732/"
  },
  {
    id: "eu-asap-2024",
    title: "Act in Support of Ammunition Production (ASAP)",
    publisher: "European Commission",
    date: "2024-03-15",
    language: "EN",
    domain: "industry",
    evidenceClass: "official_claim",
    keyMetric: "Missed 1M-round 12-mo pledge (~500k by Feb 2024); reached ~2M delivered by 2025; €500M focused on powder (€248M) & explosives (€124M)",
    denominator: "Large-caliber ammunition production capacity and Ukraine deliveries",
    caveat: "Lagged supply response; only €358.5M of €1B joint-procurement track used for original track before reallocation.",
    url: "https://defence-industry-space.ec.europa.eu/eu-boosts-ammunition-production-500-million-under-act-support-ammunition-production-asap-2024-03-15_en"
  },
  {
    id: "diu-prime-2025",
    title: "PRIME USV Prototype-to-Production Transition",
    publisher: "U.S. Defense Innovation Unit (DIU)",
    date: "2025-05",
    language: "EN",
    domain: "industry",
    evidenceClass: "official_claim",
    keyMetric: "<15 months solicitation to production transition (>200 systems); 50–70% faster than >6-yr legacy pathway",
    denominator: "Calendar months from area-of-interest solicitation (Jan 2024) to transition (May 2025)",
    caveat: "Modular, commercially adjacent platforms; does not generalize to heavy shipbuilding or energetics.",
    url: "https://www.diu.mil/latest/prime-usv-accelerates-autonomous-maritime-capability-from-prototype-to-production-in-under-15-months"
  },
  {
    id: "gao-shipbuilding-2025",
    title: "Navy Shipbuilding Industrial Base Assessment (GAO-25-108136 / 106286)",
    publisher: "U.S. Government Accountability Office",
    date: "2025-03",
    language: "EN",
    domain: "industry",
    evidenceClass: "observed",
    keyMetric: "Budgets nearly doubled over ~20 yrs without larger fleet; 0 of 7 yards on track; 3–5 yrs to trade proficiency",
    denominator: "Reviewed US major shipbuilders and critical skilled occupations",
    caveat: "Submarine Industrial Base program hit 3.8M outsourced labor-hours in 2025 (goal ~14M by 2030), showing partial endogenous relaxation.",
    url: "https://www.gao.gov/products/gao-25-108136"
  },
  {
    id: "faa-cert-guidance",
    title: "Aircraft Airworthiness & Type Certification Timelines",
    publisher: "Federal Aviation Administration (FAA) / EASA",
    date: "2025",
    language: "EN",
    domain: "industry",
    evidenceClass: "observed",
    keyMetric: "New aircraft type: 5–9 years (FAA), typical 5 years (EASA); amended type: 3–5 years",
    denominator: "Calendar years from certification project start to regulatory approval",
    caveat: "Embeds statutory flight-test and failure-mode verification floors post-Boeing reforms.",
    url: "https://www.faa.gov/aircraft/air_cert/airworthiness_certification"
  },
  {
    id: "metr-rct-2025",
    title: "Measuring the Impact of Early-2025 AI on Experienced Open-Source Developers & Feb 2026 Update",
    publisher: "METR",
    date: "2026-02-24",
    language: "EN",
    domain: "cyber",
    evidenceClass: "observed",
    keyMetric: "Early-2025 RCT: 19% slower (246 tasks, 16 devs); Feb 2026 update: +4% to +18% with wide CIs & selection bias",
    denominator: "End-to-end human task completion time on familiar repositories",
    caveat: "Developers predicted +24% and estimated +20% post-task despite being slower in 2025; perceived != measured uplift.",
    url: "https://metr.org/blog/2026-02-24-uplift-update/"
  },
  {
    id: "metr-horizons-2026",
    title: "Measuring AI Ability to Complete Long Tasks (Time Horizons)",
    publisher: "METR",
    date: "2026-09",
    language: "EN",
    domain: "cyber",
    evidenceClass: "observed",
    keyMetric: "Historical doubling ~7 months (1–4 doublings/yr plausible); GPT-5 ~2h17m at 50% success",
    denominator: "Human-expert duration of software/ML/cyber tasks solved at 50% success probability",
    caveat: "Tasks >16h thinly measured; 50% success != reliable unattended delegation; active updates paused Sep 2026.",
    url: "https://metr.org/time-horizons/"
  },
  {
    id: "aisi-cyber-2026",
    title: "How Do Frontier AI Agents Perform in Multi-Step Cyber-Attack Scenarios?",
    publisher: "UK AI Security Institute (AISI)",
    date: "2026-02",
    language: "EN",
    domain: "cyber",
    evidenceClass: "observed",
    keyMetric: "Avg 1.7 steps (GPT-4o) to 9.8 steps (Opus 4.6) at 10M tokens; 10x token budget raised progress up to 59%; peak 22/32 steps",
    denominator: "Completed steps inside controlled corporate cyber range",
    caveat: "Direct proof that test-time compute scales operational progress, while long-chain reliability stays brittle.",
    url: "https://www.aisi.gov.uk/blog/how-do-frontier-ai-agents-perform-in-multi-step-cyber-attack-scenarios"
  },
  {
    id: "darpa-aixcc-2025",
    title: "AI Cyber Challenge (AIxCC) Final Results",
    publisher: "DARPA",
    date: "2025-08",
    language: "EN",
    domain: "cyber",
    evidenceClass: "observed",
    keyMetric: "54/63 (86%) synthetic vulns found, 43/63 (68%) patched across 54M LOC; 45 min avg patch latency; ~$152/task",
    denominator: "63 planted synthetic vulnerabilities (+ 18 zero-days found, 11 patched) in competition repos",
    caveat: "Proves both discovery AND defense automate quickly; OpenSSF 2026 notes human verification & patch propagation remain bottlenecks.",
    url: "https://www.darpa.mil/news/2025/aixcc-results"
  },
  {
    id: "cnvd-crowdtest-2025",
    title: "《国内首次AI大模型众测结果揭晓》 (First Live LLM Vulnerability Crowdtest)",
    publisher: "China National Vulnerability Database (CNVD / CNCERT)",
    date: "2025-09",
    language: "ZH",
    domain: "cyber",
    evidenceClass: "observed",
    keyMetric: "559 white-hat researchers, 15 LLM products (10 vendors), 281 vulns (177 / >60% LLM-specific)",
    denominator: "Reported vulnerabilities during supervised domestic crowdtest",
    caveat: "Measures deployed model attack surface, not offensive national cyber capability.",
    url: "https://zc.cnvd.org.cn/news/info?id=174"
  },
  {
    id: "insilico-rentosertib-2025",
    title: "Rentosertib Phase 2a Trial in Idiopathic Pulmonary Fibrosis",
    publisher: "Nature Medicine (Insilico Medicine)",
    date: "2025",
    language: "EN",
    domain: "biomed",
    evidenceClass: "observed",
    keyMetric: "+98.4 mL FVC (95% CI 10.9–185.9) vs −20.3 mL placebo over 12 wks (n=71, 22 Chinese sites); Phase III started Sep 2026",
    denominator: "Randomized double-blind Phase 2a cohort (16/71 discontinued)",
    caveat: "Strongest AI-origin clinical progression, NOT yet FDA-approved as of Dec 8, 2026; not AlphaFold-derived.",
    url: "https://doi.org/10.1038/s41591-025-03743-2"
  },
  {
    id: "biomni-science-2026",
    title: "Biomni & Autonomous Molecular Lab Systems (AutoDNA)",
    publisher: "Science / Nature",
    date: "2026",
    language: "EN",
    domain: "biomed",
    evidenceClass: "observed",
    keyMetric: "Programmatic wet-lab protocol generation & robot execution (counterpoint: AFM agent study showed poor lab coordination)",
    denominator: "Scoped laboratory case studies",
    caveat: "Lowers marginal cost of individual assays; does not remove animal toxicology or multi-year human clinical trials.",
    url: "https://doi.org/10.1126/science.adz4351"
  },
  {
    id: "magnex-royce-2024",
    title: "MagNex Rare-Earth-Free Permanent Magnet Case Study",
    publisher: "University of Sheffield / Henry Royce Institute / Materials Nexus",
    date: "2024-06",
    language: "EN",
    domain: "science",
    evidenceClass: "official_claim",
    keyMetric: "~3 months design-synthesis-test cycle after screening >100M compositions (claimed 200x faster vs historical)",
    denominator: "Company/partner report comparing against decades-long historical alloy discovery",
    caveat: "No commercial kilotonne output demonstrated by Dec 2026; material cost != finished motor-system cost.",
    url: "https://sheffield.ac.uk/royce-institute/impact-and-outreach/impact/case-studies/collaboration-rapidly-develops-rare-earth-free-materials"
  },
  {
    id: "niron-2026",
    title: "Niron Magnetics Iron-Nitride Plant Milestones",
    publisher: "Niron Magnetics",
    date: "2026-09",
    language: "EN",
    domain: "science",
    evidenceClass: "official_claim",
    keyMetric: "Minnesota facility broke ground Mar 2026 targeting 1,500 tonnes/yr; up to $150M conditional US financing",
    denominator: "Planned nameplate facility output (separate technology from MagNex)",
    caveat: "Construction target as of Dec 8, 2026, not realized mass-production shipments.",
    url: "https://nironmagnetics.com/about/"
  },
  {
    id: "nedo-magnets-2024",
    title: "「経済安全保障重要技術育成プログラム」重希土フリー／レアアースフリー磁石開発",
    publisher: "NEDO (Japan)",
    date: "2024-07",
    language: "JP",
    domain: "science",
    evidenceClass: "official_claim",
    keyMetric: "State-funded rare-earth-free magnet + motor co-design program (2026 review: still R&D / recycling stage)",
    denominator: "National economic-security R&D program status",
    caveat: "Illustrates multi-year industrial transition even in an incumbent precision-magnet leader.",
    url: "https://www.nedo.go.jp/news/press/AA5_101765.html"
  },
  {
    id: "iter-lift-2026",
    title: "ITER Sector Module #6 Assembly & Twin Sub-Assembly Tools",
    publisher: "ITER Organization",
    date: "2026-07",
    language: "EN",
    domain: "science",
    evidenceClass: "observed",
    keyMetric: "~30-hour monitored lift (Jul 27–28, 2026) following 5–6 month sub-assembly tool plan",
    denominator: "Single sector-module mechanical landing milestone",
    caveat: "Mechanical milestone before welding, tritium qualification, or net electricity; no AI speedup claimed.",
    url: "https://www.iter.org/node/20687/millions-data-points-one-successful-lift"
  },
  {
    id: "anthropic-fable5-2026",
    title: "Redeploying Claude Fable 5 (June 2026 Export-Control Interruption)",
    publisher: "Anthropic (corroborated in SEC filings)",
    date: "2026-07-01",
    language: "EN",
    domain: "governance",
    evidenceClass: "observed",
    keyMetric: "June 12 export-control directive barred foreign-national access -> global suspension -> lifted June 30 (18 days)",
    denominator: "Calendar days of unintended broad access shock due to missing nationality verification",
    caveat: "Clean observed dual-use friction event; lost scientific output per day remains unmeasured (MISSING).",
    url: "https://www.anthropic.com/news/redeploying-fable-5"
  },
  {
    id: "deepseek-r1-2025",
    title: "DeepSeek-R1 Open-Weight Release & Distilled Family",
    publisher: "DeepSeek",
    date: "2025-01-20",
    language: "EN",
    domain: "governance",
    evidenceClass: "observed",
    keyMetric: "Open-weight release + 6 distilled models; legal global download lag < 1 day",
    denominator: "Release-to-availability time for publicly licensed weights",
    caveat: "Legal access lag is near zero, but hardware provisioning, integration, and verification lags remain separate.",
    url: "https://deepseek.com/en/news/deepseek-r1/"
  },
  {
    id: "rand-weights-2024",
    title: "Securing Artificial Intelligence Model Weights",
    publisher: "RAND Corporation (RRA2849-1)",
    date: "2024",
    language: "EN",
    domain: "governance",
    evidenceClass: "prior",
    keyMetric: "Security Levels SL1–SL5 vs Adversary Operational Capacities OC1–OC5",
    denominator: "Ordinal threat-capability taxonomy (NOT empirical theft probabilities)",
    caveat: "Cannot be converted into an annual '% theft probability' without unsupported assumptions.",
    url: "https://doi.org/10.7249/RRA2849-1"
  },
  {
    id: "cac-filings-2026",
    title: "《2025年生成式人工智能服务已备案信息公告》 & Unified Filing Notice (Nov 2026)",
    publisher: "Cyberspace Administration of China (CAC)",
    date: "2026-11-09",
    language: "ZH",
    domain: "governance",
    evidenceClass: "observed",
    keyMetric: "446 generative-AI services filed in 2025 (748 cumulative) + 435 registered apps",
    denominator: "Cumulative regulatory filings (does not measure quality or active usage)",
    caveat: "Shows structured deployment gate rather than prohibition; causal delay impact is missing.",
    url: "https://www.cac.gov.cn/2026-01/09/c_1769688009588554.htm"
  },
  {
    id: "pew-2025-ai",
    title: "How the US Public Views AI",
    publisher: "Pew Research Center",
    date: "2025-09",
    language: "EN",
    domain: "governance",
    evidenceClass: "observed",
    keyMetric: "50% more concerned than excited (up from 37% in 2021); 63% never expect to trust AI for major decisions",
    denominator: "Nationally representative US adult sample (n = 5,023)",
    caveat: "Attitude indicator; not directly comparable to non-probability online surveys in China.",
    url: "https://www.pewresearch.org/"
  },
  {
    id: "epoch-gate-2025",
    title: "GATE: Growth and AI Transition Endogenous Model",
    publisher: "Epoch AI",
    date: "2025-03",
    language: "EN",
    domain: "macro",
    evidenceClass: "estimated",
    keyMetric: "CES task aggregation (rho < 0) + endogenous compute/capital reinvestment can still yield rapid growth surges",
    denominator: "Global semi-endogenous task-automation model",
    caveat: "Authors warn default quantitative allocations are mechanistic, not calibrated near-term forecasts.",
    url: "https://epoch.ai/publications/gate"
  },
  {
    id: "jones-tonetti-2026",
    title: "Past Automation and Future AI: How Weak Links Tame the Growth Explosion",
    publisher: "NBER Working Paper w36050 (C. Jones & C. Tonetti)",
    date: "2026-11",
    language: "EN",
    domain: "macro",
    evidenceClass: "estimated",
    keyMetric: "Capital-performed tasks grew ~5 pp/yr faster than labor tasks since 1950; weak links slow the transition",
    denominator: "US historical automation calibration (speculative forward paths)",
    caveat: "Bridges explosive and normal-tech camps: explosion can be asymptotically possible yet empirically delayed.",
    url: "https://www.nber.org/papers/w36050"
  },
  {
    id: "acemoglu-2024",
    title: "The Simple Macroeconomics of AI",
    publisher: "NBER Working Paper w32487 (D. Acemoglu)",
    date: "2024",
    language: "EN",
    domain: "macro",
    evidenceClass: "estimated",
    keyMetric: "Upper estimate 0.66% 10-yr TFP level; preferred hard-task case <0.53% (~0.053 pp/yr)",
    denominator: "Hulten-theorem first-order 10-year US TFP level gain on existing tasks",
    caveat: "Designed for incremental changes; excludes new industries, scientific breakthroughs, or R&D feedback.",
    url: "https://www.nber.org/papers/w32487"
  },
  {
    id: "oecd-g7-2025",
    title: "Macroeconomic Productivity Gains from AI in G7 Economies",
    publisher: "OECD AI Papers No. 41",
    date: "2025",
    language: "EN",
    domain: "macro",
    evidenceClass: "estimated",
    keyMetric: "US annual labor-productivity growth: +0.41 pp (slow), +0.99 pp (medium), +1.28 pp (rapid)",
    denominator: "Annualized percentage-point labor-productivity contribution over 10 years (incl. capital deepening)",
    caveat: "Not directly comparable to Acemoglu's pure TFP level estimate without adjusting for capital deepening.",
    url: "https://doi.org/10.1787/a5319ab5-en"
  },
  {
    id: "cicc-2025-china",
    title: "AI Economics Summary — China 2035 Meta-Task Scenarios",
    publisher: "China International Capital Corporation (CICC)",
    date: "2025-11",
    language: "ZH",
    domain: "macro",
    evidenceClass: "estimated",
    keyMetric: "China 2035 GDP level +9.8% vs 2024 baseline (~0.8 pp/yr additional growth)",
    denominator: "Meta-task scenario model incorporating cost declines and deployment costs",
    caveat: "Research-house scenario estimate, not national-accounts observation.",
    url: "https://www.cicc.com/upload/file/2025/11/24/665738fd-2d9f-41cf-a577-37b33be9fa58.pdf"
  },
  {
    id: "fed-buildout-2026",
    title: "The AI Buildout and the Economy (FEDS Note)",
    publisher: "Board of Governors of the Federal Reserve System",
    date: "2026-07-17",
    language: "EN",
    domain: "macro",
    evidenceClass: "estimated",
    keyMetric: "2026 Q1 SAAR GDP proxy: +1.18 pp gross selected capex minus 0.45 pp computer imports = +0.73 pp net",
    denominator: "Annualized QoQ real US GDP growth contributions (software +0.53, PC/equip +0.59, DC +0.03, power +0.03, NX -0.45)",
    caveat: "Broad IT/AI proxy (includes non-AI software and hardware); imported chips do not add net US GDP.",
    url: "https://www.federalreserve.gov/econres/notes/feds-notes/the-ai-buildout-and-the-economy-publicly-available-data-to-assess-ais-impact-20260717.html"
  },
  {
    id: "nbs-2026-q3",
    title: "China Q1–Q3 2026 National Accounts & IT Value Added",
    publisher: "National Bureau of Statistics of China (NBS)",
    date: "2026-10-19",
    language: "ZH",
    domain: "macro",
    evidenceClass: "observed",
    keyMetric: "RMB 107.11T (+4.6% YoY: 2.1 pp C, 1.3 pp I, 1.2 pp NX); IT/software VA RMB 5.85T (+10.4% YoY)",
    denominator: "Official quarterly real GDP and expenditure contributions",
    caveat: "No AI-specific GDP decomposition published; production-side IT VA cannot be added onto expenditure shares.",
    url: "https://www.stats.gov.cn/xxgk/jd/sjjd2020/202610/t20261019_1965647.html"
  },
  {
    id: "nvidia-fy27q3",
    title: "NVIDIA FY2026 & Q3 FY2027 Financial Results",
    publisher: "NVIDIA Corporation",
    date: "2026-11",
    language: "EN",
    domain: "macro",
    evidenceClass: "observed",
    keyMetric: "FY2026 revenue $215.9B; Q3 FY2027 single-quarter data-center revenue $107.6B",
    denominator: "Audited / filed corporate revenue (GAAP/reported)",
    caveat: "Accounting profit and scale indicate strong upstream supplier surplus, not pure monopoly rent.",
    url: "https://investor.nvidia.com/news/press-release-details/2026/NVIDIA-Announces-Financial-Results-for-Third-Quarter-Fiscal-2027/"
  },
  {
    id: "powell-2006",
    title: "War as a Commitment Problem",
    publisher: "International Organization (R. Powell)",
    date: "2006",
    language: "EN",
    domain: "governance",
    evidenceClass: "prior",
    keyMetric: "Large, rapid anticipated shifts in relative coercive power can break bargains even when absolute welfare rises",
    denominator: "Formal bargaining theory mechanism",
    caveat: "Analytical IR mechanism explaining preventive instability, not a prediction that conflict is inevitable.",
    url: "https://doi.org/10.1017/S0020818306060061"
  },
  {
    id: "acm-dr-compute-2026",
    title: "Synthesis: From Compute Stock to State-Usable Capability (Dec 8, 2026)",
    publisher: "ACM Research Archive (in-repo)",
    date: "2026-12-08",
    language: "EN",
    domain: "compute",
    evidenceClass: "prior",
    keyMetric: "4-layer crisis throughput decomposition: jurisdiction, legal reach, contractual access, re-taskability",
    denominator: "Structured synthesis of primary statutes, filings, and Epoch/CTS/NERC/CAICT evidence",
    caveat: "Stored at research/deep-research/2026-12/2026-12-08-compute-to-state-command.md.",
    url: "https://github.com/yippy141/AI-Carrying-Capacity"
  },
  {
    id: "acm-dr-domains-2026",
    title: "Synthesis: Empirical Conversion Across Strategic Domains (Dec 8, 2026)",
    publisher: "ACM Research Archive (in-repo)",
    date: "2026-12-08",
    language: "EN",
    domain: "industry",
    evidenceClass: "prior",
    keyMetric: "6-term additive delivery-time framework and elicited P10/P50/P90 priors",
    denominator: "Structured synthesis of defense, cyber, biomed, materials, and governance primary records",
    caveat: "Stored at research/deep-research/2026-12/2026-12-08-empirical-domain-conversion.md.",
    url: "https://github.com/yippy141/AI-Carrying-Capacity"
  }
];

export const SOURCE_MAP: Record<string, SourceRecord> = Object.fromEntries(
  SOURCES_V2.map((s) => [s.id, s])
);

export const MACRO_BENCHMARKS = [
  { label: "Acemoglu (hard tasks)", annualPp: 0.053, metric: "TFP (~0.53% 10-yr level)", country: "US", sourceId: "acemoglu-2024", evidenceClass: "estimated" as EvidenceClass },
  { label: "OECD G7 — slow adoption", annualPp: 0.41, metric: "Labor productivity / yr", country: "US", sourceId: "oecd-g7-2025", evidenceClass: "estimated" as EvidenceClass },
  { label: "Fed Q1 2026 net capex proxy", annualPp: 0.73, metric: "Expenditure I net of NX (NOT TFP)", country: "US", sourceId: "fed-buildout-2026", evidenceClass: "estimated" as EvidenceClass },
  { label: "CICC China 2035 baseline", annualPp: 0.8, metric: "GDP growth (~+9.8% level)", country: "CN", sourceId: "cicc-2025-china", evidenceClass: "estimated" as EvidenceClass },
  { label: "OECD G7 — medium", annualPp: 0.99, metric: "Labor productivity / yr", country: "US", sourceId: "oecd-g7-2025", evidenceClass: "estimated" as EvidenceClass },
  { label: "OECD G7 — rapid (mobile-like)", annualPp: 1.28, metric: "Labor productivity / yr", country: "US", sourceId: "oecd-g7-2025", evidenceClass: "estimated" as EvidenceClass }
];

export const VALUE_CAPTURE_STACK = [
  { layer: "Lithography", anchor: "ASML: €32.7B sales, 52.8% gross margin, 48 EUV systems (2025)", leverage: "Equipment denial & service dependence", erosion: "Indigenous substitution", bottleneckScore: 5 },
  { layer: "Leading-edge fabs", anchor: "TSMC: $122.4B revenue, $55.2B net income, 50.8% op margin (2025)", leverage: "Foundry allocation & physical location", erosion: "Geographic diversification", bottleneckScore: 5 },
  { layer: "Accelerator design", anchor: "NVIDIA: $215.9B FY26 rev; $107.6B data-center in Q3 FY27 alone", leverage: "CUDA lock-in & chip export licenses", erosion: "Custom ASICs / Ascend stack", bottleneckScore: 5 },
  { layer: "Power & grid gear", anchor: "DOE: transformers 2+ yr lead (4–9x price); CCGT up to 6 yr", leverage: "Time-to-power & queue position", erosion: "Modular BTM & new transmission", bottleneckScore: 4 },
  { layer: "Hyperscalers / cloud", anchor: "Alphabet $91.4B capex (2025); top-5 tech >$400B capex", leverage: "Capital scale & remote-access rules", erosion: "Multi-cloud / sovereign hubs", bottleneckScore: 4 },
  { layer: "Frontier model labs", anchor: "Epoch: OpenAI ~1.7M H100e (1.9 GW); top 5 <50% global compute", leverage: "Frontier capability & safety gating", erosion: "Open weights & distillation", bottleneckScore: 3 },
  { layer: "Enterprise adopters", anchor: "US BTOS: 18% any use; 57% of users in only 1–3 functions", leverage: "Workflow redesign & proprietary data", erosion: "Weak execution / vendor pricing", bottleneckScore: 2 }
];

export const HISTORICAL_PRECEDENTS = [
  {
    caseName: "Factory Electrification",
    period: "1880s–1920s",
    inventorVsWinner: "Delay of ~40 years before US manufacturing TFP broke out",
    lesson: "Swapping steam engines for electric motors while keeping belt-and-shaft layouts yielded tiny gains. Payoff arrived only after reorganizing floor plans around unit drive (Paul David, 1990)."
  },
  {
    caseName: "Synthetic Dyes",
    period: "1856–1900",
    inventorVsWinner: "Invented in Britain (Perkin) -> ~85% world share in Germany by 1900",
    lesson: "Germany captured the downstream industry through research universities, trained industrial chemists, process engineering, and patent institutions — not first invention."
  },
  {
    caseName: "PC Modularization",
    period: "1981–1995",
    inventorVsWinner: "IBM pioneered mainframe + PC -> rents migrated to Microsoft & Intel",
    lesson: "When an end-product layer commoditizes under open interfaces, margins migrate to the least substitutable complementary bottleneck."
  },
  {
    caseName: "Reconnaissance-Strike Complex",
    period: "1970s–1991",
    inventorVsWinner: "Theorized in USSR -> operationally deployed by US (1991 Gulf War)",
    lesson: "Conceptual foresight did not equal military conversion. Only ~8% of 1991 munitions were precision-guided, yet the integrated kill chain transformed outcomes."
  }
];

export const MISSINGNESS_MATRIX: Array<{
  variable: string;
  us: EvidenceClass;
  cn: EvidenceClass;
  allies: EvidenceClass;
  note: string;
}> = [
  { variable: "Installed accelerator stock (B300e / H100e)", us: "estimated", cn: "estimated", allies: "estimated", note: "CTS 80% CI 7–17x; Epoch customs 7.6x." },
  { variable: "Memory-bandwidth-adjusted compute", us: "estimated", cn: "estimated", allies: "missing", note: "CTS reports 5.6x installed ratio vs 11x peak FLOP." },
  { variable: "Lab split: R&D vs inference GPU-hours", us: "estimated", cn: "missing", allies: "missing", note: "Epoch gives 60–80% inference band for leading labs." },
  { variable: "Defense / cyber dedicated compute share", us: "missing", cn: "missing", allies: "missing", note: "Classified; JWCC ceiling != active GPU share." },
  { variable: "Safety / alignment compute share", us: "missing", cn: "missing", allies: "missing", note: "Bundled inside lab R&D (VCAD aims to fix this)." },
  { variable: "Crisis-mobilizable % of commercial cloud", us: "missing", cn: "missing", allies: "missing", note: "Statutory authority observed; operational % unknown." },
  { variable: "Cluster active GPU duty cycle", us: "missing", cn: "estimated", allies: "missing", note: "China reports rack occupancy (~30–75%), not duty cycle." },
  { variable: "Data-center grid load & request pipeline", us: "estimated", cn: "official_claim", allies: "estimated", note: "NERC 41.8 GW; China 170 TWh (2025)." },
  { variable: "Firm AI adoption depth (multi-function)", us: "observed", cn: "missing", allies: "observed", note: "US BTOS, ECB SAFE; China NBS is binary above-scale." },
  { variable: "Industrial robot density (per 10k workers)", us: "observed", cn: "observed", allies: "observed", note: "IFR World Robotics 2025: US 307, CN 166 (revised)." },
  { variable: "AI-origin drugs approved (Phase III -> FDA)", us: "missing", cn: "missing", allies: "missing", note: "Zero post-AlphaFold approvals completed by Dec 8, 2026." },
  { variable: "Kilotonne rare-earth-free magnet output", us: "missing", cn: "missing", allies: "missing", note: "Niron 1,500 t/y under construction; MagNex lab stage." },
  { variable: "Model-weight theft annual probability", us: "missing", cn: "missing", allies: "missing", note: "RAND OC1–OC5 is ordinal threat class, not frequency." },
  { variable: "AI-specific national-accounts TFP", us: "missing", cn: "missing", allies: "missing", note: "Neither BEA nor NBS publishes an AI satellite account." }
];

export const SIGNPOSTS_2028 = [
  {
    id: "SP-01",
    title: "Software and cyber productivity move before heavy physical output",
    horizon: "By Q4 2028",
    ownerPrior: "55–65% (provisional author range)",
    resolution: "Controlled developer uplift studies show >= +35% sustained end-to-end task gains while US 155mm/shipyard or civil construction output per worker shows < +5% trend break absent capital additions.",
    wouldFalsify: "Heavy physical manufacturing or construction TFP surging simultaneously through robotics/modularization without proportional capital ramp."
  },
  {
    id: "SP-02",
    title: "Post-Feb 2027 remote-access rule tests China's compute adaptation",
    horizon: "By Q4 2027",
    ownerPrior: "Open (pending author elicitation)",
    resolution: "After the BIS §744.24 90-day window expires on 17 Feb 2027, track whether open-weight Chinese models maintain a <= 6-month capability lag on held-out evaluations (Epoch MirrorCode / FrontierSWE).",
    wouldFalsify: "Chinese frontier capability falling > 18 months behind (favors Compute Maximalist) or reaching parity purely on domestic silicon (favors China Diffusion)."
  },
  {
    id: "SP-03",
    title: "Fusion analysis and plasma control run ahead of materials qualification",
    horizon: "By Q4 2028",
    ownerPrior: "70–85% (provisional author range)",
    resolution: "Multiple new AI control/simulation deployments across tokamaks with zero shortening of certified neutron-irradiation qualification schedules for structural first-wall alloys.",
    wouldFalsify: "A licensed nuclear regulator accepting simulation-led material qualification in place of physical irradiation exposure years."
  },
  {
    id: "SP-04",
    title: "First AI-origin therapeutic Phase III readout vs affordability lag",
    horizon: "By Q4 2028",
    ownerPrior: "Open (pending author elicitation)",
    resolution: "Track rentosertib (NCT07687459) and Isomorphic clinical trial entries: separate time-to-trial completion from post-approval reimbursement coverage across US, EU, and China NRDL.",
    wouldFalsify: "Multiple AI-origin oncology drugs completing Phase I through FDA approval in under 3.5 years total."
  }
];
