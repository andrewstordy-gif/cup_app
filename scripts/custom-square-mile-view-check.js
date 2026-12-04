const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { transformSync } = require("@babel/core");
const root = path.resolve(__dirname, "..");
const filename = path.join(root, "src/features/forms/square-mile/CustomSquareMileFormView.js");
const source = fs.readFileSync(filename, "utf8");
const plugins = ["@babel/plugin-transform-react-jsx", "@babel/plugin-transform-modules-commonjs"];
let states = [], refs = [], stateIndex = 0, refIndex = 0, effect, alignments = 0, cancellations = 0;
const keyboardListeners = new Map();
const react = {
  createElement: (type, props, ...children) => ({ type, props: { ...props, children } }),
  useState: (initial) => {
    const index = stateIndex++;
    if (!(index in states)) states[index] = typeof initial === "function" ? initial() : initial;
    return [states[index], (next) => { states[index] = typeof next === "function" ? next(states[index]) : next; }];
  },
  useRef: (initial) => refs[refIndex++] ||= { current: initial },
  useMemo: (fn) => fn(), useEffect: fn => { effect = fn; },
};
const mocks = {
  react,
  "react-native": { Keyboard: { addListener: (name, fn) => { keyboardListeners.set(name, fn); return { remove: () => keyboardListeners.delete(name) }; } }, KeyboardAvoidingView: "KeyboardAvoidingView", Pressable: "Pressable", ScrollView: "ScrollView", View: "View",
    Platform: { OS: "ios" }, useWindowDimensions: () => ({ width: 320, fontScale: 1 }), StyleSheet: { create: (styles) => styles } },
  "../../../components/ui/TypographyAuditText": { TypographyAuditText: "Text" },
  "../../../components/ui/Header": { Header: "Header" },
  "../../../components/ui/NotesInput": { NotesInput: "NotesInput" },
  "../../../components/ui/full_page_button": { full_page_button: "FullPageButton" },
  "../../../theme/colors": { colors: { ink: "ink", muted: "muted", action: "action", surface: "surface" } }, "../../../theme/spacing": { spacing: { xs: 6, sm: 10, md: 16, lg: 24 } },
  "../../../theme/typography": { typography: { text_body: { fontSize: 18 }, text_section_title: { fontSize: 20 } } },
  "../../cupping/components/KeywordPillRow": { KeywordPillRow: "KeywordPillRow" },
  "../../cupping/components/AssessmentSampleIdentity": { AssessmentSampleIdentity: "AssessmentSampleIdentity" },
  "./alignPreviewNotesBox": { alignPreviewNotesBox: () => { alignments++; return () => cancellations++; } },
};
const keywordsFile = path.join(root, "src/features/cupping/data/flavourKeywords.js");
const keywords = { exports: {} };
vm.runInNewContext(transformSync(fs.readFileSync(keywordsFile, "utf8"), { filename: keywordsFile, babelrc: false, configFile: false, plugins }).code, keywords);
mocks["../../cupping/data/flavourKeywords"] = keywords.exports;
const context = { exports: {}, __DEV__: true, require: (name) => { assert.ok(name in mocks, `unexpected dependency ${name}`); return mocks[name]; } };
vm.runInNewContext(transformSync(source, { filename, babelrc: false, configFile: false, plugins }).code, context);
const flatten = (items) => items.flat(Infinity).filter(Boolean);
function walk(node) {
  if (!node || typeof node !== "object") return [];
  if (typeof node.type === "function") return [node, ...walk(node.type(node.props))];
  return [node, ...flatten(node.props.children).flatMap(walk)];
}
let response, updates = 0, primaryCalls = 0, backCalls = 0;
const emptyResponse = () => ({ indicators: Object.fromEntries(['sweetness','acidity','mouthfeel','aftertaste','structure','cooling'].map(key => [key, 0])), overall: null, general_comments: '' });
const props = { sampleCode: 'DG', permittedIdentity: null,
  onResponseChange: updater => { assert.equal(typeof updater, 'function'); updates++; response = updater(response); props.response = response; },
  onBackPress: () => backCalls++, onPrimaryPress: () => primaryCalls++, primaryLabel: 'SAVE', primaryDisabled: false, primaryBusy: false };
let tree, nodes;
function render() { stateIndex = 0; refIndex = 0; tree = context.exports.CustomSquareMileFormView(props); nodes = walk(tree); }
function fresh() { states = []; refs = []; response = emptyResponse(); props.response = response; props.primaryBusy = false; render(); }
const button = (label) => nodes.find((node) => node.props.accessibilityLabel === label);
function tap(label) { button(label).props.onPress(); render(); }
const score = (name) => nodes.find((node) => typeof node.type === "function" && node.props.name === name).props.value;
function footer() {
  const view = nodes.find((node) => node.type === "View" && flatten(node.props.children).some((child) => child.type === "FullPageButton"));
  return flatten(flatten(view.props.children)[0].props.children)[1].props.children[0];
}

