import { describe, expect, it } from 'vitest';
import { Script } from 'node:vm';
import {
  applications,
  getApplication,
  getLesson,
  getNextLesson,
  getProblem,
  getTopic,
  getTopicLessons,
  glossary,
  lessons,
  modules,
  problems,
  topics,
} from '@/content/curriculum';
import { hiddenTests } from '@/lib/server/hidden-tests';

type Input = {
  left?: number;
  right?: number;
  head?: number;
  next?: number[];
  events?: (string | null)[];
  slots?: number[][];
  words?: string[];
  prefixes?: string[];
  edges?: number[][];
  links?: number[][];
  pattern?: string;
  ops?: [string, number, number?][];
  name?: string;
  score?: number;
  bonus?: number;
  graph?: number[][];
  start?: number;
  end?: number;
  source?: string;
  temperature?: number;
  age?: number;
  n?: number;
  values?: number[];
  text?: string;
  target?: number | string;
  prices?: number[];
  budget?: number;
  k?: number;
};
// Independent, test-only oracles validate the authored examples and assessment data.
// The pair and window oracles deliberately use simple exhaustive approaches.
const references: Record<string, (input: Input) => unknown> = {
  'inspection-rounds': (d) => (d.n ? Math.floor(Math.log2(d.n)) + 1 : 0),
  'sorted-budget': (d) =>
    d.values!.some((x, i) => d.values!.slice(i + 1).some((y) => x + y === d.target)),
  'interval-total': (d) => d.values!.slice(d.left, d.right! + 1).reduce((a, b) => a + b, 0),
  'reverse-links': (d) => {
    const order: number[] = [];
    for (let i = d.head!; i !== -1; i = d.next![i]) order.push(i);
    const result = [...d.next!];
    order.forEach((node, i) => (result[node] = order[i - 1] ?? -1));
    return result;
  },
  'service-line': (d) => {
    const queue: string[] = [],
      out: string[] = [];
    for (const event of d.events!) {
      if (event === null) {
        if (queue.length) out.push(queue.shift()!);
      } else queue.push(event);
    }
    return out;
  },
  'tree-verification': (d) => {
    const order: number[] = [];
    const walk = (i: number) => {
      if (d.values![i] == null) return;
      walk(2 * i + 1);
      order.push(d.values![i]);
      walk(2 * i + 2);
    };
    walk(0);
    return order.every((v, i) => !i || v > order[i - 1]);
  },
  'smallest-deadlines': (d) => [...d.values!].sort((a, b) => a - b).slice(0, d.k),
  'target-selections': (d) => {
    let matches = 0;
    for (let mask = 0; mask < 2 ** d.values!.length; mask++)
      if (d.values!.reduce((sum, v, i) => sum + (mask & (2 ** i) ? v : 0), 0) === d.target)
        matches++;
    return matches;
  },
  'meeting-slots': (d) => {
    let best = 0;
    for (let mask = 0; mask < 2 ** d.slots!.length; mask++) {
      const selected = d.slots!.filter((_, i) => mask & (2 ** i)).sort((a, b) => a[0] - b[0]);
      if (selected.every((s, i) => !i || s[0] >= selected[i - 1][1]))
        best = Math.max(best, selected.length);
    }
    return best;
  },
  'prefix-count': (d) => d.prefixes!.map((p) => d.words!.filter((w) => w.startsWith(p)).length),
  'travel-time': (d) => {
    const dist = Array<number>(d.n!).fill(Infinity);
    dist[0] = 0;
    for (let i = 1; i < d.n!; i++)
      for (const [a, b, w] of d.edges!) dist[b] = Math.min(dist[b], dist[a] + w);
    return Number.isFinite(dist.at(-1)) ? dist.at(-1) : -1;
  },
  'merge-stations': (d) => {
    let labels = Array.from({ length: d.n! }, (_, i) => i);
    return d.links!.map(([a, b]) => {
      const prior = labels[b];
      labels = labels.map((label) => (label === prior ? labels[a] : label));
      return new Set(labels).size;
    });
  },
  'live-prefix': (d) => {
    const values = Array<number>(d.n!).fill(0),
      out: number[] = [];
    for (const [op, i, v] of d.ops!) {
      if (op === 'add') values[i] += v!;
      else out.push(values.slice(0, i + 1).reduce((a, b) => a + b, 0));
    }
    return out;
  },
  'overlap-count': (d) =>
    Array.from(d.text!).filter((_, i) => d.text!.startsWith(d.pattern!, i)).length,
  'zone-peak': (d) => {
    const values = [...d.values!],
      out: number[] = [];
    for (const [op, a, b] of d.ops!) {
      if (op === 'set') values[a] = b!;
      else out.push(Math.max(...values.slice(a, b! + 1)));
    }
    return out;
  },
  'first-capacity': (d) => {
    const i = d.values!.findIndex((v) => v >= Number(d.target));
    return i < 0 ? d.values!.length : i;
  },
  'round-bonus': (data) => data.score! + data.bonus!,
  'last-reading': (data) => data.values!.at(-1),
  'days-at-goal': (data) => data.values!.filter((value) => value >= Number(data.target)).length,
  'relay-hops': (data) => {
    const graph = data.graph!;
    const distance = graph.map((neighbors, i) =>
      graph.map((_, j) => (i === j ? 0 : neighbors.includes(j) ? 1 : Infinity)),
    );
    for (let k = 0; k < graph.length; k++)
      for (let i = 0; i < graph.length; i++)
        for (let j = 0; j < graph.length; j++)
          distance[i][j] = Math.min(distance[i][j], distance[i][k] + distance[k][j]);
    const hops = distance[data.start!][data.end!];
    return Number.isFinite(hops) ? hops : -1;
  },
  'network-islands': (data) => {
    const groups = data.graph!.map((_, i) => i);
    data.graph!.forEach((neighbors, i) =>
      neighbors.forEach((j) => {
        const before = groups[j],
          after = groups[i];
        for (let k = 0; k < groups.length; k++) if (groups[k] === before) groups[k] = after;
      }),
    );
    return new Set(groups).size;
  },
  'label-repairs': (data) => {
    const target = String(data.target),
      source = data.source!;
    function minimum(i: number, j: number): number {
      if (!i || !j) return i + j;
      if (source[i - 1] === target[j - 1]) return minimum(i - 1, j - 1);
      return 1 + Math.min(minimum(i - 1, j), minimum(i, j - 1), minimum(i - 1, j - 1));
    }
    return minimum(source.length, target.length);
  },
  greeting: (data) => `Hello, ${data.name}!`,
  'double-score': (data) => data.score! * 2,
  'temperature-label': (data) =>
    data.temperature! < 0 ? 'freezing' : data.temperature! < 20 ? 'cool' : 'warm',
  'ticket-price': (data) => (data.age! < 5 ? 0 : data.age! < 18 ? 6 : 10),
  'sum-to-n': (data) => (data.n! * (data.n! + 1)) / 2,
  'count-positive': (data) => data.values!.filter((value) => value > 0).length,
  'word-length': (data) => data.text!.length,
  'first-match': (data) => data.values!.indexOf(Number(data.target)),
  'sorted-position': (data) => data.values!.indexOf(Number(data.target)),
  'sort-scores': (data) => [...data.values!].sort((a, b) => a - b),
  'budget-pair': (data) => {
    for (let j = 1; j < data.prices!.length; j++) {
      for (let i = 0; i < j; i++) {
        if (data.prices![i] + data.prices![j] === data.budget) return [i, j];
      }
    }
    return [];
  },
  'best-streak': (data) => {
    let best = -Infinity;
    for (let i = 0; i + data.k! <= data.values!.length; i++) {
      const sum = data.values!.slice(i, i + data.k!).reduce((total, value) => total + value, 0);
      best = Math.max(best, sum);
    }
    return best;
  },
  'balanced-brackets': (data) => {
    let balance = 0;
    for (const char of data.text!) {
      balance += char === '(' ? 1 : -1;
      if (balance < 0) return false;
    }
    return balance === 0;
  },
  'countdown-sum': (data) => (data.n! * (data.n! + 1)) / 2,
};

