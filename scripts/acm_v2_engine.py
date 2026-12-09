#!/usr/bin/env python3
"""Independent Python reference mirror of lib/acm-v2/engine.ts (ACM v2.1.0).

Must match TypeScript outputs recursively across all fields (snapshots, milestones,
crossovers, catchUp2035) to < 1e-9 on every preset, orthogonal mechanism combination,
and extreme boundary probe.
"""

from __future__ import annotations

import copy
import json
import math
import pathlib
import sys
from typing import Any, Dict, List, Optional

ROOT = pathlib.Path(__file__).resolve().parent.parent
PARAMS_PATH = ROOT / "lib" / "acm-v2" / "parameters.json"
PARAMS: Dict[str, Any] = json.loads(PARAMS_PATH.read_text(encoding="utf-8"))

ACTORS = ["US", "CN"]
DOMAINS = [
    "software_cyber",
    "industrial_defense",
    "energy_grid",
    "science_materials",
    "biomed_health",
]
RUNNABLE_LAYERS = ["installed", "company_used", "state_command"]
DELIVERY_MODES = ["cohort_queue", "continuous_flow"]
SUBSTITUTABILITY_REGIMES = ["weak_link", "broad_automation"]
BASELINE_CONTROLS: Dict[str, Any] = PARAMS["presets"][0]["controls"]


def clamp(v: float, lo: float, hi: float) -> float:
    return max(lo, min(hi, v))


def compute_state_command_metrics() -> Dict[str, float]:
    us = PARAMS["stateCommandFactors"]["US"]
    cn = PARAMS["stateCommandFactors"]["CN"]
    us_eff = (
        us["installedB300e"]
        * us["workloadStackFactor"]
        * us["utilizationReady"]
        * us["legalReach"]
        * us["contractualRetask30d"]
    )
    cn_eff = (
        cn["installedB300e"]
        * cn["workloadStackFactor"]
        * cn["utilizationReady"]
        * cn["legalReach"]
        * cn["contractualRetask30d"]
    )
    return {
        "usEffectiveB300e": us_eff,
        "cnEffectiveB300e": cn_eff,
        "ratio": us_eff / max(1e-12, cn_eff),
    }


def normalize_allocation(
    rd: float,
    science: float,
    industrial: float,
    cyber: float,
    rd_cap: Optional[float] = None,
    min_safety: float = 0.02,
) -> Dict[str, float]:
    c_rd = clamp(float(rd) if math.isfinite(rd) else 0.0, 0.0, 1.0)
    c_sci = clamp(float(science) if math.isfinite(science) else 0.0, 0.0, 1.0)
    c_ind = clamp(float(industrial) if math.isfinite(industrial) else 0.0, 0.0, 1.0)
    c_cyb = clamp(float(cyber) if math.isfinite(cyber) else 0.0, 0.0, 1.0)
    safe_min = clamp(min_safety, 0.0, 0.5)

    active_sum = c_rd + c_sci + c_ind + c_cyb
    if active_sum > 1.0 - safe_min:
        scale = (1.0 - safe_min) / active_sum
        c_rd *= scale
        c_sci *= scale
        c_ind *= scale
        c_cyb *= scale

    c_safe = 1.0 - (c_rd + c_sci + c_ind + c_cyb)

    if rd_cap is not None and c_rd > rd_cap:
        displaced = c_rd - rd_cap
        c_rd = rd_cap
        c_ind += displaced * 0.45
        c_sci += displaced * 0.30
        c_safe += displaced * 0.25

    total = c_rd + c_sci + c_ind + c_cyb + c_safe
    return {
        "capabilities_rd": c_rd / total,
        "science_rd": c_sci / total,
        "industrial_inference": c_ind / total,
        "strategic_cyber": c_cyb / total,
        "safety_assurance": c_safe / total,
    }


def ces_velocity(cognitive: float, physical: float, alpha: float, sigma: float) -> float:
    c = max(1e-12, float(cognitive))
    p = max(1e-12, float(physical))
    a = clamp(float(alpha), 0.0, 1.0)

    if not math.isfinite(sigma):
        return a * c + (1.0 - a) * p if sigma > 0 else min(c, p)
    if sigma <= 1e-6:
        return min(c, p)
    if sigma >= 1e6:
        return a * c + (1.0 - a) * p
    if abs(sigma - 1.0) < 1e-5:
        return math.exp(a * math.log(c) + (1.0 - a) * math.log(p))

    rho = (sigma - 1.0) / sigma
    m = max(c, p) if rho > 0 else min(c, p)
    rc = c / m
    rp = p / m
    term_c = a if rc == 1.0 else a * math.exp(rho * math.log(rc))
    term_p = (1.0 - a) if rp == 1.0 else (1.0 - a) * math.exp(rho * math.log(rp))
    inner = term_c + term_p
    if inner <= 0.0 or not math.isfinite(inner):
        return max(c, p) if rho > 0 else min(c, p)
    out = m * math.exp(math.log(inner) / rho)
    return clamp(out, min(c, p), max(c, p))


