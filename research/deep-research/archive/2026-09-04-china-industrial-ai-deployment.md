# China’s Industrial-AI Deployment: Observed Implementation and Results, January 2024–September 2026

## Scope, definitions, and evidence hierarchy

This review covers deployments observed or reported between **1 January 2024 and 4 September 2026**. It distinguishes five things that are often conflated in discussions of Chinese industrial AI: enterprise-level AI adoption; smart-factory certification; deployed AI applications or “scenarios”; named operational deployments with measured process results; and research, procurement or demonstration projects that have not yet established repeatability.

The strongest broad-population evidence found is a National Bureau of Statistics statement that, at the end of 2025, **more than 30% of above-designated-size manufacturing enterprises used AI technology**. Under the NBS industrial-statistics definition, “above designated size” means industrial legal entities with annual main-business revenue of at least **RMB20 million**. citeturn25search12turn26search0turn26search6 This is materially stronger evidence of diffusion than counts of model releases, tokens, industrial robots, or policy-designated use cases.

Two cautions are essential. First, the NBS release does **not publish the questionnaire wording, numerator, firm count, AI-use intensity, production-stage share, or technology breakdown behind the >30% figure**. Machine vision, conventional machine learning, large models and other AI applications may all be captured. Second, China’s large smart-factory totals cannot be treated as an AI-adoption rate: NBS reports the factories under its manufacturing digitalisation discussion, but the published count itself does not state that every certified factory operates AI in production. citeturn25search3turn20view6

**Reliability scale used below:** **A** denotes an official statistical release, regulated company filing or definitive procurement record; **B** denotes an official administrative aggregate or named operational case lacking a disclosed measurement methodology; **C** denotes a vendor or corporate case claim without independent validation. Pluses and minuses indicate the amount of methodological information available.

The public record is asymmetric. Broad adoption and certification counts are relatively easy to find; **customer-level capex, failure rates, payback periods, defect-escape rates and distributions of ROI across deployments are rarely disclosed**. That absence is itself important when evaluating claims of a Chinese diffusion advantage.

## Broad enterprise adoption, factory deployment, and industrial data

**Data point A — Above-designated-size manufacturing AI adoption, year-end 2025**

**Exact original wording:** “2025年末规模以上制造业企业人工智能技术应用普及率超30%”.

**English:** “At the end of 2025, the penetration rate of AI-technology application among above-designated-size manufacturing enterprises exceeded 30%.” citeturn25search12

**Publication / observation:** 3 June 2026 / year-end 2025.

**Numerator, denominator, unit:** Numerator not disclosed; denominator is above-designated-size manufacturing enterprises; unit is percentage of enterprises; reported value **>30%**. NBS does not supply the enterprise count on this page. “Above designated size” in industrial statistics means annual main-business revenue of **RMB20 million or more**. citeturn26search0turn26search6

**Population / size threshold:** Chinese manufacturing legal entities meeting the RMB20 million annual main-business-revenue threshold. This is a statistical threshold, not synonymous with “large enterprise”; NBS explicitly notes that an above-designated-size industrial firm can still qualify as small or micro under China’s separate enterprise-size classification. citeturn26search3

**Status:** **Broader population**, rather than a demonstration or selected pilot.

**Source type / URL:** National Bureau of Statistics statistical review.  
`https://www.stats.gov.cn/sj/sjjd/202606/t20260603_1963868.html`

**Reliability:** **A−.** Official national statistic and the best broad measure found, but the release omits the question wording, absolute numerator, model type and intensity of use.

**What it proves:** By end-2025, AI use had moved beyond isolated flagship plants and was reported in at least three-tenths of the manufacturing firms inside China’s above-designated-size statistical population. citeturn25search12

**What it does not prove:** It does not establish that >30% of manufacturers used generative AI, industrial agents, closed-loop production control, or AI that produced measurable productivity gains.

**Uncertainty:** The meaning of “应用普及率” at the individual-firm level is not defined in the release, so it should not be compared directly with foreign surveys that ask whether a firm “uses AI,” “uses AI in at least one business function,” or has AI “in production.”

