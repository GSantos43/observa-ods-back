import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Prisma } from '@prisma/client';
import { compare, hash } from 'bcryptjs';
import { PrismaService } from '../prisma/prisma.service';
import { CreateUserDto, LoginDto } from './dto';
import { JwtPayload } from './auth.types';

@Injectable()
export class AuthService {
  constructor(private readonly prisma: PrismaService, private readonly jwt: JwtService) {}
  async login(dto: LoginDto) {
    const email = dto.email.trim().toLowerCase();
    const user = await this.prisma.user.findUnique({ where: { email } });
    if (!user?.active || !(await compare(dto.password, user.passwordHash))) throw new UnauthorizedException('E-mail ou senha inválidos');
    const payload: JwtPayload = { sub: user.id, email: user.email, role: user.role };
    return { accessToken: await this.jwt.signAsync(payload), tokenType: 'Bearer', user: this.safe(user) };
  }
  async me(id: string) {
    const user = await this.prisma.user.findUnique({ where: { id } });
    if (!user?.active) throw new UnauthorizedException();
    return this.safe(user);
  }
  async createUser(dto: CreateUserDto) {
    try {
      const user = await this.prisma.user.create({ data: { name: dto.name.trim(), email: dto.email.trim().toLowerCase(), passwordHash: await hash(dto.password, 12), role: dto.role } });
      return this.safe(user);
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002') throw new ConflictException('E-mail já cadastrado');
      throw error;
    }
  }
  users() { return this.prisma.user.findMany({ select: { id: true, name: true, email: true, role: true, active: true, createdAt: true, updatedAt: true }, orderBy: { name: 'asc' } }); }
  private safe(user: { id: string; name: string; email: string; role: string; active: boolean }) { return { id: user.id, name: user.name, email: user.email, role: user.role, active: user.active }; }
}
