# ObservaODS API — arquitetura e regras de negócio

Este documento é a referência técnica do backend do ObservaODS. Ele foi escrito para orientar pessoas desenvolvedoras e agentes de IA que precisem entender, manter ou ampliar o projeto sem inferir regras apenas pela interface.

O ObservaODS organiza a leitura municipal dos Objetivos de Desenvolvimento Sustentável de Vitória da Conquista. O backend é responsável por autenticação, persistência, validação dos cadastros administrativos, séries históricas de indicadores, ações municipais, triagem de notícias e sincronização do semáforo IDSC.

Para o fluxo operacional do comitê e a explicação funcional das telas, consulte também o [`README.md` da raiz](../README.md). Para a arquitetura da aplicação cliente, consulte o [`README.md` do frontend](../frontend/README.md).

## Resumo executivo para IAs

Antes de alterar o domínio, preserve estes fatos:

1. Um ODS (`Goal`) organiza metas locais, indicadores, ações e pontuações.
2. Uma meta local (`Target`) descreve um resultado municipal desejado. Ela não é um valor medido.
3. Um indicador (`Indicator`) define o que medir, a unidade, a periodicidade e a polaridade. Ele não possui um campo de “valor atual”.
4. Uma observação (`Observation`) é o valor efetivamente medido. O valor atual de um indicador é derivado da observação publicada mais recente.
5. Toda observação aponta para uma fonte, um período e um território. Não crie pontos de série histórica sem essa rastreabilidade.
6. Uma ação (`Action`) representa uma intervenção municipal. Ela pode influenciar indicadores, mas não comprova causalidade.
7. `ActionIndicator.newValue` é o valor associado ou esperado no contexto da ação. Ele não é uma observação oficial e não deve entrar automaticamente no gráfico histórico.
8. `Action.weight` mede relevância estimada da contribuição, de 1 a 5. Atualmente ele não participa de fórmulas, scores ou variações.
9. Uma notícia pode originar no máximo uma ação. Depois de convertida, não retorna à fila de triagem.
10. O semáforo IDSC usa os ODS 1 a 17. O ODS 18 é uma leitura complementar mantida pelo ObservaODS.
11. Endpoints são privados por padrão. Apenas rotas marcadas com `@Public()` dispensam JWT.
12. Mudanças no schema devem ser acompanhadas de migration versionada e regeneração do Prisma Client.

## Tecnologias e decisões estruturais

- Node.js e TypeScript em modo estrito;
- NestJS 11 como framework HTTP e de injeção de dependências;
- Prisma ORM 6 com PostgreSQL;
- JWT + Passport para autenticação;
- `class-validator` e `class-transformer` para contratos de entrada;
- Swagger para exploração do contrato HTTP;
- `bcryptjs` para hash de senhas;
- PostgreSQL 17 no ambiente Docker local.

A aplicação segue uma arquitetura modular simples:

```text
HTTP request
  -> controller
  -> DTO + ValidationPipe
  -> service de domínio
  -> PrismaService
  -> PostgreSQL
```

Os controllers devem permanecer finos. Regras que dependem de consulta, consistência entre entidades ou transação pertencem aos services. Restrições estruturais e unicidade também devem existir no schema do banco sempre que possível.

## Estrutura de diretórios

```text
backend/
├── prisma/
│   ├── schema.prisma       # modelo canônico do banco
│   ├── migrations/         # histórico SQL versionado
│   └── seed.ts             # dados iniciais e administrador
├── src/
│   ├── auth/               # JWT, usuários, papéis e guards globais
│   ├── catalog/            # CRUDs administrativos do domínio
│   ├── common/dtos.ts      # DTOs compartilhados
│   ├── config/             # validação das variáveis de ambiente
│   ├── dashboard/          # resumo administrativo
│   ├── goals/              # leitura pública dos ODS
│   ├── idsc/               # semáforo e sincronização externa
│   ├── news/               # importação, listagem e triagem de notícias
│   ├── prisma/             # conexão global com o banco
│   ├── app.module.ts       # composição dos módulos
│   ├── health.controller.ts
│   └── main.ts             # bootstrap HTTP
├── docker-compose.yml
├── .env.example
└── package.json
```

