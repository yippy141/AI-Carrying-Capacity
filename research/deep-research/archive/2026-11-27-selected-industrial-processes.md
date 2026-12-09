# Selected Processes

We focus on **automotive manufacturing cells** – especially welding and assembly – because these are well-documented robotics applications with comparable data.  Automotive plants use large multi-robot “body-in-white” welding cells and assembly lines that integrate robots for high-volume tasks (e.g. body welding, engine assembly, parts handling).  These processes are discrete (unit-based), widely studied in industry reports, and have been the subject of AI‐assisted enhancements (e.g. AI vision inspection on auto parts, AI path planning for welding, etc.).  We also note **electronics assembly** (e.g. semiconductor or consumer electronics lines) where robotics and AI intersect, but automotive offers richer primary data.  For each, we must treat greenfield (new cell design) vs. brownfield (repeat deployment) differently: first-time cells require full engineering and validation, whereas repeat installations can reuse existing designs/programs.

# Historical Robot Installations & Stock (US, China)

We compile annual installations (robot sales/shipments) and installed stock from IFR (International Federation of Robotics) and Chinese official sources.  For comparability we separate **IFR installations** (annual flows into factories) from stock and from Chinese production (which includes exports).  Key figures (2022–25) include:

- **United States (IFR):** Installations: 2022: 39,576 units; 2023: 37,587; 2024: 34,200; 2025: ~38,400.  Stock (“robots in use”): 2023: 381,964; 2024: 393,700.  (Automotive share: 33% of US installs in 2023; 40% in 2024.)
- **China (IFR):** Installations: 2022: 290,258 units; 2023: 276,288; 2024: 295,000; 2025: 354,000.  Stock: 2023: 1,755,132; 2024: 2,027,000.  (Domestic manufacturers supplied 47% of China’s installs in 2023 and 57% in 2024.  In industry breakdown, e/e (electronics) leads with ~83k installs in 2024, automotive ~57k, metals ~54k, plus smaller food/textile/wood sectors.)

- **Chinese NBS production:** 2023 production of industrial robots was ~625,000 units.  This far exceeds IFR-installed flows (276k) and suggests large exports or inventory.  (No finalized 2024 figure found; NBS monthly data show ~369k in Jan–Jun 2025.)

These figures are summarized below (partial excerpt; full series to be published for review):

```
Country,Year,Source,PublishDate,Metric,Industry,Value,Unit,Denominator,Locator,Status,Notes,MissingReason
US,2022,IFR World Robotics 2023,Sep 2023,Installations,Total,39576,units,,,Published,,
US,2023,IFR US PressRelease,Sep 2024,Installations,Total,37587,units,,,Published,,
US,2024,IFR Americas Press,Sep 2025,Installations,Total,34200,units,,,Published,,
US,2025,IFR US PressRelease,Sep 2026,Installations,Total,38400,units,,,Prelim,,
US,2023,IFR US PressRelease,Sep 2024,Stock,Total,381964,units,,,Published,, 
US,2024,IFR Americas Press,Sep 2025,Stock,Total,393700,units,,,Published,,
China,2022,IFR World Robotics 2023,Sep 2023,Installations,Total,290258,units,,,Published,,
China,2023,IFR China PressRelease,Sep 2024,Installations,Total,276288,units,,,Published,,
China,2024,IFR World Robotics 2025,Sep 2025,Installations,Total,295000,units,,,Published,,
China,2025,IFR World Robotics 2026,Sep 2026,Installations,Total,354000,units,,,Published,,
China,2023,IFR China PressRelease,Sep 2024,Stock,Total,1755132,units,,,Published,,
China,2024,IFR China PressRelease,Sep 2025,Stock,Total,2027000,units,,,Published,,
China,2023,NBS Comm. Report,Aug 2024,Production,Total,625000,units,,,Published,, (includes exports)
```

*Table: Historical robot installations (flows) and stock for US and China (industrial robots) by year, with sources.  Industry breakdowns: US Automotive, Metals, E/E, Food etc. (as noted above).  Source locators indicate IFR press releases and Chinese stats.*

# Robot Cell Workflow

