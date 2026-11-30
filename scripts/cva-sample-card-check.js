#!/usr/bin/env node
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const Module = require('node:module');
const { execFileSync } = require('node:child_process');
const { transformSync } = require('@babel/core');
const { cvaSummaryCells, recordCvaSummaryMeasurement, cvaSummaryLayout, CVA_SCORE_PATTERN } = require('../src/features/cupping/components/cvaScoreSummaryPresentation');
const root = path.resolve(__dirname, '..');
// Read actual exported option/icon constants, so the real card/pill uses the
// production semantic names while native picker controls remain out of scope.
const defectDeclarations = require('@babel/parser').parse(fs.readFileSync(path.join(root, 'src/features/cupping/components/DefectsSection.js'), 'utf8'), { sourceType: 'module', plugins: ['jsx'] })
  .program.body.flatMap(node => node.declaration?.declarations || []);
const defectDefinition = name => defectDeclarations.find(node => node.id.name === name).init;
const defectIcons = Object.fromEntries(defectDefinition('DEFECT_ICON_NAMES').properties.map(property => [property.key.name, property.value.value]));
const defectOptions = name => defectDefinition(name).elements.map(element => Object.fromEntries(element.properties.filter(property => ['key', 'title'].includes(property.key.name)).map(property => [property.key.name, property.value.value])));

const makeScores = values => values.map((score, i) => ({ key: `field-${i}`, label: ['Fr', 'Ar', 'Fl', 'Af', 'Ac', 'Sw', 'Mf', 'Ov'][i], score, isFinal: i % 2 === 0 }));
const scores = makeScores([1, 9, 8, 7, null, '8.00', '', 2]);
scores.forEach(Object.freeze); Object.freeze(scores);
const original = JSON.stringify(scores);
const cells = cvaSummaryCells(scores, 88.75);
assert.deepEqual(cells.map(cell => cell.value), ['1.00', '9.00', '8.00', '7.00', '—', '8.00', '—', '2.00', '88.75']);
assert.deepEqual(cells.slice(0, 8).map(cell => cell.isFinal), scores.map(item => item.isFinal));
assert.equal(JSON.stringify(scores), original, 'formatting never mutates source ratings or flags');
assert.equal(cvaSummaryCells(makeScores([0, 10, 8.25, NaN, undefined, ' ', 'garbage', false]), null).filter(cell => cell.value === '—').length, 8, 'invalid or missing input never becomes a scored zero or quarter-point CVA rating');
for (const [input, text] of [[0, '0.00'], [-0, '-0.00'], [-8.5, '-8.50'], [100, '100.00'], [null, 'P'], [NaN, 'P']]) assert.equal(cvaSummaryCells(scores, input)[8].value, text);

// Corroborating native macOS13-bold/tabular metrics; not exact iOS evidence.
const glyphWidth = (value, factor = 1) => (value === 'P' ? 9 : value === '—' ? 11.71 : value.length === 6 ? 47.71 : value.length === 5 ? 39.06 : 30.40) * factor;
const measuredFor = (rows, factor = 1) => Object.fromEntries(rows.flatMap(cell => [
  [`${cell.key}:value`, { width: Math.ceil(glyphWidth(cell.value, factor)), height: 16 * factor }],
  [`${cell.key}:caption`, { width: Math.ceil((cell.key === 'total' ? 37 : 22) * factor), height: 16 * factor }],
]));
for (const width of [320, 375, 390]) {
  const scale = Math.max(width / 616, 0.58), available = width - 32 - 2 - 32 * scale;
  for (const total of [100, -8.5, 0, null]) {
    const rows = cvaSummaryCells(scores, total), measured = measuredFor(rows);
    const layout = cvaSummaryLayout(available, 1, scale, measured, rows);
    assert(layout.contentWidth <= available + 0.001, `eight+total fit ordinary${width}pt with corroborating glyph metrics`);
    assert.equal(layout.cellHeight, 48); assert.equal(layout.totalWidth, 56);
    for (let i = 0; i < 8; i++) {
      assert(layout.qualityWidth - 2 >= layout.valueBounds[i].height);
      assert(layout.cellHeight - 2 >= layout.valueBounds[i].width);
      assert(layout.qualityWidth - 2 >= measured[`${rows[i].key}:caption`].width);
    }
    const large = cvaSummaryLayout(available, 2, scale, measuredFor(rows, 2), rows);
    assert(large.contentWidth > available, 'genuinely oversized text uses horizontal fallback');
    assert.equal(large.valueBounds[0].height, 33, 'native height is already OS-scaled');
  }
}
let measurement = { key: 'current', bounds: {} };
measurement = recordCvaSummaryMeasurement(measurement, 'current', 'quality-0:value', 30.4, 16);
assert.deepEqual(measurement.bounds['quality-0:value'], { width: 31, height: 16 });
assert.strictEqual(recordCvaSummaryMeasurement(measurement, 'current', 'quality-0:value', 30.4, 16), measurement);
for (const bad of [null, NaN, 0, Infinity, 10000, {}]) {
  assert.strictEqual(recordCvaSummaryMeasurement(measurement, 'current', 'quality-0:value', bad, 16), measurement);
  assert.strictEqual(recordCvaSummaryMeasurement(measurement, 'current', 'quality-0:value', 30.4, bad), measurement);
}
assert.strictEqual(recordCvaSummaryMeasurement(measurement, 'old', 'quality-0:value', 10, 4), measurement);

