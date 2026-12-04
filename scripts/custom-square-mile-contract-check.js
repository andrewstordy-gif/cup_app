const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const forms = require('../src/features/forms/contract');
const { canonicalize, sha256 } = require('../src/features/forms/contract/canonical');
const root = path.resolve(__dirname, '..');
const manifestPath = path.join(root, 'src/features/forms/contract/manifests/custom-square-mile.json');
const manifest = require(manifestPath);
const digest = '7517750f232fd3bb2f9501d7716dd1398f7eb18c517308174262e2bc59b567ff';
assert.equal(sha256(canonicalize(manifest)), digest);
assert.equal(crypto.createHash('sha256').update(canonicalize(manifest)).digest('hex'), digest);
assert.deepEqual(fs.readFileSync(manifestPath), fs.readFileSync(path.join(root, 'docs/proposals/custom-square-mile-v1.definition.json')));
assert.deepEqual(forms.REGISTRY.map(row => row.f), [1, 2, 3], 'full candidate has exactly three active forms');
assert.equal(forms.REGISTRY[0].form_hash, '38d02095523c13def4dc1d29bb25cbeaebb4bcfd1d94ade60ad278642b8b6051');
assert.equal(forms.REGISTRY[1].form_hash, '977ae56dedaa331920d40f9c62fe77a8ce67b3dac2d19db86a252746a56061bf');
const identity = { form_key: 'custom_square_mile_cupapp', form_version: '1.0.0', form_hash: digest };
const entry = Object.freeze({ profile: forms.PROFILE, f: 3, ...identity });
const candidate = forms.REGISTRY;
const trusted = { profile: forms.PROFILE, f: 3, identity };
const keys = ['sweetness', 'acidity', 'mouthfeel', 'aftertaste', 'structure', 'cooling'];
const input = (overall = null) => ({ profile: forms.PROFILE, f: 3, identity: { ...identity }, cup_count: 3, complete: false,
  response: { indicators: Object.fromEntries(keys.map(key => [key, 0])), overall, general_comments: '' } });
const validate = value => forms.validateResponse(value, trusted, candidate);
const score = value => forms.scoreResponse(value, trusted, candidate);
const initial = input();
const original = JSON.stringify(initial);
assert.equal(forms.resolveForm(forms.PROFILE, 3).ok, true);
assert.equal(forms.validateResponse(initial, trusted).ok, true);
assert.equal(forms.scoreResponse(input(8), trusted).ok, true);
assert.equal(forms.resolveForm(forms.PROFILE, 3, candidate).ok, true);
assert.equal(forms.resolveForm(forms.PROFILE, 3, [...candidate, entry]).ok, false);
assert.equal(forms.resolveForm(forms.PROFILE, 3, [...forms.REGISTRY, { ...entry, form_hash: '0'.repeat(64) }]).ok, false);
for (const f of [0, 4, 99, '3']) assert.equal(forms.resolveForm(forms.PROFILE, f, candidate).ok, false);
assert.equal(validate(initial).ok, true, 'incomplete partial Save is structurally valid');
assert.equal(validate(initial).complete, false);
assert.equal(score(initial).ok, false, 'default zeros/null Overall cannot yield score/completion');
assert.equal(validate({ ...initial, complete: true }).ok, false);
assert.equal(JSON.stringify(initial), original, 'validation/scoring never materialise defaults or mutate input');
for (const key of keys) {
  const missing = input(); delete missing.response.indicators[key]; assert.equal(validate(missing).ok, false);
  for (const value of [null, undefined, -2, 2, 0.5, '0', true]) {
    const bad = input(); bad.response.indicators[key] = value; assert.equal(validate(bad).ok, false);
  }
}
const extra = input(); extra.response.indicators.other = 0; assert.equal(validate(extra).ok, false);
for (const overall of [0, 15, -1, 1.5, '8', true, NaN, Infinity]) assert.equal(validate(input(overall)).ok, false);
for (const comments of [undefined, null, '', '   ', 'Chocolate and orange']) {
  const value = input(8); value.response.general_comments = comments; assert.equal(validate(value).ok, true);
}
for (const comments of [false, 1, {}]) {
  const value = input(8); value.response.general_comments = comments; assert.equal(validate(value).ok, false);
}
for (const overall of [1, 7, 8, 14]) for (let cups = 1; cups <= 8; cups++) for (const indicator of [-1, 0, 1]) {
  const value = input(overall); value.cup_count = cups;
  value.response.indicators = Object.fromEntries(keys.map(key => [key, indicator]));
  const before = JSON.stringify(value), result = score(value);
  assert.equal(result.ok, true); assert.equal(result.display_score, String(overall));
  assert.deepEqual(result.exact_score, { numerator: overall, denominator: 1 });
  assert.equal(result.adapted, false); assert.equal(result.label, 'Custom - Square Mile');
  assert.equal(result.score_quarter_points, undefined); assert.equal(result.components, undefined);
  assert.deepEqual(result.export_projection.identity, identity);
  assert.deepEqual(result.export_projection.exact_score, result.exact_score);
  assert.equal(result.export_projection.display_score, String(overall));
  assert.equal(JSON.stringify(value), before);
}
for (const cups of [0, 9, 1.5, '3']) { const value = input(8); value.cup_count = cups; assert.equal(validate(value).ok, false); }
const scaField = input(8); scaField.response.non_uniform_cups = []; assert.equal(validate(scaField).ok, false);
assert.equal(validate({ ...input(8), complete: 'true' }).ok, false);
assert.equal(score({ ...input(8), complete: 'true' }).ok, false);
assert.equal(validate({ ...input(8), private_extra: 'no' }).ok, false);
assert.equal(forms.validateResponse(input(8), { ...trusted, identity: { ...identity, form_hash: 'f'.repeat(64) } }, candidate).ok, false);
const cva = forms.REGISTRY[0];
const foreignSession = { profile: forms.PROFILE, f: 1, identity: { form_key: cva.form_key, form_version: cva.form_version, form_hash: cva.form_hash } };
assert.ok(forms.validateResponse(input(8), foreignSession, candidate).errors.includes('session_form_mismatch'));
assert.deepEqual(forms.REGISTRY.map(row => row.f), [1, 2, 3], 'candidate lookup never duplicates or mutates active registry');
console.log('PASS: immutable custom definition, exactly one active custom identity, strict partial/complete validation, independent integer score/projection, pin/envelope/unknown rejection and input immutability.');