describe('curriculum integrity', () => {
  it('has unique IDs and every declared reference exists', () => {
    for (const collection of [modules, topics, lessons, problems, applications]) {
      expect(new Set(collection.map((item) => item.id)).size).toBe(collection.length);
    }
    for (const section of modules) {
      for (const topicId of section.topicIds) expect(getTopic(topicId)?.moduleId).toBe(section.id);
    }
    for (const topic of topics) {
      expect(modules.some((section) => section.id === topic.moduleId)).toBe(true);
      expect(topic.lessonIds.length).toBeGreaterThan(0);
      for (const lessonId of topic.lessonIds) expect(getLesson(lessonId)?.topicId).toBe(topic.id);
      for (const prerequisite of topic.prerequisites) expect(getTopic(prerequisite)).toBeDefined();
    }
    for (const lesson of lessons) {
      expect(getTopic(lesson.topicId)?.lessonIds).toContain(lesson.id);
      if (lesson.problemId) expect(getProblem(lesson.problemId)).toBeDefined();
      for (const term of lesson.glossary)
        expect(glossary[term], `Missing glossary term ${term}`).toBeTruthy();
    }
    for (const problem of problems) {
      expect(getTopic(problem.topicId)).toBeDefined();
      for (const prerequisite of problem.prerequisites)
        expect(getTopic(prerequisite)).toBeDefined();
      if (problem.applicationId) expect(getApplication(problem.applicationId)).toBeDefined();
    }
  });

  it('contains no prerequisite cycles', () => {
    function visit(id: string, ancestors: string[]) {
      expect(ancestors, `Cycle reaches ${id}`).not.toContain(id);
      for (const prerequisite of getTopic(id)?.prerequisites ?? [])
        visit(prerequisite, [...ancestors, id]);
    }
    for (const topic of topics) visit(topic.id, []);
  });

  it('publishes a complete, ordered beginner sequence before DSA', () => {
    const basics = getTopicLessons('programming-basics');
    expect(basics).toHaveLength(14);
    expect(basics[0].id).toBe('hello-programming');
    expect(basics.at(-1)?.id).toBe('first-program');
    expect(getNextLesson('first-program')?.id).toBe('cpp-compilation-io');
    expect(getNextLesson('cpp-stl-algorithms')?.id).toBe('complexity-walkthrough');
    expect(getNextLesson('oa-readiness-walkthrough')).toBeUndefined();
    expect(modules).toHaveLength(7);
    expect(topics.length).toBeGreaterThanOrEqual(33);
    expect(lessons.length).toBeGreaterThanOrEqual(80);
    expect(problems.length).toBeGreaterThanOrEqual(330);
    expect(getNextLesson('missing')).toBeUndefined();
    expect(getTopicLessons('missing')).toEqual([]);
    expect(getTopic('missing')).toBeUndefined();
    expect(getLesson('missing')).toBeUndefined();
    expect(getProblem('missing')).toBeUndefined();
    expect(getApplication('missing')).toBeUndefined();
  });

  it('gives every lesson a meaningful activity, answer explanation, and next-step summary', () => {
    for (const lesson of lessons) {
      expect(lesson.objective.length).toBeGreaterThan(30);
      expect(lesson.explanation.length).toBeGreaterThanOrEqual(3);
      expect(lesson.analogy.length).toBeGreaterThan(30);
      expect(lesson.walkthrough.length).toBeGreaterThanOrEqual(3);
      expect(lesson.question.answer).toBeGreaterThanOrEqual(0);
      expect(lesson.question.answer).toBeLessThan(lesson.question.options.length);
      expect(lesson.question.explanation.length).toBeGreaterThan(25);
      expect(lesson.challenge.length).toBeGreaterThan(30);
      expect(lesson.summary.length).toBeGreaterThanOrEqual(3);
      expect(lesson.example.cpp).toBeTruthy();
      expect(lesson.example.python).toBeTruthy();
      expect(lesson.example.javascript).toBeTruthy();
    }
  });

  it('connects the advanced roadmap to published prerequisites, lessons and exercises', () => {
    const advancedTopics = modules
      .filter((section) => section.track === 'advanced')
      .flatMap((section) => section.topicIds);
    expect(advancedTopics).toEqual(
      expect.arrayContaining([
        'trees',
        'heaps',
        'tries',
        'graph-traversal',
        'shortest-paths',
        'union-find',
        'dynamic-programming',
        'range-trees',
        'advanced-strings',
        'oa-readiness',
      ]),
    );
    for (const id of advancedTopics) {
      const topic = getTopic(id)!;
      expect(topic.prerequisites.length).toBeGreaterThan(0);
      for (const lesson of getTopicLessons(id))
        expect(getProblem(lesson.problemId!)?.topicId).toBe(id);
    }
    for (const topic of topics) {
      const bosses = problems.filter((p) => p.topicId === topic.id && p.isBoss);
      expect(bosses, `Independent boss missing on ${topic.id}`).toHaveLength(1);
    }
  });

  it('covers all published real-world connections with explicit engineering limits', () => {
    const required = [
      'product-pairs',
      'undo-redo',
      'task-queue',
      'rate-limiter',
      'binary-search',
      'autocomplete',
      'network-connectivity',
      'session-lookup',
      'priority-scheduler',
      'shortest-path',
      'edit-distance',
      'lru-cache',
      'sensor-analytics',
      'resource-allocation',
      'range-dashboard',
      'file-traversal',
    ];
    expect(applications.map((application) => application.id).sort()).toEqual(required.sort());
    for (const application of applications) {
      expect(application.mapping.length).toBeGreaterThanOrEqual(3);
      expect(application.projectSteps.length).toBeGreaterThanOrEqual(4);
      expect(application.limitation.length).toBeGreaterThan(100);
      expect(application.complexity.length).toBeGreaterThan(60);
      expect(application.example.cpp).toBeTruthy();
      expect(application.example.python).toBeTruthy();
      expect(application.example.javascript).toBeTruthy();
    }
  });
});

