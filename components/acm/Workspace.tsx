"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { BASELINE, COUNTRIES, PARAMETERS, SECTORS, VERSION, controlledCurve, exportRun, parseSharedRun, quarter, shareHash, simulate, validateControls, type Controls, type Country, type Sector } from "@/lib/conversionEngine";
import { SimulationChart, type ChartTab } from "./Charts";
import { ModelNotes } from "./ModelNotes";
import "./acm.css";

// Direction contract — user-pinned AFM-style Operate/Read surface.
// THESIS: Let a reader test how capability becomes operating capacity.
// OWN-WORLD: White canvas, blue US and rust CN traces, restrained ruled controls.
// STORY: Read a mechanism, run its scenario, inspect the assumptions.
// FIRST VIEWPORT: Forty-percent narrative beside a sixty-percent live canvas.
// FORM: User-selected split workspace; inherited type and evidence grammar.
// FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, and DESIGN.md.

const chapters = [
  { title: "The adoption–integration gap", short: "Adoption", tab: "trajectory", sector: "robotics_mfg" },
  { title: "Amdahl’s law of atoms", short: "Bottlenecks", tab: "ceiling", sector: "fusion_materials" },
  { title: "Loop vs. loop: US and China", short: "Crossover", tab: "trajectory", sector: "robotics_mfg" },
  { title: "Discovery is not deployment", short: "Route bypass", tab: "stages", sector: "robotics_mfg" },
  { title: "The pacing asymmetry", short: "Divergence", tab: "pacing", sector: "fusion_materials" }
] as const;
const tabs: { id: ChartTab; label: string; title: string }[] = [
  { id: "trajectory", label: "Trajectories", title: "US vs. China · operating capacity" },
  { id: "ceiling", label: "Speedup & ceiling", title: "Amdahl speedup ceiling by sector" },
  { id: "stages", label: "Critical path", title: "Critical-path stage waterfall" },
  { id: "pacing", label: "Divergence", title: "Structural Speedup Divergence: Cognitive vs. Physical-Assurance Domains" }
];

