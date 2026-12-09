# Targeted numerical correction verification — 19 September 2026

Disposition: all three P1 findings from `/tmp/finf-numerical-review.md` are corrected. No unresolved P0/P1 blocker remains from that bounded review. This is an AI-assisted correction check, not specialist validation or publication approval. No repository edits were made and the review scope was not reopened.

- Supplier guards reject negative, NaN, infinity and boolean capacities for both service pools. Zero and positive capacities remain valid.
- Exposure target, analysis-work requirement and acceptance floor cannot change after campaign initialization. Initial scenario choices remain valid. The dose increment explicitly clamps nonnegative, preserving accrued exposure and nonnegative science power.
- Rolling analysis now uses opening exposure. Its first labor interval is 2035.75–2036.0 with opening exposure 1.56975 FPY, after the 1.5-FPY eligibility threshold. Every positive analysis increment in both actor histories has eligible opening exposure.
- Additional announced boundary corrections also verified: non-1 domestic-development uplift and non-null distribution transmission fail explicitly.

Validation: targeted `test_review_corrections` passes; independent probes for the exact former failures and threshold chronology pass; `python3 scripts/run_conversion.py --check` verifies all 29 saved runs with zero failures. Default results are unchanged. The original report's empirical and scope limitations still apply.
