# Actual results — AI Conversion Model 2

All outputs are deterministic conditional scenarios, not probability forecasts.
Numbers below are calculated from public/reader/conversion-v2 JSONs.

| Scenario | Cumulative deployed fixes A | 2040 fixes/year A | Cumulative accepted-equivalent cell-hours A | Route stage A | Science acceptance |
|---|---:|---:|---:|---|---|
| reference | 23824.25 | 1822.50 | 997741.50 | proposal | Not reached by 2040 |
| evidence-anchored | 22289.90 | 1651.10 | 1001969.00 | proposal | Not reached by 2040 |
| comparative-futures | 24175.11 | 1822.50 | 993691.79 | proposal | Not reached by 2040 |
| capability-only | 24603.75 | 1822.50 | 988076.12 | proposal | Not reached by 2040 |
| conversion-only | 47648.51 | 3645.00 | 997741.50 | proposal | Not reached by 2040 |
| combined | 49207.50 | 3645.00 | 988076.12 | proposal | Not reached by 2040 |
| conditional-route | 23824.25 | 1822.50 | 947208.74 | deployed | Not reached by 2040 |
| qualification-failure | 23824.25 | 1822.50 | 951661.52 | qualification | Not reached by 2040 |
| no-test-rig | 23824.25 | 1822.50 | 997741.50 | replication | Not reached by 2040 |
| two-sources | 23824.25 | 1822.50 | 774557.83 | proposal | Not reached by 2040 |
| no-transfer | 21432.60 | 1587.60 | 1005120.10 | proposal | Not reached by 2040 |
| linear-transfer | 24381.99 | 1822.50 | 991694.54 | proposal | Not reached by 2040 |
| adverse-review | 12301.88 | 911.25 | 988076.12 | proposal | Not reached by 2040 |
| access-interruption | 23824.25 | 1822.50 | 1018635.19 | proposal | Not reached by 2040 |
| service-substitution | 23824.25 | 1822.50 | 1014642.59 | proposal | Not reached by 2040 |
| unverified-admissibility | 23824.25 | 1822.50 | 997741.50 | proposal | Not reached by 2040 |
| science-resourced | 47648.51 | 3645.00 | 1694371.23 | proposal | 2039.0 |
| research-first | 22424.86 | 1822.50 | 858547.29 | deployed | Not reached by 2040 |
| infrastructure-first | 21025.47 | 1822.50 | 1107626.37 | deployed | Not reached by 2040 |
| deployment-first | 24603.75 | 1822.50 | 852467.04 | deployed | Not reached by 2040 |

## Matched experiment, common 2026 start

| Condition | Expected cumulative fixes per actor | Difference vs reference |
|---|---:|---:|
| Reference | 23824.254483 | 0.000000 |
| Capability only | 24603.750000 | 779.495517 |
| Conversion only | 47648.508966 | 23824.254483 |
| Both | 49207.500000 | 25383.245517 |

The additional joint effect beyond the two separate differences is
779.495517 expected fixes. This comes from the specified
queue/capacity mechanics; it is not estimated complementarity in real firms.
The reference final review-limited rate is 1822.50 fixes/year.
The 0.9 receiving-acceptance assumption is consequential. Improved benchmark
passage alone builds a larger queue after review becomes binding.

## Numerical refinement

| dt | Final fixes/year | Cumulative fixes | First interval >=1000/year |
|---:|---:|---:|---:|
| 0.25 | 1822.5 | 23824.254483 | 2026.5 |
| 0.125 | 1822.5 | 23839.128058 | 2026.5 |
| 0.0625 | 1822.5 | 23846.497076 | 2026.5 |

The fixed review and release delays now survive timestep refinement. Other
physical commissioning/threshold events still need their own convergence tests;
this result does not validate all quarter-level dates. The reference and two-sources-only scientific campaigns remain right-censored.
The science-resourced case gives A a$60m annual budget,80 staff and20MW, plus
two shared source slots; conditional acceptance occurs at 2039.0.
This demonstrates the need for operating/examination complements, not a forecast
of a real facility or a recommendation to spend this amount.

## Empirical check and uncertainty

364/500 versus 350/500 benchmark passages are reproduced from a pinned official
leaderboard extract, including failed-attempt API costs. A deterministic internal
100-task holdout gives 72 versus predicted 73 passages, and 69 versus predicted
70.25. This is a within-benchmark check, not external production validation.

Parameter uncertainty: reference-equivalent tokens/attempt, triage/review hours,
conditional receiving acceptance, operating costs, demand and access. Structural
uncertainty: odds versus linear/no horizon transfer, alternative-route success or
failure, shared source access, fixed schedule versus adaptive institutions.
The matrix and saved rivals expose selected sensitivities; they are not calibrated
joint distributions. Stronger AI does not automatically imply faster field work:
METR's experienced-developer trial and later unreliable update are contrary cases.

## Physical/event refinement

| Case | dt | A final cell-hours/year | A accepted campaign year | Last route event |
|---|---:|---:|---|---|
| reference | 0.25 | 96400.784 | Not reached | proposal / 2027.0 |
| reference | 0.125 | 95744.706 | Not reached | proposal / 2027.0 |
| reference | 0.0625 | 97533.135 | Not reached | proposal / 2027.0 |
| conditional-route | 0.25 | 89794.585 | Not reached | pilot-commissioning / 2038.0 |
| conditional-route | 0.125 | 91350.428 | Not reached | pilot-commissioning / 2037.75 |
| conditional-route | 0.0625 | 92102.688 | Not reached | pilot-commissioning / 2037.6875 |
| science-resourced | 0.25 | 190327.201 | 2039.0 | proposal / 2026.5 |
| science-resourced | 0.125 | 192271.831 | 2038.875 | proposal / 2026.5 |
| science-resourced | 0.0625 | 194845.699 | 2038.75 | proposal / 2026.5 |

Full physical outputs and event records are in physical-convergence.json.
Event differences across resolutions are numerical uncertainty, separate from
the much larger uncertainty in physical lead times and acceptance assumptions.
