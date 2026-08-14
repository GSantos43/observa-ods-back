import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './prisma/prisma.module';
import { HealthController } from './health.controller';
import { GoalsModule } from './goals/goals.module';
import { CatalogModule } from './catalog/catalog.module';
import { DashboardModule } from './dashboard/dashboard.module';
import { IdscModule } from './idsc/idsc.module';
import { AuthModule } from './auth/auth.module';
import { validateEnvironment } from './config/env.validation';
import { NewsModule } from './news/news.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true, validate: validateEnvironment }),
    PrismaModule,
    GoalsModule,
    CatalogModule,
    DashboardModule,
    IdscModule,
    AuthModule,
    NewsModule,
  ],
  controllers: [HealthController],
})
export class AppModule {}
