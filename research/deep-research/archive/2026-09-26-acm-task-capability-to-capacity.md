# AI Conversion Model: Linking Task-Relevant Capability to Capacity

## A. Executive Recommendation and Key Objection

We recommend adopting a **dynamic R&D-driven model** as the core framework, supplemented by a small set of alternative structures (e.g. queue-based constraints and coarse production networks).  The core should integrate AI-driven productivity into a semi-endogenous growth model: for example, combining an AI-capability-driven **task automation function** with labor and compute inputs in a constant-returns aggregate production (as in GATE).  This captures how expanding AI capability (higher algorithmic efficiency) and task coverage boosts output over time, subject to bottlenecks.  One strong rival model is a **queue/capacity constraint** approach: tasks enter a workflow with service rates, failure probabilities and review times, so output = service rate×(1–failure) under fixed staffing.  Another rival is a **multi-actor production-network** approach, in which each sector or country has its own AI adoption rate and can draw on global knowledge through trade or information links.  

The core (AI-driven growth) model is supported by theory and existing work, and its small set of alternatives allows testing key assumptions.  The strongest objection to this choice is **empirical uncertainty**: we lack precise estimates for key parameters (how AI progress translates into productivity) and limited large-scale evidence on full AI-enabled workflows.  In particular, evidence from coding benchmarks shows measurement flaws, and we cannot directly observe many in-field pipelines.  Thus our design will emphasize transparency about assumptions and sensitivity tests.  

## B. Model Structures: Comparison

We compare four structural modeling approaches (with symbols and plain-language meaning):

- **Resource-constrained Queue Model**.  Equations (per task-flow theory): tasks arrive at rate $\lambda(t)$, are processed at service rate $\mu$ per time, with failure probability $\phi$ requiring retry, and review delay $\tau$.  For example, steady-state output $\approx \min(\lambda,\mu)\cdot (1-\phi)$, limited by capacity.  Units: tasks per period, hours per task.  Interpretation: this captures sequential pipelines and delays.  **Identified** by observed task flows and staffing rates.  **Features**: can include verification and redeployment delays.  (E.g. $T_{\rm done}(t) = \mu L_{\rm AI}/(1+\tau\mu)$ if AI hours $L_{\rm AI}$ and review time $\tau$.)  It is **not** easily combined with an aggregate production function without double-counting: it is essentially a microfoundation for labor use rather than a full macro output model.

- **Task-based Production/R&D Function**.  Equations: for example, outputs from tasks aggregate as $Y=\sum_i a_i q_i$ or via a Cobb–Douglas form.  A compact form (from Kwa 2026) is 
  $$S'(t) = R(t)\,S(t)^{1-\beta} = \Big(\frac{L(t)}{1-f(t)}\Big)^\alpha C(t)^\zeta S(t)^{1-\beta},$$  
  $$f(t) = \sigma\!\big[v(\ln[C(t)S(t)] - \ln E_{hac})\big],$$ 
  where $R(t)$ is research output, $S(t)$ AI algorithmic efficiency, $f$ = fraction of tasks automated, $L$ human labor, $C$ compute, and $\alpha,\beta,\zeta,v,E_{hac}$ are parameters.  Interpretation: research productivity depends on labor and compute inputs; as $C\cdot S$ (effective compute) rises, $f(t)$ (task coverage) increases sigmoidal.  Units: $S$ (multiplier of AI efficiency), $L,C$ (input units), $\alpha,\zeta$ (elasticities).  **Identified** if we have data on research output versus inputs; here parameters are informed by AI timelines (see Support Table below).  This approach can model *superhuman* productivity ($f\to1$) beyond fixed benchmarks.  It can coexist with queue constraints if we interpret $L/(1-f)$ in the formula as effective human effort after accounting for automated tasks, but careful accounting is needed to avoid double-counting tasks as both labor and output.  

