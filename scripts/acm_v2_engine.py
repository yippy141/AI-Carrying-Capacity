#!/usr/bin/env python3
"""Independent Python mirror of lib/acm-v2/engine.ts for exact numerical parity."""

from __future__ import annotations

import copy
import json
import math
import sys
from pathlib import Path
from typing import Any

ROOT = Path(__file__).resolve().parents[1]
PARAMS_PATH = ROOT / "lib" / "acm-v2" / "parameters.json"
PARAMS: dict[str, Any] = json.loads(PARAMS_PATH.read_text(encoding="utf-8"))

ACTORS = ("US", "CN")
DOMAINS = (
    "software_cyber",
    "industrial_defense",
    "energy_grid",
    "science_materials",
    "biomed_health",
)
COMPUTE_LAYERS = ("allied_mfg", "installed", "company_used", "state_command")
RIVAL_MODELS = ("bottleneck_ces", "broad_automation", "cohort_queue")
BASELINE_CONTROLS: dict[str, Any] = copy.deepcopy(PARAMS["presets"][0]["controls"])


def clamp(v: float, lo: float, hi: float) -> float:
    return max(lo, min(hi, v))


def normalize_allocation(
    rd: float,
    science: float,
    industrial: float,
    cyber: float,
    rd_cap: float | None = None,
) -> dict[str, float]:
    c_rd = max(0.02, float(rd))
    c_sci = max(0.02, float(science))
    c_ind = max(0.02, float(industrial))
    c_cyb = max(0.02, float(cyber))

    min_safety = 0.04
    active_sum = c_rd + c_sci + c_ind + c_cyb
    if active_sum > 1.0 - min_safety:
        scale = (1.0 - min_safety) / active_sum
        c_rd *= scale
        c_sci *= scale
        c_ind *= scale
        c_cyb *= scale

    c_safe = 1.0 - (c_rd + c_sci + c_ind + c_cyb)

    if rd_cap is not None and c_rd > rd_cap:
        displaced = c_rd - rd_cap
        c_rd = rd_cap
        c_ind += displaced * 0.45
        c_sci += displaced * 0.3
        c_safe += displaced * 0.25

    total = c_rd + c_sci + c_ind + c_cyb + c_safe
    return {
        "capabilities_rd": c_rd / total,
        "science_rd": c_sci / total,
        "industrial_inference": c_ind / total,
        "strategic_cyber": c_cyb / total,
        "safety_idle": c_safe / total,
    }


def ces_velocity(cognitive: float, physical: float, alpha: float, sigma: float) -> float:
    c = max(1e-6, cognitive)
    p = max(1e-6, physical)
    if abs(sigma - 1.0) < 0.02:
        return (c ** alpha) * (p ** (1.0 - alpha))
    rho = (sigma - 1.0) / sigma
    inner = alpha * (c ** rho) + (1.0 - alpha) * (p ** rho)
    return max(1e-12, inner) ** (1.0 / rho)


def js_round(x: float) -> int:
    """Match JavaScript Math.round half-towards-+infinity."""
    return math.floor(x + 0.5)


