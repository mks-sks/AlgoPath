# Curriculum and content authoring

AlgoPath publishes a small, complete beginner sequence before expanding into more advanced DSA. Source content is original and typed; seeded PostgreSQL records are the editable publication store. The application must never imply that an unimplemented module, unavailable judge, or authored hint is a completed course, a real verdict, or an AI response.

## Published curriculum

The catalog has 25 topics, 41 lessons, 36 problems, 25 interactive traces and 11 Real-World Connect applications. Every lesson includes worked Python and JavaScript examples, an understanding check and a practice activity. The path groups published topics into four stages.

| Stage                    | Topics                                                                                                                        |
| ------------------------ | ----------------------------------------------------------------------------------------------------------------------------- |
| Programming fundamentals | Programming basics, complexity, arrays, linear search, sorting, binary search and boundary search                             |
| Core data structures     | Hash maps, linked lists, stacks, queues, recursion, binary search trees, heaps and tries                                      |
| Algorithmic patterns     | Two pointers, sliding windows, prefix sums, backtracking and greedy algorithms                                                |
| Advanced algorithms      | Graph traversal, weighted shortest paths, dynamic programming, union-find, Fenwick and segment trees, and KMP string matching |

Learners can open any topic directly. Each topic has six activities, ending with an independently judged placement challenge. The boss is the highest-difficulty published problem for the topic, with ties ordered by problem ID. Learning activity completion and a successful placement are tracked separately.

The beginner order is:

1. `hello-programming`
2. `variables`
3. `data-types`
4. `input-output`
5. `operators`
6. `conditionals`
7. `loops`
8. `functions`
9. `lists`
10. `strings`
11. `debugging`
12. `problem-solving`
13. `loop-patterns`
14. `first-program`

The first beginner URL is `/learn/programming-basics/hello-programming`. The first DSA URL is `/learn/arrays/array-traversal`.

| Topic ID         | Lesson ID                    |
| ---------------- | ---------------------------- |
| `arrays`         | `array-traversal`            |
| `linear-search`  | `linear-search-steps`        |
| `binary-search`  | `binary-search-halves`       |
| `sorting`        | `sorting-neighbors`          |
| `two-sum`        | `two-sum-complements`        |
| `sliding-window` | `sliding-window-sums`        |
| `stacks`         | `stack-last-in-first-out`    |
| `recursion`      | `recursion-smaller-problems` |

The advanced lesson IDs are `bfs-first-arrival` and `dfs-components` under `graph-traversal`, and `edit-distance-prefixes` under `dynamic-programming`. Each links to a graded exercise. The guided lab at `/lab` introduces six increasing levels of independence and uses the same problem drafts and grading contract as the practice library.

Do not rename published IDs casually. URLs, saved drafts, progress, notes, prerequisites, and submission records refer to them. A rename requires a migration and redirects.

## Source organization

- `src/lib/types.ts` defines the shared curriculum contracts.
- `src/content/curriculum.ts` defines module/topic order and glossary terms, reexports content, and supplies lookup helpers.
- `src/content/lessons.ts` contains learner-facing lesson content.
- `src/content/problems.ts` contains public statements, examples, hints, and language starters.
- `src/content/applications.ts` contains practical applications, mappings, tradeoffs, example implementations, and optional project briefs.
- `src/lib/server/hidden-tests.ts` contains private assessment inputs and expected outputs. Never import it into a client component, public content export, or ordinary curriculum endpoint.
- `prisma/seed.ts` creates initial database content and relationships.
- `tests/content.test.ts` checks relationships, pedagogy fields, example syntax, and deterministic expected answers.

The source helpers return `undefined` for unknown individual IDs and an empty list for an unknown topic. `getNextLesson` follows the declared module/topic/lesson order, and returns `undefined` at the end of the published sequence.

## Instructional conventions

Start with one observable objective. Explain unfamiliar language before using it to solve a harder problem. Everyday analogies introduce an idea, but the algorithm explanation must still describe what the code actually does.

Python is the recommended beginner language. Every lesson also supplies a JavaScript equivalent. Explain language differences when learners first meet them: `let` and `const`, Python indentation, JavaScript braces, boolean spelling, and returned values versus printed output. Keep early code short enough to trace by hand.

The I/O lesson introduces named JSON fields and a prepared `solve(data)` function. Beginners may edit the answer inside that scaffold before they learn to define functions independently. Do not require them to write file-reading, JSON parsing, or process code. The complete function lesson follows later. Early practice links are optional extensions; a learner should be able to proceed through the conceptual sequence before independently implementing an exercise.

Questions should test the lesson objective, not trivia. Distractors should reflect likely misconceptions, such as counting indexes from one, including the excluded range end, or confusing a value with its position. Explain why the correct answer follows from the trace. Completion or a correct comprehension answer is learning evidence; neither is equivalent to an independently accepted coding submission.

A micro-challenge may be a prediction, a small edit, a debugging task, or a tracing exercise. When it is not evaluated by the isolated judge, do not label it a judged pass. Avoid giving production-performance claims to educational implementations: bubble sort is deliberately quadratic, full undo snapshots consume memory, and rolling-window models need distributed coordination before production use.

Complexity claims must match the supplied implementation. For example, the fixed-window lesson initializes a sum with an index loop rather than copying a slice, preserving its O(1) auxiliary-space claim. Edit distance with two rows uses space proportional to the number of columns; achieving O(min(m, n)) requires putting the shorter string on that axis.

## Coding problem contract

Each starter is a complete program. The wrapper reads exactly one JSON input from standard input, calls `solve(data)`, and writes the returned value as JSON to standard output. Do not add another wrapper around submitted source.