- **Dynamic Investment/Learning (GATE-style)**.  Equations: an integrated dynamic model with a macro production function, capital/investment and AI R&D.  For example, GATE uses a Ramsey framework with CRS output $Y=F(K,L_A,L_H)$ where $L_A$ (AI-augmented labor composite) grows through investment in compute and algorithms.  AI development is compute-driven and feeds into future productivity.  Key features: endogenous investment (savings choice), adjustment costs for expanding capacity, and interactions between AI automation and growth.  Interpretation: captures innovation and technology-route dynamics.  This is **partially identified** by macro data (e.g. GDP, R&D shares) but relies on many parameters.  It can subsume the task-based model as an add-on (GATE in fact nests an “automation module” that maps compute into a share of tasks automated).  

- **Coarse Production Network (Multi-actor)**.  Equations: e.g. each country or sector $c$ has output $Y_c = A_c\,(K_c)^\alpha(L_c)^{1-\alpha}$, with $A_c$ augmented by local AI adoption $a_c$.  Adoption could follow a diffusion rule: $\dot a_c = \rho\sum_{j}w_{jc}(a_j - a_c)$, where $w_{jc}$ captures technology links.  Or more simply $A_c(t)=A_{0}\,f(a_c(t))$ with $a_c$ evolving over time.  Interpretation: allows modeling heterogeneous access/substitution (e.g. country A has faster compute growth than B, so its $a_A> a_B$).  **Identified** only via cross-country data or assumed diffusion networks.  It complements the above by allowing disaggregated comparisons (e.g. G7 vs developing countries), but would double-count if used with a single aggregate $Y$.  

**Recommendation**: Use a hybrid core combining **dynamic growth and task-based modules**.  For example, adopt GATE’s macro framework (compute-driven R&D + investment) and integrate Kwa’s explicit task automation (the $f(t)$ formulation above) as the AI automation component.  This core captures both investment-labor interactions and changing task coverage.  We would then include **one structural rival** like the Queue model to test sensitivity to micro-flows (e.g. add a bottleneck stage for verification that can bind output), and possibly a simple two-region network to explore adoption heterogeneity.  Care will be taken to avoid double-counting: e.g. do not treat the full AI task-fraction $f$ as both an output multiplier and as an input growth term.  

## C. Proposed Equations and Example

Our core model (integrating tasks into growth) can be described as follows: let $L(t)$ be human effort (hours), $C(t)$ AI compute capacity, and $R(t)$ research output (or downstream production).  We posit a **productivity factor** $S(t)$ that grows with R&D: 
\[
S'(t) = \Big(\frac{L(t)}{1-f(t)}\Big)^\alpha \,C(t)^\zeta\,S(t)^{\,1-\beta},
\]
where $f(t)\in[0,1]$ is the fraction of tasks automated by AI and $\alpha,\beta,\zeta>0$ are elasticities.  The effective compute available to AI is $E(t)=C(t)S(t)$.  We link $f(t)$ to AI capability by a logistic rule: 
\[
f(t) = \sigma\bigl(v[\ln E(t)-\ln E_{1/2}]\bigr),
\] 
where $\sigma(x)=(1+e^{-x})^{-1}$, $E_{1/2}$ is the $E$ needed for 50% automation, and $v$ is an “automation velocity” (how fast tasks scale with capability).  Research output grows as $R'(t)=R(t)\,S'(t)$ (i.e. $S$ multiplies output).  

These equations mean: as AI compute $C$ and human labor $L$ increase, algorithmic efficiency $S$ rises; once $E(t)=C S$ passes thresholds, more tasks $f$ shift to AI, freeing human labor for new tasks.  The parameters are identified from AI timelines data: e.g. Kwa (2026) suggests $\alpha/(\alpha+\zeta)\approx0.12\text{–}0.35$, $\alpha+\zeta\approx0.8\text{–}1$, $\beta\approx0.3\text{–}1$, $1/v\approx1.5\text{–}4.2$.  

