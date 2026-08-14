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
  const departmentNames = [
    'Secretaria Municipal de Desenvolvimento Social',
    'Secretaria Municipal de Educação',
    'Secretaria Municipal de Saúde',
    'Secretaria Municipal de Meio Ambiente',
    'Secretaria Municipal de Infraestrutura Urbana',
    'Secretaria Municipal de Administração',
    'Secretaria Municipal de Transparência',
    'Secretaria Municipal de Desenvolvimento Rural',
    'Secretaria Municipal de Desenvolvimento Econômico',
    'Secretaria Municipal de Mobilidade Urbana',
    'Secretaria Municipal de Políticas para Mulheres',
    'Coordenação Municipal de Igualdade Racial',
  ];
  const departments = new Map<string,string>();
  for (const name of departmentNames) { const department = await prisma.department.upsert({ where:{name},update:{active:true},create:{name} }); departments.set(name, department.id); }
  const sourceInputs = [
    ['Cadastro Único municipal','Base de referência para vulnerabilidade social e famílias acompanhadas.',Frequency.MONTHLY,'Secretaria Municipal de Desenvolvimento Social'],
    ['Sistema municipal de educação','Matrícula, frequência, permanência e indicadores da rede de ensino.',Frequency.BIMONTHLY,'Secretaria Municipal de Educação'],
    ['Portal da Transparência','Receitas, despesas, contratos, convênios e documentos administrativos.',Frequency.CONTINUOUS,'Secretaria Municipal de Transparência'],
    ['DataSUS','Indicadores públicos de saúde, atenção básica, nascimentos e mortalidade.',Frequency.MONTHLY,'Ministério da Saúde'],
    ['INEP — Censo Escolar e IDEB','Matrículas, infraestrutura escolar, rendimento e aprendizagem.',Frequency.ANNUAL,'Instituto Nacional de Estudos e Pesquisas Educacionais'],
    ['SNIS — Saneamento','Abastecimento de água, esgotamento sanitário e manejo de resíduos.',Frequency.ANNUAL,'Sistema Nacional de Informações sobre Saneamento'],
    ['Novo CAGED','Movimentação do emprego formal e estoque de vínculos trabalhistas.',Frequency.MONTHLY,'Ministério do Trabalho e Emprego'],
    ['Anatel — Conectividade','Acessos de banda larga e infraestrutura de telecomunicações.',Frequency.MONTHLY,'Agência Nacional de Telecomunicações'],
    ['MapBiomas','Cobertura e uso da terra, vegetação e transformações territoriais.',Frequency.ANNUAL,'Rede MapBiomas'],
    ['Sistema municipal de mobilidade','Oferta, demanda e desempenho do transporte e do trânsito municipal.',Frequency.MONTHLY,'Secretaria Municipal de Mobilidade Urbana'],
    ['Sistema municipal de meio ambiente','Arborização, licenciamento, áreas verdes e educação ambiental.',Frequency.QUARTERLY,'Secretaria Municipal de Meio Ambiente'],
    ['Painel de políticas para mulheres','Atendimentos, encaminhamentos e ações de promoção da autonomia.',Frequency.MONTHLY,'Secretaria Municipal de Políticas para Mulheres'],
    ['ObservaODS — consolidação demonstrativa','Conjunto de dados fictícios usado exclusivamente para demonstração e homologação da plataforma.',Frequency.ANNUAL,'Comitê ObservaODS'],
  ] as const;
  const sources = new Map<string,string>();
  for (const [name,description,frequency,technicalOwner] of sourceInputs) {
    const source = await prisma.dataSource.upsert({
      where:{name},
      update:{description,frequency,technicalOwner,publicReusable:true,status:EditorialStatus.PUBLISHED},
      create:{name,description,frequency,technicalOwner,publicReusable:true,status:EditorialStatus.PUBLISHED},
    });
    sources.set(name,source.id);
  }
  const targetInputs = [
    ['1.2 VC','Reduzir vulnerabilidades sociais prioritárias','Monitorar renda, moradia, segurança alimentar e acesso a serviços essenciais por território.','2030',Priority.HIGH,1,departmentNames[0]],
    ['4.1 VC','Ampliar permanência e aprendizagem','Acompanhar fluxo escolar, frequência, alfabetização e qualidade da educação.','2028',Priority.HIGH,4,departmentNames[1]],
    ['11.3 VC','Qualificar planejamento urbano','Integrar habitação, mobilidade, infraestrutura e participação social.','2030',Priority.MEDIUM,11,departmentNames[4]],
    ['2.1 VC','Fortalecer a segurança alimentar','Ampliar o acesso regular a alimentos adequados e apoiar a agricultura familiar.','2030',Priority.HIGH,2,departmentNames[7]],
    ['3.8 VC','Ampliar a cobertura da atenção básica','Garantir acesso territorializado e contínuo aos serviços essenciais de saúde.','2030',Priority.HIGH,3,departmentNames[2]],
    ['5.2 VC','Fortalecer a proteção às mulheres','Ampliar prevenção, acolhimento e encaminhamento de mulheres em situação de violência.','2030',Priority.HIGH,5,departmentNames[10]],
    ['6.2 VC','Universalizar o saneamento','Expandir água, esgotamento sanitário e manejo adequado de resíduos.','2033',Priority.HIGH,6,departmentNames[4]],
    ['7.3 VC','Elevar a eficiência energética','Modernizar a iluminação pública e estimular soluções energéticas eficientes.','2030',Priority.MEDIUM,7,departmentNames[4]],
    ['8.5 VC','Promover trabalho decente','Ampliar emprego formal, qualificação e inclusão produtiva.','2030',Priority.HIGH,8,departmentNames[8]],
    ['9.c VC','Ampliar conectividade e inovação','Expandir infraestrutura digital e acesso à conectividade de qualidade.','2030',Priority.MEDIUM,9,departmentNames[8]],
    ['10.2 VC','Reduzir desigualdades territoriais','Acompanhar diferenças de acesso a renda e serviços entre grupos e territórios.','2030',Priority.CONTINUOUS,10,departmentNames[0]],
    ['12.5 VC','Ampliar recuperação de resíduos','Reduzir descarte e elevar reciclagem, reutilização e coleta seletiva.','2030',Priority.MEDIUM,12,departmentNames[3]],
    ['13.1 VC','Fortalecer resiliência climática','Ampliar prevenção, arborização e resposta municipal a eventos extremos.','2030',Priority.HIGH,13,departmentNames[3]],
    ['14.1 VC','Proteger recursos hídricos','Reduzir impactos sobre rios, lagoas e bacias que integram o território municipal.','2030',Priority.CONTINUOUS,14,departmentNames[3]],
    ['15.1 VC','Proteger cobertura vegetal','Conservar remanescentes, recuperar áreas degradadas e ampliar áreas verdes.','2030',Priority.HIGH,15,departmentNames[3]],
    ['16.6 VC','Fortalecer instituições transparentes','Ampliar transparência ativa, participação e capacidade de resposta institucional.','2030',Priority.CONTINUOUS,16,departmentNames[6]],
    ['17.17 VC','Ampliar parcerias institucionais','Mobilizar universidades, organizações e empresas em iniciativas sustentáveis.','2030',Priority.CONTINUOUS,17,departmentNames[5]],
    ['18.1 VC','Promover igualdade étnico-racial','Integrar indicadores e políticas de enfrentamento ao racismo e promoção da equidade.','2030',Priority.HIGH,18,departmentNames[11]],
  ] as const;
  const targets = new Map<string,string>();
  for (const [code,title,description,deadline,priority,goalId,owner] of targetInputs) { const target=await prisma.target.upsert({where:{code},update:{title,description,deadline,priority},create:{code,title,description,deadline,priority,goalId,departmentId:departments.get(owner)}});targets.set(code,target.id); }
  const indicatorInputs = [
    ['Famílias em situação de vulnerabilidade acompanhadas','Percentual de famílias cadastradas e acompanhadas pela rede socioassistencial.','%',Frequency.MONTHLY,Polarity.HIGHER_IS_BETTER,1,'1.2 VC',departmentNames[0]],
    ['Cobertura da atenção básica','Cobertura estimada das equipes de saúde da família por território.','%',Frequency.FOUR_MONTHLY,Polarity.HIGHER_IS_BETTER,3,undefined,departmentNames[2]],
    ['Taxa de permanência escolar','Permanência de estudantes na rede municipal ao longo do ano letivo.','%',Frequency.ANNUAL,Polarity.HIGHER_IS_BETTER,4,'4.1 VC',departmentNames[1]],
    ['Famílias em insegurança alimentar grave','Famílias acompanhadas com registro de privação alimentar grave.','famílias',Frequency.ANNUAL,Polarity.LOWER_IS_BETTER,2,'2.1 VC',departmentNames[0]],
    ['Taxa de mortalidade infantil','Óbitos de menores de um ano por mil nascidos vivos.','por mil nascidos vivos',Frequency.ANNUAL,Polarity.LOWER_IS_BETTER,3,'3.8 VC',departmentNames[2]],
    ['IDEB dos anos iniciais','Índice de Desenvolvimento da Educação Básica nos anos iniciais da rede pública.','índice',Frequency.ANNUAL,Polarity.HIGHER_IS_BETTER,4,'4.1 VC',departmentNames[1]],
    ['Mulheres atendidas pela rede de proteção','Quantidade de mulheres acolhidas e encaminhadas pela rede municipal.','atendimentos',Frequency.ANNUAL,Polarity.CONTEXTUAL,5,'5.2 VC',departmentNames[10]],
    ['Cobertura de abastecimento de água','População atendida por rede de abastecimento de água.','%',Frequency.ANNUAL,Polarity.HIGHER_IS_BETTER,6,'6.2 VC',departmentNames[4]],
    ['Cobertura de esgotamento sanitário','População atendida por rede ou solução adequada de esgotamento sanitário.','%',Frequency.ANNUAL,Polarity.HIGHER_IS_BETTER,6,'6.2 VC',departmentNames[4]],
    ['Iluminação pública com tecnologia LED','Proporção dos pontos de iluminação pública modernizados com tecnologia LED.','%',Frequency.ANNUAL,Polarity.HIGHER_IS_BETTER,7,'7.3 VC',departmentNames[4]],
    ['Estoque de empregos formais','Total de vínculos formais ativos no município ao fim do período.','vínculos',Frequency.ANNUAL,Polarity.HIGHER_IS_BETTER,8,'8.5 VC',departmentNames[8]],
    ['Domicílios com acesso à banda larga','Estimativa de domicílios com acesso fixo à internet em banda larga.','%',Frequency.ANNUAL,Polarity.HIGHER_IS_BETTER,9,'9.c VC',departmentNames[8]],
    ['Diferença de cobertura socioassistencial entre territórios','Distância entre a maior e a menor cobertura territorial dos serviços acompanhados.','pontos percentuais',Frequency.ANNUAL,Polarity.LOWER_IS_BETTER,10,'10.2 VC',departmentNames[0]],
    ['Passageiros transportados no sistema coletivo','Total anual de embarques registrados no transporte público municipal.','milhões de passageiros',Frequency.ANNUAL,Polarity.CONTEXTUAL,11,'11.3 VC',departmentNames[9]],
    ['Taxa de recuperação de resíduos recicláveis','Parcela estimada dos resíduos recicláveis recuperada por coleta seletiva e triagem.','%',Frequency.ANNUAL,Polarity.HIGHER_IS_BETTER,12,'12.5 VC',departmentNames[3]],
    ['Árvores plantadas em áreas urbanas','Mudas arbóreas implantadas em vias, praças e áreas públicas urbanas.','árvores',Frequency.ANNUAL,Polarity.HIGHER_IS_BETTER,13,'13.1 VC',departmentNames[3]],
    ['Ações de proteção de recursos hídricos','Iniciativas municipais de proteção, recuperação ou educação relacionadas a bacias e corpos d’água.','ações',Frequency.ANNUAL,Polarity.HIGHER_IS_BETTER,14,'14.1 VC',departmentNames[3]],
    ['Cobertura vegetal nativa preservada','Parcela do território monitorado com cobertura vegetal nativa preservada.','%',Frequency.ANNUAL,Polarity.HIGHER_IS_BETTER,15,'15.1 VC',departmentNames[3]],
    ['Índice de transparência ativa','Percentual de requisitos de transparência ativa atendidos pelo município.','%',Frequency.ANNUAL,Polarity.HIGHER_IS_BETTER,16,'16.6 VC',departmentNames[6]],
    ['Parcerias ativas para desenvolvimento sustentável','Acordos e projetos cooperativos ativos com instituições externas.','parcerias',Frequency.ANNUAL,Polarity.HIGHER_IS_BETTER,17,'17.17 VC',departmentNames[5]],
    ['Ações municipais de promoção da igualdade racial','Políticas, campanhas e iniciativas municipais ativas de promoção da igualdade étnico-racial.','ações',Frequency.ANNUAL,Polarity.HIGHER_IS_BETTER,18,'18.1 VC',departmentNames[11]],
  ] as const;
  const indicators = new Map<string,string>();
  for (const [name,description,unit,frequency,polarity,goalId,targetCode,owner] of indicatorInputs) { const indicator=await prisma.indicator.upsert({where:{goalId_name:{goalId,name}},update:{description,unit,frequency,polarity},create:{name,description,unit,frequency,polarity,goalId,targetId:targetCode?targets.get(targetCode):undefined,departmentId:departments.get(owner),status:EditorialStatus.PUBLISHED}}); indicators.set(name,indicator.id); }
  const series = [
    ['Famílias em situação de vulnerabilidade acompanhadas','Cadastro Único municipal',[58.2,61.5,65.8,69.4,72.1,76.3]],
    ['Famílias em insegurança alimentar grave','Cadastro Único municipal',[6420,6180,5900,5520,5190,4810]],
    ['Cobertura da atenção básica','DataSUS',[69.8,72.1,74.6,76.9,78.4,81.2]],
    ['Taxa de mortalidade infantil','DataSUS',[15.2,14.8,14.1,13.7,13.1,12.6]],
    ['Taxa de permanência escolar','Sistema municipal de educação',[87.4,88.6,89.8,90.5,91.2,92.1]],
    ['IDEB dos anos iniciais','INEP — Censo Escolar e IDEB',[5.1,5.2,5.3,5.5,5.6,5.8]],
    ['Mulheres atendidas pela rede de proteção','Painel de políticas para mulheres',[820,910,1040,1175,1290,1410]],
    ['Cobertura de abastecimento de água','SNIS — Saneamento',[91.4,92.0,92.8,93.5,94.1,94.8]],
    ['Cobertura de esgotamento sanitário','SNIS — Saneamento',[72.3,73.8,75.1,76.9,78.6,80.2]],
    ['Iluminação pública com tecnologia LED','ObservaODS — consolidação demonstrativa',[18,29,43,58,72,86]],
    ['Estoque de empregos formais','Novo CAGED',[78200,80150,82900,85400,88100,91250]],
    ['Domicílios com acesso à banda larga','Anatel — Conectividade',[62.4,66.8,71.5,76.2,80.7,84.9]],
    ['Diferença de cobertura socioassistencial entre territórios','Cadastro Único municipal',[27.5,25.9,23.4,21.2,19.8,17.6]],
    ['Passageiros transportados no sistema coletivo','Sistema municipal de mobilidade',[11.8,13.2,14.6,15.4,16.1,16.8]],
    ['Taxa de recuperação de resíduos recicláveis','SNIS — Saneamento',[2.8,3.4,4.1,5.0,6.2,7.5]],
    ['Árvores plantadas em áreas urbanas','Sistema municipal de meio ambiente',[850,1120,1480,1760,2140,2630]],
    ['Ações de proteção de recursos hídricos','Sistema municipal de meio ambiente',[4,6,7,9,12,15]],
    ['Cobertura vegetal nativa preservada','MapBiomas',[31.2,31.0,30.9,31.1,31.4,31.8]],
    ['Índice de transparência ativa','Portal da Transparência',[68,72,77,82,87,92]],
    ['Parcerias ativas para desenvolvimento sustentável','Portal da Transparência',[9,12,16,21,27,34]],
    ['Ações municipais de promoção da igualdade racial','ObservaODS — consolidação demonstrativa',[3,5,7,10,14,19]],
  ] as const;
  const periods = ['2021','2022','2023','2024','2025','2026'] as const;
  for (const [indicatorName,sourceName,values] of series) {
    const indicatorId = indicators.get(indicatorName)!;
    const sourceId = sources.get(sourceName)!;
    const indicator = indicatorInputs.find(([name]) => name === indicatorName)!;
    const polarity = indicator[4];
    for (const [index, value] of values.entries()) {
      const previous = index > 0 ? values[index - 1] : value;
      const improved = polarity === Polarity.LOWER_IS_BETTER ? value < previous : value > previous;
      const worsened = polarity === Polarity.LOWER_IS_BETTER ? value > previous : value < previous;
      const trend = index === 0 || polarity === Polarity.CONTEXTUAL
        ? Trend.STABLE
        : improved ? Trend.IMPROVING : worsened ? Trend.WORSENING : Trend.STABLE;
      const unit = indicator[2];
      const displayValue = unit === '%' ? `${String(value).replace('.', ',')}%` : new Intl.NumberFormat('pt-BR',{maximumFractionDigits:1}).format(value);
      const period = periods[index]!;
      await prisma.observation.upsert({
        where:{indicatorId_sourceId_period_territory:{indicatorId,sourceId,period,territory:'Vitória da Conquista'}},
        update:{value,displayValue,trend,note:'Série demonstrativa para homologação da plataforma; substituir por dado oficial validado.'},
        create:{indicatorId,sourceId,period,value,displayValue,trend,status:EditorialStatus.PUBLISHED,note:'Série demonstrativa para homologação da plataforma; substituir por dado oficial validado.'},
      });
    }
  }
  const actions = [
    ['Busca ativa de famílias vulneráveis','Mapeia famílias para priorizar benefícios, serviços e acompanhamento territorial.',5,1,departmentNames[0]],
    ['Plano de permanência escolar','Acompanha frequência e fluxo escolar para reduzir abandono.',4,4,departmentNames[1]],
    ['Monitoramento de saneamento por território','Organiza demandas sobre abastecimento, drenagem e esgotamento.',4,6,departmentNames[4]],
    ['Programa municipal de aquisição de alimentos','Fortalece a agricultura familiar e amplia o acesso de famílias vulneráveis a alimentos adequados.',5,2,departmentNames[7]],
    ['Ampliação das equipes de saúde da família','Expande a cobertura territorial da atenção básica e o acompanhamento preventivo.',5,3,departmentNames[2]],
    ['Rede integrada de proteção às mulheres','Articula acolhimento, assistência, saúde e encaminhamento de mulheres em situação de violência.',5,5,departmentNames[10]],
    ['Modernização da iluminação pública','Substitui pontos convencionais por luminárias LED mais eficientes.',4,7,departmentNames[4]],
    ['Qualificação para o mercado de trabalho','Oferece formação profissional alinhada às oportunidades econômicas locais.',4,8,departmentNames[8]],
    ['Conecta Conquista','Estimula conectividade em equipamentos públicos e territórios com menor cobertura digital.',4,9,departmentNames[8]],
    ['Mapa municipal das desigualdades','Compara cobertura de serviços e vulnerabilidades entre territórios e grupos sociais.',5,10,departmentNames[0]],
    ['Plano de mobilidade e transporte coletivo','Monitora demanda, cobertura e qualidade do sistema municipal de transporte.',4,11,departmentNames[9]],
    ['Expansão da coleta seletiva','Amplia rotas, pontos de entrega e integração com organizações de catadores.',4,12,departmentNames[3]],
    ['Programa de arborização urbana','Planeja plantio, manutenção e monitoramento de árvores em áreas urbanas.',4,13,departmentNames[3]],
    ['Proteção de nascentes e recursos hídricos','Integra recuperação ambiental, fiscalização e educação para proteção das bacias locais.',4,14,departmentNames[3]],
    ['Recuperação de áreas degradadas','Prioriza restauração e conservação de áreas com relevância ecológica.',5,15,departmentNames[3]],
    ['Transparência ativa e linguagem cidadã','Amplia a publicação de dados e simplifica o acesso da população às informações públicas.',5,16,departmentNames[6]],
    ['Rede de parcerias para a Agenda 2030','Articula governo, universidades, organizações sociais e setor produtivo em projetos conjuntos.',4,17,departmentNames[5]],
    ['Plano municipal de promoção da igualdade racial','Integra iniciativas de enfrentamento ao racismo e valorização da diversidade étnico-racial.',5,18,departmentNames[11]],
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

  const scorePeriods = ['2022','2023','2024','2025','2026'] as const;
  for (const [goalId,,,,,,score] of goals) {
    for (const [index, period] of scorePeriods.entries()) {
      const offset = (scorePeriods.length - 1 - index) * (goalId % 4 === 0 ? 0.9 : goalId % 3 === 0 ? 1.4 : 1.1);
      const periodScore = Math.max(0, Math.min(100, Number((score - offset).toFixed(2))));
      const source = goalId === 18 ? 'ObservaODS' : 'IDSC';
      await prisma.goalScore.upsert({
        where: { goalId_period_source: { goalId, period, source } },
        update: { score: periodScore },
        create: { goalId, period, source, score: periodScore },
      });
    }
  }

  const counts = {
    users: await prisma.user.count(), goals: await prisma.goal.count(), departments: await prisma.department.count(),
    targets: await prisma.target.count(), dataSources: await prisma.dataSource.count(), indicators: await prisma.indicator.count(),
    observations: await prisma.observation.count(), actions: await prisma.action.count(), goalScores: await prisma.goalScore.count(),
  };
  if (counts.goals < 18 || counts.indicators < 20 || counts.observations < 120 || counts.goalScores < 90) {
    throw new Error(`Seed incompleto: ${JSON.stringify(counts)}`);
  }
  console.info('Seed concluído:', counts);
}
main().catch((error) => { console.error(error); process.exitCode = 1; }).finally(() => prisma.$disconnect());