**Data point B — National smart-factory deployment by tier**

**Exact original wording:** “累计建成3.5万余家基础级、8200余家先进级、500余家卓越级、培育15家领航级智能工厂”.

**English:** “Cumulatively, more than 35,000 basic-level, more than 8,200 advanced-level and more than 500 excellent-level smart factories had been built, and 15 leading-level smart factories had been cultivated.” citeturn25search3turn20view6

**Publication / observation:** 4 June 2026 / cumulative position at the end of 2025.

**Numerator, denominator, unit:** >35,000 basic-level factories; >8,200 advanced-level; >500 excellent-level; 15 leading-level. Unit: factories. No denominator of all Chinese factories is provided. Because the published statement does not establish whether the tiers should be mathematically aggregated as mutually exclusive populations, this review does not calculate a national smart-factory total from them.

**Population / size threshold:** Manufacturing factories participating in China’s graded smart-factory cultivation system. No enterprise-revenue threshold is stated in this NBS release.

**Status:** **Administrative deployment/certification population**, rather than a measured AI-adoption population.

**Source type / URL:** National Bureau of Statistics industrial-development review.  
`https://www.stats.gov.cn/sj/sjjd/202606/t20260604_1963888.html`

**Reliability:** **A−** for the administrative count; **low relevance if used as an AI adoption statistic**.

**What it proves:** China has moved smart-factory programmes from a small set of national showcase sites to tens of thousands of graded factory deployments. citeturn25search3

**What it does not prove:** The count does not demonstrate that every factory has AI in live production, that AI caused observed process improvements, or that the factories are commercially comparable with one another.

**Uncertainty:** Public summaries do not give an AI-use incidence for each tier; therefore this report keeps these counts separate from the >30% NBS manufacturing-AI statistic.

**Data point C — Central-SOE AI scenarios during 2024**

**Exact original wording:** “推动AI在健康、建筑、冶金等12个重点行业、400余个场景落地应用。”

**English:** “AI was deployed in more than 400 application scenarios across 12 key industries, including health, construction and metallurgy.” citeturn13search15

**Publication / observation:** 17 January 2025 / full-year 2024.

**Numerator, denominator, unit:** **>400 deployed scenarios across 12 industries**. Denominator of all possible scenarios and number of central SOEs represented are not disclosed. Unit is “scenario,” not enterprise or factory.

**Population / size threshold:** Central state-owned enterprises supervised by SASAC; qualification is ownership/supervision rather than a revenue threshold.

**Status:** **Administrative aggregate of reported deployments**. Individual projects can include demonstrations; the source does not disclose their distribution.

**Source type / URL:** State-owned Assets Supervision and Administration Commission official press-conference material.  
`https://www.sasac.gov.cn/n4470048/n32559362/n32591461/n32591471/c32624636/content.html`

**Reliability:** **B+.** Primary regulator-side aggregate, but “scenario” is not defined as a standard statistical unit and there is no adoption denominator.

**What it proves:** Production-oriented and enterprise AI work among central SOEs had reached hundreds of reported applications across multiple industrial sectors by 2024. citeturn13search15

**What it does not prove:** Four hundred scenarios do not equal 400 enterprises, factories or commercially successful deployments, and the count provides no ROI distribution.

**Uncertainty:** It is unknown how many scenarios were pilots, how many entered routine production, and whether multiple scenarios were counted within the same application stack.

**Data point D — Volume and composition of industrial data in 2025**

**Exact original wording:** “2025年，工业数据生产量达8.53泽字节（ZB），占企业数据生产总量的25.43%”; the same source states that industrial-equipment data account for “超三成” of industrial data.

**English:** “In 2025, industrial data production reached 8.53 zettabytes, accounting for 25.43% of total enterprise data production”; industrial-equipment data represented **more than 30%** of industrial data. citeturn20view2

**Publication / observation:** 14 June 2026 / calendar year 2025.