export function Workspace({ adoption, adoptionPreview, mode }: { adoption: ReactNode; adoptionPreview: ReactNode; mode: string }) {
  const [controls, setControls] = useState<Controls>({ ...BASELINE });
  const [tab, setTab] = useState<ChartTab>("trajectory");
  const [sector, setSector] = useState<Sector>("robotics_mfg");
  const [country, setCountry] = useState<Country>("US");
  const [year, setYear] = useState(2035);
  const [chapter, setChapter] = useState(0);
  const [ceilingMode, setCeilingMode] = useState(false);
  const [guided, setGuided] = useState(true);
  const [notice, setNotice] = useState("");
  const [shareUrl, setShareUrl] = useState("");
  const [showExport, setShowExport] = useState(false);
  const [showJson, setShowJson] = useState(false);
  const activeChapter = useRef(0);
  const suppressScroll = useRef(false);
  const canvas = useRef<HTMLElement>(null);
  const baseline = useMemo(() => simulate(), []);
  const run = useMemo(() => simulate(controls), [controls]);
  const end = run.snapshots[40].actors[country];
  const current = run.snapshots[Math.round((year - 2025) * 4)].actors[country];
  const changed = JSON.stringify(controls) !== JSON.stringify(BASELINE);
  const maxSector = SECTORS.reduce((best, s) => end.domains[s].speedup > end.domains[best].speedup ? s : best);
  const at50 = (s: Sector) => controlledCurve(s)[49].y.toFixed(2);

  const activate = useCallback((index: number) => {
    const scene = chapters[index];
    activeChapter.current = index;
    setChapter(index); setTab(scene.tab); setSector(scene.sector);
    setYear(2035); setCountry("US"); setCeilingMode(index === 1);
    setControls({ ...BASELINE, ...(index === 3 ? { bypass: true } : {}), ...(index === 4 ? { trajectory: "rapid" as const } : {}) });
    setNotice(""); setShareUrl("");
  }, []);
  const chooseChapter = (index: number) => {
    suppressScroll.current = true;
    window.setTimeout(() => { suppressScroll.current = false; }, 1000);
    activate(index); setGuided(true);
    const target = window.matchMedia("(min-width: 1100px)").matches ? document.getElementById(`chapter-${index}`) : canvas.current;
    target?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth", block: "start" });
  };
  useEffect(() => {
    const restore = () => {
      if (!window.location.hash.startsWith("#run=")) return;
      try {
        setControls(parseSharedRun(window.location.hash)); setGuided(false);
        setNotice("Shared run restored. All results recalculated locally.");
      } catch (error) { setNotice(`Could not restore run: ${error instanceof Error ? error.message : "invalid data"} Baseline retained.`); }
    };
    const timer = window.setTimeout(restore, 0);
    window.addEventListener("hashchange", restore);
    return () => { clearTimeout(timer); window.removeEventListener("hashchange", restore); };
  }, []);
  useEffect(() => {
    if (!guided) return;
    let frame = 0;
    const scroll = () => {
      if (suppressScroll.current || !window.matchMedia("(min-width: 1100px)").matches) return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        let index = 0;
        chapters.forEach((_, i) => { if ((document.getElementById(`chapter-${i}`)?.getBoundingClientRect().top ?? Infinity) < window.innerHeight * .40) index = i; });
        if (index !== activeChapter.current) activate(index);
      });
    };
    window.addEventListener("scroll", scroll, { passive: true });
    return () => { window.removeEventListener("scroll", scroll); cancelAnimationFrame(frame); };
  }, [guided, activate]);

  function update<K extends keyof Controls>(key: K, value: Controls[K]) {
    setControls(c => ({ ...c, [key]: value })); setGuided(false); setNotice(""); setShareUrl("");
  }
  function reset() {
    setControls({ ...BASELINE }); setYear(2035); setTab("trajectory");
    setSector("robotics_mfg"); setCountry("US"); setCeilingMode(false);
    setGuided(false); setShareUrl(""); setNotice("Baseline restored.");
    history.replaceState(null, "", location.pathname);
  }
  function download() {
    const url = URL.createObjectURL(new Blob([exportRun(run)], { type: "application/json" }));
    const a = document.createElement("a"); a.href = url; a.download = `acm-run-${VERSION}.json`;
    a.click(); setTimeout(() => URL.revokeObjectURL(url), 1000); setNotice("Run JSON exported with assumptions and all quarterly results.");
  }
  async function share() {
    const url = location.origin + location.pathname + shareHash(controls);
    history.replaceState(null, "", url); setShareUrl(url);
    try { await navigator.clipboard.writeText(url); setNotice("Run link copied."); }
    catch { setNotice("Copy the run link below. Clipboard access is unavailable."); }
  }
  function restoreFile(text: string) {
    try {
      if (text.length > 2_000_000) throw new Error("File exceeds 2 MB.");
      const input = JSON.parse(text);
      if (input.version !== VERSION) throw new Error("Unsupported model version.");
      const restored = validateControls(input.controls);
      // National parameter records are deterministic for this version; do not silently ignore modified actors.
      if (input.actors && JSON.stringify(input.actors) !== JSON.stringify(simulate(restored).actors)) throw new Error("Custom actor records require the Python API; this workspace restores standard control runs.");
      setControls(restored); setGuided(false); setNotice("Run restored and recalculated; imported output values were not trusted.");
    } catch (error) { setNotice(`Import failed: ${error instanceof Error ? error.message : "invalid JSON"}`); }
  }

  return <main id="main-content" className="acm-workspace" data-acm-model={VERSION} data-model-review={mode === "publication" ? "approved" : "pending"}>
    <section className="acm-intro">
      <div><h1>AI Conversion Model <span>(ACM)</span></h1><p>Simulating how frontier AI capabilities convert into industrial, scientific, and national power <span>(2025–2035)</span></p></div>
      <p className="acm-intro-note">An interactive scenario model.<br/>Change the assumptions. Follow the consequences.</p>
    </section>
    <nav className="acm-chapter-nav" aria-label="Guided chapters">{chapters.map((item, i) => <button key={item.short} aria-current={chapter === i ? "step" : undefined} onClick={() => chooseChapter(i)}><span>{i + 1}</span>{item.short}</button>)}</nav>
    <div className="acm-split">
      <div className="acm-story">
        <section id="chapter-0" className={chapter === 0 ? "acm-chapter active" : "acm-chapter"}>
          <button className="acm-chapter-title" onClick={() => chooseChapter(0)}><span>01</span><h2>{chapters[0].title}</h2></button>
          <p className="acm-lead">Having AI is the beginning.<br/>Putting it to work is the conversion problem.</p>
          <p>Between a capable model and a working factory sit workflows, components, power and qualification. The question is how those complements change the return to an AI lead.</p>
          <div className="acm-evidence-preview"><h3>Adoption is not integration.</h3><p>The empirical starting point: reported use, intensive use and organizational breadth measure different things.</p>{adoptionPreview}<details><summary>Explore the adoption-depth figure</summary>{adoption}</details><p className="acm-small"><Link href="/evidence">Source-specific evidence and denominators</Link>. National starting integration rates in the simulator are scenario assumptions.</p></div>
          <p className="acm-story-instruction">Read down to load five guided scenarios, or use the controls to explore your own. Editing a parameter pauses automatic chapter changes.</p>
        </section>
        <section id="chapter-1" className={chapter === 1 ? "acm-chapter active" : "acm-chapter"}>
          <button className="acm-chapter-title" onClick={() => chooseChapter(1)}><span>02</span><h2>{chapters[1].title}</h2></button>
          <p className="acm-lead">Intelligence can accelerate a task. It cannot do the work of every complement.</p>
          <p>Hold physical inputs fixed at one. At 50× cognitive input, the stipulated CES function yields <strong>{at50("software_rd")}× software velocity</strong>, <strong>{at50("robotics_mfg")}× robotics</strong> and <strong>{at50("fusion_materials")}× fusion/materials</strong>. These numbers are calculated from the same engine as the chart.</p>
          <p>The curve flattens where complementary inputs bind. Raising physical capacity moves that ceiling; a stronger frontier alone cannot remove it. Switch to actor-relative history to see how the two inputs develop together.</p>
          <button className="acm-story-action" onClick={() => chooseChapter(1)}>Test the fixed-complement ceiling <span aria-hidden="true">→</span></button>
        </section>
        <section id="chapter-2" className={chapter === 2 ? "acm-chapter active" : "acm-chapter"}>
          <button className="acm-chapter-title" onClick={() => chooseChapter(2)}><span>03</span><h2>{chapters[2].title}</h2></button>
          <p className="acm-lead">A frontier lead and a buildout lead compound through different channels.</p>
          <p>The opening scenario gives the US more usable compute and deeper software integration. China has faster assumed industrial and power-envelope growth, alongside constrained chip supply and a capability lag.</p>
          <div className="acm-story-result"><span>Current run · first CN crossing above US</span><strong>Robotics: {quarter(run.crossovers.robotics_mfg)}</strong><strong>Grid / power: {quarter(run.crossovers.grid_energy)}</strong></div>
          <p>These are conditional sector comparisons in common units. They are not a national power ranking. Try a longer diffusion lag, faster US permitting or tighter China chip constraints; the crossing is an output, never a target.</p>
          <p>Only operating grid stock supports compute. Fusion and materials qualification has its own pipeline and generates no electricity in this model.</p>
        </section>
        <section id="chapter-3" className={chapter === 3 ? "acm-chapter active" : "acm-chapter"}>
          <button className="acm-chapter-title" onClick={() => chooseChapter(3)}><span>04</span><h2>{chapters[3].title}</h2></button>
          <p className="acm-lead">A route around a choke point still has to survive qualification.</p>
          <p>Suppose AI-assisted research finds a rare-earth-free actuator route or a different high-field materials pathway. Discovery opens an option. It does not instantly supply factories.</p>
          <div className="acm-route-strip">{COUNTRIES.map(c => {
            const a = run.snapshots[40].actors[c];
            return <div key={c}><strong>{c}</strong><span>{a.routeState === "off" ? "Enable route bypass to explore" : a.discovery === null ? "Threshold not reached" : `Discovery ${quarter(a.discovery)}`}</span><span>{a.qualification === null ? "No qualification scheduled" : `${a.routeState === "failed" ? "Failed at" : "Qualification gate"} ${quarter(a.qualification)}`}</span></div>;
          })}</div>
          <p>The bypass requires a separate three-year qualification period. Use advanced settings to add delay or make it fail. Until qualification succeeds, supply relief and lower eligible stage floors remain unavailable.</p>
          <button className="acm-story-action" onClick={() => chooseChapter(3)}>Run the conditional bypass <span aria-hidden="true">→</span></button>
        </section>
        <section id="chapter-4" className={chapter === 4 ? "acm-chapter active" : "acm-chapter"}>
          <button className="acm-chapter-title" onClick={() => chooseChapter(4)}><span>05</span><h2>{chapters[4].title}</h2></button>
          <p className="acm-lead">Digital progress and physical assurance need not keep the same pace.</p>
          <p>The final comparison follows software velocity, robotics velocity and inverse fusion qualification time. All begin at their own 2025 reference. Their divergence shows which parts of a system can accelerate together—and which cannot.</p>
          <p>This helps frame questions about the timing of benefits and hazards. It does not measure offensive advantage, wages, prices or household welfare. Those require additional mechanisms, including access and distribution.</p>
          <p><Link href="/model/programme">Open the earlier programme model</Link> to inspect resource allocation, receiving-team review, application-specific route failures and cohort access. Its original engines and saved runs remain intact.</p>
        </section>
      </div>
      <aside ref={canvas} id="simulation" className="acm-canvas" aria-label="Interactive simulation canvas">
        <div className="acm-canvas-top"><span>Simulation · quarterly · 2025–2035<a className="acm-read-chapter" href={`#chapter-${chapter}`}>Read this chapter: {chapters[chapter].short}</a></span><button onClick={() => setGuided(v => !v)} aria-pressed={guided}>{guided ? "Following story" : "Resume guided scroll"}</button></div>
        <div className="acm-metrics" aria-label="Live model summary">
          <div><span>US–China crossover · {PARAMETERS.sectors[sector].short}</span><strong data-testid="crossover">{quarter(run.crossovers[sector])}</strong><small>First CN ≥ US in common sector units</small></div>
          <div><span>Max sector speedup · {country} · 2035</span><strong data-testid="max-speedup">{end.domains[maxSector].speedup.toFixed(2)}× <em>{PARAMETERS.sectors[maxSector].short}</em></strong><small>Candidate-start velocity vs own 2025</small></div>
          <div><span>Binding stage · {country} · {quarter(year)}</span><strong className="acm-bottleneck">{current.domains[sector].bottleneck}</strong><small>Longest stage in the selected domain</small></div>
        </div>
        <div className="acm-tabs" role="tablist" aria-label="Simulation plots">{tabs.map((item, i) => <button role="tab" id={`tab-${item.id}`} key={item.id} aria-selected={tab === item.id} aria-controls="acm-plot" tabIndex={tab === item.id ? 0 : -1} onClick={() => { setTab(item.id); setGuided(false); }} onKeyDown={e => {
          if (["ArrowRight", "ArrowLeft", "Home", "End"].includes(e.key)) {
            e.preventDefault(); const next = e.key === "Home" ? 0 : e.key === "End" ? 3 : (i + (e.key === "ArrowRight" ? 1 : 3)) % 4;
            setTab(tabs[next].id); setGuided(false); document.getElementById(`tab-${tabs[next].id}`)?.focus();
          }
        }}>{item.label}</button>)}</div>
        <div className="acm-plot" id="acm-plot" role="tabpanel" aria-labelledby={`tab-${tab}`}>
          <div className="acm-plot-heading"><h3>{tabs.find(t => t.id === tab)!.title}</h3><div>
            {(tab === "trajectory" || tab === "stages") && <label className="acm-inline-field">Domain<select aria-label="Domain" value={sector} onChange={e => {setSector(e.target.value as Sector);setGuided(false);}}>{SECTORS.map(s => <option key={s} value={s}>{PARAMETERS.sectors[s].short}</option>)}</select></label>}
            {tab !== "trajectory" && <label className="acm-inline-field">Actor<select aria-label="Actor" value={country} onChange={e => setCountry(e.target.value as Country)}><option>US</option><option>CN</option></select></label>}
          </div></div>
          {tab === "ceiling" && <div className="acm-mode-switch"><button aria-pressed={!ceilingMode} onClick={() => setCeilingMode(false)}>Actor-relative history</button><button aria-pressed={ceilingMode} onClick={() => setCeilingMode(true)}>Fixed-complement ceiling</button></div>}
          {tab === "pacing" && <p className="acm-chart-note">Cognitive vs. physical-assurance domains · structural task-velocity divergence, not offense/defense balances, prices, wages or household welfare.</p>}
          <SimulationChart tab={tab} run={run} baseline={baseline} changed={changed} sector={sector} country={country} year={year} setYear={setYear} ceilingMode={ceilingMode}/>
        </div>
        <section className="acm-controls" aria-label="Scenario controls"><div className="acm-controls-heading"><h3>Change the assumptions</h3><span>{changed ? "Custom run · dashed baseline retained" : "Baseline scenario"}</span></div>
          <div className="acm-control-grid">
            <label><span>Upstream AI trajectory</span><select aria-label="Upstream AI trajectory" value={controls.trajectory} onChange={e => update("trajectory", e.target.value as Controls["trajectory"])}><option value="conservative">Conservative</option><option value="baseline">Moderated Horizon Trend</option><option value="rapid">Rapid / Takeoff-Anchored</option></select><small>Exogenous reference scenario</small></label>
            <label><span>Diffusion lag <output>{(controls.diffusionLag * 12).toFixed(0)} months</output></span><input aria-label="Diffusion lag" type="range" min={0} max={3} step={0.25} value={controls.diffusionLag} onChange={e => update("diffusionLag", +e.target.value)}/><small>Frontier → follower capability</small></label>
            <label><span>US permitting / grid reform <output>{Math.round(controls.usReform * 100)}%</output></span><input aria-label="US permitting and grid reform" type="range" min={0} max={1} step={0.05} value={controls.usReform} onChange={e => update("usReform", +e.target.value)}/><small>Status quo → faster commissioning</small></label>
            <label><span>China compute adaptation <output>{controls.chinaAdaptation.toFixed(2)}</output></span><input aria-label="China compute adaptation" type="range" min={-1} max={1} step={0.05} value={controls.chinaAdaptation} onChange={e => update("chinaAdaptation", +e.target.value)}/><small>Tighter chip constraint → stronger adaptation</small></label>
            <label className="acm-switch"><span>AI-assisted verification<small>Faster integration & workflow redesign</small></span><input aria-label="AI-assisted verification" type="checkbox" role="switch" checked={controls.verification} onChange={e => update("verification", e.target.checked)}/></label>
            <label className="acm-switch"><span>Tech-tree route bypass<small>Discovery, then qualification</small></span><input aria-label="Tech-tree route bypass" type="checkbox" role="switch" checked={controls.bypass} onChange={e => update("bypass", e.target.checked)}/></label>
          </div>
          <div className="acm-actions"><button onClick={reset}>Reset to baseline</button><button className="acm-primary" onClick={() => setShowExport(v => !v)} aria-expanded={showExport}>Share / Export Run JSON</button></div>
          {showExport && <div className="acm-export"><div><button onClick={share}>Copy share link</button><button onClick={download}>Download JSON</button><label className="acm-file-label">Restore JSON<input type="file" accept=".json,application/json" aria-label="Restore run JSON" onChange={async e => {
            const file = e.target.files?.[0]; if (!file) return;
            if (file.size > 2_000_000) {setNotice("Import failed: file exceeds 2 MB.");return;}
            try { restoreFile(await file.text()); } catch {setNotice("Import failed: could not read the file.");}
            e.target.value = "";
          }}/></label><button onClick={() => setShowJson(v => !v)}>{showJson ? "Hide JSON" : "View JSON"}</button></div>{shareUrl && <label>Run link<input aria-label="Shareable run link" value={shareUrl} readOnly onFocus={e => e.target.select()}/></label>}{showJson && <textarea aria-label="Exported run JSON" value={exportRun(run)} readOnly rows={5}/>}</div>}
          <p className="acm-notice" role="status">{notice}</p>
        </section>
        <details className="acm-drawer"><summary>Model equations, advanced settings & evidence sources</summary>
          <fieldset className="acm-advanced"><legend>Advanced scenario settings</legend>
            <label><input type="checkbox" checked={controls.softwareFeedback} onChange={e => update("softwareFeedback", e.target.checked)}/> Software output → effective compute efficiency</label>
            <label>Additional bypass delay <select aria-label="Additional bypass delay" value={controls.bypassDelay} onChange={e => update("bypassDelay", +e.target.value)}>{[0,1,2,3,4,5].map(n => <option value={n} key={n}>{n} years</option>)}</select></label>
            <label><input type="checkbox" checked={controls.bypassFailure} onChange={e => update("bypassFailure", e.target.checked)}/> Route fails qualification (no relief)</label>
          </fieldset><ModelNotes/>
        </details>
        <details className="acm-drawer"><summary>Inspect programme-level mechanisms · preserved v2</summary><p>The earlier model retains explicit budgets, receiving-team review, route testing, failure and access constraints. Its outputs describe programme portfolios, not national totals.</p><Link href="/model/programme">Open the v2 programme workspace</Link><p><Link href="/model/reference-v1">Inspect the original v1 reference</Link></p></details>
      </aside>
    </div>
  </main>;
}
