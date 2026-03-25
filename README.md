# CMP2305 - Prova N1 - API RESTful com NestJS

## Tecnologias
- NestJS + TypeScript
- Prisma ORM (SQLite)
- Swagger (OpenAPI)
- class-validator

---

## ⚡ Setup Rápido

### 1. Crie o projeto base com o NestJS CLI
```bash
nest new nestjs-prova-n1
cd nestjs-prova-n1
```

### 2. Instale as dependências necessárias
```bash
npm install @prisma/client prisma @nestjs/swagger swagger-ui-express class-validator class-transformer
```

### 3. Substitua / copie os arquivos gerados

Copie todos os arquivos desta pasta para dentro do projeto, respeitando a estrutura:

```
nestjs-prova-n1/
├── .env                          ← copiar
├── package.json                  ← copiar (ou instalar manualmente)
├── tsconfig.json                 ← copiar
├── tsconfig.build.json           ← copiar
├── nest-cli.json                 ← copiar
├── prisma/
│   └── schema.prisma             ← copiar
└── src/
    ├── main.ts                   ← substituir
    ├── app.module.ts             ← substituir
    ├── prisma/
    │   ├── prisma.module.ts      ← criar pasta e arquivo
    │   └── prisma.service.ts     ← criar pasta e arquivo
    ├── profile/
    │   ├── dto/profile.dto.ts
    │   ├── profile.controller.ts
    │   ├── profile.module.ts
    │   └── profile.service.ts
    ├── user/
    │   ├── dto/user.dto.ts
    │   ├── user.controller.ts
    │   ├── user.module.ts
    │   └── user.service.ts
    └── address/
        ├── dto/address.dto.ts
        ├── address.controller.ts
        ├── address.module.ts
        └── address.service.ts
```

### 4. Execute as migrações do banco de dados
```bash
npx prisma migrate dev --name init_entities
```

### 5. Inicie o servidor em modo desenvolvimento
```bash
npm run start:dev
```

---

## 🌐 Acessos

| Serviço | URL |
|---|---|
| API | http://localhost:3000 |
| Swagger UI | http://localhost:3000/api/docs |

---

## 📋 Rotas disponíveis

### Perfis (`/profile`)
| Método | Rota | Descrição |
|---|---|---|
| POST | /profile | Criar perfil |
| GET | /profile | Listar todos |
| GET | /profile/:id | Buscar por ID |
| PATCH | /profile/:id | Atualizar |
| DELETE | /profile/:id | Remover |

### Usuários (`/user`)
| Método | Rota | Descrição |
|---|---|---|
| POST | /user | Criar usuário |
| GET | /user | Listar todos |
| GET | /user/:id | Buscar por ID |
| PATCH | /user/:id | Atualizar |
| DELETE | /user/:id | Remover |

### Endereços (`/address`)
| Método | Rota | Descrição |
|---|---|---|
| POST | /address | Criar endereço |
| GET | /address | Listar todos |
| GET | /address/:id | Buscar por ID |
| PATCH | /address/:id | Atualizar |
| DELETE | /address/:id | Remover |

---

## 🧪 Ordem de testes sugerida (Swagger ou Postman)

### 1. Criar Perfis
```json
POST /profile
{ "name": "ADMIN" }

POST /profile
{ "name": "USER" }
```

### 2. Criar Usuários (use o ID do perfil retornado acima)
```json
POST /user
{
  "name": "João Silva",
  "email": "joao@email.com",
  "password": "senha123",
  "profileId": "<ID_DO_PERFIL>"
}

POST /user
{
  "name": "Maria Souza",
  "email": "maria@email.com",
  "password": "senha456",
  "profileId": "<ID_DO_PERFIL>"
}
```

### 3. Criar Endereço (use o ID de um usuário acima)
```json
POST /address
{
  "street": "Rua das Flores",
  "number": 123,
  "city": "Goiânia",
  "state": "GO",
  "zipCode": "74000-000",
  "userId": "<ID_DO_USUARIO>"
}
```

### 4. Testar relacionamentos
- `GET /user` → retorna usuários com perfil e endereço incluídos
- `PATCH /user/:id` → `{ "name": "João Atualizado" }`
- `DELETE /address/:id` → remove endereço
- `DELETE /user/:id` → remove usuário **e** endereço relacionado (cascade)

---

## ✅ Funcionalidades implementadas

- [x] Tarefa 1: Schema Prisma com Profile, User, Address
- [x] Tarefa 2: PrismaModule global com PrismaService
- [x] Tarefa 3: CRUD completo para as 3 entidades
- [x] Tarefa 4: Swagger configurado em `/api/docs`
- [x] Tarefa 5: Ordem de testes documentada acima
- [x] Desafio Extra: Validação com `class-validator` nos DTOs
- [x] `onDelete: Cascade` no relacionamento User → Address
- [x] Senha nunca exposta nas respostas da API
