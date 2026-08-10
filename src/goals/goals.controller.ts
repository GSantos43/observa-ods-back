import { Body, Controller, Delete, Get, HttpCode, Param, ParseIntPipe, Patch, Post, Query } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { CreateGoalDto, UpdateGoalDto } from '../common/dtos';
import { GoalsService } from './goals.service';
import { Public } from '../auth/public.decorator';

@ApiTags('goals')
@Controller('goals')
export class GoalsController {
  constructor(private readonly service: GoalsService) {}
  @Public() @Get() findAll(@Query('includeInactive') includeInactive?: string) { return this.service.findAll(includeInactive === 'true'); }
  @Public() @Get(':id') findOne(@Param('id', ParseIntPipe) id: number) { return this.service.findOne(id); }
  @Post() create(@Body() dto: CreateGoalDto) { return this.service.create(dto); }
  @Patch(':id') update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateGoalDto) { return this.service.update(id, dto); }
  @Delete(':id') @HttpCode(204) remove(@Param('id', ParseIntPipe) id: number) { return this.service.remove(id); }
}