## Inicialização local

### Pré-requisitos

- Node.js compatível com o projeto;
- npm;
- Docker e Docker Compose, caso seja usado o PostgreSQL do container.

### Subir o projeto

```bash
cp .env.example .env
docker compose up -d
npm install
npm run prisma:generate
npm run prisma:deploy
npm run prisma:seed
npm run start:dev
```

No ambiente local atual:

- API versionada: `http://localhost:3000/api/v1`;
- documentação Swagger: `http://localhost:3000/docs`;
- saúde: `GET http://localhost:3000/api/v1/health`;
- PostgreSQL do container: `localhost:5434` no host, encaminhado para `5432` no container.

O backend pode usar PostgreSQL nativo ou em container. A decisão é determinada exclusivamente por `DATABASE_URL`. O arquivo `docker-compose.yml` fornece apenas uma opção reproduzível de banco; o NestJS não “sabe” se o servidor é nativo ou Docker.

### Scripts

| Comando | Finalidade |
|---|---|
| `npm run start:dev` | Executa a API com recarga durante o desenvolvimento. |
| `npm run build` | Compila o NestJS para `dist/`. |
| `npm run start:prod` | Executa a compilação de produção. |
| `npm run prisma:generate` | Regenera o client a partir do schema. |
| `npm run prisma:migrate` | Cria/aplica migrations em desenvolvimento. |
| `npm run prisma:deploy` | Aplica migrations já versionadas. |
| `npm run prisma:seed` | Executa o seed idempotente. |
| `npm run db:setup` | Gera o client, cria uma migration chamada `init` e roda o seed. Use apenas ao iniciar uma base coerente. |
| `npm run test` | Executa testes Jest, quando existirem. |
| `npm run test:e2e` | Executa a configuração e2e, quando existir. |

Não use `prisma db push` como substituto permanente de migrations. Em uma mudança de modelo:

1. altere `prisma/schema.prisma`;
2. crie uma migration;
3. execute `npm run prisma:generate`;
4. valide com `npx prisma validate`;
5. compile com `npm run build`;
6. aplique com `npm run prisma:deploy` no ambiente apropriado.

## Variáveis de ambiente

| Variável | Obrigatória | Uso |
|---|---:|---|
| `DATABASE_URL` | sim | Conexão PostgreSQL utilizada pelo Prisma. |
| `PORT` | sim | Porta HTTP; o padrão lógico é `3000`. |
| `CORS_ORIGINS` | sim | Lista de origens permitidas, separadas por vírgula. |
| `JWT_SECRET` | sim | Segredo do JWT, com no mínimo 32 caracteres. |
| `JWT_EXPIRES_IN` | sim | Duração do token, por exemplo `8h`. |
| `IDSC_BASE_URL` | sim | URL base da integração IDSC. |
| `IDSC_CITY_CODE` | sim | Código da cidade; Vitória da Conquista usa `2933307`. |
| `N8N_IMPORT_KEY` | não no bootstrap | Chave do endpoint de importação. Sem ela, a importação sempre será negada. |
| `ADMIN_NAME` | seed | Nome da conta administradora inicial. |
| `ADMIN_EMAIL` | seed | E-mail da conta administradora inicial. |
| `ADMIN_PASSWORD` | seed | Senha da conta inicial. Deve ser substituída fora do desenvolvimento. |

Nunca documente ou faça commit de segredos reais. `.env.example` deve conter apenas valores demonstrativos.

## Bootstrap HTTP e segurança global

O arquivo `src/main.ts` configura:

- `helmet()` para cabeçalhos de segurança;
- CORS restrito às origens de `CORS_ORIGINS`;
- versionamento por URI com versão padrão `v1`;
- prefixo global `/api`;
- `ValidationPipe` com transformação, remoção de campos desconhecidos e rejeição de propriedades não declaradas;
- Swagger em `/docs`.

O resultado é que os controllers aparecem sob `/api/v1`, salvo a documentação Swagger.

O `AuthModule` registra dois guards globais:

1. `JwtAuthGuard`: exige Bearer token, exceto em handlers/classes com `@Public()`;
2. `RolesGuard`: aplica restrições declaradas por `@Roles(...)`.

No estado atual, apenas gestão de usuários exige explicitamente `ADMIN`. Um usuário `EDITOR` autenticado consegue acessar os demais endpoints administrativos. Se a política de autorização mudar, altere os decorators e documente a matriz de permissões.

## Modelo de domínio

```text
Goal (ODS)
├── Target[] (metas locais)
│   └── Indicator[] opcionalmente vinculados
├── Indicator[]
│   ├── Observation[] -> DataSource
│   └── ActionIndicator[] <- Action
├── Action[] -> Department
└── GoalScore[]

News 0..1 -> Action
Department -> Target[] / Indicator[] / Action[]
```

### Enums canônicos

| Enum | Valores | Significado |
|---|---|---|
| `GoalStatus` | `ALERT`, `ATTENTION`, `MONITORING`, `INTEGRATED` | Estado editorial/gerencial do ODS persistido. |
| `Priority` | `HIGH`, `MEDIUM`, `CONTINUOUS` | Prioridade de uma meta local. |
| `EditorialStatus` | `DRAFT`, `REVIEW`, `PUBLISHED`, `ARCHIVED` | Ciclo editorial de indicadores, fontes, observações e ações. |
| `Trend` | `IMPROVING`, `ATTENTION`, `STABLE`, `PLANNED`, `WORSENING` | Classificação informada da observação; não é recalculada pelo backend. |
| `Frequency` | `MONTHLY`, `BIMONTHLY`, `QUARTERLY`, `FOUR_MONTHLY`, `SEMIANNUAL`, `ANNUAL`, `CONTINUOUS` | Periodicidade declarada. |
| `Polarity` | `HIGHER_IS_BETTER`, `LOWER_IS_BETTER`, `CONTEXTUAL` | Regra para interpretar aumento ou redução de um indicador. |
| `ExpectedEffect` | `INCREASE`, `DECREASE`, `MAINTAIN` | Direção que uma ação pretende produzir. |
| `UserRole` | `ADMIN`, `EDITOR` | Papel do usuário autenticado. |
| `NewsTriageStatus` | `PENDING`, `CONVERTED`, `DISMISSED` | Situação da notícia na triagem. |

### User

Representa uma conta administrativa.

Regras:

- e-mail é único, normalizado para minúsculas no service;
- senha é armazenada apenas como hash bcrypt com custo 12;
- usuário inativo não autentica e um token existente deixa de ser aceito;
- senha recebida pelos DTOs deve ter pelo menos oito caracteres;
- apenas `ADMIN` lista e cria usuários pela API atual.

### Goal

Representa um ODS ou objetivo complementar municipal.

Regras:

- identificador deve estar entre 1 e 18;
- `GET /goals` retorna somente ativos por padrão;
- exclusão é lógica: `DELETE /goals/:id` define `active = false`;
- ODS 1 a 17 recebem pontuação externa do IDSC;
- ODS 18 é uma leitura própria do ObservaODS;
- `score` aceita valores entre 0 e 100;
- `situation` e `municipalObjective` são textos locais, não cópias obrigatórias do texto global da ONU.

### Department

Representa a secretaria ou área responsável pela política, meta, indicador ou ação.

Regras:

- nome e sigla, quando informada, são únicos;
- a listagem retorna somente departamentos ativos;
- vincular uma secretaria não concede acesso de usuário a ela;
- ações exigem departamento; metas e indicadores aceitam vínculo opcional;
- referências de metas e indicadores usam `SET NULL` ao remover o departamento no banco;
- ações usam `RESTRICT`, preservando sua responsabilidade institucional.

### Target — meta local

Representa a tradução municipal de uma prioridade da Agenda 2030.

Regras:

- código é único, por exemplo `1.2 VC`;
- pertence exatamente a um ODS;
- possui título, descrição, prazo textual e prioridade;
- pode apontar para uma secretaria responsável;
- excluir uma meta remove a meta fisicamente, mas indicadores associados perdem apenas o vínculo (`SET NULL`);
- a meta descreve o resultado pretendido, não uma medição.

### DataSource — fonte de dados

Representa a origem verificável de observações.

Regras:

- nome é único;
- periodicidade descreve a frequência da fonte;
- `technicalOwner` identifica quem produz ou mantém o dado;
- `publicReusable` expressa possibilidade de consulta/reuso;
- uma observação sempre exige fonte;
- o banco usa `RESTRICT` na relação com observações, impedindo remoção que quebre rastreabilidade;
- não há endpoint de exclusão de fonte no controller atual.

### Indicator

Define uma medida acompanhada pelo observatório.

Regras:

- nome é único dentro do mesmo ODS, não globalmente;
- pertence exatamente a um ODS;
- pode estar ligado a uma meta local e a uma secretaria;
- `unit` é canônica para apresentação e entrada de valores;
- `frequency` informa a cadência esperada;
- `polarity` define como interpretar a variação;
- o modelo não armazena “valor atual”; este é derivado da série de observações;
- a leitura pública inclui apenas indicadores `PUBLISHED`;
- excluir o indicador remove suas observações e seus vínculos com ações por cascata.

### Observation — lançamento da série histórica

É a evidência quantitativa efetivamente observada.

Regras:

- exige `indicatorId`, `sourceId`, `period` e `value`;
- `territory` assume `Vitória da Conquista` quando omitido;
- `displayValue` preserva uma apresentação amigável, enquanto `value` é decimal normalizado;
- a combinação indicador + fonte + período + território é única;
- alterar o valor mais recente deve atualizar a observação correspondente; um novo período deve criar outra observação;
- observações `PUBLISHED` alimentam a leitura pública e os gráficos;
- observações `DRAFT`, `REVIEW` ou `ARCHIVED` não entram no detalhe público;
- o backend não calcula tendência automaticamente; o campo `trend` assume `STABLE` se não informado;
- apagar uma observação remove um ponto da série, mas não o indicador nem a fonte.

### Action — ação municipal

Representa uma iniciativa que pretende influenciar um ou mais indicadores.

Regras:

- exige nome, descrição, secretaria, ODS principal e relevância entre 1 e 5;
- `goalId` é o ODS principal;
- `goalIds` contém até três ODS relacionados e é normalizado para também incluir o principal;
- o array `goalIds` não possui chave estrangeira elemento a elemento no PostgreSQL; a validação deve continuar no service/DTO;
- uma ação publicada deve ter pelo menos um indicador vinculado;
- cada indicador vinculado deve pertencer a um dos ODS escolhidos;
- a entrada aceita no máximo dez vínculos e remove duplicidades por `indicatorId`;
- consultas por ODS consideram tanto `goalId` quanto `goalIds`;
- `sourceNewsId` cria uma relação um-para-um opcional com notícia.

#### Escala de relevância da ação

O inteiro `weight` preserva a escala abaixo:

| Valor | Nome | Interpretação |
|---:|---|---|
| 1 | Complementar | Contribuição pequena ou indireta. |
| 2 | Apoio | Ajuda o indicador, mas possui alcance limitado. |
| 3 | Relevante | Contribuição perceptível e com alcance municipal. |
| 4 | Estruturante | Ação importante, contínua ou de grande abrangência. |
| 5 | Prioritária | Uma das principais ações para produzir o resultado esperado. |

