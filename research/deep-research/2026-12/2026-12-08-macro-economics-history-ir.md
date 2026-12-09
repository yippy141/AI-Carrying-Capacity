# Grounding a US–China AI Conversion Model in Economics, Economic History, and International Relations

## Why serious AI macro models diverge so radically

The first correction to make is that the much-repeated “10×–50× disagreement” is **not a clean comparison of estimates of the same variable**. The leading papers report different objects: Acemoglu reports a ten-year **TFP level effect**; the OECD reports **annual labour-productivity growth contributions**; Davidson defines “explosive growth” as **world GDP growth above 30% per year**; GATE models endogenous investment, compute, automation, and output paths rather than offering a single calibrated ten-year GDP forecast; and Korinek–Suh study transition dynamics conditional on reaching increasingly general automation. citeturn906209search8turn906209search9turn189246search5turn189246search0turn906209search1

A like-for-like exercise nevertheless shows why a 10×–50× range can emerge. Acemoglu's preferred “hard-task” case implies less than a 0.53% TFP-level increase over ten years, equivalent to roughly **0.053 percentage point of extra TFP growth per year** if smoothly annualized. The OECD's rapid-adoption US scenario is **1.28 percentage points of additional labour-productivity growth per year**. Numerically, that is about **24×** Acemoglu's annualized figure; ten years at 1.28% compounds to about 13.6%, roughly **26×** a 0.53% level effect. But this is still not an apples-to-apples comparison: labour productivity includes capital deepening, while Acemoglu's headline is TFP. Davidson's >30% explosive-growth threshold is a different object again. The honest conclusion is therefore: **a 10×–50× divergence is real as a description of scenario space, but not as a single empirically identified disagreement over one estimand.** citeturn906209search8turn906209search9turn189246search5

The deeper disagreement is about four mechanisms: **substitution across tasks, automation breadth, endogenous accumulation, and reallocation/diffusion frictions**.

### The explosive-growth family

Epoch's GATE model aggregates effective task labour using a CES function,

\[
T(t)=\left[\int_0^1 T_i(t)^{\rho}\,di\right]^{1/\rho},
\]

with \(\rho<0\). Since \(\sigma=1/(1-\rho)\), this means \(\sigma<1\): tasks are gross complements, not easy substitutes. Automated tasks can be supplied by either humans or AI; unautomated tasks still require humans. Aggregate output takes the form

\[
Y=T^{\,1-\alpha-\mu}K^\alpha F^\mu,
\]

where \(K\) is reproducible capital and \(F\) is a non-accumulable factor. The explosive force therefore does **not** come from assuming away all bottlenecks. It comes from allowing the stock of effective digital labour to become very large while output is reinvested into compute, hardware, software R&D, and capital. GATE's own authors caution that its quantitative allocation results should not be treated as reliable forecasts: default runs can direct implausibly large shares of world output toward AI development, which is precisely why its strongest value is mechanistic rather than predictive. citeturn189246search0turn189246search6

Korinek and Suh likewise use a continuum of tasks combined through CES production,

\[
Y=A\left[\int y(i)^{(\sigma-1)/\sigma}d\Phi(i)\right]^{\sigma/(\sigma-1)},
\]

and typically assume \(\sigma<1\), with their numerical illustration using \(\sigma=0.5\). Automation moves a threshold through task-complexity space. Their central result is subtle: with complementary tasks, wages can initially rise because labour becomes concentrated in the shrinking set of tasks for which it remains scarce; if automation outpaces capital accumulation, that scarcity eventually disappears and labour income can collapse even before literally every task is automated. In a calibration with very strong complementarity, \(\sigma=0.2\), they show wages rising until roughly 80% of tasks are automated and then falling sharply once the critical threshold is crossed. citeturn374237search3turn374237search49turn374237search50turn374237search51

Aghion, Benjamin Jones, and Charles Jones obtain related dynamics from the fraction of tasks \(\beta_t\) that has been automated:

\[
Y_t=A_t\left[
\beta_t\left(\frac{K_t}{\beta_t}\right)^\rho+
(1-\beta_t)\left(\frac{L}{1-\beta_t}\right)^\rho
\right]^{1/\rho},
\]

which simplifies to

\[
Y_t=A_t\left[
\beta_t^{1-\rho}K_t^\rho+
(1-\beta_t)^{1-\rho}L^\rho
\right]^{1/\rho}.
\]

Again, \(\sigma=1/(1-\rho)\) governs whether an increasingly abundant machine input can substitute for scarce human tasks. Their semi-endogenous R&D channel is especially important for the conversion model: if idea production is approximately \(\dot A=A^\phi X\), then with \(\phi<1\) the usual “ideas get harder to find” force limits growth when research effort \(X\) grows only with population. But if AI makes **effective research effort itself reproducible**, automation can relax that demographic constraint. Whether this creates a level increase, a permanently higher growth rate, or explosive feedback depends on \(\phi\), automation of R&D tasks, capital substitutability, and the remaining bottleneck tasks. citeturn189246search47turn189246search49turn189246search10

Davidson makes this feedback explicit. A representative formulation has goods production and idea production both depending on capital and labour-like inputs, for example

\[
Y=A^\eta K^\alpha L_Y^\gamma W^{1-\alpha-\gamma},
\]

\[
\dot A=A^\phi K^\beta L_A^\lambda W^{1-\beta-\lambda},
\qquad
\dot K=sY-\delta K.
\]

The explosive case requires AI not merely to automate final-output tasks, but to substitute into **research and implementation tasks strongly enough that the production of capital and ideas feeds back on itself faster than diminishing returns absorb the feedback**. Davidson therefore treats “AI can write code” and “AI can autonomously replicate the entire effective R&D/implementation process” as radically different macroeconomic states. citeturn189246search5

