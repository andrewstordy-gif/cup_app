#!/usr/bin/env node
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const Module = require('node:module');
const { transformSync } = require('@babel/core');
const { PROFILE, resolveForm, scoreResponse } = require('../src/features/forms/contract');
const { legacyCardPresentation, legacyCardScoreLayout, recordLegacyScoreMeasurement, LEGACY_SCORE_PATTERN } = require('../src/features/forms/legacy/legacyCardPresentation');
const root = path.resolve(__dirname, '..');
const fields = ['fragrance_aroma', 'flavor', 'aftertaste', 'acidity', 'body', 'balance', 'overall'];
const cups = n => Array.from({ length: n }, (_, i) => i + 1);
function saved(count = 1) {
  const response = { quality_ratings: Object.fromEntries(fields.map(key => [key, 32])),
    consistent_cups: cups(count), sweet_cups: cups(count), clean_cups: cups(count), scored_defect: null,
    aroma_qualities: 'Floral aroma', notes: 'Mixed tasting notes', roast_level_note: 'Even roast', defect_description: 'Shared defect note' };
  const identity = resolveForm(PROFILE, 2).identity;
  const result = scoreResponse({ profile: PROFILE, f: 2, identity, cup_count: count, response }, { profile: PROFILE, f: 2, identity });
  assert.equal(result.ok, true);
  return { response, result, complete: true, recoveryDraft: { notes: 'UNCOMMITTED_SECRET' } };
}

for (const n of [1, 2, 5, 8]) {
  const snapshot = saved(n), view = legacyCardPresentation(snapshot);
  assert.equal(view.total, snapshot.result.display_score, 'canonical result is passed through');
  assert.equal(view.resultLabel, snapshot.result.label);
  assert.equal(view.summaryLabel, n === 5 ? '5 cups' : `Adapted · ${n} ${n === 1 ? 'cup' : 'cups'}`);
  assert.deepEqual(view.quality.map(field => field.value), Array(7).fill('8.00'));
  assert.equal(view.checks[0].value, '10.00');
  assert.equal(view.aromaNotes, 'Floral aroma');
  assert.equal(view.generalNotes, 'Mixed tasting notes');
  assert.equal(view.roastNotes, 'Even roast');
  assert.equal(view.defectNotes, 'Shared defect note');
  assert(!JSON.stringify(view).includes('UNCOMMITTED_SECRET'));
}
const empty = legacyCardPresentation(null);
assert.equal(empty.total, null); assert(empty.quality.every(row => row.value === null));
assert.equal(empty.summaryLabel, '');
const draft = legacyCardPresentation({ response: { quality_ratings: { fragrance_aroma: 0, flavor: 39 } }, complete: false, result: saved().result });
assert.equal(draft.quality[0].value, '0.00'); assert.equal(draft.quality[1].value, '9.75');
assert.equal(draft.total, null); assert(draft.checks.every(row => row.value === null), 'unscored cup checks stay unscored');
assert.equal(draft.summaryLabel, '', 'a retained draft does not expose stale scored count/provenance');
for (const cup_count of [undefined, null, 0, 9, -1, 1.5, '1', NaN]) {
  const snapshot = saved(); snapshot.result = { ...snapshot.result, cup_count };
  assert.equal(legacyCardPresentation(snapshot).summaryLabel, snapshot.result.label, 'unknown/invalid physical count keeps canonical provenance, never a guessed cup');
}
for (const affected_cups of [null, undefined, [], '1', [null], [99]]) {
  const incomplete = legacyCardPresentation({ response: { scored_defect: { kind: 'taint', affected_cups } }, complete: false });
  assert.equal(incomplete.scoredDefect, 'Taint · Cups not assessed', 'incomplete defect judgments never crash or invent a cup');
  assert.equal(incomplete.total, null);
}
assert.equal(legacyCardPresentation({ response: { scored_defect: { kind: 'unknown', affected_cups: [1] } } }).scoredDefect, '', 'unknown severity is never guessed as Fault');
const zero = saved(5);
zero.response.quality_ratings = Object.fromEntries(fields.map(key => [key, 0]));
zero.response.consistent_cups = []; zero.response.sweet_cups = []; zero.response.clean_cups = [];
const identity = resolveForm(PROFILE, 2).identity;
zero.result = scoreResponse({ profile: PROFILE, f: 2, identity, cup_count: 5, response: zero.response }, { profile: PROFILE, f: 2, identity });
assert.equal(legacyCardPresentation(zero).total, '0.00');
assert.equal(legacyCardPresentation(zero).summaryLabel, '5 cups', 'zero qualifying/consistent cups do not change the physical five-cup count');
assert(legacyCardPresentation(zero).extendedNote.includes('Cup App'), 'extended-quality provenance remains visible');
const typed = saved();
typed.response.bean_defect_type_masks = { phenolic: [1] };
typed.response.roast_defect_type_masks = { baked: [1] };
typed.response.scored_defect = { kind: 'taint', affected_cups: [1] };
assert.deepEqual(legacyCardPresentation(typed).beanDefects, [{ key: 'phenolic', icon: 'defect-phenolic', label: 'Phenolic · Cup 1' }]);
assert.deepEqual(legacyCardPresentation(typed).roastDefects, [{ key: 'baked', icon: 'defect-baked', label: 'Baked · Cup 1' }]);

const ownerRows = [
  { values: ['8.50', '9.50', '9.25', '7.00', '7.75', '8.50', '10.00'], total: '82.50' },
  { values: ['9.25', '7.75', '8.00', '8.50', '7.75', '7.00', '10.00'], total: '80.25' },
];
const scoreCells = (values, total) => [...empty.quality.map((row, i) => ({ ...row, value: values[i] })), { key: 'total', caption: 'TOTAL', value: total }];
// Native macOS tabular-font corroboration fixtures, not exact iOS font proof.
const glyphFixtures = {
  1: { four: 30.3989, five: 39.0508, six: 47.7026, negative: 45.2715, dash: 11.7083 },
  1.5: { four: 43.6905, five: 56.2571, six: 68.8237, negative: 65.1162, dash: 17.0843 },
  2: { four: 58.0117, five: 75.1065, six: 92.2013, negative: 86.8889, dash: 22.7114 },
};
const glyphWidth = (value, factor = 1) => { const fixture = glyphFixtures[factor];
  return value === '—' ? fixture.dash : value === '-20.00' ? fixture.negative : value.length === 6 ? fixture.six : value.length === 5 ? fixture.five : fixture.four; };