**Numerator, denominator, unit:** **8.53 ZB** industrial data / total enterprise data production = **25.43%**. The implied enterprise-data total is approximately **33.5 ZB**, but that denominator is a calculation from rounded published values, not a directly reported number. Industrial-equipment data are **>30% of the 8.53 ZB industrial total**. The source additionally reports **540.58 EB** of industrial-enterprise data circulation and a **33.08% year-on-year increase**, and says manufacturing data used for AI training, validation and inference increased by **more than 47%**. citeturn20view2

**Population / size threshold:** National Data Administration’s national data-resource survey; the expert commentary does not restate the sampled-enterprise count or enterprise-size threshold.

**Status:** **Broader national survey aggregate**, not an AI pilot.

**Source type / URL:** National Data Administration expert interpretation of the *National Data Resources Survey Report 2025*.  
`https://www.nda.gov.cn/sjj/zwgk/zjjd/0612/20260612223644037990529_pc.html`

**Reliability:** **A−/B+.** Official national survey data, but the webpage is an interpretation rather than the full microdata or methodological appendix.

**What it proves:** Chinese industry produces and circulates very large volumes of machine and process data, and the reported volume used for AI training, validation and inference was still expanding rapidly in 2025. citeturn20view2

**What it does not prove:** Data volume is not equivalent to data quality, labelled training data, interoperability, legally shareable datasets, or successful model deployment; the NDA source itself says high-quality, circulatable industrial data remain scarce and intelligent applications can be difficult to implement. citeturn20view2

## Named demonstrations and measured process outcomes

The cases below are deliberately separated from the broad-population statistics above. They demonstrate technical implementation at particular plants; except where explicitly stated, they do **not** demonstrate repeatability across customers.

**Data point E — NIO vehicle self-inspection at XinQiao Factory Two**

**Exact original wording:** “在3分钟左右实现……1000多项车辆功能的全面检测.”

**English:** “It completes comprehensive checks of more than 1,000 vehicle functions in around three minutes.” citeturn20view5

**Publication / observation:** 4 August 2026 / reporter visit on 4 August 2026.

**Numerator, denominator, unit:** **>1,000 vehicle functions per vehicle in ~3 minutes**. Denominator is one vehicle inspection cycle. The system reportedly uses the vehicle’s own hardware and software and requires neither external inspection equipment nor manual inspection for those checks. citeturn20view5

**Population / size threshold:** One named facility, NIO Advanced Manufacturing XinQiao Factory Two; no enterprise-size threshold.

**Status:** **Observed named-factory deployment / demonstration**, not a population statistic.

**Source type / URL:** Xinhua on-site report.  
`https://www.news.cn/local/20260804/6b8f94ba20694947a6eff18f7ec7857f/c.html`

**Reliability:** **B.** The system was observed at the factory, but the report provides no controlled before/after trial.

**What it proves:** A Chinese automotive plant had integrated an AI-labelled automated functional inspection process into an actual vehicle-manufacturing facility by August 2026. citeturn20view5

**What it does not prove:** The three-minute figure cannot be converted into labour productivity or quality improvement because manual baseline time, false-positive rate, false-negative rate, escape rate, rework and production volume are undisclosed.

**Uncertainty:** Whether the 1,000-plus checks are all inference-dependent, or partly deterministic software diagnostics orchestrated through an AI system, is not specified.

**Data point F — Sinopec Jinling Petrochemical’s knowledge bases, agents and reinforcement-learning process optimisation**

**Exact original wording:** “构建了……200多个专业知识库，开发出40多个智能体应用”; for process control, “可使产能提高5%以上.”

**English:** Jinling Petrochemical had built **more than 200 specialised knowledge bases and more than 40 agent applications**; it stated that deep-reinforcement-learning optimisation of operating parameters **can raise capacity by more than 5%**. citeturn24view0

**Publication / observation:** 18 November 2025 / current operating status reported around November 2025; the measurement period for the capacity comparison is not disclosed.

**Numerator, denominator, unit:** >200 knowledge bases and >40 agent applications at one refinery company. Process outcome: **>5% production-capacity improvement** relative to an unspecified operating baseline for the relevant unit/process.

