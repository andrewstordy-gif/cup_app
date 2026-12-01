#!/usr/bin/env node
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { selectAllQualifyingCups, sameCupSelection } = require('../src/features/forms/legacy/legacyCupSelection');
const { PROFILE, resolveForm, scoreResponse } = require('../src/features/forms/contract');

const identity = resolveForm(PROFILE, 2).identity;
const quality = Object.fromEntries(['fragrance_aroma', 'flavor', 'aftertaste', 'acidity', 'body', 'balance', 'overall']
  .map(key => [key, 28]));

for (const n of [1, 5, 8]) {
  const all = Array.from({ length: n }, (_, index) => index + 1);
  assert.deepEqual(selectAllQualifyingCups(n), all, `${n} cups: Sweetness selects all`);
  assert.deepEqual(selectAllQualifyingCups(n, []), all, `${n} cups: no defects means all cups eligible for Clean Cup`);
  assert.equal(sameCupSelection(null, all), false, 'unassessed is not equivalent to all selected');
  assert.equal(sameCupSelection(all, all), true);
  const defective = [1, n];
  const clean = selectAllQualifyingCups(n, defective);
  assert.deepEqual(clean, all.filter(cup => !defective.includes(cup)), `${n} cups: scored defects remain excluded`);
  assert.ok(clean.every(cup => !defective.includes(cup)), 'no Clean Cup/scored-defect overlap');

  const response = {
    quality_ratings: quality, consistent_cups: all, sweet_cups: selectAllQualifyingCups(n),
    clean_cups: clean, scored_defect: { kind: 'taint', affected_cups: [...new Set(defective)] },
    bean_defect_type_masks: { otherBean: [...new Set(defective)] },
  };
  const result = scoreResponse({ profile: PROFILE, f: 2, identity, cup_count: n, response },
    { profile: PROFILE, f: 2, identity });
  assert.equal(result.ok, true, `${n} cups: bulk selection remains scorable: ${result.errors}`);
  assert.equal(result.components.sweetness.numerator / result.components.sweetness.denominator, 10);
  assert.equal(result.components.clean_cup.numerator / result.components.clean_cup.denominator, 10 * clean.length / n);
  assert.deepEqual(selectAllQualifyingCups(n, all), [], `${n} cups: all defective yields assessed zero`);
  assert.equal(sameCupSelection([], []), true, 'assessed zero is a selected state');
}

for (const bad of [0, 9, 1.5, NaN]) assert.deepEqual(selectAllQualifyingCups(bad), []);
const screen = readFileSync(join(__dirname, '../src/features/forms/legacy/LegacyCuppingScreen.js'), 'utf8');
assert.doesNotMatch(screen, /selectAllCups|selectAllAction|selectAllGroup|selectAllText|Select all eligible cups|Select all cups|legacyCupSelection/, 'Legacy no longer renders or wires bulk cup actions');
for (const label of ['Uniformity', 'Clean Cup', 'Sweetness']) assert.match(screen, new RegExp(`<CupSet label="${label}"`), `${label} retains individual cup section`);
assert.match(screen, /<AssessmentCupSelector label=\{label\} selectedSlots=\{selected\} maxCount=\{count\} onChange=\{onChange\} disabled=\{fixed \|\| readOnly\}/, 'manual selectors preserve selected state, handler and read-only behavior');
assert.match(screen, /const disabledBeanCups = unavailableBeanCups\(response\.clean_cups\)/, 'clean cups remain unavailable as bean defects');
assert.match(screen, /disabledSlots=\{disabledBeanCups\} disabledReason="marked Clean Cup"/, 'typed bean selection still excludes clean cups');
assert.match(screen, /Defective cups cannot also be marked Clean Cup/, 'actual conflict remains visible');
console.log('Legacy reusable cup-selection helper regressions and absent bulk/manual-selector wiring checks passed.');