def sanitize_controls(raw: Optional[Dict[str, Any]] = None) -> Dict[str, Any]:
    b = BASELINE_CONTROLS
    p = raw or {}

    layer = p.get("computeLayer") if p.get("computeLayer") in RUNNABLE_LAYERS else b["computeLayer"]
    delivery_mode = (
        p.get("deliveryMode") if p.get("deliveryMode") in DELIVERY_MODES else b["deliveryMode"]
    )
    sub_regime = (
        p.get("substitutabilityRegime")
        if p.get("substitutabilityRegime") in SUBSTITUTABILITY_REGIMES
        else b["substitutabilityRegime"]
    )

    if "deliveryMode" not in p and "rivalModel" in p:
        rm = p["rivalModel"]
        if rm == "cohort_queue":
            delivery_mode = "cohort_queue"
        elif rm in ("bottleneck_ces", "broad_automation"):
            delivery_mode = "continuous_flow"
    if "substitutabilityRegime" not in p and p.get("rivalModel") == "broad_automation":
        sub_regime = "broad_automation"

    def num(key: str, lo: float, hi: float) -> float:
        v = p.get(key)
        if isinstance(v, (int, float)) and not isinstance(v, bool) and math.isfinite(v):
            return clamp(float(v), lo, hi)
        return float(b[key])

    def flag(key: str) -> bool:
        v = p.get(key)
        return v if isinstance(v, bool) else bool(b[key])

    return {
        "computeLayer": layer,
        "deliveryMode": delivery_mode,
        "substitutabilityRegime": sub_regime,
        "equalStartingPriors": flag("equalStartingPriors"),
        "asymmetricOpeningLevels": flag("asymmetricOpeningLevels"),
        "diffusionLagMonths": int(math.floor(num("diffusionLagMonths", 0.0, 36.0) + 0.5)),
        "spilloverShare": num("spilloverShare", 0.2, 0.99),
        "rdComputeShareAlpha": num("rdComputeShareAlpha", 0.25, 0.75),
        "aiRdFeedback": num("aiRdFeedback", 0.0, 1.5),
        "verificationShareV": num("verificationShareV", 0.0, 0.85),
        "sigmaScale": num("sigmaScale", 0.55, 1.65),
        "floorRelaxation": num("floorRelaxation", 0.0, 0.85),
        "usGridReform": num("usGridReform", 0.0, 1.0),
        "cnDomesticChipRate": num("cnDomesticChipRate", 0.08, 0.55),
        "usBacklashFriction": num("usBacklashFriction", 0.0, 0.85),
        "cnUtilizationCatchup": num("cnUtilizationCatchup", 0.0, 1.0),
        "usRdShare": num("usRdShare", 0.0, 0.95),
        "usScienceShare": num("usScienceShare", 0.0, 0.7),
        "usIndustrialShare": num("usIndustrialShare", 0.0, 0.8),
        "usCyberShare": num("usCyberShare", 0.0, 0.6),
        "cnRdShare": num("cnRdShare", 0.0, 0.95),
        "cnScienceShare": num("cnScienceShare", 0.0, 0.7),
        "cnIndustrialShare": num("cnIndustrialShare", 0.0, 0.8),
        "cnCyberShare": num("cnCyberShare", 0.0, 0.6),
        "vcadCapActive": flag("vcadCapActive"),
        "bisRemoteRuleActive": flag("bisRemoteRuleActive"),
        "bisSevereCutoff": flag("bisSevereCutoff"),
        "bypassEnabled": flag("bypassEnabled"),
        "dualUseShockMode": flag("dualUseShockMode"),
        "reinvestmentRate": num("reinvestmentRate", 0.0, 0.35),
    }