The 2026 Davidson–Halperin–Houlden–Korinek extension makes this feedback-loop logic more general: it models an innovation network in which automation in one research sector raises research productivity elsewhere and derives conditions under which technological plus economic feedback overwhelms semi-endogenous diminishing returns. The important conceptual point for the Atlas is that **where automation enters the network matters as much as how much is automated**: a task in semiconductor R&D or AI R&D can have a much larger multiplier than an equally sized final-goods task because it sits upstream of many subsequent innovation processes. citeturn374237search10

### The bottleneck and “normal technology” family

Ben Jones's 2025 R&D model isolates three variables: the share of research tasks AI can perform, AI productivity on those tasks, and a bottleneck parameter governing how those task outputs aggregate. His core result is that arbitrarily high machine intelligence is not sufficient if an irreducible share of research remains a weak link. With a harmonic-mean-like bottleneck, \(\theta=-1\), AI must automate roughly half of human research tasks before transformative acceleration is feasible at all; at 80% automation, the machine-productivity requirement is dramatically lower. In one illustrative calculation, letting machine intelligence rise by orders of magnitude produces only modest research acceleration under strong bottlenecks because the unautomated tasks dominate the aggregator. citeturn906209search0turn906209search6

This is the mathematically cleanest way to understand the disagreement. With an arithmetic-like aggregator, an extremely productive automated task can pull the whole average upward. With a geometric or harmonic aggregator, the low-productivity task pulls the whole system downward. Thus the key empirical object is not “AI intelligence” in the abstract but the **cross-task elasticity of substitution and the measure of tasks that remain genuinely non-automatable**. citeturn906209search6

An even more consequential paper appeared in November 2026: Charles Jones and Christopher Tonetti's *Past Automation and Future AI: How Weak Links Tame the Growth Explosion*. Using US historical data, they estimate that productivity on capital-performed tasks improved about **5 percentage points per year faster** than productivity on labour-performed tasks since 1950. Their model can still generate explosive growth, but weak-link tasks make the transition much slower. The paper's baseline historical calibration raises per-capita growth gradually rather than immediately; a much faster computer-sector calibration accelerates explosively sooner. It therefore provides an important bridge between the “explosive” and “normal” camps: **explosion can be mathematically possible yet empirically far away because the transition path is governed by weak links.** The authors explicitly label their future simulations speculative. citeturn359779search0turn359779search8

Acemoglu's *Simple Macroeconomics of AI* asks a narrower question. If AI produces local cost reductions on a known set of existing tasks, a version of Hulten's theorem implies that the first-order aggregate productivity gain is approximately the expenditure/value-added weight of affected tasks multiplied by their cost reduction. Applying exposure estimates and experimental productivity effects yields an upper estimate of about **0.66% TFP over ten years**; assuming future exposed tasks are harder and yield much smaller gains lowers this below **0.53%**. His corresponding GDP-level gains are larger once investment responses are included, but remain modest compared with transformative-growth models. citeturn906209search8

The IMF makes an underappreciated qualification to Acemoglu's result explicit: this Hulten-style approach is designed for **incremental, non-transformational changes**. It is not an estimator of new industries, accelerated science, endogenous invention, or large structural transformation. Consequently, one should not interpret the 0.53% number as evidence against an R&D-feedback mechanism; it is evidence about a different mechanism. citeturn374237search2turn374237search11

The OECD sits between these poles. Its 2025 G7 study combines task exposure, estimated micro-level productivity effects, and technology-adoption paths benchmarked to historical diffusion curves. For the United States it estimates an AI contribution to annual labour-productivity growth of **0.41 pp** under slow adoption and baseline capabilities, **0.99 pp** under medium adoption and expanded capabilities, and **1.28 pp** under rapid adoption resembling mobile-phone diffusion. The OECD explicitly attributes cross-country variation to sectoral composition, exposure, and adoption speed; manufacturing-intensive economies gain less absent a robotics channel. citeturn906209search9turn906209search2

Narayanan and Kapoor's “AI as Normal Technology” is not a calibrated macro model, and it should not be presented as one. Its contribution is a causal sequence: **invention → innovation/complementary redesign → adoption → diffusion**. A system can be technically deployed instantly while economic diffusion remains slow because organisations must change workflows, liability structures, software, training, standards, procurement, and complementary physical processes. Their strongest rival hypothesis to the fast-automation literature is therefore that technical capability is not the binding clock; organisational and institutional adaptation is. citeturn189246search17turn189246search52

The IMF's global model operationalizes something close to the Atlas's conversion distinction. It feeds three country-level quantities—**AI exposure, preparedness, and access**—into a multi-region dynamic general-equilibrium model. Advanced economies benefit more in its simulations because similar model capabilities produce different productivity gains depending on infrastructure, skills, institutions, and access to technology and data. That is essentially a formal version of “frontier access is not realised outcome.” citeturn374237search0turn374237search9

Chinese work does not support a single alternative “Chinese model.” The most transparent public macro estimate I found is CICC's 2024 *AI Economics* work, subsequently summarized in its 2025–26 research publications: using a “meta-task” framework that incorporates falling AI costs, improving capability, and deployment costs, CICC estimated that AI could raise China's **2035 GDP level by about 9.8% relative to a 2024 baseline**, or roughly **0.8 percentage point of additional annual growth** over the decade. That is closer to the OECD's middle-to-high scenarios than to either Acemoglu's lower bound or explosive-growth models. It remains a scenario estimate rather than a national-accounts measurement. citeturn346988search36turn346988search37

PKU's *China Economic Quarterly* in 2026 published a dynamic general-equilibrium model separating **job-substituting AI from job-augmenting AI**. Its central mechanism is distributional: substituting AI raises capital returns and skill premia and can enlarge wealth inequality, while augmentation produces different incidence. This is useful for the Atlas because two countries can have the same measured GDP increment but very different distribution quality and political adaptation stress. citeturn346988search0

CICC economist Peng Wensheng's Tsinghua presentations offer another Chinese mechanism: scale economy and large domestic application markets may matter because AI has high fixed costs, low marginal costs, and learning/application externalities. This is closer to an industrial-organisation argument than a conventional Solow growth-accounting result, and it should be coded as expert analysis rather than calibrated causal evidence. citeturn346988search5turn346988search8