def build_actor_configs(controls: dict[str, Any]) -> dict[str, dict[str, Any]]:
    layer = PARAMS["computeLayers"][controls["computeLayer"]]
    us_raw = PARAMS["actors"]["US"]
    cn_raw = PARAMS["actors"]["CN"]

    cn_remote_drop = (
        (2.1 - 1.5) / 2.1
        if controls["bisRemoteRuleActive"] and controls["computeLayer"] == "company_used"
        else 0.0
    )

    return {
        "US": {
            "name": us_raw["name"],
            "short": us_raw["short"],
            "startB300e": float(layer["usValue"]),
            "chipGrowthRate": float(us_raw["chipGrowthRate"]),
            "powerGrowthRate": float(us_raw["powerGrowthRate"]) + controls["usGridReform"] * 0.14,
            "powerStartRatio": float(us_raw["powerStartRatio"]) + controls["usGridReform"] * 0.2,
            "utilizationStart": float(us_raw["utilizationStart"]),
            "utilizationCeiling": float(us_raw["utilizationCeiling"]),
            "utilizationGainRate": float(us_raw["utilizationGainRate"]),
            "stackEfficiency": float(us_raw["stackEfficiency"]),
            "humanRdLabor": float(us_raw["humanRdLabor"]),
            "industrialGrowthRate": float(us_raw["industrialGrowthRate"]),
            "supplyDepth": dict(us_raw["supplyDepth"]),
            "permitSpeed": float(us_raw["permitSpeed"]) + controls["usGridReform"] * 0.55,
            "backlashDrag": float(controls["usBacklashFriction"]),
            "remoteCutoffDrop": 0.0,
            "foreignChipDependence": float(us_raw["foreignChipDependence"]),
            "foreignCloudDependence": float(us_raw["foreignCloudDependence"]),
            "foreignMaterialDependence": float(us_raw["foreignMaterialDependence"]),
            "openingStock": dict(us_raw["openingStock"]),
            "openingIntegration": dict(us_raw["openingIntegration"]),
            "annualInvestment": dict(us_raw["annualInvestment"]),
            "allocation": normalize_allocation(
                controls["usRdShare"],
                controls["usScienceShare"],
                controls["usIndustrialShare"],
                controls["usCyberShare"],
                0.2 if controls["vcadCapActive"] else None,
            ),
            "rdCap": 0.2 if controls["vcadCapActive"] else None,
            "aiCapexGdpShare": float(us_raw["aiCapexGdpShare"]),
            "importShareOfCapex": float(us_raw["importShareOfCapex"]),
        },
        "CN": {
            "name": cn_raw["name"],
            "short": cn_raw["short"],
            "startB300e": float(layer["cnValue"]),
            "chipGrowthRate": float(controls["cnDomesticChipRate"]),
            "powerGrowthRate": float(cn_raw["powerGrowthRate"]),
            "powerStartRatio": float(cn_raw["powerStartRatio"]),
            "utilizationStart": float(cn_raw["utilizationStart"]),
            "utilizationCeiling": float(cn_raw["utilizationCeiling"]),
            "utilizationGainRate": float(cn_raw["utilizationGainRate"])
            + controls["cnUtilizationCatchup"] * 0.18,
            "stackEfficiency": float(cn_raw["stackEfficiency"])
            + controls["cnUtilizationCatchup"] * 0.14,
            "humanRdLabor": float(cn_raw["humanRdLabor"]),
            "industrialGrowthRate": float(cn_raw["industrialGrowthRate"]),
            "supplyDepth": dict(cn_raw["supplyDepth"]),
            "permitSpeed": float(cn_raw["permitSpeed"]),
            "backlashDrag": float(cn_raw["backlashDrag"]),
            "remoteCutoffDrop": cn_remote_drop,
            "foreignChipDependence": float(cn_raw["foreignChipDependence"]),
            "foreignCloudDependence": float(cn_raw["foreignCloudDependence"]),
            "foreignMaterialDependence": float(cn_raw["foreignMaterialDependence"]),
            "openingStock": dict(cn_raw["openingStock"]),
            "openingIntegration": dict(cn_raw["openingIntegration"]),
            "annualInvestment": dict(cn_raw["annualInvestment"]),
            "allocation": normalize_allocation(
                controls["cnRdShare"],
                controls["cnScienceShare"],
                controls["cnIndustrialShare"],
                controls["cnCyberShare"],
                None,
            ),
            "rdCap": None,
            "aiCapexGdpShare": float(cn_raw["aiCapexGdpShare"]),
            "importShareOfCapex": float(cn_raw["importShareOfCapex"]),
        },
    }


def _compute_stages(
    domain_id: str,
    cognitive: float,
    accessible_cap: float,
    permit_speed: float,
    backlash_drag: float,
    controls: dict[str, Any],
    qualified_bypass: bool,
) -> list[dict[str, Any]]:
    d = PARAMS["domains"][domain_id]
    rival_scale = 0.55 if controls["rivalModel"] == "broad_automation" else 0.35
    relax = (
        1.0
        - controls["floorRelaxation"]
        * (1.0 - math.exp(-0.14 * max(0.0, accessible_cap - 1.0)))
        * rival_scale
    )
    effective_permit = max(0.35, permit_speed * (1.0 - 0.35 * backlash_drag))
    out = []
    for s in d["stages"]:
        bypass_mult = (
            PARAMS["globals"]["bypassFloorFactor"]
            if qualified_bypass and s["bypassEligible"]
            else 1.0
        )
        floor = s["floor"] * relax * bypass_mult
        var_part = max(0.0, s["years"] - floor)
        permit_div = effective_permit if s["permitSensitive"] else 1.0
        ai_div = 1.0 + s["aiShare"] * max(0.0, cognitive - 1.0) * 0.52
        years = floor + var_part / ai_div / permit_div
        out.append(
            {
                "key": s["key"],
                "label": s["label"],
                "baselineYears": s["years"],
                "years": years,
                "floor": floor,
                "savedYears": s["years"] - years,
            }
        )
    return out


