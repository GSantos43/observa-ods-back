import { EditorialStatus, ExpectedEffect, Frequency, GoalStatus, Polarity, PrismaClient, Priority, Trend } from '@prisma/client';
import { hash } from 'bcryptjs';

const prisma = new PrismaClient();
const goals = [
  [1,'Erradicação da pobreza','Acabar com a pobreza em todas as suas formas, em todos os lugares.','Mapear famílias vulneráveis, renda, moradia e acesso aos serviços essenciais.','family_restroom','#e5243b',51.98],
  [2,'Fome zero e agricultura sustentável','Acabar com a fome, alcançar segurança alimentar e promover agricultura sustentável.','Acompanhar segurança alimentar, agricultura familiar e abastecimento municipal.','restaurant','#dda63a',47.06],
  [3,'Saúde e bem-estar','Assegurar uma vida saudável e promover o bem-estar para todos.','Monitorar atenção básica, vigilância em saúde e qualidade de vida nos territórios.','monitor_heart','#4c9f38',60.72],
  [4,'Educação de qualidade','Assegurar educação inclusiva, equitativa e de qualidade.','Observar aprendizagem, permanência escolar, creches e ensino integral.','school','#c5192d',40.38],
  [5,'Igualdade de gênero','Alcançar igualdade de gênero e empoderar todas as mulheres e meninas.','Acompanhar políticas de proteção, autonomia econômica e participação social.','female','#ff3a21',40.32],
  [6,'Água potável e saneamento','Garantir disponibilidade e manejo sustentável da água e saneamento.','Medir abastecimento, esgotamento sanitário, drenagem e segurança hídrica.','water_drop','#26bde2',82.65],
  [7,'Energia acessível e limpa','Garantir acesso confiável, sustentável, moderno e acessível à energia.','Mapear eficiência energética, iluminação pública e iniciativas de energia limpa.','bolt','#fcc30b',82.17],
  [8,'Trabalho decente e crescimento','Promover crescimento econômico sustentado, emprego pleno e trabalho decente.','Acompanhar emprego formal, empreendedorismo local e inclusão produtiva.','trending_up','#a21942',39.5],
  [9,'Indústria, inovação e infraestrutura','Construir infraestrutura resiliente e fomentar inovação.','Observar conectividade, infraestrutura urbana, tecnologia e ambiente de negócios.','hub','#fd6925',11.09],
  [10,'Redução das desigualdades','Reduzir as desigualdades dentro dos países e entre eles.','Comparar indicadores por território, renda, gênero, raça e faixa etária.','balance','#dd1367',30.07],
  [11,'Cidades sustentáveis','Tornar cidades e comunidades inclusivas, seguras, resilientes e sustentáveis.','Acompanhar mobilidade, habitação, planejamento urbano e resiliência municipal.','location_city','#fd9d24',71.97],
  [12,'Consumo e produção responsáveis','Assegurar padrões de produção e de consumo sustentáveis.','Monitorar resíduos, compras públicas sustentáveis e economia circular.','all_inclusive','#bf8b2e',35.77],
  [13,'Ação contra a mudança do clima','Tomar medidas urgentes para combater a mudança do clima e seus impactos.','Registrar riscos climáticos, arborização, defesa civil e mitigação de emissões.','public','#3f7e44',73.3],
  [14,'Vida na água','Conservar e usar de forma sustentável oceanos, mares e recursos marinhos.','Relacionar educação ambiental, recursos hídricos e impactos em bacias locais.','waves','#0a97d9',84.98],
  [15,'Vida terrestre','Proteger, recuperar e promover o uso sustentável dos ecossistemas terrestres.','Acompanhar unidades verdes, cobertura vegetal, biodiversidade e áreas degradadas.','forest','#56c02b',26.72],
  [16,'Paz, justiça e instituições eficazes','Promover sociedades pacíficas, acesso à justiça e instituições eficazes.','Monitorar transparência, controle social, segurança cidadã e acesso a direitos.','gavel','#00689d',45.47],
  [17,'Parcerias e meios de implementação','Fortalecer meios de implementação e parcerias para o desenvolvimento sustentável.','Integrar governo, universidades, sociedade civil, empresas e cooperação técnica.','diversity_3','#19486a',21.16],
  [18,'Todas as metas','Visão integrada das metas priorizadas pelo município no observatório.','Consolidar indicadores transversais e a leitura integrada da Agenda 2030 local.','apps','#123c19',52.4],
] as const;

