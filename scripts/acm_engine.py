#!/usr/bin/env python3
"""Independent stdlib ACM mirror. Reads controls or an exported run from stdin.

Supports a list of runs for parity tests. Inputs are never written to disk.
"""
import copy
import json
import math
import sys
from pathlib import Path

PARAMETERS = json.loads((Path(__file__).resolve().parents[1] / "lib/acm/parameters.json").read_text())
SECTORS = ("software_rd", "robotics_mfg", "grid_energy", "fusion_materials", "bio_health")
COUNTRIES = ("US", "CN")
BASELINE = dict(trajectory="baseline", diffusionLag=.75, usReform=0, chinaAdaptation=0,
                verification=False, bypass=False, softwareFeedback=True, bypassDelay=0, bypassFailure=False)


def validate_controls(raw):
    if not isinstance(raw, dict) or set(raw) != set(BASELINE):
        raise ValueError("Run controls are incomplete or unknown")
    if raw["trajectory"] not in ("conservative", "baseline", "rapid"):
        raise ValueError("Unknown trajectory")
    for key, low, high in (("diffusionLag", 0, 3), ("usReform", 0, 1), ("chinaAdaptation", -1, 1), ("bypassDelay", 0, 5)):
        v = raw[key]
        if type(v) not in (int, float) or not math.isfinite(v) or not low <= v <= high:
            raise ValueError("Invalid " + key)
    for key in ("verification", "bypass", "softwareFeedback", "bypassFailure"):
        if type(raw[key]) is not bool:
            raise ValueError("Switch must be boolean")
    return dict(raw)


def frontier_at(year, trajectory):
    x = max(0, min(10, year - 2025))
    if trajectory == "conservative":
        return 1 + 3.5 * (1 - math.exp(-.18*x)) / (1-math.exp(-1.8))
    if trajectory == "rapid":
        return math.exp(math.log(60)*(x/5)**1.65) if x <= 5 else 60*math.exp(math.log(2.5)*(1-math.exp(-(x-5)))/(1-math.exp(-5)))
    r = math.log(2)*12/7
    if x <= 1:
        return math.exp(r*x)
    lo, hi = .001, 2
    for _ in range(64):
        k = (lo+hi)/2
        if r*(1-math.exp(-9*k))/k > math.log(18)-r:
            lo = k
        else:
            hi = k
    k = (lo+hi)/2
    return math.exp(r+r*(1-math.exp(-k*(x-1)))/k)


def ces(cognitive, physical, alpha, sigma):
    rho = (sigma-1)/sigma
    return (alpha*cognitive**rho+(1-alpha)*physical**rho)**(1/rho)


def ceiling(physical, alpha, sigma):
    return (1-alpha)**(1/((sigma-1)/sigma))*physical


def configured_actors(c):
    actors = copy.deepcopy(PARAMETERS["countries"])
    actors["US"]["coDesign"] = 0
    actors["CN"]["coDesign"] = max(0, c["chinaAdaptation"])*.06
    actors["CN"]["lag"] = c["diffusionLag"]
    actors["CN"]["chipGrowth"] += c["chinaAdaptation"]*.16
    actors["US"]["powerGrowth"] += c["usReform"]*.12
    actors["US"]["permitVelocity"] += c["usReform"]*.6
    return actors


def stage_path(sector, cognitive, permit_velocity, qualified):
    stages = []
    for s in PARAMETERS["sectors"][sector]["stages"]:
        floor = s["floor"]*(PARAMETERS["bypassFloorMultiplier"] if qualified and s["bypass"] else 1)
        latency = permit_velocity if sector in ("robotics_mfg", "grid_energy", "fusion_materials") else 1
        duration = floor+(s["duration"]-floor)/(1+s["cognitive"]*(cognitive-1))/latency
        stages.append(dict(name=s["name"], reference=s["duration"], duration=duration, floor=floor, saved=s["duration"]-duration))
    return stages