def _run_core(
    controls: dict[str, Any],
    actor_configs: dict[str, dict[str, Any]],
    frozen_frontier: bool,
) -> dict[str, Any]:
    dt = float(PARAMS["dt"])
    total_steps = js_round((PARAMS["endYear"] - PARAMS["startYear"]) / dt)
    g = PARAMS["globals"]
    lag_steps = js_round(controls["diffusionLagMonths"] / 3.0)

    stock = {a: dict(actor_configs[a]["openingStock"]) for a in ACTORS}
    pipeline: dict[str, dict[str, float]] = {"US": {}, "CN": {}}
    cohorts: dict[str, dict[str, list[float]]] = {"US": {}, "CN": {}}

    for actor in ACTORS:
        a = actor_configs[actor]
        for d_id in DOMAINS:
            d = PARAMS["domains"][d_id]
            base_dur = sum(s["years"] for s in d["stages"])
            steady_flow = a["openingStock"][d_id] * d["depreciation"]
            pipeline[actor][d_id] = steady_flow * base_dur
            ring = [0.0] * (total_steps + 80)
            wait_q = max(1, js_round(base_dur / dt))
            for q in range(wait_q):
                ring[q] = steady_flow * dt
            cohorts[actor][d_id] = ring

    log_algo = {"US": 0.0, "CN": 0.0}
    own_hist: dict[str, list[float]] = {"US": [], "CN": []}
    sci_cum = {"US": 0.0, "CN": 0.0}
    disc_year: dict[str, float | None] = {"US": None, "CN": None}
    reinvest_cum = {"US": 0.0, "CN": 0.0}
    init_vel: dict[str, dict[str, float]] = {"US": {}, "CN": {}}
    milestones: dict[str, dict[str, float | None]] = {
        "US": {"cap4x": None, "cap12x": None},
        "CN": {"cap4x": None, "cap12x": None},
    }

    snapshots: list[dict[str, Any]] = []
    prev_coercive = 1.0

    for step in range(total_steps + 1):
        year = PARAMS["startYear"] + step * dt
        x = year - PARAMS["startYear"]
        cur_own = {
            a: (1.0 if frozen_frontier else math.exp(log_algo[a])) for a in ACTORS
        }
        own_hist["US"].append(cur_own["US"])
        own_hist["CN"].append(cur_own["CN"])

        for actor in ACTORS:
            cap = cur_own[actor]
            prev = own_hist[actor][step - 1] if step > 0 else cap
            if milestones[actor]["cap4x"] is None and cap >= 4.0:
                frac = (4.0 - prev) / (cap - prev) if cap > prev else 0.0
                milestones[actor]["cap4x"] = year if step == 0 else year - dt + frac * dt
            if milestones[actor]["cap12x"] is None and cap >= 12.0:
                frac = (12.0 - prev) / (cap - prev) if cap > prev else 0.0
                milestones[actor]["cap12x"] = year if step == 0 else year - dt + frac * dt

        actor_snaps: dict[str, Any] = {}
        rd_flow = {"US": 0.0, "CN": 0.0}

        for actor in ACTORS:
            other = "CN" if actor == "US" else "US"
            a = actor_configs[actor]
            alloc = a["allocation"]

            soft_gain = max(0.0, stock[actor]["software_cyber"] / a["openingStock"]["software_cyber"] - 1.0)
            ind_gain = max(0.0, stock[actor]["industrial_defense"] / a["openingStock"]["industrial_defense"] - 1.0)
            grid_gain = max(0.0, stock[actor]["energy_grid"] / a["openingStock"]["energy_grid"] - 1.0)

            remote_mult = 1.0 - a["remoteCutoffDrop"] if year >= 2027.25 else 1.0
            reinvest_mult = 1.0 + reinvest_cum[actor]

            chip_b300e = a["startB300e"] * math.exp(a["chipGrowthRate"] * x) * remote_mult * reinvest_mult
            eff_power_g = max(0.04, a["powerGrowthRate"] * (1.0 - 0.35 * a["backlashDrag"]))
            power_b300e = a["startB300e"] * a["powerStartRatio"] * (math.exp(eff_power_g * x) + 0.45 * grid_gain)

            energized = (
                chip_b300e
                if chip_b300e <= power_b300e
                else power_b300e * ((chip_b300e / max(1e-9, power_b300e)) ** 0.16)
            )
            util = a["utilizationCeiling"] - (a["utilizationCeiling"] - a["utilizationStart"]) * math.exp(
                -a["utilizationGainRate"] * x
            )
            usable = energized * util * a["stackEfficiency"] * (1.0 + 0.12 * math.log1p(soft_gain))

            rd_b300e = usable * alloc["capabilities_rd"]
            rd_norm = max(0.01, rd_b300e / 4.2)
            rival_fb = 1.32 if controls["rivalModel"] == "broad_automation" else 1.0
            rd_labor = a["humanRdLabor"] * (
                1.0 + controls["aiRdFeedback"] * rival_fb * max(0.0, (cur_own[actor] ** 0.48) - 1.0)
            )
            alpha_rd = controls["rdComputeShareAlpha"]
            rd_flow[actor] = (rd_norm ** alpha_rd) * (rd_labor ** (1.0 - alpha_rd))

            lag_idx = max(0, step - lag_steps)
            rival_lagged = own_hist[other][lag_idx]
            spill = 1.0 + max(0.0, rival_lagged - 1.0) * controls["spilloverShare"]
            acc_raw = 1.0 if frozen_frontier else max(cur_own[actor], spill)

            safety_buf = clamp(alloc["safety_idle"] * 3.0, 0.0, 0.72)
            shock_pen = (
                max(0.02, 0.15 * (1.0 - safety_buf))
                if controls["dualUseShockMode"]
                else max(0.0, 0.04 * (0.1 - alloc["safety_idle"]) * 4.0)
            )
            acc_cap = 1.0 if frozen_frontier else max(1.0, acc_raw * (1.0 - shock_pen))

            disc = disc_year[actor]
            qual = None if disc is None else disc + g["bypassQualLagYears"]
            qual_bypass = bool(controls["bypassEnabled"] and qual is not None and year >= qual)
            b_state = (
                "off"
                if not controls["bypassEnabled"]
                else "research"
                if disc is None
                else "qualifying"
                if not qual_bypass
                else "qualified"
            )

            domains_out: dict[str, Any] = {}
            w_vel_gain = 0.0

            for d_id in DOMAINS:
                d = PARAMS["domains"][d_id]
                dom_comp = usable * (
                    0.72 * alloc[d["allocationKey"]] + 0.28 * alloc[d["secondaryAllocationKey"]]
                )
                inf_fac = (
                    1.0
                    if frozen_frontier
                    else max(0.04, dom_comp / 3.5) ** g["inferenceScaleExponent"]
                )
                open_i = a["openingIntegration"][d_id]
                integ = d["integrationCeiling"] / (
                    1.0 + (d["integrationCeiling"] / open_i - 1.0) * math.exp(-d["integrationGrowth"] * x)
                )
                cog = (acc_cap ** d["beta"]) * inf_fac * (integ / d["integrationRef"])
                mat_mod = (
                    1.2
                    if d_id in ("industrial_defense", "science_materials") and qual_bypass
                    else 1.0
                )
                phys = (
                    math.exp(a["industrialGrowthRate"] * x)
                    * a["supplyDepth"][d_id]
                    * mat_mod
                    * (1.0 + 0.14 * math.log1p(ind_gain))
                    * (1.0 + 0.1 * math.log1p(grid_gain))
                )
                sig_raw = (
                    d["sigma"] * controls["sigmaScale"] * 1.28
                    if controls["rivalModel"] == "broad_automation"
                    else d["sigma"] * controls["sigmaScale"]
                )
                sig_used = (
                    clamp(sig_raw, 0.22, 1.38)
                    if controls["rivalModel"] == "broad_automation"
                    else clamp(sig_raw, 0.18, 0.94)
                )
                vel = ces_velocity(cog, phys, d["alpha"], sig_used)
                if step == 0:
                    init_vel[actor][d_id] = vel
                speedup = vel / max(1e-9, init_vel[actor][d_id])

                stages = _compute_stages(
                    d_id, cog, acc_cap, a["permitSpeed"], a["backlashDrag"], controls, qual_bypass
                )
                tot_yr = sum(s["years"] for s in stages)
                longest = max(stages, key=lambda s: s["years"])["label"]

                inv_boost = (
                    1.0 + 0.45 * reinvest_cum[actor]
                    if controls["rivalModel"] == "broad_automation"
                    else 1.0
                )
                starts = a["annualInvestment"][d_id] * inv_boost * (vel ** 0.72)
                comps = (
                    cohorts[actor][d_id][step] / dt
                    if controls["rivalModel"] == "cohort_queue"
                    else pipeline[actor][d_id] / max(dt, tot_yr)
                )

                chip_pen = a["foreignChipDependence"] * (0.34 if d_id == "software_cyber" else 0.16)
                cloud_pen = (
                    0.05 if year >= 2027.25 and a["remoteCutoffDrop"] > 0 else a["foreignCloudDependence"]
                ) * 0.42
                mat_pen = (
                    a["foreignMaterialDependence"] * (0.1 if qual_bypass else 0.34)
                    if d_id in ("industrial_defense", "science_materials")
                    else 0.04
                )
                retained = clamp(1.0 - chip_pen - cloud_pen - mat_pen, 0.28, 0.96)
                cutoff_floor = stock[actor][d_id] * retained

                w_vel_gain += d["gdpWeight"] * max(0.0, math.log(max(1.0, speedup)))

                domains_out[d_id] = {
                    "capacity": stock[actor][d_id],
                    "pipeline": pipeline[actor][d_id],
                    "starts": starts,
                    "completions": comps,
                    "velocity": vel,
                    "speedup": speedup,
                    "cognitive": cog,
                    "physical": phys,
                    "integration": integ,
                    "sigmaUsed": sig_used,
                    "totalYears": tot_yr,
                    "stages": stages,
                    "longestStage": longest,
                    "cutoffFloor": cutoff_floor,
                    "domainComputeB300e": dom_comp,
                    "deltaY": 0.0,
                }

            capex_scale = (usable / max(0.2, a["startB300e"])) ** 0.25
            gross_pp = a["aiCapexGdpShare"] * 100.0 * 0.84 * capex_scale
            imp_pp = gross_pp * a["importShareOfCapex"]
            net_pp = gross_pp - imp_pp
            tfp_pp = 0.0 if frozen_frontier else (w_vel_gain / max(1.0, x + 2.5)) * 3.4

            actor_snaps[actor] = {
                "chipStockB300e": chip_b300e,
                "powerCapB300e": power_b300e,
                "energizedB300e": energized,
                "usableB300e": usable,
                "utilization": util,
                "allocation": alloc,
                "ownCapability": cur_own[actor],
                "accessibleCapability": acc_cap,
                "bypassState": b_state,
                "bypassDiscoveryYear": disc,
                "bypassQualYear": qual,
                "grossCapexPp": gross_pp,
                "importOffsetPp": imp_pp,
                "netCapexPp": net_pp,
                "annualTfpPp": tfp_pp,
                "domains": domains_out,
            }

        p_us = sum(PARAMS["domains"][d]["coerciveWeight"] * actor_snaps["US"]["domains"][d]["capacity"] for d in DOMAINS)
        p_cn = sum(PARAMS["domains"][d]["coerciveWeight"] * actor_snaps["CN"]["domains"][d]["capacity"] for d in DOMAINS)
        coercive = p_us / max(1e-6, p_cn)
        powell = 0.0 if step == 0 else (math.log(coercive) - math.log(max(1e-6, prev_coercive))) / dt
        prev_coercive = coercive

        snapshots.append(
            {
                "step": step,
                "year": year,
                "actors": actor_snaps,
                "coerciveRatioUsCn": coercive,
                "powellShiftRatePerYr": powell,
            }
        )

        if step == total_steps:
            break

        for actor in ACTORS:
            a = actor_configs[actor]
            snap = actor_snaps[actor]
            if not frozen_frontier:
                flow = max(0.01, rd_flow[actor])
                d_log = g["baseAlgoGrowthPerYear"] * (flow ** (1.0 - g["ideasReturnsPhi"])) * dt
                log_algo[actor] = min(math.log(250.0), log_algo[actor] + d_log)
                if controls["rivalModel"] == "broad_automation":
                    reinvest_cum[actor] = min(
                        2.2,
                        reinvest_cum[actor]
                        + controls["reinvestmentRate"] * max(0.0, snap["annualTfpPp"] / 100.0) * 6.0 * dt,
                    )
                else:
                    reinvest_cum[actor] = min(
                        0.9,
                        reinvest_cum[actor]
                        + controls["reinvestmentRate"] * max(0.0, snap["annualTfpPp"] / 100.0) * 2.2 * dt,
                    )

            for d_id in DOMAINS:
                d = PARAMS["domains"][d_id]
                ds = snap["domains"][d_id]
                add_amt = ds["starts"] * dt
                dep_amt = d["depreciation"] * stock[actor][d_id] * dt
                if controls["rivalModel"] == "cohort_queue":
                    wait_q = max(1, js_round(ds["totalYears"] / dt))
                    rel = step + wait_q
                    if rel < len(cohorts[actor][d_id]):
                        cohorts[actor][d_id][rel] += add_amt
                    comp_amt = cohorts[actor][d_id][step]
                    pipeline[actor][d_id] = max(0.0, pipeline[actor][d_id] + add_amt - comp_amt)
                    stock[actor][d_id] = max(1.0, stock[actor][d_id] + comp_amt - dep_amt)
                else:
                    comp_amt = ds["completions"] * dt
                    pipeline[actor][d_id] = max(0.0, pipeline[actor][d_id] + add_amt - comp_amt)
                    stock[actor][d_id] = max(1.0, stock[actor][d_id] + comp_amt - dep_amt)

            sci_step = (
                snap["domains"]["science_materials"]["cognitive"]
                * max(0.25, a["allocation"]["science_rd"] / 0.12)
                * dt
            )
            sci_cum[actor] += sci_step
            if controls["bypassEnabled"] and disc_year[actor] is None and sci_cum[actor] >= g["bypassThresholdYears"]:
                disc_year[actor] = year + dt

    return {"snapshots": snapshots, "milestones": milestones}