const names = ["Sweetness", "Acidity", "Mouthfeel", "Aftertaste", "Structure", "Cooling"];
fresh(); assert.equal(score("Overall"), null); assert.equal(footer(), "—");
assert.equal(button("Decrease Overall").props.disabled, false); assert.equal(button("Increase Overall").props.disabled, false);
tap("Decrease Overall"); assert.equal(score("Overall"), 7); assert.equal(footer(), 7);
fresh(); tap("Increase Overall"); assert.equal(score("Overall"), 8);
const rapidIncrease = button("Increase Overall").props.onPress;
rapidIncrease(); rapidIncrease(); render(); assert.equal(score("Overall"), 10);
const rapidDecrease = button("Decrease Overall").props.onPress;
rapidDecrease(); rapidDecrease(); render(); assert.equal(score("Overall"), 8, "rapid taps use current state");
for (const name of names) {
  assert.equal(score(name), 0); tap(`Decrease ${name}`); assert.equal(score(name), -1);
  assert.equal(button(`Decrease ${name}`).props.accessibilityState.disabled, true);
  tap(`Decrease ${name}`); assert.equal(score(name), -1);
  tap(`Increase ${name}`); assert.equal(score(name), 0); tap(`Increase ${name}`); assert.equal(score(name), 1);
  assert.equal(button(`Increase ${name}`).props.disabled, true); tap(`Increase ${name}`); assert.equal(score(name), 1);
  assert.equal(score("Overall"), 8, "indicators never change manual Overall");
}
for (let index = 0; index < 30; index++) tap("Increase Overall");
assert.equal(score("Overall"), 14); assert.equal(button("Increase Overall").props.disabled, true); assert.equal(footer(), 14);
for (let index = 0; index < 30; index++) tap("Decrease Overall");
assert.equal(score("Overall"), 1); assert.equal(button("Decrease Overall").props.disabled, true); assert.equal(footer(), 1);
button("General comments").props.onChangeText("Apple orange apple"); render();
button("General comments").props.onFocus({ nativeEvent: { target: 1 } }); render();
assert.equal(score("Overall"), 1); assert.equal(button("General comments").props.value, "Apple orange apple");
assert.equal(nodes.some((node) => node.type === "KeywordPillRow"), false);
button("General comments").props.onBlur(); render();
assert.equal(footer(), 1); assert.equal(button("General comments").props.value, "Apple orange apple");
assert.equal(nodes.find((node) => node.type === "KeywordPillRow").props.pills.length, 2);
const primary = () => nodes.find(node => node.type === 'FullPageButton');
// Execute the shared button to verify caller-style precedence, including its
// disabled/loading treatment (the view's mock boundary alone cannot prove it).
const buttonFile = path.join(root, 'src/components/ui/full_page_button.js');
const actualButton = { exports: {}, require: name => {
  if (name === 'react') return react;
  if (name === 'react-native') return { Pressable: 'Pressable', View: 'View', ActivityIndicator: 'ActivityIndicator', StyleSheet: { create: value => value } };
  if (name === './TypographyAuditText') return { TypographyAuditText: 'Text' };
  if (name === '../../theme/colors') return mocks['../../../theme/colors'];
  if (name === '../../theme/typography') return mocks['../../../theme/typography'];
  throw Error('unexpected button dependency ' + name);
} };
vm.runInNewContext(transformSync(fs.readFileSync(buttonFile, 'utf8'), { filename: buttonFile, babelrc: false, configFile: false, plugins }).code, actualButton);
const buttonBackground = () => {
  const rendered = actualButton.exports.full_page_button(primary().props);
  return Object.assign({}, ...flatten(rendered.props.style({ pressed: false }))).backgroundColor;
};
assert.equal(buttonBackground(), 'ink', 'Save keeps shared charcoal');
props.primaryDisabled = true; render(); assert.equal(buttonBackground(), 'muted', 'disabled Save shared muted');
props.primaryDisabled = false; render();