def build_actor_configs(controls: Dict[str, Any]) -> Dict[str, Dict[str, Any]]:
    us_raw = PARAMS["actors"]["US"]
    cn_raw = PARAMS["actors"]["CN"]
    sc_us = PARAMS["stateCommandFactors"]["US"]
    sc_cn = PARAMS["stateCommandFactors"]["CN"]
    g = PARAMS["globals"]

    is_company = controls["computeLayer"] == "company_used"
    is_state_cmd = controls["computeLayer"] == "state_command"

    cn_total_comp = cn_raw["installedStartB300e"] + cn_raw["remoteCloudStartB300e"]
    bis_target_total_frac = (
        g["bisSevereAtRiskShare"] if controls["bisSevereCutoff"] else g["bisDefaultAtRiskShare"]
    )
    cn_remote_cutoff_drop = (
        clamp(
            (bis_target_total_frac * cn_total_comp) / cn_raw["remoteCloudStartB300e"], 0.0, 1.0
        )
        if (controls["bisRemoteRuleActive"] and is_company and cn_raw["remoteCloudStartB300e"] > 0)
        else 0.0
    )

    eq = controls["equalStartingPriors"]
    use_asym = (not eq) and controls["asymmetricOpeningLevels"]
    eq_supply = {
        d: math.sqrt(us_raw["supplyDepth"][d] * cn_raw["supplyDepth"][d]) for d in DOMAINS
    }
    eq_inv = {
        d: math.sqrt(us_raw["annualInvestment"][d] * cn_raw["annualInvestment"][d]) for d in DOMAINS
    }
    eq_integ = {
        d: math.sqrt(us_raw["openingIntegration"][d] * cn_raw["openingIntegration"][d])
        for d in DOMAINS
    }
    eq_stock = {d: 100.0 for d in DOMAINS}
    eq_ind_growth = 0.5 * (us_raw["industrialGrowthRate"] + cn_raw["industrialGrowthRate"])
    eq_permit = math.sqrt(us_raw["permitSpeed"] * cn_raw["permitSpeed"])
    eq_power_ratio = math.sqrt(us_raw["powerStartRatio"] * cn_raw["powerStartRatio"])

    us_power_ratio = eq_power_ratio if eq else us_raw["powerStartRatio"]
    cn_power_ratio = eq_power_ratio if eq else cn_raw["powerStartRatio"]

    us_inv = dict(eq_inv) if eq else dict(us_raw["annualInvestment"])
    us_inv["energy_grid"] *= 1.0 + 0.45 * controls["usGridReform"]
    cn_inv = {
        d: (
            eq_inv[d]
            if eq
            else (
                cn_raw["annualInvestment"][d] * (cn_raw["openingStock"][d] / 100.0)
                if use_asym
                else cn_raw["annualInvestment"][d]
            )
        )
        for d in DOMAINS
    }

    return {
        "US": {
            "name": us_raw["name"],
            "short": "US",
            "installedStartB300e": float(us_raw["installedStartB300e"]),
            "remoteCloudStartB300e": float(us_raw["remoteCloudStartB300e"]) if is_company else 0.0,
            "openingPowerB300e": float(us_raw["installedStartB300e"]) * us_power_ratio,
            "chipGrowthRate": float(us_raw["chipGrowthRate"]),
            "utilizationStart": float(sc_us["utilizationReady"] if is_state_cmd else us_raw["utilizationStart"]),
            "utilizationCeiling": float(
                max(sc_us["utilizationReady"], us_raw["utilizationCeiling"])
                if is_state_cmd
                else us_raw["utilizationCeiling"]
            ),
            "utilizationGainRate": float(us_raw["utilizationGainRate"]),
            "stackEfficiency": float(sc_us["workloadStackFactor"] if is_state_cmd else us_raw["stackEfficiency"]),
            "mobilizationFactor": float(
                sc_us["legalReach"] * sc_us["contractualRetask30d"] if is_state_cmd else 1.0
            ),
            "humanRdLabor": float(us_raw["humanRdLabor"]),
            "industrialGrowthRate": float(eq_ind_growth if eq else us_raw["industrialGrowthRate"]),
            "supplyDepth": dict(eq_supply) if eq else dict(us_raw["supplyDepth"]),
            "permitSpeed": float((eq_permit if eq else us_raw["permitSpeed"]) + controls["usGridReform"] * 0.55),
            "backlashDrag": float(controls["usBacklashFriction"]),
            "remoteCutoffDrop": 0.0,
            "foreignChipDependence": float(us_raw["foreignChipDependence"]),
            "foreignCloudDependence": float(us_raw["foreignCloudDependence"]),
            "foreignMaterialDependence": float(us_raw["foreignMaterialDependence"]),
            "openingStock": dict(eq_stock),
            "openingIntegration": dict(eq_integ) if eq else dict(us_raw["openingIntegration"]),
            "annualInvestment": us_inv,
            "baseAllocation": normalize_allocation(
                controls["usRdShare"],
                controls["usScienceShare"],
                controls["usIndustrialShare"],
                controls["usCyberShare"],
                None,
            ),
            "rdCapFrom2027": 0.2 if controls["vcadCapActive"] else None,
        },
        "CN": {
            "name": cn_raw["name"],
            "short": "CN",
            "installedStartB300e": float(cn_raw["installedStartB300e"]),
            "remoteCloudStartB300e": float(cn_raw["remoteCloudStartB300e"]) if is_company else 0.0,
            "openingPowerB300e": float(cn_raw["installedStartB300e"]) * cn_power_ratio,
            "chipGrowthRate": float(controls["cnDomesticChipRate"]),
            "utilizationStart": float(sc_cn["utilizationReady"] if is_state_cmd else cn_raw["utilizationStart"]),
            "utilizationCeiling": float(
                max(sc_cn["utilizationReady"], cn_raw["utilizationCeiling"])
                if is_state_cmd
                else cn_raw["utilizationCeiling"]
            ),
            "utilizationGainRate": float(
                cn_raw["utilizationGainRate"] + controls["cnUtilizationCatchup"] * 0.18
            ),
            "stackEfficiency": float(
                sc_cn["workloadStackFactor"]
                if is_state_cmd
                else cn_raw["stackEfficiency"] + controls["cnUtilizationCatchup"] * 0.14
            ),
            "mobilizationFactor": float(
                sc_cn["legalReach"] * sc_cn["contractualRetask30d"] if is_state_cmd else 1.0
            ),
            "humanRdLabor": float(us_raw["humanRdLabor"] if eq else cn_raw["humanRdLabor"]),
            "industrialGrowthRate": float(eq_ind_growth if eq else cn_raw["industrialGrowthRate"]),
            "supplyDepth": dict(eq_supply) if eq else dict(cn_raw["supplyDepth"]),
            "permitSpeed": float(eq_permit if eq else cn_raw["permitSpeed"]),
            "backlashDrag": float(controls["usBacklashFriction"] if eq else 0.05),
            "remoteCutoffDrop": float(cn_remote_cutoff_drop),
            "foreignChipDependence": float(cn_raw["foreignChipDependence"]),
            "foreignCloudDependence": float(cn_raw["foreignCloudDependence"]),
            "foreignMaterialDependence": float(cn_raw["foreignMaterialDependence"]),
            "openingStock": dict(cn_raw["openingStock"]) if use_asym else dict(eq_stock),
            "openingIntegration": dict(eq_integ) if eq else dict(cn_raw["openingIntegration"]),
            "annualInvestment": cn_inv,
            "baseAllocation": normalize_allocation(
                controls["cnRdShare"],
                controls["cnScienceShare"],
                controls["cnIndustrialShare"],
                controls["cnCyberShare"],
                None,
            ),
            "rdCapFrom2027": None,
        },
    }