// Execute actual parent/ScoreRow/new summary JSX, including queued functional
// updates, cleanup and released native synthetic events. No native device claim.
let hooks = [], cursor = 0, effects = [], queue = [], defer = false, fontScale = 1, reads = 0, noteObservations = [], savedDefects = {}, detailRead = null, readLog = [];
const react = {
  createElement: (type, props, ...children) => ({ type, props: { ...props, children } }),
  useState(initial) { const i = cursor++; if (!(i in hooks)) hooks[i] = initial;
    return [hooks[i], next => { const apply = () => { hooks[i] = typeof next === 'function' ? next(hooks[i]) : next; };
      if (defer && typeof next === 'function') queue.push(apply); else apply(); }]; },
  useEffect(effect, deps) { const i = cursor++, old = hooks[i]; if (!old || deps.some((value, j) => value !== old.deps[j])) {
    old?.cleanup?.(); const state = { deps }; hooks[i] = state; effects.push(() => { state.cleanup = effect(); }); } },
};
const cache = new Map();
function compile(file, source) {
  const mod = new Module(file, module); mod.filename = file; mod.paths = Module._nodeModulePaths(path.dirname(file));
  mod.require = request => {
    if (request.endsWith('sampleNotePresentation')) return require(path.resolve(path.dirname(file), request));
    if (request === 'react') return react;
    if (request === 'react-native') return { View: 'View', Text: 'Text', Pressable: 'Pressable', ScrollView: 'ScrollView', Modal: 'Modal',
      useWindowDimensions: () => ({ width: 390, height: 844, fontScale }), StyleSheet: { create: styles => styles } };
    if (request.endsWith('TypographyAuditText')) return { TypographyAuditText: 'Text' };
    if (request.endsWith('full_page_button')) return { full_page_button: 'FullPageButton' };
    if (request.endsWith('AppIcon')) return { AppIcon: 'AppIcon' };
    if (request.endsWith('IconButton')) return { IconButton: 'IconButton', CloseButton: 'CloseButton' };
    if (request === '@expo/vector-icons/AntDesign') return 'AntDesign';
    if (request.endsWith('KeywordPillRow')) return { KeywordPillRow: 'KeywordPillRow' };
    if (request.endsWith('sessionDetails')) return { getProcessLabel: () => 'Washed (Wet)' };
    if (request.endsWith('DefectsSection')) return { BEAN_DEFECT_OPTIONS: defectOptions('BEAN_DEFECT_OPTIONS'), ROAST_DEFECT_OPTIONS: defectOptions('ROAST_DEFECT_OPTIONS'), DEFECT_ICON_NAMES: defectIcons };
    if (request.endsWith('sessionRepository')) return { CUPPING_SCORE_FIELDS: ['Fragrance', 'Aroma', 'Flavour', 'Aftertaste', 'Acidity', 'Sweetness', 'Mouthfeel', 'Overall'],
      getSampleFeedback: async id => { reads++; readLog.push(['feedback', id]); return detailRead ? detailRead('feedback', id) : {}; }, getSampleFlavourObservations: async id => { reads++; readLog.push(['pills', id]); return detailRead ? detailRead('pills', id) : noteObservations; }, getSampleDefects: async id => { reads++; readLog.push(['defects', id]); return detailRead ? detailRead('defects', id) : savedDefects; } };
    if (request.startsWith('.')) return load(path.relative(root, path.resolve(path.dirname(file), request + '.js')));
    return require(request);
  };
  mod._compile(transformSync(source, { filename: file, babelrc: false, configFile: false,
    plugins: ['@babel/plugin-transform-react-jsx', '@babel/plugin-transform-modules-commonjs'] }).code, file);
  return mod.exports;
}
function load(relative) {
  const file = path.resolve(root, relative); if (cache.has(file)) return cache.get(file);
  const exports = compile(file, fs.readFileSync(file, 'utf8')); cache.set(file, exports); return exports;
}
const { ScoreRow, normalizeTotalScore } = load('src/features/style-guide/components/ScoreRow.js');
const { CoffeeSampleCard } = load('src/features/cupping/components/CoffeeSampleCard.js');
const rowFile = path.resolve(root, 'src/features/style-guide/components/ScoreRow.js');
const baseline = compile(rowFile, execFileSync('git', ['show', '5c3d2f7:src/features/style-guide/components/ScoreRow.js'], { cwd: root, encoding: 'utf8' }));
function expand(node) {
  if (Array.isArray(node)) return node.map(expand);
  if (!node || typeof node !== 'object') return node;
  if (typeof node.type === 'function') return expand(node.type(node.props));
  return { ...node, props: { ...node.props, children: expand(node.props.children) } };
}
function all(node, match) {
  if (Array.isArray(node)) return node.flatMap(child => all(child, match));
  if (!node || typeof node !== 'object') return [];
  return [...(match(node) ? [node] : []), ...all(node.props?.children, match)];
}
const style = value => (Array.isArray(value) ? value.flat(Infinity) : [value]).filter(Boolean).reduce((result, next) => ({ ...result, ...next }), {});
const json = node => JSON.stringify(node);
function reset() { hooks = []; cursor = 0; effects = []; queue = []; defer = false; fontScale = 1; }
let props, tree, parent = false;
function render() { cursor = 0; tree = expand(parent ? CoffeeSampleCard(props) : ScoreRow(props)); return tree; }
function drain() { while (queue.length) queue.shift()(); }
function runEffects() { const pending = effects; effects = []; pending.forEach(effect => effect()); }
function pooled(handler, width, height = 16) {
  let released = false;
  const event = { get nativeEvent() { if (released) throw Error('native event reused after release'); return { lines: [{ width, height }] }; } };
  handler(event); released = true;
}
const probes = () => all(tree, node => typeof node.props?.onTextLayout === 'function');
function measure(factor = 1) {
  const items = probes(); assert.equal(items.length, 18);
  items.forEach((node, i) => pooled(node.props.onTextLayout, i % 2 === 0 ? glyphWidth(node.props.children[0], factor) : (i === 17 ? 37 : 22) * factor, 16 * factor));
  drain(); render();
}
const flush = async () => { for (let i = 0; i < 8; i++) await Promise.resolve(); };
async function settleDetails() { runEffects(); await flush(); render(); }
function deferred() { let resolve, reject; const promise = new Promise((yes, no) => { resolve = yes; reject = no; }); return { promise, resolve, reject }; }

