-- Update only the original seeded placeholder; preserve editorial changes.
UPDATE "Module" SET "description" = 'Explore graph traversal and dynamic programming with worked examples, code challenges, and practical applications.', "updatedAt" = CURRENT_TIMESTAMP
WHERE "id" = 'advanced-algorithms' AND "description" = 'Planned curriculum: trees, graphs, heaps, greedy methods, dynamic programming, tries, disjoint sets, range-query structures, and timed assessments. These lessons are not published yet.';
