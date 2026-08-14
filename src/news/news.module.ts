import { Module } from '@nestjs/common';
import { NewsController } from './news.controller';
import { NewsImportKeyGuard } from './news-import-key.guard';
import { NewsService } from './news.service';

@Module({
  controllers: [NewsController],
  providers: [NewsService, NewsImportKeyGuard],
})
export class NewsModule {}