Official Chinese policy documents go farther in ambition but not in causal measurement. The *15th Five-Year Plan* calls for comprehensive implementation of “人工智能+” (“AI Plus”) across industry, science, public services, and government, while the National Data Administration's November 2026 plan targets digital-economy core-industry value added of **12.5% of GDP by 2030**. That is a policy target for a broad digital-economy category, **not an AI contribution to GDP**. citeturn124227search6turn124227search3

The model disagreement can therefore be written compactly as:

\[
\Delta Y
=
f\big(
a,\,
\sigma,\,
g_K,\,
\phi,\,
\text{R\&D position},\,
r,\,
d,\,
b
\big),
\]

where \(a\) is the automatable task share, \(\sigma\) the cross-task substitution elasticity, \(g_K\) capital/compute accumulation, \(\phi\) returns to accumulated knowledge, “R&D position” captures whether automation occurs upstream in innovation, \(r\) is reallocation capacity, \(d\) diffusion speed, and \(b\) the residual bottleneck mass. The single most informative empirical programme is therefore not forecasting “AGI date”; it is estimating those parameters.

## National-accounts reality check: what is actually visible in 2024–2026 GDP

The cleanest conclusion is also the most important: **neither the US nor China currently publishes an identifiable national-accounts decomposition of GDP growth into “AI investment”, “AI consumption”, “AI exports”, and “AI TFP.”** TFP is not an expenditure category in the first place. It is an inferred production-side residual after accounting for capital and labour input growth. Any report that presents an official AI-specific GDP/TFP decomposition for 2024–26 is constructing it from proxies or modelling assumptions, not reading it from the national accounts. citeturn124227search4turn374237search19

### United States

The strongest directly observed AI-related contribution so far is an **investment buildout**, but even that cannot be cleanly separated from non-AI IT spending. The Federal Reserve's July 2026 note constructs a proxy from software, data-centre construction, power facilities, computers/peripherals, and associated net exports. In 2026 Q1, measured contributions to annualized quarter-on-quarter GDP growth were **+0.53 pp from software, +0.03 pp from data centres, +0.03 pp from power facilities, +0.59 pp from computers/peripherals, and –0.45 pp from net exports of computers/peripherals/parts**. On that construction, gross selected capex contributed 1.18 pp before the import adjustment, but the approximate net contribution was about **0.73 pp**. citeturn124227search1turn124227search4

That import adjustment is analytically crucial. A hyperscaler buying a $10 million imported accelerator adds $10 million to equipment investment but also, approximately, $10 million to imports; there is no $10 million increment to US GDP merely because the server was installed domestically. Domestic construction, software, engineering, electricity infrastructure, and domestically produced equipment add value; the foreign-produced chip itself does not. The Fed explicitly warns that gross AI capex overstates domestic GDP contribution when imported equipment is ignored. citeturn124227search4

The second complication is category breadth. “Computers and peripherals” includes non-AI computers; software investment includes large amounts unrelated to generative AI; data centres host ordinary cloud and internet workloads as well as AI. Conversely, hyperscalers increasingly lease data-centre capacity, so company-reported capex can understate total infrastructure investment. The Fed's series is therefore a deliberately broad **AI-buildout proxy**, not an AI satellite account. citeturn124227search4

The scale is nevertheless large. Alphabet spent **$91.4 billion** on capital expenditures in 2025, up from **$52.5 billion** in 2024, primarily on technical infrastructure, and expected a further significant increase in 2026. The IEA reported that aggregate capex by five large technology companies exceeded **$400 billion in 2025** and was set to increase sharply in 2026, while data-centre electricity consumption rose 17% in 2025. These are corporate/infrastructure flows, not GDP contributions, but they explain why the investment channel appears before a clean aggregate TFP acceleration. citeturn775717search5turn668501search6

As of the latest available BEA release before 8 December 2026, real US GDP grew at a **4.3% seasonally adjusted annual rate in Q3 2026**, revised up from the advance estimate of 3.4%. Investment, consumer spending, and government spending contributed positively; exports fell and imports rose. This release does not identify AI as a causal category. The revision itself—0.9 percentage point—is a useful warning against excessive precision in near-real-time AI attribution. citeturn124227search0

So far, there is much weaker evidence for a large **measured consumption channel**. Users may receive substantial consumer surplus from free or bundled AI services, but consumer surplus is not GDP. A free model whose quality doubles can generate large welfare gains without a commensurate increase in nominal final expenditure. Likewise, enterprise use can raise measured output only once it changes prices, quantities, margins, hours, or investment sufficiently to show up in the accounts; quality improvements and unpriced internal use can be partly missed. The IMF's 2026 work on generative AI and national-account measurement emphasizes precisely this gap between micro productivity and measured aggregate statistics. citeturn374237search19

The correct US interpretation for 2024–26 is therefore: **visible AI macro contribution is currently weighted toward \(I\), especially structures, equipment, software and complementary power investment; an offsetting import channel is material; downstream \(C\), exports of services, and especially \(A\)/TFP remain much harder to isolate.** That does not mean TFP effects are zero—only that they are not identified as “AI TFP” by current accounts. citeturn124227search4turn374237search19

### China

China's national accounts tell a parallel but structurally different story. For the first three quarters of 2026, real GDP was **RMB 107.1071 trillion**, up **4.6% year over year**. Expenditure-side contributions were **2.1 percentage points from final consumption, 1.3 points from gross capital formation, and 1.2 points from net exports of goods and services**. Those three contributions sum to the reported growth rate. None is published as AI-specific. citeturn124227search2

Production-side data show sectors associated with digitisation growing faster than the aggregate: information transmission, software and IT services generated **RMB 5.8522 trillion** of value added in the first three quarters and grew **10.4% year over year** in real terms; manufacturing value added was **RMB 27.5672 trillion**, up **5.6%**. But the 10.4% figure is sectoral value-added growth, not AI TFP, and it cannot be added to expenditure-side investment contributions without double-counting the same production. citeturn124227search5