**Engineering & Design:**  For a *new* cell, engineers define the automation concept (process steps, payload, accuracy) and design fixtures, control logic, I/O lists and network maps.  Detailed CAD and control schematics are prepared before equipment arrives.  If repeating a *qualified* cell, most of this work (CAD, controls, safety plans) can be reused or cloned from the prior installation, reducing effort.  Offline programming of the robot motion and virtual simulation of the cell can be done in parallel (often at the integrator’s site) to debug paths and I/O logic ahead of delivery.

**Factory Acceptance (FAT):**  At the integrator or vendor facility, the entire cell (robot arm, end-effector, PLC, safety fences, tooling, etc.) is assembled and tested against specifications.  The FAT checks functionality under controlled conditions (motion programs, safety interlocks, utilities).  Passing FAT yields documentation (software backups, drawings, test reports) needed for on-site work.  (Some standards like IEC 62381:2024 stipulate multi-vendor integration tests before shipment.)

**Transport & Installation:**  The cell is crated (often on pallets) and moved by forklift to the shop floor.  Site preparatory steps include ensuring proper power (e.g. 480VAC, 3-phase for large robots), compressed air lines, and floor anchoring.  Installing means unbolting mounts, connecting cables (power, fieldbus, I/O) and piping utilities.  A basic check is to “remove the plastic” and verify all parts arrived undamaged.

**Site Commissioning (SAT):**  Once powered, integrators perform SAT: wiring and commissioning in the actual plant environment.  The first on-site week is spent proving the installed cell matches the FAT design, with rigorous safety validation (access controls, e-stops, interlocks) and functionality tests.  Software drives are uploaded to the robot, PLCs connected, and sensors (e.g. vision, force) brought online.  The cell must run a **continuous production run** at full cycle time to expose any intermittent faults (IEC 62381:2024 recommends this).  Minor software bugs or sensor misfires are common causes of delay.

**Ramp-Up & Acceptance:**  After SAT, the cell is tuned to achieve throughput and quality targets.  Operators monitor yield, rework, and uptime.  Acceptance criteria (e.g. throughput rate, scrap rate, safety checks) are verified against contract.  Finally, responsibility is handed to production.  This commissioning process can take weeks or months (e.g. the example cell required 466 engineer-hours: 170h design, 120h programming, 64h on-site installation/FAT, etc.).  In summary, **new-cell development** involves full sequence (design→FAT→SAT→ramp); **repeat deployment** skips some engineering (reusing programs/fixtures) but still requires installation and SAT.

# AI Interventions and Outcomes

AI-enhanced systems have been reported to improve specific metrics in robot cells.  Table below summarizes documented AI interventions with measured effects (with conventional alternatives noted):

| AI Intervention & Task      | AI Approach             | Baseline (Conv.)      | Outcome (native units)                      | Deployment     | Source      |
|-----------------------------|-------------------------|-----------------------|---------------------------------------------|----------------|-------------|
| **AI servo tuning**         | Machine-learning servo calibration (Panasonic MINAS A7) | Manual expert tuning | Settling time ↓45%; tuning time ↓90%    | Lab tests (Jan 2024 launch planned) ||
| **AI path optimization**    | Optimization-as-a-Service (Realtime Robotics) | Current robot paths  | Cycle time **significantly reduced** in a VW 2-robot welding cell | Live production (VW ID. Buzz) ||
| **AI vision inspection**    | ML-based camera (Oxmaint) | Manual visual inspection (65–70% catch) | Defect escape ↓ from ~32% to **0.2%**, 99.8% accuracy; recalls avoided ~$8M | 9 automotive lines, full production ||
| **AI vision deployment time** | Adaptive training (Overview.ai) | Rule-based vision (weeks/months to reprogram) | System production-ready in 2–4 weeks; model training in hours | Automotive line (body-in-white) ||
| **AI predictive maintenance** | ML fault prediction (GM case) | Reactive maintenance | >70% of equipment failures predicted ≥24h ahead; implies fewer unplanned halts | Multi-machine plant (GM) ||
| **Conventional automation (comp.)** | Offline programming, rule-based vision | N/A (for comparison) | Fixes programs/vision by expert; no reported novel outcomes | N/A | – |

