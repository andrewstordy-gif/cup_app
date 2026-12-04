// Internal transaction-bound adapter. No UI/NDEF-supplied authority, schema
// repair, nested transaction, progress change or network operation belongs here.
const { PROFILE, resolvePinnedForm, validateResponse, scoreResponse } = require('../contract');
const { canonicalize, sha256 } = require('../contract/canonical');
const { validSession } = require('../../../data/sampleCodeProfile');
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
const HASH = /^[0-9a-f]{64}$/;
const PIN = Object.freeze({ form_key: 'custom_square_mile_cupapp', form_version: '1.0.0', form_hash: '7517750f232fd3bb2f9501d7716dd1398f7eb18c517308174262e2bc59b567ff' });
const SCHEMA = `CREATE TABLE custom_square_mile_response_revisions (
  id TEXT PRIMARY KEY NOT NULL,
  session_id TEXT NOT NULL REFERENCES sessions(id) ON DELETE CASCADE,
  sample_id TEXT NOT NULL REFERENCES samples(id) ON DELETE CASCADE,
  local_profile_id TEXT NOT NULL,
  revision INTEGER NOT NULL CHECK(revision >= 1),
  form_key TEXT NOT NULL CHECK(form_key = 'custom_square_mile_cupapp'),
  form_version TEXT NOT NULL CHECK(form_version = '1.0.0'),
  form_hash TEXT NOT NULL CHECK(form_hash = '7517750f232fd3bb2f9501d7716dd1398f7eb18c517308174262e2bc59b567ff'),
  cup_count INTEGER NOT NULL CHECK(cup_count BETWEEN 1 AND 8),
  response_json TEXT NOT NULL,
  descriptor_json TEXT NOT NULL,
  is_complete INTEGER NOT NULL CHECK(is_complete IN (0,1)),
  result_json TEXT,
  created_at TEXT NOT NULL,
  UNIQUE(session_id, sample_id, local_profile_id, revision),
  CHECK((is_complete = 0 AND result_json IS NULL) OR (is_complete = 1 AND result_json IS NOT NULL))
);
CREATE INDEX idx_custom_square_mile_response_current ON custom_square_mile_response_revisions
  (session_id, sample_id, local_profile_id, revision);
CREATE TABLE custom_square_mile_recovery_drafts (
  session_id TEXT NOT NULL REFERENCES sessions(id) ON DELETE CASCADE,
  sample_id TEXT NOT NULL REFERENCES samples(id) ON DELETE CASCADE,
  local_profile_id TEXT NOT NULL,
  draft_revision INTEGER NOT NULL CHECK(draft_revision >= 1),
  base_revision INTEGER NOT NULL CHECK(base_revision >= 0),
  base_fingerprint TEXT NOT NULL,
  context_json TEXT NOT NULL,
  response_json TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  PRIMARY KEY(session_id, sample_id, local_profile_id)
);`;
const fail = code => { const error = new Error(`custom:${code}`); error.code = `custom:${code}`; throw error; };
const plain = value => value && typeof value === 'object' && !Array.isArray(value) && Object.getPrototypeOf(value) === Object.prototype;
const samePin = value => plain(value) && Object.keys(value).length === 3 && Object.keys(PIN).every(key => value[key] === PIN[key]);
const validTime = value => typeof value === 'string' && Number.isFinite(Date.parse(value)) && new Date(value).toISOString() === value;
const meaningful = response => response.overall != null || Object.values(response.indicators).some(value => value !== 0) ||
  (typeof response.general_comments === 'string' && response.general_comments.trim().length > 0);
