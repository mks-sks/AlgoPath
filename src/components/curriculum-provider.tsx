'use client';
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { modules, topics, lessons, problems, applications, glossary } from '@/content/curriculum';
const bundled = { modules, topics, lessons, problems, applications, glossary };
const Context = createContext({
  ...bundled,
  loading: false,
  source: 'bundled' as 'bundled' | 'database',
});
export function CurriculumProvider({ children }: { children: ReactNode }) {
  const [content, setContent] = useState(bundled);
  const [loading, setLoading] = useState(true);
  const [source, setSource] = useState<'bundled' | 'database'>('bundled');
  useEffect(() => {
    let active = true;
    const controller = new AbortController();
    fetch('/api/curriculum', { signal: controller.signal })
      .then((r) => {
        if (!r.ok) throw new Error('Curriculum unavailable');
        return r.json();
      })
      .then((data) => {
        if (
          active &&
          [data.modules, data.topics, data.lessons, data.problems, data.applications].every(
            Array.isArray,
          ) &&
          data.glossary &&
          typeof data.glossary === 'object' &&
          !Array.isArray(data.glossary)
        ) {
          setContent(data);
          setSource('database');
        }
      })
      .catch(() => {
        /* The reviewed bundled curriculum supports offline guest exploration. */
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
      controller.abort();
    };
  }, []);
  return <Context.Provider value={{ ...content, loading, source }}>{children}</Context.Provider>;
}
export const useCurriculum = () => useContext(Context);