def compute_stage_timings(
    domain_id: str,
    cognitive: float,
    accessible_cap: float,
    permit_speed: float,
    backlash_drag: float,
    controls: Dict[str, Any],
    qualified_bypass: bool,
) -> List[Dict[str, Any]]:
    d = PARAMS["domains"][domain_id]
    relax = 1.0 - controls["floorRelaxation"] * (
        1.0 - math.exp(-0.14 * max(0.0, accessible_cap - 1.0))
    ) * 0.4
    eff_permit = max(0.35, permit_speed * (1.0 - 0.35 * backlash_drag))

    out = []
    for s in d["stages"]:
        locked = bool(s["clockLocked"])
        bypass_mult = (
            PARAMS["globals"]["bypassFloorFactor"]
            if (qualified_bypass and s["bypassEligible"] and not locked)
            else 1.0
        )
        floor = float(s["floor"]) if locked else float(s["floor"]) * relax * bypass_mult
        var_part = max(0.0, float(s["years"]) - floor)
        permit_div = eff_permit if s["permitSensitive"] else 1.0
        ai_div = 1.0 + float(s["aiShare"]) * max(0.0, cognitive - 1.0) * 0.52
        years = floor + var_part / ai_div / permit_div
        out.append(
            {
                "key": s["key"],
                "label": s["label"],
                "baselineYears": float(s["years"]),
                "years": years,
                "floor": floor,
                "savedYears": float(s["years"]) - years,
                "clockLocked": locked,
            }
        )
    return out


