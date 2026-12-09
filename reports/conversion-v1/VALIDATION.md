# Validation and review record

19 September 2026. Actual local execution, no simulated human review.

| Check | Result |
| --- | --- |
| `python3 -m unittest scripts.conversion.test_engine -v` | 23 passed, including shared ledgers, stock/pipeline identities, no pre-intervention/commission effects, missing/invalid inputs, equal actors, zero power, analytic retirement, nonbinding inputs, sustained censoring, substitution, timestep checks and correction regressions. |
| `python3 scripts/run_conversion.py --check` | All 29 generated runs exactly match current inputs/kernel; zero failed runs. Failure records remain supported and are tested, not filtered out. |
| `python3 scripts/run_conversion.py --reproduce public/reader/conversion-v1/baseline.json` | Exact input/output reproduction; `run-58537e1802ca69da`. |
| `npm run test:evidence` | 67 passed; inherited evidence/rule and Batch A checks. |
| Bundled Python: `python3 -m unittest discover -s scripts -p '*test*.py'` | 80 passed, including historical snapshots and source/profile restrictions. |
| `python3 scripts/validate_repo.py` | Passed using bundled Python (system Python lacks the existing workbook dependency). |
| `python3 scripts/check_reader_scope.py` | Passed, including current immutable records. New Playwright config was explicitly added to this batch's path allowlist. |
| `npm run check:full-v1` | Prior Batch A corpus preserved; all prior generated artifacts still match. |
| `npm run lint` | Passed with zero lint warnings. |
| `npm run build` | Optimized local review build and rendered checks passed; includes generated model drift check, 11 gated reading routes. TypeScript compilation passed. |
| `npm run test:publication` | 3 suites passed: real production refusal; environment/target resolution; temporary synthetic approval failures plus full successful compilation and rendered corruption detection. No real review state was changed. |
| `npm run test:model-browser` | 6 passed: desktop 1440×1000 and mobile 390×844/reduced motion, actual changed paths and results, pin/reset, exact export/restore, restored parameter controls, shared science, resources/sensitivity/evidence, keyboard, zero axe violations, no horizontal page overflow, static no-JS default, changed print, saved URL, tampered import rejection and retained routes. |
| Design detector on changed component/CSS | Empty finding list. Generic read-only UI finish reviewer found material issues; its correction verification says all prior findings resolved. |

## Honest failures and corrections

The first seed builder used duplicate Python keyword arguments; corrected before
creating parameter records. The first raw-source adapter attempted unavailable
PyYAML; replaced with a narrow parser for the exact hash-pinned METR file (not a
general YAML implementation). Initial test naming accidentally shadowed
`unittest.TestCase.run`; renamed the stored result. These were implementation
errors, not empirical input substitutions.

The numerical critic independently ran the 22 initial tests and found three
additional P1s: negative/unvalidated supplier capacity, changed campaign targets
erasing accumulated exposure, and rolling analysis using end-of-step information.
All corrected; targeted regression brought the suite to 23. Critic verified the
corrections and exact reproduction of 29 runs. That review does not establish
causal/empirical validity or human domain acceptance.

First browser round failed on SVG title hydration (multiple title text children),
a non-focusable mobile scroll region and an overly broad test selector that also
matched Next's route announcer. Fixed with a single title text node, focusable
scroll regions, and a main-scoped error selector. A lint failure from synchronous
state changes in the URL restoration effect was corrected with asynchronous load
completion. The second browser round passed. The bounded UI reviewer also found
mobile tick scaling, stale restored controls and a 3.73:1 middle-bar contrast.
Corrected those together, added a restored-control assertion, and the final six
browser tests passed. Final screenshots and correction verdict are retained.

The temporary diagnostic `next dev` process emitted an AGENTS.md block. This was
our own generated change, absent before work; it was removed to restore the exact
starting file, and that diagnostic server was stopped. The first scope check
caught it, and the repeat passed. Existing user worktrees were not edited.
A browser-only CSP bypass was used once to read the development hydration error;
no application CSP or production security setting was weakened. Final browser
tests use the ordinary production-build preview with the normal CSP.

## Limits of these checks

Timestep convergence is within 1.1% for cumulative compute and 2% for industrial
hours at the tested baseline refinements. It is not exact continuous-time parity
or a statistical confidence bound. The benchmark replication checks reference
arithmetic; it is not a holdout validation of future deployment. There is no
matched national calibration, domain-specialist scientific acceptance review,
public release approval, accessibility audit by a human, or performance test on
real low-end hardware. Browser tests do not establish user comprehension.

The unchanged package metadata warning (`MODULE_TYPELESS_PACKAGE_JSON`) and test
color-environment warnings remain non-blocking. No dependency or lockfile changed.
All sources/parameters/author states remain staged or pending. Root licensing and
hosting administration remain untouched. No push, merge, public preview, paid
service, automation, external message or portfolio change occurred.