function parse(text, error) {
  try { const value = JSON.parse(text); if (canonicalize(value) !== text) fail(error); return value; } catch { fail(error); }
}
function scopeOf(command) {
  const { sessionId, sampleId, actor, capability } = command || {};
  if (!validSession(sessionId) || ![sampleId, actor].every(value => typeof value === 'string' && UUID.test(value))) fail('invalid_scope');
  if (!capability || !Array.isArray(capability.registry) || typeof capability.authorize !== 'function') fail('authorization_required');
  return { sessionId, sampleId, actor, capability: { registry: capability.registry, authorize: capability.authorize.bind(capability) } };
}
async function authorize(db, scope, intent) {
  if (!['read', 'save', 'recovery', 'discard'].includes(intent)) fail('invalid_intent');
  const result = await scope.capability.authorize(db, { sessionId: scope.sessionId, sampleId: scope.sampleId, actor: scope.actor, intent });
  if (!plain(result) || result.allowed !== true || result.actor !== scope.actor || result.sessionId !== scope.sessionId ||
      result.sampleId !== scope.sampleId || !HASH.test(result.contextToken) || !Number.isSafeInteger(result.removalGeneration) ||
      result.removalGeneration < 0 || !plain(result.binding)) fail('authorization_denied');
  try { return canonicalize({ actor: result.actor, sessionId: result.sessionId, sampleId: result.sampleId,
    contextToken: result.contextToken, removalGeneration: result.removalGeneration, binding: result.binding }); } catch { fail('invalid_authorization'); }
}
async function context(db, scope, intent) {
  const authorization = await authorize(db, scope, intent);
  const row = await db.getFirstAsync(`SELECT s.status,s.cupping_form AS sessionForm,s.form_key AS formKey,
    s.form_version AS formVersion,s.form_hash AS formHash,s.cupping_mode AS sessionMode,
    sm.cupping_form AS sampleForm,sm.cupping_mode AS sampleMode,sm.cup_number AS cupCount
    FROM sessions s JOIN samples sm ON sm.session_id=s.id WHERE s.id=? AND sm.id=?`, [scope.sessionId, scope.sampleId]);
  const identity = { form_key: row?.formKey, form_version: row?.formVersion, form_hash: row?.formHash };
  if (!row || row.sessionForm !== 3 || row.sampleForm !== 3 || !samePin(identity) ||
      !resolvePinnedForm(PROFILE, 3, identity, scope.capability.registry).ok) fail('unsupported_session');
  if (!['new', 'pending', 'in_progress', 'complete'].includes(row.status) || !['open', 'blind'].includes(row.sessionMode) ||
      row.sampleMode !== row.sessionMode || !Number.isInteger(row.cupCount) || row.cupCount < 1 || row.cupCount > 8) fail('invalid_context');
  const owner = await db.getFirstAsync('SELECT local_profile_id,bound_at FROM local_response_streams WHERE session_id=? AND sample_id=?', [scope.sessionId, scope.sampleId]);
  if (owner && (!UUID.test(owner.local_profile_id) || !validTime(owner.bound_at))) fail('damaged_ownership');
  if (owner && owner.local_profile_id !== scope.actor) fail('foreign_stream');
  const foreign = await db.getFirstAsync('SELECT local_profile_id FROM custom_square_mile_response_revisions WHERE session_id=? AND sample_id=? AND local_profile_id<>? LIMIT 1', [scope.sessionId, scope.sampleId, scope.actor]);
  if (foreign) fail('foreign_source');
  const auth = JSON.parse(authorization);
  const contextJson = canonicalize({ actor: scope.actor, sessionId: scope.sessionId, sampleId: scope.sampleId,
    identity, cupCount: row.cupCount, mode: row.sessionMode, authorization: auth });
  return { trusted: { profile: PROFILE, f: 3, identity }, n: row.cupCount, mode: row.sessionMode,
    authorization, contextJson, contextToken: auth.contextToken, removalGeneration: auth.removalGeneration, hasOwnership: Boolean(owner) };
}
async function recheck(db, scope, current, intent) {
  if (await authorize(db, scope, intent) !== current.authorization) fail('stale_authorization');
}
function envelope(current, response, complete = false) { return { ...current.trusted, cup_count: current.n, response, complete }; }
function descriptors(value) {
  if (!Array.isArray(value)) fail('invalid_descriptors');
  const seen = new Set();
  for (const item of value) {
    if (!plain(item) || Object.keys(item).sort().join(',') !== 'colour,keyword,label,sourceField' || item.sourceField !== 'general_comments' ||
        typeof item.keyword !== 'string' || !item.keyword.trim() || typeof item.label !== 'string' || !item.label.trim() ||
        typeof item.colour !== 'string' || !/^#[0-9a-f]{6}$/i.test(item.colour) || seen.has(item.keyword.toLowerCase())) fail('invalid_descriptors');
    seen.add(item.keyword.toLowerCase());
  }
  return value;
}
async function readState(db, scope, intent) {
  const current = await context(db, scope, intent);
  const row = await db.getFirstAsync('SELECT * FROM custom_square_mile_response_revisions WHERE session_id=? AND sample_id=? AND local_profile_id=? ORDER BY revision DESC LIMIT 1', [scope.sessionId, scope.sampleId, scope.actor]);
  let response = null, recorded = [], result = null, complete = false;
  if (row) {
    if (!current.hasOwnership || !UUID.test(row.id) || !Number.isSafeInteger(row.revision) || row.revision < 1 ||
        !samePin({ form_key: row.form_key, form_version: row.form_version, form_hash: row.form_hash }) || row.cup_count !== current.n ||
        ![0, 1].includes(row.is_complete) || !validTime(row.created_at)) fail('damaged_response');
    response = parse(row.response_json, 'damaged_response');
    recorded = descriptors(parse(row.descriptor_json, 'damaged_descriptors'));
    if (!validateResponse(envelope(current, response), current.trusted, scope.capability.registry).ok) fail('invalid_saved_response');
    complete = validateResponse(envelope(current, response, true), current.trusted, scope.capability.registry).ok;
    result = complete ? scoreResponse(envelope(current, response, true), current.trusted, scope.capability.registry) : null;
    if (row.is_complete !== (complete ? 1 : 0) || (complete ? !result?.ok || canonicalize(result) !== row.result_json : row.result_json !== null)) fail('damaged_result');
  }
  const ever = await db.getFirstAsync('SELECT revision FROM custom_square_mile_response_revisions WHERE session_id=? AND sample_id=? AND local_profile_id=? AND is_complete=1 LIMIT 1', [scope.sessionId, scope.sampleId, scope.actor]);
  const state = { ...current, revision: row?.revision || 0, response, descriptors: recorded, complete, result,
    errors: response ? validateResponse(envelope(current, response, true), current.trusted, scope.capability.registry).errors : ['overall:unassessed'], everComplete: Boolean(ever) };
  state.savedFingerprint = sha256(canonicalize({ context: current.contextJson, revision: state.revision, response, descriptors: recorded, complete, result }));
  await recheck(db, scope, current, intent);
  return state;
}
async function recoveryRow(db, scope) {
  const row = await db.getFirstAsync('SELECT * FROM custom_square_mile_recovery_drafts WHERE session_id=? AND sample_id=? AND local_profile_id=?', [scope.sessionId, scope.sampleId, scope.actor]);
  if (!row) return { row: null, token: null, revision: 0 };
  if (!Number.isSafeInteger(row.draft_revision) || row.draft_revision < 1 || !Number.isSafeInteger(row.base_revision) || row.base_revision < 0 ||
      !HASH.test(row.base_fingerprint) || !validTime(row.updated_at)) fail('damaged_recovery');
  parse(row.context_json, 'damaged_recovery');
  return { row, token: sha256(canonicalize({...row})), revision: row.draft_revision };
}
async function deleteRecovery(db, scope, recovery) {
  if (!recovery.row) return;
  const row = recovery.row;
  const result = await db.runAsync(`DELETE FROM custom_square_mile_recovery_drafts WHERE session_id=? AND sample_id=? AND local_profile_id=?
    AND draft_revision=? AND base_revision=? AND base_fingerprint=? AND context_json=? AND response_json=? AND updated_at=?`,
  [scope.sessionId, scope.sampleId, scope.actor, row.draft_revision, row.base_revision, row.base_fingerprint, row.context_json, row.response_json, row.updated_at]);
  if (Number(result.changes) !== 1) fail('stale_recovery');
}
function checkExpected(command, current, recovery) {
  if (!Number.isSafeInteger(command.expectedRevision) || command.expectedRevision !== current.revision ||
      !samePin(command.expectedIdentity) || command.expectedCupCount !== current.n || command.expectedFingerprint !== current.savedFingerprint ||
      command.expectedTastingContextToken !== current.contextToken || command.expectedRemovalGeneration !== current.removalGeneration) fail('stale_context');
  if (!Object.prototype.hasOwnProperty.call(command, 'expectedRecoveryRowToken') || command.expectedRecoveryRowToken !== recovery.token ||
      command.expectedDraftRevision !== recovery.revision) fail('stale_recovery');
}
function capture(command) {
  const scope = scopeOf(command);
  let copy;
  try { const { capability, ...data } = command; copy = JSON.parse(canonicalize(data)); } catch { fail('malformed_command'); }
  return { scope, command: copy };
}
async function readWithDb(db, command) { return readState(db, scopeOf(command), 'read'); }
async function readRecoveryWithDb(db, command) {
  const scope = scopeOf(command), current = await readState(db, scope, 'read'), recovery = await recoveryRow(db, scope);
  let response = null;
  const eligible = Boolean(recovery.row && recovery.row.base_revision === current.revision &&
    recovery.row.base_fingerprint === current.savedFingerprint && recovery.row.context_json === current.contextJson);
  if (eligible) {
    response = parse(recovery.row.response_json, 'damaged_recovery');
    if (!validateResponse(envelope(current, response), current.trusted, scope.capability.registry).ok) fail('invalid_recovery');
  }
  await recheck(db, scope, current, 'read');
  return { response, eligible, rowToken: recovery.token, draftRevision: recovery.revision, baseFingerprint: current.savedFingerprint };
}
async function saveWithDb(db, input, generateId, descriptorProjector = () => []) {
  const { scope, command } = capture(input), current = await readState(db, scope, 'save'), recovery = await recoveryRow(db, scope);
  checkExpected(command, current, recovery);
  const responseJson = canonicalize(command.response);
  if (!validateResponse(envelope(current, command.response), current.trusted, scope.capability.registry).ok) fail('invalid_response');
  const projected = descriptors(descriptorProjector(JSON.parse(responseJson)));
  const descriptorJson = canonicalize(projected);
  if (current.revision === 0 && !meaningful(command.response) || current.response && responseJson === canonicalize(current.response) && descriptorJson === canonicalize(current.descriptors)) {
    await recheck(db, scope, current, 'save');
    await deleteRecovery(db, scope, recovery);
    await recheck(db, scope, current, 'save');
    return { noChange: true, revision: current.revision, complete: current.complete, result: current.result };
  }
  if (!current.hasOwnership) fail('ownership_required');
  const final = validateResponse(envelope(current, command.response, true), current.trusted, scope.capability.registry);
  const result = final.ok ? scoreResponse(envelope(current, command.response, true), current.trusted, scope.capability.registry) : null;
  if (final.ok && !result?.ok) fail('score_unavailable');
  const id = generateId(); if (!UUID.test(id)) fail('invalid_id');
  await recheck(db, scope, current, 'save');
  await db.runAsync(`INSERT INTO custom_square_mile_response_revisions
    (id,session_id,sample_id,local_profile_id,revision,form_key,form_version,form_hash,cup_count,response_json,descriptor_json,is_complete,result_json,created_at)
    VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?)`, [id, scope.sessionId, scope.sampleId, scope.actor, current.revision + 1,
    PIN.form_key, PIN.form_version, PIN.form_hash, current.n, responseJson, descriptorJson, final.ok ? 1 : 0, result ? canonicalize(result) : null, new Date().toISOString()]);
  await deleteRecovery(db, scope, recovery);
  await recheck(db, scope, current, 'save');
  return { saved: true, revision: current.revision + 1, response: command.response, descriptors: projected,
    complete: final.ok, result, errors: final.errors, everComplete: current.everComplete || final.ok };
}
async function writeRecoveryWithDb(db, input) {
  const { scope, command } = capture(input), current = await readState(db, scope, 'recovery'), recovery = await recoveryRow(db, scope);
  checkExpected(command, current, recovery);
  if (!validateResponse(envelope(current, command.response), current.trusted, scope.capability.registry).ok) fail('invalid_recovery');
  if (!current.revision && !recovery.row && !meaningful(command.response)) { await recheck(db, scope, current, 'recovery'); return { noChange: true }; }
  await recheck(db, scope, current, 'recovery');
  const result = await db.runAsync(`INSERT INTO custom_square_mile_recovery_drafts
    (session_id,sample_id,local_profile_id,draft_revision,base_revision,base_fingerprint,context_json,response_json,updated_at)
    VALUES (?,?,?,?,?,?,?,?,?) ON CONFLICT(session_id,sample_id,local_profile_id) DO UPDATE SET
    draft_revision=excluded.draft_revision,base_revision=excluded.base_revision,base_fingerprint=excluded.base_fingerprint,
    context_json=excluded.context_json,response_json=excluded.response_json,updated_at=excluded.updated_at
    WHERE custom_square_mile_recovery_drafts.draft_revision=? AND custom_square_mile_recovery_drafts.base_revision=?
    AND custom_square_mile_recovery_drafts.base_fingerprint=? AND custom_square_mile_recovery_drafts.context_json=?
    AND custom_square_mile_recovery_drafts.response_json=? AND custom_square_mile_recovery_drafts.updated_at=?`,
  [scope.sessionId, scope.sampleId, scope.actor, recovery.revision + 1, current.revision, current.savedFingerprint, current.contextJson, canonicalize(command.response), new Date().toISOString(),
    recovery.revision, recovery.row?.base_revision ?? -1, recovery.row?.base_fingerprint ?? '', recovery.row?.context_json ?? '', recovery.row?.response_json ?? '', recovery.row?.updated_at ?? '']);
  if (Number(result.changes) !== 1) fail('stale_recovery');
  await recheck(db, scope, current, 'recovery');
  return { recoverySaved: true, draftRevision: recovery.revision + 1 };
}
async function discardRecoveryWithDb(db, input) {
  const { scope, command } = capture(input), current = await readState(db, scope, 'discard'), recovery = await recoveryRow(db, scope);
  checkExpected(command, current, recovery);
  await recheck(db, scope, current, 'discard');
  await deleteRecovery(db, scope, recovery);
  await recheck(db, scope, current, 'discard');
  return { discarded: Boolean(recovery.row) };
}
module.exports = { SCHEMA, readWithDb, saveWithDb, readRecoveryWithDb, writeRecoveryWithDb, discardRecoveryWithDb, meaningful };
