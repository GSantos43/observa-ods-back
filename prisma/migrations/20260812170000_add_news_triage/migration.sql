CREATE TYPE "GoalStatus" AS ENUM ('ALERT', 'ATTENTION', 'MONITORING', 'INTEGRATED');
CREATE TYPE "Priority" AS ENUM ('HIGH', 'MEDIUM', 'CONTINUOUS');
CREATE TYPE "EditorialStatus" AS ENUM ('DRAFT', 'REVIEW', 'PUBLISHED', 'ARCHIVED');
CREATE TYPE "Trend" AS ENUM ('IMPROVING', 'ATTENTION', 'STABLE', 'PLANNED', 'WORSENING');
CREATE TYPE "Frequency" AS ENUM ('MONTHLY', 'BIMONTHLY', 'QUARTERLY', 'FOUR_MONTHLY', 'SEMIANNUAL', 'ANNUAL', 'CONTINUOUS');
CREATE TYPE "Polarity" AS ENUM ('HIGHER_IS_BETTER', 'LOWER_IS_BETTER', 'CONTEXTUAL');
CREATE TYPE "UserRole" AS ENUM ('ADMIN', 'EDITOR');
CREATE TYPE "NewsTriageStatus" AS ENUM ('PENDING', 'CONVERTED', 'DISMISSED');

ALTER TABLE "news" ADD COLUMN "reviewed_at" TIMESTAMP(3),
ADD COLUMN "triage_status" "NewsTriageStatus" NOT NULL DEFAULT 'PENDING';