**Population / size threshold:** One large Sinopec refining and chemicals operation; no statistical size threshold.

**Status:** **Selected factory case / national “excellent-level” smart-factory showcase**, not multi-customer evidence. citeturn24view0

**Source type / URL:** Nanjing municipal-government reporting based on a factory visit and statements by Jinling Petrochemical’s executive chairman.  
`https://www.nanjing.gov.cn/njxx/202511/t20251118_5692141.html`

**Reliability:** **B−.** Named operating assets and specific figures, but no disclosed experiment design, time series or independent audit.

**What it proves:** Large-model-based agents had progressed beyond office assistance into process, equipment and safety workflows at a major Chinese refinery, with deep reinforcement learning applied to operating-parameter optimisation. citeturn24view0

**What it does not prove:** The source does not establish that the >5% capacity effect applies across the refinery, isolate AI from concurrent process changes, disclose additional energy or maintenance costs, or show that the result transfers to another refinery.

**Uncertainty:** The exact process unit, baseline period and statistical variance behind the >5% capacity claim are not public.

**Data point G — Pangu mining model across three Shandong Energy mines**

**Exact original wording:** “完成了盘古矿山大模型的100多个场景应用落地.”

**English:** By end-2024, the partners had “completed deployment of more than 100 scenario applications of the Pangu Mining Large Model.” citeturn20view4

**Publication / observation:** 15 October 2025 / end-2024.

**Numerator, denominator, unit:** **>100 application scenarios across three named mines**: Xinglongzhuang, Lilou and Xinjulong. Denominator of all workflows at those mines is undisclosed.

**Population / size threshold:** Three Shandong Energy mining sites; no enterprise-size threshold.

**Status:** **Multi-site deployment inside one industrial group**, stronger than a one-factory demonstration but weaker than independent multi-customer replication.

**Source type / URL:** Huawei Enterprise vendor primary source describing work with Shandong Energy and Yunding Technology.  
`https://e.huawei.com/cn/blogs/2025/industries/mining/intelligent-transformation-resource-industry`

**Reliability:** **C+.** Specific sites and deployment count, but vendor-authored and unaudited.

**What it proves:** One industrial large-model stack had been adapted into more than 100 reported mining applications at three operating mine sites by the end of 2024. citeturn20view4

**What it does not prove:** Scenario count does not reveal how many were continuously used, what proportion entered production control, their cost, or their economic return.

**Uncertainty:** The vendor does not provide the taxonomy used to decide when two functions constitute two separate “scenarios.”

## Repeatability, costs, and negative evidence

**Data point H — Claimed replication of the Pangu/resource-industry architecture across more than 70 units**

**Exact original wording:** “陆续在……70余家单位落地.”

**English:** The architecture was subsequently “deployed at more than 70 units,” including organisations in pipelines, coal, mining and other resource industries. citeturn20view4

**Publication / observation:** 15 October 2025 / cumulative deployments by publication; exact cutoff date not stated.

**Numerator, denominator, unit:** **>70 “units”**. Denominator of eligible customers is unavailable. The source names National Pipeline Network, Wanbei Coal-Electricity, Western Mining and Huaneng Coal among examples. citeturn20view4

**Population / size threshold:** Resource-industry organisations reached through Huawei/Yunding-related solutions; “unit” is not defined as legal enterprise, plant or site.

**Status:** **Repeatable multi-customer / multi-organisation deployment claim.** This is kept separate from the three-mine Shandong Energy case.

**Source type / URL:** Huawei vendor primary source.  
`https://e.huawei.com/cn/blogs/2025/industries/mining/intelligent-transformation-resource-industry`

**Reliability:** **C.** This is the clearest public repeatability claim found, but it is vendor-reported and does not publish customer-level validation.

**What it proves:** The supplier reports that the architecture was reused outside the original Shandong Energy mines and extended across several resource industries. citeturn20view4

**What it does not prove:** “More than 70 units” does not mean 70 deployments of an identical model, 70 paying external customers, or 70 installations with positive ROI.