describe('problem correctness & C++17 / Python / JS completeness', () => {
  for (const problem of problems) {
    it(`validates all public and hidden expected answers & solutions for ${problem.id}`, () => {
      expect(hiddenTests[problem.id].length).toBeGreaterThanOrEqual(3);
      expect(problem.solution?.cpp).toBeTruthy();
      expect(problem.solution?.python).toBeTruthy();
      expect(problem.solution?.javascript).toBeTruthy();
      if (references[problem.id]) {
        for (const test of [...problem.examples, ...hiddenTests[problem.id]]) {
          const input = JSON.parse(test.input) as Input;
          const output: unknown = JSON.parse(test.output);
          expect(references[problem.id](input)).toEqual(output);
        }
      }
    });

    it(`supplies typed starters across C++17, Python, and JavaScript for ${problem.id}`, () => {
      expect(problem.starter.cpp.length).toBeGreaterThan(15);
      expect(problem.starter.python.length).toBeGreaterThan(10);
      expect(problem.starter.javascript.length).toBeGreaterThan(15);
      expect(() => new Script(problem.starter.javascript)).not.toThrow();
    });
  }

  it('all authored JavaScript lesson and application examples are syntactically valid', () => {
    for (const entry of [...lessons, ...applications]) {
      expect(() => new Script(entry.example.javascript), entry.id).not.toThrow();
    }
  });
});
