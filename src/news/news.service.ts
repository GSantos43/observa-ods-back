import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { EditorialStatus, NewsTriageStatus } from '@prisma/client';
import { ConvertNewsToActionDto, ImportNewsDto } from '../common/dtos';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class NewsService {
  constructor(private readonly prisma: PrismaService) {}

  findPublished(limit = 10, category?: string) {
    const take = Math.min(Math.max(limit, 1), 50);
    return this.prisma.news.findMany({
      where: { active: true, ...(category ? { category: { contains: category, mode: 'insensitive' as const } } : {}) },
      orderBy: [{ publishedAt: 'desc' }, { importedAt: 'desc' }],
      take,
    });
  }

  findTriage(status?: string) {
    const triageStatus = Object.values(NewsTriageStatus).includes(status as NewsTriageStatus)
      ? status as NewsTriageStatus
      : undefined;
    return this.prisma.news.findMany({
      where: triageStatus ? { triageStatus } : {},
      include: { action: { select: { id: true, name: true, status: true } } },
      orderBy: [{ triageStatus: 'asc' }, { publishedAt: 'desc' }, { importedAt: 'desc' }],
    });
  }

  async findTriageItem(id: string) {
    const news = await this.prisma.news.findUnique({
      where: { id },
      include: { action: { include: { goal: true, department: true } } },
    });
    if (!news) throw new NotFoundException('Notícia não encontrada.');
    return news;
  }

  async convertToAction(id: string, data: ConvertNewsToActionDto) {
    return this.prisma.$transaction(async (transaction) => {
      const news = await transaction.news.findUnique({ where: { id }, include: { action: true } });
      if (!news) throw new NotFoundException('Notícia não encontrada.');
      if (news.action || news.triageStatus === NewsTriageStatus.CONVERTED) {
        throw new ConflictException('Esta notícia já foi convertida em ação.');
      }
      const { indicatorLinks = [], goalIds: requestedGoalIds = [], ...actionData } = data;
      if (actionData.status === EditorialStatus.PUBLISHED && !indicatorLinks.length) {
        throw new BadRequestException('Uma ação publicada deve influenciar ao menos um indicador.');
      }
      const goalIds = [...new Set([actionData.goalId, ...requestedGoalIds])].slice(0, 3);
      const linkedIndicators = indicatorLinks.length
        ? await transaction.indicator.findMany({
            where: {
              id: { in: indicatorLinks.map((link) => link.indicatorId) },
              goalId: { in: goalIds },
            },
            select: { id: true },
          })
        : [];
      if (linkedIndicators.length !== new Set(indicatorLinks.map((link) => link.indicatorId)).size) {
        throw new BadRequestException('Cada indicador vinculado deve pertencer a um dos ODS selecionados.');
      }

      const action = await transaction.action.create({
        data: {
          ...actionData,
          goalIds,
          status: actionData.status ?? EditorialStatus.DRAFT,
          sourceNewsId: id,
          indicatorLinks: {
            create: [...new Map(indicatorLinks.map((link) => [link.indicatorId, link])).values()].map((link) => ({
              indicatorId: link.indicatorId,
              expectedEffect: link.expectedEffect,
              newValue: link.expectedEffect === 'MAINTAIN' ? null : link.newValue,
            })),
          },
        },
        include: { goal: true, department: true, indicatorLinks: { include: { indicator: true } } },
      });
      await transaction.news.update({
        where: { id },
        data: { triageStatus: NewsTriageStatus.CONVERTED, reviewedAt: new Date() },
      });
      return action;
    });
  }

  async updateTriage(id: string, status: NewsTriageStatus) {
    const news = await this.prisma.news.findUnique({ where: { id }, include: { action: true } });
    if (!news) throw new NotFoundException('Notícia não encontrada.');
    if (news.action && status !== NewsTriageStatus.CONVERTED) {
      throw new ConflictException('Uma notícia já convertida não pode voltar para a triagem.');
    }
    return this.prisma.news.update({
      where: { id },
      data: { triageStatus: status, reviewedAt: status === NewsTriageStatus.PENDING ? null : new Date() },
    });
  }

  async import(data: ImportNewsDto) {
    const goalIds = [...new Set([...(data.primaryGoalId ? [data.primaryGoalId] : []), ...(data.goalIds ?? [])])].slice(0, 4);
    const values = {
      title: data.title.trim(),
      imageUrl: data.imageUrl || null,
      category: data.category?.trim() || 'Notícias',
      excerpt: data.excerpt?.trim() || null,
      publishedAt: data.publishedAt ? new Date(data.publishedAt) : null,
      publishedLabel: data.publishedLabel?.trim() || null,
      source: data.source?.trim() || 'Prefeitura Municipal de Vitória da Conquista',
      primaryGoalId: data.primaryGoalId || null,
      goalIds,
      classificationReason: data.classificationReason?.trim() || null,
      active: true,
      importedAt: new Date(),
    };
    return this.prisma.news.upsert({
      where: { url: data.url },
      create: { url: data.url, ...values },
      update: values,
    });
  }
}