const nativeWidthsFor = (cells, factor = 1) => Object.fromEntries(cells.flatMap(cell => [
  [`${cell.key}:value`, { width: Math.ceil(glyphWidth(cell.value, factor)), height: 16 * factor }],
  [`${cell.key}:caption`, { width: Math.ceil((cell.caption === 'TOTAL' ? 37 : 22) * factor), height: 16 * factor }],
]));
for (const width of [320, 375, 390]) {
  const scale = Math.max(width / 616, 0.58), available = width - 32 - 2 - 32 * scale;
  for (const row of ownerRows) {
    const cells = scoreCells(row.values, row.total), nativeWidths = nativeWidthsFor(cells);
    const layout = legacyCardScoreLayout(available, 1, scale, nativeWidths, 13, cells);
    assert(layout.contentWidth <= available + 0.001, `owner mixed-value row fits ${width}pt with native-font fixture widths`);
    assert(layout.qualityWidths.every(value => value === layout.qualityWidths[0]), 'rotated qualities share coherent column widths');
    assert.equal(layout.totalWidth, 56, 'upright total preserves approved unscaled minimum');
    assert.equal(layout.cellHeight, 48, 'ordinary cells use approved centred 48pt minimum');
    for (let i = 0; i < 7; i++) {
      assert(layout.qualityWidths[i] - 2 >= layout.valueBounds[i].height, 'rotated width reserves original text height inside borders');
      assert(layout.cellHeight - 2 >= layout.valueBounds[i].width, 'rotated height reserves full original string width inside borders');
      assert(layout.qualityWidths[i] - 2 >= nativeWidths[`${cells[i].key}:caption`].width, 'upright caption is not rotated or clipped');
    }
    for (const factor of [1.5, 2]) {
      const enlargedWidths = nativeWidthsFor(cells, factor);
      const enlarged = legacyCardScoreLayout(available, factor, scale, enlargedWidths, 13, cells);
      assert.equal(enlarged.cellHeight, factor === 2 ? 80 : 61, 'native source width grows compact cells without double OS scaling');
      assert.equal(enlarged.valueBounds[6].height, 16 * factor + 1);
      assert(enlarged.qualityWidths[6] - 2 >= enlarged.valueBounds[6].height);
      assert(enlarged.cellHeight - 2 >= enlarged.valueBounds[6].width);
      if (factor === 2) assert(enlarged.contentWidth > available, 'truly impossible enlarged row scrolls');
    }
  }
  const unmeasured = legacyCardScoreLayout(available, 1, scale);
  assert(unmeasured.cellHeight >= 69 && unmeasured.totalWidth >= 82, 'delayed native measurements use full unrotated-frame fallback bounds');
}
// Exercise the measured boundary, not just the replacement of a fixed minimum.
// A rotated source width of44 needs48 including frame/borders;45 must grow49.
const compactCells = scoreCells(ownerRows[0].values, ownerRows[0].total);
for (const [sourceWidth, expectedHeight] of [[43, 48], [44, 48], [44.01, 49], [45, 49], [46, 50], [66, 70]]) {
  const compactMetrics = nativeWidthsFor(compactCells);
  const recorded = recordLegacyScoreMeasurement({ key: 'compact', widths: compactMetrics }, 'compact', 'overall:value', sourceWidth, 16);
  const compact = legacyCardScoreLayout(279.04, 1, 0.58, recorded.widths, 13, compactCells);
  assert.equal(compact.cellHeight, expectedHeight, `native rotated width${sourceWidth} keeps required safety allowance`);
  assert(compact.cellHeight - 2 >= compact.valueBounds[6].width, 'centred rotated text fits within compact borders');
  assert.equal(compact.totalWidth, 56, 'height-only refinement leaves total width unchanged');
}
const tallTotalMetrics = nativeWidthsFor(compactCells);
for (const [sourceHeight, expectedHeight] of [[45, 49], [50, 54]]) {
  tallTotalMetrics['total:value'] = { width: 48, height: sourceHeight };
  assert.equal(legacyCardScoreLayout(279.04, 1, 0.58, tallTotalMetrics, 13, compactCells).cellHeight, expectedHeight, 'upright total height can also grow compact row when necessary');
}
const measureEvent = (width, height = 16) => ({ nativeEvent: { lines: [{ width, height }] } });
let measurement = { key: '1:100.00', widths: {} };
measurement = recordLegacyScoreMeasurement(measurement, measurement.key, 'overall:value', 39.05, 16);
assert.deepEqual(measurement.widths['overall:value'], { width: 40, height: 16 }, 'native fractional glyph bounds round upward');
assert.strictEqual(recordLegacyScoreMeasurement(measurement, measurement.key, 'overall:value', 39.05, 16), measurement, 'same native geometry does not create a state loop');
for (const invalid of [NaN, 0, Infinity, 10000, null, measureEvent(20)]) {
  assert.strictEqual(recordLegacyScoreMeasurement(measurement, measurement.key, 'overall:value', invalid, 16), measurement, 'state helper accepts captured width scalar only');
  assert.strictEqual(recordLegacyScoreMeasurement(measurement, measurement.key, 'overall:value', 39.05, invalid), measurement, 'state helper accepts captured height scalar only');
}
assert.strictEqual(recordLegacyScoreMeasurement(measurement, '2:100.00', 'overall:value', 75.11, 32), measurement, 'stale native text callbacks cannot overwrite current geometry');

