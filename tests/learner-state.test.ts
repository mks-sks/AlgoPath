import { describe, expect, it } from 'vitest';
import {
  emptyState,
  hasLocalChanges,
  learnerStorageKey,
  mergeLearnerStates,
  newEnvelope,
  nextReviewDate,
  restoreEnvelope,
  restoreState,
} from '../src/lib/learner-state';
import type { LearnerState } from '../src/lib/types';
const stamp = '2026-01-01T10:00:00.000Z';
const clone = (state: LearnerState) => structuredClone(state);
describe('durable account snapshots and conflict resolution', () => {
  it('preserves an unsynced draft after reload instead of overwriting it with the old server copy', () => {
    const base = emptyState();
    base.drafts['problem:python'] = 'old';
    const local = clone(base);
    local.drafts['problem:python'] = 'new';
    const envelope = {
      ...newEnvelope('alice', local),
      base,
      dirty: true,
      revision: 3,
      generation: 1,
    };
    const restored = restoreEnvelope(JSON.stringify(envelope), 'alice');
    const merged = mergeLearnerStates(restored.base, restored.state, base);
    expect(merged.state.drafts['problem:python']).toBe('new');
    expect(hasLocalChanges(merged.state, base)).toBe(true);
  });
  it('never loads another account’s stored envelope', () => {
    const stored = { ...newEnvelope('alice'), dirty: true };
    stored.state.notes = [
      { id: 'secret', contextId: 'lesson', text: 'Private note', updatedAt: stamp },
    ];
    expect(restoreEnvelope(JSON.stringify(stored), 'bob').state.notes).toEqual([]);
    expect(learnerStorageKey('alice')).not.toBe(learnerStorageKey('guest'));
  });
  it('combines local and remote edits to different fields', () => {
    const base = emptyState(),
      local = clone(base),
      remote = clone(base);
    local.preferences.language = 'javascript';
    remote.preferences.dailyMinutes = 30;
    local.drafts['one:python'] = 'mine';
    remote.drafts['two:python'] = 'theirs';
    const result = mergeLearnerStates(base, local, remote).state;
    expect(result.preferences).toMatchObject({ language: 'javascript', dailyMinutes: 30 });
    expect(result.drafts).toEqual({ 'one:python': 'mine', 'two:python': 'theirs' });
  });
  it('retains both versions when the same code draft changes concurrently', () => {
    const base = emptyState();
    base.drafts['sum:python'] = 'start';
    const local = clone(base),
      remote = clone(base);
    local.drafts['sum:python'] = 'local code';
    remote.drafts['sum:python'] = 'remote code';
    const merged = mergeLearnerStates(base, local, remote);
    expect(merged.conflicts).toBe(1);
    expect(merged.state.drafts['sum:python']).toBe('local code');
    expect(merged.state.notes[0]).toMatchObject({ contextId: 'sum' });
    expect(merged.state.notes[0].text).toContain('remote code');
  });
  it('preserves large conflicting drafts without truncation', () => {
    const base = emptyState(),
      local = clone(base),
      remote = clone(base);
    local.drafts['large:javascript'] = 'mine';
    remote.drafts['large:javascript'] = 'x'.repeat(25000);
    const notes = mergeLearnerStates(base, local, remote).state.notes;
    expect(notes).toHaveLength(3);
    expect(notes.every((n) => n.text.length <= 10000)).toBe(true);
    expect(notes.map((n) => n.text.split('\n\n')[1]).join('')).toHaveLength(25000);
  });
  it('honors intentional note deletion without deleting a newly added remote note', () => {
    const base = emptyState();
    base.notes = [{ id: 'old', contextId: 'lesson', text: 'Remove me', updatedAt: stamp }];
    const local = clone(base),
      remote = clone(base);
    local.notes = [];
    remote.notes.push({
      id: 'new',
      contextId: 'lesson',
      text: 'From another device',
      updatedAt: stamp,
    });
    expect(mergeLearnerStates(base, local, remote).state.notes.map((n) => n.id)).toEqual(['new']);
  });
  it('never recreates a remote-deleted note when local content is unchanged', () => {
    const base = emptyState();
    base.notes = [{ id: 'old', contextId: 'lesson', text: 'Old note', updatedAt: stamp }];
    const remote = clone(base);
    remote.notes = [];
    expect(mergeLearnerStates(base, base, remote).state.notes).toEqual([]);
  });
  it('merges changes made while a previous save is in flight', () => {
    const sent = emptyState();
    sent.drafts['p:python'] = 'version 1';
    const current = clone(sent);
    current.drafts['p:python'] = 'version 2';
    const acknowledged = clone(sent);
    acknowledged.preferences.dailyMinutes = 30;
    const merged = mergeLearnerStates(sent, current, acknowledged).state;
    expect(merged.drafts['p:python']).toBe('version 2');
    expect(merged.preferences.dailyMinutes).toBe(30);
  });
  it('uses server verdicts even if local data claims acceptance', () => {
    const base = emptyState(),
      local = clone(base),
      remote = clone(base);
    local.submissions = [
      {
        id: 'fake',
        problemId: 'p',
        language: 'python',
        verdict: 'Accepted',
        passed: 99,
        total: 99,
        createdAt: stamp,
      },
    ];
    expect(mergeLearnerStates(base, local, remote).state.submissions).toEqual([]);
    expect(hasLocalChanges(local, base)).toBe(false);
  });
  it('keeps completed lessons complete when another session was earlier in that lesson', () => {
    const base = emptyState(),
      local = clone(base),
      remote = clone(base);
    local.lessons.a = {
      position: 2,
      completed: false,
      correct: false,
      updatedAt: '2026-01-02T00:00:00.000Z',
    };
    remote.lessons.a = { position: 4, completed: true, correct: true, updatedAt: stamp };
    const merged = mergeLearnerStates(base, local, remote).state.lessons.a;
    expect(merged.completed).toBe(true);
    expect(merged.correct).toBe(false);
  });
  it('does not treat server timestamps or note order alone as unsynced edits', () => {
    const base = emptyState();
    base.notes = [
      { id: 'a', contextId: 'l', text: 'A', updatedAt: stamp },
      { id: 'b', contextId: 'l', text: 'B', updatedAt: stamp },
    ];
    const local = clone(base);
    local.notes.reverse();
    local.notes[0].updatedAt = '2026-01-02T00:00:00.000Z';
    expect(hasLocalChanges(local, base)).toBe(false);
  });
  it('drops malformed local records while keeping valid ones and safe preferences', () => {
    const restored = restoreState(
      JSON.stringify({
        preferences: { language: 'unavailable' },
        notes: [null, { id: 'good', contextId: 'x', text: 'Saved', updatedAt: stamp }],
        drafts: { a: 42, b: 'code' },
        reviews: [{ id: 'bad' }],
      }),
    );
    expect(restored.preferences.language).toBe('python');
    expect(restored.notes).toHaveLength(1);
    expect(restored.drafts).toEqual({ b: 'code' });
    expect(restored.reviews).toEqual([]);
  });
  it('retains pending guest import metadata until an acknowledged account save', () => {
    const envelope = {
      ...newEnvelope('alice'),
      dirty: true,
      guestImport: { key: 'algopath:guest:v2', fingerprint: 'abc' },
    };
    expect(restoreEnvelope(JSON.stringify(envelope), 'alice').guestImport).toEqual(
      envelope.guestImport,
    );
  });
  it('schedules successive successful reviews and caps the interval', () => {
    const now = new Date(stamp);
    expect(nextReviewDate(0, true, now)).toEqual({
      interval: 1,
      dueAt: '2026-01-04T10:00:00.000Z',
    });
    expect(nextReviewDate(4, true, now).interval).toBe(4);
    expect(nextReviewDate(4, false, now)).toEqual({
      interval: 0,
      dueAt: '2026-01-02T10:00:00.000Z',
    });
  });
});

it('restores per-problem language choices and merges separate workspaces', () => {
  const base = emptyState();
  const local = restoreState(
    JSON.stringify({
      ...base,
      drafts: { 'sum-to-n:cpp': 'return n*(n+1)/2;' },
      practiceData: { draftLanguages: { 'practice:sum-to-n': 'cpp' } },
    }),
  );
  const remote = restoreState(
    JSON.stringify({
      ...base,
      practiceData: { draftLanguages: { 'shuffle:sum-to-n': 'javascript' } },
    }),
  );
  const { state } = mergeLearnerStates(base, local, remote);
  expect(state.practiceData?.draftLanguages).toEqual({
    'practice:sum-to-n': 'cpp',
    'shuffle:sum-to-n': 'javascript',
  });
  expect(state.drafts['sum-to-n:cpp']).toBe('return n*(n+1)/2;');
  expect(state.preferences.language).toBe('python');
});
