# ObservaODS API

Backend NestJS + Prisma/PostgreSQL criado a partir dos fluxos do frontend do Observatório ODS de Vitória da Conquista.

## Executar

```bash
cp .env.example .env
docker compose up -d
npm install
npm run db:setup
npm run start:dev
```

- API: `http://localhost:3000/api/v1`
- Swagger: `http://localhost:3000/docs`
- Saúde: `GET /api/v1/health`

O seed cria o administrador definido por `ADMIN_EMAIL` e `ADMIN_PASSWORD` no `.env`. Troque os valores demonstrativos antes de qualquer implantação.

## Contrato principal do frontend

- `GET /api/v1/goals`: lista os cards no mesmo formato de `Goal` usado no Vue.
- `GET /api/v1/goals/:id`: retorna detalhe com `targets`, `indicators` e `actions` no formato de `OdsDetail`.
- `GET /api/v1/dashboard`: métricas e últimos lançamentos do admin.
- `GET /api/v1/idsc/semaphore`: semáforo persistido; `POST /api/v1/idsc/sync` atualiza pela API IDSC.
- `POST /api/v1/auth/login`: autentica e devolve JWT e usuário; `GET /api/v1/auth/me` restaura a sessão.
- CRUDs administrativos: `/departments`, `/targets`, `/indicators`, `/sources`, `/observations` e `/actions`.

As consultas públicas de ODS, semáforo e saúde não exigem autenticação. Todos os endpoints administrativos e de escrita exigem `Authorization: Bearer <token>`.

Os enums enviados nas escritas usam os valores documentados pelo Swagger, por exemplo `HIGH`, `PUBLISHED`, `ANNUAL` e `HIGHER_IS_BETTER`. As respostas públicas de detalhe convertem status, prioridade e tendência para os rótulos em português já exibidos no frontend.

No frontend, configure a URL base como `http://localhost:3000/api/v1`. Assim, `data/ods.ts` pode ser substituído diretamente por chamadas a `GET /goals` e `GET /goals/:id`, mantendo as interfaces atuais.

## Modelo

`Goal -> Target -> Indicator -> Observation`, com `DataSource` na origem de cada observação. `Department` responsabiliza metas, indicadores e ações; `GoalScore` preserva o histórico do IDSC.