// Execute the real JSX and hooks with native hosts substituted, including
// effect cleanup, async replies and prop changes. This is not device evidence.
let hooks = [], cursor = 0, effects = [], deferUpdaters = false, stateQueue = [];
const react = {
  createElement: (type, props, ...children) => ({ type, props: { ...props, children } }),
  useState(initial) { const i = cursor++; if (!(i in hooks)) hooks[i] = initial;
    return [hooks[i], next => {
      if (deferUpdaters && typeof next === 'function') stateQueue.push(() => { hooks[i] = next(hooks[i]); });
      else hooks[i] = typeof next === 'function' ? next(hooks[i]) : next;
    }]; },
  useEffect(effect, deps) { const i = cursor++, previous = hooks[i];
    if (!previous || deps.some((value, j) => value !== previous.deps[j])) {
      previous?.cleanup?.(); const record = { deps }; hooks[i] = record;
      effects.push(() => { record.cleanup = effect(); });
    }
  },
};
const cache = new Map();
function load(relative) {
  const file = path.resolve(root, relative);
  if (cache.has(file)) return cache.get(file).exports;
  const mod = new Module(file, module); mod.filename = file; mod.paths = Module._nodeModulePaths(path.dirname(file)); cache.set(file, mod);
  mod.require = request => {
    if (request.endsWith('sampleNotePresentation')) return require(path.resolve(path.dirname(file), request));
    if (request === 'react') return react;
    if (request === 'react-native') return { View: 'View', Pressable: 'Pressable', ScrollView: 'ScrollView', Modal: 'Modal', StyleSheet: { create: value => value } };
    if (request.endsWith('TypographyAuditText')) return { TypographyAuditText: 'Text' };
    if (request.endsWith('full_page_button')) return { full_page_button: 'FullPageButton' };
    if (request.endsWith('AppIcon')) return { AppIcon: 'AppIcon' };
    if (request.endsWith('IconButton')) return { IconButton: 'IconButton', CloseButton: 'CloseButton' };
    if (request.endsWith('sessionDetails')) return { getProcessLabel: () => 'Washed (Wet)' };
    if (request.startsWith('.')) return load(path.relative(root, path.resolve(path.dirname(file), request + '.js')));
    return require(request);
  };
  mod._compile(transformSync(fs.readFileSync(file, 'utf8'), { filename: file, babelrc: false, configFile: false,
    plugins: ['@babel/plugin-transform-react-jsx', '@babel/plugin-transform-modules-commonjs'] }).code, file);
  return mod.exports;
}
const { LegacySampleCard } = load('src/features/forms/legacy/LegacySampleCard.js');
const { typography } = load('src/theme/typography.js');
assert.deepEqual([typography.text_sample_score.fontSize, typography.text_sample_score.fontWeight, typography.text_sample_score.lineHeight], [13, '700', 16]);
assert.equal(typography.text_sample_score.backgroundColor, 'transparent');
assert.equal(typography.text_caption.fontSize, 12, 'caption token stays unchanged');
assert.equal(typography.text_primary_metric.fontSize, 44, 'global primary metric stays unchanged despite the scoped Legacy final-score style');
function expandFunctions(node) {
  if (Array.isArray(node)) return node.map(expandFunctions);
  if (!node || typeof node !== 'object') return node;
  if (typeof node.type === 'function') return expandFunctions(node.type(node.props));
  return { ...node, props: { ...node.props, children: expandFunctions(node.props.children) } };
}
function findAll(node, test) {
  if (Array.isArray(node)) return node.flatMap(child => findAll(child, test));
  if (!node || typeof node !== 'object') return [];
  return [...(test(node) ? [node] : []), ...findAll(node.props?.children, test)];
}
const strings = tree => JSON.stringify(tree);
let props, tree;
function render() { cursor = 0; tree = expandFunctions(LegacySampleCard(props)); return tree; }
function runEffects() { const pending = effects; effects = []; pending.forEach(effect => effect()); }
const flush = async () => { for (let i = 0; i < 8; i++) await Promise.resolve(); };
function deferred() { let resolve, reject; const promise = new Promise((yes, no) => { resolve = yes; reject = no; }); return { promise, resolve, reject }; }
const findButton = label => findAll(tree, node => node.props?.accessibilityLabel === label)[0];
const flatStyle = value => (Array.isArray(value) ? value.flat(Infinity) : [value]).filter(Boolean).reduce((all, style) => ({ ...all, ...style }), {});
function drainStateQueue() { while (stateQueue.length) stateQueue.shift()(); }
function deliverPooled(handler, width, height = 16) {
  let released = false;
  const event = { get nativeEvent() { if (released) throw Error('pooled native event accessed after release'); return { lines: [{ width, height }] }; } };
  handler(event); released = true;
}

