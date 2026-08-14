CREATE TYPE "ExpectedEffect" AS ENUM ('INCREASE', 'DECREASE', 'MAINTAIN');

CREATE TABLE "action_indicators" (
  "action_id" TEXT NOT NULL,
  "indicator_id" TEXT NOT NULL,
  "expected_effect" "ExpectedEffect" NOT NULL,
  "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "action_indicators_pkey" PRIMARY KEY ("action_id", "indicator_id")
);

CREATE INDEX "action_indicators_indicator_id_idx" ON "action_indicators"("indicator_id");

ALTER TABLE "action_indicators"
  ADD CONSTRAINT "action_indicators_action_id_fkey"
  FOREIGN KEY ("action_id") REFERENCES "actions"("id") ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "action_indicators"
  ADD CONSTRAINT "action_indicators_indicator_id_fkey"
  FOREIGN KEY ("indicator_id") REFERENCES "indicators"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- Preserva a intenção dos registros existentes: cada ação passa a influenciar
-- os indicadores já cadastrados no mesmo ODS. Novos vínculos serão explícitos no formulário.
INSERT INTO "action_indicators" ("action_id", "indicator_id", "expected_effect")
SELECT
  action."id",
  indicator."id",
  CASE indicator."polarity"
    WHEN 'HIGHER_IS_BETTER' THEN 'INCREASE'::"ExpectedEffect"
    WHEN 'LOWER_IS_BETTER' THEN 'DECREASE'::"ExpectedEffect"
    ELSE 'MAINTAIN'::"ExpectedEffect"
  END
FROM "actions" action
INNER JOIN "indicators" indicator ON indicator."goal_id" = action."goal_id";