These examples show AI systems can slash setup time (e.g. servo tuning) and dramatically improve quality inspection and cycle times.  In each case, conventional methods offered no similarly large gains (e.g. traditional tuning or manual inspection had far worse baseline performance).  However, note **selection bias**: published cases highlight successes.  We have also cited negative or delay cases: e.g. most commissioning delays still stem from conventional software/hardware issues, and not all “AI” claims are independent (some are vendor claims).

# Cost, Schedule & Resources

Scaling robot production is expensive and time-consuming.  **Equipment costs:** A typical industrial 6-axis robot arm runs ~$50–150k (USD) per unit; a *fully integrated cell* (arm + tooling + controls + integration) often costs **$150–400k+**.  For example, one integrator’s breakdown for a single-robot cell was: arm & controller $45k, end-of-arm tool $12k, fixtures/guards $18k, safety $8k, controls $14k, plus 466 engineer-hours (~$65k) – total ~$162k (with the robot itself only ~28% of that).  In other words, integration (labor, tooling, safety) typically **2.5–4×** the bare robot cost.  Table-style quotes confirm integrator labor dominates (25–30% robot, ~40% engineering).  Integrator rates run on the order of **$125–200 per hour**, with each cell often requiring ~150–400+ labor-hours (cobots and packaged cells reuse designs and need fewer hours, whereas custom assembly can hit the high end). 

**Installation schedule:**  A new robot cell can take weeks to months of calendar time.  Using 466h as an example, even at 40h/week that is ~12 weeks of engineering (plus shipping and on-site commissioning).  A “typical” integration timeline might involve ~4–6 weeks of design/programming at the integrator and another 2–4 weeks on-site (FAT+SAT+ramp).  By contrast, simple AI systems (e.g. Vision) may deploy in days to weeks: the Oxmaint vision was **full-deploy in 18 days**, and Overview’s AI vision needed only 2–4 weeks to go live.  Facility modifications also add lead time: large robots often require new 480V power, air lines, and building fences (cobots avoid much of this).  

**Resources:**  Skilled engineers are the main bottleneck.  An estimated single-cell design needed **466 engineer-hours**.  Integrator capacity (robotics engineering firms) is limited; a surge in orders can lead to delays even if hardware is available.  Vendors report lead times of months for delivered robots when demand is high.  The Auburn Hills ABB plant investment (mentioned below) aimed to mitigate such delays for the US market.  

**Costs of failure:**  Poor integration multiplies cost; e.g. rework or delays due to mis-wiring, software bugs or safety issues can add weeks without adding robots.  As one study noted, “most commissioning delay comes from software errors”.  Thus, budgets must include contingencies: risk of schedule slips or repeated FAT/SAT cycles, plus maintenance staff training.  On-going maintenance contracts are ~10% of hardware cost per year. 

We summarize key parameters (measured or typical values) below:

| Parameter                          | Value/Range           | Unit        | Status       | Source                      |
|------------------------------------|-----------------------|-------------|--------------|-----------------------------|
| Industrial 6-axis robot arm price  | \$50,000–150,000+     | USD per arm | Industry range |            |
| Fully integrated robot cell cost   | \$150,000–400,000+    | USD per cell| Range        |            |
| Integrator rate                   | \$125–200             | USD per hour| Industry      |            |
| Integrator hours per cell         | 150–400               | hours       | Range         |            |
| Example cell labor (illustrative)  | 466                   | hours       | Measured (est.)|            |
| Robot share of cell cost          | ~28%                  | –           | Measured example|          |
| AI servo auto-tuning time reduction| 90%                   | %           | Measured      |             |
| AI vision defect detection rate   | 99.8%                 | %           | Measured      |            |
| Manual inspection detection rate   | ~68%                  | %           | Measured      |            |
| Defect escape (manual)            | ~32%                  | %           | Measured      |            |
| Defect escape (AI)                | 0.2%                  | %           | Measured      |             |
| Vision system deploy time         | 2–4                   | weeks       | Industry      |            |
| Oxmaint vision deploy time        | 18                    | days        | Measured      |            |
| Predictive failure lead time      | 24                    | hours       | Measured      |            |
| % failures predicted (GM case)     | >70%                  | %           | Measured      |            |
| China robot production (2023)     | 625,000               | units       | Official stat |             |
| China IFR installations (2023)    | 276,288               | units       | Measured      |            |
| US IFR installations (2024)       | 34,200                | units       | Measured      |            |
| US IFR stock (2024)              | 393,700               | units       | Measured      |            |
| China IFR stock (2024)           | 2,027,000             | units       | Measured      |             |

