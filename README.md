# Project Manager API

API REST para gerenciamento de projetos e tarefas, construída com **NestJS**, **Prisma** e **PostgreSQL** (Neon).

---

## Tecnologias

- [NestJS](https://nestjs.com/) — framework Node.js
- [Prisma](https://www.prisma.io/) — ORM / query builder
- [PostgreSQL](https://www.postgresql.org/) via [Neon](https://neon.tech/)
- [Swagger](https://swagger.io/) — documentação interativa
- [class-validator](https://github.com/typestack/class-validator) — validação de DTOs

---

## Pré-requisitos

- Node.js 20+
- npm 10+
- Banco de dados PostgreSQL acessível

---

## Configuração

1. Clone o repositório e instale as dependências:

```bash
npm install
```

2. Crie o arquivo `.env` na raiz do projeto:

```env
DATABASE_URL="postgresql://USER:PASSWORD@HOST:PORT/DATABASE?sslmode=require"
```

3. Execute as migrations do banco:

```bash
npx prisma migrate dev
```

---

## Executando

```bash
# desenvolvimento (hot-reload)
npm run start:dev

# produção
npm run build
npm run start:prod
```

A aplicação sobe em `http://localhost:3000`.

---

## Documentação (Swagger)

Acesse `http://localhost:3000/api` para explorar os endpoints via Swagger UI.

---

## Endpoints

### Projetos — `/v1/projects`

| Método | Rota               | Descrição               |
|--------|--------------------|-------------------------|
| GET    | `/v1/projects`     | Lista todos os projetos |
| GET    | `/v1/projects/:id` | Busca projeto por ID    |
| POST   | `/v1/projects`     | Cria um novo projeto    |
| PUT    | `/v1/projects/:id` | Atualiza um projeto     |
| DELETE | `/v1/projects/:id` | Remove um projeto       |

#### Body (POST / PUT)

```json
{
  "name": "Meu Projeto",
  "description": "Descrição opcional"
}
```

---

### Tarefas — `/v1/projects/:projectId/tasks`

| Método | Rota                                           | Descrição                        |
|--------|------------------------------------------------|----------------------------------|
| GET    | `/v1/projects/:projectId/tasks`                | Lista todas as tarefas do projeto |
| GET    | `/v1/projects/:projectId/tasks/:taskId`        | Busca tarefa por ID              |
| POST   | `/v1/projects/:projectId/tasks`                | Cria uma nova tarefa             |
| PUT    | `/v1/projects/:projectId/tasks/:taskId`        | Atualiza uma tarefa              |
| DELETE | `/v1/projects/:projectId/tasks/:taskId`        | Remove uma tarefa                |

#### Body (POST / PUT)

```json
{
  "title": "Minha Tarefa",
  "description": "Descrição opcional",
  "status": "TODO",
  "priority": "MEDIUM",
  "dueDate": "2026-12-31T00:00:00.000Z"
}
```

**`status`**: `TODO` | `IN_PROGRESS` | `DONE`  
**`priority`**: `LOW` | `MEDIUM` | `HIGH`

---

## Testes

```bash
# unitários
npm run test

# cobertura
npm run test:cov

# e2e
npm run test:e2e
```