NBS releases also show rapid growth in AI-adjacent physical categories—integrated circuits, digital product manufacturing, industrial-control computers and similar equipment—but again these are industrial-output indicators, not an AI GDP decomposition. China's strong 2026 exports are partly connected to the global AI capital-goods cycle according to PKU NSD's macro researchers, but determining how much Chinese net-export growth is specifically caused by foreign AI investment would require input-output and product-level trade attribution beyond the official GDP tables. citeturn346988search2turn346988search7

China's “AI Plus” and 15th Five-Year Plan policies also deliberately blur the boundary between “AI sector” and economy-wide adoption. They aim to integrate AI with manufacturing, logistics, science, public administration and services, so successful conversion should increasingly appear as productivity in **non-AI industries**, not merely as growth of an AI industry category. The 12.5%-of-GDP digital-core target is therefore a poor proxy for total AI impact and should not be inserted directly into an AI growth equation. citeturn124227search6turn124227search3

For the Atlas, the national-accounts discipline should be:

\[
Y=C+I+G+NX
\]

on the expenditure side, while

\[
\Delta \ln Y
\approx
\alpha\,\Delta\ln K+
(1-\alpha)\,\Delta\ln L+
\Delta\ln A
\]

is a growth-accounting decomposition. **Do not place \(A\) beside \(C\), \(I\), \(G\), and \(NX\)** as though TFP were a fifth expenditure component. Also distinguish the stock of installed AI capital from the flow of investment; a billion dollars of investment this year enters GDP as a flow, while its later productive services enter growth accounting through capital services.

A useful staged-review conclusion is therefore:

| National-accounts question | US, 2024–26 | China, 2024–26 |
|---|---|---|
| AI-specific investment directly identified? | No; broad Fed proxy exists | No |
| AI-related capex visibly large? | Yes, especially IT/software/data centres/power | Yes, in digital/equipment/manufacturing proxies |
| Imported AI equipment materially offsets domestic GDP? | Yes | Depends on product; China is more upstream in some equipment/supply chains |
| AI-specific consumption identifiable? | No | No |
| AI-specific export contribution identifiable? | No | No |
| AI-specific TFP officially identifiable? | No | No |
| Best current inference | Buildout phase dominated by capital formation | Mix of industrial production, capex, exports and adoption; still not causally separable |

These entries follow directly from the structure and limitations of the official releases rather than from an assumed US or China advantage. citeturn124227search4turn124227search2turn124227search5

## Where rents and geopolitical leverage actually accrue

“Value capture” needs at least six separate denominators: **revenue, accounting profit, economic rent, consumer surplus, domestic GDP, and national GNI**. A country can host huge AI investment but capture little national income if the equipment, IP, cloud rents, and equity ownership are foreign. Conversely, a domestic firm can capture enormous shareholder income from sales abroad without those sales all being domestic GDP.

At present, the clearest accounting margins are upstream. NVIDIA's fiscal-2026 revenue reached **$215.9 billion**, with growth dominated by data-centre compute and networking; by fiscal Q3 2027, the quarter ending 25 October 2026, data-centre revenue alone was **$107.6 billion**. These figures do not measure monopoly rent, but the combination of scale, margins, ecosystem lock-in and constrained alternative supply indicates unusually strong supplier surplus at the accelerator/platform layer. citeturn775717search21turn775717search16

TSMC earned **US$55.21 billion of net income on US$122.42 billion of 2025 revenue**, with a **59.9% gross margin and 50.8% operating margin**. ASML reported **€32.7 billion of 2025 net sales, a 52.8% gross margin and €9.6 billion of net income**, while recognizing 48 EUV systems. Again, accounting profit is not identical to economic rent, but these margins and technological concentration demonstrate why lithography and leading-edge foundry capacity confer leverage disproportionate to their share of final AI-service revenue. citeturn775717search0turn775717search6

The geopolitical component is even clearer because governments are actively treating compute as a controllable strategic input. As of late 2026, US export rules continue to impose licences on advanced computing items and semiconductor manufacturing equipment for China-linked destinations and users, and November 2026 rules extended control logic to certain **remote access** to advanced computing power, not just physical chip shipments. This converts upstream technical concentration into a potential state instrument: control over compute can travel through chips, fabs, cloud access, data-centre due diligence and allied export-control regimes. citeturn668501search9turn668501search7

Power is different. Electricity is indispensable, but in regulated utility systems scarcity does not automatically translate into NVIDIA-like margins. The leverage lies more in **interconnection queues, generation availability, transmission, permitting, site selection, and time-to-power** than in globally scalable IP rent. The IEA's 2026 work stresses that very large data-centre loads can materially reshape grid topology and that AI workloads create unusually rapid power swings, making grid flexibility and storage strategic complements to compute. citeturn668501search10turn668501search4

Hyperscalers occupy a mixed position: they are both gigantic buyers of upstream chips and sellers of scarce cloud capacity. Alphabet's $91.4 billion of 2025 capex illustrates the capital intensity needed to remain in the frontier club. Their advantage is not just ownership of servers; it is the combination of financing capacity, global data centres, software ecosystems, distribution, enterprise relationships, and the ability to internalise model deployment into existing products. citeturn775717search5

Model labs may have less durable rents than today's valuations imply if foundation models become substitutable. That possibility has a strong historical precedent. In mainframes, IBM captured rents through vertically integrated hardware, software, service and standards. In the PC transition, modular architecture weakened IBM's control; platform rents migrated toward Microsoft and Intel, whose complementary standards became harder to substitute than the assembled PC itself. Bresnahan and Greenstein's work explicitly highlights how platform sponsorship and modularisation changed who could appropriate value even as computing itself became cheaper and more widely available. citeturn668501search52turn668501search24turn668501search29

