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
  isInternalSynthesis?: boolean;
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
    keyMetric:
      "End-2026: 73x allied fab (21M vs 0.3M B300e), 11x installed (7–17x), 8.1x company use (5.2–12.1x; end-2025 5.5M vs 0.95M = 5.8x; end-2024 5.2x)",
    denominator: "Dense 8-bit FP8/INT8 normalized to Nvidia B300 equivalents (end-2026 projection)",
    caveat:
      "Memory-bandwidth ratios narrow to 44x fab, 5.6x installed, and 4.9x company use (80% CI 3.3–7.0x, Appendix G). Appendix F estimates ~330k B300e (15%, 80% CI 8–24%) of Chinese company use at risk under the Nov 19, 2026 BIS rule.",
    url: "https://techstatecraft.org/compute/"
  },
  {
    id: "epoch-chips-2026",
    title: "AI Chip Sales, Imports & Customs Arrivals Data",
    publisher: "Epoch AI",
    date: "2026-12",
    language: "EN",
    domain: "compute",
    evidenceClass: "estimated",
    keyMetric:
      "Nvidia 63%, Google 25%, Amazon 5%, AMD 4%, Huawei 3% (Q2 2026); 19.8M vs 2.6M H100e arrivals (~7.6x); Nvidia ~23M vs Huawei ~0.88M H100e (~25x)",
    denominator: "Cumulative shipments / customs-based arrivals in H100-equivalents (2022–Jun 2026)",
    caveat: "China arrival range is wide (1.9–4.2M H100e). H100e omits CUDA vs Ascend CANN software-stack performance gaps.",
    url: "https://epoch.ai/data/ai-chip-imports"
  },
  {
    id: "epoch-rd-compute-2025",
    title: "How Much of OpenAI's R&D Compute Went to Final Training Runs?",
    publisher: "Epoch AI (Gradient Updates)",
    date: "2025",
    language: "EN",
    domain: "compute",
    evidenceClass: "estimated",
    keyMetric: "Final named training runs accounted for ~9.6% of OpenAI's 2024 R&D compute spending (experiments & ablations dominate)",
    denominator: "Share of OpenAI 2024 R&D compute spending (narrower than total corporate R&D spend)",
    caveat: "Single-lab estimate for 2024; does not measure fleet-wide national R&D shares across all US or Chinese labs.",
    url: "https://epoch.ai/gradient-updates/r-and-d-vs-training-compute"
  },
  {
    id: "larsen-dean-2026",
    title: "Pacing AI via Compute Reallocation (VCAD)",
    publisher: "The AI Futures Project (Larsen & Dean)",
    date: "2026-11-18",
    language: "EN",
    domain: "compute",
    evidenceClass: "prior",
    keyMetric:
      "Headline 15% R&D cap from Jan 2027 delays SAR ~4–6 mo and TED-AI ~5–9 mo (under 3x R&D cut); alpha = 0.4–0.6; robust audit error ~6 pp",
    denominator: "Capabilities R&D share of frontier lab H100-equivalent GPU-hours",
    caveat: "Modified AI Futures Model runs and policy judgment; assumes workload logging and independent verification across top labs.",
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
    keyMetric: "Upstream timelines & takeoff model; tornado sensitivity, parameter correlations, and METR backcasting across dated author presets",
    denominator: "Effective compute (E) and automated coding / research taste milestones",
    caveat: "Models AI R&D feedback inside frontier labs; supplies no direct mapping to downstream physical sectors.",
    url: "https://www.aifuturesmodel.com/analysis"
  },
  {
    id: "bis-ear-744-2026",
    title: "EAR §744.24 Remote Access Interim Rule & Dec 2026 FAQ",
    publisher: "U.S. Bureau of Industry and Security",
    date: "2026-11-19",
    language: "EN",
    domain: "governance",
    evidenceClass: "observed",
    keyMetric: "12M aggregate TPP authorization threshold under §744.24; 90-day transition window for specified existing activities ends 17 Feb 2027",
    denominator: "Regulatory authorization requirement (case-by-case licensing, not an unconditional ban on all remote compute)",
    caveat: "Legal event is observed; actual share of Chinese remote rentals denied or replaced after Feb 2027 is an empirical unknown (CTS Appendix F prior: 15%, 80% CI 8–24%).",
    url: "https://www.bis.gov/media/documents/faq-12.1.2026.pdf"
  },
  {
    id: "prc-ndml-2026",
    title: "《中华人民共和国国防动员法》 (Revised National Defense Mobilization Law, Articles 63–64)",
    publisher: "Standing Committee of the National People's Congress (PRC)",
    date: "2026-08-28",
    language: "ZH",
    domain: "governance",
    evidenceClass: "observed",
    keyMetric:
      "Articles 63–64 authorize county-level and above governments to requisition civilian facilities/equipment upon formal mobilization when reserves cannot meet demand",
    denominator: "National statutory authority during formally ordered defense mobilization",
    caveat: "Nov 3, 2026 China National Defense News cautions that compute-specific requisition procedures, standards, and compensation remain under construction. Does not quantify a 30-day delivery share.",
    url: "https://jlrf.jl.gov.cn/fgzc/flfggz/202608/t20260831_3667043.html"
  },
  {
    id: "caict-2026-bluebook",
    title: "《综合算力指数蓝皮书 (2025年)》",
    publisher: "China Academy of Information and Communications Technology (CAICT)",
    date: "2026-01",
    language: "ZH",
    domain: "compute",
    evidenceClass: "official_claim",
    keyMetric:
      "Adds '模力' model sub-index; defines 上架率 strictly as occupied standard racks divided by fitted-out racks (only 7 provinces >75% in Sep 2026)",
    denominator: "Composite provincial index points and physical rack occupancy (NOT active GPU duty cycle)",
    caveat: "Occupied racks can hold idle accelerators; cannot be equated with sustained training utilization.",
    url: "https://www.caict.ac.cn/kxyj/qwfb/bps/202601/P020260108609145818593.pdf"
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
    caveat: "Excludes China; arithmetic aggregation allows governance signatures to offset absent compute infrastructure; 2025 cloud indicator caps at 1 top-tier region.",
    url: "https://doi.org/10.1787/32c01014-en"
  },
  {
    id: "nerc-2026-largeload",
    title: "Notice of Filing — Large-Load Registry Criteria (Aterio Inventory)",
    publisher: "North American Electric Reliability Corporation (NERC)",
    date: "2026-06",
    language: "EN",
    domain: "energy",
    evidenceClass: "estimated",
    keyMetric: "41.8 GW estimated active US data-center load + 37.7 GW under construction for end-2027 (79.5 GW combined, Aterio inventory)",
    denominator: "Third-party project inventory of US megawatt load (not a metered national census)",
    caveat: "Separate from ERCOT's Nov 2026 RFI survey (177 GW requested peak interconnection load) and BTM gas announcements.",
    url: "https://www.nerc.com/globalassets/who-we-are/legal--regulatory/ca/filings--orders/2026/notice-of-filing-of-nerc-registry-criteria-clo-clop_nb.pdf"
  },
  {
    id: "bpc-btm-2026",
    title: "Why Data Centers Are Going Behind-the-Meter",
    publisher: "Bipartisan Policy Center (citing RBC May 2026 & Cleanview mid-2026)",
    date: "2026-12",
    language: "EN",
    domain: "energy",
    evidenceClass: "estimated",
    keyMetric: "101 GW announced US BTM natural-gas projects (RBC May 2026) vs ~2 GW operating (Cleanview midyear; nearly doubled by Oct 2026 update)",
    denominator: "Nameplate announced vs operating behind-the-meter gas projects (two separate inventories/dates)",
    caveat: "Nameplate gas MW exceeds firm deliverable load because on-site systems require 30–70% redundancy (IEA).",
    url: "https://bipartisanpolicy.org/explainer/why-data-centers-are-going-behind-the-meter/"
  },
  {
    id: "ercot-rfi-2026",
    title: "ERCOT Large-Load Community Impact & Interconnection RFI Update",
    publisher: "ERCOT",
    date: "2026-11-05",
    language: "EN",
    domain: "energy",
    evidenceClass: "official_claim",
    keyMetric: "~177 GW of requested peak large-load interconnection capacity in ERCOT",
    denominator: "Preliminary non-binding RFI and interconnection requests (NOT contracted or probability-weighted firm load)",
    caveat: "Many developers submit duplicate requests across sites; cannot be treated as a commissioning forecast.",
    url: "https://www.ercot.com/files/docs/2026/11/05/Community-Impact-RFI-PUC-Update.pdf"
  },
  {
    id: "nea-china-power-2026",
    title: "China Data-Center Electricity Use & 2030 Demand Forecast",
    publisher: "National Energy Administration (PRC)",
    date: "2026-05-29",
    language: "ZH",
    domain: "energy",
    evidenceClass: "official_claim",
    keyMetric: "~170 TWh data-center consumption in 2025 (~1.6% of national use); 2030 official forecast ~800 TWh; 20 UHVDC lines delivered 705.3 TWh in 2024",
    denominator: "National annual electricity consumption (TWh) and UHVDC annual transmission deliveries",
    caveat: "Annual TWh totals and solar absorption rates do not establish firm deliverable MW at eastern compute campuses during winter peak hours.",
    url: "https://www.nea.gov.cn/20260529/18c09743776c4dddb55288ceea38b8b1/c.html"
  },
  {
    id: "iea-powering-ai-2026",
    title: "Energy and AI / Powering Artificial Intelligence",
    publisher: "International Energy Agency (IEA)",
    date: "2026",
    language: "EN",
    domain: "energy",
    evidenceClass: "estimated",
    keyMetric: "Data-center electricity use +17% in 2025; top-5 tech firm capex >$400B in 2025; on-site reliable gas requires 30–70% redundant nameplate",
    denominator: "Global data-center electricity demand and corporate capital expenditure",
    caveat: "Transmission optimization scenarios assume widespread utility adoption, not marginal return to extra forecast compute.",
    url: "https://www.iea.org/reports/key-questions-on-energy-and-ai/executive-summary"
  },
  {
    id: "noaa-aigfs-2026",
    title: "NOAA Deploys New Generation of AI-Driven Global Weather Models",
    publisher: "National Oceanic and Atmospheric Administration (NOAA)",
    date: "2025",
    language: "EN",
    domain: "energy",
    evidenceClass: "observed",
    keyMetric: "One 16-day AIGFS forecast uses ~0.3% of the compute of operational physics-based GFS (mixed performance on tropical cyclone intensity)",
    denominator: "Per-run single-forecast compute cost relative to incumbent numerical weather prediction",
    caveat: "Demonstrates that high-value operational forecasting does not scale monotonically with million-GPU national fleets.",
    url: "https://www.noaa.gov/news-release/noaa-deploys-new-generation-of-ai-driven-global-weather-models"
  },
  {
    id: "nrel-solar-forecast",
    title: "Getting Brighter: Impacts of Improved Day-Ahead Solar Forecasts",
    publisher: "NREL / Berkeley Lab (Kahrl et al., Renewable Energy)",
    date: "2026-03",
    language: "EN",
    domain: "energy",
    evidenceClass: "estimated",
    keyMetric: "$0.13/MWh of load saved ($87M/yr in 2023 USD) in a modeled high-solar, high-storage US Southeast portfolio",
    denominator: "Production-cost model savings per MWh of load (separate study from NOAA AIGFS)",
    caveat: "Modeled dispatch/fuel savings; does not establish extra scarce-hour MWh delivered or return to incremental national GPU supply.",
    url: "https://research-hub.nlr.gov/en/publications/getting-brighter-impacts-of-improved-day-ahead-solar-forecasts-in/"
  },
  {
    id: "army-155mm-2025",
    title: "Departing Project Manager Reflects on 155mm Artillery Modernization",
    publisher: "U.S. Army",
    date: "2025",
    language: "EN",
    domain: "industry",
    evidenceClass: "observed",
    keyMetric: "Monthly 155mm production capacity expanded from ~14,000 (early 2022) to 40,000 rounds/month (Dec 2024, ~34 mo); $4.6B modernization; selected acquisition timelines shortened 75–90%",
    denominator: "Army-reported monthly projectile production capacity (distinct from delivered output and acquisition-process timeline cuts)",
    caveat: "Historical mobilization surge without an AI treatment or control group; energetics, propellant, and machine tools governed physical ramp.",
    url: "https://www.army.mil/article/283870/departing_project_manager_reflects_on_historic_achievements"
  },
  {
    id: "eu-asap-2024",
    title: "Act in Support of Ammunition Production (ASAP) & Dec 2025 Council Delivery Statement",
    publisher: "European Commission / Council of the EU",
    date: "2025-12-15",
    language: "EN",
    domain: "industry",
    evidenceClass: "official_claim",
    keyMetric: "Mar 2024 EC targeted 2M/yr capacity (€500M ASAP: €248M powder, €124M explosives); Dec 2025 Council reported ~2M rounds delivered to Ukraine (after missing 1M in 12 mo)",
    denominator: "Separate Commission production-capacity target (Mar 2024) vs EU pledge delivery tally (Dec 2025)",
    caveat: "Delivery statements do not isolate domestic European manufacturing location or date from third-country purchases.",
    url: "https://www.consilium.europa.eu/en/meetings/fac/2025/12/15/"
  },
  {
    id: "diu-prime-2025",
    title: "PRIME USV: Prototype-to-Production Unmanned Maritime Capability",
    publisher: "U.S. Defense Innovation Unit (DIU)",
    date: "2025-05",
    language: "EN",
    domain: "industry",
    evidenceClass: "official_claim",
    keyMetric: "<15 months solicitation to production transition (>200 units ordered, 66 fielded in 2025); 50–70% faster than >6-yr legacy pathway",
    denominator: "Calendar months from Jan 2024 solicitation to May 2025 transition (contractual due counts not disclosed)",
    caveat: "Modular commercially adjacent maritime platforms; fielding ratio (66/200) is not an on-time acceptance rate.",
    url: "https://www.diu.mil/latest/prime-usv-diu-achieves-unprecedented-speed-and-scale-in-unmanned-maritime-capability"
  },
  {
    id: "gao-shipbuilding-2025",
    title: "Shipbuilding and Repair: Navy Needs a Strategic Approach for Industrial Base Investments (GAO-25-106286)",
    publisher: "U.S. Government Accountability Office",
    date: "2025-03",
    language: "EN",
    domain: "industry",
    evidenceClass: "observed",
    keyMetric: "Budgets nearly doubled over ~20 yrs without larger fleet; 0 of 7 yards on track; 3–5 yrs for new hires to reach skilled-trade proficiency",
    denominator: "Reviewed US major shipbuilders and critical trade onboarding (new hires, distinct from shift reassignments)",
    caveat: "Submarine Industrial Base program reached 3.8M outsourced labor-hours in 2025 (goal ~14M by 2030), showing partial supply expansion.",
    url: "https://www.gao.gov/products/gao-25-106286"
  },
  {
    id: "ifr-robots-2026",
    title: "World Robotics 2026 — Global Robot Density Report (2025 Operational Stock)",
    publisher: "International Federation of Robotics (IFR)",
    date: "2026-11",
    language: "EN",
    domain: "industry",
    evidenceClass: "observed",
    keyMetric: "2025 density: US 323 (+5.2% vs 2024's 307, rank 8th), China 193 (+16.3% vs 2024's 166, rank 19th; +147% since 2020), Global avg 152",
    denominator: "Operational industrial robots per 10,000 manufacturing employees (incorporating China's revised >120M workforce census)",
    caveat: "Hardware density tracks installed industrial robots, not autonomous AI software integration or accepted good output.",
    url: "https://ifr.org/ifr-press-releases/news/robot-density-surges-in-europe-asia-and-americas"
  },
  {
    id: "faa-cert-guidance",
    title: "Aircraft Airworthiness & Type Certification Timelines",
    publisher: "Federal Aviation Administration (FAA) / EASA",
    date: "2025",
    language: "EN",
    domain: "industry",
    evidenceClass: "observed",
    keyMetric: "New civil transport aircraft type certification: 5–9 years (FAA), typical 5 years (EASA); amended type: 3–5 years",
    denominator: "Calendar years from certification project start to regulatory type approval",
    caveat: "Historical program range reflecting flight-test and safety-assurance requirements, not an immutable mathematical constant.",
    url: "https://www.faa.gov/aircraft/air_cert/airworthiness_certification"
  },
  {
    id: "metr-uplift-2026",
    title: "Developer Productivity RCT (2025), Feb 2026 Uplift Update & Maintainer PR Audit",
    publisher: "METR",
    date: "2026-03-10",
    language: "EN",
    domain: "cyber",
    evidenceClass: "observed",
    keyMetric:
      "Early-2025 RCT: 19% slower (246 tasks, 16 devs); Feb 2026 update: +4% and +18% across two differently selected cohorts (explicitly flagged unreliable); Mar 2026 audit: maintainer merges averaged 24 pp below automated benchmark pass rates",
    denominator: "End-to-end developer completion time and real-repository PR merge decisions",
    caveat: "Cohort selection makes Feb 2026 estimates unreliable as a general national coding uplift; benchmark pass != production merge.",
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
    keyMetric: "Historical 50%-horizon doubling ~7 months; GPT-5 ~2h17m at 50% success",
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
    keyMetric: "Avg 1.7 steps (GPT-4o) to 9.8 steps (Opus 4.6) at 10M tokens; 10x token budget raised progress up to 59% (15.6 avg); best single run 22/32",
    denominator: "Completed steps inside controlled corporate cyber-range scenarios",
    caveat: "Demonstrates test-time compute scaling inside controlled ranges; does not directly measure real-world defended network outcomes.",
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
    keyMetric: "Aggregate finals: 54/63 (86%) synthetic vulns found, 43/63 (68%) patched across 54M LOC; 45 min mean patch-submission time; ~$152/task",
    denominator: "Aggregate competition results across 63 planted vulnerabilities (+ 18 zero-days found, 11 patched)",
    caveat: "Measures competition patch submission, not enterprise patch acceptance, regression testing, and fleet-wide propagation.",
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
    caveat: "Event observation of deployed model attack surface, not national offensive cyber capacity.",
    url: "https://zc.cnvd.org.cn/news/info?id=174"
  },
  {
    id: "insilico-rentosertib-2025",
    title: "Rentosertib Phase 2a Trial in Idiopathic Pulmonary Fibrosis & Phase III Registry",
    publisher: "Nature Medicine (Insilico Medicine) / ClinicalTrials.gov",
    date: "2025",
    language: "EN",
    domain: "biomed",
    evidenceClass: "observed",
    keyMetric:
      "+98.4 mL 12-week FVC change (95% CI 10.9–185.9) in the 18-patient 60 mg QD arm vs −20.3 mL in 17 placebo (71 randomized across 4 arms; safety primary endpoint; 16/71 discontinued); Phase III NCT07687459 est. primary completion Oct 30, 2029",
    denominator: "Within-arm 12-week secondary efficacy change in highest-dose arm of 4-arm safety trial (IPF, NOT oncology)",
    caveat: "Not AlphaFold-derived; not FDA-approved by Dec 8, 2026; 52-week Phase III endpoint illustrates calendar human follow-up floors.",
    url: "https://doi.org/10.1038/s41591-025-03743-2"
  },
  {
    id: "biomni-science-2026",
    title: "Biomni: A General-Purpose Biomedical AI Agent",
    publisher: "Science / PubMed",
    date: "2026",
    language: "EN",
    domain: "biomed",
    evidenceClass: "observed",
    keyMetric: "Demonstrated tool integration and experimentally testable protocol execution across biomedical assay tasks",
    denominator: "Scoped laboratory benchmark and protocol tasks (separate from autonomous DNA synthesis studies)",
    caveat: "Lowers marginal bench task cost; does not identify elapsed time saved across full preclinical or multi-year clinical trial programs.",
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
    keyMetric: "~3 months design-synthesis-characterization cycle after screening >100M compositions (claimed 200x faster vs historical)",
    denominator: "Partner case study for laboratory candidate synthesis and magnetic characterization",
    caveat: "No commercial kilotonne output or automotive motor-duty qualification demonstrated by Dec 2026.",
    url: "https://sheffield.ac.uk/royce-institute/impact-and-outreach/impact/case-studies/collaboration-rapidly-develops-rare-earth-free-materials"
  },
  {
    id: "niron-2026",
    title: "Niron Magnetics Iron-Nitride Facility Groundbreaking (Sep 2025), Steel Raising (Sep 2026) & Site Search (Mar 2026)",
    publisher: "Niron Magnetics",
    date: "2026-09",
    language: "EN",
    domain: "science",
    evidenceClass: "official_claim",
    keyMetric: "Sartell, Minnesota facility broke ground Sep 26, 2025 and marked steel raising Sep 10, 2026 (targeting 1,500 tonnes/yr at full operation); Mar 2026 announced site search for a separate high-volume plant",
    denominator: "Company construction milestone and nameplate target (separate technology from MagNex; distinct from accepted commercial shipments)",
    caveat: "Facility target still under construction as of Dec 8, 2026; commercial tonnage and customer motor-duty qualification remain ahead.",
    url: "https://nironmagnetics.com/niron-magnetics-changes-game-by-breaking-ground-on-rare-earth-free-magnet-facility/"
  },
  {
    id: "nedo-magnets-2024",
    title: "「経済安全保障重要技術育成プログラム」重希土フリー／レアアースフリー磁石開発",
    publisher: "NEDO (Japan)",
    date: "2024-07",
    language: "JP",
    domain: "science",
    evidenceClass: "official_claim",
    keyMetric: "State-funded heavy-rare-earth-free and rare-earth-free magnet + motor co-design program (2026 review: still R&D / recycling stage)",
    denominator: "National economic-security R&D program status",
    caveat: "Shows multi-year commercial scale-up lag even inside an incumbent precision-magnet leader (separate from electrically excited rotors).",
    url: "https://www.nedo.go.jp/news/press/AA5_101765.html"
  },
  {
    id: "iter-lift-2026",
    title: "ITER Sector Module #1 Lift (Sixth Installed) & Twin Sub-Assembly Tools",
    publisher: "ITER Organization",
    date: "2026-07",
    language: "EN",
    domain: "science",
    evidenceClass: "observed",
    keyMetric: "~30-hour monitored lift of sector module #1 (sixth of nine installed, Jul 27–28, 2026); parallel sub-assembly times improved from 7.4 mo (#7) to 5.5 mo (#4) via team learning",
    denominator: "Single sector-module mechanical installation milestone (before vessel-closure welding after 9th module)",
    caveat: "Mechanical assembly milestone driven by ordinary industrial learning-by-doing, not AI speedup or net electricity.",
    url: "https://www.iter.org/node/20687/millions-data-points-one-successful-lift"
  },
  {
    id: "ifmif-dones-2024",
    title: "Neutronic Assessment of the IFMIF-DONES HFTM Specimen Stack Distribution",
    publisher: "Fusion Engineering and Design (Álvarez et al.)",
    date: "2024-03",
    language: "EN",
    domain: "science",
    evidenceClass: "estimated",
    keyMetric: "High Flux Test Module (40 MeV / 125 mA deuteron beam) models fusion-relevant neutron damage dose rates (dpa) across realistic packed specimen stacks",
    denominator: "Neutronic damage-dose calculation per full-power year (distinct from elapsed calendar years, which add facility availability, handling, and post-irradiation examination)",
    caveat: "Full-power irradiation years (2.5–3 FPY for 20–50 dpa structural targets) are strictly shorter than elapsed calendar qualification time once facility duty factor and PIE are included.",
    url: "https://doi.org/10.1016/j.fusengdes.2024.114212"
  },
  {
    id: "ifmif-dones-site-2026",
    title: "IFMIF-DONES Construction Enters a New Phase with the Start of Site Works",
    publisher: "IFMIF-DONES Consortium",
    date: "2026-09-17",
    language: "EN",
    domain: "science",
    evidenceClass: "observed",
    keyMetric: "Civil site works started Sep 2026 in Escúzar (Granada, Spain) for the dedicated fusion-spectrum 14 MeV neutron source",
    denominator: "Facility construction milestone prior to commissioning and multi-year specimen irradiation campaigns",
    caveat: "Facility construction itself precedes multi-year irradiation campaigns; AI simulation can prioritize candidate alloys but cannot substitute for missing neutron-source uptime.",
    url: "https://ifmif-dones.es/dones-updates/ifmif-dones-construction-enters-a-new-phase-with-the-start-of-site-works/"
  },
  {
    id: "ornl-eurofer-2024",
    title: "Post-Irradiation Examination of Eurofer-97 Steel Irradiated to 20 dpa in HFIR (ORNL–KIT)",
    publisher: "Oak Ridge National Laboratory (ORNL)",
    date: "2024-11",
    language: "EN",
    domain: "science",
    evidenceClass: "observed",
    keyMetric: "Empirical reactor irradiation and post-irradiation examination (PIE) of Eurofer-97 structural steel at 20 dpa (200–400°C) in HFIR",
    denominator: "Fission-reactor structural material irradiation campaign and hot-cell mechanical testing",
    caveat: "Demonstrates elapsed multi-year exposure plus hot-cell testing required to characterize embrittlement, distinct from computational candidate screening.",
    url: "https://doi.org/10.2172/2480019"
  },
  {
    id: "anthropic-fable5-2026",
    title: "Redeploying Claude Fable 5 (June 2026 Export-Control Interruption)",
    publisher: "Anthropic",
    date: "2026-07-01",
    language: "EN",
    domain: "governance",
    evidenceClass: "observed",
    keyMetric: "June 12 export-control directive barred foreign-national access -> global suspension -> lifted June 30, redeployed July 1 (18 days)",
    denominator: "Calendar days of broad access interruption caused by missing nationality verification",
    caveat: "Observed temporary regulatory discontinuity; lost benign research output per day remains unmeasured (MISSING).",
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
    keyMetric: "Open-weight release + 6 distilled checkpoints (1.5B–70B; AIME 2024 pass@1 ranged 28.9% to 72.6%); legal global download lag < 1 day",
    denominator: "Release-to-availability time for publicly licensed weights (does NOT identify a 9-month national diffusion lag)",
    caveat: "Weight download takes hours; domestic hardware porting (e.g., vLLM Ascend dev support 46 days later) and org adoption take longer.",
    url: "https://api-docs.deepseek.com/news/news250120/"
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
    denominator: "Ordinal threat-capability taxonomy (NOT empirical annual theft probabilities)",
    caveat: "Cannot be converted into an annual '% theft probability' without unverified assumptions.",
    url: "https://doi.org/10.7249/RRA2849-1"
  },
  {
    id: "cac-filings-2026",
    title: "《2025年生成式人工智能服务已备案信息公告》",
    publisher: "Cyberspace Administration of China (CAC)",
    date: "2026-01-09",
    language: "ZH",
    domain: "governance",
    evidenceClass: "observed",
    keyMetric: "446 new / 748 cumulative registered generative-AI services + 330 new / 435 cumulative registered apps or functions (2025)",
    denominator: "Administrative regulatory registry counts (does not measure capability quality or active user share)",
    caveat: "Shows structured filing gate rather than prohibition; causal deployment delay is missing.",
    url: "https://www.cac.gov.cn/2026-01/09/c_1769688009588554.htm"
  },
  {
    id: "pew-2025-ai",
    title: "How the US Public Views AI",
    publisher: "Pew Research Center",
    date: "2025-09-17",
    language: "EN",
    domain: "governance",
    evidenceClass: "observed",
    keyMetric: "50% more concerned than excited (up from 37% in 2021); 63% never expect to trust AI for major decisions",
    denominator: "Nationally representative US adult survey sample (n = 5,023)",
    caveat: "Public attitude survey; does not measure a causal permitting-delay coefficient.",
    url: "https://www.pewresearch.org/science/2025/09/17/how-americans-view-ai-and-its-impact-on-people-and-society/"
  },
  {
    id: "epoch-gate-2025",
    title: "GATE: Growth and AI Transition Endogenous Model",
    publisher: "Epoch AI",
    date: "2025-03",
    language: "EN",
    domain: "macro",
    evidenceClass: "estimated",
    keyMetric: "CES task aggregation + endogenous compute/capital reinvestment can yield rapid growth transitions under high substitutability",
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
    keyMetric: "Capital-performed tasks grew ~5 pp/yr faster than labor tasks since 1950; weak links tame transition growth",
    denominator: "US historical automation calibration (speculative forward paths)",
    caveat: "Shows growth explosion can be asymptotically possible yet empirically delayed by low-sigma weak links.",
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
    keyMetric: "Upper bound 0.66% 10-yr cumulative TFP level; preferred hard-task case <0.53% over 10 yrs (~0.053 pp/yr approximate annualization)",
    denominator: "Hulten-theorem first-order 10-year US TFP level gain on existing tasks",
    caveat: "Excludes new industries, scientific breakthroughs, or recursive R&D feedback.",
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
    keyMetric: "US annual labor-productivity growth over 10 yrs: +0.41 pp (slow), +0.99 pp (medium), +1.28 pp (rapid)",
    denominator: "Annualized percentage-point labor-productivity contribution (includes capital deepening; NOT pure TFP)",
    caveat: "Cannot share an axis with pure TFP level estimates or quarterly capex contributions without unit conversion.",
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
    keyMetric: "China 2035 GDP level +9.8% relative to 2024 baseline (~0.8 pp/yr implied average growth contribution)",
    denominator: "Research-house meta-task scenario GDP level projection",
    caveat: "Scenario projection, not national-accounts observation.",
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
    keyMetric:
      "2026 Q1 SAAR real GDP growth proxy: +1.18 pp gross selected investment categories minus 0.45 pp adjusted net exports of computers, peripherals & parts = +0.73 pp domestic expenditure contribution",
    denominator: "Annualized quarter-over-quarter real US GDP growth contributions (Q1 2026 only — NOT persistent annual TFP or depreciation-net investment)",
    caveat: "Broad IT/AI proxy (includes non-AI software and hardware); constant real spending produces 0 pp ongoing growth contribution.",
    url: "https://www.federalreserve.gov/econres/notes/feds-notes/the-ai-buildout-and-the-economy-publicly-available-data-to-assess-ais-impact-accessible-20260717.htm"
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
    title: "NVIDIA FY2026 & Q3 FY2027 Financial Results (plus TSMC, ASML, AWS FY25 comparators)",
    publisher: "NVIDIA / TSMC / ASML / Amazon Filings",
    date: "2026-11",
    language: "EN",
    domain: "macro",
    evidenceClass: "observed",
    keyMetric: "FY2025 common-denominator operating margins: TSMC 50.8%, AWS ~35.4%, ASML 34.6%; NVIDIA FY26 rev $215.9B ($107.6B Q3 FY27 DC)",
    denominator: "Audited / filed corporate revenue and GAAP segment operating margins (broad business units, not AI-only economic rent)",
    caveat: "High accounting margins show current pricing power; custom ASICs (e.g., AWS Trainium2) and vendor backstops (CoreWeave–Nvidia) make future rent rankings a testable hypothesis.",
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
    keyMetric: "Large, rapid anticipated shifts in bargaining power can undermine credible commitments even when absolute welfare rises",
    denominator: "Formal bargaining theory mechanism (requires stakes, expectations, war costs — not operationalized by raw capacity shifts alone)",
    caveat: "Theoretical IR motivation only; ACM reports per-domain log-ratio shift rates without claiming a conflict-risk metric.",
    url: "https://doi.org/10.1017/S0020818306060061"
  },
  {
    id: "acm-dr-compute-2026",
    title: "Internal Synthesis: From Compute Stock to State-Usable Capability (Dec 8, 2026)",
    publisher: "ACM Research Archive (internal synthesis, not external primary source)",
    date: "2026-12-08",
    language: "EN",
    domain: "compute",
    evidenceClass: "prior",
    keyMetric: "4-layer crisis throughput decomposition: jurisdiction, legal reach, contractual access, 30-day re-taskability",
    denominator: "Internal synthesis indexing primary statutes, filings, and CTS/Epoch/NERC/CAICT evidence",
    caveat: "In-repo synthesis at research/deep-research/2026-12/2026-12-08-compute-to-state-command.md.",
    url: "https://github.com/yippy141/AI-Carrying-Capacity/blob/main/research/deep-research/2026-12/2026-12-08-compute-to-state-command.md",
    isInternalSynthesis: true
  },
  {
    id: "acm-dr-domains-2026",
    title: "Internal Synthesis: Empirical Conversion Across Strategic Domains (Dec 8, 2026)",
    publisher: "ACM Research Archive (internal synthesis, not external primary source)",
    date: "2026-12-08",
    language: "EN",
    domain: "industry",
    evidenceClass: "prior",
    keyMetric: "6-stage additive delivery-time parameterization and judgmental P10/P50/P90 priors",
    denominator: "Internal synthesis indexing defense, cyber, biomed, materials, and governance primary records",
    caveat: "In-repo synthesis at research/deep-research/2026-12/2026-12-08-empirical-domain-conversion.md.",
    url: "https://github.com/yippy141/AI-Carrying-Capacity/blob/main/research/deep-research/2026-12/2026-12-08-empirical-domain-conversion.md",
    isInternalSynthesis: true
  }
];

