UPDATE "Lesson" SET "content" = jsonb_set("content", '{visualizer}', '"inorder"')
WHERE "id" = 'trees-walkthrough' AND "content"->>'visualizer' = 'dfs';
