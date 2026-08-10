import { Controller, Get, Post } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { IdscService } from './idsc.service';
import { Public } from '../auth/public.decorator';
@ApiTags('goals')
@Controller('idsc')
export class IdscController {
  constructor(private readonly service: IdscService) {}
  @Public() @Get('semaphore') semaphore() { return this.service.current(); }
  @Post('sync') sync() { return this.service.sync(); }
}
