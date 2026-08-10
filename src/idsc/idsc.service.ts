import { BadGatewayException, Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../prisma/prisma.service';

interface IdscItem { numOds?: number; pontuacao?: number; label?: string; descricao?: string }
@Injectable()
export class IdscService {
  constructor(private readonly prisma: PrismaService, private readonly config: ConfigService) {}
  async current() {
    const goals = await this.prisma.goal.findMany({ where: { active: true }, orderBy: { id: 'asc' }, select: { id: true, title: true, score: true, description: true } });
    return goals.map((goal) => { const score = Number(goal.score ?? 0); return { ...goal, score, status: score >= 60 ? 'tranquilo' : score >= 50 ? 'atencao' : 'alerta', source: goal.id === 18 ? 'ObservaODS' : 'IDSC' }; });
  }
  async sync() {
    const base = this.config.get('IDSC_BASE_URL', 'https://idsc.cidadessustentaveis.org.br');
    const city = this.config.get('IDSC_CITY_CODE', '2933307');
    let response: Response;
    try { response = await fetch(`${base}/buscarInfoOdsPorCidade/${city}`, { headers: { Accept: 'application/json' }, signal: AbortSignal.timeout(10000) }); }
    catch { throw new BadGatewayException('Não foi possível acessar a API do IDSC'); }
    if (!response.ok) throw new BadGatewayException(`IDSC retornou HTTP ${response.status}`);
    const items = await response.json() as IdscItem[];
    const valid = items.filter((item) => Number.isInteger(Number(item.numOds)) && Number(item.numOds) >= 1 && Number(item.numOds) <= 17 && Number.isFinite(Number(item.pontuacao)));
    if (valid.length < 17) throw new BadGatewayException('Resposta incompleta da API do IDSC');
    const period = new Date().toISOString().slice(0, 10);
    await this.prisma.$transaction(valid.map((item) => this.prisma.goal.update({ where: { id: Number(item.numOds) }, data: { score: Number(item.pontuacao), scoreSnapshots: { upsert: { where: { goalId_period_source: { goalId: Number(item.numOds), period, source: 'IDSC' } }, create: { period, source: 'IDSC', score: Number(item.pontuacao) }, update: { score: Number(item.pontuacao), capturedAt: new Date() } } } } })));
    return { updated: valid.length, period, goals: await this.current() };
  }
}
