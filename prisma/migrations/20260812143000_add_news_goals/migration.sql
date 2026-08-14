ALTER TABLE "news" ADD COLUMN "primary_goal_id" INTEGER;
ALTER TABLE "news" ADD COLUMN "classification_reason" TEXT;
ALTER TABLE "news" ADD COLUMN "goal_ids" INTEGER[] NOT NULL DEFAULT ARRAY[]::INTEGER[];

CREATE INDEX "news_primary_goal_id_idx" ON "news"("primary_goal_id");