- Python uses `json.loads(sys.stdin.read())` and `json.dumps(solve(data))`.
- JavaScript uses Node's `fs.readFileSync(0, "utf8")`, `JSON.parse`, and `JSON.stringify(solve(data))`.
- Learners edit `solve`; the input/output wrapper remains intact.
- `None` and `null` in starters are unfinished placeholders, not answer suggestions.
- A JSON string result includes surrounding quotation marks. A boolean is written as JSON `true` or `false`, regardless of Python's boolean spelling.
- Expected values, public examples, and hidden tests must agree on one explicit contract.
- The judge compares deterministic outputs; no model response can make a submission accepted.

| Problem ID          | Input fields       | Result                                     |
| ------------------- | ------------------ | ------------------------------------------ |
| `greeting`          | `name`             | Greeting string                            |
| `double-score`      | `score`            | Doubled integer                            |
| `temperature-label` | `temperature`      | `freezing`, `cool`, or `warm`              |
| `ticket-price`      | `age`              | Ticket-price integer                       |
| `sum-to-n`          | `n`                | Sum from 1 through n                       |
| `count-positive`    | `values`           | Count strictly above zero                  |
| `word-length`       | `text`             | ASCII character count, including spaces    |
| `first-match`       | `values`, `target` | First matching index or -1                 |
| `sorted-position`   | `values`, `target` | Matching index or -1; unique sorted values |
| `sort-scores`       | `values`           | Ascending values, retaining duplicates     |
| `budget-pair`       | `prices`, `budget` | Two distinct indices or []                 |
| `best-streak`       | `values`, `k`      | Maximum sum of a real k-element window     |
| `balanced-brackets` | `text`             | Balanced-parentheses boolean               |
| `countdown-sum`     | `n`                | Recursive-countdown total                  |

The pair problem specifies deterministic tie-breaking: smallest second index `j`, then smallest first index `i`. Do not silently accept an arbitrary pair in a judge that compares an exact JSON result. The parentheses problem accepts only `(` and `)`; it does not imply support for other bracket types. The beginner string-length problem uses ASCII English letters and spaces to avoid Python/JavaScript Unicode-counting differences.

Use a small number of useful private tests for boundaries and common bugs. Keep them private even when a submission fails: public failing examples may show input and expected output, while hidden failures should not disclose grading data. Tests establish correctness only for the executed cases and limits; a requested implementation technique is educational guidance unless the evaluator explicitly enforces it.

## Real-World Connect and projects

The published application IDs are `product-pairs`, `undo-redo`, `task-queue`, `rate-limiter`, `binary-search`, `autocomplete`, `session-lookup`, `priority-scheduler`, `shortest-path`, and `edit-distance`.

Each entry explains the application problem, maps data-structure concepts to application behavior, provides example code, discusses complexity, states limitations, and gives optional project steps. Keep the distinction between a transferable technique and an exact application. The maximum-fixed-window-sum exercise and a timestamp rate limiter share the window idea, but their window definitions and state are different.

Project briefs are optional extensions. They are seeded as mini-project records connected to their applications. They are not a requirement for DSA progression and do not claim to be production implementations. The examples should be small enough to adapt; users remain responsible for the additional engineering described in each limitation.

## Authoring and publication workflow

For repository-authored initial content:

1. Add or extend typed content in the relevant source file.
2. Add stable module/topic relationships and an acyclic prerequisite list.
3. Supply both languages, glossary definitions, a comprehension answer explanation, and a usable follow-up activity.
4. For a coding problem, add public examples and private tests separately. Write an independent test oracle or trusted reference implementation.
5. Run the content tests and source checks below.
6. Seed a fresh development database with `npm run db:seed`, then inspect the resulting lesson, problem, and practical demo.

The seed is intentionally insert-only for existing content: upserts preserve prior administrator edits. Rerunning it does not replace existing lesson bodies, starters, or tests from changed source files. Apply an intentional reviewed content migration, use the protected editor, or create a fresh disposable development database when updating seeded content. Never reset a production or shared database to refresh content.

For connected administrator authoring, use the protected `/admin` area and its validated APIs. Content moves through `DRAFT`, `REVIEW`, and `PUBLISHED`. Editing a published content body without explicitly supplying a status returns that entry to draft. New entries require their parent module, topic, or application. Problem publication requires public and hidden tests; published lesson, problem, topic, and application bodies are validated. The public curriculum includes only published entries whose published parents remain visible.

After publication, verify the public route and the next-step ordering. Review changes to prerequisite relationships alongside the learning path. Updating content must not fabricate learner progress or alter recorded judge outcomes.

## Validation

Run:

```sh
npm test -- tests/content.test.ts
npx eslint src/content tests/content.test.ts src/lib/server/hidden-tests.ts
npm run typecheck
```

The content tests currently check unique IDs, all cross-references, acyclic prerequisites, the full beginner order, unknown-ID behavior, required lesson fields, glossary coverage, advanced-track prerequisite and exercise links, all ten real-world applications, complete JSON wrappers, and JavaScript syntax. Every public and private expected answer is checked against a test-only oracle. Pair and sliding-window oracles deliberately use simple exhaustive methods, independent of the intended efficient solution.

Python examples should additionally be parsed or run in a trusted authoring environment. These are repository-authored snippets, not learner submissions. Learner code must always use the isolated execution service and must never be passed to local `eval`, `exec`, subprocesses, or the application server for execution.

Before claiming a new coding problem is operational, run it against the configured isolated service with a correct implementation and deliberate wrong, crashing, and over-limit implementations. An unavailable judge is an unavailable service, not a passing exercise.
