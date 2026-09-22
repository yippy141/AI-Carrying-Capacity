# One substantive review and correction

Actual read-only subagent numerical_review inspected the implementation and ran
bounded calculations. No human reviewer or specialist approval is claimed.

| Finding | Severity | Correction | Regression evidence |
|---|---|---|---|
| Capability from 2030 vs conversion from 2026 in matched experiment | P1 | All four matched conditions now start 2026; separate matrix retains selected date | Matched 2x2 and pre-intervention tests |
| New arrivals incorrectly made review 'binding' | P1 | Compare eligible opening backlog to review capacity; retain pending-lag queue separately | Excess-capacity arrival case remains nonbinding |
| Review/release latency was one dt per stage | P1 | Explicit0.25-year eligibility and release delays, independent of dt | Software1000/year event stays2026.5 at dt .25/.125/.0625 |
| Aggregate external service counted reservations | P1 | Bound requests by receiving labor before shared allocation | Actual delivery sum equals reported aggregate under extreme receiver workload |
| Recurring alternative kits lacked owned manufacturing OPEX | P2 | Scope clarified as qualified external procurement included in cell capex; hypothetical pilot is qualification infrastructure | Separate available/used kit ledger; no Niron tonnage conversion |

The critic reported no P0 and no conservation failure in 200 bounded seeded random
scenarios of the reviewed core. Root subsequently added conditional receiving
rejection and tests; those changes were checked locally, not described as a new
independent review. No review state, author assent or publication approval changed.
