// One loaded actor/sample lifetime. Responses are frozen at enqueue; expected
// CAS fields are frozen from ONLY this queue's last accepted acknowledgement
// before dispatch. A failure never rebases against a fresh/foreign database read.
const { canonicalize } = require('../contract/canonical');
const copy = value => JSON.parse(JSON.stringify(value));
const freeze = value => { if (value && typeof value === 'object') { Object.values(value).forEach(freeze); Object.freeze(value); } return value; };
const failed = error => ({ ok: false, error });
function createCustomSquareMileSaveQueue({ sessionId, sampleId, initial, isCurrent, guard, save, recovery, discard }) {
  let accepted = freeze(copy(initial)), tail = Promise.resolve({ ok: true }), revision = 0, failure = null;
  const initialIdentity = canonicalize(accepted.trusted.identity), initialCount = accepted.n, initialGeneration = accepted.removalGeneration;
  return {
    enqueue(intent, response) {
      const currentRevision = ++revision, captured = freeze(copy(response));
      tail = tail.then(async () => {
        if (failure && intent !== 'discard') return failed(failure);
        if (!isCurrent() || !await guard()) throw Error('custom:stale_context');
        if (!isCurrent()) throw Error('custom:stale_context');
        const command = freeze({ sessionId, sampleId, response: captured,
          expectedRevision: accepted.revision, expectedIdentity: copy(accepted.trusted.identity), expectedCupCount: accepted.n,
          expectedFingerprint: accepted.savedFingerprint, expectedTastingContextToken: accepted.tasting.contextToken,
          expectedRemovalGeneration: accepted.removalGeneration, expectedRecoveryRowToken: accepted.recoveryRowToken,
          expectedDraftRevision: accepted.draftRevision });
        const action = { save, recovery, discard }[intent];
        if (typeof action !== 'function') throw Error('custom:invalid_intent');
        const result = await action(command);
        if (!isCurrent() || !await guard() || !isCurrent()) throw Error('custom:stale_context');
        if (result?.ok !== true || result.n !== initialCount || result.removalGeneration !== initialGeneration ||
          canonicalize(result.trusted?.identity) !== initialIdentity || typeof result.tasting?.contextToken !== 'string') throw Error('custom:invalid_acknowledgement');
        accepted = freeze(copy(result));
        return result;
      }).catch(error => { failure = error; return failed(error); });
      return { revision: currentRevision, promise: tail };
    },
    async drain() { while (true) { const pending = tail, result = await pending; if (pending === tail) return result; } },
    get revision() { return revision; },
    get accepted() { return accepted; },
    get failed() { return failure !== null; },
  };
}
module.exports = { createCustomSquareMileSaveQueue };
