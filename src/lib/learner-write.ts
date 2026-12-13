import type { LearnerState } from './types';

// Keep uploads small even when importing many guest drafts. The caller keeps
// the full local snapshot until a server revision acknowledges every batch.
export function learnerWrite(state: LearnerState, base: LearnerState) {
  const drafts: Record<string, string> = {};
  const blindDrafts: Record<string, string> = {};
  const encoder = new TextEncoder();
  let remaining = 384 * 1024;
  let partial = false;
  function collect(
    current: Record<string, string> | undefined,
    previous: Record<string, string> | undefined,
    target: Record<string, string>,
  ) {
    for (const [key, source] of Object.entries(current ?? {})) {
      if (source === previous?.[key]) continue;
      const bytes = encoder.encode(JSON.stringify([key, source])).length;
      if (bytes > remaining) {
        partial = true;
        break;
      }
      remaining -= bytes;
      target[key] = source;
    }
  }
  collect(state.drafts, base.drafts, drafts);
  collect(state.practiceData?.blindDrafts, base.practiceData?.blindDrafts, blindDrafts);
  const body = JSON.stringify({
    ...state,
    submissions: [],
    draftMode: 'merge',
    drafts,
    practiceData: state.practiceData && { ...state.practiceData, blindDrafts },
  });
  const acknowledged = partial
    ? {
        ...state,
        drafts: { ...base.drafts, ...drafts },
        practiceData: state.practiceData && {
          ...state.practiceData,
          blindDrafts: { ...base.practiceData?.blindDrafts, ...blindDrafts },
        },
      }
    : state;
  return { body, partial, acknowledged };
}
