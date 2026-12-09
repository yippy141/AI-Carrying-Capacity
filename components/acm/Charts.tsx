"use client";

import { useId } from "react";
import { controlledCurve, COUNTRIES, PARAMETERS, quarter, SECTORS, type Country, type Run, type Sector } from "@/lib/conversionEngine";

export type ChartTab = "trajectory" | "ceiling" | "stages" | "pacing";
type Series = { name: string; color: string; values: { x: number; y: number }[]; dashed?: boolean; faint?: boolean };
const COLORS = { US: "#3e63dd", CN: "#c4442a", grid_energy: "#997019", software_rd: "#3e63dd", robotics_mfg: "#c4442a", fusion_materials: "#257763", bio_health: "#80639b" };
const W = 700, H = 240, L = 51, R = 20, T = 24, B = 39;

function LinePlot({ series, xLabel, yLabel, title, selectedX, onSelect, xMin = 2025, xMax = 2035 }: {
  series: Series[]; xLabel: string; yLabel: string; title: string;
  selectedX?: number; onSelect?: (x: number) => void; xMin?: number; xMax?: number;
}) {
  const id = useId();
  const maximum = Math.max(1, ...series.flatMap(s => s.values.map(v => v.y)));
  const magnitude = 10 ** Math.floor(Math.log10(maximum));
  const yMax = Math.ceil(maximum / magnitude * 2) / 2 * magnitude;
  const x = (v: number) => L + (v - xMin) / (xMax - xMin) * (W - L - R);
  const y = (v: number) => H - B - v / yMax * (H - B - T);
  const ticks = Array.from({ length: 5 }, (_, i) => yMax * i / 4);
  return <>
    <div className="acm-chart-unit">{yLabel}</div>
    <svg className="acm-line-chart" viewBox={`0 0 ${W} ${H}`} role="img" aria-labelledby={`${id}-title ${id}-desc`}
      onPointerMove={onSelect ? event => {
        const bounds = event.currentTarget.getBoundingClientRect();
        const fraction = ((event.clientX - bounds.left) / bounds.width * W - L) / (W - L - R);
        onSelect(Math.max(xMin, Math.min(xMax, Math.round((xMin + fraction * (xMax - xMin)) * 4) / 4)));
      } : undefined}>
      <title id={`${id}-title`}>{title}</title>
      <desc id={`${id}-desc`}>{series.filter(s => !s.faint).map(s => `${s.name}: ${s.values[0].y.toFixed(2)} at ${xMin}, ${s.values.at(-1)!.y.toFixed(2)} at ${xMax}.`).join(" ")} Values are available in the chart data table.</desc>
      {ticks.map(v => <g key={v}><line x1={L} x2={W - R} y1={y(v)} y2={y(v)} className="acm-gridline"/><text x={L - 10} y={y(v) + 4} textAnchor="end">{v < 10 ? v.toFixed(1) : v.toFixed(0)}</text></g>)}
      {Array.from({ length: 6 }, (_, i) => xMin + (xMax - xMin) * i / 5).map(v => <text key={v} x={x(v)} y={H - 16} textAnchor={v === xMax ? "end" : "middle"}>{Math.round(v)}</text>)}
      {series.map(s => <path key={s.name} d={s.values.map((p, i) => `${i === 0 ? "M" : "L"}${x(p.x).toFixed(2)},${y(p.y).toFixed(2)}`).join(" ")} fill="none" stroke={s.color} strokeWidth={s.faint ? 1.7 : 2.8} strokeDasharray={s.dashed ? "6 5" : undefined} opacity={s.faint ? 0.45 : 1}/>)}
      {selectedX !== undefined && <g>
        <line x1={x(selectedX)} x2={x(selectedX)} y1={T} y2={H - B} stroke="#888d94" strokeDasharray="3 4"/>
        {series.filter(s => !s.faint).map(s => {
          const p = s.values.reduce((best, value) => Math.abs(value.x - selectedX) < Math.abs(best.x - selectedX) ? value : best);
          return <circle key={s.name} cx={x(p.x)} cy={y(p.y)} r={4} fill={s.color} stroke="white" strokeWidth={1.5}/>;
        })}
      </g>}
    </svg>
    <div className="acm-x-label">{xLabel}</div>
    <div className="acm-legend">{series.map(s => <span key={s.name}><i style={{ borderColor: s.color, borderTopStyle: s.dashed ? "dashed" : "solid", opacity: s.faint ? 0.5 : 1 }}/>{s.name}</span>)}</div>
  </>;
}