*Table: Representative parameter values (robot costs, integration times, AI impacts) with sources. “Status” notes measurement or assumption. Missing values (e.g. precise service life) are left blank or noted.*

# Cross-Border Supply Example

As one concrete example of cross-border dependencies, consider **ABB Robotics**.  ABB (Swiss/Swedish) has long supplied industrial robots globally.  To serve the US market and shorten supply chains, ABB built a local production hub: in 2024 it opened an *Auburn Hills, MI* robotics factory to “tighten the supply chain and cut down on production delays”.  Thus, the flow is: ABB’s engineering and some manufacturing (traditionally in Sweden or Europe) → assembled units in Michigan → installed at US factories.  All components (controllers, motors) are generally accessible commercially at cutoff (ABB is a US ally), and capacity can be expanded domestically (US factory).  This route contrasts with, say, US firms buying Japanese robots: those must be shipped across the Pacific (imported; IFR notes the US imports most robots from Japan/Europe).  If national issues arise, ABB’s local factory offers an “allied” source for robots in America.  In sum, this example shows how a non-Chinese supplier creates local capacity to reduce cross-border risk.

# Backtest Recommendation

We recommend backtesting the robot stock-flow model by **reconstructing historical stock from IFR flows**.  Specifically, use reported annual installations as “inflows” and an assumed retirement/lifetime profile to compute implied stock.  For example, assume a service life (e.g. 12–15 years) or vintage-based retirement schedule and cumulatively sum past flows; calibrate this to match IFR’s reported operational stock.  Do this separately for US and China.  Key steps:

- Gather IFR installation series (the table above) for as many years as available (pre-generative-AI era through 2025).  
- Choose a distribution of robot lifetimes (e.g. uniform 10–20 years, or IFR’s own assumption if any).  
- Compute an expected stock year-by-year: stock(t) = stock(t–1) + installs(t) – retire(t).  
- Compare the computed stock to IFR’s reported “robots in use” each year; adjust the lifetime assumption if needed to align.  
- Perform an **out-of-sample test** by withholding the latest year: use data up to 2023 to predict stock in 2024 and compare to IFR’s 2024 stock.  

This will reveal whether IFR flows and stock are consistent.  Note IFR’s own stock calculation likely assumes a fixed life (their U.S. figure grew only 3% in 2024 despite 34k installs, implying a life on the order of 14–20 years).  We should also note limitations: IFR stock is “accounting” (round numbers) and may double-count or lag real acceptance.  Any material mismatch (e.g. Chinese output far above installations) suggests stock-flow alone cannot capture true capacity.  If IFR stock cannot be matched without unreasonable assumptions, document where the fit fails (e.g. missing retirement data or misreported flows).

# Threshold Analysis

Where we cannot directly calibrate an “AI-to-capacity” coefficient from data, we specify break-even scenarios.  For each mechanism (e.g. cycle time, yield, uptime), we outline a threshold of improvement needed to impact throughput:

- **Cycle time reduction:** Let baseline cycle = T<sub>0</sub>, output per hour = 3600/T<sub>0</sub>.  If AI reduces cycle to T<sub>1</sub>, output = 3600/T<sub>1</sub>.  The threshold is ΔT = T<sub>0</sub>–T<sub>1</sub> such that (3600/T<sub>1</sub>–3600/T<sub>0</sub>) equals the desired productivity gain.  For example, if baseline 60s (60 u/hr), reducing it to 54s (10% cut) yields ~66.7 u/hr.  Thus a 10% cycle improvement yields ~11% throughput gain.  We would compute the break-even ΔT that yields any target (e.g. 5% extra output).  