CREATE TABLE "users" (
  "id" TEXT NOT NULL, "name" TEXT NOT NULL, "email" TEXT NOT NULL,
  "password_hash" TEXT NOT NULL, "role" "UserRole" NOT NULL DEFAULT 'EDITOR',
  "active" BOOLEAN NOT NULL DEFAULT true, "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updated_at" TIMESTAMP(3) NOT NULL, CONSTRAINT "users_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "goals" (
  "id" INTEGER NOT NULL, "title" TEXT NOT NULL, "description" TEXT NOT NULL,
  "local_focus" TEXT NOT NULL, "icon" TEXT NOT NULL, "color" TEXT NOT NULL,
  "image_path" TEXT, "status" "GoalStatus" NOT NULL DEFAULT 'ATTENTION', "score" DECIMAL(5,2),
  "situation" TEXT, "municipal_objective" TEXT, "active" BOOLEAN NOT NULL DEFAULT true,
  "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP, "updated_at" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "goals_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "departments" (
  "id" TEXT NOT NULL, "name" TEXT NOT NULL, "acronym" TEXT, "description" TEXT, "email" TEXT,
  "active" BOOLEAN NOT NULL DEFAULT true, "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updated_at" TIMESTAMP(3) NOT NULL, CONSTRAINT "departments_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "targets" (
  "id" TEXT NOT NULL, "code" TEXT NOT NULL, "title" TEXT NOT NULL, "description" TEXT NOT NULL,
  "deadline" TEXT NOT NULL, "priority" "Priority" NOT NULL, "goal_id" INTEGER NOT NULL,
  "department_id" TEXT, "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updated_at" TIMESTAMP(3) NOT NULL, CONSTRAINT "targets_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "data_sources" (
  "id" TEXT NOT NULL, "name" TEXT NOT NULL, "description" TEXT, "url" TEXT,
  "frequency" "Frequency" NOT NULL, "technical_owner" TEXT, "public_reusable" BOOLEAN NOT NULL DEFAULT true,
  "status" "EditorialStatus" NOT NULL DEFAULT 'PUBLISHED', "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updated_at" TIMESTAMP(3) NOT NULL, CONSTRAINT "data_sources_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "indicators" (
  "id" TEXT NOT NULL, "name" TEXT NOT NULL, "description" TEXT NOT NULL, "unit" TEXT NOT NULL,
  "frequency" "Frequency" NOT NULL, "polarity" "Polarity" NOT NULL,
  "status" "EditorialStatus" NOT NULL DEFAULT 'DRAFT', "goal_id" INTEGER NOT NULL,
  "target_id" TEXT, "department_id" TEXT, "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updated_at" TIMESTAMP(3) NOT NULL, CONSTRAINT "indicators_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "observations" (
  "id" TEXT NOT NULL, "period" TEXT NOT NULL, "value" DECIMAL(18,4) NOT NULL, "display_value" TEXT,
  "territory" TEXT NOT NULL DEFAULT 'Vitória da Conquista', "note" TEXT,
  "trend" "Trend" NOT NULL DEFAULT 'STABLE', "status" "EditorialStatus" NOT NULL DEFAULT 'DRAFT',
  "indicator_id" TEXT NOT NULL, "source_id" TEXT NOT NULL,
  "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP, "updated_at" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "observations_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "actions" (
  "id" TEXT NOT NULL, "name" TEXT NOT NULL, "description" TEXT NOT NULL, "weight" INTEGER NOT NULL,
  "status" "EditorialStatus" NOT NULL DEFAULT 'DRAFT', "goal_id" INTEGER NOT NULL,
  "department_id" TEXT NOT NULL, "source_news_id" TEXT,
  "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP, "updated_at" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "actions_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "goal_scores" (
  "id" TEXT NOT NULL, "score" DECIMAL(5,2) NOT NULL, "period" TEXT NOT NULL, "source" TEXT NOT NULL,
  "captured_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP, "goal_id" INTEGER NOT NULL,
  CONSTRAINT "goal_scores_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "users_email_key" ON "users"("email");
CREATE UNIQUE INDEX "departments_name_key" ON "departments"("name");
CREATE UNIQUE INDEX "departments_acronym_key" ON "departments"("acronym");
CREATE UNIQUE INDEX "targets_code_key" ON "targets"("code");
CREATE INDEX "targets_goal_id_idx" ON "targets"("goal_id");
CREATE UNIQUE INDEX "data_sources_name_key" ON "data_sources"("name");
CREATE INDEX "indicators_goal_id_idx" ON "indicators"("goal_id");
CREATE UNIQUE INDEX "indicators_goal_id_name_key" ON "indicators"("goal_id", "name");
CREATE INDEX "observations_period_idx" ON "observations"("period");
CREATE UNIQUE INDEX "observations_indicator_id_source_id_period_territory_key" ON "observations"("indicator_id", "source_id", "period", "territory");
CREATE UNIQUE INDEX "actions_source_news_id_key" ON "actions"("source_news_id");
CREATE INDEX "actions_goal_id_idx" ON "actions"("goal_id");
CREATE UNIQUE INDEX "goal_scores_goal_id_period_source_key" ON "goal_scores"("goal_id", "period", "source");
CREATE INDEX "news_triage_status_published_at_idx" ON "news"("triage_status", "published_at");

ALTER TABLE "targets" ADD CONSTRAINT "targets_goal_id_fkey" FOREIGN KEY ("goal_id") REFERENCES "goals"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "targets" ADD CONSTRAINT "targets_department_id_fkey" FOREIGN KEY ("department_id") REFERENCES "departments"("id") ON DELETE SET NULL ON UPDATE CASCADE;
ALTER TABLE "indicators" ADD CONSTRAINT "indicators_goal_id_fkey" FOREIGN KEY ("goal_id") REFERENCES "goals"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "indicators" ADD CONSTRAINT "indicators_target_id_fkey" FOREIGN KEY ("target_id") REFERENCES "targets"("id") ON DELETE SET NULL ON UPDATE CASCADE;
ALTER TABLE "indicators" ADD CONSTRAINT "indicators_department_id_fkey" FOREIGN KEY ("department_id") REFERENCES "departments"("id") ON DELETE SET NULL ON UPDATE CASCADE;
ALTER TABLE "observations" ADD CONSTRAINT "observations_indicator_id_fkey" FOREIGN KEY ("indicator_id") REFERENCES "indicators"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "observations" ADD CONSTRAINT "observations_source_id_fkey" FOREIGN KEY ("source_id") REFERENCES "data_sources"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "actions" ADD CONSTRAINT "actions_goal_id_fkey" FOREIGN KEY ("goal_id") REFERENCES "goals"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "actions" ADD CONSTRAINT "actions_department_id_fkey" FOREIGN KEY ("department_id") REFERENCES "departments"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "actions" ADD CONSTRAINT "actions_source_news_id_fkey" FOREIGN KEY ("source_news_id") REFERENCES "news"("id") ON DELETE SET NULL ON UPDATE CASCADE;
ALTER TABLE "goal_scores" ADD CONSTRAINT "goal_scores_goal_id_fkey" FOREIGN KEY ("goal_id") REFERENCES "goals"("id") ON DELETE CASCADE ON UPDATE CASCADE;