The internet repeated the pattern in a different form: open protocols commoditised parts of connectivity and infrastructure while network effects, software, search, advertising, cloud, and application-layer ecosystems created new bottlenecks elsewhere. The lesson is not “the model layer will certainly commoditise.” It is that **rents migrate toward the least substitutable complement**. If models become interchangeable, rent may shift to proprietary data, workflow integration, distribution, compute, identity/payment rails, or customer switching costs. If frontier models retain sharply differentiated capability on high-value tasks, model labs can retain the bottleneck instead. citeturn668501search30turn668501search29

That suggests a better stack model than “who has the best LLM?”:

\[
R_j \propto
\frac{\text{scarcity}_j \times \text{switching costs}_j \times \text{upstream dependence}_j}
{\text{substitutability}_j}
\]

where \(R_j\) is rent potential at layer \(j\). Geopolitical leverage adds another term: whether access to layer \(j\) can be **selectively denied** at acceptable cost to the denying state.

Enterprise adopters can capture substantial surplus even if model margins fall. If an insurer, manufacturer, bank or biotech firm uses commoditised models to redesign workflows, proprietary processes and organisational capital can allow the downstream firm—not the model vendor—to retain most of the productivity gain. Conversely, if cloud/model suppliers can price-discriminate up to the enterprise's willingness to pay, more surplus remains upstream. The incidence therefore depends on competition and switching, not just technological productivity.

Workers face the same distinction. Automation models predict a **displacement effect** when capital takes over tasks previously performed by labour, but new tasks and complementarity can reinstate labour demand. Acemoglu and Restrepo's task framework therefore implies that labour's share depends on the balance between automation, task creation, comparative advantage and reallocation—not on a generic variable called “AI adoption.” citeturn374237search27turn374237search33

For non-frontier countries, the crucial difference is between **access** and **appropriation**. Cheap imported AI can raise welfare and local productivity while simultaneously sending cloud, semiconductor and IP rents abroad. The IMF's global simulations find precisely this risk: countries with weaker infrastructure, human capital, regulatory readiness, or access capture less of the productivity gain, widening cross-country income gaps even when AI improves absolute welfare. citeturn374237search0turn374237search9

This produces a useful geopolitical taxonomy:

| Layer | Likely source of rent | Leverage mechanism | Main erosion risk |
|---|---|---|---|
| Lithography | Extreme technological scarcity | Equipment denial/service dependence | Indigenous substitution |
| Leading-edge fabs | Process know-how, scale, yields | Foundry allocation / location | Geographic diversification |
| GPU/accelerator design | Hardware–software ecosystem | Compute denial, CUDA-like lock-in | Rival accelerators/custom silicon |
| Power/grid | Local scarcity, queue position | Time-to-power | New generation/transmission |
| Hyperscalers | Capital, distribution, cloud stack | Remote compute access | Multi-cloud / sovereign compute |
| Model labs | Capability frontier, brand, tooling | API/model access | Open weights / model convergence |
| Enterprises | Workflow/data/complements | Sector-specific know-how | Supplier capture / weak execution |
| Workers | Scarce tacit/physical/social tasks | Labour bottlenecks | Automation / task redesign |

The ranking should remain empirical rather than hard-coded. citeturn775717search0turn775717search6turn668501search9turn668501search10turn374237search27

## What economic and military history says about “conversion”

The historical record is unusually hostile to the proposition that **the inventor automatically captures the downstream payoff**.

Electrification is the classic case. Paul David showed that the dynamo's productivity payoff was delayed because factories first had to reorganise around electric unit drive. Simply replacing a steam engine with an electric motor while retaining shafts, belts and old plant layouts captured only a fraction of the potential. The larger payoff arrived when firms redesigned factories, material flow and production organisation. The relevant “technology” was therefore electricity **plus complementary organisational capital**. citeturn272061search48turn272061search51

This is perhaps the most direct economic-history analogue for AI conversion. A country that leads in models but inserts them into unchanged bureaucracies, hospitals, factories or firms may resemble an early electrified factory that retains shaft-era organisation. A follower that adopts slightly weaker models but redesigns workflows, liability, procurement and management can plausibly realise more aggregate productivity.

Steam gives a second warning against capability-to-GDP shortcuts. Crafts's growth accounting finds that steam's productivity contribution was initially small and reached its largest effects many decades after Watt; later reviews put the maximum impact roughly a century after the famous patent. The reason was cumulative diffusion across engines, transport, factory machinery and complementary capital rather than the date of invention itself. citeturn272061search0turn272061search8

Synthetic dyes provide an even stronger “fast follower wins” case. William Perkin discovered the first commercially successful synthetic dye in Britain in 1856, yet Germany subsequently dominated the industry; historical estimates put Germany's world synthetic-dye share around **85% by 1900**. Research-oriented universities, trained chemists, industrial laboratories, patent/institutional arrangements, process learning, and close customer–producer relationships mattered more than first discovery. citeturn272061search17turn272061search18

That case maps cleanly onto a conversion hypothesis: **frontier invention is separable from the national system that scales, improves, commercialises, and embeds it**. For AI, the analogues are engineering labour, data-centre construction, power, sectoral integration, capital markets, management, standards, procurement, and feedback between users and developers.

Semiconductors show a similar distinction between invention and manufacturing conversion. US firms pioneered much of the integrated-circuit industry, but Japanese firms rapidly gained memory-market share in the 1970s and 1980s through manufacturing quality, process control, financing structures and scale. Later, foundry specialisation concentrated leading-edge fabrication in Taiwan even though much semiconductor IP, equipment and design remained distributed across the US, Japan and Europe. The strategic payoff became a network property rather than a simple national invention property.

Computing history adds a more specific layer-capture lesson. IBM's mainframe leadership did not guarantee capture of the personal-computer era. Modularisation and compatible standards allowed value to migrate to component and software platforms. Empirical work on the PC market finds substantial innovative rents associated with product differentiation and platform positions rather than merely assembly. citeturn668501search24turn668501search29

