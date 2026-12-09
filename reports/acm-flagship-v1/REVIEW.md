# ACM flagship V1 — local branch review

Completed implementation for local review on 15 October 2026, continuing from
`82ef42d9b5490cdd07b7097b807f663f590479d0` on `codex/acm-flagship-v1`.
No push, PR mutation, merge or publication was performed.

## Delivered

- Root and `/model` share the five-chapter narrative and sticky four-plot canvas.
- Five separate macro domains; common-unit stocks, actor-relative velocity,
  corrected CES ceilings, coupled qualification pipeline and compute/industry loops.
- Six primary controls, three advanced settings, dynamic metrics, pinned baseline,
  keyboard-accessible plots/data tables, versioned share links and full JSON export/restore.
- Corrected empirical adoption figure, with a visible source-specific ECB excerpt.
  National integration inputs remain scenario assumptions; NBS remains unplotted.
- Separate grid/power and fusion/materials stocks; qualified bypass delay/failure;
  structural task-velocity comparison without offense, price or welfare claims.
- Preserved programme model at `/model/programme`, reference v1 at
  `/model/reference-v1`, and prior methods at `/methods/archive`.
- Local pending ACM exact-use record and artifact-bound publication check; existing
  release gates remain intact. Synthetic approval fixtures are test-only.

## What the baseline actually calculates

| Domain | First CN crossing above US |
| --- | --- |
| Software / AI R&D | No crossover by 2035 |
| Robotics / manufacturing | 2029 Q2 |
| Grid / power | 2030 Q4 |
| Fusion / materials | 2032 Q3 |
| Bio / health | No crossover by 2035 |

At fixed physical input = 1 and cognitive input = 50, the CES calculation yields
10.6507× software and 1.1449× fusion/materials candidate-start velocity. These
values come from the function, not prose constants. Dynamic actor speedups use a
different denominator: each actor's own 2025 velocity.

The baseline is an illustrative parameterization, not an empirically estimated
forecast. Moving diffusion lag to 24 months delays robotics crossing to 2030 Q1;
maximum US reform and tighter China chip constraints each move it to 2029 Q3.
See `baseline-run.json` and `sensitivity.json` for the exact inputs and outputs.

## Verification

| Check | Result |
| --- | --- |
| All TypeScript tests (`test:evidence`) | 81 passed |
| ACM subset | 11 tests; full output-field TS/Python agreement across 16 scenarios |
| Unchanged legacy Python suites | 48 passed |
| Legacy saved runs | Build verified 29 v1 runs and 20 v2 runs / 12 response cells |
| Desktop/mobile Chromium | 6 tests passed; all four plots axe WCAG A/AA checks clear |
| Browser behavior | Sliders/toggles, pinned traces, chapters, keyboard tabs, download/restore, fresh shared-link reload, invalid JSON, static rendering and retained programme views |
| Preview build / rendered gate | Passed; 14 reading routes |
| Publication tests | 3 passed, including synthetic approved build and refusal/tamper checks |
| Lint / TypeScript / repository validator / scope & immutable records | Passed |
| Visual detector | No findings |

The first synthetic publication build exhausted local disk space. Only this
worktree's generated Next build cache was removed; the rerun passed. Two browser
test locators and a same-document hash-navigation assumption were corrected.
No passing engine work was restarted or replaced.

The historical v1/v2 browser source files remain byte-for-byte unchanged and
still describe their original root-route context. This branch's new browser
suite checks the relocated programme/reference routes; it does not claim the
historical root-route browser commands were retargeted or run unchanged here.

`python3 scripts/validate_repo.py` was run with the bundled Python interpreter
because the system interpreter lacks openpyxl. Browser tests use a loopback-only
preview on port 3190. The installed dependencies were reused; no install or
lockfile change was required.

## Preservation

Verified branch heads remain main `5dcf523`, PR43 local release branch `b6177e5`,
and `codex/conversion-v1` `82ef42d`. No diff from the parent in `data/`,
`research/`, `scripts/conversion/`, `lib/conversion/`, the legacy engine/browser
tests, or saved v1/v2 runs. The original model/method page bodies were copied to
the retained routes. See `preservation.json` for the machine-readable check.

## PM notes and remaining limits

1. **P/D is not a hard per-project wait.** The requested equations implement an
   aggregate exponential residence model. Starts can partly mature next quarter,
   and reducing D accelerates existing pending work. This is transparent in the
   methods and chart, but a physical project cannot necessarily qualify this way.
   A cohort/age model is the next structural variant if strict qualification floors
   are important; it would change the crossover results.
2. **An empty opening pipeline is consequential.** It produces a near-term dip
   before new starts commission. Initial project queues should be calibrated
   independently from operating stock rather than tuned to a desired crossing.
3. **The country differences are assumptions.** Adoption evidence establishes
   distinct use/intensity/breadth measures, not comparable national integration
   coefficients. Real stock, investment and pipeline calibration is necessary
   before interpreting the dates as national forecasts.
4. **The bypass is a conditional option.** A fixed discovery threshold and binary
   qualification result are useful sensitivities, not discovery probabilities.
   Programme-specific costs and qualification mechanisms remain in v2. The macro
   model does not allocate a shared national R&D budget or price the route.
5. **Speedup divergence is narrower than welfare or security.** The plot cannot
   establish offensive advantage, Baumol cost disease, wages, household welfare
   or distribution. Those need explicit economic/institutional mechanisms.
6. **Some feedbacks do not bind in every scenario.** Usable capability is capped
   once compute requirements are met; changing software efficiency may leave a
   crossover quarter unchanged. The detailed compute series still records it.

## Screenshots and visual review

- `screenshots/desktop-initial.png`: opening split workspace and empirical context.
- `screenshots/desktop-canvas.png`: sticky canvas viewport.
- `screenshots/desktop-controls.png`: six primary controls and actions.
- `screenshots/desktop-critical.png`, `desktop-speedup.png`, `desktop-divergence.png`.
- `screenshots/mobile-initial.png`, `mobile-canvas.png`, `mobile-controls.png` and
  the corresponding mobile plot captures.

Fresh review: no P0/P1 blocker; three bounded P2 corrections applied (end-aligned
mobile tick, explicit advanced-settings drawer, mobile read-chapter link).
Final disposition and verification of these corrections are in `DESIGN_REVIEW.md`.
Small mobile supporting labels remain a secondary legibility limitation.

See `docs/ACM_FLAGSHIP.md` for equations, route architecture, assumptions and run
commands. `DESIGN.md` records the built visual system and retained legacy boundary.