assert.equal(primary().props.label, 'SAVE'); assert.equal(primary().props.disabled, false);
primary().props.onPress(); assert.equal(primaryCalls, 1);
nodes.find(node => node.type === 'Header').props.onBackPress(); assert.equal(backCalls, 1);
assert.equal(nodes.find(node => node.type === 'Header').props.title, 'DG');
assert.equal(nodes.some(node => node.type === 'AssessmentSampleIdentity'), false, 'no identity unless trusted parent supplies it');
props.permittedIdentity = { name: 'Permitted coffee', process: 'Washed (Wet)' }; render();
assert.equal(nodes.find(node => node.type === 'AssessmentSampleIdentity').props.name, 'Permitted coffee');
props.primaryLabel = 'SCAN CUP'; render(); assert.equal(buttonBackground(), 'action', 'enabled Scan cup blue');
props.primaryDisabled = true; render(); assert.equal(buttonBackground(), 'muted', 'disabled Scan cup shared muted');
assert.equal(primary().props.label, 'SCAN CUP'); assert.equal(primary().props.disabled, true);
props.primaryDisabled = false; props.primaryBusy = true; render();
assert.equal(primary().props.disabled, true); assert.equal(primary().props.loading, true);
assert.equal(buttonBackground(), 'muted', 'busy Scan cup shared muted');
props.primaryLabel = 'SAVE'; render(); assert.equal(buttonBackground(), 'muted', 'busy Save shared muted');
assert.equal(button('General comments').props.disabled, true);
const saved = JSON.stringify(response), beforeBusy = updates;
button('Increase Overall').props.onPress(); button('Decrease Sweetness').props.onPress(); button('General comments').props.onChangeText('blocked');
assert.equal(updates, beforeBusy); assert.equal(JSON.stringify(response), saved);
props.primaryBusy = false; props.readOnly = true; render();
assert.equal(button('General comments').props.disabled, true);
assert.equal(button('Increase Overall').props.disabled, true);
assert.equal(primary().props.loading, false, 'readOnly has no busy spinner');
assert.equal(primary().props.disabled, false, 'readOnly permits parent-authorized Scan');
const recorded = [{keyword:'historical annotation',label:'Recorded label',colour:'#123456'}];
props.recordedDescriptors = recorded; render(); assert.equal(nodes.find(node => node.type === 'KeywordPillRow').props.pills, recorded, 'committed pills use exact recorded annotations');
props.recordedDescriptors = undefined; render(); assert.equal(nodes.find(node => node.type === 'KeywordPillRow').props.pills.length, 2, 'edited notes return to deterministic matcher');
const beforeReadOnly = updates; button('Increase Overall').props.onPress(); button('General comments').props.onChangeText('blocked'); assert.equal(updates, beforeReadOnly);
props.readOnly = false; render();
// Parent changes/reloads the controlled response without any local stale copy.
response = { ...emptyResponse(), overall: 13, general_comments: null }; props.response = response; render();
assert.equal(score('Overall'), 13); assert.equal(footer(), 13); assert.equal(button('General comments').props.value, '');
assert.equal(response.general_comments, null, 'null optional comments are displayed empty without rewriting raw response');
assert.equal(nodes.find(node => node.type === 'KeywordPillRow').props.pills.length, 0);
// Batched updaters use the parent's newest response and preserve other fields.
const queued = []; props.onResponseChange = update => queued.push(update); render();
button('Decrease Overall').props.onPress(); button('Decrease Overall').props.onPress();
response = { ...response, overall: 10, general_comments: 'parent changed', retained: 7 };
for (const update of queued) response = update(response);
assert.equal(response.overall, 8); assert.equal(response.general_comments, 'parent changed'); assert.equal(response.retained, 7);
assert.equal(nodes.some((node) => node.props.accessibilityRole === "radio" || node.props.accessibilityRole === "radiogroup"), false);
assert.equal(source.includes("pickerOpen"), false);
context.__DEV__ = false; props.response = response; render(); assert.notEqual(tree, null, 'real view also renders in production');
// Execute the real keyboard subscription closure and native input callbacks.
const cleanup = effect(); assert.equal(keyboardListeners.size, 2);
const scroll = () => nodes.find(node => node.type === 'ScrollView');
scroll().props.onLayout({ nativeEvent: { layout: { width: 320, height: 500 } } }); render();
button('General comments').props.onContentSizeChange({ nativeEvent: { contentSize: { height: 1500 } } }); render();
assert.equal(button('General comments').props.style.height, 1502);
button('General comments').props.onFocus({ nativeEvent: { target: 9 } }); render();
assert(button('General comments').props.style.height < 500, 'focused long editor bounded for caret scrolling');
assert.equal(primary(), undefined, 'footer leaves keyboard room');
assert.equal(nodes.some(node => node.type === 'AssessmentSampleIdentity'), false);
assert.equal(button('General comments').props.selection, undefined, 'shared native input owns caret');
const aligned = alignments; keyboardListeners.get('keyboardDidShow')(); assert(alignments > aligned);
keyboardListeners.get('keyboardDidHide')(); render(); assert(primary());
assert.equal(button('General comments').props.style.height, 1502);
cleanup(); assert.equal(keyboardListeners.size, 0); assert(cancellations > 0);
const preview = fs.readFileSync(path.join(root, 'src/features/forms/square-mile/SquareMilePreviewScreen.js'), 'utf8');
assert.equal(source.slice(source.indexOf('const styles =')), preview.slice(preview.indexOf('const styles =')), 'approved005 appearance tokens remain exact');
console.log("PASS controlled Square Mile view: exact005 styling, six snakecase indicators/bounds, manual null Overall first7/8 then1..14, independent footer, functional parent updates, trusted-only identity, native notes focus/pills, busy/disabled primary, no DB/NFC dependencies, production rendering.");