export function SimulationChart({ tab, run, baseline, changed, sector, country, year, setYear, ceilingMode }: {
  tab: ChartTab; run: Run; baseline: Run; changed: boolean; sector: Sector; country: Country; year: number; setYear: (year: number) => void; ceilingMode: boolean;
}) {
  const index = Math.round((year - 2025) * 4);
  const point = run.snapshots[index];
  const state = point.actors[country].domains[sector];
  const name = PARAMETERS.sectors[sector].short;
  let series: Series[] = [];
  if (tab === "trajectory") {
    series = COUNTRIES.map(c => ({ name: c === "US" ? "United States" : "China", color: COLORS[c], values: run.snapshots.map(p => ({ x: p.year, y: p.actors[c].domains[sector].capacity })) }));
    if (changed) series.push(...COUNTRIES.map(c => ({ name: `${c} · pinned baseline`, color: COLORS[c], dashed: true, faint: true, values: baseline.snapshots.map(p => ({ x: p.year, y: p.actors[c].domains[sector].capacity })) })));
  } else if (tab === "ceiling") {
    series = SECTORS.map(s => ({ name: PARAMETERS.sectors[s].short, color: COLORS[s], dashed: s === "bio_health" || s === "grid_energy", values: ceilingMode ? controlledCurve(s) : run.snapshots.map(p => ({x: p.year, y: p.actors[country].domains[s].speedup})) }));
  } else if (tab === "pacing") {
    series = [
      { name: "Software velocity", color: COLORS.US, values: run.snapshots.map(p => ({ x: p.year, y: p.actors[country].domains.software_rd.speedup })) },
      { name: "Robotics velocity", color: COLORS.fusion_materials, values: run.snapshots.map(p => ({ x: p.year, y: p.actors[country].domains.robotics_mfg.speedup })) },
      { name: "Fusion qualification rate", color: COLORS.bio_health, dashed: true, values: run.snapshots.map(p => ({ x: p.year, y: run.snapshots[0].actors[country].domains.fusion_materials.duration / p.actors[country].domains.fusion_materials.duration })) }
    ];
  }
  const stageMax = Math.max(...state.stages.map(s => Math.max(s.duration, s.reference)));
  return <div className="acm-chart-content">
    {tab === "trajectory" && <>
      <LinePlot series={series} xLabel="Year" yLabel={`${name} operating capacity · US 2025 = 100`} title={`US versus China ${name} capacity`} selectedX={year} onSelect={setYear}/>
      <div className="acm-readout"><span>{quarter(year)}</span><b className="acm-us">US {point.actors.US.domains[sector].capacity.toFixed(2)}</b><b className="acm-cn">CN {point.actors.CN.domains[sector].capacity.toFixed(2)}</b><span>Common sector units</span></div>
    </>}
    {tab === "ceiling" && ceilingMode && <>
      <LinePlot series={series} xMin={1} xMax={100} xLabel="Cognitive input multiplier · physical input held at 1" yLabel="Candidate-start velocity ×" title="Amdahl speedup ceiling by sector" selectedX={50}/>
      <div className="acm-readout"><span>At 50× cognition</span>{SECTORS.map(s => <b key={s} style={{ color: COLORS[s] }}>{PARAMETERS.sectors[s].short} {controlledCurve(s)[49].y.toFixed(2)}×</b>)}</div>
    </>}
    {tab === "ceiling" && !ceilingMode && <>
      <LinePlot series={series} xLabel="Year" yLabel={`${country} actor-relative velocity · own 2025 = 1`} title="Actor-relative sector speedup" selectedX={year} onSelect={setYear}/>
      <p className="acm-chart-note">Every line begins at 1.00×. These are changes in candidate-start velocity, not commissioned capacity. Grid and fusion share CES parameters here but have different qualification times.</p>
    </>}
    {tab === "stages" && <>
      <div className="acm-stage-heading"><span>{country} · {quarter(year)}</span><strong>{state.duration.toFixed(1)} <small>years mean maturation</small></strong></div>
      <div className="acm-stage-legend"><span><i className="locked"/>Locked floor</span><span><i className="remaining"/>Remaining time</span><span><i className="saved"/>Time saved vs reference</span></div>
      <ol className="acm-stages">{state.stages.map((stage, i) => {
        const width = 100 * stage.duration / stageMax;
        return <li key={stage.name} className={stage.name === state.bottleneck ? "binding" : ""}>
          <div className="acm-stage-label"><span>{i + 1}. {stage.name}</span><strong>{stage.duration.toFixed(2)} yr</strong></div>
          <div className="acm-stage-track" role="img" aria-label={`${stage.name}: ${stage.duration.toFixed(2)} years; floor ${stage.floor.toFixed(2)}; reference ${stage.reference.toFixed(2)}; ${stage.saved >= 0 ? "saved" : "added"} ${Math.abs(stage.saved).toFixed(2)} years`}>
            <span className="acm-stage-bar" style={{ width: `${width}%` }}><i style={{ width: `${100 * stage.floor / stage.duration}%` }}/></span>
            {stage.saved > 0 && <span className="acm-stage-saved" style={{ left: `${width}%`, width: `${100 * stage.saved / stageMax}%` }}/>}
            <span className="acm-stage-reference" style={{ left: `${100 * stage.reference / stageMax}%` }}/>
          </div>
          <div className="acm-stage-detail"><span>{stage.floor.toFixed(2)} yr floor {stage.name === state.bottleneck ? "· Binding stage" : ""}</span><span>{stage.saved >= 0 ? `${stage.saved.toFixed(2)} yr saved` : `${(-stage.saved).toFixed(2)} yr above reference`}</span></div>
        </li>;
      })}</ol>
      <p className="acm-chart-note">Each row separates the locked floor from compressible time. The marker is D⁰ at unit inputs; low integration can make a stage longer. Illustrative serial time feeds pipeline outflow P/D: a mean residence time, not a fixed wait for every project.</p>
    </>}
    {tab === "pacing" && <>
      <LinePlot series={series} xLabel="Year" yLabel={`${country} velocity · own 2025 = 1`} title="Structural speedup divergence" selectedX={year} onSelect={setYear}/>
      <p className="acm-chart-note">Structural task-velocity divergence only: software and robotics use v/v₂₀₂₅; fusion uses D₂₀₂₅/D. These are not offense/defense balances, prices, wages, or household welfare.</p>
    </>}
    {(tab !== "ceiling" || !ceilingMode) && <label className="acm-time-control"><span>Inspect quarter</span><input aria-label="Inspect quarter" type="range" min={2025} max={2035} step={0.25} value={year} onChange={e => setYear(Number(e.target.value))}/><output>{quarter(year)}</output></label>}
    <details className="acm-chart-table"><summary>View chart data</summary><div className="acm-table-scroll"><table><caption>{tab === "stages" ? "Critical-path durations in years" : "Values used in this chart"}</caption><thead><tr><th>{tab === "stages" ? "Stage" : tab === "ceiling" && ceilingMode ? "Cognitive input" : "Year"}</th>{tab === "stages" ? <><th>Duration</th><th>Floor</th><th>Reference</th></> : series.map(s => <th key={s.name}>{s.name}</th>)}</tr></thead><tbody>
      {tab === "stages" ? state.stages.map(s => <tr key={s.name}><th>{s.name}</th><td>{s.duration.toFixed(3)}</td><td>{s.floor.toFixed(3)}</td><td>{s.reference.toFixed(3)}</td></tr>) : series[0]?.values.map((v, i) => <tr key={v.x}><th>{tab === "ceiling" && ceilingMode ? v.x : quarter(v.x)}</th>{series.map(s => <td key={s.name}>{s.values[i].y.toFixed(3)}</td>)}</tr>)}
    </tbody></table></div></details>
  </div>;
}