export const EXTERNAL_SOURCES_COUNT = SOURCES_V2.filter((s) => !s.isInternalSynthesis).length;
export const INTERNAL_SYNTHESIS_COUNT = SOURCES_V2.filter((s) => s.isInternalSynthesis).length;

export const SOURCE_MAP: Record<string, SourceRecord> = Object.fromEntries(
  SOURCES_V2.map((s) => [s.id, s])
);

/** Grouped external macroeconomic comparators — NEVER plotted on a single shared axis. */
export const MACRO_BENCHMARK_GROUPS: Array<{
  group: string;
  unitNote: string;
  rows: Array<{
    label: string;
    reportedValue: string;
    horizon: string;
    country: string;
    sourceId: string;
    evidenceClass: EvidenceClass;
  }>;
}> = [
  {
    group: "Total Factor Productivity (pure technological efficiency)",
    unitNote: "Cumulative or annualized TFP level — excludes capital deepening",
    rows: [
      {
        label: "Acemoglu (preferred hard-task case)",
        reportedValue: "< +0.53% cumulative (~0.053 pp/yr approx.)",
        horizon: "10-year level",
        country: "US",
        sourceId: "acemoglu-2024",
        evidenceClass: "estimated"
      }
    ]
  },
  {
    group: "Labor Productivity Growth (includes capital deepening)",
    unitNote: "Annualized percentage points of labor-productivity growth over 10 years",
    rows: [
      {
        label: "OECD G7 — slow adoption",
        reportedValue: "+0.41 pp/yr",
        horizon: "10-year avg",
        country: "US",
        sourceId: "oecd-g7-2025",
        evidenceClass: "estimated"
      },
      {
        label: "OECD G7 — medium adoption",
        reportedValue: "+0.99 pp/yr",
        horizon: "10-year avg",
        country: "US",
        sourceId: "oecd-g7-2025",
        evidenceClass: "estimated"
      },
      {
        label: "OECD G7 — rapid (mobile-like) adoption",
        reportedValue: "+1.28 pp/yr",
        horizon: "10-year avg",
        country: "US",
        sourceId: "oecd-g7-2025",
        evidenceClass: "estimated"
      }
    ]
  },
  {
    group: "Aggregate GDP Level Scenario",
    unitNote: "Scenario GDP level relative to 2024 baseline",
    rows: [
      {
        label: "CICC China 2035 meta-task baseline",
        reportedValue: "+9.8% GDP level (~+0.8 pp/yr avg)",
        horizon: "2024–2035",
        country: "CN",
        sourceId: "cicc-2025-china",
        evidenceClass: "estimated"
      }
    ]
  },
  {
    group: "Quarterly Expenditure Proxy (NOT TFP or depreciation-net investment)",
    unitNote: "Annualized QoQ real GDP growth contribution from capex & trade categories",
    rows: [
      {
        label: "Federal Reserve Q1 2026 AI/IT buildout proxy",
        reportedValue: "+1.18 pp gross − 0.45 pp computer NX = +0.73 pp",
        horizon: "2026 Q1 SAAR",
        country: "US",
        sourceId: "fed-buildout-2026",
        evidenceClass: "estimated"
      }
    ]
  }
];

