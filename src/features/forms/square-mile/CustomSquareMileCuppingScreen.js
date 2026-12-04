import React, { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, Alert, BackHandler, StyleSheet, View } from 'react-native';
import { Header } from '../../../components/ui/Header';
import { colors } from '../../../theme/colors';
import { getLocalProfileIdentity } from '../../../data/userProfileRepository';
import { getCustomSquareMileResponse, saveCustomSquareMileResponse, saveCustomSquareMileRecoveryDraft, discardCustomSquareMileRecoveryDraft } from '../../../data/sessionRepository';
import { getProcessLabel } from '../../cupping/constants/sessionDetails';
import { canonicalize } from '../contract/canonical';
import { CustomSquareMileFormView } from './CustomSquareMileFormView';
import { createCustomSquareMileSaveQueue } from './customSquareMileSaveQueue';

const defaults = () => ({ indicators: { sweetness: 0, acidity: 0, mouthfeel: 0, aftertaste: 0, structure: 0, cooling: 0 }, overall: null, general_comments: '' });
const writable = saved => saved?.access?.canWrite === true || saved?.access?.canEditCompleted === true;

// No navigation metadata is an identity source. This unactivated binding uses
// only the repository's actor-fenced response and identity projection.
export function CustomSquareMileCuppingScreen({ sessionId, sampleId, sampleCode, cupCount, onBackPress, onScanPress }) {
  const route = JSON.stringify([sessionId, sampleId, cupCount ?? null]);
  const routeRef = useRef(route); routeRef.current = route;
  const active = useRef(null), prompt = useRef(null), loadSequence = useRef(0);
  const [view, setView] = useState(null);
  const current = token => token?.alive === true && active.current === token && routeRef.current === token.route;
  const guard = async token => current(token) && await getLocalProfileIdentity() === token.actor && current(token);
  const publish = (token, update) => { if (current(token)) setView(previous => previous?.token === token ? update(previous) : previous); };
  const fail = async (token, title, error) => {
    if (!current(token)) return;
    let sameActor = false;
    try { sameActor = await guard(token); } catch { /* fail closed */ }
    if (!current(token)) return;
    const authorityFailure = !sameActor || /stale|actor|foreign|removed|unavailable|activate|changed/i.test(error?.message || '');
    token.blocked = true;
    publish(token, previous => ({ ...previous, failed: true, busy: false,
      ...(authorityFailure ? { response: null, saved: null } : {}) }));
    Alert.alert(title, authorityFailure ? 'Reopen the session before trying again.' : 'Your saved assessment is retained. Reopen the session before trying again.');
  };

  useEffect(() => {
    const token = { route, loadKey: ++loadSequence.current, alive: true, actor: null, blocked: false, busy: false, response: null, queue: null };
    active.current = token; prompt.current = null;
    setView({ token, loading: true, response: null, saved: null, pending: false, busy: false, failed: false });
    const load = async () => {
      try {
        const actor = await getLocalProfileIdentity();
        if (!current(token)) return;
        if (!actor) throw Error('tasting:actor_unavailable');
        token.actor = actor;
        const saved = await getCustomSquareMileResponse(sessionId, sampleId);
        if (!await guard(token)) throw Error('tasting:actor_changed');
        if (!current(token)) return;
        if (saved?.trusted?.f !== 3 || !Number.isInteger(saved.n) || saved.n < 1 || saved.n > 8 ||
          (cupCount != null && Number(cupCount) !== saved.n)) throw Error('custom:changed_context');
        token.response = saved.recoveryDraft || saved.response || defaults();
        token.queue = createCustomSquareMileSaveQueue({ sessionId, sampleId, initial: saved,
          isCurrent: () => current(token), guard: () => guard(token),
          save: saveCustomSquareMileResponse, recovery: saveCustomSquareMileRecoveryDraft, discard: discardCustomSquareMileRecoveryDraft });
        setView({ token, loading: false, response: token.response, saved, pending: Boolean(saved.recoveryDraft), busy: false, failed: false });
      } catch (error) {
        if (!current(token)) return;
        token.blocked = true;
        setView({ token, loading: false, response: null, saved: null, pending: false, busy: false, failed: true });
        Alert.alert('Could not open assessment', 'Reopen the session before trying again.');
      }
    };
    void load();
    return () => { token.alive = false; if (active.current === token) active.current = null; if (prompt.current?.token === token) prompt.current = null; };
  }, [sessionId, sampleId, cupCount]);

  const loaded = view?.token?.route === route && current(view.token) ? view : null;
  const edit = update => {
    const token = loaded?.token;
    if (!current(token) || token.blocked || token.busy || !writable(loaded.saved)) return;
    const next = update(token.response);
    if (canonicalize(next) === canonicalize(token.response)) return;
    token.response = next;
    publish(token, previous => ({ ...previous, response: next, pending: true }));
    const operation = token.queue.enqueue('recovery', next);
    operation.promise.then(result => {
      if (!current(token) || operation.revision !== token.queue.revision) return;
      if (result.ok) publish(token, previous => ({ ...previous, saved: result }));
      else void fail(token, 'Could not save draft', result.error);
    });
  };
  const primary = async () => {
    const token = loaded?.token;
    if (!current(token) || token.blocked || token.busy || !token.queue) return;
    token.busy = true; publish(token, previous => ({ ...previous, busy: true }));
    try {
      if (loaded.pending) {
        if (!writable(loaded.saved)) return;
        const operation = token.queue.enqueue('save', token.response), result = await operation.promise;
        if (!current(token) || operation.revision !== token.queue.revision) return;
        if (!result.ok) { await fail(token, 'Could not save assessment', result.error); return; }
        publish(token, previous => ({ ...previous, saved: result, pending: false }));
      } else {
        const revision = token.queue.revision, result = await token.queue.drain();
        if (!current(token) || revision !== token.queue.revision) return;
        if (!result.ok || !await guard(token)) { await fail(token, 'Could not open scanner', result.error || Error('tasting:actor_changed')); return; }
        if (current(token)) onScanPress?.();
      }
    } catch (error) { await fail(token, 'Could not finish assessment action', error); }
    finally { if (current(token)) { token.busy = false; publish(token, previous => ({ ...previous, busy: false })); } }
  };
  const back = async () => {
    if (routeRef.current !== route) return;
    const token = loaded?.token;
    if (!token?.queue) { onBackPress?.(); return; }
    if (!current(token) || token.busy) return;
    if (token.blocked && !loaded.response) { onBackPress?.(); return; }
    if (!loaded.pending) {
      token.busy = true; publish(token, previous => ({ ...previous, busy: true }));
      try {
        const revision = token.queue.revision, result = await token.queue.drain();
        if (!current(token) || revision !== token.queue.revision) return;
        if (!result.ok || !await guard(token)) { await fail(token, 'Could not leave assessment', result.error || Error('tasting:actor_changed')); return; }
        if (current(token)) onBackPress?.();
      } catch (error) { await fail(token, 'Could not leave assessment', error); }
      finally { if (current(token)) { token.busy = false; publish(token, previous => ({ ...previous, busy: false })); } }
      return;
    }
    const operation = { token, revision: token.queue.revision }; prompt.current = operation;
    Alert.alert('Leave unsaved edits?', 'Your last saved assessment is retained. Unsaved edits will be discarded.', [
      { text: 'Stay', style: 'cancel', onPress: () => { if (prompt.current === operation) prompt.current = null; } },
      { text: 'Leave', style: 'destructive', onPress: async () => {
        if (!current(token) || token.busy || prompt.current !== operation || token.queue.revision !== operation.revision) return;
        token.busy = true; publish(token, previous => ({ ...previous, busy: true }));
        try {
          await token.queue.drain();
          if (!current(token) || token.queue.revision !== operation.revision) return;
          // Explicit Leave may discard through a failed recovery latch, using
          // only accepted exact CAS. An uncertain newer draft fails that CAS.
          const discard = token.queue.enqueue('discard', token.response), result = await discard.promise;
          if (!current(token) || token.queue.revision !== discard.revision || prompt.current !== operation) return;
          if (!result.ok) { await fail(token, 'Could not discard edits', result.error); return; }
          prompt.current = null; onBackPress?.();
        } catch (error) { await fail(token, 'Could not discard edits', error); }
        finally { if (current(token)) { token.busy = false; publish(token, previous => ({ ...previous, busy: false })); } }
      } },
    ]);
  };
  useEffect(() => { const subscription = BackHandler.addEventListener('hardwareBackPress', () => { void back(); return true; }); return () => subscription.remove(); }, [back]);

  if (!loaded?.response) return <View style={styles.screen}><Header title={sampleCode} variant="back" onBackPress={back} />{loaded?.loading && <ActivityIndicator color={colors.ink} />}</View>;
  return <CustomSquareMileFormView key={`${sessionId}:${sampleId}:${loaded.token.actor}:${loaded.token.loadKey}`}
    sampleCode={sampleCode} permittedIdentity={!loaded.failed && loaded.saved?.identity?.visible === true ? { name: loaded.saved.identity.name, process: getProcessLabel(loaded.saved.identity.process) } : null}
    response={loaded.response} recordedDescriptors={loaded.pending ? undefined : loaded.saved.descriptors} onResponseChange={edit} onBackPress={back} onPrimaryPress={primary}
    primaryLabel={loaded.pending ? 'SAVE' : 'SCAN CUP'} primaryDisabled={loaded.failed || loaded.pending && !writable(loaded.saved)} primaryBusy={loaded.busy}
    readOnly={loaded.failed || !writable(loaded.saved)} />;
}
const styles = StyleSheet.create({ screen: { flex: 1, backgroundColor: colors.background } });
