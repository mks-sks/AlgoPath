import {
  Braces,
  Layers,
  Search,
  GitBranch,
  Repeat2,
  Boxes,
  Hash,
  Workflow,
  Code2,
  Network,
} from 'lucide-react';
export function TopicIcon({ id, size = 21 }: { id: string; size?: number }) {
  const Icon = id.includes('program')
    ? Code2
    : id.includes('array')
      ? Braces
      : id.includes('search')
        ? Search
        : id.includes('sort')
          ? Layers
          : id.includes('two')
            ? Hash
            : id.includes('window')
              ? Boxes
              : id.includes('stack')
                ? Layers
                : id.includes('recursion')
                  ? Repeat2
                  : id.includes('advanced')
                    ? Network
                    : id.includes('patterns')
                      ? Workflow
                      : GitBranch;
  return <Icon size={size} />;
}
