# FORM-SQUARE-MILE-006 — Stage1 independent pure-contract QA review

- Reviewer: `/root/square_mile_preview_review`, independent of production-code author.
- Exact candidate: `eaf3c07bc463cf384efb5f8c0e3a64eacbfc4a5d`.
- Baseline: approved docs `73f759b9854147c99d46b5f38ec70e3b90e3ab5c`.
- Worktree: `/private/tmp/cup-square-mile-contract`, branch `codex/square-mile-contract-proposal`; clean at review.
- Date: 4 December2026.
- Verdict: **PASS for this isolated Stage1 contract/source QA; no actionable findings.** This is not production f3 activation, storage or UI/device acceptance. Independent architecture/security disposition remains separate.

## Reviewed exact behavior

Read the three-file diff, new manifest, existing validator/scorer/mapping guards and focused fixture against the approved006 contract. New bundled definition is byte-equal to reviewed proposal and retains canonical digest `7517750f232fd3bb2f9501d7716dd1398f7eb18c517308174262e2bc59b567ff`. It is deeply frozen like existing manifests.

Default REGISTRY remains exactly1/2 with unchanged pins. Merely loading manifest3 does not activate it: ordinary resolveForm, validateResponse and scoreResponse reject3. The existing explicit registry parameter is a trusted internal isolated-conformance capability, not data taken from a tag/response; scoreResponse now threads that capability consistently. Duplicate/mismatched candidate entries, bad profile/value and unknown forms still fail visibly. No selector/reader/bootstrap/writer route changed.

For explicitly enabled isolated tests, custom partial validation requires all six structurally valid integer indicator keys even when incomplete; missing/null/string/boolean/fraction/out-of-range indicators are rejected and never repaired to0. Nullable/missing Overall remains incomplete; complete validation/final scoring requires integer1..14. Optional comments accept absent/null/string only. Unsupported response fields/SCA inputs and unknown envelope fields fail; complete must be boolean. Validation/scoring does not mutate input or materialise defaults.

Custom final score is manual Overall/1 with integer display, exact `Custom - Square Mile` label and adapted=false for all cup counts1..8. Negative/zero/positive indicators do not change it; no SCA quarter-points, Legacy components, deductions or pass/fail conversion. Explicit f2 branch replaces the former non-CVA fallback, preserving existing Legacy behavior and preventing custom values reaching Legacy scoring. Historical manifests and identity paths are not edited.

The pure module has no session/progress side effects. Default0/nullOverall cannot pass final scoring/completion. Actual meaningful-started/partial committed Save versus recovery and actor ownership remain Stage2 lifecycle responsibilities, not implemented or claimed by this test.

## Independently executed exact-candidate checks

- `node scripts/custom-square-mile-contract-check.js`: PASS. Canonical hash/independent crypto, held activation, strict partial/complete inputs, unknown/envelope/pin rejection, input immutability, Overall1/7/8/14 across every cup count1..8 and indicators−1/0/+1, typed projection.
- `node scripts/form-contract-check.js`: PASS239 checks.
- `node scripts/cva-response-contract-check.js`: PASS; historical hashes and successor semantics preserved.
- `node scripts/form-manifest-cache-check.js`: PASS; existing default digest-cache/registry/historical safeguards unchanged.
- Exact diff whitespace PASS; clean tree. Only contract/index, new custom manifest and focused script changed. Existing/historical manifest paths absent from diff.

No app bundle, database migration, saving/recovery, UI rendering, physical NFC, offline phone retention, live sharing or TestFlight claim. Later activation must wait for the complete reviewed slice. Reviewer separately authored the Stage2 STORAGE design proposal at PM request; that proposal must be reviewed by readiness and is not approved by this source review.