async function main() {
  let reads = 0, opens = 0, removes = 0;
  const first = deferred();
  props = { formPin: { f: 2, ...resolveForm(PROFILE, 2).identity }, sample: { id: 'sample-a', sampleCode: 'A1', coffeeNameOrigin: 'Test Coffee' }, index: 0,
    status: { hasAnyFeedback: true }, sessionId: 'session-a', refreshKey: 0, scale: 0.58,
    onPress: () => opens++, onRemove: id => { assert.equal(id, 'sample-a'); removes++; }, canRemove: true, showRemove: true,
    readSavedAssessment: () => { reads++; return first.promise; } };
  render(); assert(strings(tree).includes('Loading saved assessment')); runEffects(); await flush(); assert.equal(reads, 1);
  first.resolve(saved()); await flush(); render();
  assert(strings(tree).includes('Total score: 86.00'));
  const summaryNodes = () => findAll(tree, node => node.type === 'Text' && flatStyle(node.props?.style).textAlign === 'right');
  assert.equal(summaryNodes()[0].props.children[0], 'Adapted · 1 cup');
  assert.deepEqual([flatStyle(summaryNodes()[0].props.style).fontSize, flatStyle(summaryNodes()[0].props.style).fontWeight], [12, '600']);
  assert(!strings(tree).includes(saved().result.label), 'collapsed card uses only the compact label');
  const probes = () => findAll(tree, node => node.type === 'Text' && typeof node.props.onTextLayout === 'function');
  const probe = (index, caption = false) => probes()[index * 2 + (caption ? 1 : 0)];
  function measureCurrent(factor = 1) {
    for (let i = 0; i < 8; i++) {
      deliverPooled(probe(i).props.onTextLayout, glyphWidth(probe(i).props.children[0], factor), 16 * factor);
      deliverPooled(probe(i, true).props.onTextLayout, (i === 7 ? 37 : 22) * factor, 16 * factor);
    }
    drainStateQueue(); render();
  }
  const currentMetricState = () => hooks.find(value => value?.widths);
  const metricIndex = hooks.findIndex(value => value?.widths);
  const oldPatternKey = JSON.stringify([1, ...Array(7).fill('8.00'), '86.00']);
  hooks[metricIndex] = { key: oldPatternKey, widths: { 'fragrance_aroma:value': 28 } };
  render();
  assert(currentMetricState().key.includes(LEGACY_SCORE_PATTERN) && currentMetricState().key.includes('13') && currentMetricState().key.includes('700'), 'Fast Refresh keys include pattern/font/orientation identity');
  assert.deepEqual(currentMetricState().widths, {}, 'old upright 12pt metrics are invalidated before committing the new pattern');
  assert.equal(probes().length, 16, 'each displayed value and caption has a same-style unconstrained probe');
  const hidden = findAll(tree, node => node.props?.importantForAccessibility === 'no-hide-descendants')[0];
  assert.equal(hidden.props.accessible, false); assert.equal(hidden.props.accessibilityElementsHidden, true);
  assert.equal(hidden.props.pointerEvents, 'none'); assert.equal(hidden.props.style.width, 10000);
  assert.equal(hidden.props.style.opacity, 0, 'probes do not appear or receive interaction');
  const oldQualityCallback = probe(0).props.onTextLayout;
  deferUpdaters = true;
  measureCurrent(); // every event is released BEFORE its queued updater runs
  const qualityCell = findAll(tree, node => node.props?.accessibilityLabel === 'Fragrance / Aroma: 8.00')[0];
  assert.equal(qualityCell.props.style.width, 25, 'rotated quality column uses native text height and upright caption width');
  const rotations = findAll(tree, node => flatStyle(node.props?.style).transform?.some(transform => transform.rotate === '90deg'));
  assert.equal(rotations.length, 7, 'exactly seven whole numeric frames rotate clockwise');
  const frame = flatStyle(rotations[0].props.style);
  assert.equal(frame.width, 32); assert.equal(frame.height, 17);
  assert.equal(frame.marginLeft, -16); assert.equal(frame.marginTop, -8.5);
  const compactTotal = findAll(tree, node => node.props?.accessibilityLabel === 'Total score: 86.00')[0];
  assert.equal(findAll(compactTotal, node => flatStyle(node.props?.style).transform).length, 0, 'compact total remains upright');
  const compactTotalText = findAll(compactTotal, node => node.type === 'Text' && node.props.children[0] === '86.00')[0];
  assert.deepEqual([flatStyle(compactTotalText.props.style).fontSize, flatStyle(compactTotalText.props.style).fontWeight], [13, '700']);
  assert.equal(compactTotal.props.style.width, 56);
  const stableMeasurement = hooks.find(value => value?.widths);
  deliverPooled(probe(0).props.onTextLayout, 30.3989, 16); drainStateQueue();
  assert.strictEqual(hooks.find(value => value?.widths), stableMeasurement, 'queued duplicate native measurements retain state identity');
  probe(0).props.onTextLayout({ nativeEvent: { lines: [{ width: 20 }, { width: 10 }] } }); drainStateQueue();
  assert.strictEqual(hooks.find(value => value?.widths), stableMeasurement, 'multiline pooled input does not become a false narrow measurement');
  probe(0).props.onTextLayout({ nativeEvent: { lines: [{ width: { value: 20 } }] } }); drainStateQueue();
  assert.strictEqual(hooks.find(value => value?.widths), stableMeasurement, 'nonprimitive native width never enters deferred measurement state');
  probe(0).props.onTextLayout({ nativeEvent: { lines: [{ width: 30, height: { value: 16 } }] } }); drainStateQueue();
  assert.strictEqual(hooks.find(value => value?.widths), stableMeasurement, 'nonprimitive native height never enters deferred measurement state');
  deliverPooled(oldQualityCallback, 20, 4); // queued before new scale is rendered
  props = { ...props, fontScale: 2 }; render();
  drainStateQueue(); render();
  assert(findAll(tree, node => node.props?.accessibilityLabel === 'Fragrance / Aroma: 8.00')[0].props.style.width >= 75, 'late old width/height updater cannot shrink current fallback');
  measureCurrent(2);
  assert.equal(findAll(tree, node => node.props?.accessibilityLabel === 'Fragrance / Aroma: 8.00')[0].props.style.width, 47);
  assert.equal(currentMetricState().widths['fragrance_aroma:value'].height, 32, 'native height already includes OS text scaling');
  deferUpdaters = false;
  const allText = findAll(tree, node => node.type === 'Text');
  assert(allText.every(node => node.props.allowFontScaling !== false && !node.props.adjustsFontSizeToFit && node.props.ellipsizeMode == null), 'no scaling disable, shrink-to-fit or clipping/ellipsis remedy');
  const header = findAll(tree, node => node.type === 'Pressable' && node.props.accessibilityLabel?.startsWith('Open Legacy sample'));
  assert.equal(header.length, 2, 'header and score row can open tasting'); header.forEach(button => button.props.onPress()); assert.equal(opens, 2);
  findButton('Expand sample A1').props.onPress(); render(); runEffects();
  assert.equal(reads, 1, 'expanding does not reread or write'); assert.equal(opens, 2);
  const rendered = strings(tree);
  for (const label of ['Coffee name / Origin', 'Process', 'Fragrance / Aroma', 'General notes', 'Defect notes', 'Cup assessment', 'Final score']) assert(rendered.includes(label), label);
  assert.equal(findAll(tree, node => node.type === 'Text' && flatStyle(node.props.style).fontSize === 30 && node.props.children[0] === '86.00').length, 1, 'expanded final result uses scoped CVA30pt style, not the compact numeric token');
  assert(!rendered.includes('Roast notes')); assert(!rendered.includes('Even roast'), 'stored field without a visible input adds no summary box');
  assert(!rendered.includes(saved().result.label), 'closed score information keeps long provenance off the card');
  findButton('About this score').props.onPress(); render();
  assert(strings(tree).includes(saved().result.label), 'full canonical label remains reachable on demand');
  findButton('Done').props.onPress(); render();
  assert(!rendered.includes('UNCOMMITTED_SECRET'));
  findButton('Remove sample A1').props.onPress(); assert.equal(removes, 1); assert.equal(opens, 2, 'removal does not open tasting');

  const old = deferred(), newer = deferred(); let call = 0;
  props = { ...props, readSavedAssessment: () => (++call === 1 ? old.promise : newer.promise), status: { hasAnyFeedback: true } };
  render(); assert(!strings(tree).includes('Floral aroma'), 'changed source hides old snapshot immediately'); runEffects(); await flush();
  assert.equal(summaryNodes().length, 0, 'loading a new snapshot hides the old physical count');
  props = { ...props, status: { hasAnyFeedback: true } }; // same ratings, new note-only snapshot
  render(); runEffects(); await flush();
  const edited = saved(); edited.response.aroma_qualities = 'NEW_NOTE'; newer.resolve(edited); await flush(); render();
  assert(strings(tree).includes('NEW_NOTE'));
  old.resolve(saved()); await flush(); render(); assert(strings(tree).includes('NEW_NOTE'), 'late reply cannot overwrite newer response');

  props = { ...props, inactive: true }; render(); runEffects();
  assert(strings(tree).includes('Scan cup to include in your tasting'));
  assert(!strings(tree).includes('NEW_NOTE')); assert(!strings(tree).includes('Total score'));
  assert.equal(summaryNodes().length, 0, 'inactive cards hide scored cup-count labels');
  assert.equal(findAll(tree, node => node.props?.accessibilityState?.expanded != null).length, 0);
  const before = call; await flush(); assert.equal(call, before, 'inactive card never starts a read');

  props = { ...props, inactive: false, sessionId: 'session-b', sample: { ...props.sample, id: 'sample-b' }, readSavedAssessment: () => Promise.reject(Error('PRIVATE_DIAGNOSTIC')) };
  render(); runEffects(); await flush(); render();
  assert(strings(tree).includes('Saved assessment unavailable.')); assert(!strings(tree).includes('PRIVATE_DIAGNOSTIC')); assert(!strings(tree).includes('NEW_NOTE'));
  assert.equal(summaryNodes().length, 0, 'failed reads do not preserve old cup-count labels');
  const retryButton = findAll(tree, node => node.type === 'Pressable' && strings(node).includes('Retry'))[0];
  props = { ...props, readSavedAssessment: () => Promise.resolve({ response: { notes: 'Recovered committed note' }, complete: false }) };
  retryButton.props.onPress(); render(); runEffects(); await flush(); render();
  assert(strings(tree).includes('Recovered committed note')); assert(!strings(tree).includes('Final score'));
  assert.equal(findAll(tree, node => node.props?.accessibilityLabel === 'About this score').length, 0, 'draft has no score info control');
  props = { ...props, sessionId: null }; render(); runEffects(); assert(!strings(tree).includes('Recovered committed note'), 'unsaved/DRAFT read suppression clears loaded data');

  const maximum = saved(5); maximum.response.quality_ratings = Object.fromEntries(fields.map(key => [key, 40]));
  maximum.result = scoreResponse({ profile: PROFILE, f: 2, identity, cup_count: 5, response: maximum.response }, { profile: PROFILE, f: 2, identity });
  props = { ...props, sessionId: 'session-max', fontScale: 1, readSavedAssessment: () => Promise.resolve(maximum) };
  render(); runEffects(); await flush(); render();
  assert.equal(findAll(tree, node => node.props?.accessibilityLabel?.match(/^(Fragrance \/ Aroma|Flavour|Aftertaste|Acidity|Body|Balance|Overall): 10\.00$/)).length, 7);
  assert(strings(tree).includes('Total score: 100.00'), 'all longest values remain exact');
  findButton('About this score').props.onPress(); render();
  assert(strings(tree).includes(maximum.result.quality_scale_provenance.note), 'extended-scale provenance is reachable in score information');
  findButton('Done').props.onPress(); render();
  const oldTotalCallback = probe(7).props.onTextLayout;
  for (const total of ['-20.00', '0.00', '-0.00']) {
    props = { ...props, readSavedAssessment: () => Promise.resolve({ ...maximum, result: { ...maximum.result, display_score: total } }) };
    render(); runEffects(); await flush(); render();
    oldTotalCallback(measureEvent(10)); render();
    const actual = probe(7); assert.equal(actual.props.children[0], total, `${total} is measured without losing signs/zero`);
    measureCurrent();
    assert(strings(tree).includes(`Total score: ${total}`));
    findButton('About this score').props.onPress(); render();
    assert(strings(tree).includes(maximum.result.label), 'zero/negative canonical explanation remains reachable');
    findButton('Done').props.onPress(); render();
    const totalCell = findAll(tree, node => node.props?.accessibilityLabel === `Total score: ${total}`)[0];
    assert(totalCell.props.style.width >= 56, 'upright total retains its approved minimum for negative, zero and signed zero');
    const totalBox = findAll(totalCell, node => flatStyle(node.props?.style).borderWidth === 1)[0];
    assert(flatStyle(totalBox.props.style).height >= 48);
  }

  // A rating may gain a digit without changing total. Its measurement context
  // must still change, and late width events from the old rating must be inert.
  const sameTotalBase = { ...maximum, response: { ...maximum.response, quality_ratings: { ...maximum.response.quality_ratings, fragrance_aroma: 34 } } };
  sameTotalBase.result = scoreResponse({ profile: PROFILE, f: 2, identity, cup_count: 5, response: sameTotalBase.response }, { profile: PROFILE, f: 2, identity });
  props = { ...props, readSavedAssessment: () => Promise.resolve(sameTotalBase) };
  render(); runEffects(); await flush(); render(); measureCurrent();
  const beforeEdit = probe(0).props.onTextLayout;
  const changed = { ...sameTotalBase, response: { ...sameTotalBase.response, quality_ratings: { ...sameTotalBase.response.quality_ratings, fragrance_aroma: 40, flavor: 34 } } };
  assert.equal(scoreResponse({ profile: PROFILE, f: 2, identity, cup_count: 5, response: changed.response }, { profile: PROFILE, f: 2, identity }).display_score, sameTotalBase.result.display_score, 'rating-length swap really preserves the total');
  props = { ...props, readSavedAssessment: () => Promise.resolve(changed) };
  render(); runEffects(); await flush(); render();
  deferUpdaters = true;
  measureCurrent();
  deliverPooled(beforeEdit, 10); drainStateQueue(); render();
  assert.deepEqual(currentMetricState().widths['fragrance_aroma:value'], { width: 40, height: 16 }, 'same-total value changes reject old queued width and height');
  for (const row of ownerRows) {
    const ownerSnapshot = { ...maximum, response: { ...maximum.response, quality_ratings: Object.fromEntries(fields.map((key, i) => [key, Number(row.values[i]) * 4])) }, result: { ...maximum.result, display_score: row.total } };
    props = { ...props, fontScale: 1, readSavedAssessment: () => Promise.resolve(ownerSnapshot) };
    render(); runEffects(); await flush(); drainStateQueue(); render();
    measureCurrent();
    const scroll = findAll(tree, node => node.type === 'ScrollView')[0];
    scroll.props.onLayout({ nativeEvent: { layout: { width: 267.44 } } }); render();
    assert.equal(findAll(tree, node => node.type === 'ScrollView')[0].props.showsHorizontalScrollIndicator, false, 'actual component owner row fits 320pt once released-event native metrics settle');
    assert(strings(tree).includes(`Total score: ${row.total}`));
  }

  const staleCount = deferred();
  props = { ...props, readSavedAssessment: () => staleCount.promise };
  render(); runEffects(); await flush(); assert.equal(summaryNodes().length, 0);
  props = { ...props, readSavedAssessment: () => Promise.resolve(saved(5)) };
  render(); runEffects(); await flush(); render();
  assert.equal(summaryNodes()[0].props.children[0], '5 cups', 'fresh validated count replaces earlier non-five labels');
  staleCount.resolve(saved(1)); await flush(); render();
  assert.equal(summaryNodes()[0].props.children[0], '5 cups', 'late earlier count cannot overwrite current label');

  // Full expanded actual JSX: source-local coloured descriptors, existing
  // neutral defect glyphs/cups, unchanged canonical components and no writes.
  deferUpdaters = false;
  const rich = saved(2);
  Object.assign(rich.response, { aroma_qualities: 'Floral floral and apple, unknown floral description.',
    notes: 'Apple apple strawberry and a mystery descriptor.', roast_level_note: 'Flat dull roast.',
    defect_description: 'Shared bean or roast description.', clean_cups: [],
    bean_defect_type_masks: { phenolic: [1, 2], otherBean: [2] },
    roast_defect_type_masks: { baked: [1] }, scored_defect: { kind: 'taint', affected_cups: [1, 2] } });
  rich.result = scoreResponse({ profile: PROFILE, f: 2, identity, cup_count: 2, response: rich.response }, { profile: PROFILE, f: 2, identity });
  assert.equal(rich.result.ok, true);
  rich.recoveryDraft = { response: { notes: 'RECOVERY_STRAWBERRY_SECRET', aroma_qualities: 'RECOVERY_FLORAL_SECRET' } };
  const savedBytes = JSON.stringify(rich);
  const freeze = value => { if (value && typeof value === 'object') { Object.values(value).forEach(freeze); Object.freeze(value); } };
  freeze(rich);
  let richReads = 0;
  props = { ...props, status: { hasAnyFeedback: true }, readSavedAssessment: () => { richReads++; return Promise.resolve(rich); } };
  render(); runEffects(); await flush(); render();
  const sections = () => findAll(tree, node => node.type === 'View' && flatStyle(node.props?.style).borderTopWidth === 1);
  const textValues = node => findAll(node, child => child.type === 'Text').map(child => child.props.children[0]);
  const sectionNames = sections().map(section => textValues(section)[0]);
  assert.deepEqual(sectionNames, ['Coffee name / Origin', 'Fragrance / Aroma', 'General notes', 'Bean defects', 'Cup assessment', 'Roast defects', 'Defect notes', 'Final score']);
  const byTitle = title => sections().find(section => textValues(section)[0] === title);
  assert(textValues(byTitle('Coffee name / Origin')).includes('Process'));
  const pillColours = title => findAll(byTitle(title), node => node.type === 'View')
    .map(node => flatStyle(node.props?.style).backgroundColor).filter(colour => /^#[0-9a-f]{6}$/i.test(colour));
  assert.deepEqual(pillColours('Fragrance / Aroma'), ['#E61E8A', '#66BB6A'], 'aroma-only dictionary matches preserve recorded colours and deduplicate repeats');
  assert.deepEqual(pillColours('General notes'), ['#66BB6A', '#E63946'], 'general-note pills stay with their source; apple may occur independently in both notes');
  assert(!strings(tree).includes(rich.response.roast_level_note), 'filled hidden roast source remains stored but not displayed');
  assert(textValues(byTitle('General notes')).includes(rich.response.notes), 'unknown descriptors remain fully in original text');
  assert(!strings(byTitle('General notes')).includes('floral'), 'aroma descriptors do not migrate to general notes');
  for (const [title, icon, label] of [['Bean defects', 'defect-phenolic', 'Phenolic · Cups 1, 2'], ['Bean defects', 'defect-other-bean', 'Other · Cup 2'], ['Roast defects', 'defect-baked', 'Baked · Cup 1']]) {
    assert(textValues(byTitle(title)).includes(label));
    const sharedPill = findAll(byTitle(title), node => node.type === 'View' && node.props.accessibilityLabel === label)[0];
    assert(sharedPill?.props.accessible); assert.equal(sharedPill.props.accessibilityRole, undefined, 'real shared pill preserves exact cup label as a display-only group');
    assert.equal(findAll(byTitle(title), node => node.type === 'AppIcon' && node.props.name === icon).length, 1);
    assert(!pillColours(title).includes('#E63946'), 'defect pills remain neutral, never flavour coloured');
  }
  assert(textValues(byTitle('Bean defects')).includes('Taint · Cups 1, 2'), 'severity and affected cups remain explicit independently of descriptive type');
  assert.equal(textValues(tree).filter(value => value === 'Defect deduction').length, 1, 'canonical deduction is not duplicated under Bean defects');
  assert(textValues(byTitle('Defect notes')).includes(rich.response.defect_description));
  assert(!strings(byTitle('Bean defects')).includes(rich.response.defect_description), 'shared defect description is never bean-attributed');
  assert(textValues(byTitle('Roast defects')).includes('Recorded observation · no score deduction'));
  const canonicalView = legacyCardPresentation(rich);
  for (const check of canonicalView.checks) assert(textValues(byTitle('Cup assessment')).includes(check.value));
  assert(textValues(byTitle('Final score')).includes(rich.result.display_score));
  assert(!textValues(byTitle('Final score')).includes(rich.result.label));
  findButton('About this score').props.onPress(); render();
  assert(strings(tree).includes(rich.result.label), 'exact canonical final label reachable on demand');
  findButton('Done').props.onPress(); render();
  assert(!strings(tree).includes('RECOVERY_')); assert.equal(JSON.stringify(rich), savedBytes, 'presentation leaves all response/result/recovery bytes untouched');
  assert.equal(richReads, 1, 'notes/icons/pills add no repository calls');

  // All dismissals and lifetime boundaries execute the real shared dialog.
  for (const dismissal of ['Done', 'Close score information', 'Dismiss score information', 'native-back']) {
    findButton('About this score').props.onPress({ stopPropagation() {} }); render();
    assert.equal(findAll(tree, node => node.type === 'Modal').length, 1);
    assert(findAll(tree, node => node.type === 'ScrollView' && flatStyle(node.props.style).flexShrink === 1).length, 'explanation has a shrinkable scroll body');
    if (dismissal === 'native-back') findAll(tree, node => node.type === 'Modal')[0].props.onRequestClose();
    else findButton(dismissal).props.onPress({ stopPropagation() {} });
    render(); assert.equal(findAll(tree, node => node.type === 'Modal').length, 0);
    assert(!strings(tree).includes(rich.result.label));
  }
  findButton('About this score').props.onPress(); render();
  findButton('Collapse sample A1').props.onPress(); render();
  findButton('Expand sample A1').props.onPress(); render();
  assert.equal(findAll(tree, node => node.type === 'Modal').length, 0, 'collapse/reopen never revives information');
  findButton('About this score').props.onPress(); render();
  const lateRich = deferred();
  props = { ...props, refreshKey: 'refresh-rich', readSavedAssessment: () => lateRich.promise };
  render(); assert.equal(findAll(tree, node => node.type === 'Modal').length, 0, 'snapshot replacement immediately suppresses old information'); runEffects(); await flush();
  for (const secret of ['Floral floral', 'Phenolic · Cups', 'Flat dull roast', 'Shared bean or roast description.', '#E61E8A']) assert(!strings(tree).includes(secret), 'new context hides previous note/pill/defect during loading');
  props = { ...props, sample: { ...props.sample, id: 'new-sample' }, readSavedAssessment: () => Promise.resolve({ response: { notes: 'Plain draft note' }, complete: false }) };
  render(); runEffects(); await flush(); render();
  lateRich.resolve(rich); await flush(); render();
  assert(strings(tree).includes('Plain draft note')); assert(!strings(tree).includes('Floral floral')); assert(!strings(tree).includes('Final score'));
  assert(!strings(tree).includes('Roast notes'), 'unused source never adds a note surface');
  props = { ...props, inactive: true }; render(); runEffects(); assert(!strings(tree).includes('Plain draft note'));
  // Stage1: persistent core notes with truthful current-read placeholders.
  props = { ...props, inactive: false };
  const noteTitles = ['Fragrance / Aroma', 'General notes', 'Defect notes'];
  const noteTexts = () => noteTitles.map(title => textValues(byTitle(title)).slice(1));
  for (const response of [null, {}, { aroma_qualities: '', notes: '' }, { aroma_qualities: '  \n ', notes: '\t ' }]) {
    let emptyReads = 0;
    const snapshot = { response, complete: false, recoveryDraft: { notes: 'UNSAVED_APPLE', aroma_qualities: 'UNSAVED_FLORAL' } };
    const beforeBytes = JSON.stringify(snapshot);
    props = { ...props, readSavedAssessment: () => { emptyReads++; return Promise.resolve(snapshot); } };
    render(); assert.deepEqual(noteTexts(), Array(3).fill(['Loading saved notes…']), 'both note sections persist while current read is in flight');
    assert(!strings(tree).includes('No notes saved yet.'));
    runEffects(); await flush(); render();
    assert.deepEqual(noteTexts(), Array(3).fill(['No notes saved yet.']), 'only a successful current read establishes empty supported fields');
    for (const title of noteTitles) assert.equal(findAll(byTitle(title), node => node.type === 'View' && /^#[0-9a-f]{6}$/i.test(flatStyle(node.props?.style).backgroundColor)).length, 0, 'empty placeholders generate no coloured descriptor pills');
    assert(!strings(tree).includes('UNSAVED_')); assert.equal(JSON.stringify(snapshot), beforeBytes); assert.equal(emptyReads, 1);
  }
  const pendingEmpty = deferred(); let attempts = 0;
  props = { ...props, readSavedAssessment: () => ++attempts === 1 ? pendingEmpty.promise : Promise.resolve({ response: { aroma_qualities: 'Floral retry note', notes: 'Apple retry note' }, complete: false }) };
  render(); runEffects(); await flush(); render();
  assert.deepEqual(noteTexts(), Array(3).fill(['Loading saved notes…']));
  pendingEmpty.reject(Error('PRIVATE_READ_ERROR')); await flush(); render();
  assert.deepEqual(noteTexts(), Array(3).fill(['Saved notes unavailable.']), 'failed read is not presented as empty');
  assert(strings(tree).includes('Saved assessment unavailable.')); assert(!strings(tree).includes('PRIVATE_READ_ERROR')); assert(!strings(tree).includes('No notes saved yet.'));
  findAll(tree, node => node.type === 'Pressable' && strings(node).includes('Retry'))[0].props.onPress(); render();
  assert.deepEqual(noteTexts(), Array(3).fill(['Loading saved notes…']), 'retry hides failed or stale notes immediately');
  runEffects(); await flush(); render();
  assert(noteTexts()[0].includes('Floral retry note')); assert(noteTexts()[1].includes('Apple retry note')); assert.equal(attempts, 2);
  props = { ...props, sessionId: null }; render(); runEffects();
  assert.deepEqual(noteTexts(), Array(3).fill(['Saved notes unavailable.']), 'no current read context cannot certify an empty saved field');
  assert.equal(attempts, 2, 'unavailable context adds no read');
  findButton('Collapse sample A1').props.onPress(); render();
  assert.equal(sections().length, 0, 'collapsed cards retain note suppression');
  findButton('Expand sample A1').props.onPress(); render();
  props = { ...props, inactive: true }; render(); runEffects();
  assert.equal(sections().length, 0, 'inactive cards retain note suppression');
  assert(!strings(tree).includes('Saved notes unavailable.')); assert(!strings(tree).includes('No notes saved yet.'));

  // Shared description preserves original bytes and is independent of selected
  // types. Dedicated roast notes remain a different saved source.
  for (const description of [undefined, null, 42, {}, '', '  \n\t ', '  Apple, shared bean or roast note.\nExact second line.  ']) {
    hooks = []; cursor = 0; effects = []; stateQueue = []; deferUpdaters = false;
    const snapshot = saved(2);
    Object.assign(snapshot.response, { defect_description: description, roast_level_note: 'Dedicated roast source',
      bean_defect_type_masks: {}, roast_defect_type_masks: {} });
    const beforeBytes = JSON.stringify(snapshot); freeze(snapshot); let descriptionReads = 0;
    props = { ...props, inactive: false, defaultExpanded: true, sessionId: 'description-session',
      readSavedAssessment: () => { descriptionReads++; return Promise.resolve(snapshot); } };
    render(); assert(textValues(byTitle('Defect notes')).includes('Loading saved notes…')); runEffects(); await flush(); render();
    const present = typeof description === 'string' && description.trim().length > 0;
    assert(byTitle('Defect notes')); if (!present) assert(textValues(byTitle('Defect notes')).includes('No notes saved yet.'));
    if (present) {
      assert(textValues(byTitle('Defect notes')).includes(description), 'original multiline whitespace bytes preserved');
      assert(!strings(tree).includes('Dedicated roast source'), 'unused saved roast field stays out of summary');
      assert(!byTitle('Roast notes'), 'shared description never becomes roast notes');
      assert.equal(findAll(byTitle('Defect notes'), node => node.type === 'AppIcon').length, 0);
      const names = sections().map(section => textValues(section)[0]);
      assert.deepEqual(names.slice(-3), ['Cup assessment', 'Defect notes', 'Final score']);
      props = { ...props, readSavedAssessment: () => Promise.reject(Error('PRIVATE_DESCRIPTION_ERROR')) };
      render(); assert(!strings(tree).includes(description)); runEffects(); await flush(); render();
      assert(!strings(tree).includes(description)); assert(!strings(tree).includes('PRIVATE_DESCRIPTION_ERROR'));
      props = { ...props, inactive: true }; render(); runEffects(); assert(!strings(tree).includes(description));
    }
    assert.equal(descriptionReads, 1, 'description adds no reads');
    assert.equal(JSON.stringify(snapshot), beforeBytes, 'all source values stay immutable');
  }

  // Normally visible note sources retain exact bytes. Pin transitions cannot
  // resurrect an earlier snapshot before the new request settles (A-B-A).
  hooks = []; cursor = 0; effects = []; stateQueue = [];
  const currentPin = { f: 2, ...resolveForm(PROFILE, 2).identity };
  const completeNotes = saved();
  Object.assign(completeNotes.response, { aroma_qualities: '  Aroma\noriginal  ', notes: '  General original  ',
    roast_level_note: '  Roast original  ', defect_description: '  Shared original  ' });
  freeze(completeNotes); const completeBytes = JSON.stringify(completeNotes); let pinReads = 0; let pinReply = Promise.resolve(completeNotes);
  const pinReader = () => { pinReads++; return pinReply; };
  props = { ...props, inactive: false, defaultExpanded: true, sessionId: 'pin-session', formPin: currentPin, readSavedAssessment: pinReader };
  render(); runEffects(); await flush(); render();
  for (const [title, key] of [['Fragrance / Aroma', 'aroma_qualities'], ['General notes', 'notes'], ['Defect notes', 'defect_description']])
    assert(textValues(byTitle(title)).includes(completeNotes.response[key]));
  assert(!strings(tree).includes('Roast original')); assert(!byTitle('Roast notes'));
  props = { ...props, formPin: { ...currentPin } }; render(); runEffects(); await flush(); render(); assert.equal(pinReads, 1, 'equal scalar pin does not reread');
  const pendingPin = deferred(); pinReply = pendingPin.promise;
  props = { ...props, formPin: { ...currentPin, form_hash: 'unsupported' } }; render(); runEffects(); await flush();
  assert(!strings(tree).includes('Shared original')); assert(!strings(tree).includes('No notes saved yet.'));
  props = { ...props, formPin: currentPin }; render(); assert(!strings(tree).includes('Shared original'), 'A-B-A cannot revive old A before effects');
  assert(textValues(byTitle('Defect notes')).includes('Loading saved notes…'));
  pinReply = Promise.resolve(completeNotes); runEffects(); await flush(); render(); assert(strings(tree).includes('Shared original'));
  pendingPin.resolve({ response: { notes: 'B_LATE_PRIVATE' } }); await flush(); render(); assert(!strings(tree).includes('B_LATE_PRIVATE'));
  assert.equal(JSON.stringify(completeNotes), completeBytes);
  for (const formPin of [null, { ...currentPin, form_version: '2.0.0', form_hash: '2a0c0b02bf2bf2f9c5351d45d19c2083adea1dc704241af234ebca0f0c2440de' }]) {
    props = { ...props, formPin }; render(); runEffects(); await flush(); render();
    for (const title of ['Fragrance / Aroma', 'General notes', 'Roast notes', 'Defect notes']) assert(!byTitle(title), 'unknown/retired pins gain no current fields');
  }

  // Match CVA's mount-only default; later props never override user toggles.
  for (const initial of [undefined, false, true]) {
    hooks = []; cursor = 0; effects = []; stateQueue = []; deferUpdaters = false;
    let mountReads = 0;
    props = { formPin: { f: 2, ...resolveForm(PROFILE, 2).identity }, sample: { id: 'initial', sampleCode: 'A1', coffeeNameOrigin: 'Initial sample' }, index: 0,
      sessionId: 'initial-session', status: { hasAnyFeedback: true }, scale: 0.58,
      readSavedAssessment: () => { mountReads++; return Promise.resolve(saved(2)); }, defaultExpanded: initial };
    render(); runEffects(); await flush(); render();
    assert.equal(sections().length > 0, initial === true, 'only true initial default opens details');
    assert.equal(mountReads, 1, 'initial expansion adds no read');
    findButton(initial === true ? 'Collapse sample A1' : 'Expand sample A1').props.onPress(); render();
    const manuallyExpanded = initial !== true;
    assert.equal(sections().length > 0, manuallyExpanded);
    for (const nextDefault of [false, true]) {
      props = { ...props, defaultExpanded: nextDefault }; render(); runEffects(); await flush(); render();
      assert.equal(sections().length > 0, manuallyExpanded, 'true/false default transitions cannot override manual choice after mount');
      assert.equal(mountReads, 1, 'manual/default changes add no read');
    }
    props = { ...props, status: { hasAnyFeedback: true } }; render(); runEffects(); await flush(); render();
    assert.equal(sections().length > 0, manuallyExpanded, 'saved-status rerender respects manual expansion choice');
  }
  hooks = []; cursor = 0; effects = []; stateQueue = []; let inactiveMountReads = 0;
  props = { ...props, defaultExpanded: true, inactive: true, readSavedAssessment: () => { inactiveMountReads++; return Promise.resolve(saved()); } };
  render(); runEffects(); await flush(); render();
  assert.equal(sections().length, 0); assert.equal(inactiveMountReads, 0);
  assert(!strings(tree).includes('Floral aroma')); assert(!strings(tree).includes('About this score'));
  console.log('PASS Legacy persistent core empty/loading/unavailable/retry/whitespace/read-context notes plus expanded source-local notes/coloured pills/dedup/icons/cups/neutral attribution/canonical components/immutability plus validated physical1/2/5/8 compact labels with safe fallback, canonical expanded/provenance retained, inactive/loading/error/stale-count guards, unchanged rotation/glyph geometry, deferred pooled events and card lifecycle. Software only; native owner acceptance pending.');
}
main().catch(error => { console.error(error); process.exitCode = 1; });
