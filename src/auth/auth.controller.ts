import { Body, Controller, Get, Post } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { AuthService } from './auth.service';
import { CurrentUser } from './current-user.decorator';
import { CreateUserDto, LoginDto } from './dto';
import { JwtPayload } from './auth.types';
import { Public } from './public.decorator';
import { Roles } from './roles.decorator';
import { UserRole } from '@prisma/client';

@ApiTags('auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly service: AuthService) {}
  @Public() @Post('login') login(@Body() dto: LoginDto) { return this.service.login(dto); }
  @ApiBearerAuth() @Get('me') me(@CurrentUser() user: JwtPayload) { return this.service.me(user.sub); }
  @ApiBearerAuth() @Roles(UserRole.ADMIN) @Get('users') users() { return this.service.users(); }
  @ApiBearerAuth() @Roles(UserRole.ADMIN) @Post('users') createUser(@Body() dto: CreateUserDto) { return this.service.createUser(dto); }
}