async function main() {
  const adminEmail = (process.env.ADMIN_EMAIL ?? 'admin@vcobserva.local').toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD ?? 'TroqueEstaSenha123!';
  const adminPasswordHash = await hash(adminPassword, 12);
  await prisma.user.upsert({
    where: { email: adminEmail },
    update: { name: process.env.ADMIN_NAME ?? 'Administrador ObservaODS', passwordHash: adminPasswordHash, active: true, role: 'ADMIN' },
    create: { name: process.env.ADMIN_NAME ?? 'Administrador ObservaODS', email: adminEmail, passwordHash: adminPasswordHash, role: 'ADMIN' },
  });
  for (const [id,title,description,localFocus,icon,color,score] of goals) {
    const status = score < 50 ? GoalStatus.ALERT : score < 60 ? GoalStatus.ATTENTION : id === 18 ? GoalStatus.INTEGRATED : GoalStatus.MONITORING;
    await prisma.goal.upsert({ where: { id }, update: { title,description,localFocus,icon,color,score,status }, create: { id,title,description,localFocus,icon,color,score,status,imagePath:`/assets/${id}.${id === 18 ? 'png' : 'jpg'}`,situation:`A leitura municipal deste ODS concentra-se em ${localFocus.toLowerCase()}`,municipalObjective:localFocus } });
  }
  const departmentNames = ['Secretaria Municipal de Desenvolvimento Social','Secretaria Municipal de Educação','Secretaria Municipal de Saúde','Secretaria Municipal de Meio Ambiente','Secretaria Municipal de Infraestrutura Urbana','Secretaria Municipal de Administração','Secretaria Municipal de Transparência'];
  const departments = new Map<string,string>();
  for (const name of departmentNames) { const department = await prisma.department.upsert({ where:{name},update:{active:true},create:{name} }); departments.set(name, department.id); }
  const sourceInputs = [
    ['Cadastro Único municipal','Base de referência para vulnerabilidade social e famílias acompanhadas.',Frequency.MONTHLY],
    ['Sistema municipal de educação','Matrícula, frequência, permanência e indicadores da rede de ensino.',Frequency.BIMONTHLY],
    ['Portal da Transparência','Receitas, despesas, contratos, convênios e documentos administrativos.',Frequency.CONTINUOUS],
  ] as const;
  const sources = new Map<string,string>();
  for (const [name,description,frequency] of sourceInputs) { const source = await prisma.dataSource.upsert({where:{name},update:{description,frequency},create:{name,description,frequency,status:EditorialStatus.PUBLISHED}}); sources.set(name,source.id); }
  const targetInputs = [
    ['1.2 VC','Reduzir vulnerabilidades sociais prioritárias','Monitorar renda, moradia, segurança alimentar e acesso a serviços essenciais por território.','2030',Priority.HIGH,1,departmentNames[0]],
    ['4.1 VC','Ampliar permanência e aprendizagem','Acompanhar fluxo escolar, frequência, alfabetização e qualidade da educação.','2028',Priority.HIGH,4,departmentNames[1]],
    ['11.3 VC','Qualificar planejamento urbano','Integrar habitação, mobilidade, infraestrutura e participação social.','2030',Priority.MEDIUM,11,departmentNames[4]],
  ] as const;
  const targets = new Map<string,string>();
  for (const [code,title,description,deadline,priority,goalId,owner] of targetInputs) { const target=await prisma.target.upsert({where:{code},update:{title,description,deadline,priority},create:{code,title,description,deadline,priority,goalId,departmentId:departments.get(owner)}});targets.set(code,target.id); }
  const indicatorInputs = [
    ['Famílias em situação de vulnerabilidade acompanhadas','Percentual de famílias cadastradas e acompanhadas pela rede socioassistencial.','%',Frequency.MONTHLY,Polarity.HIGHER_IS_BETTER,1,'1.2 VC',departmentNames[0]],
    ['Cobertura da atenção básica','Cobertura estimada das equipes de saúde da família por território.','%',Frequency.FOUR_MONTHLY,Polarity.HIGHER_IS_BETTER,3,undefined,departmentNames[2]],
    ['Taxa de permanência escolar','Permanência de estudantes na rede municipal ao longo do ano letivo.','%',Frequency.ANNUAL,Polarity.HIGHER_IS_BETTER,4,'4.1 VC',departmentNames[1]],
  ] as const;
  const indicators = new Map<string,string>();
  for (const [name,description,unit,frequency,polarity,goalId,targetCode,owner] of indicatorInputs) { const indicator=await prisma.indicator.upsert({where:{goalId_name:{goalId,name}},update:{description,unit,frequency,polarity},create:{name,description,unit,frequency,polarity,goalId,targetId:targetCode?targets.get(targetCode):undefined,departmentId:departments.get(owner),status:EditorialStatus.PUBLISHED}}); indicators.set(name,indicator.id); }
  const observations = [
    ['Cobertura da atenção básica','Portal da Transparência','2026.1',78.4,'78,4%',Trend.IMPROVING],
    ['Taxa de permanência escolar','Sistema municipal de educação','2025',91.2,'91,2%',Trend.STABLE],
    ['Famílias em situação de vulnerabilidade acompanhadas','Cadastro Único municipal','Jul/2026',12480,'12.480',Trend.ATTENTION],
  ] as const;
  for (const [indicator,source,period,value,displayValue,trend] of observations) await prisma.observation.upsert({where:{indicatorId_sourceId_period_territory:{indicatorId:indicators.get(indicator)!,sourceId:sources.get(source)!,period,territory:'Vitória da Conquista'}},update:{value,displayValue,trend},create:{indicatorId:indicators.get(indicator)!,sourceId:sources.get(source)!,period,value,displayValue,trend,status:EditorialStatus.PUBLISHED}});
  const actions = [
    ['Busca ativa de famílias vulneráveis','Mapeia famílias para priorizar benefícios, serviços e acompanhamento territorial.',5,1,departmentNames[0]],
    ['Plano de permanência escolar','Acompanha frequência e fluxo escolar para reduzir abandono.',4,4,departmentNames[1]],
    ['Monitoramento de saneamento por território','Organiza demandas sobre abastecimento, drenagem e esgotamento.',4,6,departmentNames[4]],
  ] as const;
  for (const [name,description,weight,goalId,owner] of actions) {
    const existing=await prisma.action.findFirst({where:{name,goalId}});
    const action = existing
      ? await prisma.action.update({where:{id:existing.id},data:{description,weight,status:EditorialStatus.PUBLISHED}})
      : await prisma.action.create({data:{name,description,weight,goalId,goalIds:[goalId],departmentId:departments.get(owner)!,status:EditorialStatus.PUBLISHED}});
    const indicator = await prisma.indicator.findFirst({ where: { goalId }, orderBy: { name: 'asc' } });
    if (indicator) {
      const expectedEffect = indicator.polarity === Polarity.HIGHER_IS_BETTER
        ? ExpectedEffect.INCREASE
        : indicator.polarity === Polarity.LOWER_IS_BETTER
          ? ExpectedEffect.DECREASE
          : ExpectedEffect.MAINTAIN;
      await prisma.actionIndicator.upsert({
        where: { actionId_indicatorId: { actionId: action.id, indicatorId: indicator.id } },
        update: { expectedEffect },
        create: { actionId: action.id, indicatorId: indicator.id, expectedEffect },
      });
    }
  }

  await prisma.goalScore.deleteMany({ where: { source: 'VC Observa' } });
  for (const [goalId,,,,,,score] of goals) {
    await prisma.goalScore.upsert({
      where: { goalId_period_source: { goalId, period: '2026', source: goalId === 18 ? 'ObservaODS' : 'IDSC' } },
      update: { score },
      create: { goalId, period: '2026', source: goalId === 18 ? 'ObservaODS' : 'IDSC', score },
    });
  }

  const counts = {
    users: await prisma.user.count(), goals: await prisma.goal.count(), departments: await prisma.department.count(),
    targets: await prisma.target.count(), dataSources: await prisma.dataSource.count(), indicators: await prisma.indicator.count(),
    observations: await prisma.observation.count(), actions: await prisma.action.count(), goalScores: await prisma.goalScore.count(),
  };
  if (Object.values(counts).some((count) => count < 1)) throw new Error(`Seed incompleto: ${JSON.stringify(counts)}`);
  console.info('Seed concluído:', counts);
}
main().catch((error) => { console.error(error); process.exitCode = 1; }).finally(() => prisma.$disconnect());
