import { Body, Controller, Delete, Get, HttpCode, Param, Patch, Post, Query } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { CreateActionDto, CreateDepartmentDto, CreateIndicatorDto, CreateObservationDto, CreateSourceDto, CreateTargetDto, UpdateActionDto, UpdateDepartmentDto, UpdateIndicatorDto, UpdateObservationDto, UpdateSourceDto, UpdateTargetDto } from '../common/dtos';
import { CatalogService } from './catalog.service';

@ApiTags('admin')
@Controller()
export class CatalogController {
  constructor(private readonly service: CatalogService) {}
  @Get('departments') departments() { return this.service.departments(); }
  @Post('departments') createDepartment(@Body() dto: CreateDepartmentDto) { return this.service.createDepartment(dto); }
  @Patch('departments/:id') updateDepartment(@Param('id') id: string, @Body() dto: UpdateDepartmentDto) { return this.service.updateDepartment(id, dto); }

  @Get('targets') targets(@Query('goalId') goalId?: string) { return this.service.targets(goalId); }
  @Post('targets') createTarget(@Body() dto: CreateTargetDto) { return this.service.createTarget(dto); }
  @Patch('targets/:id') updateTarget(@Param('id') id: string, @Body() dto: UpdateTargetDto) { return this.service.updateTarget(id, dto); }
  @Delete('targets/:id') @HttpCode(204) deleteTarget(@Param('id') id: string) { return this.service.delete('target', id); }

  @Get('sources') sources() { return this.service.sources(); }
  @Post('sources') createSource(@Body() dto: CreateSourceDto) { return this.service.createSource(dto); }
  @Patch('sources/:id') updateSource(@Param('id') id: string, @Body() dto: UpdateSourceDto) { return this.service.updateSource(id, dto); }

  @Get('indicators') indicators(@Query('goalId') goalId?: string, @Query('status') status?: string) { return this.service.indicators(goalId, status); }
  @Post('indicators') createIndicator(@Body() dto: CreateIndicatorDto) { return this.service.createIndicator(dto); }
  @Patch('indicators/:id') updateIndicator(@Param('id') id: string, @Body() dto: UpdateIndicatorDto) { return this.service.updateIndicator(id, dto); }
  @Delete('indicators/:id') @HttpCode(204) deleteIndicator(@Param('id') id: string) { return this.service.delete('indicator', id); }

  @Get('observations') observations(@Query('indicatorId') indicatorId?: string) { return this.service.observations(indicatorId); }
  @Post('observations') createObservation(@Body() dto: CreateObservationDto) { return this.service.createObservation(dto); }
  @Patch('observations/:id') updateObservation(@Param('id') id: string, @Body() dto: UpdateObservationDto) { return this.service.updateObservation(id, dto); }
  @Delete('observations/:id') @HttpCode(204) deleteObservation(@Param('id') id: string) { return this.service.delete('observation', id); }

  @Get('actions') actions(@Query('goalId') goalId?: string) { return this.service.actions(goalId); }
  @Post('actions') createAction(@Body() dto: CreateActionDto) { return this.service.createAction(dto); }
  @Patch('actions/:id') updateAction(@Param('id') id: string, @Body() dto: UpdateActionDto) { return this.service.updateAction(id, dto); }
  @Delete('actions/:id') @HttpCode(204) deleteAction(@Param('id') id: string) { return this.service.delete('action', id); }
}
