import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class DashboardService {
  constructor(private readonly prisma: PrismaService) {}
  async get() {
    const [goals, indicators, sources, pending, recentEntries, statuses] = await this.prisma.$transaction([
      this.prisma.goal.count({ where: { active: true } }),
      this.prisma.indicator.count(), this.prisma.dataSource.count(),
      this.prisma.indicator.count({ where: { status: { in: ['DRAFT', 'REVIEW'] } } }),
      this.prisma.observation.findMany({ take: 5, orderBy: { createdAt: 'desc' }, include: { indicator: { include: { goal: true } }, source: true } }),
      this.prisma.indicator.groupBy({ by: ['status'], _count: true, orderBy: { status: 'asc' } }),
    ]);
    return {
      metrics: { goals, indicators, sources, pending },
      indicatorStatus: statuses.map((item) => ({ status: item.status, value: item._count })),
      recentEntries: recentEntries.map((entry) => ({ id: entry.id, indicator: entry.indicator.name, goal: `ODS ${entry.indicator.goalId}`, period: entry.period, value: entry.displayValue ?? String(entry.value), status: entry.status, source: entry.source.name })),
    };
  }
}
