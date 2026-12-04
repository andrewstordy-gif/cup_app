const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { transformSync } = require("@babel/core");
const root = path.resolve(__dirname, "..");
const filename = path.join(root, "src/features/forms/square-mile/SquareMilePreviewScreen.js");
const source = fs.readFileSync(filename, "utf8");
const plugins = ["@babel/plugin-transform-react-jsx", "@babel/plugin-transform-modules-commonjs"];
let states = [], refs = [], stateIndex = 0, refIndex = 0;
const react = {
  createElement: (type, props, ...children) => ({ type, props: { ...props, children } }),
  useState: (initial) => {
    const index = stateIndex++;
    if (!(index in states)) states[index] = typeof initial === "function" ? initial() : initial;
    return [states[index], (next) => { states[index] = typeof next === "function" ? next(states[index]) : next; }];
  },
  useRef: (initial) => refs[refIndex++] ||= { current: initial },
  useMemo: (fn) => fn(), useEffect: () => {},
};
const mocks = {
  react,
  "react-native": { KeyboardAvoidingView: "KeyboardAvoidingView", Pressable: "Pressable", ScrollView: "ScrollView", View: "View",
    Platform: { OS: "ios" }, useWindowDimensions: () => ({ width: 320, fontScale: 1 }), StyleSheet: { create: (styles) => styles } },
  "../../../components/ui/TypographyAuditText": { TypographyAuditText: "Text" },
  "../../../components/ui/Header": { Header: "Header" },
  "../../../components/ui/NotesInput": { NotesInput: "NotesInput" },
  "../../../components/ui/full_page_button": { full_page_button: "FullPageButton" },
  "../../../theme/colors": { colors: {} }, "../../../theme/spacing": { spacing: { xs: 6, sm: 10, md: 16, lg: 24 } },
  "../../../theme/typography": { typography: { text_body: { fontSize: 18 }, text_section_title: { fontSize: 20 } } },
  "../../cupping/components/KeywordPillRow": { KeywordPillRow: "KeywordPillRow" },
  "../../cupping/components/AssessmentSampleIdentity": { AssessmentSampleIdentity: "AssessmentSampleIdentity" },
  "./alignPreviewNotesBox": { alignPreviewNotesBox: () => () => {} },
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
let tree, nodes;
function render() { stateIndex = 0; refIndex = 0; tree = context.exports.SquareMilePreviewScreen({}); nodes = walk(tree); }
function fresh() { states = []; refs = []; render(); }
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
assert.equal(nodes.find((node) => node.type === "FullPageButton").props.onPress, undefined);
assert.equal(nodes.find((node) => node.type === "FullPageButton").props.disabled, true);
assert.equal(nodes.some((node) => node.props.accessibilityRole === "radio" || node.props.accessibilityRole === "radiogroup"), false);
assert.equal(source.includes("pickerOpen"), false);
context.__DEV__ = false; render(); assert.equal(tree, null);
console.log("PASS: indicator zero/bounds, Overall first-minus7/first-plus8/bounds, independent footer, retained notes/pills, disabled scan and development guard.");
