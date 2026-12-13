'use client';

import CodeMirror, {
  ExternalChange,
  Transaction,
  type EditorView,
  type ReactCodeMirrorProps,
} from '@uiw/react-codemirror';
import { useCallback, useLayoutEffect, useRef, useState } from 'react';

const setup = {
  lineNumbers: true,
  foldGutter: true,
  highlightActiveLine: true,
  autocompletion: true,
  closeBrackets: true,
  tabSize: 4,
};

type Props = Pick<ReactCodeMirrorProps, 'extensions' | 'height' | 'theme'> & {
  source: string;
  onSave: (text: string) => void;
};

// The parent keys this component by document. Only seed the controlled wrapper
// once so its delayed full-document updates cannot replay older keystrokes.
export default function DraftEditor({ source, onSave, ...options }: Props) {
  const [initial] = useState(source);
  const [view, setView] = useState<EditorView>();
  const save = useRef(onSave);
  useLayoutEffect(() => {
    save.current = onSave;
  }, [onSave]);
  const change = useCallback((text: string) => save.current(text), []);

  useLayoutEffect(() => {
    if (!view) return;
    const current = view.state.doc.toString();
    const next = source.replace(/\r\n?/g, '\n');
    if (current === next) return;

    // Reset or another tab changed the draft. Map the selection through only
    // the changed range, leaving untouched lines and undo history in place.
    let from = 0;
    while (from < current.length && current[from] === next[from]) from++;
    let to = current.length;
    let end = next.length;
    while (to > from && end > from && current[to - 1] === next[end - 1]) {
      to--;
      end--;
    }
    view.dispatch({
      changes: { from, to, insert: next.slice(from, end) },
      annotations: [ExternalChange.of(true), Transaction.addToHistory.of(false)],
    });
  }, [source, view]);

  return (
    <CodeMirror
      {...options}
      minHeight="400px"
      basicSetup={setup}
      onCreateEditor={setView}
      onChange={change}
      value={initial}
    />
  );
}