**Uncertainty:** The proportion of shared code/model weights versus site-specific retraining and integration is not disclosed. This matters because extensive re-engineering would weaken the economic meaning of “repeatability.”

**Data point I — Huaneng Yimin autonomous mine-truck operating results**

**Exact original wording:** “无人矿卡综合运输效率较人工驾驶提升20%以上.”

**English:** “The comprehensive transport efficiency of unmanned mining trucks was more than 20% higher than manual driving.” citeturn20view4

**Publication / observation:** 15 October 2025 / based on continuing operating data available by publication; precise measurement period not disclosed.

**Numerator, denominator, unit:** For a **100-truck unmanned fleet**, Huawei reports **>20% higher comprehensive transport efficiency** relative to human driving, **>15,000 tonnes of diesel displaced per year**, and about **RMB100 million annual fuel-cost saving**, calculated using a diesel price of roughly **RMB7,000/tonne**. citeturn20view4 The arithmetic of 15,000 × RMB7,000 is RMB105 million, consistent with the source’s rounded “about RMB100 million.”

**Population / size threshold:** One Huaneng Yimin open-pit mining operation; no enterprise-size threshold.

**Status:** **Named operational deployment**, rather than a single-day demonstration; it is still a selected vendor case.

**Source type / URL:** Huawei vendor primary source citing continuing operating data.  
`https://e.huawei.com/cn/blogs/2025/industries/mining/intelligent-transformation-resource-industry`

**Reliability:** **C+.** Concrete operating and financial quantities, but no third-party audit or baseline construction is disclosed.

**What it proves:** At least one large Chinese mine was operating autonomous haulage at fleet scale and reporting material transport and fuel effects rather than a laboratory accuracy metric. citeturn20view4

**What it does not prove:** The result does not disclose truck utilisation, route changes, payload, maintenance cost, remote-operator staffing, depreciation, communications infrastructure or capital cost, so it is not a full ROI calculation.

**Uncertainty:** “Comprehensive transport efficiency” is not formally defined in the article; therefore it should not be compared with tonnes-per-hour or cost-per-tonne results from another mine.

**Data point J — Procurement price for a hydrogen-sector large-model agent demonstration**

**Exact original wording:** “投标报价（人民币万元） | 799.800000 | 879.300000”.

**English:** The first- and second-ranked bids were **RMB7.998 million** and **RMB8.793 million**, respectively. citeturn24view2

**Publication / observation:** Candidate notice 6 March 2025; final award 11 March 2025 / procurement decision in March 2025.

**Numerator, denominator, unit:** **RMB7.998 million for one procurement package** was the winning candidate’s tender price; RMB8.793 million was the second-ranked quote. The final award confirmed Beijing Yilian Tongda Technology as winner but did not repeat the contract amount. citeturn24view2turn24view3

**Population / size threshold:** One Guohua Energy Investment procurement for “multi-scenario R&D and demonstration application research services” using domestic-compatible large-model agents in the hydrogen sector. No buyer enterprise-size threshold; bidder eligibility concerned technical qualifications rather than statistical enterprise size. citeturn24view2

**Status:** **Procurement-stage R&D/demonstration**, not a completed deployment.

**Source type / URLs:** National Energy Group official e-procurement records.  
Candidate notice:  
`https://www.chnenergybidding.com.cn/bidweb/001/001005/001005003/20250306/de6362c4-9f64-40e4-80cc-a2f5d53605fa.html`  
Final award:  
`https://www.chnenergybidding.com.cn/bidweb/001/001006/001006003/20250311/f6c7b09c-02a4-4223-895c-510aaeaf2273.html`

**Reliability:** **A−** for procurement price and winner.

**What it proves:** A central energy-sector buyer was willing to procure a multi-scenario industrial large-model/agent research-and-demonstration package at roughly **RMB8 million**, providing a rare observable price point. citeturn24view2turn24view3

**What it does not prove:** RMB7.998 million is not a standard industrial-agent implementation cost: the scope is one bespoke project, and public notices do not disclose hardware, compute, data-cleaning, internal staff, ongoing inference, maintenance or subsequent replication costs.