def simulate_v2(
    controls: dict[str, Any] | None = None,
    custom_actors: dict[str, dict[str, Any]] | None = None,
) -> dict[str, Any]:
    ctrl = copy.deepcopy(BASELINE_CONTROLS)
    if controls:
        ctrl.update(controls)
    actors = custom_actors if custom_actors is not None else build_actor_configs(ctrl)
    active = _run_core(ctrl, actors, False)
    frozen = _run_core(ctrl, actors, True)
    for i, snap in enumerate(active["snapshots"]):
        for actor in ACTORS:
            for d_id in DOMAINS:
                snap["actors"][actor]["domains"][d_id]["deltaY"] = (
                    snap["actors"][actor]["domains"][d_id]["capacity"]
                    - frozen["snapshots"][i]["actors"][actor]["domains"][d_id]["capacity"]
                )
    return {
        "version": PARAMS["version"],
        "controls": ctrl,
        "snapshots": active["snapshots"],
        "milestones": active["milestones"],
    }


def main() -> None:
    if "--batch" in sys.argv:
        payload = json.loads(sys.stdin.read())
        out = [simulate_v2(item) for item in payload]
        sys.stdout.write(json.dumps(out))
        return
    res = simulate_v2()
    s35 = [s for s in res["snapshots"] if s["year"] == 2035][0]
    print(f"ACM v2 Python check ({res['version']}) — 2035 Q1:")
    for d in DOMAINS:
        us = s35["actors"]["US"]["domains"][d]
        cn = s35["actors"]["CN"]["domains"][d]
        print(f"  {d:20s} US={us['capacity']:7.2f} (dY={us['deltaY']:+6.2f}) | CN={cn['capacity']:7.2f} (dY={cn['deltaY']:+6.2f})")


if __name__ == "__main__":
    main()