def simulate(raw=None, custom_actors=None):
    controls = validate_controls(BASELINE if raw is None else raw)
    p = PARAMETERS
    actors = copy.deepcopy(custom_actors or configured_actors(controls))
    stocks = {c: list(actors[c]["capacity"]) for c in COUNTRIES}
    pending = {c: list(actors[c]["initialPipeline"]) for c in COUNTRIES}
    research = dict(US=0, CN=0)
    discovered = dict(US=None, CN=None)
    initial_velocity = {c: [] for c in COUNTRIES}
    snapshots = []
    dt = p["dt"]
    for step in range(41):
        year = 2025+step*dt
        x = year-2025
        states = {}
        for country in COUNTRIES:
            a, k, pending_stock = actors[country], stocks[country], pending[country]
            software_gain = max(0, k[0]/a["capacity"][0]-1)
            grid_gain = max(0, k[2]/a["capacity"][2]-1)
            robot_gain = max(0, k[1]/a["capacity"][1]-1)
            efficiency = 1+(p["softwareFeedback"]*software_gain if controls["softwareFeedback"] else 0)+a["coDesign"]*x
            chips = a["compute"]*math.exp(a["chipGrowth"]*x)
            power = a["compute"]*(math.exp(a["powerGrowth"]*x)+p["energyFeedback"]*grid_gain)
            compute = min(chips, power)*efficiency
            requirement = math.exp(p["computeRequirementGrowth"]*x)
            accessible = frontier_at(year-a["lag"], controls["trajectory"])*min(1, (compute/requirement)**p["computeExponent"])
            discovery = discovered[country]
            qualification = None if discovery is None else discovery+p["qualificationLag"]+controls["bypassDelay"]
            reached = qualification is not None and year >= qualification
            qualified = controls["bypass"] and reached and not controls["bypassFailure"]
            route_state = ("off" if not controls["bypass"] else "research" if discovery is None else "qualifying" if not reached else "failed" if controls["bypassFailure"] else "qualified")
            domains = {}
            for i, sector in enumerate(SECTORS):
                s = p["sectors"][sector]
                growth = s["integrationGrowth"]+(p["verificationGrowthUplift"] if controls["verification"] else 0)
                integration = s["integrationCeiling"]/(1+(s["integrationCeiling"]/a["integration"][i]-1)*math.exp(-growth*x))
                cognitive = accessible**s["beta"]*integration/p["integrationReference"][i]
                industrial = math.exp(a["industrialGrowth"]*x)*(1+p["roboticsFeedback"]*robot_gain)
                supply = (a["bypassRelief"] if qualified else a["roboticsSupply"]) if sector == "robotics_mfg" else 1
                physical = industrial*supply*(1+.15*grid_gain)
                velocity = ces(cognitive, physical, s["alpha"], s["sigma"])
                if step == 0:
                    initial_velocity[country].append(velocity)
                stages = stage_path(sector, cognitive, a["permitVelocity"], qualified)
                duration = sum(stage["duration"] for stage in stages)
                if duration < dt:
                    raise ValueError("Quarterly step exceeds maturation time")
                domains[sector] = dict(capacity=k[i], pipeline=pending_stock[i], starts=a["investment"][i]*velocity,
                    completions=pending_stock[i]/duration, depreciation=s["depreciation"]*k[i],
                    velocity=velocity, speedup=velocity/initial_velocity[country][i], cognitive=cognitive,
                    physical=physical, integration=integration, duration=duration, stages=stages,
                    bottleneck=max(stages, key=lambda t: t["duration"])["name"],
                    ceiling=ceiling(physical, s["alpha"], s["sigma"]))
            states[country] = dict(accessible=accessible, compute=compute, chips=chips, power=power, efficiency=efficiency,
                                  research=research[country], discovery=discovery, qualification=qualification,
                                  routeState=route_state, domains=domains)
        snapshots.append(dict(year=year, frontier=frontier_at(year, controls["trajectory"]), actors=states))
        if step == 40:
            break
        for country in COUNTRIES:
            for i, sector in enumerate(SECTORS):
                d = states[country]["domains"][sector]
                pending[country][i] += (d["starts"]-d["completions"])*dt
                stocks[country][i] += (d["completions"]-d["depreciation"])*dt
            research[country] += states[country]["domains"]["software_rd"]["cognitive"]*dt
            if controls["bypass"] and discovered[country] is None and research[country] >= p["bypassThreshold"]:
                discovered[country] = year+dt
    crossovers = {}
    for sector in SECTORS:
        crossovers[sector] = next((row["year"] for previous, row in zip(snapshots, snapshots[1:])
            if previous["actors"]["CN"]["domains"][sector]["capacity"] < previous["actors"]["US"]["domains"][sector]["capacity"]
            and row["actors"]["CN"]["domains"][sector]["capacity"] >= row["actors"]["US"]["domains"][sector]["capacity"]), None)
    return dict(version=p["version"], controls=controls, actors=actors, snapshots=snapshots, crossovers=crossovers)


def evaluate(raw):
    if "version" in raw and raw["version"] != PARAMETERS["version"]:
        raise ValueError("Unsupported model version")
    return simulate(raw.get("controls", raw), raw.get("actors"))


if __name__ == "__main__":
    raw = json.load(sys.stdin)
    print(json.dumps([evaluate(v) for v in raw] if isinstance(raw, list) else evaluate(raw), allow_nan=False))
