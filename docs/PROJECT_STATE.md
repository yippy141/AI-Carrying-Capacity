# Project State

## Current flagship — ACM v2.0 · 2026-12-09

Owner-approved merge of `feat/acm-v2-flagship` into `main` and push to `origin/main`. Full six-month evolution and iteration history is logged in `docs/PROJECT_HISTORY.md`. The prior dirty Dec 8 `main` working tree (including `reports/strategic-compute-2026-12-08/RESEARCH_NOTE.md`) remains preserved on local branch `archive/dec-8-main-snapshot` (`16835b3`), and the Nov 27 micro-case prototype remains preserved on branch `codex/acm-commissioning` (`4ffb0ab`).

- **Locked public name:** **AI Conversion Model (ACM)** (retiring "Frontier Is Not Fate").
- **New December 2026 empirical corpus:** three open-ended bilingual Deep Research syntheses banked under `research/deep-research/2026-12/` (`2026-12-08-compute-to-state-command.md`, `2026-12-08-empirical-domain-conversion.md`, `2026-12-08-macro-economics-history-ir.md`), plus 24 indexed historical background reports (`May–Nov 2026`) archived in `research/deep-research/archive/` (30 unrelated reports excluded).
- **Production build & CI:** `npm run build` compiles `next build --webpack` cleanly without custom env vars (`build:legacy-reader` keeps the September script for historical reference); legacy `sf-alpha` draft routes (`/assumptions`, `/narrative`, `/about`, `/paper`) redirect cleanly to ACM v2 routes.
- **New engine (`lib/acm-v2/engine.ts` & mirrored `scripts/acm_v2_engine.py`):** removes v1's silent `min(1)` compute clamp (which discarded surplus US compute in 33 of 41 quarters), integrates CTS's 4-layer compute hierarchy (`73x / 11x / 8.1x / 4-factor state command`), adds conserved 5-bucket compute allocation with 1-click VCAD 20% cap (`pacing-ai.com`), endogenous frontier R&D + spillover lag, 3 structural rivals (`bottleneck_ces`, `broad_automation`, `cohort_queue`), 10-parameter tornado sensitivity, finite-difference shadow prices, seeded Monte Carlo bands, and full URL query-param state sharing (`?v=2&...`). See `docs/ACM_V2.md`.
- **Unified 4-route editorial app:** `/` (Study), `/model` (Workbench), `/domains` + `/domains/[slug]` (5 dossiers), `/evidence` (44 curated primary EN/ZH/JP sources, OECD-style missingness matrix, equations, v1 audit, BibTeX, AI disclosure). Legacy routes remain preserved or redirected; zero server-side Python execution on public routes.

## Latest continuation — 2026-10-15

ACM flagship V1 is implemented locally on `codex/acm-flagship-v1`, descending
from `82ef42d`. `/` and `/model` are the macro scenario workspace; the original
v2 workspace is retained at `/model/programme`. See `docs/ACM_FLAGSHIP.md` and
`reports/acm-flagship-v1/REVIEW.md` for the current contract and verification.
Historical registers and model engines are preserved. No publication authorized.
The earlier checkpoints below remain historical.

Updated 2026-09-22 · AI Conversion Model continuation · no publication authorized


## Current continuation — EXEC-2026-09-22

The working display name is **AI Conversion Model**. This single execution
amendment continues the existing branch and preserves all historical titles,
method authorities, S/C codings and publication/author controls. The PM brief
is implementation direction, not evidence or Jinhua's adopted beliefs.

The immutable version-1 engine, inputs and runs remain in their original paths;
its view is `/model/reference-v1`. Version 2 adds an explicit task-success,
review/release, allocation, conditional auxiliary-drive route and cohort-access
mechanism. `/` and `/model` share Explore, Compare, Pathways, Futures and Evidence.
A loopback-only opt-in Python bridge calculates edited inputs; no public service
or duplicated browser kernel. See docs/CONVERSION_MODEL_V2.md and
reports/conversion-v2/CONTINUATION.md for the exact checkpoint and limitations.

Main remains 5dcf523e; PR #43 remains draft/open at b6177e5. Both were verified
read-only against GitHub on 22 September. The local implementation starts from
1c70ff9 on codex/conversion-v1. No push, merge, hosting or approval changes.
Before-edit snapshot and manifest are in reports/conversion-v2/review/.

Current implementation: `509a994f48913bc410b8373a2f03a882be1bb633`. All numerical/browser/export checks
and the standalone extracted review bundle passed. See reports/conversion-v2/VALIDATION.md.

The prior execution description below is retained as history.

