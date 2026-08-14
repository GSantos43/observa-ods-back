import { Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { CreateGoalDto, UpdateGoalDto } from '../common/dtos';
import { PrismaService } from '../prisma/prisma.service';

const detailInclude = {
  targets: { include: { department: true }, orderBy: { code: 'asc' as const } },
  indicators: {
    where: { status: 'PUBLISHED' as const },
    include: { observations: { where: { status: 'PUBLISHED' as const }, include: { source: true }, orderBy: [{ period: 'asc' as const }, { createdAt: 'asc' as const }] } },
    orderBy: { name: 'asc' as const },
  },
} satisfies Prisma.GoalInclude;

const statusLabels = { ALERT: 'Alerta', ATTENTION: 'Atenção', MONITORING: 'Em acompanhamento', INTEGRATED: 'Integrado' } as const;
const priorityLabels = { HIGH: 'Alta', MEDIUM: 'Média', CONTINUOUS: 'Contínua' } as const;
const trendLabels = { IMPROVING: 'Melhora', ATTENTION: 'Atenção', STABLE: 'Estável', PLANNED: 'Planejado', WORSENING: 'Piora' } as const;

@Injectable()
export class GoalsService {
  constructor(private readonly prisma: PrismaService) {}
  findAll(includeInactive = false) {
    return this.prisma.goal.findMany({ where: includeInactive ? {} : { active: true }, orderBy: { id: 'asc' }, select: { id: true, title: true, description: true, localFocus: true, icon: true, color: true, imagePath: true } });
  }
  async findOne(id: number) {
    const goal = await this.prisma.goal.findUnique({ where: { id }, include: detailInclude });
    if (!goal) throw new NotFoundException(`ODS ${id} não encontrado`);
    const actions = await this.prisma.action.findMany({
      where: { status: 'PUBLISHED', OR: [{ goalId: id }, { goalIds: { has: id } }] },
      orderBy: [{ createdAt: 'asc' }, { name: 'asc' }],
      include: { indicatorLinks: { include: { indicator: true } } },
    });
    return {
      id: goal.id, title: goal.title, description: goal.description, localFocus: goal.localFocus,
      icon: goal.icon, color: goal.color, imagePath: goal.imagePath,
      status: statusLabels[goal.status], score: goal.score ? Number(goal.score) : 0,
      situation: goal.situation ?? '', municipalObjective: goal.municipalObjective ?? '',
      targets: goal.targets.map((target) => ({ code: target.code, title: target.title, description: target.description, owner: target.department?.name ?? 'ObservaODS', deadline: target.deadline, priority: priorityLabels[target.priority] })),
      indicators: goal.indicators.map((indicator) => {
        const observation = indicator.observations.at(-1);
        return {
          id: indicator.id,
          name: indicator.name,
          unit: indicator.unit,
          polarity: indicator.polarity,
          value: observation?.displayValue ?? (observation ? String(observation.value) : 'Sem dado'),
          period: observation?.period ?? '—',
          source: observation?.source.name ?? 'A definir',
          trend: observation ? trendLabels[observation.trend] : 'Planejado',
          observations: indicator.observations.map((item) => ({
            id: item.id,
            period: item.period,
            value: Number(item.value),
            displayValue: item.displayValue ?? String(item.value),
            source: item.source.name,
            recordedAt: item.createdAt,
          })),
        };
      }),
      actions: actions.map((action) => ({
        id: action.id,
        name: action.name,
        description: action.description,
        weight: action.weight,
        createdAt: action.createdAt,
        indicatorLinks: action.indicatorLinks.map((link) => ({
          indicatorId: link.indicatorId,
          name: link.indicator.name,
          unit: link.indicator.unit,
          polarity: link.indicator.polarity,
          expectedEffect: link.expectedEffect,
          newValue: link.newValue === null ? null : Number(link.newValue),
        })),
      })),
    };
  }
  create(dto: CreateGoalDto) { return this.prisma.goal.create({ data: dto }); }
  async update(id: number, dto: UpdateGoalDto) { await this.ensure(id); return this.prisma.goal.update({ where: { id }, data: dto }); }
  async remove(id: number) { await this.ensure(id); await this.prisma.goal.update({ where: { id }, data: { active: false } }); }
  private async ensure(id: number) { if (!(await this.prisma.goal.findUnique({ where: { id }, select: { id: true } }))) throw new NotFoundException(`ODS ${id} não encontrado`); }
}