**Uncertainty:** Because the final announcement omits the contract price, RMB7.998 million should be described precisely as the successful bidder’s disclosed tender quotation, rather than an audited final lifecycle expenditure.

**Data point K — A machine-learning boiler project still at research stage**

**Exact original wording:** “基于机器学习的锅炉智能燃烧模型的开发与应用……研究阶段.”

**English:** “Development and application of a machine-learning-based intelligent boiler-combustion model … research stage.” citeturn20view0turn22view0

**Publication / observation:** Yantai Longyuan Power Technology’s 2025 annual report published 11 April 2026 / status at end-2025. A related supporting system was then publicly tendered on 29 July 2026, with delivery required by **31 December 2027**. citeturn18search5

**Numerator, denominator, unit:** **1 named machine-learning industrial project / 1 project examined**, status = research stage. The later supporting procurement covers one 600 MW-class supercritical boiler application programme; no deployment-success rate can be calculated. citeturn18search5turn22view0

**Population / size threshold:** One listed industrial-technology supplier and one named R&D programme; no enterprise-size threshold.

**Status:** **R&D / pre-completion**, explicitly separated from deployment.

**Source type / URLs:** Regulated listed-company annual report plus National Energy Group procurement notice.  
Annual report:  
`https://static.cninfo.com.cn/finalpage/2026-04-11/1225091739.PDF`  
Supporting procurement:  
`https://www.chnenergybidding.com.cn/bidcms/WebbuilderMIS/RedirectPage/RedirectPage.jspx?infoid=1308bf67-b237-4656-9272-50bb0a9c9de9&locationurl=http%3A%2F%2Fwww.chnenergybidding.com.cn%2Fbidweb%2F`

**Reliability:** **A−.** The project-status disclosure is from a regulated annual report; the later project timetable is from official procurement.

**What it proves:** Industrial-AI projects visible in corporate R&D portfolios do not necessarily correspond to deployed production systems: this named boiler-machine-learning project was still classified as research at end-2025, and part of the supporting work extended on a procurement timetable into 2027. citeturn22view0turn18search5

**What it does not prove:** It would be incorrect to call the project “failed” or “delayed” because no original promised completion date or missed performance threshold is disclosed.

**Uncertainty:** The relation between the 2025 annual-report project and the 2026 supporting contract is explicit at the technology-programme level, but public documents do not disclose the complete project schedule or sunk cost.

**Data point L — Officially hosted negative assessment of industrial-AI scale-up**

**Exact original wording:** “使大量项目难以规模化落地”; separately, “每个落地项目都需要重新微调，难以复制推广.”

**English:** Industrial requirements “make a large number of projects difficult to deploy at scale”; in fragmented manufacturing settings “each implementation project needs to be fine-tuned again, making replication and promotion difficult.” citeturn24view1

**Publication / observation:** DRC website 6 July 2026; underlying *China Economic Times* interview dated 3 July 2026 / assessment of conditions in mid-2026.

**Numerator, denominator, unit:** **Not disclosed.** No percentage of failed projects, number of deployments or firm sample is supplied. This is therefore qualitative negative evidence rather than a failure-rate statistic.

**Population / size threshold:** Chinese manufacturing generally; no enterprise-size threshold and no disclosed survey sample.

**Status:** **Expert/regulatory-system assessment**, not a demonstration or statistical population estimate.

**Source type / URL:** Interview with Yang Chao, director of the Second Research Office of the Innovation Development Department of the Development Research Center of the State Council, hosted on the DRC website.  
`https://www.drc.gov.cn/DocView.aspx?chnid=379&docid=2910092&leafid=1338`

**Reliability:** **B for diagnosis; not suitable for prevalence measurement.**

**What it proves:** A senior DRC researcher publicly identified low usable-data quality, costly/missing labels, reliability requirements, model hallucination, fragmented processes and project-specific re-tuning as current barriers to manufacturing scale-up. citeturn24view1

