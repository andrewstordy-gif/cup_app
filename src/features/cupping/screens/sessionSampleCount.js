// Display-only local membership, never cup/score/announced-host totals.
function localSessionSampleCount(presentation) {
  const creator = presentation?.tasting?.isLocalCreator;
  const samples = presentation?.session?.samples;
  if (typeof creator !== 'boolean' || !Array.isArray(samples) || [...samples].some(sample =>
    !sample || typeof sample !== 'object' || Array.isArray(sample) || typeof sample.id !== 'string' || !sample.id.trim() || sample.id !== sample.id.trim())) return null;
  if (creator) return new Set(samples.map(sample => sample.id)).size;
  const hasActivation = samples.some(sample => Object.prototype.hasOwnProperty.call(sample, 'tastingActive'));
  if (!hasActivation) return new Set(samples.map(sample => sample.id)).size;
  if (samples.some(sample => !Object.prototype.hasOwnProperty.call(sample, 'tastingActive') || typeof sample.tastingActive !== 'boolean')) return null;
  const membership = new Map();
  for (const sample of samples) {
    if (membership.has(sample.id) && membership.get(sample.id) !== sample.tastingActive) return null;
    membership.set(sample.id, sample.tastingActive);
  }
  return [...membership.values()].filter(active => active).length;
}
function sessionSampleCountLabel(presentation) {
  const count = localSessionSampleCount(presentation);
  return count == null ? 'Count unavailable' : `${count} ${count === 1 ? 'sample' : 'samples'}`;
}
module.exports = { localSessionSampleCount, sessionSampleCountLabel };