def _run_core(
    controls: Dict[str, Any],
    actor_configs: Dict[str, Dict[str, Any]],
    frozen_frontier: bool,
    fixed_opening_inf: Optional[Dict[str, Dict[str, float]]] = None,
    overrides: Optional[Dict[str, float]] = None,
) -> Dict[str, Any]:
    dt = float(PARAMS["dt"])
    start_year = float(PARAMS["startYear"])
    end_year = float(PARAMS["endYear"])
    total_steps = int(round((end_year - start_year) / dt))
    g = dict(PARAMS["globals"])
    if overrides:
        for k, v in overrides.items():
            if v is not None:
                g[k] = float(v)
    lag_steps = int(math.floor(controls["diffusionLagMonths"] / 3.0 + 0.5))

    stock = {a: dict(actor_configs[a]["openingStock"]) for a in ACTORS}
    pipeline: Dict[str, Dict[str, float]] = {"US": {}, "CN": {}}
    cohorts: Dict[str, Dict[str, List[float]]] = {"US": {}, "CN": {}}

    for actor in ACTORS:
        a = actor_configs[actor]
        for d_id in DOMAINS:
            d = PARAMS["domains"][d_id]
            open_stages = compute_stage_timings(
                d_id, 1.0, 1.0, a["permitSpeed"], a["backlashDrag"], controls, False
            )
            open_dur = sum(s["years"] for s in open_stages)
            steady_flow = a["openingStock"][d_id] * float(d["depreciation"])
            wait_q = max(1, int(math.ceil(open_dur / dt)))
            ring = [0.0] * (total_steps + 120)
            exact_wip = 0.0
            for q in range(wait_q):
                ring[q] = steady_flow * dt
                exact_wip += ring[q]
            cohorts[actor][d_id] = ring
            pipeline[actor][d_id] = (
                exact_wip if controls["deliveryMode"] == "cohort_queue" else steady_flow * open_dur
            )

    log_algo = {"US": 0.0, "CN": 0.0}
    own_cap_history: Dict[str, List[float]] = {"US": [], "CN": []}
    science_cum = {"US": 0.0, "CN": 0.0}
    discovery_year: Dict[str, Optional[float]] = {"US": None, "CN": None}
    reinvest_cum = {"US": 0.0, "CN": 0.0}
    initial_velocity: Dict[str, Dict[str, float]] = {"US": {}, "CN": {}}
    opening_inf_factor: Dict[str, Dict[str, float]] = {"US": {}, "CN": {}}
    prev_domain_ratio: Dict[str, float] = {}
    milestones: Dict[str, Dict[str, Optional[float]]] = {
        "US": {"cap4x": None, "cap12x": None, "capHitYear": None},
        "CN": {"cap4x": None, "cap12x": None, "capHitYear": None},
    }

    snapshots: List[Dict[str, Any]] = []

    for step in range(total_steps + 1):
        year = start_year + step * dt
        x = year - start_year

        current_own_cap = {
            "US": 1.0 if frozen_frontier else math.exp(log_algo["US"]),
            "CN": 1.0 if frozen_frontier else math.exp(log_algo["CN"]),
        }
        own_cap_history["US"].append(current_own_cap["US"])
        own_cap_history["CN"].append(current_own_cap["CN"])

        for actor in ACTORS:
            cap = current_own_cap[actor]
            prev = own_cap_history[actor][step - 1] if step > 0 else cap
            if milestones[actor]["cap4x"] is None and cap >= 4.0:
                frac = (4.0 - prev) / (cap - prev) if cap > prev else 0.0
                milestones[actor]["cap4x"] = year if step == 0 else year - dt + frac * dt
            if milestones[actor]["cap12x"] is None and cap >= 12.0:
                frac = (12.0 - prev) / (cap - prev) if cap > prev else 0.0
                milestones[actor]["cap12x"] = year if step == 0 else year - dt + frac * dt
            if milestones[actor]["capHitYear"] is None and cap >= g["frontierCap"] - 1e-6:
                milestones[actor]["capHitYear"] = year

        actor_snaps: Dict[str, Any] = {}
        rd_effort_flow = {"US": 0.0, "CN": 0.0}

        for actor in ACTORS:
            other = "CN" if actor == "US" else "US"
            a = actor_configs[actor]
            base_alloc = a["baseAllocation"]

            if a["rdCapFrom2027"] is not None and year >= 2027.0:
                active_alloc = normalize_allocation(
                    base_alloc["capabilities_rd"],
                    base_alloc["science_rd"],
                    base_alloc["industrial_inference"],
                    base_alloc["strategic_cyber"],
                    a["rdCapFrom2027"],
                )
            else:
                active_alloc = base_alloc

            soft_gain = max(0.0, stock[actor]["software_cyber"] / a["openingStock"]["software_cyber"] - 1.0)
            ind_gain = max(0.0, stock[actor]["industrial_defense"] / a["openingStock"]["industrial_defense"] - 1.0)
            grid_ratio = max(0.2, stock[actor]["energy_grid"] / a["openingStock"]["energy_grid"])
            grid_gain = max(0.0, grid_ratio - 1.0)

            reinvest_mult = 1.0 if frozen_frontier else 1.0 + reinvest_cum[actor]
            dom_chip = a["installedStartB300e"] * math.exp(a["chipGrowthRate"] * x) * reinvest_mult

            power_cap = (
                a["openingPowerB300e"]
                * (grid_ratio ** g["powerGridExponent"])
                * math.exp(g["flopsPerWattGainPerYear"] * x)
            )
            energized_dom = min(dom_chip, power_cap)
            idle_chip = max(0.0, dom_chip - energized_dom)

            remote_drop = a["remoteCutoffDrop"] if year >= 2027.0 else 0.0
            remote_cloud = (
                a["remoteCloudStartB300e"]
                * math.exp(a["chipGrowthRate"] * 0.5 * x)
                * (1.0 - remote_drop)
            )
            energized = energized_dom + remote_cloud

            utilization = a["utilizationCeiling"] - (
                a["utilizationCeiling"] - a["utilizationStart"]
            ) * math.exp(-a["utilizationGainRate"] * x)
            usable = (
                energized
                * utilization
                * a["stackEfficiency"]
                * a["mobilizationFactor"]
                * (1.0 + g["softUsableBonusCoeff"] * math.log1p(soft_gain))
            )

            lag_idx = max(0, step - lag_steps)
            rival_lagged = own_cap_history[other][lag_idx]
            spillover_cap = 1.0 + max(0.0, rival_lagged - 1.0) * controls["spilloverShare"]
            accessible_raw = 1.0 if frozen_frontier else max(current_own_cap[actor], spillover_cap)

            rd_b300e = usable * active_alloc["capabilities_rd"]
            safety_b300e = usable * active_alloc["safety_assurance"]
            if rd_b300e <= 1e-12 or frozen_frontier:
                rd_effort_flow[actor] = 0.0
            else:
                rd_norm = rd_b300e / g["rdRefB300e"]
                lab_cap = max(
                    current_own_cap[actor],
                    1.0
                    + max(0.0, rival_lagged - 1.0)
                    * controls["spilloverShare"]
                    * g["rdForeignToolWeight"],
                )
                raw_speedup = (
                    1.0
                    + controls["aiRdFeedback"]
                    * max(0.0, (lab_cap ** g["rdToolCapabilityExponent"]) - 1.0)
                )
                v = clamp(controls["verificationShareV"], 0.0, 0.95)
                rd_labor = a["humanRdLabor"] / (v + (1.0 - v) / max(1.0, raw_speedup))
                alpha_rd = controls["rdComputeShareAlpha"]
                rd_effort_flow[actor] = (rd_norm ** alpha_rd) * (rd_labor ** (1.0 - alpha_rd))

            safety_buffer = clamp(active_alloc["safety_assurance"] * 3.5, 0.0, 0.72)
            shock_penalty = (
                max(0.02, 0.14 * (1.0 - safety_buffer))
                if (not frozen_frontier and controls["dualUseShockMode"])
                else 0.0
            )
            accessible_cap = (
                1.0 if frozen_frontier else max(1.0, accessible_raw * (1.0 - shock_penalty))
            )

            disc = None if frozen_frontier else discovery_year[actor]
            qual = None if disc is None else disc + g["bypassQualLagYears"]
            qualified_bypass = (
                (not frozen_frontier) and controls["bypassEnabled"] and qual is not None and year >= qual
            )
            bypass_state = (
                "off"
                if not controls["bypassEnabled"]
                else ("research" if disc is None else ("qualifying" if not qualified_bypass else "qualified"))
            )

            domains_out: Dict[str, Any] = {}
            for d_id in DOMAINS:
                d = PARAMS["domains"][d_id]
                split = PARAMS["domainBucketShare"][d_id]
                dom_compute = usable * active_alloc[split["bucket"]] * float(split["share"])

                raw_inf = (
                    max(g["domainComputeFloorRatio"], dom_compute / g["domainComputeRefB300e"])
                    ** g["inferenceScaleExponent"]
                )
                if step == 0:
                    opening_inf_factor[actor][d_id] = raw_inf
                inf_factor = (
                    (fixed_opening_inf[actor][d_id] if fixed_opening_inf else opening_inf_factor[actor][d_id])
                    if frozen_frontier
                    else raw_inf
                )

                open_i = a["openingIntegration"][d_id]
                integ = d["integrationCeiling"] / (
                    1.0 + (d["integrationCeiling"] / open_i - 1.0) * math.exp(-d["integrationGrowth"] * x)
                )
                cognitive = (accessible_cap ** d["beta"]) * inf_factor * (integ / d["integrationRef"])

                mat_mod = (
                    1.18 if (d_id in ("industrial_defense", "science_materials") and qualified_bypass) else 1.0
                )
                physical = (
                    math.exp(a["industrialGrowthRate"] * x)
                    * a["supplyDepth"][d_id]
                    * mat_mod
                    * (1.0 + 0.14 * math.log1p(ind_gain))
                    * (1.0 + 0.1 * math.log1p(grid_gain))
                )

                if controls["substitutabilityRegime"] == "broad_automation":
                    sigma_used = clamp(
                        1.0 + d["sigma"] * g["broadAutomationSigmaSlope"] * controls["sigmaScale"],
                        g["broadAutomationSigmaFloor"],
                        g["broadAutomationSigmaCap"],
                    )
                else:
                    sigma_used = clamp(
                        d["sigma"] * controls["sigmaScale"],
                        g["weakLinkSigmaMin"],
                        g["weakLinkSigmaMax"],
                    )

                vel = ces_velocity(cognitive, physical, d["alpha"], sigma_used)
                if step == 0:
                    initial_velocity[actor][d_id] = vel
                speedup = vel / max(1e-9, initial_velocity[actor][d_id])

                stages = compute_stage_timings(
                    d_id,
                    cognitive,
                    accessible_cap,
                    a["permitSpeed"],
                    a["backlashDrag"],
                    controls,
                    qualified_bypass,
                )
                total_years = sum(s["years"] for s in stages)
                longest_stage = stages[0]["label"]
                longest_val = stages[0]["years"]
                for st in stages[1:]:
                    if st["years"] > longest_val:
                        longest_val = st["years"]
                        longest_stage = st["label"]

                starts = a["annualInvestment"][d_id] * (vel ** g["startsVelocityExponent"])
                completions = (
                    cohorts[actor][d_id][step] / dt
                    if controls["deliveryMode"] == "cohort_queue"
                    else pipeline[actor][d_id] / max(dt, total_years)
                )

                chip_pen = a["foreignChipDependence"] * (0.34 if d_id == "software_cyber" else 0.16)
                cloud_pen = a["foreignCloudDependence"] * 0.42
                mat_pen = (
                    a["foreignMaterialDependence"] * (0.18 if qualified_bypass else 0.34)
                    if d_id in ("industrial_defense", "science_materials")
                    else 0.0
                )
                retained_frac = clamp(1.0 - chip_pen - cloud_pen - mat_pen, 0.28, 1.0)
                cutoff_haircut = stock[actor][d_id] * retained_frac

                domains_out[d_id] = {
                    "capacity": stock[actor][d_id],
                    "pipeline": pipeline[actor][d_id],
                    "starts": starts,
                    "completions": completions,
                    "velocity": vel,
                    "speedup": speedup,
                    "cognitive": cognitive,
                    "physical": physical,
                    "integration": integ,
                    "sigmaUsed": sigma_used,
                    "totalYears": total_years,
                    "stages": stages,
                    "longestStage": longest_stage,
                    "cutoffHaircut": cutoff_haircut,
                    "domainComputeB300e": dom_compute,
                    "deltaY": 0.0,
                    "logRatioShiftPerYr": 0.0,
                }

            actor_snaps[actor] = {
                "domChipB300e": dom_chip,
                "remoteCloudB300e": remote_cloud,
                "powerCapB300e": power_cap,
                "energizedDomB300e": energized_dom,
                "idleChipB300e": idle_chip,
                "energizedB300e": energized,
                "usableB300e": usable,
                "rdB300e": rd_b300e,
                "safetyB300e": safety_b300e,
                "utilization": utilization,
                "allocation": active_alloc,
                "ownCapability": current_own_cap[actor],
                "accessibleCapability": accessible_cap,
                "bypassState": bypass_state,
                "bypassDiscoveryYear": disc,
                "bypassQualYear": qual,
                "aiVelocityGainPct": 0.0,
                "domains": domains_out,
            }

        for d_id in DOMAINS:
            ratio = actor_snaps["US"]["domains"][d_id]["capacity"] / max(
                1e-9, actor_snaps["CN"]["domains"][d_id]["capacity"]
            )
            shift = (
                0.0
                if step == 0
                else (math.log(ratio) - math.log(max(1e-9, prev_domain_ratio[d_id]))) / dt
            )
            prev_domain_ratio[d_id] = ratio
            actor_snaps["US"]["domains"][d_id]["logRatioShiftPerYr"] = shift
            actor_snaps["CN"]["domains"][d_id]["logRatioShiftPerYr"] = -shift

        snapshots.append({"step": step, "year": year, "actors": actor_snaps})
        if step == total_steps:
            break

        for actor in ACTORS:
            a = actor_configs[actor]
            snap = actor_snaps[actor]

            if not frozen_frontier and rd_effort_flow[actor] > 0.0:
                d_log = (
                    g["baseAlgoGrowthPerYear"]
                    * (rd_effort_flow[actor] ** (1.0 - g["ideasReturnsPhi"]))
                    * dt
                )
                log_algo[actor] = min(math.log(g["frontierCap"]), log_algo[actor] + d_log)

            if not frozen_frontier and controls["reinvestmentRate"] > 0.0:
                avg_log_sp = 0.0
                for d_id in DOMAINS:
                    avg_log_sp += PARAMS["domains"][d_id]["velocityWeight"] * max(
                        0.0, math.log(max(1.0, snap["domains"][d_id]["speedup"]))
                    )
                reinvest_cum[actor] = min(
                    1.4, reinvest_cum[actor] + controls["reinvestmentRate"] * avg_log_sp * 0.22 * dt
                )

            for d_id in DOMAINS:
                d = PARAMS["domains"][d_id]
                ds = snap["domains"][d_id]
                add_amt = ds["starts"] * dt
                dep_amt = float(d["depreciation"]) * stock[actor][d_id] * dt

                if controls["deliveryMode"] == "cohort_queue":
                    wait_q = max(1, int(math.ceil(ds["totalYears"] / dt)))
                    rel_idx = step + wait_q
                    if rel_idx < len(cohorts[actor][d_id]):
                        cohorts[actor][d_id][rel_idx] += add_amt
                    comp_amt = cohorts[actor][d_id][step]
                    pipeline[actor][d_id] = max(0.0, pipeline[actor][d_id] + add_amt - comp_amt)
                    stock[actor][d_id] = max(1.0, stock[actor][d_id] + comp_amt - dep_amt)
                else:
                    comp_amt = ds["completions"] * dt
                    pipeline[actor][d_id] = max(0.0, pipeline[actor][d_id] + add_amt - comp_amt)
                    stock[actor][d_id] = max(1.0, stock[actor][d_id] + comp_amt - dep_amt)

            if not frozen_frontier and controls["bypassEnabled"]:
                sci_step = (
                    snap["domains"]["science_materials"]["cognitive"]
                    * max(0.25, snap["allocation"]["science_rd"] / 0.12)
                    * dt
                )
                science_cum[actor] += sci_step
                if discovery_year[actor] is None and science_cum[actor] >= g["bypassThresholdYears"]:
                    discovery_year[actor] = year + dt

    return {
        "snapshots": snapshots,
        "milestones": milestones,
        "openingInfFactor": opening_inf_factor,
    }


