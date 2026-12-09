import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DOMAINS, PARAMS, type DomainId } from "@/lib/acm-v2/engine";
import { SOURCES_V2 } from "@/lib/acm-v2/sources";
import { EvidenceTag } from "@/components/v2/EvidenceBadge";
import {
  CyberBenchmarkChart,
  DefenseTimelinesChart,
  GridPipelineChart
} from "@/components/v2/DomainCharts";
import { AdoptionDepthFigure } from "@/components/visuals/AdoptionDepthFigure";
import { loadAdoptionDepth } from "@/lib/registers";

const SLUG_TO_ID: Record<string, DomainId> = {
  "software-cyber": "software_cyber",
  "industrial-defense": "industrial_defense",
  "energy-grid": "energy_grid",
  "science-materials": "science_materials",
  "biomed-health": "biomed_health"
};

const DOSSIER_COPY: Record<
  DomainId,
  {
    summary: string;
    paragraphs: string[];
    chinaNote: string;
    missing: string[];
    sourceDomains: string[];
  }
> = {
  software_cyber: {
    summary:
      "The fastest-converting sector — yet controlled developer studies show sharp variance between synthetic benchmark wins and complex production codebases.",
    paragraphs: [
      "METR's early-2025 randomized trial (246 tasks, 16 experienced open-source developers) found developers took 19% longer with AI tools despite believing they were ~20% faster. Its February 2026 update reported emerging gains (+4% to +18%) with wide confidence intervals and task-selection effects, even as benchmark time horizons doubled roughly every 7 months.",
      "DARPA's AI Cyber Challenge (August 2025 finals) scanned 54 million lines of code, discovering 54 of 63 planted vulnerabilities (86%) and patching 43 (68%) in 45 minutes on average (~$152/task). That complicates simple 'AI always favors cyber offense' narratives: the operational race turns on patch verification, acceptance, and deployment speed against exploit weaponization.",
      "Dual-use compliance friction is now observed rather than theoretical: on June 12, 2026, U.S. export-control rules barred foreign-national access to Claude Fable 5 and Mythos 5. Lacking nationality verification, Anthropic suspended both models globally for 18 days until June 30."
    ],
    chinaNote:
      "In September 2025, CNVD ran China's first live LLM vulnerability crowdtest (559 white-hat researchers, 15 models, 281 vulnerabilities — over 60% LLM-specific). Open-weight releases (DeepSeek-R1, Qwen3) reduce legal global weight access lag to under 1 day, though operational deployment still requires local hardware, security accreditation, and software integration.",
    missing: [
      "Matched field data measuring exploit-to-patch race times outside competition repositories.",
      "Public causal measurements of end-to-end national intelligence advantage.",
      "Quantified daily scientific output lost during the 18-day Fable 5 suspension."
    ],
    sourceDomains: ["cyber", "governance"]
  },
  industrial_defense: {
    summary:
      "Manufacturing and defense do not share a single elasticity. Modular commercial-adjacent drones scale in months; artillery energetics, shipyards, and civil aerospace embed multi-year physical queues.",
    paragraphs: [
      "The U.S. Army's 155 mm ramp illustrates physical scale-up under maximal urgency (with no identified AI intervention): Army-reported production capacity grew from ~14,000 rounds/month (early 2022) to 40,000 rounds/month (Dec 2024) — roughly 2.9× in 34 months — supported by $4.6 billion in modernization funds. Separate acquisition reforms cut selected procurement paperwork timelines by 75–90%, while metal parts, propellant, and machine tools still set the physical pace. This establishes mobilization lead time, not an empirical AI elasticity.",
      "Europe missed its initial March 2023 pledge of one million rounds in 12 months (~500k delivered by Feb 2024) before reaching ~2 million cumulative rounds delivered by 2025; its €500M ASAP fund allocated €248M to powder and €124M to explosives. By contrast, Ukraine scaled annual FPV drone procurement from thousands (2023) to >1.5 million (2024) using distributed assembly and commercial electronics.",
      "GAO's March 2025 review notes U.S. Navy shipbuilding budgets nearly doubled over two decades without expanding the fleet, with critical shipyard trades requiring 3–5 years to reach proficiency. What matters operationally is accepted output passing quality control — not designs or starts alone. Below, firm adoption surveys show why binary adoption counts overstate industrial depth."
    ],
    chinaNote:
      "Per-worker density and absolute scale point in opposite directions. IFR World Robotics (Nov 2026 release, 2025 operational stock) reports U.S. robot density at 323 per 10,000 manufacturing employees (+5.2% YoY, 8th globally) versus China at 193 (+16.3% YoY, 19th globally, +147% since 2020 on revised >120M workforce counts). Yet China held >2 million operational robots and installed ~54% of all industrial robots globally in 2024 — a far larger absolute supplier ecosystem.",
    missing: [
      "Representative firm-level panel linking AI/robot commissioning directly to accepted good output and yield per shift.",
      "Comparable US vs. China median-firm (SME) automation distribution beyond national averages.",
      "Verified causal effect of embodied AI on shipyard or aerospace certification timelines."
    ],
    sourceDomains: ["industry"]
  },
  energy_grid: {
    summary:
      "AI pulls power systems in two opposing directions: frontier clusters demand firm megawatts at specific substations, while low-compute specialist AI models optimize grid operations with negligible GPU demand.",
    paragraphs: [
      "Channel 1 — AI as a large electricity consumer: As of June 2026, NERC estimated 41.8 GW of active U.S. data-center load plus 37.7 GW under construction for end-2027, while separate third-party trackers (BPC/Cleanview 165 GW planned; ERCOT 30.8 GW RFI queue) track wider unbuilt pipelines that cannot be pooled with active load. Equipment supply imposes first-order delays: DOE reported large power transformer waits of 3–5 years (prices 4–9× above five years earlier, ~50% met by imports), while combined-cycle gas turbines face multi-year backlogs. Note that the six-stage table below represents a weighted average expansion project (mixing faster behind-the-meter engines with slower transmission and turbine builds).",
      "Local political permission has become an active constraint. Loudoun County, Virginia voted in November 2026 to pause new legislative data-centre and substation applications; Prince William County rejected Dulles Cloud South; New York and Amsterdam enacted moratoria. Developers increasingly pair grid queues with behind-the-meter reciprocating gas engines for bridge power.",
      "Channel 2 — AI as a low-compute grid optimizer (counterexample to national GPU scale): NOAA reports one 16-day AI global weather forecast (AIGFS) uses ~0.3% of the compute of conventional physics-based GFS (improving several forecast scores while degrading tropical-cyclone intensity forecasts), and a March 2026 US Southeast production-cost study (Kahrl et al. / NREL & LBNL) modeled $0.13/MWh fuel savings from better solar forecasts. High-value grid optimization saturates on a tiny fraction of a frontier fleet."
    ],
    chinaNote:
      "China's National Energy Administration reported 10,368.2 TWh of total national electricity consumption in 2025 (+5.0% YoY). Official Chinese data put 2025 data-center electricity at ~170 TWh (~1.6% of national use), with an NEA 2030 projection of 800 TWh (~6%, official target). Regional pilots (e.g., Shanghai 97.8 MW load shift across 16 facilities; 500 MW Zhongwei solar) show co-optimization speed, while rack occupancy remains uneven (only 7 provinces >75% in Sep 2026).",
    missing: [
      "Metered national US data-center load census (NERC figures are third-party-backed estimates).",
      "Observed extra scarce-hour MWh served attributable specifically to doubling AI forecast inference.",
      "Active GPU duty cycle (distinct from rack occupancy) across Chinese western hub nodes."
    ],
    sourceDomains: ["energy", "compute"]
  },
  science_materials: {
    summary:
      "Two separate empirical cases — commercial permanent magnets and fusion structural materials — illustrate why fast computational screening does not eliminate physical testing, irradiation, or factory scale-up.",
    paragraphs: [
      "Case A — Rare-earth-free permanent magnets (separate commercial tracks, not one pipeline): Materials Nexus and Sheffield/Royce reported screening >100M compositions to design, synthesize, and test MagNex in ~3 months (claimed 200× speedup vs. historical alloy discovery), but lab button samples remain far from motor-system thermal qualification and kilotonne output. Independently, Niron Magnetics (a separate, non-MagNex iron-nitride technology) broke ground on September 26, 2025 and marked steel raising on September 10, 2026 at its Sartell, Minnesota facility targeting 1,500 tonnes/year (commercial production targeted for 2027), and announced a March 2026 site search for an additional plant. Japan's NEDO runs a parallel heavy-rare-earth-free magnet program still in R&D and recycling stages.",
      "Case B — Fusion structural materials & reactor assembly: AI already aids plasma control (e.g., DIII-D deep RL) and shot diagnostics, while China's EAST tokamak achieved a 1,066-second high-confinement plasma discharge in January 2025 following major facility upgrades. Mechanical assembly — ITER's July 2026 lift of vacuum vessel sector module #1 (sixth installed) and sub-assembly time falling from 7.4 to 5.5 months — reflects ordinary industrial learning-by-doing rather than AI acceleration.",
      "Structural first-wall qualification requires dedicated 14 MeV neutron exposure: IFMIF-DONES (civil site works began Sep 2026) targets 20–50 dpa across 2.5–3 full-power years (Álvarez et al., 2024), and elapsed calendar qualification takes even longer once facility availability, specimen handling, and hot-cell post-irradiation examination (such as ORNL's 20 dpa Eurofer-97 HFIR campaign) are counted. Note: the simulator's single Science/Materials curve is an illustrative aggregate model rather than a calibrated engineering schedule for either industry; Stage 4 enforces a fixed 2.40-year minimum elapsed time."
    ],
    chinaNote:
      "China's April 4, 2025 export controls (MOFCOM/Customs Notice No. 18) placed licensing rules on samarium, gadolinium, terbium, dysprosium, lutetium, scandium, and yttrium permanent-magnet items — raising the geopolitical payoff of substitution. Comparable commercial kilotonne rare-earth-free output inside China remains unverified (missing).",
    missing: [
      "Demonstrated commercial kilotonne yield and motor-lifecycle stability for MagNex.",
      "Empirical evidence that simulation alone shortens nuclear regulator acceptance of irradiated first-wall alloys.",
      "Verified Chinese commercial rare-earth-free magnet capacity comparable to Niron's construction target."
    ],
    sourceDomains: ["science"]
  },
  biomed_health: {
    summary:
      "Early-stage molecular discovery is visibly faster; post-AlphaFold Phase III clinical approvals and affordable patient delivery remain ahead of the empirical record.",
    paragraphs: [
      "Insilico Medicine's rentosertib (not AlphaFold-derived) represents the strongest late-stage clinical progression from an AI-native firm: a 2025 Nature Medicine randomized Phase 2a trial (n = 71 patients randomized across four arms at 22 Chinese sites; safety was the primary endpoint) reported a 12-week within-arm FVC change of +98.4 mL in the 60 mg once-daily arm (18 patients randomized) versus −20.3 mL on placebo (17 patients), before entering Phase III (NCT07687459) in September 2026. Isomorphic Labs signed an oncology discovery deal with Merck in November 2026 after its first clinical entry target slipped from late 2025 to late 2026.",
      "Wet-lab automation (Biomni in Science 2026; AutoDNA in Nature 2026) now connects agentic protocol planning to robotic execution — though negative studies (e.g., atomic-force microscopy agents in Nature Communications 2025) warn that strong Q&A performance does not guarantee competent bench judgment. In ACM v2.2, Stage 4 (human clinical trials and follow-up, 3.20 yr floor) requires a fixed minimum elapsed time that does not shorten under global floor relaxation.",
      "Even when a therapy clears Phase III, scientific discovery does not automatically convert into broad human welfare: drug pricing, insurance reimbursement, hospital capacity, and cross-border access determine who receives treatment."
    ],
    chinaNote:
      "China plays an active role in clinical trial volume (including rentosertib's 22-site Phase 2a cohort) and uses National Reimbursement Drug List (NRDL / 国家医保谈判) negotiations to trade lower unit prices for broad patient access.",
    missing: [
      "A completed post-AlphaFold / AI-origin novel drug approval counterfactual measuring clinical years saved.",
      "Observed post-approval affordability, reimbursement, and survival incidence across income groups.",
      "Causal impact of biosecurity model restrictions (such as Fable 5's temporary biology limits) on oncology research speed."
    ],
    sourceDomains: ["biomed"]
  }
};

