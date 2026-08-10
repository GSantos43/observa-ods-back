import { PartialType } from '@nestjs/swagger';
import { EditorialStatus, Frequency, GoalStatus, Polarity, Priority, Trend } from '@prisma/client';
import { Type } from 'class-transformer';
import { IsBoolean, IsEmail, IsEnum, IsInt, IsNumber, IsOptional, IsString, IsUrl, Max, Min } from 'class-validator';

export class CreateGoalDto {
  @Type(() => Number) @IsInt() @Min(1) @Max(18) id: number;
  @IsString() title: string; @IsString() description: string; @IsString() localFocus: string;
  @IsString() icon: string; @IsString() color: string;
  @IsOptional() @IsString() imagePath?: string; @IsOptional() @IsEnum(GoalStatus) status?: GoalStatus;
  @IsOptional() @Type(() => Number) @IsNumber() @Min(0) @Max(100) score?: number;
  @IsOptional() @IsString() situation?: string; @IsOptional() @IsString() municipalObjective?: string;
  @IsOptional() @IsBoolean() active?: boolean;
}
export class UpdateGoalDto extends PartialType(CreateGoalDto) {}

export class CreateDepartmentDto {
  @IsString() name: string; @IsOptional() @IsString() acronym?: string;
  @IsOptional() @IsString() description?: string; @IsOptional() @IsEmail() email?: string;
  @IsOptional() @IsBoolean() active?: boolean;
}
export class UpdateDepartmentDto extends PartialType(CreateDepartmentDto) {}

export class CreateTargetDto {
  @IsString() code: string; @IsString() title: string; @IsString() description: string;
  @IsString() deadline: string; @IsEnum(Priority) priority: Priority;
  @Type(() => Number) @IsInt() @Min(1) @Max(18) goalId: number;
  @IsOptional() @IsString() departmentId?: string;
}
export class UpdateTargetDto extends PartialType(CreateTargetDto) {}

export class CreateSourceDto {
  @IsString() name: string; @IsOptional() @IsString() description?: string;
  @IsOptional() @IsUrl({ require_tld: false }) url?: string; @IsEnum(Frequency) frequency: Frequency;
  @IsOptional() @IsString() technicalOwner?: string; @IsOptional() @IsBoolean() publicReusable?: boolean;
  @IsOptional() @IsEnum(EditorialStatus) status?: EditorialStatus;
}
export class UpdateSourceDto extends PartialType(CreateSourceDto) {}

export class CreateIndicatorDto {
  @IsString() name: string; @IsString() description: string; @IsString() unit: string;
  @IsEnum(Frequency) frequency: Frequency; @IsEnum(Polarity) polarity: Polarity;
  @IsOptional() @IsEnum(EditorialStatus) status?: EditorialStatus;
  @Type(() => Number) @IsInt() @Min(1) @Max(18) goalId: number;
  @IsOptional() @IsString() targetId?: string; @IsOptional() @IsString() departmentId?: string;
}
export class UpdateIndicatorDto extends PartialType(CreateIndicatorDto) {}

export class CreateObservationDto {
  @IsString() period: string; @Type(() => Number) @IsNumber() value: number;
  @IsOptional() @IsString() displayValue?: string; @IsOptional() @IsString() territory?: string;
  @IsOptional() @IsString() note?: string; @IsOptional() @IsEnum(Trend) trend?: Trend;
  @IsOptional() @IsEnum(EditorialStatus) status?: EditorialStatus;
  @IsString() indicatorId: string; @IsString() sourceId: string;
}
export class UpdateObservationDto extends PartialType(CreateObservationDto) {}

export class CreateActionDto {
  @IsString() name: string; @IsString() description: string;
  @Type(() => Number) @IsInt() @Min(1) @Max(5) weight: number;
  @IsOptional() @IsEnum(EditorialStatus) status?: EditorialStatus;
  @Type(() => Number) @IsInt() @Min(1) @Max(18) goalId: number; @IsString() departmentId: string;
}
export class UpdateActionDto extends PartialType(CreateActionDto) {}