**Example**: Suppose initially $L=100$ (human-hours), $C=10$ (compute units), $S=1$, and baseline $f=0.25$ (25% tasks done by AI).  Let $\alpha=0.2$, $\zeta=0.8$, $\beta=0.5$, $v=2$, $E_{1/2}=50$.  Then $E=CS=10$.  The update $S' = (100/(1-0.25))^{0.2} \cdot 10^{0.8} \cdot 1^{0.5} = (100/0.75)^{0.2} 10^{0.8}\approx (133)^{0.2} \cdot (6.3)\approx 2.2\cdot6.3=13.9$.  (We would then apply $S'(t)=R\,S^{1-\beta}$ to update $S$ at the next time step, scaling $R$ as needed.)  The new $E=10\times2.2=22$ (effective compute).  The automation fraction becomes $f = \sigma[2(\ln22 - \ln50)]\approx \sigma(-1.48)\approx0.19$ (AI covers 19% of tasks).  Thus in this step AI efficiency grew by a factor 2.2, but AI still handles under 20% of tasks (since $E=22$ is below $E_{1/2}=50$).  One can then compute output growth: research output $R$ would grow by factor $S^{1-\beta}=1^{0.5}=1$ initially, and $R'$ would pick up once $S>1$.  

This example illustrates how increased compute and labor raise $S$ modestly and shift some tasks to AI.  One can hand-calc additive vs multiplicative effects: halving human-review hours (doubling $L/(1-f)$) would directly double $S'$ and output, whereas doubling $S$ (improving algorithm quality) yields smaller gains unless accompanied by freeing human effort.  The model cleanly decomposes these: for small changes, output change ≈ $\alpha\,\Delta \ln L + \zeta\,\Delta \ln C + (1-\beta)\,\Delta \ln S$.  

## D. Capability Transfer Evidence

| Evidence Type | Findings |
|---|---|
| **Positive** | *Benchmark progress*: On the 731 public tasks of SWE-Bench Pro (AI coding), frontier models improved from 23.3% to 80.3% pass rate in 8 months, indicating raw capability gains. *Adoption case studies*: (No strong published case found beyond benchmarks.) |
| **Null**     | *Benchmark audit*: OpenAI found ~30% of SWE-Bench Pro tasks had flawed tests or prompts, so observed pass rates may **overstate** true ability (null effect on genuine work). *Version contamination*: SWE-bench Verified was largely memorized by models, so improvements on it did not translate to real skill (cancel null). |
| **Adverse**  | *Deployment mismatch*: In one code review pipeline, an advanced model (Opus 5) caught fewer critical bugs (55.2%) than a production baseline (61.1%), while producing many irrelevant remarks. This suggests AI “improvement” on benchmarks can correlate with worse real-world review quality (adverse). *Self-modifying errors*: Reports of models halting and proceeding erratically in tasks (Becker 2026) show cases where “better” AI caused failures in workflow. |
| **Unavailable** | *Full-path studies*: No public dataset tracks complete project workflows (including failed attempts, verification rounds, cost accounting) under different AI tools. Without enterprise logs or new experiments, direct E2E productivity evidence in research/industry contexts is missing. |

The coding benchmarks illustrate transfer issues: open analyses show many task failures due to benchmark flaws, underscoring that benchmark scores (noise) may not transfer to actual gains.  More generally, we found no public field trials of AI in R&D pipelines or manufacturing (absent proprietary data).  In absence of direct evidence, we recommend **triangulation** (e.g. small randomized trials in lab environments, or bounding via upper/lower scenarios) rather than assuming benchmarks equal production output.

## E. Priority Parameters and Uncertainty