Essa relevância não mede sucesso, execução ou variação do indicador. No código atual ela é somente persistida e exibida.

### ActionIndicator — influência da ação

É a relação muitos-para-muitos entre ação e indicador.

Regras:

- chave composta por `actionId` e `indicatorId`;
- `expectedEffect` indica aumentar, reduzir ou manter;
- `newValue` aceita decimal opcional com até quatro casas;
- ao escolher `MAINTAIN`, os services salvam `newValue = null`;
- a interface exige novo valor ao publicar efeitos `INCREASE` ou `DECREASE`, mas o DTO do backend o mantém opcional para compatibilidade com registros antigos e rascunhos;
- `newValue` não substitui `Observation` e não atualiza o gráfico oficial;
- a associação temporal entre ação e variação sugere influência planejada, não causalidade comprovada.

### GoalScore

Preserva snapshots de pontuação por ODS, período e fonte.

Regras:

- combinação ODS + período + fonte é única;
- sincronizações repetidas no mesmo dia e fonte atualizam o snapshot existente;
- o score atual também é gravado em `Goal.score` para leitura rápida.

### News

Representa uma notícia importada para exibição pública e triagem administrativa.

Regras:

- URL é única e funciona como chave idempotente de importação;
- importação repetida atualiza os metadados e reativa o registro;
- aceita um ODS principal e até três ODS únicos no total;
- `active` controla a listagem pública;
- `triageStatus` começa como `PENDING`;
- uma notícia pode gerar no máximo uma ação devido a `sourceNewsId @unique`;
- uma notícia convertida não pode voltar a `PENDING` ou `DISMISSED`;
- `reviewedAt` é removido ao voltar para pendente e definido nas demais decisões permitidas.

## Módulos e responsabilidades

### `PrismaModule`

É global e fornece `PrismaService` para todos os módulos. O service conecta no `onModuleInit` e desconecta no `onModuleDestroy`. Uma falha de conexão impede o NestJS de concluir a inicialização, como esperado.

### `AuthModule`

Responsável por login, restauração da identidade e gestão básica de usuários.

| Método e rota | Acesso | Regra principal |
|---|---|---|
| `POST /auth/login` | público | Valida usuário ativo e senha; retorna JWT e usuário seguro. |
| `GET /auth/me` | autenticado | Reconsulta o usuário e rejeita conta inativa. |
| `GET /auth/users` | `ADMIN` | Lista usuários sem hashes. |
| `POST /auth/users` | `ADMIN` | Cria usuário e rejeita e-mail duplicado. |

### `GoalsModule`

Entrega a composição pública de um ODS e mantém o cadastro base.

| Método e rota | Acesso | Regra principal |
|---|---|---|
| `GET /goals` | público | Lista objetivos ativos; `includeInactive=true` inclui inativos. |
| `GET /goals/:id` | público | Retorna metas, indicadores/observações publicados e ações publicadas. |
| `POST /goals` | autenticado | Cria ODS validado entre 1 e 18. |
| `PATCH /goals/:id` | autenticado | Atualiza após confirmar existência. |
| `DELETE /goals/:id` | autenticado | Desativa; não apaga fisicamente. |

O detalhe transforma enums em rótulos portugueses. A observação mais recente é obtida após ordenar por `period` e `createdAt`. Como `period` é texto, formatos incompatíveis podem produzir ordenação lexical inesperada; mantenha convenções consistentes como `2026`, `2026.1` ou `Ago/2026` dentro de cada série.

### `CatalogModule`

Agrupa os cadastros administrativos.

