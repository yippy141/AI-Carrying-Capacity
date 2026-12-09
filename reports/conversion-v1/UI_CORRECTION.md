# UI correction verdict — conversion V1

2026-09-19. Bounded correction verification only; no new defect search.

| Prior finding | Verdict | Correction evidence |
| --- | --- | --- |
| P1: unreadable mobile chart labels | Resolved | Mobile compute and scientific captures now show legible axes/target text. CSS applies 28 viewBox-pixel ticks and 25-pixel target labels below 760px, approximately 11.5px and 10.3px at the 354px chart width. |
| P1: restored comparison leaves investment/engineering controls stale | Resolved | Import handler now derives both controls from verified input changes, matching scenario selection. Parent reports the browser restore test asserts investment 36. |
| P1: middle allocation segment text contrast | Resolved | CSS changes the middle segment to ink text on #898477, correcting the white-text contrast failure. |
| Known P1: mobile chart absent from initial viewport | Resolved | Compact headline/scope, side-by-side actor selector, and collapsed task definition expose the compute trajectory within the 390px initial viewport. The lower chart edge still continues below the viewport; this does not recreate the prior absence. |
| P2: table values require inferred units/scales | Resolved | Selected/pinned column headings now explicitly state raw output tokens/s, useful cell-hours/year, or accepted specimen campaigns. Desktop changed capture verifies the compute headings. |

The previously reported SVG title correction and focusable scroll-region changes are present in source. The parent reports six desktop/mobile tests passing and zero axe violations; this reviewer did not rerun those tests.

Verdict: no unresolved P0/P1 from the original UI pass. Accept the correction pass for provisional Task 1. No additional visual iteration requested.

Verification scope: inspected current mobile-initial, desktop-changed, and mobile-science screenshots plus the specific source corrections. No browser interaction or repository edits. Parent retains responsibility for recording the built model-workbench extension in DESIGN.md.
