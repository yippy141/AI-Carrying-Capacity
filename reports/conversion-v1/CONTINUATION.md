# Exact continuation checkpoint — model-led Task 1

The executable Task 1 core and working view are delivered locally. This is **not
completion of the whole proposed V1 research/product**. Important route, empirical
and interpretation limits below remain explicit; they were not silently removed
from scope. Task 2 must continue this branch and model rather than revert to an
essay, three independent calculators or a categorical outcome graph.

## Location and preserved baselines

- Worktree: `/Users/jinhuayip/.codex/worktrees/conversion-v1/AI Carrying Capacty`
- Branch: `codex/conversion-v1`.
- Implementation commit: `2caa65f62713b15c356cec0f1578eca4e313b6dd` (`Build shared conversion engine and connected private model view`). The following handoff-only commit records this exact pointer; inspect both with `git log -2 --oneline`.
- Starting local full-V1 commit: `fb67b41`, including both unpushed Batch A commits.
- Preserved main: `5dcf523e250b1989a92c034d8f4e40706df94051`.
- Preserved PR #43: draft/open, `release/first-reader-edition`, head `b6177e5c3a91f931f43b85381eddae67f5723339`.
- Local `product/full-v1` and all other worktrees remain intact. The older
  product-reset worktree's uncommitted `next-env.d.ts` was not touched.
- No push or replacement PR: this repository's existing push integration creates
  a hosted preview. The user prohibited publication. Optional PR visibility does
  not justify triggering that integration in this batch.

## Open the result / reproduce it

```sh
cd '/Users/jinhuayip/.codex/worktrees/conversion-v1/AI Carrying Capacty'
python3 scripts/run_conversion.py --check
python3 scripts/run_conversion.py --reproduce public/reader/conversion-v1/baseline.json
npm run build
npm start -- --port 3100
```

Open `http://127.0.0.1:3100/` (same component at `/model`). The local server binds
to loopback. Dependencies are linked to the preserved Batch A node_modules;
no package or lockfile versions changed. If that link is unavailable later,
install the existing lockfile's dependencies before building. Nothing needs an
account, paid API, network numerical service or background monitor.

All numerical implementation is in `scripts/conversion/engine.py`. To run a new
explicit assumption, copy a saved run's `inputs` object to a JSON file, edit its
`changes` or contract with correct units/versions, then:

```sh
python3 scripts/run_conversion.py --input /absolute/path/inputs.json --output /absolute/path/run.json
python3 scripts/run_conversion.py --reproduce /absolute/path/run.json
```

Failed inputs produce a saved `status: failed` record and nonzero exit. UI controls
select precomputed grid runs; they do not offer arbitrary live numerical input.
To add a UI scenario, add the explicit bundle in `scripts/run_conversion.py`, run
`npm run build:model`, check it and rebuild the app. Do not duplicate the kernel
in TypeScript. The exporter includes selected and pinned complete runs; restore
checks them against the current generated catalog. URLs preserve selected preset;
full pinned/pathway context is preserved by the JSON export.

## Read first

1. Existing AGENT_BRIEF / PROJECT_STATE and historical method authorities.
2. The single amendment `EXEC-2026-09-19` in DECISIONS, with retained/changed crosswalk.
3. `docs/CONVERSION_MODEL.md` for equations, units, closure and limits.
4. `RESULTS.md` and `AUTHOR_EXPLANATION.md` here for actual findings and the author questions.
5. `CALIBRATION.md`, `MODEL_INHERITANCE.md`, numerical/UI correction reports and `VALIDATION.md`.
6. User-supplied `/Users/jinhuayip/Downloads/Frontier_Is_Not_Fate_Model_Led_V1/01_MODEL_AND_PRODUCT_SPEC.md`, Task 1/Task 2 in `03_CODEX_EXECUTION.md`, and retained `docs/full-v1/PRODUCT_CONTRACT.md`.

## Exact remaining substantive work

1. **Empirical actor comparison:** acquire matched production serving logs with
   the same quality/latency, task-specific accepted industrial runtime/yield, and
   scientific source access/PIE/acceptance records. Current labels identify
   hypothetical operator portfolios, not national totals. Keep missing parameters
   missing or explicitly assumed; preserve source and historical coding status.
2. **Task 1 access-route breadth:** domestic frontier development, lawful weight
   transfer and software adaptation are represented as held-fixed reference
   compatibility or stipulated delays; they do not have separately estimated
   pipelines. Add explicit actor access trajectories/validated substitute recipes
   when evidence permits. The present opening lead is compute capacity, not an
   estimated frontier-capability lead. Successor training, legal access/compliance
   and costs of adaptation need their own contracts. Do not turn a nonfunctional
   control into an outcome promise.
3. **Scientific identification:** the exposure-to-accepted-campaign transition
   assumes an admissible specimen/spectrum, access and examination protocol.
   Domain verification could alter the entire acceptance rule. No fusion plant,
   electricity, tritium or generalized science forecast follows. Keep the accepted
   S5/adjudication/fusion research history unchanged.
4. **Task 2 connected product:** expand the working chart into full Explore,
   Compare, Pathways, Futures and Evidence/Guided Reading with the existing broad
   sector landscape and explicit coverage maturity. The current shared chart,
   constraint, sensitivity and evidence tabs are a Task 1 view, not all five modes.
   `/narrative` and `/paper` preserve the old strategic prototype; the new guided
   paper must use these model results instead of that separate qualitative data.
   Extend actor/supplier geography, baseline/changed print provenance, URL sharing
   of pinned state, and more complete mobile/static interactions as needed.
5. **External trajectory continuation:** obtain an archived AFM engine version
   matching the August preset, or explicitly run the September pinned code as a
   new evaluation with the time-horizon override. Preserve complete joint run IDs,
   failures/censoring and diagnostics. Current imported METR measurements are
   historical data, not a synthetic AFM future. No new omnibus research needed.
6. **Further model structure:** consider endogenous adaptation costs and alternate
   qualified industrial recipes. Coupled frontier feedback is disabled and must
   remain so until an equation-level bridge and parity tests replace the relevant
   external term. Distribution, political bargaining and coercive power remain
   unresolved; there is no generic governance or welfare coefficient.

Do not reopen corrected numerical/UI issues without new P0/P1 evidence. No pending
human approval blocks private scenario work; it does block publication. Only one
bounded substantive review and correction cycle was claimed, not human expertise.

## Final commands before the next commit

```sh
npm run test:model
npm run check:model
npm run check:full-v1
npm run test:evidence
npm run lint
npm run build
npm run test:model-browser
npm run test:publication
PATH='/Users/jinhuayip/.cache/codex-runtimes/codex-primary-runtime/dependencies/python/bin:'"$PATH" python3 scripts/validate_repo.py
PATH='/Users/jinhuayip/.cache/codex-runtimes/codex-primary-runtime/dependencies/python/bin:'"$PATH" python3 -m unittest discover -s scripts -p '*test*.py'
PATH='/Users/jinhuayip/.cache/codex-runtimes/codex-primary-runtime/dependencies/python/bin:'"$PATH" python3 scripts/check_reader_scope.py
```

No automatic merge/publication/push, paid service, monitoring, portfolio, hosting
administration or external messaging. Existing author/byline/publication reviews
and model exact-use review remain pending. Commit coherent work here. A later
replacement draft PR, if explicitly pursued without violating the publication
constraint, must identify inherited PR #43 engineering and the new model changes.
