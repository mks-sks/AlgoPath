import { it, expect } from 'vitest';
import { learnerWrite } from '@/lib/learner-write';
import { emptyState, mergeLearnerStates } from '@/lib/learner-state';

it('batches large guest imports by UTF-8 size without losing unsent or concurrent edits', () => {
  const base = emptyState();
  const state = emptyState();
  state.practiceData = {
    activity: {},
    recent: {},
    bookmarks: {},
    blindDrafts: { 'shuffle:one:cpp': 'int main(){}' },
  };
  for (let i = 0; i < 10; i++) state.drafts[i + ':python'] = '🌱'.repeat(20000);
  const first = learnerWrite(state, base);
  expect(first.partial).toBe(true);
  expect(Buffer.byteLength(first.body)).toBeLessThan(500000);
  const latest = structuredClone(state);
  latest.drafts['0:python'] = '# changed while saving';
  let remote = first.acknowledged;
  for (let i = 0; i < 5; i++) {
    const pending = mergeLearnerStates(remote, latest, remote).state;
    const next = learnerWrite(pending, remote);
    const batch = JSON.parse(next.body);
    expect(Buffer.byteLength(next.body)).toBeLessThan(500000);
    if (i === 0) expect(batch.drafts['0:python']).toBe('# changed while saving');
    remote = next.acknowledged;
    if (!next.partial) break;
  }
  expect(remote.drafts).toEqual(latest.drafts);
  expect(remote.practiceData?.blindDrafts).toEqual(latest.practiceData?.blindDrafts);
  const unchanged = JSON.parse(learnerWrite(latest, remote).body);
  expect(unchanged.drafts).toEqual({});
  expect(unchanged.practiceData.blindDrafts).toEqual({});
});
