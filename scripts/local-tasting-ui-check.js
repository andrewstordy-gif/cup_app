const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const Module = require('node:module');
const { transformSync } = require('@babel/core');
const { parse } = require('@babel/parser');
const generate = require('@babel/generator').default;
const root = path.resolve(__dirname, '..');
const file = path.join(root, 'src/features/cupping/components/LocalTastingActions.js');
let hooks = [], cursor = 0, effects = [], writes = [], adoption = [], completeReply, adoptReply, callbacks = [];
const react = {
  createElement: (type, props, ...children) => ({ type, props: { ...props, children } }),
  useRef(value) { const index = cursor++; return hooks[index] || (hooks[index] = { current: value }); },
  useState(value) { const index = cursor++; if (!(index in hooks)) hooks[index] = value;
    return [hooks[index], next => { hooks[index] = typeof next === 'function' ? next(hooks[index]) : next; }]; },
  useEffect(effect, deps) { const index = cursor++; const previous = hooks[index];
    if (!previous || deps.some((value, i) => value !== previous.deps[i])) {
      previous?.cleanup?.(); const record = { deps }; hooks[index] = record;
      effects.push(() => { record.cleanup = effect(); });
    }
  },
};
const mocks = {
  react,
  'react-native': { Pressable: 'Pressable', View: 'View', StyleSheet: { create: value => value } },
  '../../../components/ui/TypographyAuditText': { TypographyAuditText: 'Text' },
  '../../../components/ui/WarningDialog': { WarningDialog: 'Dialog' },
  '../../../theme/colors': { colors: {} }, '../../../theme/spacing': { spacing: {} }, '../../../theme/typography': { typography: {} },
  '../../../data/sessionRepository': {
    completeLocalTasting: async (...args) => { writes.push(args); return completeReply ? completeReply : { status: 'complete' }; },
    adoptSavedTasting: async input => { adoption.push(input); return adoptReply || { response: { exact: 7 }, access: { state: 'mine' } }; },
    getLocalTastingPresentation: async () => ({ tasting: { contextToken: props.tasting.contextToken, completed: true } }),
  },
};
const { code } = transformSync(fs.readFileSync(file, 'utf8'), { filename: file, babelrc: false, configFile: false,
  plugins: ['@babel/plugin-transform-react-jsx', '@babel/plugin-transform-modules-commonjs'] });
const mod = new Module(file, module); mod.filename = file; mod.paths = Module._nodeModulePaths(path.dirname(file));
mod.require = request => Object.hasOwn(mocks, request) ? mocks[request] : require(request); mod._compile(code, file);
let props;
function reset() {
  hooks = []; cursor = 0; effects = []; writes = []; adoption = []; callbacks = []; completeReply = null; adoptReply = null;
  props = { sessionId: 'session-a', sampleId: 'sample-a', tasting: { started: true, canComplete: true, contextToken: 'actor-a:session-a' },
    access: { state: 'unattributed', canWrite: false, canAdopt: true, sourceToken: 'exact-source-a' },
    onAdopted: value => callbacks.push(value), onCompleted: value => callbacks.push(value) };
}
function render(runEffects = true) { cursor = 0; effects = []; const tree = mod.exports.LocalTastingActions(props);
  if (runEffects) effects.forEach(effect => effect()); return tree; }
function nodes(node) { if (!node || typeof node !== 'object') return [];
  if (Array.isArray(node)) return node.flatMap(nodes); return [node, ...nodes(node.props?.children)]; }
