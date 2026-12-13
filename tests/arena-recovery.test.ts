import { afterEach, expect, it, vi } from 'vitest';
import { persistPending, recoverPending } from '@/lib/arena';

const run = { id: 'sample', questionIds: ['greeting'] };
afterEach(() => {
  vi.unstubAllGlobals();
});

it('keeps the server save path available when browser storage throws', () => {
  const blocked = () => {
    throw new Error('Storage disabled');
  };
  vi.stubGlobal('localStorage', { getItem: blocked, setItem: blocked, removeItem: blocked });
  expect(persistPending(run.id, { 'greeting:python': 'print(1)' })).toBe(false);
  expect(persistPending(run.id, {})).toBe(false);
  expect(recoverPending(run)).toEqual({});
});

it('recovers only matching code drafts and clears the cache after sync', () => {
  const cache = new Map<string, string>();
  vi.stubGlobal('localStorage', {
    getItem: (key: string) => cache.get(key),
    setItem: (key: string, value: string) => cache.set(key, value),
    removeItem: (key: string) => cache.delete(key),
  });
  expect(
    persistPending(run.id, { 'greeting:cpp': '', 'other:cpp': 'oops', 'greeting:unknown': 'oops' }),
  ).toBe(true);
  expect(recoverPending(run)).toEqual({ 'greeting:cpp': '' });
  expect(persistPending(run.id, {})).toBe(true);
  expect(cache.size).toBe(0);
});