/** Common-denominator FY2025–26 stack comparators framed explicitly as a contestable rent-capture hypothesis. */
export const VALUE_CAPTURE_STACK = [
  {
    layer: "Leading-edge foundries",
    anchor: "TSMC FY2025: 50.8% operating margin on $122.4B revenue (advanced packaging >10% of sales)",
    leverage: "Foundry capacity allocation & geographic concentration",
    erosion: "Overseas fab diversification & indigenous lithography"
  },
  {
    layer: "Cloud / hyperscalers",
    anchor: "AWS FY2025: ~35.4% segment operating margin ($45.6B / $128.7B); custom Trainium2 serves majority of Bedrock inference",
    leverage: "Captive workload substitution, enterprise distribution & remote-access compliance",
    erosion: "Capex depreciation pressure (5-yr server lives) & multi-cloud routing"
  },
  {
    layer: "Lithography equipment",
    anchor: "ASML FY2025: 34.6% operating margin (52.8% gross margin) on €32.7B sales (€8.2B installed-base service)",
    leverage: "Sole EUV supplier & service/field-option lock-in",
    erosion: "Long-horizon indigenous substitution"
  },
  {
    layer: "Accelerator design",
    anchor: "NVIDIA: $215.9B FY26 revenue ($107.6B Q3 FY27 data center); $6.3B CoreWeave unsold-capacity backstop disclosed Sep 2025",
    leverage: "CUDA software ecosystem & export-license gatekeeping",
    erosion: "Hyperscaler custom ASICs (Trainium/TPU) & Ascend stack"
  },
  {
    layer: "Power & grid equipment",
    anchor: "DOE: 36–60 mo LPT lead times; GE Vernova gas turbines sold out through 2028",
    leverage: "Physical time-to-power & interconnection queue position",
    erosion: "Reciprocating BTM engines & new transmission capacity"
  },
  {
    layer: "Frontier model labs & integrators",
    anchor: "OpenRouter: open-weight alternatives ~90% cheaper on fixed tasks while application mix persists; Emerson paid $7.2B for AspenTech workflow control",
    leverage: "Frontier capabilities, safety gating & validated industrial workflow ownership",
    erosion: "Open-weight distillation & buyer switching at contract renewal"
  }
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
    lesson: "Germany captured the downstream industry through research universities, trained industrial chemists, process engineering, and patent institutions rather than first invention."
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
    lesson: "Conceptual foresight did not equal military conversion. Roughly 8% of 1991 munitions were precision-guided, yet the integrated kill chain transformed operational outcomes."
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
  { variable: "Memory-bandwidth-adjusted compute", us: "estimated", cn: "estimated", allies: "missing", note: "CTS Appendix G: 44x fab, 5.6x installed, 4.9x company use (3.3–7.0x)." },
  { variable: "Lab split: R&D vs inference GPU-hours", us: "estimated", cn: "missing", allies: "missing", note: "Epoch gives 60–80% inference band for leading labs; national totals missing." },
  { variable: "Defense / cyber dedicated compute share", us: "missing", cn: "missing", allies: "missing", note: "Classified; JWCC $9B ceiling != active GPU share." },
  { variable: "Safety / assurance dedicated compute share", us: "missing", cn: "missing", allies: "missing", note: "Bundled inside lab R&D (VCAD logging aims to measure this)." },
  { variable: "Crisis-mobilizable % of commercial cloud (30 days)", us: "missing", cn: "missing", allies: "missing", note: "Statutory authority observed (DPA / PRC Art. 63–64); empirical % unknown (modeled as prior)." },
  { variable: "Cluster active GPU duty cycle", us: "missing", cn: "missing", allies: "missing", note: "CAICT reports rack occupancy (上架率) and vendors report allocated PFLOPs, not active GPU duty cycle." },
  { variable: "Data-center grid load & request pipeline", us: "estimated", cn: "official_claim", allies: "estimated", note: "NERC 41.8 GW (Aterio); China 170 TWh (2025) & 800 TWh (2030 NEA forecast)." },
  { variable: "Firm AI adoption depth (multi-function)", us: "observed", cn: "missing", allies: "observed", note: "US BTOS, ECB SAFE; China NBS is binary above-scale tertiary (20.2%)." },
  { variable: "Industrial robot density (per 10k workers)", us: "observed", cn: "observed", allies: "observed", note: "IFR Nov 2026 (2025 data): US 323 (+5.2%), CN 193 (+16.3%, revised workforce)." },
  { variable: "AI-origin drugs approved (Phase III -> FDA)", us: "missing", cn: "missing", allies: "missing", note: "Zero post-AlphaFold Phase III approvals completed by Dec 8, 2026." },
  { variable: "Kilotonne qualified rare-earth-free magnet shipments", us: "missing", cn: "missing", allies: "missing", note: "Niron Sartell 1,500 t/y broke ground Sep 2025; commercial motor shipments not yet demonstrated." },
  { variable: "Model-weight theft annual probability", us: "missing", cn: "missing", allies: "missing", note: "RAND OC1–OC5 is ordinal threat class, not frequency." },
  { variable: "AI-specific national-accounts TFP", us: "missing", cn: "missing", allies: "missing", note: "Neither BEA nor NBS publishes an AI satellite account." }
];

