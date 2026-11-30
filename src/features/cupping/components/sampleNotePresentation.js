// Read-only drawer presentation. Never alter global save/descriptor projections.
const { PROFILE, resolvePinnedForm } = require('../../forms/contract');
const { NOTES } = require('../data/cvaResponse');
const EMPTY_NOTE = 'No notes saved yet.';
const noteText = value => typeof value === 'string' && value.trim() ? value : '';
function notePinKey(pin) {
  return JSON.stringify([pin?.cuppingForm ?? pin?.f, pin?.formKey ?? pin?.form_key,
    pin?.formVersion ?? pin?.form_version, pin?.formHash ?? pin?.form_hash, pin?.loadedSessionId]);
}
function supportedNotes(pin, f, sessionId) {
  if ((pin?.cuppingForm ?? pin?.f) !== f ||
      (pin?.loadedSessionId != null && pin.loadedSessionId !== sessionId)) return [];
  const resolved = resolvePinnedForm(PROFILE, f, { form_key: pin?.formKey ?? pin?.form_key,
    form_version: pin?.formVersion ?? pin?.form_version, form_hash: pin?.formHash ?? pin?.form_hash });
  return resolved.ok ? resolved.manifest.fields.filter(field => ['optional_text', 'optional_text_mapping'].includes(field.type)) : [];
}
function cvaDrawerNoteGroups(groups, fields) {
  const input = Array.isArray(groups) ? groups : [];
  const keys = fields.find(field => field.id === 'affective_notes')?.keys || [];
  const skeleton = Object.entries(NOTES).filter(([key]) => keys.includes(key))
    .map(([key, label]) => ({ key, label: `${label} notes`, notes: '' }));
  if (fields.some(field => field.id === 'general_affective_notes')) skeleton.push({ key: 'general_affective_notes', label: 'General tasting notes', notes: '' });
  // Keep every additional existing populated group under its actual saved label.
  return [...skeleton.map(group => input.find(saved => saved.key === group.key) || group),
    ...input.filter(group => !skeleton.some(known => known.key === group.key) && fields.some(field => field.id === group.key && field.type === 'optional_text') && noteText(group.notes))];
}
module.exports = { EMPTY_NOTE, noteText, notePinKey, supportedNotes, cvaDrawerNoteGroups };
