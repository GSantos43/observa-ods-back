import { plainToInstance, Transform, Type } from 'class-transformer';
import { IsInt, IsNotEmpty, IsOptional, IsString, IsUrl, Max, Min, MinLength, validateSync } from 'class-validator';

class EnvironmentVariables {
  @IsUrl({ require_tld: false, protocols: ['postgresql'], require_protocol: true }) DATABASE_URL: string;
  @Type(() => Number) @IsInt() @Min(1) @Max(65535) PORT = 3000;
  @IsString() @IsNotEmpty() CORS_ORIGINS: string;
  @IsString() @MinLength(32) JWT_SECRET: string;
  @IsString() @IsNotEmpty() JWT_EXPIRES_IN = '8h';
  @IsUrl({ require_tld: false }) IDSC_BASE_URL: string;
  @Transform(({ value }) => String(value)) @IsString() @IsNotEmpty() IDSC_CITY_CODE: string;
  @IsOptional() @IsString() @MinLength(32) N8N_IMPORT_KEY?: string;
}

export function validateEnvironment(config: Record<string, unknown>) {
  const environment = plainToInstance(EnvironmentVariables, config, { enableImplicitConversion: true });
  const errors = validateSync(environment, { skipMissingProperties: false, whitelist: true });
  if (errors.length) throw new Error(`Configuração de ambiente inválida: ${errors.map((error) => Object.values(error.constraints ?? {}).join(', ')).join('; ')}`);
  return config;
}
