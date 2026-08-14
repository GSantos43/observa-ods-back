import { PartialType } from '@nestjs/swagger';
import { EditorialStatus, ExpectedEffect, Frequency, GoalStatus, NewsTriageStatus, Polarity, Priority, Trend } from '@prisma/client';
import { Type } from 'class-transformer';
import { ArrayMaxSize, IsArray, IsBoolean, IsDateString, IsEmail, IsEnum, IsInt, IsNumber, IsOptional, IsString, IsUrl, Length, Max, Min, ValidateNested } from 'class-validator';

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

export class ActionIndicatorLinkDto {
  @IsString() indicatorId: string;
  @IsEnum(ExpectedEffect) expectedEffect: ExpectedEffect;
  @IsOptional() @Type(() => Number) @IsNumber({ maxDecimalPlaces: 4 }) newValue?: number;
}

export class CreateActionDto {
  @IsString() name: string; @IsString() description: string;
  @Type(() => Number) @IsInt() @Min(1) @Max(5) weight: number;
  @IsOptional() @IsEnum(EditorialStatus) status?: EditorialStatus;
  @Type(() => Number) @IsInt() @Min(1) @Max(18) goalId: number;
  @IsOptional() @IsArray() @ArrayMaxSize(3) @Type(() => Number) @IsInt({ each: true }) @Min(1, { each: true }) @Max(18, { each: true }) goalIds?: number[];
  @IsOptional() @IsArray() @ArrayMaxSize(10) @ValidateNested({ each: true }) @Type(() => ActionIndicatorLinkDto) indicatorLinks?: ActionIndicatorLinkDto[];
  @IsString() departmentId: string;
}
export class UpdateActionDto extends PartialType(CreateActionDto) {}

export class ImportNewsDto {
  @IsString() @Length(3, 500) title: string;
  @IsUrl({ require_tld: true, protocols: ['https'], require_protocol: true }) url: string;
  @IsOptional() @IsUrl({ require_tld: true, protocols: ['https'], require_protocol: true }) imageUrl?: string;
  @IsOptional() @IsString() @Length(1, 120) category?: string;
  @IsOptional() @IsString() @Length(1, 1000) excerpt?: string;
  @IsOptional() @IsDateString() publishedAt?: string;
  @IsOptional() @IsString() @Length(1, 100) publishedLabel?: string;
  @IsOptional() @IsString() @Length(1, 160) source?: string;
  @IsOptional() @Type(() => Number) @IsInt() @Min(1) @Max(18) primaryGoalId?: number;
  @IsOptional() @IsArray() @Type(() => Number) @IsInt({ each: true }) @Min(1, { each: true }) @Max(18, { each: true }) goalIds?: number[];
  @IsOptional() @IsString() @Length(1, 1000) classificationReason?: string;
}

export class ConvertNewsToActionDto extends CreateActionDto {}

export class UpdateNewsTriageDto {
  @IsEnum(NewsTriageStatus) status: NewsTriageStatus;
}