export function generateStaticParams() {
  return DOMAINS.map((id) => ({ slug: PARAMS.domains[id].slug }));
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const id = SLUG_TO_ID[slug];
  if (!id) return { title: "Domain Not Found" };
  return { title: PARAMS.domains[id].name };
}

export default async function DomainDossierPage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const domainId = SLUG_TO_ID[slug];
  if (!domainId) notFound();

  const d = PARAMS.domains[domainId];
  const copy = DOSSIER_COPY[domainId];
  const relatedSources = SOURCES_V2.filter((s) => copy.sourceDomains.includes(s.domain));
  const adoptionObs = domainId === "industrial_defense" ? loadAdoptionDepth() : [];

  return (
    <main className="acm2-page" id="main-content" style={{ paddingTop: "2.5rem", paddingBottom: "4rem" }}>
      <p className="acm2-meta-line" style={{ marginBottom: "0.75rem" }}>
        <Link href="/domains">← All domain dossiers</Link>
        <span>·</span>
        <span>σ = {d.sigma.toFixed(2)} · α = {d.alpha.toFixed(2)} · β = {d.beta.toFixed(2)}</span>
      </p>

      <h1 className="acm2-h1" style={{ fontSize: "clamp(2rem, 4vw, 3.15rem)", maxWidth: "28ch" }}>
        {d.name}
      </h1>
      <p className="acm2-lead" style={{ fontSize: "1.15rem" }}>
        {copy.summary}
      </p>

      <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", marginTop: "1.35rem" }}>
        <Link
          className="acm2-btn acm2-btn-primary"
          href={`/model?v=2.2&preset=baseline-dec-2026&view=trajectory&domain=${domainId}`}
        >
          Simulate this domain in workbench →
        </Link>
        <Link
          className="acm2-btn"
          href={`/model?v=2.2&preset=baseline-dec-2026&view=tornado&domain=${domainId}`}
        >
          Inspect tornado sensitivity
        </Link>
      </div>

      {/* Domain-specific Empirical Graphic */}
      <div style={{ marginTop: "2rem" }}>
        {domainId === "industrial_defense" && <DefenseTimelinesChart />}
        {domainId === "energy_grid" && <GridPipelineChart />}
        {domainId === "software_cyber" && <CyberBenchmarkChart />}
      </div>

      {/* Narrative */}
      <section className="acm2-grid-2" style={{ marginTop: "2.25rem", gap: "2.5rem" }}>
        <div className="acm2-prose" style={{ fontSize: "1rem" }}>
          <h2 className="acm2-h2" style={{ fontSize: "1.5rem" }}>Primary empirical record</h2>
          {copy.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>

        <div>
          <div className="acm2-figure-bay" style={{ marginTop: 0 }}>
            <span className="acm2-kicker">China &amp; comparative context</span>
            <p style={{ fontSize: "0.88rem", lineHeight: 1.62, color: "var(--v2-ink-mid)", margin: 0 }}>
              {copy.chinaNote}
            </p>
          </div>

          <div className="acm2-figure-bay">
            <span className="acm2-kicker">Explicitly missing quantities</span>
            <ul style={{ paddingLeft: "1.15rem", fontSize: "0.84rem", lineHeight: 1.58, color: "var(--v2-ink-mid)", margin: 0 }}>
              {copy.missing.map((m, i) => (
                <li key={i} style={{ marginBottom: "0.45rem" }}>{m}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Supporting empirical survey comparator inside Industry dossier */}
      {domainId === "industrial_defense" && adoptionObs.length > 0 && (
        <section className="acm2-figure" style={{ marginTop: "2.5rem" }}>
          <div className="acm2-fig-head">
            <div>
              <span className="acm2-fig-num">Empirical comparator · Survey-specific denominators</span>
              <h2 className="acm2-fig-title">
                Firm adoption surveys measure different universes — most adopters remain shallow.
              </h2>
              <p className="acm2-fig-sub">
                Retained from <code>data/observations/adoption_depth.csv</code>. Each panel keeps its
                own survey universe and denominator and is never pooled across countries.
              </p>
            </div>
            <EvidenceTag cls="observed" />
          </div>
          <AdoptionDepthFigure observations={adoptionObs} />
        </section>
      )}

      {/* Six-Stage Additive Delivery Table */}
      <section className="acm2-section">
        <p className="acm2-kicker">Model parameterization · Additive delivery path</p>
        <h2 className="acm2-h2" style={{ fontSize: "1.6rem" }}>Six stages parameterized in ACM v2.2</h2>
        <div aria-label="Six-stage delivery parameters" style={{ overflowX: "auto" }} tabIndex={0}>
          <table className="acm2-table">
            <thead>
              <tr>
                <th>Stage</th>
                <th>Baseline (yr)</th>
                <th>2026 floor (yr)</th>
                <th>AI weight</th>
                <th>Permit-sensitive?</th>
                <th>Min. elapsed time?</th>
                <th>Substitute bypass?</th>
              </tr>
            </thead>
            <tbody>
              {d.stages.map((s) => (
                <tr key={s.key}>
                  <td><strong>{s.label}</strong></td>
                  <td style={{ fontFamily: "var(--font-ibm-plex-mono), monospace" }}>{s.years.toFixed(2)}</td>
                  <td style={{ fontFamily: "var(--font-ibm-plex-mono), monospace" }}>{s.floor.toFixed(2)}</td>
                  <td style={{ fontFamily: "var(--font-ibm-plex-mono), monospace" }}>{s.aiShare.toFixed(2)}</td>
                  <td>{s.permitSensitive ? "Yes" : "No"}</td>
                  <td>{s.clockLocked ? "Yes (fixed)" : "No"}</td>
                  <td>{s.bypassEligible ? "Yes" : "No"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Linked Sources */}
      <section className="acm2-section">
        <p className="acm2-kicker">Linked sources ({relatedSources.length})</p>
        <h2 className="acm2-h2" style={{ fontSize: "1.55rem" }}>Verify every claim directly</h2>
        <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem", marginTop: "1rem" }}>
          {relatedSources.map((s) => (
            <div key={s.id} style={{ borderBottom: "1px solid var(--v2-rule)", paddingBottom: "0.75rem" }}>
              <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "0.5rem" }}>
                <strong style={{ fontSize: "0.92rem" }}>{s.title}</strong>
                <EvidenceTag cls={s.evidenceClass} />
              </div>
              <p style={{ margin: "0.2rem 0", fontSize: "0.76rem", fontFamily: "var(--font-ibm-plex-mono), monospace", color: "var(--v2-ink-muted)" }}>
                {s.publisher} · {s.date} · {s.language}
              </p>
              <p style={{ margin: "0.25rem 0", fontSize: "0.84rem", color: "var(--v2-ink-mid)" }}>{s.keyMetric}</p>
              <a
                href={s.url}
                rel="noopener noreferrer"
                style={{ fontFamily: "var(--font-ibm-plex-mono), monospace", fontSize: "0.72rem", color: "var(--v2-crimson)" }}
                target="_blank"
              >
                Open source ↗
              </a>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