export const SIGNPOSTS_2028 = [
  {
    id: "SP-01",
    title: "Software and cyber productivity move before heavy physical output",
    horizon: "By Q4 2028",
    ownerPrior: "Draft revised test (awaiting author elicitation; prior METHOD_PROFILES 55–65% applies to legacy BLS rule)",
    resolution:
      "Controlled end-to-end developer uplift studies and maintainer merge audits show sustained >= +35% net throughput gains while US heavy industrial/shipyard/construction output per worker shows < +5% trend break absent proportional capital additions.",
    wouldFalsify:
      "Heavy physical manufacturing or construction productivity surging simultaneously through robotics/modularization without proportional capital ramp."
  },
  {
    id: "SP-02",
    title: "Post-Feb 2027 remote-access rule tests China's compute adaptation",
    horizon: "By Q4 2027",
    ownerPrior: "Open (awaiting author elicitation)",
    resolution:
      "After the BIS §744.24 90-day transition window expires on 17 Feb 2027, track whether open-weight Chinese models maintain a <= 6-month lag on held-out evaluations and how much of CTS's 330k B300e at-risk remote capacity is actually denied vs. replaced.",
    wouldFalsify:
      "Chinese frontier capability falling > 18 months behind (favors High Substitutability / compute bottleneck) or reaching parity purely on domestic silicon."
  },
  {
    id: "SP-03",
    title: "Fusion plasma AI runs ahead of first-wall irradiation qualification (and magnet scale-up)",
    horizon: "By Q4 2028",
    ownerPrior: "Draft revised test (awaiting author elicitation; prior METHOD_PROFILES 70–85% applies to legacy facility count)",
    resolution:
      "Score two separate tracks: (a) new AI plasma-control/diagnostic deployments across tokamaks vs. whether any first-wall alloy qualification campaign shortens required exposure or acceptance schedules (leaving uncompleted DONES campaigns explicitly unresolved); (b) whether a named customer confirms rare-earth-free motor qualification with >= 1,000 metric tonnes/yr documented shipments.",
    wouldFalsify:
      "Demonstrated acceleration of certified first-wall material acceptance (via better experiment selection, parallel rigs, or approved accelerated testing) OR verified kilotonne qualified rare-earth-free motor shipments by end-2028."
  },
  {
    id: "SP-04",
    title: "Frozen end-2026 Phase II AI-origin oncology cohort advancement vs. patient access",
    horizon: "By Q4 2028",
    ownerPrior: "Open (awaiting author elicitation)",
    resolution:
      "Freeze a named cohort of AI-origin oncology candidates already in Phase II at end-2026 and track how many advance to Phase III, terminate for efficacy/toxicity, or remain in follow-up by Q4 2028 (keeping rentosertib's pulmonary-fibrosis Phase III NCT07687459 tracked separately through its Oct 2029 primary completion date).",
    wouldFalsify:
      "AI-origin Phase II oncology cohort advancing to Phase III/approval at substantially higher success rates and shorter elapsed calendars than matched conventional oncology entrants."
  }
];