Frontier Is Not Fate asks **when an advanced-AI lead becomes durable national
and strategic power, who can challenge it, and whether people benefit**. The
owner rejected the narrow reader-edition strategy and restored the flagship’s
US–China/international-system, political-economy, governance and divergent-futures
scope through approximately 2040. This is an authored draft for informed AI/IR
readers, with research credibility and Jinhua’s understanding as the objectives.
The workflow/productivity study is supporting evidence, not the flagship question.

The restored owner-intent attachment supplies direction, not approval of its four
proposed futures. The initial US-coalition lead, timescale ordering and longer
feedback chains are scenario stipulations. No probability, national score,
ordinal-to-growth conversion, forecast activation or owner assent is recorded.
Keep access, conversion, adaptation, distribution and realized outcomes distinct.

## Active execution — model-led Task 1

The single amendment is `EXEC-2026-09-19` in [DECISIONS](DECISIONS.md#2026-09-19-exec-2026-09-19--model-led-v1-execution-amendment).
It retains the method authorities and supersedes the earlier product-execution
shape only. Main, PR #43 and both unpushed Batch A commits are preserved.
Worktree: `/Users/jinhuayip/.codex/worktrees/conversion-v1/AI Carrying Capacty`;
branch: `codex/conversion-v1`, based on `product/full-v1` at `fb67b41`.
Implementation is committed at `2caa65f62713b15c356cec0f1578eca4e313b6dd`; the handoff-only
follow-up records the exact continuation. Nothing was pushed.

The computational center is `scripts/conversion/engine.py`, with versioned inputs
in `research/strategic-futures/conversion-v1` and generated runs under
`public/reader/conversion-v1`. `/` and `/model` share the connected chart view;
`/narrative`, `/paper`, `/work` and the original evidence routes preserve the
supporting research. Numeric model inputs are separate from immutable S/C records.

Read `docs/CONVERSION_MODEL.md`, `reports/conversion-v1/RESULTS.md`,
`AUTHOR_EXPLANATION.md`, `VALIDATION.md` and `CONTINUATION.md` for implementation,
actual results, limits and exact commands. Default actor comparisons are
empirical-informed reference-task scenarios, not calibrated national forecasts.
New assumptions and exact uses remain staged. No author belief, human review,
source approval, byline assent or publication authorization was manufactured.
The model adds an artifact-bound exact-use check to the existing publication gate.

The sections below preserve earlier implementation history; they are not a
request to restore the prior flagship or stop at Batch A's independent tools.

## Full-V1 Batch A checkpoint — 9 September 2026

Current target: [RELEASE_SCOPE’s full-V1 amendment](RELEASE_SCOPE.md#current-development-target--full-v1-9-september-2026). Batch A implements research/data and executable mechanism foundations; the connected full product remains Batch B. Verified PR #43 head exactly matches `b6177e5c3a91f931f43b85381eddae67f5723339`. All new work is isolated on `product/full-v1`; inherited prototype and original branch are preserved.

Read `reports/full-v1/CONTINUATION.md`, `RESEARCH_SYNTHESIS.md`, `EXPLAIN_IT_BACK.md` and `SOURCE_CHECKS.md` in the reports directory. New records live in `research/strategic-futures/full-v1/v1`; `lib/fullV1*.ts` implements the workbenches, typed record adapter and three-valued feasibility traces. Existing app routes still run the inherited prototype. No source/coding/translation/scenario/author approval or forecast activation was made.

The remaining sections preserve the earlier prototype state and history; where their product or same-PR scope conflicts, the current RELEASE_SCOPE amendment controls.

## Authority and verified dependency

Read `AUTHORITATIVE_DOCS.md`, METHOD_PROFILES, METHOD_GATE_REVIEW,
FRESHNESS_PROTOCOL and DECISIONS. The finite execution contract is
`RELEASE_SCOPE.md`; the narrow nullable-selection, model-label and completed-
package scope amendments are in `READER_EDITION_BOUNDARY.md`. S1–S5 definitions,
non-aggregation, provenance and actual human-approval requirements are intact.

PR #42 merged at 2026-09-05T16:59:34Z, merge commit
`5dcf523e250b1989a92c034d8f4e40706df94051`. GitHub merge state and the S5 CSV,
workbook, note, review plan and checkpoint were verified before work. The clean
local main fast-forwarded to that exact commit, then created
`release/first-reader-edition`. No parallel replacement for PR #42 was created.
The original checkpoint is preserved in `archive/reader-baseline/PROJECT_STATE.md`.

## Current built product

Nine finite reading routes: `/`, `/paper`, `/assumptions`, `/work`,
`/work/paper`, `/evidence`, `/methods`, `/about`, and retained `/findings`.
Home and paper share the strategic construction. Four controls change research
feedback, diffusion before consolidation, process redesign and the political
bargain. One fixed-position canvas and pinned before/after comparison show the
conditional implications; four proposed presets and an interruption state use
the same rules. The default gives frontier compounding strong conditions.

`/work` and `/work/paper` preserve the four-scene adoption, operational outcome,
workflow arithmetic and TCV study. The old scatter and unactivated scenario/
forecast shells remain historical routes. No new sector, country score wall,
globe, account, analytics, backend or framework was added.

Preview scripts bind to 127.0.0.1. The branch push also triggered the existing
Vercel integration; its preview redirected a credential-free request to Vercel
SSO on 6 September. No new hosting or authentication system was added.
Noindex is not authentication. The repository, draft PR, committed screenshots,
staged files and author brief are public; none may contain confidential material.

## Research and representation state

| Object | State |
| --- | --- |
| Scoped profiles | 31 staged, zero approved/canonical |
| Original model submissions | 62 complete records preserved |
| Dimension comparisons/dispositions | 155; all linked to original reviews |
| Explicit selected fields | 12 provisional historical S5 points from PR #42 |
| Other selected fields | 143 null; agreements/recommendations do not manufacture selection |
| Targeted S5 uncertainty | Six ranges and one disagreement preserved without a point |
| Fusion domain synthesis | 90 cells, 18 profiles; recommendations remain separate |
| Expert packages / empirical gaps | Eight packages and nine fusion gaps remain open |
| New source-review set | QJE final article, METR experiment v2, METR 2026-02-24 update: staged |
| New exact authored empirical uses | Three, pending finite release review; reviewed TCV identity is not claim approval |
| Adoption | Original 13 observations intact; ten plotted/exported; NBS unplotted and translation-restricted |
| Country modifiers / forecasts | No population or probability activation |

Model-generated qualitative assessments map to “Analyst assessment ·
AI-assisted”; actual human-review state is separate. Historical raw labels,
coder roles and rationale records are unchanged. Code/content assistance is
explicit; no named human specialist review is claimed.

## Current build boundary

Historical validator manifests and method versions are preserved byte-for-byte.
Original nested hashes run against the actual PR #42 Git snapshot. Current
checks pin immutable research and accepted register prefixes, and validate
runtime types, foreign keys, nullable dispositions, use restrictions and the
finite reading path. A PR-scope check controls authorized changed paths.
Evolving app trees are no longer permanently frozen by a completed package.

`npm run build` is the single target-aware entry point. Local and preview builds
retain draft labels. A Vercel production target or explicit `--production` runs
publication preflight, publication compilation and rendered checks; conflicting
preview requests fail. The current production path refuses staged sources/uses,
pending author reading, pending byline assent and missing publication permission.
Temporary synthetic fixtures verify both refusal cases and a complete approved
build without changing real approvals. The actual hosted command/root/env overrides
remain unverified. See READER_EDITION_BOUNDARY and the validation report.

## Restored-direction batch and handoff

Started from verified PR #43/local/remote head
`e0eb839fe11c088e7cfab2f8ebfbf226dc73de32` on the existing
`release/first-reader-edition` branch, with no intervening changes. The PR stays
draft. The accepted eight coupling dispositions and external four-anchor/six-
premise crosswalk remain records; richer paths use the separate
`strategic-prototype-1` schema. The empirical second-order rule is preserved,
with an explicit separately-labelled scenario presentation amendment.

Nine narrowly selected source uses characterize research feedback, weight
release, Chinese and US programme intentions, specialized equipment, energy
flexibility and three existing rival accounts. Existing sources were used first;
Chinese AI+ text was checked in an official Chinese reproduction. English
translation remains AI-assisted and human-review pending. New exact uses and
all scenario/author text remain staged. Source verification is not human assent.
See `research/strategic-futures/`, `reports/STRATEGIC_FUTURES_AUTHOR_NOTES.md`
and `reports/STRATEGIC_FUTURES_VALIDATION.md`.

The original standalone Master Strategy v3 was not located. Historical intent
was read from the existing project documents and the restored owner brief; no
missing document was reconstructed, and neither Spectrum nor the old
Structural Profiles proposal was used as authority.

This is one research-and-prototype batch, not a new worksheet/recruitment
programme. Jinhua can now review the strategic argument, change its assumptions,
and edit ordinary Markdown personal passages. Human reading, byline assent and
publication authorization remain separate and pending. The existing source-use
review object and fail-closed build still govern release. No additional expert
outreach is required to test the labelled prototype; none was sent or simulated.
Root code/content licensing remains an owner choice. Public GitHub materials
contain no confidential client/employer information. Stop at the draft PR.