| Parameter       | Meaning                                | Value/Range (identification)          | Notes & Uncertainty |
|-----------------|----------------------------------------|--------------------------------------|--------------------|
| $\alpha$        | Labor elasticity (diminishing returns)| $\approx0.1$–0.35 (implied) | Derived from $\alpha/(\alpha+\zeta)\in[0.12,0.35]$ and $\alpha+\zeta\approx0.8$–1. Uncertain; sensitivity high. |
| $\zeta$         | Compute elasticity                     | $\approx0.5$–0.8 (implied)  | Complements $\alpha$ (since $\alpha+\zeta≈1$). Determine via investment-returns data. |
| $\beta$         | Difficulty exponent (software progress)| $0.3$–1.0            | Large uncertainty.  If $\beta$ is high (near 1), AI progress slow.  Sensitive for timelines. |
| $v$ (or $1/v$)  | Automation velocity                    | $1/v\approx1.5$–4.2 (so $v\approx0.24$–0.67) | Controls steepness of $f(t)$ curve. Uncertain; influences synergy of gains. |
| $E_{1/2}$       | Effective-compute for 50% automation  | Implied by baseline $f(0)\approx0.25$–0.5 | Calibrated so initial $E$ yields observed $f(0)$. Unknown directly, but one can fit to approximate mid-point of current coding automation. |
| Verification time $\tau$ | Hours per task for review    | Model input (e.g. 1–5 hrs/task)       | We treat current $\tau$ as given; improvements (AI assistance) would halve it in scenarios. No direct data on how $\tau$ scales with AI. |
| Allocation rules| Human–AI task splits assumptions       | Fixed vs reallocating (model choice)  | Currently v2 holds some rules fixed; we will allow reallocation. These are assumption rather than data-driven. |

Each parameter’s value should come with a basis (e.g. metadata estimates or prior models) and uncertainty range.  For instance, $\alpha,\zeta,\beta,v$ follow assumptions from AI timeline studies.  Quality-of-service factors (verification $\tau$, success odds) must be specified task by task from field tests (currently unknown).  We caution that these are **model assumptions**, not proven physical laws.  

## F. Validation and Falsification Plan

We will systematically test the model beyond mere reproduction of its current outputs:  
- **Dimensional and boundary checks**: Ensure each equation has correct units and that extreme values behave plausibly (e.g. if AI capability $S\to0$ or $L\to0$, output collapses; if $S\to\infty$, output growth limited by other inputs).  
- **Extreme-case tests**: E.g. with $v\to0$ (no automation), the model should revert to human-labor-only growth. With $\alpha+\zeta=1$, returns to scale hold exactly.  
- **Historical cross-checks**: Fit the model to pre-AI eras (e.g. computing growth in the 1990s) or to non-AI technological revolutions (industrialization) to see if patterns align. For example, does simulating $C$ growth alone predict the dot-com acceleration?  
- **Holdout validation**: Where possible, hold out some known developments (e.g. open-source projects completed with and without AI-assistants) and see if model predictions match. If proprietary, use smaller analogs (e.g. compare pairwise tasks with/without a coding assistant in a lab experiment).  
- **Parameter recovery**: Use synthetic data: choose plausible parameters, simulate the model, then attempt to re-estimate them. Check identifiability and error.  
- **Alternate structures**: Compare core model against the queue-only and network-only variants on the same scenarios. See if qualitative conclusions (e.g. AI’s productivity boosts) are consistent. Discrepancies would indicate structural sensitivity.  
- **Discretization tests**: If model is implemented with time steps, verify results with finer vs coarser steps.  
- **Qualitative regimes**: Check behavior under scenarios like “AI gets stuck” ($\beta$→large) or “AI labs focus elsewhere” (freeze $C$ growth). The model should reflect known economic effects (e.g. slowdown if AI ceases improving).  

We acknowledge that some aspects cannot be fully validated now: notably, we cannot observe large-scale AI-driven economies or long-term shifts. We will not rely on Monte Carlo “uncertainty quantification” from arbitrary priors; rather, we will flag where projections are conditional on assumptions (e.g. if human labor or compute growth diverges). Identifying clear *falsifiers* is hard, but one is: if real-world R&D output fails to accelerate despite large AI gains in capability (e.g. CODE  all in benchmarks), that would falsify a direct mapping from AI capability to output.  