| Recurso | Rotas | Observações |
|---|---|---|
| Departamentos | `GET/POST /departments`, `PATCH /departments/:id` | Listagem somente de ativos. |
| Metas | `GET/POST /targets`, `PATCH/DELETE /targets/:id` | Filtro opcional `goalId`. |
| Fontes | `GET/POST /sources`, `PATCH /sources/:id` | Sem exclusão HTTP. |
| Indicadores | `GET/POST /indicators`, `PATCH/DELETE /indicators/:id` | Filtros opcionais `goalId` e `status`. |
| Observações | `GET/POST /observations`, `PATCH/DELETE /observations/:id` | Filtro opcional `indicatorId`. |
| Ações | `GET/POST /actions`, `PATCH/DELETE /actions/:id` | Filtro por ODS principal ou relacionado. |

Criação e atualização de ações são transacionais porque precisam validar ODS, substituir vínculos e preservar a regra de publicação.

### `DashboardModule`

Fornece `GET /dashboard` para a área administrativa.

A resposta contém:

- total de ODS ativos;
- total de indicadores;
- total de fontes;
- `pending`: quantidade de indicadores em `DRAFT` ou `REVIEW`;
- distribuição de indicadores por status;
- cinco observações mais recentemente criadas.

Importante: `pending` não conta observações, ações ou notícias pendentes. Não apresente essa métrica como soma geral de todas as pendências sem mudar o service.

### `IdscModule`

Gerencia o semáforo dos ODS.

| Método e rota | Acesso | Regra principal |
|---|---|---|
| `GET /idsc/semaphore` | público | Lê scores persistidos e classifica as faixas. |
| `POST /idsc/sync` | autenticado | Consulta a API IDSC e grava scores/snapshots. |

Faixas atuais:

- score maior ou igual a 60: `tranquilo`;
- score entre 50 e 59,99: `atencao`;
- score abaixo de 50: `alerta`.

A sincronização:

1. consulta `/buscarInfoOdsPorCidade/{IDSC_CITY_CODE}` com timeout de 10 segundos;
2. aceita somente ODS 1 a 17 com pontuação numérica;
3. rejeita respostas com menos de 17 itens válidos;
4. atualiza `Goal.score` e faz upsert do snapshot diário;
5. retorna os 18 objetivos persistidos, incluindo o ODS 18 local.

### `NewsModule`

Separa exibição pública, importação automatizada e triagem administrativa.

| Método e rota | Acesso | Regra principal |
|---|---|---|
| `GET /news` | público | Lista ativas, mais recentes primeiro; `limit` entre 1 e 50; filtro opcional de categoria. |
| `POST /news/import` | chave n8n | Upsert pela URL usando `X-N8N-Key`. |
| `GET /news/triage` | autenticado | Lista fila, com filtro opcional de status válido. |
| `GET /news/triage/:id` | autenticado | Obtém notícia e ação relacionada. |
| `POST /news/triage/:id/action` | autenticado | Converte uma única vez dentro de transação. |
| `PATCH /news/triage/:id` | autenticado | Marca situação de triagem, respeitando irreversibilidade da conversão. |

O guard da integração compara a chave com `timingSafeEqual`. O endpoint é marcado como público apenas em relação ao JWT; ele continua protegido pelo header de integração.

### `HealthController`

`GET /health` é público e executa `SELECT 1`. Portanto, status `ok` significa que API e banco estão acessíveis, não apenas que o processo Node está vivo.

## Contratos públicos consumidos pelo frontend

### Lista de ODS

`GET /goals` retorna os campos usados nos cards:

```ts
interface GoalSummary {
  id: number;
  title: string;
  description: string;
  localFocus: string;
  icon: string;
  color: string;
  imagePath?: string | null;
}
```

### Detalhe de ODS

`GET /goals/:id` retorna um view model, não o registro Prisma bruto:

```text
Goal
├── targets[]: código, texto, responsável, prazo e prioridade traduzida
├── indicators[]
│   ├── valor/ período/ fonte mais recentes
│   └── observations[] publicadas e ordenadas
└── actions[] publicadas
    └── indicatorLinks[] com efeito esperado e novo valor associado
```