**What it does not prove:** “A large number” cannot be converted into a failure percentage, and the interview does not disclose a dataset from which industry-wide failure rates could be calculated.

**Uncertainty:** I found **no primary-source national statistic giving the proportion of Chinese industrial-AI pilots that fail, miss ROI targets or are abandoned**. Claims of low or high failure rates without a disclosed project denominator should therefore be excluded.

## What the evidence supports

Taken together, the evidence is stronger for **breadth of experimentation and adoption** than for a proven national advantage in realised industrial returns. The NBS >30% figure is the central result: unlike model counts or showcase lists, it has an explicit manufacturing-enterprise denominator and a defined minimum enterprise revenue threshold. citeturn25search12turn26search0 SASAC’s >400 scenarios, NBS’s smart-factory tiers and the NDA’s industrial-data volumes show complementary deployment capacity, but none is interchangeable with the NBS AI-adoption rate. citeturn13search15turn25search3turn20view2

The strongest plant evidence is concentrated in production processes where outputs are measurable and the decision problem is bounded: vehicle functional inspection, refinery parameter optimisation and autonomous mine haulage. NIO reports >1,000 checks in roughly three minutes; Jinling Petrochemical reports >40 agents and >5% capacity improvement in an unspecified reinforced-learning-controlled operation; and Huawei reports >20% higher transport efficiency for autonomous haulage at Huaneng Yimin. citeturn20view5turn24view0turn20view4 None of those sources provides the complete information required for an audited capital-return calculation.

Repeatability is the weakest link in the public evidence chain. Huawei’s statement that a resource-industry architecture reached more than 70 units is meaningful because it goes beyond one customer, but the source does not identify the customer-by-customer scope, re-engineering effort, contract value, operating KPI or retention rate. citeturn20view4 The DRC assessment points in the opposite direction: industrial data remain difficult to use, acceptable error rates are far lower than in consumer applications, and fragmented manufacturing processes often require renewed fine-tuning. citeturn24view1

Implementation-cost disclosure is thinner still. The **RMB7.998 million** winning quotation for Guohua’s hydrogen-sector agent R&D and demonstration contract is useful because it is a real procurement price, yet it cannot serve as a cost benchmark for a normal factory installation. citeturn24view2turn24view3

### Chart concepts using internally comparable data

**Smart-factory tier pyramid, end-2025.** Plot the four NBS categories on a log-scaled horizontal bar chart: >35,000 basic, >8,200 advanced, >500 excellent and 15 leading factories. All values are factories from the same country, source and observation period. The caption should state explicitly that these are smart-factory classifications, **not AI-adoption counts**. citeturn25search3

**Industrial-data nesting, 2025.** Use a nested-area or 100-unit diagram in which total enterprise data production is 100, industrial data are **25.43**, and industrial-equipment data are **more than 30% of the industrial portion**. This preserves the different denominators visually rather than putting 25.43% and >30% side by side as though they described the same population. citeturn20view2

**Like-for-like procurement-price comparison.** Show the two bids for the identical Guohua hydrogen-sector agent package: **RMB7.998 million** versus **RMB8.793 million**, marking the RMB7.998 million bidder as the eventual winner. This is a clean price comparison because project scope and tender package are identical; it should be labelled a demonstration/R&D-service procurement rather than a generic “cost of industrial AI.” citeturn24view2turn24view3

### Strongest counterarguments to a Chinese industrial-AI diffusion advantage

**The first counterargument is measurement depth.** China now has a credible broad-population statistic showing >30% AI penetration among above-designated-size manufacturers, but the statistic does not distinguish a machine-vision workstation from an agent controlling a production workflow, nor does it reveal use frequency, expenditure, user count or realised operating gains. citeturn25search12 Smart-factory counts and hundreds of SOE “scenarios” widen the evidence base, but they use different units and cannot repair that information gap. citeturn25search3turn13search15 Consequently, an argument that China has greater **deployment breadth** is considerably easier to support than an argument that China has greater **economically productive diffusion**.