- **Yield/rework:** If baseline scrap rate is S<sub>0</sub> and production rate R, then good output = R*(1–S<sub>0</sub>).  AI reduces scrap to S<sub>1</sub>.  Break-even is S<sub>0</sub>–S<sub>1</sub> such that (R*(1–S<sub>0</sub>) – R*(1–S<sub>1</sub>)) covers the defect costs/target.  E.g. going from 30% to 10% scrap (20pp drop) effectively increases good output by ~29%.  

- **Uptime/downtime:** Suppose a cell runs H hours/week and suffers D hours downtime (availability = (H–D)/H).  If AI reduces unplanned downtime by ΔD, the new availability yields higher weekly hours.  Break-even ΔD is the amount of downtime removal needed to achieve a given production bump.  For example, if baseline downtime is 5% of time and AI cuts it by 50%, availability goes from 95% to 97.5%.

We would articulate these formally (with formulas) and, where possible, compute numeric examples (e.g. for automotive lines, how many more cars/hr result).  Crucially, the baseline must assume *no AI* (only conventional tech).  We avoid national-scale “transfer coefficients” and instead derive *per-task* thresholds.  For instance, if no AI control was used, then cycle = old program time and downtime = baseline; threshold analysis shows how much faster cycles or fewer faults an AI-assisted system must deliver to move the needle. 

These break-even conditions depend on context (product, line speed, value per unit).  The specification would state: “Given baseline cycle T<sub>0</sub> and target output increase X%, solve for required cycle reduction %, holding other factors constant.”  Similar statements would be made for yield and uptime improvements.  We would also consider combined effects (e.g. slight cycle and slight yield improvements together) and identify surfaces (e.g. combinations of ΔT and ΔS that achieve a productivity gain).  All assumptions (e.g. linear throughput vs cycle) and constraints (no double-counting) would be explicit.

# Rival Explanations & Missing Data

1. **Conventional automation vs AI:**  Many claimed gains can also come from non-AI methods.  For example, traditional offline programming tools or optimization algorithms (not using ML) could yield similar cycle improvements as Realtime’s service.  Similarly, high-performance servo controls (even without AI) can speed cycles and precision.  In fact, much of a robot cell’s cost and delay is in integration (hardware/sensors), not raw AI capability.  In one example, the robot arm was only ~28% of cell cost – the rest is tooling and engineering.  Thus throughput is often limited by these factors.  Put differently, even a 50% AI improvement in “programming time” might translate to a small gain once integrated.  Likewise, conventional vision systems with simple algorithms may catch many defects if properly tuned.  The summary is that not all software automation is AI, and many improvements (e.g. dynamic path planning, sensor calibration) have been achieved without ML.  

2. **Integration/software bottlenecks:**  Evidence suggests that *software integration* issues, not lack of AI, often drive performance gaps.  The Cycle Time article notes that “most commissioning delay does not come from broken hardware… [but] from software errors caught too late”.  These include mismatched parameters, wiring differences, or PLC logic bugs that AI cannot inherently solve.  If these conventional problems dominate downtime and rework, then adding AI may have limited effect until those issues are solved.  In short, bottlenecks in data/integration architectures or worker training can explain delays that AI alone won’t fix.  

3. **Data and measurement gaps:**  Our analysis is hampered by missing or aggregated data.  For instance, China’s own production of robots (625,000 units in 2023) far exceeds its IFR-installed flow (276,288 in 2023), implying many units were exported or stockpiled.  Without knowing how many robots actually entered production (vs being exported or held in inventory), one cannot directly tie robot counts to output.  Likewise, **robot “operational stock”** as reported by IFR may not reflect actual on‐line utilization (some robots may be idle spares).  This stock is an accounting figure (IFR compiles it from historical installs) and lacks independent verification.  If, for example, many old robots retired early or sat unused, the true production capacity diverges from IFR stock.  These missing measurements mean that robot counts alone are an unreliable proxy for productive output; we caution against inferring economy-wide productivity gains from the published statistics without complementary data (e.g. actual line throughput).

**Sources:** Data on installations and stock are from IFR press releases (US/China) and Chinese government reports.  Process details draw on industry articles.  AI cases come from vendor disclosures and case studies.  Cost and schedule figures are from integrator publications.  All claims are directly sourced as cited.