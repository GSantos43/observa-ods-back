import { Module } from '@nestjs/common';
import { IdscController } from './idsc.controller';
import { IdscService } from './idsc.service';
@Module({ controllers: [IdscController], providers: [IdscService] })
export class IdscModule {}
