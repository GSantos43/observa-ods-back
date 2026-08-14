CREATE TABLE "news" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "url" TEXT NOT NULL,
    "image_url" TEXT,
    "category" TEXT NOT NULL DEFAULT 'Notícias',
    "excerpt" TEXT,
    "published_at" TIMESTAMP(3),
    "published_label" TEXT,
    "source" TEXT NOT NULL DEFAULT 'Prefeitura Municipal de Vitória da Conquista',
    "active" BOOLEAN NOT NULL DEFAULT true,
    "imported_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "news_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "news_url_key" ON "news"("url");
CREATE INDEX "news_active_published_at_idx" ON "news"("active", "published_at");