**The second is weak evidence on replication economics and industrial reliability.** The best multi-customer claim found is Huawei’s >70-unit resource-industry deployment, while the best public price point is a single roughly RMB8 million demonstration contract; there is no disclosed distribution of deployment cost, retraining effort, payback period or customer retention. citeturn20view4turn24view2 The DRC’s own diagnosis says data fragmentation, expensive labelling, hallucination and low error tolerance force project-specific adaptation and impede replication; meanwhile, a listed industrial supplier still classified a machine-learning boiler programme as “research stage” at the end of 2025. citeturn24view1turn22view0 Those facts are consistent with rapid deployment activity coexisting with difficult industrialisation.

## Insertion-ready prose for a German investment and corporate audience

China now has stronger evidence of broad industrial-AI diffusion than could be established from model releases or policy programmes alone. The most important figure is from the National Bureau of Statistics: at the end of 2025, the reported AI-technology application rate among above-designated-size manufacturing enterprises exceeded 30%. In China’s industrial statistics, that population consists of legal entities with annual main-business revenue of at least RMB20 million. The statistic therefore covers a broad manufacturing population rather than a collection of national champions. Its limitation is equally important: NBS does not disclose the underlying questionnaire, absolute firm count or intensity of use, and the category can encompass forms of AI ranging from machine vision to newer large-model applications. citeturn25search12turn26search0

Factory-level evidence shows where deployment is becoming operational. In August 2026, Xinhua reported that NIO’s XinQiao Factory Two used an AI inspection system to test more than 1,000 vehicle functions in about three minutes without external inspection equipment or manual checking of those functions. At Sinopec’s Jinling Petrochemical operation, a local-government report documented more than 200 specialised knowledge bases and more than 40 agent applications built on Sinopec’s Changcheng large-model platform; the company separately attributed a capacity gain of more than 5% in an unspecified process operation to deep-reinforcement-learning optimisation. In mining, Huawei reports that a 100-truck autonomous fleet at Huaneng Yimin achieved more than 20% higher transport efficiency than human driving and displaced more than 15,000 tonnes of diesel annually. These cases demonstrate operating use, but none publishes enough baseline, capital-cost and control data for an independently verified return-on-investment calculation. citeturn20view5turn24view0turn20view4

There is also evidence of replication. Huawei states that, after more than 100 Pangu Mining Model applications were deployed at three Shandong Energy mines by the end of 2024, related architecture and solutions reached more than 70 organisations or units across mining, chemicals, power and oil and gas. This is stronger evidence than a single showcase factory, although the vendor does not disclose how much retraining, systems integration or custom engineering each deployment required. For German industrial suppliers, that distinction is commercially important: a technically reusable model can still have service-heavy economics if every production site requires substantial adaptation. citeturn20view4

Public cost evidence remains sparse. One National Energy Group procurement provides an observable reference: a multi-scenario large-model-agent R&D and demonstration project for the hydrogen sector was won by the bidder that quoted RMB7.998 million. The tender does not establish the lifetime cost of an industrial-agent installation because hardware, internal engineering, data preparation, inference costs and later maintenance are not separately disclosed. citeturn24view2turn24view3

The principal qualification to a China diffusion thesis comes from within the Chinese policy research system. A July 2026 Development Research Center interview identified poor usable-data quality, expensive labelling, strict reliability requirements and fragmented production processes as reasons that many manufacturing-AI projects remain difficult to scale; it also argued that individual deployments often require renewed fine-tuning. A listed power-technology supplier’s 2025 annual report provides a concrete maturity check: its machine-learning intelligent boiler-combustion model was still recorded at the research stage at year-end. citeturn24view1turn22view0

For German investors and industrial companies, the evidence therefore supports a narrower conclusion than a general claim of Chinese superiority. China is generating a large number of industrial deployment opportunities, has broad AI use among larger manufacturers, and can produce sizeable groups of operational reference sites. Whether this becomes a durable cost or productivity advantage depends on site-level replication cost, model reliability, data preparation, maintenance burden and measurable process economics. Those variables remain substantially less transparent than deployment counts.