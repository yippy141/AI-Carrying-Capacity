# Bounded browser and interface review

The integrated workspace was rendered in actual Chromium at 1440×1000 and 390×844,
including reduced motion, no-JS/static output, science phases, changed/pinned
traces, controls, sources, JSON restore and print. Screenshots and comparison.pdf
are retained. Browser tests use the normal CSP; no bypass or weaker CSP was added.

The initial mobile composition put the plot too far below controls. The correction
keeps two actor capability fields in the quick view and expands the remaining
assumptions on demand. The graph begins within the first 390px-wide viewport;
full provenance and long phase/ledger tables remain scrollable below it.

Behavioral failures were fixed rather than accepted as 'tests pass enough':
- Next adds a matching x-forwarded-host on local requests; requiring its absence
  incorrectly blocked the bridge. A mismatch is still rejected and loopback,
  Origin, opt-in and deployment guards remain.
- Native select options polluted exact accessible names; Outcome and route
  controls now have explicit names.
- Browser JSON normalizes integral floats. V2 normalizes those numbers before
  hashing, while v1 hashes remain frozen.
- The typed adapter originally discarded a nested holdout provenance hash. Its
  schema now preserves it; schema and Python round-trip tests compare every field.
- Exports now reproduce the full selected and pinned output and reject altered
  results rather than silently accepting a plausible chart.

The single detector pass returned two border warnings, both reviewed as false
positives: a zero-radius active tab underline and a legend stroke are encodings,
not card decoration. Screenshots support layout observations only; they do not
establish comprehension, empirical validity or human approval.
