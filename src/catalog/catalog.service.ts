import { BadRequestException, Injectable } from '@nestjs/common';
import { EditorialStatus, Prisma } from '@prisma/client';
import { CreateActionDto, CreateDepartmentDto, CreateIndicatorDto, CreateObservationDto, CreateSourceDto, CreateTargetDto, UpdateActionDto, UpdateDepartmentDto, UpdateIndicatorDto, UpdateObservationDto, UpdateSourceDto, UpdateTargetDto } from '../common/dtos';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class CatalogService {
  constructor(private readonly prisma: PrismaService) {}
  departments() { return this.prisma.department.findMany({ where: { active: true }, orderBy: { name: 'asc' } }); }
  createDepartment(data: CreateDepartmentDto) { return this.prisma.department.create({ data }); }
  updateDepartment(id: string, data: UpdateDepartmentDto) { return this.prisma.department.update({ where: { id }, data }); }

  targets(goalId?: string) { return this.prisma.target.findMany({ where: goalId ? { goalId: this.goalId(goalId) } : {}, include: { goal: true, department: true }, orderBy: { code: 'asc' } }); }
  createTarget(data: CreateTargetDto) { return this.prisma.target.create({ data }); }
  updateTarget(id: string, data: UpdateTargetDto) { return this.prisma.target.update({ where: { id }, data }); }

  sources() { return this.prisma.dataSource.findMany({ orderBy: { name: 'asc' } }); }
  createSource(data: CreateSourceDto) { return this.prisma.dataSource.create({ data }); }
  updateSource(id: string, data: UpdateSourceDto) { return this.prisma.dataSource.update({ where: { id }, data }); }

  indicators(goalId?: string, status?: string) {
    const editorialStatus = status ? this.editorialStatus(status) : undefined;
    return this.prisma.indicator.findMany({ where: { ...(goalId ? { goalId: this.goalId(goalId) } : {}), ...(editorialStatus ? { status: editorialStatus } : {}) }, include: { goal: true, target: true, department: true, _count: { select: { observations: true } } }, orderBy: { name: 'asc' } });
  }
  createIndicator(data: CreateIndicatorDto) { return this.prisma.indicator.create({ data }); }
  updateIndicator(id: string, data: UpdateIndicatorDto) { return this.prisma.indicator.update({ where: { id }, data }); }

  observations(indicatorId?: string) { return this.prisma.observation.findMany({ where: indicatorId ? { indicatorId } : {}, include: { indicator: { include: { goal: true } }, source: true }, orderBy: [{ period: 'desc' }, { createdAt: 'desc' }] }); }
  createObservation(data: CreateObservationDto) { return this.prisma.observation.create({ data }); }
  updateObservation(id: string, data: UpdateObservationDto) { return this.prisma.observation.update({ where: { id }, data }); }

  actions(goalId?: string) {
    const id = goalId ? this.goalId(goalId) : undefined;
    return this.prisma.action.findMany({
      where: id ? { OR: [{ goalId: id }, { goalIds: { has: id } }] } : {},
      include: { goal: true, department: true, indicatorLinks: { include: { indicator: true } } },
      orderBy: [{ createdAt: 'desc' }, { name: 'asc' }],
    });
  }
  async createAction(data: CreateActionDto) {
    const { indicatorLinks = [], goalIds: requestedGoalIds, ...actionData } = data;
    if (actionData.status === EditorialStatus.PUBLISHED && !indicatorLinks.length) {
      throw new BadRequestException('Uma ação publicada deve influenciar ao menos um indicador.');
    }
    const goalIds = this.actionGoalIds(actionData.goalId, requestedGoalIds);
    return this.prisma.$transaction(async (transaction) => {
      const links = await this.validatedIndicatorLinks(transaction, goalIds, indicatorLinks);
      return transaction.action.create({
        data: {
          ...actionData,
          goalIds,
          indicatorLinks: { create: links },
        },
        include: { goal: true, department: true, indicatorLinks: { include: { indicator: true } } },
      });
    });
  }
  async updateAction(id: string, data: UpdateActionDto) {
    const { indicatorLinks, goalIds: requestedGoalIds, ...actionData } = data;
    return this.prisma.$transaction(async (transaction) => {
      const current = await transaction.action.findUniqueOrThrow({
        where: { id },
        include: { _count: { select: { indicatorLinks: true } } },
      });
      const mainGoalId = actionData.goalId ?? current.goalId;
      const goalIds = actionData.goalId !== undefined || requestedGoalIds !== undefined
        ? this.actionGoalIds(mainGoalId, requestedGoalIds)
        : current.goalIds;
      const links = indicatorLinks === undefined
        ? undefined
        : await this.validatedIndicatorLinks(transaction, goalIds, indicatorLinks);
      const nextLinkCount = links?.length ?? current._count.indicatorLinks;
      if ((actionData.status ?? current.status) === EditorialStatus.PUBLISHED && nextLinkCount === 0) {
        throw new BadRequestException('Uma ação publicada deve influenciar ao menos um indicador.');
      }

      return transaction.action.update({
        where: { id },
        data: {
          ...actionData,
          goalIds,
          ...(links ? { indicatorLinks: { deleteMany: {}, create: links } } : {}),
        },
        include: { goal: true, department: true, indicatorLinks: { include: { indicator: true } } },
      });
    });
  }

  async delete(model: 'target' | 'indicator' | 'observation' | 'action', id: string) {
    if (model === 'target') await this.prisma.target.delete({ where: { id } });
    if (model === 'indicator') await this.prisma.indicator.delete({ where: { id } });
    if (model === 'observation') await this.prisma.observation.delete({ where: { id } });
    if (model === 'action') await this.prisma.action.delete({ where: { id } });
  }
  private goalId(value: string) { const id = Number(value); if (!Number.isInteger(id) || id < 1 || id > 18) throw new BadRequestException('goalId deve estar entre 1 e 18'); return id; }
  private actionGoalIds(goalId: number, goalIds: number[] = []) { return [...new Set([goalId, ...goalIds])].slice(0, 3); }
  private async validatedIndicatorLinks(transaction: Prisma.TransactionClient, goalIds: number[], links: NonNullable<CreateActionDto['indicatorLinks']>) {
    const uniqueLinks = [...new Map(links.map((link) => [link.indicatorId, link])).values()];
    if (!uniqueLinks.length) return [];
    const indicators = await transaction.indicator.findMany({
      where: { id: { in: uniqueLinks.map((link) => link.indicatorId) }, goalId: { in: goalIds } },
      select: { id: true },
    });
    if (indicators.length !== uniqueLinks.length) {
      throw new BadRequestException('Cada indicador vinculado deve pertencer a um dos ODS selecionados.');
    }
    return uniqueLinks.map((link) => ({
      indicatorId: link.indicatorId,
      expectedEffect: link.expectedEffect,
      newValue: link.expectedEffect === 'MAINTAIN' ? null : link.newValue,
    }));
  }
  private editorialStatus(value: string) { if (!Object.values(EditorialStatus).includes(value as EditorialStatus)) throw new BadRequestException('status editorial inválido'); return value as EditorialStatus; }
}