const find = (tree, label) => nodes(tree).find(node => node.props?.accessibilityLabel === label);
const dialog = tree => nodes(tree).find(node => node.type === 'Dialog');
async function main() {
  reset(); render(); let tree = render();
  assert.equal(writes.length + adoption.length, 0, 'opening never adopts/completes');
  find(tree, 'Use these saved scores as my tasting').props.onPress(); tree = render();
  assert.equal(dialog(tree).props.visible, true); dialog(tree).props.onDismiss(); tree = render();
  assert.match(mod.exports.ADOPTION_MESSAGE, /does not complete your tasting, reveal coffee details or share results/);
  assert.equal(writes.length + adoption.length, 0, 'Close/background makes no mutation');
  find(tree, 'Use these saved scores as my tasting').props.onPress(); tree = render();
  dialog(tree).props.onSecondary(); tree = render(); assert.equal(adoption.length, 0);
  find(tree, 'Use these saved scores as my tasting').props.onPress(); tree = render();
  await dialog(tree).props.onOk(); tree = render();
  assert.deepEqual(adoption, [{ sessionId: 'session-a', sampleId: 'sample-a', expectedSourceToken: 'exact-source-a' }]);
  assert.equal(writes.length, 0, 'adoption does not complete/reveal'); assert.equal(callbacks[0].response.exact, 7);

  reset(); render(); tree = render(); find(tree, 'Complete session').props.onPress(); tree = render();
  assert.equal(dialog(tree).props.title, 'Complete session?');
  assert.match(dialog(tree).props.message, /does not close anyone else's session or upload results/);
  await dialog(tree).props.onOk(); tree = render();
  assert.deepEqual(writes, [['session-a', { expectedContextToken: 'actor-a:session-a' }]]);
  assert.equal(callbacks.length, 1); assert.equal(adoption.length, 0);

  // A prop change before effect cleanup must not make the old prompt act on a
  // different sample, profile or reviewed saved source.
  for (const change of [
    () => { props = { ...props, sessionId: 'session-b' }; },
    () => { props = { ...props, tasting: { ...props.tasting, contextToken: 'actor-b:session-a' } }; },
    () => { props = { ...props, access: { ...props.access, sourceToken: 'newer-source' } }; },
  ]) {
    reset(); render(); tree = render(); find(tree, 'Use these saved scores as my tasting').props.onPress(); tree = render();
    const oldConfirm = dialog(tree).props.onOk;
    change(); render(false); await oldConfirm(); assert.equal(adoption.length, 0);
  }
  reset(); render(); tree = render(); find(tree, 'Complete session').props.onPress(); tree = render();
  let release; completeReply = new Promise(resolve => { release = resolve; });
  const confirm = dialog(tree).props.onOk; const waiting = confirm(); await confirm();
  assert.equal(writes.length, 1, 'duplicate confirm while pending does not write');
  props = { ...props, tasting: { ...props.tasting, contextToken: 'actor-b:session-a' } }; render();
  release({ status: 'complete' }); await waiting; assert.equal(callbacks.length, 0, 'stale acknowledgement cannot reveal new actor');
  reset(); render(); tree = render(); find(tree, 'Complete session').props.onPress(); tree = render();
  completeReply = { status: 'incomplete', incompleteSamples: [{ sampleId: 'sample-a', label: 'Sample 1' }] };
  await dialog(tree).props.onOk(); tree = render(); assert.equal(callbacks.length, 0);
  assert.match(JSON.stringify(tree), /Still needed: Sample 1/);
  assert.equal(dialog(tree).props.visible, true, 'missing results produce an immediate modal');
  assert.equal(dialog(tree).props.title, 'Session not complete');
  assert.equal(dialog(tree).props.okLabel, 'OK');
  assert.equal(dialog(tree).props.secondaryLabel, undefined, 'no complete-anyway choice');
  const writesBeforeAck = writes.length;
  dialog(tree).props.onOk(); tree = render();
  assert.equal(writes.length, writesBeforeAck, 'warning acknowledgement never retries completion');
  assert.equal(adoption.length, 0); assert.equal(dialog(tree).props.visible, false);

  // A dismissed prompt's handlers cannot cancel or confirm a newer prompt.
  reset(); render(); tree = render(); find(tree, 'Complete session').props.onPress(); tree = render();
  const oldDialog = dialog(tree).props;
  oldDialog.onSecondary(); tree = render();
  find(tree, 'Complete session').props.onPress(); tree = render();
  oldDialog.onDismiss(); await oldDialog.onOk(); tree = render();
  assert.equal(dialog(tree).props.visible, true); assert.equal(writes.length, 0);
  dialog(tree).props.onDismiss(); tree = render();
  assert.equal(writes.length, 0, 'Cancel/Close makes no mutation');

  for (const completed of [false, true]) {
    reset(); props.showCompletion = false; props.tasting.completed = completed; render(); tree = render();
    assert.equal(find(tree, 'Complete session'), undefined, 'assessment forms suppress completion');
    assert.ok(find(tree, 'Use these saved scores as my tasting'), 'adoption remains distinct and available');
    assert.doesNotMatch(JSON.stringify(tree), /My tasting complete/);
  }
  reset(); props.tasting.completed = true; render(); tree = render();
  assert.equal(find(tree, 'Complete session'), undefined);
  assert.doesNotMatch(JSON.stringify(tree), /My tasting complete/);
  reset(); props.showCompletion = false; props.access = { state: 'mine', canWrite: true }; render();
  assert.equal(render(), null, 'ordinary editable form keeps no empty padded completion spacer');
  for (const state of ['foreign', 'unavailable']) {
    reset(); props.access = { state, canWrite: false, canAdopt: false }; render(); tree = render();
    assert.equal(find(tree, 'Use these saved scores as my tasting'), undefined);
  }
  for (const relative of [
    'src/navigation/AppNavigator.js', 'src/features/cupping/screens/ActiveSessionScreen.js',
    'src/features/cupping/screens/CuppingSessionDetailsScreen.js', 'src/features/cupping/screens/CanonicalCvaScreen.js',
    'src/features/forms/legacy/LegacyCuppingScreen.js', 'src/features/cupping/screens/CuppingSessionScreen.js',
  ]) {
    const source = fs.readFileSync(path.join(root, relative), 'utf8'); parse(source, { sourceType: 'module', plugins: ['jsx'] });
    assert.ok(!source.includes('markSessionCompleteIfAllSamplesComplete') && !source.includes('manuallyMarkSessionComplete'), `${relative}: no global close command`);
    assert.ok(!source.includes('UPLOAD RESULTS'), 'no fake upload action');
  }
  const nav = fs.readFileSync(path.join(root, 'src/navigation/AppNavigator.js'), 'utf8');
  assert.match(nav, /getLocalTastingPresentation\(context.sessionId, \{ purpose: 'tasting' \}\)/);
  assert.match(nav, /cuppingMode: sample.cuppingMode/);
  const navAst = parse(nav, { sourceType: 'module', plugins: ['jsx'] });
  function declaration(node, name) {
    if (!node || typeof node !== 'object') return null;
    if (node.type === 'VariableDeclarator' && node.id?.name === name) return node;
    for (const value of Object.values(node)) for (const child of Array.isArray(value) ? value : [value]) {
      const found = declaration(child, name); if (found) return found;
    }
    return null;
  }
  const project = new Function('getLocalTastingPresentation', 'UNSUPPORTED_MESSAGE', `return (${generate(declaration(navAst, 'projectAssessmentContextForSavedSession').init).code});`)(
    async () => ({ session: { status: 'in_progress', samples: [{ id: 'sample', cuppingMode: 'blind', coffeeNameOrigin: 'Sample 1', process: null }] } }), 'unavailable');
  const safe = await project({ sessionId: 'session', sampleId: 'sample', cuppingMode: 'open', coffeeNameOrigin: 'ROUTE SECRET', process: 'ROUTE PROCESS', isSessionComplete: true });
  assert.equal(safe.cuppingMode, 'blind'); assert.equal(safe.coffeeNameOrigin, 'Sample 1'); assert.equal(safe.process, '');
  assert.equal(safe.isSessionComplete, false, 'local completion is not an assessment closure route flag');
  let resolveNavigation, selected = [];
  const readEpoch = { current: 0 }, route = { current: 'Home' };
  const select = new Function('assessmentReadEpoch', 'currentRoute', 'projectAssessmentContextForSavedSession', 'setSelectedCupContext',
    `return (${generate(declaration(navAst, 'selectSavedAssessment').init).code});`)(readEpoch, route,
    () => new Promise(resolve => { resolveNavigation = resolve; }), context => selected.push(context));
  const navigation = select({ sessionId: 'session', sampleId: 'sample' }); route.current = 'Profile';
  resolveNavigation(safe); assert.equal(await navigation, false); assert.deepEqual(selected, [], 'late read cannot navigate after the screen changes');
  const cva = fs.readFileSync(path.join(root, 'src/features/cupping/screens/CanonicalCvaScreen.js'), 'utf8');
  assert.match(cva, /saved.identity\?\.visible/); assert.match(cva, /saved.access\?\.canWrite !== true/);
  assert.match(cva, /flexWrap: 'nowrap'/);
  for (const relative of ['src/features/cupping/screens/CanonicalCvaScreen.js', 'src/features/forms/legacy/LegacyCuppingScreen.js']) {
    const source = fs.readFileSync(path.join(root, relative), 'utf8');
    assert.match(source, /<LocalTastingActions showCompletion=\{false\}/);
    assert.doesNotMatch(source, /onCompleted=/, 'assessment no longer owns session completion');
  }
  for (const relative of ['src/features/cupping/screens/ActiveSessionScreen.js']) {
    const source = fs.readFileSync(path.join(root, relative), 'utf8');
    assert.match(source, /Tasting has already begun, so session setup is read-only/);
    assert.match(source, /Session setup is read-only on this profile/);
  }
  // Evaluate the actual shared Details footer JSX against ownership and
  // operational states; copy cleanup must not suppress actionable feedback.
  const details = fs.readFileSync(path.join(root, 'src/features/cupping/screens/CuppingSessionDetailsScreen.js'), 'utf8');
  const detailsAst = parse(details, { sourceType: 'module', plugins: ['jsx'] });
  const expansionBindings = {}, cardBindings = {};
  function collectExpansionBindings(node) {
    if (!node || typeof node !== 'object') return;
    if (node.type === 'JSXOpeningElement' && ['LegacySampleCard', 'CoffeeSampleCard'].includes(node.name.name)) {
      cardBindings[node.name.name] = node;
      expansionBindings[node.name.name] = node.attributes.find(attribute => attribute.name?.name === 'defaultExpanded')?.value?.expression;
    }
    for (const value of Object.values(node)) for (const child of Array.isArray(value) ? value : [value]) collectExpansionBindings(child);
  }
  collectExpansionBindings(detailsAst);
  for (const name of ['LegacySampleCard', 'CoffeeSampleCard']) {
    assert.equal(expansionBindings[name]?.type, 'Identifier'); assert.equal(expansionBindings[name].name, 'isSessionComplete');
    for (const status of ['new', 'pending', 'in_progress', 'complete']) {
      const actual = new Function('isSessionComplete', `return (${generate(expansionBindings[name]).code});`)(status === 'complete');
      assert.equal(actual, status === 'complete', `${name} receives the same explicit session-completion default`);
    }
  }
  for (const [name, expected] of Object.entries({ sessionId: "sessionStatusBadgeLabel === 'Draft' ? null : sessionId", refreshKey: 'presentationRevision', detailStatusState: 'cvaDetailStatusState' })) {
    const bindings = cardBindings.CoffeeSampleCard.attributes.filter(attribute => attribute.name?.name === name);
    assert.equal(bindings.length, 1); assert.equal(generate(bindings[0].value.expression).code, expected);
  }
  // Execute the existing parent status loader and its new presentation tag.
  // Header/permission consumers keep the original status map; detail readiness
  // additionally requires exact session/IDs/revision/map identity.
  const readiness = declaration(detailsAst, 'cvaDetailStatusState').init;
  const statusLoader = declaration(detailsAst, 'loadSampleStatuses').init;
  let generationGuard;
  function findGeneration(node) {
    if (!node || typeof node !== 'object') return;
    if (node.type === 'IfStatement' && generate(node.test).code.includes('statusRequestContext.sessionId')) generationGuard = node;
    for (const value of Object.values(node)) for (const child of Array.isArray(value) ? value : [value]) findGeneration(child);
  }
  findGeneration(detailsAst); assert(generationGuard);
  let rawMap = { sample: { noteGroups: [{ notes: 'OLD_PARENT_NOTE' }] } }, statusContext = null, storedRequestContext = null, statusMessage = '', statusReads = 0;
  const loadToken = {}; const activeDetailsLoadRef = { current: loadToken };
  const key = { sessionId: 'parent-A', sampleIdsKey: 'sample', presentationRevision: 1 };
  const parentState = (override = {}) => {
    const deps = { ...key, currentDetailsLoad: loadToken, sampleStatusById: rawMap, sampleStatusContext: statusContext, storedStatusRequestContext: storedRequestContext,
      setStoredStatusRequestContext: value => { storedRequestContext = value; }, ...override };
    return new Function(...Object.keys(deps), `let statusRequestContext=storedStatusRequestContext; ${generate(generationGuard).code};return {context:statusRequestContext,state:(${generate(readiness).code})};`)(...Object.values(deps));
  };
  const detailState = override => parentState(override).state;
  const response = () => { let resolve, reject; const promise = new Promise((yes, no) => { resolve = yes; reject = no; }); return { promise, resolve, reject }; };
  const request = (captured, reply) => {
    const context = parentState(captured).context;
    return new Function('currentDetailsLoad', 'activeDetailsLoadRef', 'getSessionSampleFinalStatus', 'setSampleStatusById', 'setSampleStatusContext', 'setScanStatusMessage', 'logAppError', 'statusRequestContext', ...Object.keys(captured),
      `let isCancelled=false; const run=(${generate(statusLoader).code}); return {run,cancel(){isCancelled=true;}};`)(
        loadToken, activeDetailsLoadRef, () => { statusReads++; return reply; }, value => { rawMap = value; }, value => { statusContext = value; }, value => { statusMessage = value; }, () => {}, context, ...Object.values(captured));
  };
  assert.equal(detailState(), 'loading'); const stableContext = parentState().context;
  assert.strictEqual(parentState().context, stableContext, 'unchanged parent render keeps stable request dependency');
  const currentMap = { sample: { revision: 2, noteGroups: [{ notes: 'CURRENT_PARENT_NOTE' }] } };
  await request(key, Promise.resolve(currentMap)).run();
  assert.strictEqual(rawMap, currentMap); assert.strictEqual(statusContext.statusMap, currentMap); assert.equal(detailState(), 'ready');
  for (const mismatch of [{ sessionId: 'parent-B' }, { sampleIdsKey: 'another' }, { presentationRevision: 2 }, { sampleStatusById: { ...rawMap } }]) assert.equal(detailState(mismatch), 'loading', 'obsolete status context fails closed before effects');
  await request(key, Promise.resolve(currentMap)).run(); assert.equal(detailState(), 'ready');
  // A→B→A must not revive the old A tag before a NEW A request succeeds.
  const waitingB = response(), requestB = request({ ...key, sessionId: 'parent-B' }, waitingB.promise), pendingB = requestB.run();
  assert.equal(detailState({ sessionId: 'parent-B' }), 'loading');
  assert.equal(detailState(), 'loading', 'parent ABA is suppressed synchronously before effects/new A reply');
  requestB.cancel(); await request(key, Promise.resolve(currentMap)).run(); assert.equal(detailState(), 'ready');
  waitingB.resolve({ sample: { notes: 'LATE_B_NOTE' } }); await pendingB; assert.strictEqual(rawMap, currentMap);
  const old = response(), older = request(key, old.promise), pending = older.run(); older.cancel();
  const newMap = { sample: { revision: 3 } }; await request({ ...key, presentationRevision: 2 }, Promise.resolve(newMap)).run();
  old.resolve({ sample: { notes: 'LATE_PRIVATE_PARENT_NOTE' } }); await pending;
  assert.strictEqual(rawMap, newMap); assert.equal(detailState({ presentationRevision: 2 }), 'ready');
  await request({ ...key, presentationRevision: 2 }, Promise.reject(Error('PRIVATE_STATUS_FAILURE'))).run();
  assert.equal(detailState({ presentationRevision: 2 }), 'unavailable'); assert.equal(statusMessage, 'Could not load sample completion status.');
  assert.strictEqual(rawMap, newMap, 'failure preserves existing header/permission map while details become unavailable');
  await request({ ...key, presentationRevision: 2 }, Promise.resolve(null)).run();
  assert.equal(detailState({ presentationRevision: 2 }), 'ready', 'empty successful maps share the exact tagged fallback reference');
  const beforeNoSession = statusReads; await request({ ...key, sessionId: null }, Promise.resolve({})).run();
  assert.equal(statusReads, beforeNoSession); assert.equal(statusContext, null); assert.equal(detailState({ sessionId: null }), 'unavailable');
  let statusEffect;
  function findStatusEffect(node) {
    if (!node || typeof node !== 'object') return;
    if (node.type === 'CallExpression' && node.callee.name === 'useEffect' && generate(node.arguments[0]).code.includes('const loadSampleStatuses')) statusEffect = node;
    for (const value of Object.values(node)) for (const child of Array.isArray(value) ? value : [value]) findStatusEffect(child);
  }
  findStatusEffect(detailsAst); assert.deepEqual(statusEffect.arguments[1].elements.map(node => node.name), ['sessionId', 'sampleIdsKey', 'presentationRevision', 'statusRequestContext', 'currentDetailsLoad']);
  const footerExpressions = [];
  function collectFooter(node) {
    if (!node || typeof node !== 'object') return;
    if (node.type === 'JSXExpressionContainer' && node.expression.type === 'ConditionalExpression' &&
        node.expression.consequent.type === 'JSXElement' && node.expression.consequent.openingElement.name.name === 'Text') footerExpressions.push(node.expression);
    for (const value of Object.values(node)) for (const child of Array.isArray(value) ? value : [value]) collectFooter(child);
  }
  collectFooter(detailsAst);
  const selectedFooters = ['Checking local session ownership', 'Removal is unfinished', 'Cup reassignment is unfinished', 'scanStatusMessage'].map(fragment => {
    const expression = footerExpressions.find(node => generate(node).code.includes(fragment)); assert(expression, fragment); return expression;
  });
  function renderFooter(state) {
    return selectedFooters.map(expression => {
      const code = transformSync(`const result = (${generate(expression).code});`, { babelrc: false, configFile: false, plugins: ['@babel/plugin-transform-react-jsx'] }).code;
      return new Function('React', 'Text', 'styles', ...Object.keys(state), `${code};return result;`)(react, 'Text', {}, ...Object.values(state));
    });
  }
  const failure = 'Local ownership could not be checked. Session setup is unavailable; reopen the session to retry.';
  for (const form of [1, 2]) {
    const base = { sessionId: 'current', ownsSavedSetup: false, setupAccess: { sessionId: 'current' }, draftRemoval: null, cupReassignment: null, scanStatusMessage: '', isLegacy: form === 2 };
    for (const [access, expected] of [[null, 'Checking local session ownership…'], [{ sessionId: 'old', failed: true }, 'Checking local session ownership…'],
      [{ sessionId: 'current', failed: true }, failure], [{ sessionId: 'current', isLocalCreator: false }, null], [{ sessionId: 'current', isLocalCreator: true, started: true }, null]]) {
      const output = renderFooter({ ...base, setupAccess: access });
      assert.equal(output[0]?.props.children[0] ?? null, expected);
      assert(!JSON.stringify(output).includes('You can still'), 'passive read-only explanations are absent');
    }
    assert.equal(renderFooter({ ...base, ownsSavedSetup: true })[0], null);
    assert.equal(renderFooter({ ...base, sessionId: null })[0], null);
    for (const message of ['Failed to load session.', 'Session setup is read-only on this profile.', 'Session saved locally.', 'Cup verified successfully.']) {
      const output = renderFooter({ ...base, scanStatusMessage: message }); assert.equal(output[3].props.children[0], message);
    }
    for (const phase of ['verified', 'writing']) assert(renderFooter({ ...base, draftRemoval: { phase } })[1]);
    for (const purpose of ['direct', 'other']) assert(renderFooter({ ...base, cupReassignment: { purpose } })[2]);
  }
  assert.doesNotMatch(details, /Loaded saved session\./);
  assert.match(details, /setScanStatusMessage\("Session setup is read-only on this profile\."\)/, 'actual action-denial feedback remains');
  console.log('Local tasting UI checks passed: actual confirmation callbacks, cancel, exact tokens, stale actor/source, duplicates, incomplete, foreign, navigation and unchanged one-row score layout.');
}
main().catch(error => { console.error(error); process.exitCode = 1; });