async function main() {
  for (const total of [null, '', ' ', 'invalid', '81.25', '1e2', 0, '0', '-8.5', -0]) {
    assert(Object.is(normalizeTotalScore(total), baseline.normalizeTotalScore(total)), 'total normalization remains unchanged');
    const input = { scores, totalScore: total, scale: 0.58 };
    assert.deepEqual(expand(ScoreRow(input)), expand(baseline.ScoreRow(input)), 'absent opt-in preserves exact default rendered tree/styles');
    assert.deepEqual(expand(ScoreRow({ ...input, rotatedSummary: false })), expand(baseline.ScoreRow(input)));
  }
  reset(); props = { scores, totalScore: '88.75', scale: 0.58, rotatedSummary: true };
  render(); defer = true; measure();
  assert.equal(all(tree, node => style(node.props?.style).transform?.some(transform => transform.rotate === '90deg')).length, 8);
  const first = all(tree, node => node.props?.accessibilityLabel === 'Fragrance: 1.00')[0];
  const second = all(tree, node => node.props?.accessibilityLabel === 'Aroma: 9.00')[0];
  const firstBox = all(first, node => style(node.props?.style).borderWidth === 1)[0];
  const secondBox = all(second, node => style(node.props?.style).borderWidth === 1)[0];
  assert.notEqual(style(firstBox.props.style).backgroundColor, style(secondBox.props.style).backgroundColor, 'per-item final fill is preserved');
  const total = all(tree, node => node.props?.accessibilityLabel === 'Total score: 88.75')[0];
  assert.equal(total.props.style.width, 56); assert.equal(all(total, node => style(node.props?.style).transform).length, 0);
  const totalText = all(total, node => node.type === 'Text' && node.props.children[0] === '88.75')[0];
  assert.deepEqual([style(totalText.props.style).fontSize, style(totalText.props.style).fontWeight], [13, '700']);
  assert.equal(style(firstBox.props.style).height, 48);
  const hidden = all(tree, node => node.props?.importantForAccessibility === 'no-hide-descendants')[0];
  assert.equal(hidden.props.accessible, false); assert.equal(hidden.props.accessibilityElementsHidden, true); assert.equal(hidden.props.pointerEvents, 'none');
  const stable = hooks.find(state => state?.bounds);
  pooled(probes()[0].props.onTextLayout, glyphWidth('1.00')); drain(); assert.strictEqual(hooks.find(state => state?.bounds), stable);
  const old = probes()[0].props.onTextLayout; pooled(old, 1, 1);
  fontScale = 2; render(); drain(); render(); measure(2);
  assert.equal(hooks.find(state => state?.bounds).bounds['quality-0:value'].height, 32);
  assert(hooks.find(state => state?.bounds).key.includes(CVA_SCORE_PATTERN));
  for (const raw of ['100.00', '-8.50', '0.00', '-0.00', '', 'invalid']) {
    props = { ...props, totalScore: raw }; render(); pooled(old, 1, 1); drain(); render(); measure(2);
    const expected = cvaSummaryCells(scores, normalizeTotalScore(raw))[8].value;
    assert(json(tree).includes(expected));
  }
  assert(all(tree, node => node.type === 'Text').every(node => node.props.allowFontScaling !== false && !node.props.adjustsFontSizeToFit && node.props.ellipsizeMode == null));

  // Real CoffeeSampleCard, actual opt-in ScoreRow and summary: no new reads or
  // controls, and inactive/blind transitions cannot retain old data in probes.
  reset(); parent = true; let opened = 0, removed = 0;
  const ratings = { Fragrance: 8, Aroma: 7, Flavour: 9, Aftertaste: 8, Acidity: 7, Sweetness: 8, Mouthfeel: 7, Overall: 8 };
  props = { formPin: { f: 1, ...require('../src/features/forms/contract').resolveForm('ndef4-r1', 1).identity }, sessionId: 'session', refreshKey: 0, detailStatusState: 'ready', sample: { id: 'sample', sampleCode: 'A1', cupUUID: 'TAG', coffeeNameOrigin: 'A1', identityHidden: true }, index: 0,
    status: { scoresByField: ratings, hasAnyFeedback: true, finalScore: '88.75' }, scale: 0.58, onOpenSample: () => opened++, onRemove: () => removed++, canRemove: true, showRemove: true };
  render(); runEffects(); await flush(); defer = true; measure();
  assert(json(tree).includes('Fragrance: 8.00')); assert(!json(tree).includes('SECRET_COFFEE')); assert.equal(reads, 0, 'collapsed row adds no persistence read');
  const open = all(tree, node => node.props?.accessibilityLabel === 'Open scoring for sample A1')[0]; open.props.onPress(); assert.equal(opened, 1);
  const remove = all(tree, node => node.props?.accessibilityLabel === 'Remove sample A1')[0]; remove.props.onPress({ stopPropagation() {} }); assert.equal(removed, 1);
  const oldParentProbe = probes()[0].props.onTextLayout;
  props = { ...props, inactive: true }; render(); runEffects(); pooled(oldParentProbe, 1, 1); drain(); render(); measure();
  assert(!json(tree).includes('88.75')); assert(!json(tree).includes('8.00')); assert(!json(tree).includes('Fragrance: 8.00'));
  assert.equal(probes()[16].props.children[0], 'P');
  for (let i = 0; i < 8; i++) assert.equal(probes()[i * 2].props.children[0], '—');
  const disabledOpen = all(tree, node => node.type === 'Pressable' && node.props.accessibilityState?.disabled)[0];
  assert(disabledOpen); assert.equal(reads, 0, 'inactive row makes no descriptor/details reads');
  assert.equal(JSON.stringify(scores), original, 'complete render paths leave inputs immutable');
  // Actual header states; status is a committed repository projection, never
  // inferred from note presence or the selected defect/uniformity sets.
  const ordinary = 'Adapted — five-cup-equivalent Cup App CVA interpretation — independent deductions';
  const five = 'Cup App CVA interpretation — independent deductions';
  const textNodes = value => all(tree, node => node.type === 'Text' && node.props.children[0] === value);
  const base = { ...props, inactive: false, onEditSample: () => {}, sample: { ...props.sample, cupNumber: 2 },
    status: { canonicalCva: true, isComplete: true, finalScore: '88.75', resultLabel: ordinary, scoresByField: ratings } };
  for (const n of [1, 2, 5, 8]) {
    reset(); props = { ...base, sample: { ...base.sample, cupNumber: n }, status: { ...base.status, resultLabel: n === 5 ? five : ordinary } };
    render();
    const label = n === 5 ? '5 cups' : `Adapted · ${n} ${n === 1 ? 'cup' : 'cups'}`;
    assert.equal(textNodes(label).length, 1); assert.equal(textNodes('Saved').length, 1);
    assert.equal(style(textNodes(label)[0].props.style).textAlign, 'right');
    assert.equal(textNodes(ordinary).length, 0, 'ordinary provenance is compact until expanded');
    all(tree, node => node.props?.accessibilityLabel === 'Expand sample')[0].props.onPress(); render(); await settleDetails();
    assert.equal(textNodes(props.status.resultLabel).length, 0, 'full interpretation provenance is hidden until requested');
    all(tree, node => node.props?.accessibilityLabel === 'About this score')[0].props.onPress(); render();
    assert.equal(textNodes(props.status.resultLabel).length, 1, 'full interpretation provenance is reachable on demand');
    all(tree, node => node.props?.accessibilityLabel === 'Done')[0].props.onPress(); render();
    assert.equal(all(tree, node => node.props?.accessibilityLabel === 'Edit sample A1').length, 1);
    assert.equal(all(tree, node => node.props?.accessibilityLabel === 'Remove sample A1').length, 1);
  }
  for (const n of [undefined, null, '2', 0, 9, 2.5]) {
    reset(); props = { ...base, sample: { ...base.sample, cupNumber: n } }; render();
    assert.equal(textNodes(ordinary).length, 1, 'invalid/missing count retains canonical provenance');
    assert(!json(tree).includes('Adapted ·'), 'count never guessed or coerced');
  }
  const warnings = ['Saved under previous Cup App defect rule', 'Saved under previous Cup App rounding calculation',
    'Unsupported saved calculation · total unavailable', `${ordinary} · Unknown future warning`];
  for (const warning of warnings) {
    reset(); props = { ...base, status: { ...base.status, resultLabel: warning } }; render();
    assert.equal(textNodes(warning).length, 1); assert.equal(textNodes('Saved').length, 0);
    props = { ...props, status: { ...props.status, isComplete: false } }; render();
    all(tree, node => node.props?.accessibilityLabel === 'Expand sample')[0].props.onPress(); render(); await settleDetails();
    assert.equal(textNodes(warning).length, 1, 'historical warning remains visible outside information');
    all(tree, node => node.props?.accessibilityLabel === 'About this score')[0].props.onPress(); render();
    assert.equal(textNodes(warning).length, 2, 'full warning remains reachable before completion');
    props = { ...props, inactive: true }; render();
    assert.equal(textNodes(warning).length, 0); assert.equal(textNodes('Saved').length, 0);
    assert.equal(textNodes('88.75').length, 0);
  }
  for (const state of [
    { ...base.status, finalScore: null, isComplete: false, resultLabel: null },
    { ...base.status, finalScore: '', isComplete: true, resultLabel: null },
    { ...base.status, canonicalCva: false },
    { ...base.status, isComplete: false },
  ]) {
    reset(); props = { ...base, status: state }; render(); assert.equal(textNodes('Saved').length, 0);
  }
  reset(); let edited = 0;
  props = { ...base, status: { ...base.status, isComplete: false }, onEditSample: () => edited++ };
  render();
  const edit = all(tree, node => node.props?.accessibilityLabel === 'Edit sample A1')[0];
  assert.equal(edit.props.disabled, false); edit.props.onPress({ stopPropagation() {} }); assert.equal(edited, 1);
  assert.equal(all(tree, node => node.props?.accessibilityLabel === 'Remove sample A1')[0].props.disabled, false);
  props = { ...props, canRemove: false }; render();
  assert.equal(all(tree, node => node.props?.accessibilityLabel === 'Remove sample A1')[0].props.disabled, true);
  reset(); props = { ...base, defaultExpanded: true, status: { ...base.status, isComplete: false, finalScore: null,
    resultLabel: 'Unsupported saved calculation · total unavailable' } }; render(); await settleDetails();
  assert.equal(textNodes('Unsupported saved calculation · total unavailable').length, 1);
  all(tree, node => node.props?.accessibilityLabel === 'About this score')[0].props.onPress(); render();
  assert.equal(textNodes('Unsupported saved calculation · total unavailable').length, 2);
  assert.equal(textNodes('Final Score').length, 1, 'unavailable total retains expanded safety provenance');
  for (const value of [0, -8.5]) {
    reset(); props = { ...base, defaultExpanded: true, status: { ...base.status, finalScore: value } }; render(); await settleDetails();
    assert.equal(textNodes('Saved').length, 1, 'finite canonical zero/negative final is saved');
    const info = all(tree, node => node.props?.accessibilityLabel === 'About this score')[0];
    assert.deepEqual([style(info.props.style).minWidth, style(info.props.style).minHeight], [44, 44]);
    info.props.onPress(); render(); assert.equal(textNodes(ordinary).length, 1);
    all(tree, node => node.props?.accessibilityLabel === 'Done')[0].props.onPress(); render();
  }
  reset(); props = { ...base, status: { ...base.status, isComplete: false }, defaultExpanded: true }; render(); await settleDetails();
  assert.equal(textNodes(ordinary).length, 0, 'ordinary provenance stays on demand before local completion');
  all(tree, node => node.props?.accessibilityLabel === 'About this score')[0].props.onPress(); render();
  assert.equal(textNodes(ordinary).length, 1, 'full provenance reachable without local completion');
  props = { ...props, sample: { ...props.sample, id: 'other', cupNumber: 5 }, status: { isComplete: false, finalScore: null } }; render();
  assert.equal(textNodes('Saved').length, 0); assert.equal(textNodes(ordinary).length, 0); assert(!json(tree).includes('Adapted ·'));
  // Real shared dialog dismissals do not trigger card navigation/removal.
  reset(); props = { ...base, defaultExpanded: true }; render(); await settleDetails();
  for (const dismissal of ['Done', 'Close score information', 'Dismiss score information', 'native-back']) {
    const beforeOpened = opened, beforeRemoved = removed;
    all(tree, node => node.props?.accessibilityLabel === 'About this score')[0].props.onPress({ stopPropagation() {} }); render();
    assert.equal(all(tree, node => node.type === 'Modal').length, 1);
    if (dismissal === 'native-back') all(tree, node => node.type === 'Modal')[0].props.onRequestClose();
    else all(tree, node => node.props?.accessibilityLabel === dismissal)[0].props.onPress({ stopPropagation() {} });
    render(); assert.equal(all(tree, node => node.type === 'Modal').length, 0); assert.equal(textNodes(ordinary).length, 0);
    assert.equal(opened, beforeOpened); assert.equal(removed, beforeRemoved);
  }
  all(tree, node => node.props?.accessibilityLabel === 'About this score')[0].props.onPress(); render();
  all(tree, node => node.props?.accessibilityLabel === 'Collapse sample')[0].props.onPress(); render();
  all(tree, node => node.props?.accessibilityLabel === 'Expand sample')[0].props.onPress(); render(); await settleDetails();
  assert.equal(all(tree, node => node.type === 'Modal').length, 0);
  all(tree, node => node.props?.accessibilityLabel === 'About this score')[0].props.onPress(); render();
  props = { ...props, status: { ...props.status, revision: 42 } }; render();
  assert.equal(all(tree, node => node.type === 'Modal').length, 0, 'revision/status replacement suppresses old information synchronously');
  reset(); noteObservations = [
    { keyword: 'floral', colour: '#E61E8A', sourceField: 'fragrance_aroma' },
    { keyword: 'apple', colour: '#66BB6A', sourceField: 'general_affective_notes' },
  ];
  props = { ...base, defaultExpanded: true, status: { ...base.status, noteGroups: [
    { key: 'fragrance_aroma', label: 'Fragrance / Aroma notes', notes: 'Floral note.' },
    { key: 'general_affective_notes', label: 'General tasting notes', notes: 'Apple note.' },
  ] } };
  render(); runEffects(); await flush(); render();
  const canonicalPills = all(tree, node => node.type === 'KeywordPillRow');
  assert.equal(canonicalPills.length, 2);
  const populatedPills = canonicalPills.filter(row => row.props.pills.length);
  assert.equal(populatedPills.length, 2);
  for (let i = 0; i < populatedPills.length; i++) {
    assert.equal(style(populatedPills[i].props.style).marginTop, 10 * props.scale, 'canonical CVA notes-to-pill gap matches Legacy spacing.sm layout gap');
    assert.deepEqual(populatedPills[i].props.pills, [noteObservations[i]], 'spacing change preserves exact per-source recorded descriptors');
  }
  assert.equal(textNodes('Floral note.').length, 1); assert.equal(textNodes('Apple note.').length, 1);
  for (const selected of [true, false]) {
    reset(); savedDefects = { latest: { overdeveloped: selected, baked: true } };
    props = { ...base, defaultExpanded: true }; render(); runEffects(); await flush(); render();
    const icons = all(tree, node => node.type === 'AppIcon' && node.props.name === 'defect-overdeveloped');
    assert.equal(icons.length, selected ? 1 : 0, 'Overdeveloped semantic icon exists only for its selected roast pill');
    assert.equal(textNodes('Overdeveloped').length, selected ? 1 : 0, 'existing full defect name/selection remains unchanged');
    assert.equal(textNodes('Baked').length, 1, 'other selected roast labels remain untouched');
    if (selected) assert.equal(icons[0].props.role, 'icon_compact');
    props = { ...props, inactive: true }; render();
    assert.equal(all(tree, node => node.type === 'AppIcon' && node.props.name === 'defect-overdeveloped').length, 0, 'inactive card never exposes the selected defect icon');
  }
  reset(); savedDefects = { latest: Object.fromEntries(Object.keys(defectIcons).map(key => [key, true])) };
  const defectBytes = JSON.stringify(savedDefects), readsBeforeDefects = reads;
  Object.freeze(savedDefects.latest); Object.freeze(savedDefects);
  props = { ...base, defaultExpanded: true }; render(); runEffects(); await flush(); render();
  for (const option of [...defectOptions('BEAN_DEFECT_OPTIONS'), ...defectOptions('ROAST_DEFECT_OPTIONS')]) {
    const label = option.title.toLowerCase().replace(/^\w/, letter => letter.toUpperCase());
    const pill = all(tree, node => node.type === 'View' && node.props.accessibilityLabel === label)[0];
    assert(pill, `real shared pill retains full selected CVA type ${label}`);
    assert.equal(all(pill, node => node.type === 'AppIcon' && node.props.name === defectIcons[option.key]).length, 1);
    assert.equal(pill.props.accessible, true); assert.equal(pill.props.accessibilityRole, undefined, 'summary pill remains display-only');
    assert(!label.includes('Cup'), 'CVA adds no unavailable cup metadata');
  }
  assert.equal(JSON.stringify(savedDefects), defectBytes); assert.equal(reads - readsBeforeDefects, 3, 'shared pills add no reads');
  // Freshness uses the actual card/hooks and controlled replies from each
  // unchanged committed reader. Assertions before effects prove render gating.
  reset(); reads = 0; readLog = [];
  const parts = name => ({ feedback: { Fragrance: [{ score: 8, comments: `${name}_HIST_AROMA` }], Flavour: [{ score: 9, comments: `${name}_HIST_FLAVOUR` }] },
    pills: [{ keyword: `${name}_PILL`, colour: '#E61E8A', sourceField: 'fragrance_aroma' }],
    defects: { latest: { overdeveloped: name === 'A', phenolic: name !== 'A', defectDescription: `${name}_DEFECT_NOTE` } } });
  const contexts = Object.fromEntries(['A', 'B', 'C', 'D', 'E'].map(name => [name, parts(name)]));
  const freeze = value => { if (value && typeof value === 'object') { Object.values(value).forEach(freeze); Object.freeze(value); } };
  Object.values(contexts).forEach(freeze); const contextBytes = JSON.stringify(contexts);
  const statusFor = (name, revision) => ({ ...base.status, revision, noteGroups: [
    { key: 'fragrance_aroma', label: 'Fragrance / Aroma notes', notes: `${name}_CANONICAL` },
    { key: 'acidity', label: 'Acidity notes', notes: `${name}_ACIDITY` },
    { key: 'general_affective_notes', label: 'General tasting notes', notes: `${name}_GENERAL` },
  ] });
  const from = name => (kind, id) => { assert.equal(id, props.sample.id); return contexts[name][kind]; };
  const noDetails = name => { for (const marker of [`${name}_CANONICAL`, `${name}_PILL`, `${name}_HIST_AROMA`, `${name}_DEFECT_NOTE`]) assert(!json(tree).includes(marker), `old ${marker} suppressed`); };
  detailRead = from('A'); props = { ...base, sessionId: 'session-A', refreshKey: 0, defaultExpanded: true, status: statusFor('A', 1) };
  render(); assert(json(tree).includes('Loading saved details')); noDetails('A'); await settleDetails();
  assert.equal(reads, 3); assert(json(tree).includes('A_CANONICAL')); assert(json(tree).includes('A_PILL')); assert(!json(tree).includes('A_ACIDITY')); assert(json(tree).includes('A_GENERAL')); assert(json(tree).includes('A_DEFECT_NOTE'));
  for (let i = 0; i < 3; i++) render(); assert.equal(reads, 3, 'unchanged context never loops reads');
  all(tree, node => node.props?.accessibilityLabel === 'About this score')[0].props.onPress(); render();
  props = { ...props, refreshKey: 1, detailStatusState: 'loading' }; render();
  noDetails('A'); assert.equal(all(tree, node => node.type === 'Modal').length, 0); assert(json(tree).includes('Total score: 88.75'), 'header result/permissions remain existing status projection');
  await settleDetails(); assert.equal(reads, 3, 'no child read before fresh parent status');
  const waitingB = Object.fromEntries(['feedback', 'pills', 'defects'].map(key => [key, deferred()]));
  detailRead = kind => waitingB[kind].promise; props = { ...props, detailStatusState: 'ready', status: statusFor('B', 2) }; render();
  noDetails('A'); noDetails('B'); runEffects(); await flush(); assert.equal(reads, 6);
  waitingB.feedback.resolve(contexts.B.feedback); waitingB.pills.resolve(contexts.B.pills); await flush(); render();
  noDetails('B'); assert(json(tree).includes('Loading saved details'), 'partial batches publish nothing');
  detailRead = from('C'); props = { ...props, refreshKey: 2, status: statusFor('C', 3) }; render(); noDetails('B'); await settleDetails();
  assert(json(tree).includes('C_CANONICAL')); assert(json(tree).includes('C_PILL')); assert(!json(tree).includes('Overdeveloped'));
  waitingB.defects.resolve(contexts.B.defects); await flush(); render(); noDetails('B'); assert(json(tree).includes('C_CANONICAL'), 'late older batch cannot overwrite current success');
  const oldD = Object.fromEntries(['feedback', 'pills', 'defects'].map(key => [key, deferred()]));
  detailRead = kind => oldD[kind].promise; props = { ...props, sessionId: 'session-B', sample: { ...props.sample, id: 'sample-D' }, status: statusFor('D', 4) };
  render(); noDetails('C'); runEffects(); await flush(); const beforeInactive = reads;
  props = { ...props, inactive: true }; render(); await settleDetails(); assert.equal(reads, beforeInactive);
  Object.keys(oldD).forEach(key => oldD[key].resolve(contexts.D[key])); await flush(); render(); noDetails('D');
  detailRead = from('E'); props = { ...props, inactive: false, status: statusFor('E', 5) }; render(); noDetails('D'); await settleDetails(); assert(json(tree).includes('E_CANONICAL'));
  const beforeCollapse = reads;
  all(tree, node => node.props?.accessibilityLabel === 'Collapse sample')[0].props.onPress(); render(); await settleDetails(); assert.equal(reads, beforeCollapse);
  all(tree, node => node.props?.accessibilityLabel === 'Expand sample')[0].props.onPress(); render(); noDetails('E'); await settleDetails();
  assert.equal(reads, beforeCollapse + 3, 'reopen uses a fresh batch, not cached payload'); assert(json(tree).includes('E_CANONICAL'));
  detailRead = kind => kind === 'feedback' ? Promise.reject(Error('PRIVATE_READER_FAILURE')) : contexts.D[kind];
  props = { ...props, refreshKey: 3 }; render(); noDetails('E'); await settleDetails();
  assert(json(tree).includes('Close and reopen this card to retry')); assert(!json(tree).includes('PRIVATE_READER_FAILURE')); assert(!json(tree).includes('No notes saved yet.')); noDetails('E'); noDetails('D');
  const afterFailure = reads; render(); await settleDetails(); assert.equal(reads, afterFailure, 'failure has no retry loop');
  all(tree, node => node.props?.accessibilityLabel === 'Collapse sample')[0].props.onPress(); render(); await settleDetails();
  detailRead = from('E'); all(tree, node => node.props?.accessibilityLabel === 'Expand sample')[0].props.onPress(); render(); await settleDetails();
  assert(json(tree).includes('E_CANONICAL')); assert.equal(reads, afterFailure + 3);
  props = { ...props, detailStatusState: 'unavailable' }; render(); noDetails('E'); assert(json(tree).includes('Reopen this session to retry')); const beforeParentFailure = reads;
  await settleDetails(); all(tree, node => node.props?.accessibilityLabel === 'Collapse sample')[0].props.onPress(); render(); await settleDetails();
  all(tree, node => node.props?.accessibilityLabel === 'Expand sample')[0].props.onPress(); render(); await settleDetails();
  assert.equal(reads, beforeParentFailure, 'card toggling cannot repair failed parent status');
  props = { ...props, detailStatusState: 'ready', sessionId: null }; render(); await settleDetails(); assert.equal(reads, beforeParentFailure); assert(json(tree).includes('Saved details unavailable.'));
  props = { ...props, sessionId: 'session-C', status: { ...base.status, canonicalCva: false }, refreshKey: 4 }; detailRead = from('A'); render(); await settleDetails();
  assert(json(tree).includes('A_HIST_AROMA')); assert(json(tree).includes('A_HIST_FLAVOUR'), 'historical note grouping preserved');
  detailRead = from('B'); props = { ...props, status: { ...props.status } }; render(); noDetails('A'); await settleDetails();
  assert(json(tree).includes('B_HIST_AROMA'), 'same-score status replacement refreshes note-only edit');
  detailRead = from('C'); props = { ...props, sessionId: 'same-sample-other-session' }; render(); noDetails('B'); await settleDetails();
  assert(json(tree).includes('C_HIST_AROMA'), 'session identity alone invalidates same-sample context');
  const lateFailure = deferred(); detailRead = kind => kind === 'feedback' ? lateFailure.promise : contexts.A[kind];
  props = { ...props, refreshKey: 5 }; render(); noDetails('C'); runEffects(); await flush();
  all(tree, node => node.props?.accessibilityLabel === 'Collapse sample')[0].props.onPress(); render(); await settleDetails();
  detailRead = from('B'); all(tree, node => node.props?.accessibilityLabel === 'Expand sample')[0].props.onPress(); render(); await settleDetails();
  assert(json(tree).includes('B_HIST_AROMA'));
  lateFailure.reject(Error('LATE_PRIVATE_FAILURE')); await flush(); render();
  assert(json(tree).includes('B_HIST_AROMA')); assert(!json(tree).includes('LATE_PRIVATE_FAILURE')); assert(!json(tree).includes('unavailable. Close'), 'late failed collapsed generation cannot replace newer success');
  assert.equal(JSON.stringify(contexts), contextBytes, 'all committed source payloads remain immutable'); detailRead = null;
  // Shared saved description is optional and neutral, independent of which
  // bean/roast flags exist. Exact text is not a new descriptor source.
  for (const canonicalCva of [true, false]) {
    for (const description of [undefined, null, '', '  \n\t ', '  Apple, burnt roast and a medicinal observation.\nExact second line.  ']) {
      reset(); noteObservations = [];
      const entry = { defectDescription: description }, source = { latest: entry };
      const beforeBytes = JSON.stringify(source); Object.freeze(entry); Object.freeze(source); savedDefects = source;
      props = { ...base, defaultExpanded: true, status: { ...base.status, canonicalCva } };
      const beforeReads = reads; render(); assert.equal(textNodes('Defect notes').length, 0, 'description is hidden until current batch succeeds'); await settleDetails();
      const present = typeof description === 'string' && description.trim().length > 0;
      assert.equal(textNodes('Defect notes').length, 1); if (!present) assert(textNodes('No notes saved yet.').length > 0);
      if (present) {
        assert.equal(textNodes(description).length, 1, 'saved description bytes displayed unchanged');
        const sections = all(tree, node => node.type === 'View' && all(node, child => child.type === 'Text' && child.props.children[0] === 'Defect notes').length && all(node, child => child.type === 'Text' && child.props.children[0] === description).length);
        const ownSection = sections[sections.length - 1];
        assert.equal(all(ownSection, node => node.type === 'KeywordPillRow' || node.type === 'AppIcon').length, 0, 'description never creates pills/icons or category attribution');
        const order = all(tree, node => node.type === 'Text').map(node => node.props.children[0]);
        assert(order.indexOf('Roast Defects') < order.indexOf('Defect notes')); assert(order.indexOf('Defect notes') < order.indexOf('Final Score'));
        assert.equal(all(tree, node => node.props?.accessibilityLabel === 'Overdeveloped').length, 0, 'description visible without selected roast/bean types');
        all(tree, node => node.props?.accessibilityLabel === 'Collapse sample')[0].props.onPress(); render(); assert.equal(textNodes(description).length, 0);
      }
      assert.equal(reads - beforeReads, 3, 'Defect notes adds no read'); assert.equal(JSON.stringify(source), beforeBytes);
    }
  }
  // Actual card: normal visible capture notes intersect pin support; optional
  // category capture stays out of summaries, including when saved.
  const { canonicalize, sha256 } = require('../src/features/forms/contract/canonical');
  const { NOTES } = require('../src/features/cupping/data/cvaResponse');
  const pinFor = name => { const manifest = require(`../src/features/forms/contract/manifests/${name}.json`);
    return { f: 1, form_key: manifest.form_key, form_version: manifest.form_version, form_hash: sha256(canonicalize(manifest)) }; };
  const versions = [['cva-v1', 1], ['cva-v1.1', 2], ['cva-v2', 3], ['cva', 3]];
  detailRead = null; noteObservations = []; savedDefects = {};
  for (const [name, expected] of versions) {
    for (const blank of ['', ' \n\t ']) {
      reset(); noteObservations = []; props = { ...base, formPin: pinFor(name), defaultExpanded: true,
        status: { ...base.status, noteGroups: [...Object.entries(NOTES).map(([key, label]) => ({ key, label: `${label} notes`, notes: blank })),
          { key: 'general_affective_notes', label: 'General tasting notes', notes: name.startsWith('cva-v1') ? 'UNSUPPORTED_GENERAL' : blank },
          { key: 'invented', label: 'UNSUPPORTED_LABEL', notes: 'UNSUPPORTED_TEXT' }] } };
      const beforeReads = reads; render(); assert.equal(textNodes('No notes saved yet.').length, 0);
      await settleDetails(); assert.equal(textNodes('No notes saved yet.').length, expected);
      assert(!json(tree).includes('UNSUPPORTED_'));
      assert(all(tree, node => node.type === 'KeywordPillRow').every(row => row.props.pills.length === 0));
      assert.equal(reads - beforeReads, 3);
    }
  }
  reset(); savedDefects = {}; noteObservations = [];
  props = { ...base, defaultExpanded: true, formPin: pinFor('cva-v1.1'), status: { ...base.status, canonicalCva: false } };
  render(); await settleDetails(); assert.equal(textNodes('No notes saved yet.').length, 3, 'historical summary retains its two sources and supported shared defect');
  assert(all(tree, node => node.type === 'KeywordPillRow').every(row => row.props.pills.length === 0));
  for (const canonicalCva of [true, false]) {
    reset(); const recorded = { keyword: 'independently saved apple', sourceField: canonicalCva ? 'fragrance_aroma' : 'Fragrance', colour: '#66BB6A' };
    noteObservations = [recorded]; props = { ...base, defaultExpanded: true, status: { ...base.status, canonicalCva, noteGroups: [] } };
    render(); await settleDetails();
    const preserved = all(tree, node => node.type === 'KeywordPillRow').flatMap(row => row.props.pills);
    assert.deepEqual(preserved, [recorded], 'empty note text cannot hide independently saved source-matched descriptors');
  }
  reset(); noteObservations = [];
  const filledGroups = Object.entries(NOTES).map(([key, label]) => ({ key, label: `${label} notes`, notes: `  ${key} saved.\nSecond line.  ` }));
  filledGroups.push({ key: 'general_affective_notes', label: 'General tasting notes', notes: '  Mixed general source.  ' });
  filledGroups.forEach(Object.freeze); Object.freeze(filledGroups);
  const filledBytes = JSON.stringify(filledGroups);
  props = { ...base, defaultExpanded: true, status: { ...base.status, noteGroups: filledGroups } };
  savedDefects = { latest: { defectDescription: '  Separate shared defect source.  ' } };
  render(); await settleDetails(); for (const group of filledGroups) assert.equal(textNodes(group.notes).length, ['fragrance_aroma', 'general_affective_notes'].includes(group.key) ? 1 : 0, 'only normal visible capture sources appear, including when hidden categories contain saved text');
  assert.equal(textNodes(savedDefects.latest.defectDescription).length, 1); assert.equal(textNodes('No notes saved yet.').length, 0);
  assert.equal(JSON.stringify(filledGroups), filledBytes);
  // Equal pin objects are stable; changed pin synchronously removes private
  // notes and information, including return to A before B can settle.
  const stableReads = reads; props = { ...props, formPin: { ...base.formPin } }; render(); runEffects(); await flush(); render(); assert.equal(reads, stableReads);
  const latePin = deferred(); detailRead = () => latePin.promise;
  props = { ...props, formPin: pinFor('cva-v1') }; render(); assert(!json(tree).includes('Separate shared defect source')); runEffects(); await flush();
  props = { ...props, formPin: base.formPin }; render(); assert(!json(tree).includes('Mixed general source')); assert.equal(textNodes('No notes saved yet.').length, 0);
  detailRead = null; runEffects(); await flush(); render(); assert.equal(textNodes('  Mixed general source.  ').length, 1);
  latePin.resolve({}); await flush(); render(); assert.equal(textNodes('  Mixed general source.  ').length, 1);
  for (const formPin of [null, { ...base.formPin, form_hash: 'unknown' }]) {
    props = { ...props, formPin, status: { ...base.status, noteGroups: [] } }; render(); await settleDetails();
    assert.equal(textNodes('No notes saved yet.').length, 0, 'unknown pin gains no current note skeleton');
  }
  console.log('PASS CVA header saved/draft/count1/2/5/8/fallback/warnings/provenance/inactive/controls plus compact summary: two-decimal display-only1–9, immutable/per-item fill, exact default ScoreRow parity, actual parent opt-in/inactive/blind masking, native rotatedW/H bounds,48/56minimums, queued released-event/stale callbacks and normal/enlarged geometry. Software only; owner-phone acceptance pending.');
}
main().catch(error => { console.error(error); process.exitCode = 1; });