## G. Retain/Replace Decisions

For the current v2 implementation (see shared code/docs), we make the following decisions:

- **Task Success Probability (software proxy)**: *Retain conceptually*, but **replace usage**.  The v2 model used a single “software task success” factor across multiple domains (software, materials, etc).  We will retain the idea of an AI-success parameter for each task category, but **replace the shared proxy** with separate task-specific values.  For example, software engineering tasks might have one probability $p_{\rm sw}$, materials-science tasks another $p_{\rm mat}$.  This avoids double-counting and false cross-links.  
- **Quality Assumptions (receiving-team accuracy)**: *Replace fixed value*.  Currently the model holds output “quality” constant (e.g. any AI attempt is treated as correct).  We will replace this with a variable success fraction $p$ (and possibly a distribution of quality).  This ties into $S(t)$ above: partial success means effective output < theoretical.  
- **Labor Time Savings (triage/review halving)**: *Treat as scenario only*.  The headline result came from halving review time with no offsetting labor cost. Since no budget or mechanism currently justifies this in the model, we will not bake it into the baseline.  Instead, we will **model it as a discrete scenario** (“if AI-enabled tools cut review time by 50%”) to test sensitivity, rather than a default effect.  
- **Allocation Rules (resource distribution)**: *Replace static allocations*.  V2 held some allocations (e.g. fraction of labor per output) fixed.  We will make these **endogenous or policy-dependent**.  For example, allow human effort to reallocate from automated tasks to new tasks.  Allocation equations will be derived from optimization (like a planner allocating $L$ across tasks to maximize output) rather than fixed splits.  
- **Current Kernel Preservation**: The existing model “kernel” (codebase and baseline equations) will be preserved as a reference version. All new components will be versioned separately. In effect, we will treat v2 mechanics as a *controlled demonstration*, and implement new modules alongside without overwriting.  

Each replacement is justified by aligning with literature (see above) and removing implausible fixes.  Uncertain aspects are flagged: e.g. the exact form of the new $f(t)$ logistic, or the values of success probabilities, will require tuning. If evidence emerges (e.g. an enterprise log of AI coding pipeline), we would revise parameter choices and possibly structural links.

## H. Author Learning Guide

For further study, we suggest:

- **Jones (2026) “AI in Research and Development”**.  *Question:* What are the three key factors Jones identifies for AI’s impact on innovation? *(Answer: AI’s task coverage, AI productivity at those tasks, and bottlenecks in the process.)*  
- **Benzell et al. (2025) GATE model (arXiv:2503.04941)**.  *Question:* What are the three integrated modules of the GATE model, and how do they link AI compute to growth? *(Answer: a compute-based AI development module, an AI automation (task) module, and a semi-endogenous growth macro module with investment.)*  
- **Kwa (2026) “AI Timelines” note**.  *Question:* How does this simple model define the automation fraction $f(t)$ and what parameters govern its steepness? *(Answer: $f(t)$ is logistic in $\ln(CS)-\ln E_{1/2}$ with slope $v$; higher $v$ means rapid gains in automation for small capability changes.)*  
- **OpenAI (2026) “Why we no longer evaluate SWE-bench Verified”**.  *Question:* What problems did OpenAI find in the SWE-bench Verified coding benchmark, and what do they recommend instead? *(Answer: ~60% of audited tasks had flawed tests or were memorized in training, so scores were misleading. They advise using the public SWE-Bench Pro and building private, expert-graded benchmarks.)*  

Each reading offers insight into modeling AI’s economic effects or the pitfalls of measuring AI capability. Use them to interrogate assumptions (e.g. “does $f(t)$ saturate?”) and to form alternative modeling choices.  