Ao mudar esse contrato, atualize também as interfaces em `frontend/src/data/ods.ts` e a normalização de `OdsDetailPage.vue`.

## Fluxos de negócio ponta a ponta

### Cadastro e acompanhamento de indicador

```text
Cadastrar fonte
  -> cadastrar indicador
  -> opcionalmente associar meta/secretaria
  -> criar observação com fonte + período + território
  -> publicar observação
  -> detalhe público usa a série publicada
```

O frontend também permite criar o indicador e, logo depois, sua primeira observação. São duas requisições; não existe transação única no backend para esse fluxo. Se a segunda falhar, o indicador permanece criado.

### Ação manual

```text
Escolher ODS e secretaria
  -> escolher relevância 1..5
  -> vincular indicadores do ODS
  -> definir efeito esperado
  -> informar novo valor quando aplicável
  -> salvar rascunho ou publicar
```

Publicação exige pelo menos um vínculo. O progresso real continua sendo calculado a partir das observações do indicador.

### Notícia para ação

```text
n8n importa notícia pela URL
  -> notícia entra como PENDING
  -> comitê analisa
  -> descarta ou converte
  -> conversão cria Action e marca News como CONVERTED na mesma transação
```

### Semáforo

```text
POST /idsc/sync
  -> consulta IDSC 1..17
  -> valida resposta completa
  -> atualiza score atual
  -> registra snapshot diário
  -> mantém ODS 18 local
```

## Seed

`prisma/seed.ts` é idempotente para os principais registros. Ele cria ou atualiza:

- administrador definido no ambiente;
- 18 objetivos;
- secretarias demonstrativas;
- fontes;
- três metas locais;
- três indicadores;
- observações iniciais;
- ações e vínculos com indicadores;
- snapshots de score.

O seed deve continuar seguro para reexecução. Ao adicionar dados, prefira `upsert` ou outra estratégia que não gere duplicidades.

## Erros e comportamentos esperados

- `P1001` na inicialização: o PostgreSQL de `DATABASE_URL` não está acessível;
- `401`: token ausente/inválido, usuário inativo ou chave n8n inválida;
- `403`: papel insuficiente para endpoint com `@Roles`;
- `400`: DTO inválido, status inválido, ODS fora de 1..18 ou vínculo ação–indicador incoerente;
- `409`: e-mail duplicado ou tentativa de converter/reverter notícia já convertida;
- `502`: falha, timeout ou resposta incompleta do IDSC;
- erro de unicidade Prisma: combinação de observação já existente ou outro campo único duplicado.

## Checklist para alterações por IA

Antes de concluir uma mudança:

- leia controller, service, DTO e modelo envolvidos;
- preserve autenticação privada por padrão;
- não aceite propriedades fora do DTO;
- use transação quando duas gravações precisarem ser atômicas;
- não transforme valor de ação em observação sem fonte, período e território;
- não trate relevância da ação como resultado medido;
- mantenha filtros de publicação nas respostas públicas;
- adicione migration para mudanças de schema;
- regenere o Prisma Client;
- valide `npx prisma validate`;
- execute `npm run build`;
- atualize este README e o contrato do frontend quando o comportamento mudar.

## Pontos de atenção e dívida técnica conhecida

- O backend não possui testes automatizados versionados no estado atual, apesar dos scripts Jest.
- O script de lint depende de uma configuração ESLint compatível; valide a configuração antes de usar lint como gate.
- `period` é texto e sua ordenação é lexical. Uma normalização formal de períodos evitaria ambiguidades futuras.
- `goalIds` em `Action` é um array de inteiros sem FKs individuais.
- A exigência de `newValue` para efeitos de aumento/redução está hoje na interface; o backend o aceita opcionalmente.
- A tendência persistida não é calculada a partir da polaridade e da série.
- Apenas os endpoints de usuários distinguem `ADMIN` de `EDITOR` no momento.
- O dashboard mistura métricas reais limitadas; não representa todas as pendências possíveis.