Military technology exhibits the same conversion gap. Soviet theorists articulated the idea of a “reconnaissance-strike complex” before the United States demonstrated the mature system operationally. The US advantage came from integrating sensing, communications, command-and-control, precision munitions, platforms and doctrine into a working system-of-systems. Research on reconnaissance-strike diffusion explicitly notes this inversion: **conceptual recognition did not equal operational conversion**. citeturn272061search23

The 1991 Gulf War made that integration visible. Only a minority of munitions were precision guided—about **8%** by one widely used accounting—but subsequent conflicts saw the share rise dramatically. The key strategic advantage was not a single precision bomb; it was the kill chain connecting reconnaissance, targeting, communications, delivery and battle-damage assessment. citeturn272061search33

Aviation between the world wars is another warning against a single “technology frontier.” Germany, Britain and the United States all possessed sophisticated aircraft technology, yet developed different operational doctrines, organisational structures and force mixes. What mattered in war was not ranking aircraft in isolation but whether reconnaissance, communications, maintenance, air defence, combined-arms doctrine and industrial replacement were integrated coherently.

Across these cases, six conversion mechanisms recur:

1. **Complementary capital:** factories, grids, logistics, software, communications.
2. **Organisational redesign:** firms or militaries must change workflows and doctrine.
3. **Skilled human capital:** engineers, managers, technicians and operators convert prototypes into systems.
4. **Scale and process learning:** manufacturing yield and deployment feedback often outweigh first invention.
5. **Institutional flexibility:** financing, procurement, standards and liability determine diffusion speed.
6. **System integration:** the payoff often belongs to the actor that connects components, not to the inventor of the highest-performing component.

The counterexample is important: first movers *can* compound when learning curves, proprietary complements, network effects, standards, deep capital markets and cumulative R&D all reinforce the initial lead. ASML's lithography position and today's accelerator ecosystem illustrate how difficult such compounded advantages can become to dislodge. The historical lesson is therefore conditional, not “followers always win.”

## Rapid technological shifts, relative power, and alliance behaviour

The international-relations problem begins where welfare economics ends. A technology can make both states richer and still make war risk higher if it changes their **relative future bargaining power** fast enough.

Powell's commitment-problem framework is the most useful formal baseline. Preventive war, first-strike/pre-emption problems, and bargaining over objects that affect future power all share a mechanism: **a sufficiently large and rapid anticipated shift in relative power can make today's bargain non-credible because the future stronger state cannot commit not to exploit its greater bargaining position later**. The problem is not necessarily malign intentions; it is the inability to write an enforceable contract across time. citeturn491033search49turn491033search1

For AI, the dangerous variable is therefore not simply \(\Delta GDP\). It is something more like

\[
\frac{d}{dt}
\left(
\frac{\text{future coercive capability}_A}
{\text{future coercive capability}_B}
\right),
\]

combined with uncertainty over the size and permanence of that shift. If one side believes the other is approaching a temporary window in which it can monopolise compute, disable command systems, dominate intelligence, accelerate weapons R&D or permanently deny the rival frontier access, the commitment problem becomes stronger than if AI merely raises civilian productivity by the same amount.

Waltz's structural realism says shifts in the distribution of capabilities create incentives for balancing, but Stephen Walt's balance-of-threat refinement is more diagnostic for AI. States respond not simply to aggregate power but to **aggregate power, proximity, offensive capability, and perceived intentions**. A technologically dominant state can therefore avoid provoking maximal balancing if its advantage is difficult to convert into coercive offensive power and if restraint is credible; conversely, a modest economic lead can generate strong balancing if it yields acute offensive leverage. citeturn491033search47turn491033search48

This distinction matters for semiconductor controls. Export controls can slow a rival's access to frontier compute, but they also reveal that compute access is politically conditional. To allies and non-aligned states, the relevant calculation becomes not only “whose technology is better?” but “how vulnerable would I be if I depend on this stack?” Current US rules extending controls from physical chips toward remote compute make this dependence more legible. citeturn668501search7turn668501search9

That helps explain hedging. The modern hedging literature defines it as deliberately avoiding full alignment while pursuing contradictory insurance policies—economic engagement with one power, security cooperation with another, technology diversification, and fallback capacity. Hedging is most attractive when both threat and future support are uncertain. citeturn491033search10turn491033search21

For an AI-dominant state, this means that superior models do not mechanically produce a larger geopolitical bloc. Secondary states may simultaneously buy its cloud services, pursue sovereign compute, retain Chinese equipment in lower-risk layers, join US security partnerships, and support multilateral technical standards. The more coercible the technology stack appears, the stronger the incentive to diversify suppliers and build “option value.”

Credible restraint is difficult precisely because declarations are cheap. Mechanisms are more credible when they change the **payoff structure or observability** rather than relying on promises. In an AI setting, candidates include jointly observable compute thresholds; advance notification of very large training clusters; reciprocal restrictions on certain military deployments rather than broad civilian capability; verification based on hardware or energy signatures; crisis communication around autonomous cyber/military incidents; diversified allied access arrangements that reduce fear of sudden cut-off; and policies that slow irreversible concentration of coercive capability. These are policy mechanisms inferred from commitment theory, not historically validated AI arms-control instruments.

A particularly important design principle follows from Powell: **an agreement that merely redistributes benefits today does not solve a commitment problem if tomorrow's power shift remains unchanged**. A restraint regime must either slow the shift, reduce its military convertibility, make violations observable and punishable, or preserve enough countervailing capability that the future stronger party still has incentives to comply. citeturn491033search49

The welfare/relative-power distinction can be represented as:

\[
W_i' > W_i
\quad \forall i
\]

while simultaneously

\[
\frac{P_A'}{P_B'} \gg \frac{P_A}{P_B}.
\]

Pareto-improving technology does not eliminate strategic instability if \(P\)—usable bargaining or coercive power—changes asymmetrically.

## Implications for the AI Conversion Atlas

