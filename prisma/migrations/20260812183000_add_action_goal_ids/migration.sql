ALTER TABLE "actions" ADD COLUMN "goal_ids" INTEGER[] NOT NULL DEFAULT ARRAY[]::INTEGER[];

UPDATE "actions" SET "goal_ids" = ARRAY["goal_id"] WHERE cardinality("goal_ids") = 0;

CREATE INDEX "actions_goal_ids_idx" ON "actions" USING GIN ("goal_ids");