```
source_id,url,title,access,type,notes
S55,https://www.ipr.northwestern.edu/our-work/working-papers/2026/wp-26-09.html,Artificial Intelligence in R&D (Jones 2026),2026-04-15,paper,NBER working paper
S31,https://arxiv.org/pdf/2503.04941,An Integrated Assessment Model for AI Automation (Benzell et al. 2025),2025-03-12,preprint,Epoch GATE model
S58,https://metr.org/notes/2026-02-10-simpler-ai-timelines-model/,A Simpler AI Timelines Model (Kwa 2026),2026-02-10,article,METR research note
S40,https://openai.com/index/why-we-no-longer-evaluate-swe-bench-verified/,Why SWE-bench Verified no longer measures frontier coding,2026-02-23,blog,OpenAI publication
S44,https://openai.com/index/separating-signal-from-noise-coding-evaluations/,Separating signal from noise in coding evaluations,2026-07-08,blog,OpenAI publication
S38,https://saschb2b.com/blog/never-meet-your-model,Code review and evaluation failures (Becker 2026),2026-05-01,blog,Third-party analysis
```

```
claim_id,claim,source_id
C1,AI’s impact in a field depends on (1) what fraction of tasks AI can do, (2) AI productivity at those tasks, (3) bottleneck constraints,S55
C2,GATE combines compute-driven AI R&D, task automation mapping, and growth via endogenous investment,S31
C3,A simple task-automation model uses S'(t) = (L/(1-f))^α C^ζ S^(1-β) and logistic f(t)=σ(v(ln CS - ln E)), with parameters α,β,ζ,v,E_half,S58
C4,Opportunities and limits of coding benchmarks: ~30% of SWE-Bench Pro coding tasks are invalid or broken,S44
C5,Improvements on SWE-bench Verified largely reflected data contamination and test flaws, not real AI capability gains,S40;S42
C6,In a code-review pipeline, an AI model found fewer bugs than human reviewers, despite high benchmark scores,S38
```

```
param_id,parameter,role,basis,value/range,uncertainty
P_alpha,α (labor elasticity),fraction of research output from labor,,~0.1–0.35,high (calibrated to match f∼0.25–0.5)
P_zeta,ζ (compute elasticity),fraction from compute,,~0.5–0.9,high (complements α)
P_beta,β (difficulty exp.),impediment to AI progress,,0.3–1.0,high (unknown how learning rates decline)
P_v,v (automation vel.),logistic slope，,v≈0.24–0.67,medium (sensitivity analysis needed)
P_Ehalf,E_{1/2},compute for 50% auto.,based on initial f(0),indeterminate,medium (fits baseline)
P_tau,τ (review time),human hours per task,n/a,input (scenario),very high (must be estimated per process)
```

```
decision_id,item,question_answered,new_states/inputs,source_support,example,mechanism_affected,uncertainty,change_trigger
D1,Retain separate AI success parameters,Can AI effects differ by task?,"Add p_sw, p_mat, etc. to model inputs (0<=p<=1)",Literature on task-specific AI performance,If Copilot vs GPT are tried on SW vs Mat tasks, currently one “software” factor is shared,Task success multipliers (in code),High (needs calibration),If data shows tasks decouple strongly
D2,Replace fixed review time,What if AI changes labor productivity?,Introduce τ(t) variable (e.g. ½ under AI),Benchmark audits show AI changes task time,If trial shows 2× throughput with tool,"Labor allocation block",High (actual effect empirical),If experiments find no speedup
D3,Treat labor savings as scenario,Is free efficiency credible?,No default cut; scenario flag,No internal budget for savings (audit finding),N/A,Triaging mechanism,High (since not funded),If policy includes funding for this improvement
D4,Allow reallocation of labor,How to model reassignment after automation?,Let L_human reallocate to remaining tasks,Theory of worker mobility in models,If metrics of time use shift,"Workforce allocation rules",Medium (structure choice),If observed lock-in prevents reassignment
```