The existing Atlas decomposition—frontier access, conversion capacity, diffusion speed, adaptation stress, distribution quality and realised outcomes—is well aligned with the strongest findings above. The research suggests tightening it into a **mechanism-and-identification model rather than a scoreboard**.

A candidate structural relationship is:

\[
O_{cst}
=
F\!\left[
A^{frontier}_{ct},
\ a_{cst},
\ \sigma_{cs},
\ K^{comp}_{cst},
\ R_{cst},
\ D_{cst},
\ B_{cst},
\ M_{ct}
\right]
-\Psi(S_{cst}),
\]

where \(O\) is realised outcome in country \(c\), sector \(s\), time \(t\); \(A^{frontier}\) is frontier access; \(a\) is automatable-task share; \(\sigma\) task substitutability; \(K^{comp}\) complementary capital; \(R\) reallocation/organisational capacity; \(D\) diffusion; \(B\) bottleneck severity; \(M\) upstream multiplier position, especially R&D; and \(S\) adaptation stress.

The most useful measurable parameters are not model benchmark scores but the ones that separate rival mechanisms:

| Parameter / mechanism | Observable candidate | What would discriminate models |
|---|---|---|
| Automation breadth \(a\) | Share of economically weighted tasks completed end-to-end without human intervention | Fast rise supports transformative models; plateau supports bottleneck models |
| Task elasticity \(\sigma\) | Output response when one task input becomes very cheap/abundant | \(\sigma<1\) strongly favours weak-link dynamics |
| R&D automation | Fraction of research cycle autonomously executed, including experiment/validation | Upstream automation supports endogenous-growth feedback |
| Capital response | Real compute, data-centre, grid and software investment | Rapid \(K\) growth validates capital-feedback channel |
| Organisational conversion | Time from pilot to workflow redesign and scaled production | Long lags favour normal-technology diffusion |
| Reallocation capacity | Worker/job transitions, firm entry/exit, capital reallocation rates | Fast reallocation raises aggregate realised gain |
| Complementary capital | Grid, cloud, robotics, data, digital management systems | Distinguishes model access from deployability |
| Bottleneck mass | Economic weight of tasks that remain human/physical/regulatory | Small persistent share can dominate when \(\sigma<1\) |
| Rent localisation | Domestic VA/GNI per dollar of AI expenditure | Separates “AI use” from national capture |
| Strategic convertibility | Time/cost to turn civilian AI into military/intelligence advantage | More relevant to IR instability than GDP alone |
| Dependence concentration | HHI/supplier concentration at chips, fab, cloud, model and power layers | Predicts coercive leverage and hedging |
| Distribution incidence | Labour share, wage dispersion, capital income, regional concentration | Captures adaptation stress despite GDP gains |

The most important identification strategy is **cross-sector rather than cross-country aggregate comparison**. Sectors exposed to similar model capabilities but differing in regulation, physical complementarity, organisational complexity or capital intensity can identify diffusion and bottleneck mechanisms more credibly than comparing US and Chinese GDP growth. Within-country staggered adoption, plant-level workflow changes, procurement shocks, model outages, chip-access constraints and power-connection delays are especially valuable quasi-experiments.

A second strategy is to exploit **frontier-access shocks**. If access to a better model improves benchmark capability sharply but real output barely moves until complementary software and organisational capital arrive, that supports the normal-technology mechanism. If R&D throughput or software production accelerates almost immediately and feeds back into the next generation of tools, that supports endogenous feedback models.

A third is to measure **weak links directly**. Jones's work implies that estimating average AI productivity is insufficient. Researchers need distributions: for each production or research process, what is the slowest essential task, how large is its expenditure share, and what is the estimated elasticity between it and automated tasks? citeturn906209search6turn359779search0

The key sensitivity tests should therefore vary at least \(\sigma\), unautomatable task mass, R&D automation share, returns-to-ideas \(\phi\), capital accumulation speed, diffusion lag, import share of compute equipment, and the share of AI expenditure that is genuinely additional rather than substituting for other investment. Models should also report both GDP and GNI because foreign ownership of high-rent layers can make the two diverge materially.

For US–China comparison specifically, avoid coding “US frontier lead” or “China application advantage” as facts. Test them as separate hypotheses:

- **Frontier-access hypothesis:** effective training/inference compute, top-model capability, leading-edge chip access.
- **Conversion-capital hypothesis:** grid connections, data-centre completion, cloud capacity, robotics and software capital.
- **Industrial-diffusion hypothesis:** adoption across manufacturing, logistics, finance, health, government and SMEs.
- **Reallocation hypothesis:** labour mobility, firm churn, financing and management quality.
- **Upstream-multiplier hypothesis:** automation of AI R&D, semiconductor R&D, science and engineering.
- **Rent-capture hypothesis:** domestic ownership and value added at bottleneck layers.
- **Strategic-conversion hypothesis:** ability to integrate AI with ISR, cyber, autonomous systems, logistics and command.
- **Adaptation-stress hypothesis:** inequality, displacement, regional concentration, fiscal adjustment and legitimacy.

The largest unresolved evidence gaps as of 8 December 2026 are surprisingly basic. We still lack reliable macro estimates of the cross-task \(\sigma\) relevant to AI; a national-accounts satellite account for AI investment and services; good estimates of imported versus domestic value added embedded in AI infrastructure; longitudinal firm data distinguishing pilots from production deployment; credible measures of autonomous R&D-task completion; and cross-country estimates of how technical access converts into domestic GNI rather than gross expenditure.

### Source and claim register for staged review