def compute_catch_up_at_year(
    snapshots: List[Dict[str, Any]], domain: str, ref_year: float
) -> Dict[str, Any]:
    idx = -1
    for i, s in enumerate(snapshots):
        if abs(s["year"] - ref_year) < 0.01:
            idx = i
            break
    if idx < 0:
        return {"leader": "TIE", "quarters": 0}
    s = snapshots[idx]
    us_val = s["actors"]["US"]["domains"][domain]["capacity"]
    cn_val = s["actors"]["CN"]["domains"][domain]["capacity"]
    if abs(us_val - cn_val) < 0.05:
        return {"leader": "TIE", "quarters": 0}
    if us_val > cn_val:
        for k in range(idx + 1, len(snapshots)):
            if snapshots[k]["actors"]["CN"]["domains"][domain]["capacity"] >= us_val:
                return {"leader": "US", "quarters": k - idx}
        return {"leader": "US", "quarters": None}
    for k in range(idx + 1, len(snapshots)):
        if snapshots[k]["actors"]["US"]["domains"][domain]["capacity"] >= cn_val:
            return {"leader": "CN", "quarters": k - idx}
    return {"leader": "CN", "quarters": None}


def simulate_v2(
    raw_controls: Optional[Dict[str, Any]] = None,
    custom_actors: Optional[Dict[str, Dict[str, Any]]] = None,
    preset_id: Optional[str] = None,
    overrides: Optional[Dict[str, float]] = None,
) -> Dict[str, Any]:
    controls = sanitize_controls(raw_controls)
    actors = copy.deepcopy(custom_actors) if custom_actors is not None else build_actor_configs(controls)
    active = _run_core(controls, actors, False, None, overrides)
    frozen = _run_core(controls, actors, True, active["openingInfFactor"], overrides)

    for i in range(len(active["snapshots"])):
        for actor in ACTORS:
            weighted_log_vel_diff = 0.0
            for d_id in DOMAINS:
                a_dom = active["snapshots"][i]["actors"][actor]["domains"][d_id]
                f_dom = frozen["snapshots"][i]["actors"][actor]["domains"][d_id]
                a_dom["deltaY"] = a_dom["capacity"] - f_dom["capacity"]
                weighted_log_vel_diff += PARAMS["domains"][d_id]["velocityWeight"] * math.log(
                    max(1e-9, a_dom["velocity"]) / max(1e-9, f_dom["velocity"])
                )
            active["snapshots"][i]["actors"][actor]["aiVelocityGainPct"] = (
                math.expm1(weighted_log_vel_diff) * 100.0
            )

    crossovers: Dict[str, Optional[float]] = {}
    catch_up_2035: Dict[str, Dict[str, Any]] = {}
    for d_id in DOMAINS:
        cross = None
        for i in range(1, len(active["snapshots"])):
            prev_diff = (
                active["snapshots"][i - 1]["actors"]["CN"]["domains"][d_id]["capacity"]
                - active["snapshots"][i - 1]["actors"]["US"]["domains"][d_id]["capacity"]
            )
            curr_diff = (
                active["snapshots"][i]["actors"]["CN"]["domains"][d_id]["capacity"]
                - active["snapshots"][i]["actors"]["US"]["domains"][d_id]["capacity"]
            )
            if (prev_diff < 0.0 and curr_diff >= 0.0) or (prev_diff > 0.0 and curr_diff <= 0.0):
                cross = active["snapshots"][i]["year"]
                break
        crossovers[d_id] = cross
        catch_up_2035[d_id] = compute_catch_up_at_year(active["snapshots"], d_id, 2035.0)

    return {
        "version": PARAMS["version"],
        "presetId": preset_id,
        "controls": controls,
        "snapshots": active["snapshots"],
        "crossovers": crossovers,
        "milestones": active["milestones"],
        "catchUp2035": catch_up_2035,
    }


def main() -> None:
    if "--batch-stdin" in sys.argv:
        cases = json.loads(sys.stdin.read())
        out = [
            simulate_v2(
                c.get("controls"),
                c.get("customActors"),
                c.get("presetId"),
                c.get("overrides"),
            )
            for c in cases
        ]
        print(json.dumps(out))
        return

    if "--stdin" in sys.argv:
        payload = json.loads(sys.stdin.read())
        print(
            json.dumps(
                simulate_v2(
                    payload.get("controls"),
                    payload.get("customActors"),
                    payload.get("presetId"),
                    payload.get("overrides"),
                )
            )
        )
        return

    print(json.dumps(simulate_v2(BASELINE_CONTROLS, preset_id="baseline-dec-2026")))


if __name__ == "__main__":
    main()
