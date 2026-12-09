import Link from "next/link";
import { PARAMETERS, SECTORS } from "@/lib/conversionEngine";

export function ModelNotes() {
  return <div className="acm-model-notes">
    <p>ACM explores conditional national conversion dynamics. All national coefficients, integration starting values, investment flows and stage durations below are <strong>scenario assumptions</strong>. They are separate from the historical evidence and ordinal profiles.</p>
    <h3>Accessible capability</h3>
    <code>A_c = A_frontier(max(2025, t − lag_c)) × min(1, (C_usable / C_req)^0.35)</code>
    <p>Usable compute is the smaller of chip and energized-power ceilings, multiplied by software efficiency. Only commissioned grid stock expands the power complement; fusion qualification supplies no electricity. Software efficiency feedback can be switched off in advanced settings. The frontier itself remains exogenous.</p>
    <h3>Factor-enabled starts</h3>
    <code>I_cog = A^β × (integration / integration_ref)<br/>v = [α I_cog^ρ + (1 − α) I_phys^ρ]^(1/ρ)<br/>ρ = (σ − 1) / σ; v_ceiling = (1 − α)^(1/ρ) × I_phys</code>
    <p>Integration grows logistically toward a ceiling. Physical input combines active industrial/engineering capacity, qualified supply and energized grid complements. Robotics stock reinforces industrial capacity. Permitting latency does not enter this factor index.</p>
    <p>Actor-relative speedup is v(t)/v(2025). Common-unit velocity instead uses the same sector reference for both actors. Operating stocks use US 2025 = 100 within each domain; the grid is a GW-index, not measured gigawatts. Sector stocks cannot be added into a national score.</p>
    <h3>Qualification and operating stocks</h3>
    <code>D_j = D_min,j + (D⁰_j − D_min,j) / [1 + c_j(I_cog − 1)] / η_latency<br/>D = Σ D_j; starts = investment × v<br/>P(t + dt) = P(t) + (starts − P(t)/D) × dt<br/>K(t + dt) = (1 − δ × dt)K(t) + P(t)/D × dt</code>
    <p>dt = 0.25 years. All flows read opening-quarter stocks. Investment creates pending capacity P, and P/D becomes operational K. D⁰ is a unit-input reference; actor-specific 2025 durations may differ. The longest stage is highlighted as the bottleneck in the assumed serial path.</p>
    <p><strong>P/D specifies mean residence time.</strong> It permits some completion from the next quarter, even when D is several years; it is not an age-structured pipeline with a minimum wait for each project. Stage floors bound mean duration. The opening project pipeline is assumed empty. A strict project-level waiting-time model would be a separate structural variant.</p>
    <h3>Conditional route bypass</h3>
    <p>After {PARAMETERS.bypassThreshold} cumulative cognitive-input years of software research, each actor enters a separate elapsed-time gate of {PARAMETERS.qualificationLag} years plus the selected delay. Failed qualification grants no relief. Successful qualification changes eligible manufacturing/materials floors by a factor of {PARAMETERS.bypassFloorMultiplier}; the US robotics supply factor moves from {PARAMETERS.countries.US.roboticsSupply.toFixed(2)} to {PARAMETERS.countries.US.bypassRelief.toFixed(2)}. Software, grid and healthcare floors are unchanged.</p>
    <p>This is a conditional FeN / high-field-route scenario, not a prediction that a material will be discovered or qualified. The route changes future aggregate rates; it does not retroactively commission stock. The retained programme model shows application-specific gates, resource costs and failures in greater detail.</p>
    <h3>Assumption ledger</h3>
    <div className="acm-table-scroll"><table><caption>Common sector parameters and assumed integration starting values</caption><thead><tr><th>Domain</th><th>α</th><th>σ</th><th>β</th><th>US q₀ / ref</th><th>CN q₀</th><th>Ceiling</th></tr></thead><tbody>{SECTORS.map((s, i) => <tr key={s}><th>{PARAMETERS.sectors[s].short}</th><td>{PARAMETERS.sectors[s].alpha}</td><td>{PARAMETERS.sectors[s].sigma}</td><td>{PARAMETERS.sectors[s].beta}</td><td>{PARAMETERS.integrationReference[i]}</td><td>{PARAMETERS.countries.CN.integration[i]}</td><td>{PARAMETERS.sectors[s].integrationCeiling}</td></tr>)}</tbody></table></div>
    <p>Starting usable compute: US 1.00, CN 0.55. Permitting velocity: US 0.65, CN 1.25. Robotics supply: US 0.60, CN 1.15. US reform moves permitting toward 1.25 and adds up to 0.12/year to power-envelope growth. China adaptation changes chip growth by ±0.16/year and adds co-design efficiency for positive settings. Verification adds 0.15/year to logistic integration growth.</p>
    <p>Investments are constant sector-capacity units/year at unit velocity. Capital returns, shared national budgets, prices, distribution, conflict and probabilistic discovery are outside this model. Initial stocks, investment, depreciation, feedback strengths and all stage parameters are included in exported JSON.</p>
    <h3>Evidence and intellectual lineage</h3>
    <ul>
      <li><Link href="/evidence">Adoption-depth evidence</Link>: ECB intensity, US Census breadth and Eurostat firm-size adoption retain their original denominators. The NBS observation remains unplotted. None supplies harmonized national integration parameters.</li>
      <li><a href="https://www.nber.org/papers/w34312" target="_blank" rel="noreferrer">Benjamin Jones, Artificial Intelligence in Research and Development (2025)</a>: conceptual lineage for task coverage, AI productivity and bottlenecks. ACM’s coefficients are stipulated, not estimates attributed to this paper.</li>
      <li><a href="https://metr.org/blog/2025-03-19-measuring-ai-ability-to-complete-long-tasks/" target="_blank" rel="noreferrer">METR’s historical task-horizon study</a>: motivates the first year of seven-month doubling in the moderated scenario. Mapping a horizon to this capability index is an assumption.</li>
      <li><a href="https://ai-2027.com/" target="_blank" rel="noreferrer">AI 2027</a> and <a href="https://www.aifuturesmodel.com/" target="_blank" rel="noreferrer">AI Futures Model</a>: scenario and interaction references. The 4.5× / 18× / 60× / 150× endpoints are ACM reference scenarios, not imported forecasts.</li>
    </ul>
    <p>The conservative path grows sub-exponentially to 4.5× in 2035. The moderated path doubles every seven months in year one, then tapers to 18×. The rapid path accelerates to 60× in 2030 and then slows toward 150× in 2035.</p>
    <p>The divergence plot compares software and robotics v/v₂₀₂₅ with fusion D₂₀₂₅/D. It measures structural task-velocity divergence, not offense/defense balances, prices, wages or household welfare.</p>
    <p><Link href="/model/programme">Inspect the preserved v2 programme model</Link> · <Link href="/model/reference-v1">Reference v1</Link> · <Link href="/methods/archive">Earlier methods</Link></p>
  </div>;
}