| Source | Claim supported / evidentiary role | Status | Direct URL |
|---|---|---|---|
| Epoch AI, *GATE* | Endogenous compute–automation–capital model; CES task complementarity | Model/scenario, not forecast | https://epoch.ai/publications/gate |
| Korinek & Suh, NBER w32255 | Task-threshold AGI model; \(\sigma<1\), capital/labour transition | Working paper | https://www.nber.org/papers/w32255 |
| B. Jones, NBER w34312 | R&D automation share, machine productivity and bottleneck parameter | Working paper | https://www.nber.org/papers/w34312 |
| Acemoglu, NBER w32487 | 0.66% / <0.53% ten-year TFP estimates | Working paper/calibrated estimate | https://www.nber.org/papers/w32487 |
| OECD AI Paper No. 41 | US 0.41/0.99/1.28 pp annual labour-productivity scenarios | Scenario model | https://doi.org/10.1787/a5319ab5-en |
| Narayanan & Kapoor | Invention–innovation–diffusion framework | Conceptual essay | https://knightcolumbia.org/content/ai-as-normal-technology |
| IMF, *AI and Productivity in Europe* | Clarifies Hulten framework's non-transformational scope | Working paper | https://www.imf.org/en/publications/wp/issues/2025/04/04/ai-and-productivity-in-europe-565924 |
| IMF, *Mind the Gap* | Exposure + preparedness + access determine cross-country gains | DGE working paper | https://www.imf.org/en/Publications/WP/Issues/2025/04/11/the-global-impact-of-ai-mind-the-gap-566129 |
| Jones & Tonetti, NBER w36050 | Historical automation calibration; weak links delay explosion | Nov. 2026 working paper | https://www.nber.org/papers/w36050 |
| CICC, AI economics summary | China 2035 GDP level +9.8%, ~0.8 pp annual growth scenario | Research-house scenario | https://www.cicc.com/upload/file/2025/11/24/665738fd-2d9f-41cf-a577-37b33be9fa58.pdf |
| PKU NSD / *China Economic Quarterly* | Substituting vs augmenting AI in dynamic GE model | Academic article | https://nsd.pku.edu.cn/xzyj/cbw/jjxjk/qkml/f478cbf0153943a1b2eee4738c883a70.htm |
| PRC 15th Five-Year Plan | “人工智能+” policy direction | Official policy, not measured outcome | https://www.moe.gov.cn/jyb_xwfb/xw_zt/moe_357/2026/2026_zt03/yw/202603/t20260314_1430877.html |
| National Data Administration | 2030 digital-core target = 12.5% of GDP | Official target | https://www.nda.gov.cn/sjj/swdt/xwfb/1124/20261124203714873213896_pc.html |
| BEA Q3 2026 GDP | Latest US GDP vintage before 8 Dec.; 4.3% SAAR | Official national accounts | https://www.bea.gov/news/2026/gdp-second-estimate-and-corporate-profits-3rd-quarter-2026/ |
| Federal Reserve, AI Buildout note | Approximate capex/net-export contribution; attribution caveats | Official analytical estimate | https://www.federalreserve.gov/econres/notes/feds-notes/the-ai-buildout-and-the-economy-publicly-available-data-to-assess-ais-impact-20260717.html |
| China NBS Q1–Q3 2026 | GDP RMB107.1071T; 2.1 pp C, 1.3 pp capital formation, 1.2 pp NX | Official national accounts | https://www.stats.gov.cn/xxgk/jd/sjjd2020/202610/t20261019_1965647.html |
| China NBS Q3 production accounts | IT/software VA RMB5.8522T, +10.4% | Official national accounts | https://www.stats.gov.cn/sj/zxfbhjd/202610/t20261020_1965658.html |
| NVIDIA FY2026 / Q3 FY2027 | Accelerator-layer scale and revenue concentration | Corporate accounts | https://investor.nvidia.com/news/press-release-details/2026/NVIDIA-Announces-Financial-Results-for-Third-Quarter-Fiscal-2027/ |
| TSMC 2025 Annual Report | $122.42bn revenue, $55.21bn net income | Audited corporate accounts | https://investor.tsmc.com/static/annualReports/2025/english/index.html |
| ASML 2025 Annual Report | €32.7bn sales, 52.8% gross margin, 48 EUV systems | Corporate accounts | https://www.asml.com/investors/annual-report/2025 |
| BIS EAR §744 | Current advanced-compute/SME controls | Primary regulation | https://www.bis.gov/regulations/ear/744 |
| IEA, *Powering Artificial Intelligence* | Grid and power bottlenecks | Intergovernmental analysis | https://www.iea.org/reports/powering-artificial-intelligence |
| Paul David, *Dynamo and Computer* | Complementary organisational capital and diffusion lag | Economic history | https://ideas.repec.org/a/aea/aecrev/v80y1990i2p355-61.html |
| Nicholas Crafts, steam GPT | Long-delayed steam productivity effects | Peer-reviewed economic history | https://doi.org/10.1111/j.1468-0297.2003.00200.x |
| Reconnaissance-strike diffusion | Soviet concept vs US system integration | Peer-reviewed security study | https://academic.oup.com/jpr/article/62/4/847/8324546 |
| Robert Powell, *War as a Commitment Problem* | Rapid power shifts and preventive instability | Peer-reviewed IR theory | https://doi.org/10/fbd5s3 |
| Stephen Walt, *Origins of Alliances* | Threat = power + proximity + offensive capability + intentions | Major IR monograph | https://web.stanford.edu/class/ips198/docs/Walt.pdf |

The most important conceptual implication is that the Atlas should model **conversion as a sequence of potentially binding transformations**, not as a multiplier on frontier capability:

\[
\text{Capability}
\rightarrow
\text{accessible input}
\rightarrow
\text{task automation}
\rightarrow
\text{workflow redesign}
\rightarrow
\text{capital/reallocation}
\rightarrow
\text{diffusion}
\rightarrow
\text{domestic value capture}
\rightarrow
\text{strategic conversion}.
\]

Every arrow has a parameter, a delay, a distributional incidence, and potentially a different national comparative advantage. The literature provides strong reasons to expect that the country leading at the first arrow need not lead at the last—and equally strong reasons not to assume that a follower can catch up when the early leader controls a genuinely non-substitutable bottleneck. citeturn272061search48turn272061search17turn668501search29turn491033search49