# NestJS Advanced Boilerplate

Este é um boilerplate de alta performance para aplicações **NestJS**, projetado sob os princípios de **Clean Architecture**, **SOLID** e **Developer Experience (DX)**. O objetivo é fornecer uma base sólida, escalável e pronta para produção, com foco total em testabilidade e observabilidade.

## 📌 Sumário

* [Sobre o Projeto](#-sobre-o-projeto)
* [Os 10 Pilares Arquiteturais](#-os-10-pilares-arquiteturais)
* [Stack Tecnológica](#-stack-tecnológica)
* [Estrutura de Pastas](#-estrutura-de-pastas)
* [Clean Architecture](#-clean-architecture)
* [Repository e Banco de Dados](#-repository-e-banco-de-dados)
* [POC: Gerenciamento de Identidade](#-poc-gerenciamento-de-identidade)
* [Como Começar](#-como-começar)
* [Docker](#-docker)
* [Configuração Tipada](#️-configuração-tipada)
* [Comandos Disponíveis](#-comandos-disponíveis)
* [Pilar de Testes](#-pilar-de-testes)
* [Testes Manuais (Postman)](#-testes-manuais-postman)
* [Observabilidade Estruturada](#-observabilidade-estruturada)
* [Monitoramento e APM](#-monitoramento-e-apm)
* [Template de Desenvolvimento de Features](#-template-de-desenvolvimento-de-features)
* [Style Guide](#-style-guide)

---

## 🚀 Sobre o Projeto

Este boilerplate foi criado para resolver problemas comuns de arquitetura em grandes escalas, separando a lógica de negócio das ferramentas de infraestrutura. A ideia central é a **Independência de Persistência** e o **Contrato-Primeiro**, garantindo que o sistema seja fácil de evoluir e difícil de quebrar.

---

## 🏗 Os 10 Pilares Arquiteturais

O projeto é sustentado por 10 pilares fundamentais que garantem a qualidade e a manutenção a longo prazo:

1. **Levantamento de Requisitos:** Definição rigorosa de padrões e restrições técnicas.
2. **Documentação Robusta:** Swagger desacoplado da Controller + Markdown descritivo por módulo.
3. **Suíte de Testes Resiliente:** Uso de GWT (Given/When/Then), SDD, SQLite in-memory e Factories.
4. **Testes Manuais (DX):** Arquivos `.http` versionados para execução via REST Client.
5. **Segurança (Secure-by-Design):** JWT, RBAC (Roles), Guards e tipagem forte de Request.
6. **Client Generator:** Geração automática de SDKs tipados com `@hey-api/openapi-ts` e hooks React Query (`@tanstack/react-query`) a partir do contrato OpenAPI.
7. **Observabilidade Estruturada:** Logs estruturados em JSON (Pino), Correlation ID para rastreabilidade, Audit Interceptor para ações críticas e sinks configuráveis para Cloud (GCP, AWS, ELK).
8. **Monitoramento e APM:** Telemetria via OpenTelemetry (traces distribuídos) com auto-instrumentação, interceptor customizado para Use Cases, e error tracking via Sentry com captura automática de erros 5xx.
9. **Configurações Tipadas:** Validação de variáveis de ambiente no startup via `@nestjs/config` + Zod com fail-fast e tipagem forte.
10. **Persistence Ignorance:** Repository Pattern para total desacoplamento do ORM/Banco.

---

## 🛠 Stack Tecnológica

* **Framework:** [NestJS](https://nestjs.com/)
* **Linguagem:** TypeScript
* **Validadores:** Zod / Class-Validator
* **Segurança:** Passport.js / JWT
* **Banco de Dados/ORM:** Prisma ou TypeORM (Abstraído)
* **Observabilidade:** Pino (Logging) / OpenTelemetry / Sentry
* **Testes:** Vitest / FakerJS / SQLite
* **Client Generator:** Hey-API / TanStack Query / Axios

---

## 📁 Estrutura de Pastas

A estrutura segue uma abordagem modular baseada em camadas (Clean Architecture):

* `src/core/`: Funcionalidades transversais (Domain Exceptions, UseCase interfaces).
* `src/modules/`: Módulos de domínio com divisões internas:
  * `domain/`: Entidades, Repository Interfaces, Domain Exceptions
  * `application/`: UseCases, DTOs, Mappers
  * `infrastructure/`: Implementações de Repositories (Prisma/TypeORM)
  * `presentation/`: Controllers, DTOs com validação (class-validator), Swagger Docs desacoplados
  * `tests/`: Factories e testes de integração
* `src/common/`: Filtros globais, Interceptors, Middleware, Swagger configuration
* `src/infra/`: Infraestrutura compartilhada:
  * `monitoring/`: Sistema de monitoramento (OpenTelemetry, Sentry)
  * `persistence/`: Configuração de banco de dados (TypeORM)
  * `config/`: Configurações tipadas (validação de ambiente com Zod + @nestjs/config):
    * `env/`: Schema Zod, EnvService tipado e EnvModule global
    * `constants/`: Constantes de negócio imutáveis
* `src/infrastructure/`: Implementações de infraestrutura:
  * `logger/`: Sistema de logging estruturado (Pino)
* `src/scripts/`: Scripts utilitários (geração de OpenAPI, Postman Collections)
* `sdk/`: SDK gerado automaticamente para consumo no frontend:
  * `generated/`: Código auto-gerado pelo Hey-API (não editar)
  * `client.ts`: Configuração do cliente Axios com interceptors
  * `index.ts`: Exportação pública do SDK

---

## 🧪 POC: Gerenciamento de Identidade

Para validar todos os pilares, o boilerplate implementa nativamente um domínio de **Usuários e Autenticação**, cobrindo:

* Fluxo de Registro e Login.
* Gestão de Perfis com controle de acesso (Roles).
* Refesh Token e segurança avançada.

---

## 🏁 Como Começar

1. **Clonar o repositório:**
```bash
git clone https://github.com/seu-usuario/nestjs-boilerplate.git
```

2. **Instalar dependências:**
```bash
pnpm install
```

3. **Configurar o ambiente:**
* Copie o arquivo `.env.example` para `.env` e ajuste as variáveis conforme necessário:
```bash
cp .env.example .env
```

* As variáveis de ambiente são validadas automaticamente no startup via Zod. A aplicação falhará com erro descritivo se alguma variável obrigatória estiver ausente ou inválida.

4. **Rodar a aplicação:**
```bash
pnpm run start:dev
```

5. **Acessar a documentação:**
* Swagger UI: `http://localhost:3000/api`
* Gerar OpenAPI (`docs/openapi.json`): `pnpm run docs:openapi`
* Gerar Postman Collection (`postman/boilerplate.collection.json`): `pnpm run docs:postman`
* Sincronizar documentação: `pnpm run docs:sync`

---

## 🐳 Docker

O boilerplate inclui configuração completa de Docker para desenvolvimento, testes e produção, utilizando Docker Compose para orquestração dos serviços.

### Arquivos Docker

* `Dockerfile`: Multi-stage build otimizado para produção
* `docker-compose.yml`: Configuração para ambiente de produção
* `docker-compose.dev.yml`: Configuração para desenvolvimento com hot reload
* `docker-compose.test.yml`: Configuração isolada para execução de testes

### Desenvolvimento com Docker

Para rodar a aplicação em modo desenvolvimento com hot reload:

```bash
docker-compose -f docker-compose.dev.yml up
```

O Docker Compose irá:
* Subir o PostgreSQL automaticamente
* Montar o código fonte como volume para hot reload
* Executar `pnpm run start:dev` com watch mode
* Expor a aplicação em `http://localhost:3000`

**Primeira execução:**
Após subir os containers, execute as migrations:

```bash
docker-compose -f docker-compose.dev.yml exec app pnpm run db:migration:run
```

### Produção com Docker

Para rodar em modo produção:

```bash
docker-compose up -d
```

**Executar migrations:**
```bash
docker-compose exec app pnpm run db:migration:run
```

**Verificar logs:**
```bash
docker-compose logs -f app
```

**Parar os serviços:**
```bash
docker-compose down
```

### Testes com Docker

Para executar testes em ambiente isolado:

```bash
docker-compose -f docker-compose.test.yml run --rm app pnpm run test
```

Para testes de integração:
```bash
docker-compose -f docker-compose.test.yml run --rm app pnpm run test:integration
```

O ambiente de testes utiliza:
* Banco de dados PostgreSQL isolado em tmpfs (sem persistência)
* Variáveis de ambiente específicas para testes
* Execução única (containers são removidos após execução)

### Variáveis de Ambiente

As variáveis de ambiente podem ser configuradas através de um arquivo `.env` na raiz do projeto. Para Docker, as seguintes variáveis são relevantes:

**PostgreSQL:**
```bash
POSTGRES_USER=postgres
POSTGRES_PASSWORD=postgres
POSTGRES_DB=boilerplate
POSTGRES_PORT=5432
```

**Aplicação:**
```bash
NODE_ENV=dev
PORT=3000
DATABASE_URL=postgresql://postgres:postgres@postgres:5432/boilerplate
JWT_SECRET=your-secret-key-minimum-32-characters
JWT_EXPIRES_IN=1d
LOG_LEVEL=info
```

**Testes:**
```bash
POSTGRES_TEST_USER=test
POSTGRES_TEST_PASSWORD=test
POSTGRES_TEST_DB=boilerplate_test
POSTGRES_TEST_PORT=5433
```

### Estrutura Docker

**Dockerfile (Multi-stage):**
* **Stage builder:** Instala dependências e compila o projeto
* **Stage production:** Imagem final otimizada com usuário não-root

**Características:**
* Imagem base Alpine Linux para reduzir tamanho
* Multi-stage build para otimização
* Usuário não-root para segurança
* Healthchecks configurados
* Layer caching para builds mais rápidos

### Comandos Úteis

**Rebuild da imagem:**
```bash
docker-compose build --no-cache
```

**Acessar shell do container:**
```bash
docker-compose exec app sh
```

**Ver logs em tempo real:**
```bash
docker-compose logs -f
```

**Limpar volumes (cuidado: remove dados do banco):**
```bash
docker-compose down -v
```

---

## ⚙️ Configuração Tipada

O boilerplate implementa um sistema robusto de configuração tipada usando `@nestjs/config` integrado ao **Zod**, garantindo validação fail-fast e inferência de tipos completa em TypeScript.

### Arquitetura

O sistema de configuração segue os princípios de **Clean Architecture**, residindo na camada de **Infra**:

```
src/infra/config/
├── env/
│   ├── env.ts          # Schema Zod de validação
│   ├── env.service.ts  # Wrapper Service tipado
│   └── env.module.ts   # Módulo NestJS global
└── constants/
    └── business.ts     # Constantes de negócio imutáveis
```

### Características

1. **Fail-Fast**: A aplicação encerra o processo no `main.ts` se a validação falhar
2. **Encapsulamento**: O `ConfigService` nativo é envelopado por um `EnvService` customizado para garantir tipagem forte sem necessidade de passar genéricos em cada chamada
3. **Imutabilidade**: Variáveis de ambiente são tratadas como Read-only
4. **Inferência de Tipos**: TypeScript infere automaticamente os tipos das variáveis

### Schema de Validação

O schema Zod define todas as variáveis de ambiente com validação rigorosa:

```typescript
export const envSchema = z.object({
  NODE_ENV: z.enum(['dev', 'test', 'prod']).default('dev'),
  PORT: z.coerce.number().default(3000),
  DATABASE_URL: z.string().url().optional(),
  JWT_SECRET: z.string().min(32).optional(),
  JWT_EXPIRES_IN: z.string().default('1d'),
  LOG_LEVEL: z.enum(['fatal', 'error', 'warn', 'info', 'debug', 'trace']).default('info').optional(),
  OTEL_EXPORTER_OTLP_ENDPOINT: z.string().url().optional(),
  SENTRY_DSN: z.string().url().optional(),
  SENTRY_TRACES_SAMPLE_RATE: z.coerce.number().min(0).max(1).default(1.0).optional(),
});
```

### Uso do EnvService

O `EnvService` encapsula o `ConfigService` e fornece acesso tipado às variáveis:

```typescript
import { EnvService } from './infra/config/env/env.service';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(env: EnvService) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      secretOrKey: env.get('JWT_SECRET'), // Acesso tipado e validado
    });
  }
}
```

### Variáveis de Ambiente

Todas as variáveis suportadas estão documentadas no arquivo `.env.example`. As variáveis são categorizadas em:

- **ENV**: Variáveis de infraestrutura e segredos (variam por ambiente) - `.env`
- **CONFIG**: Comportamento da aplicação e flags de feature - `app.config.ts` (futuro)
- **CONST**: Regras de negócio imutáveis - `constants/business.ts`

#### Lista Completa de Variáveis

| Variável | Tipo | Obrigatória | Padrão | Descrição |
|----------|------|-------------|--------|-----------|
| `NODE_ENV` | `enum` | Não | `dev` | Ambiente: `dev`, `test`, `prod` |
| `PORT` | `number` | Não | `3000` | Porta do servidor HTTP |
| `DATABASE_URL` | `string` | Não | - | URL de conexão PostgreSQL |
| `JWT_SECRET` | `string` | Não | - | Chave secreta JWT (mínimo 32 caracteres) |
| `JWT_EXPIRES_IN` | `string` | Não | `1d` | Tempo de expiração do token (ex: `1d`, `2h`) |
| `LOG_LEVEL` | `enum` | Não | `info` | Nível de log: `fatal`, `error`, `warn`, `info`, `debug`, `trace` |
| `OTEL_EXPORTER_OTLP_ENDPOINT` | `string` | Não | - | Endpoint OTLP para OpenTelemetry |
| `SENTRY_DSN` | `string` | Não | - | DSN do Sentry para error tracking |
| `SENTRY_TRACES_SAMPLE_RATE` | `number` | Não | `1.0` | Taxa de amostragem de traces (0.0 a 1.0) |

#### Categorização de Variáveis

**ENV (Variáveis de Ambiente):**
Variáveis que mudam entre ambientes e contêm segredos. Devem estar no `.env` e nunca serem commitadas:

```bash
# .env (não commitado)
NODE_ENV=prod
PORT=3000
DATABASE_URL=postgresql://user:pass@host:5432/db
JWT_SECRET=super-secret-key-minimum-32-characters-long
SENTRY_DSN=https://key@sentry.io/project
```

**CONFIG (Configurações da Aplicação):**
Flags de feature e comportamento da aplicação. Futuramente em `app.config.ts`:

```typescript
// app.config.ts (futuro)
export const appConfig = {
  features: {
    enablePayment: true,
    enableNotifications: false,
  },
  limits: {
    maxUsersPerOrg: 100,
  },
};
```

**CONST (Constantes de Negócio):**
Regras de negócio imutáveis. Definidas em `src/infra/config/constants/business.ts`:

```typescript
// src/infra/config/constants/business.ts
export const BUSINESS_CONSTANTS = {
  MIN_PASSWORD_LENGTH: 8,
  MAX_LOGIN_ATTEMPTS: 5,
  SESSION_TIMEOUT_MS: 3600000, // 1 hora
} as const;
```

#### Como Adicionar Novas Variáveis

1. **Adicione ao schema Zod** (`src/infra/config/env/env.ts`):

```typescript
export const envSchema = z.object({
  // ... variáveis existentes
  NEW_VARIABLE: z.string().min(1).optional(),
  NEW_NUMBER: z.coerce.number().default(100),
});
```

2. **Adicione ao `.env.example`**:

```bash
# Nova variável
NEW_VARIABLE=default-value
NEW_NUMBER=100
```

3. **Use no código via `EnvService`**:

```typescript
import { EnvService } from './infra/config/env/env.service';

@Injectable()
export class MyService {
  constructor(private env: EnvService) {
    const value = this.env.get('NEW_VARIABLE');
  }
}
```

4. **Validação automática**: A aplicação validará a nova variável no startup. Se inválida, a aplicação não iniciará.

#### Validação com Zod

O schema Zod valida automaticamente todas as variáveis:

```typescript
export const envSchema = z.object({
  NODE_ENV: z.enum(['dev', 'test', 'prod']).default('dev'),
  PORT: z.coerce.number().default(3000), // Converte string para number
  DATABASE_URL: z.string().url().optional(), // Valida formato de URL
  JWT_SECRET: z.string().min(32).optional(), // Mínimo 32 caracteres
  LOG_LEVEL: z.enum(['fatal', 'error', 'warn', 'info', 'debug', 'trace'])
    .default('info')
    .optional(),
});
```

**Tipos de validação suportados:**
- `z.string()`: String
- `z.number()`: Number
- `z.coerce.number()`: Converte string para number
- `z.enum()`: Valores específicos
- `z.url()`: Formato de URL válido
- `z.min()`: Valor mínimo
- `z.max()`: Valor máximo
- `.default()`: Valor padrão
- `.optional()`: Variável opcional

#### Como Usar EnvService

O `EnvService` fornece acesso tipado às variáveis:

```typescript
import { EnvService } from './infra/config/env/env.service';

@Injectable()
export class MyService {
  constructor(private env: EnvService) {}

  someMethod() {
    // Acesso tipado - TypeScript sabe o tipo de cada variável
    const port = this.env.get('PORT'); // number
    const nodeEnv = this.env.get('NODE_ENV'); // 'dev' | 'test' | 'prod'
    const dbUrl = this.env.get('DATABASE_URL'); // string | undefined
    
    // TypeScript infere os tipos automaticamente
    if (nodeEnv === 'prod') {
      // TypeScript sabe que nodeEnv é 'prod' aqui
    }
  }
}
```

**Vantagens:**
- **Type Safety**: TypeScript infere tipos automaticamente
- **Autocomplete**: IDE sugere variáveis disponíveis
- **Validação**: Variáveis são validadas no startup
- **Fail-Fast**: Aplicação não inicia se variáveis inválidas

#### Exemplos de Configuração por Ambiente

**Desenvolvimento (`.env`):**

```bash
NODE_ENV=dev
PORT=3000
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/boilerplate
JWT_SECRET=dev-secret-key-minimum-32-characters-long-for-development
JWT_EXPIRES_IN=1d
LOG_LEVEL=debug
```

**Testes (`.env.test`):**

```bash
NODE_ENV=test
PORT=3001
DATABASE_URL=postgresql://test:test@localhost:5433/boilerplate_test
JWT_SECRET=test-secret-key-minimum-32-characters-long-for-testing
LOG_LEVEL=error
```

**Produção (variáveis de ambiente do servidor):**

```bash
NODE_ENV=prod
PORT=3000
DATABASE_URL=postgresql://user:pass@prod-db:5432/boilerplate_prod
JWT_SECRET=${JWT_SECRET_FROM_SECRET_MANAGER}
JWT_EXPIRES_IN=1h
LOG_LEVEL=info
OTEL_EXPORTER_OTLP_ENDPOINT=https://otel-collector.prod.com
SENTRY_DSN=https://key@sentry.io/project
SENTRY_TRACES_SAMPLE_RATE=0.1
```

**Docker Compose:**

```yaml
services:
  app:
    environment:
      - NODE_ENV=prod
      - PORT=3000
      - DATABASE_URL=postgresql://postgres:postgres@postgres:5432/boilerplate
      - JWT_SECRET=${JWT_SECRET}
      - LOG_LEVEL=info
```

#### Troubleshooting

**Problema**: Aplicação não inicia com erro de validação
- **Solução**: Verifique a mensagem de erro do Zod - ela indica qual variável está inválida
- **Solução**: Verifique se variáveis obrigatórias estão definidas

**Problema**: Variável não é reconhecida pelo TypeScript
- **Solução**: Adicione a variável ao schema Zod em `env.ts`
- **Solução**: Reinicie o servidor TypeScript (VS Code: `Cmd/Ctrl + Shift + P` > "TypeScript: Restart TS Server")

**Problema**: Variável opcional retorna `undefined`
- **Solução**: Use optional chaining ou valor padrão:
```typescript
const value = this.env.get('OPTIONAL_VAR') ?? 'default';
```

### Validação Automática

A validação ocorre automaticamente no bootstrap da aplicação através do `ConfigModule`:

```typescript
ConfigModule.forRoot({
  validate: (obj) => envSchema.parse(obj),
  isGlobal: true,
})
```

Se alguma variável obrigatória estiver ausente ou inválida, a aplicação falhará imediatamente com uma mensagem de erro descritiva do Zod, garantindo que problemas de configuração sejam detectados o mais cedo possível.

### Arquivo .env.example

O arquivo `.env.example` contém todas as variáveis de ambiente com valores de exemplo e comentários explicativos. Copie este arquivo para `.env` e ajuste conforme necessário:

```bash
cp .env.example .env
```

**Importante**: O arquivo `.env` está no `.gitignore` e nunca deve ser commitado. Use o `.env.example` como referência para documentar as variáveis necessárias.

---

## 📚 Comandos Disponíveis

### Desenvolvimento

```bash
# Iniciar em modo desenvolvimento (watch mode)
pnpm run start:dev

# Iniciar em modo debug
pnpm run start:debug

# Compilar o projeto
pnpm run build

# Iniciar em produção
pnpm run start:prod
```

### Testes

```bash
# Executar todos os testes
pnpm run test

# Executar testes em watch mode
pnpm run test:watch

# Executar testes com UI interativa
pnpm run test:ui

# Executar testes com cobertura
pnpm run test:cov

# Executar testes de integração
pnpm run test:integration
```

### Documentação

```bash
# Gerar arquivo OpenAPI (docs/openapi.json)
pnpm run docs:openapi

# Gerar collection Postman (postman/boilerplate.collection.json)
pnpm run docs:postman

# Sincronizar toda a documentação (OpenAPI + Postman)
pnpm run docs:sync
```

### SDK (Client Generator)

O boilerplate utiliza **Hey-API** (`@hey-api/openapi-ts`) com plugin **TanStack Query** para gerar automaticamente um SDK tipado com hooks React Query a partir do contrato OpenAPI.

#### Instalação das Dependências

As dependências necessárias já estão incluídas no `package.json`:

```json
{
  "devDependencies": {
    "@hey-api/client-axios": "^0.3.0",
    "@hey-api/openapi-ts": "^0.90.4",
    "@tanstack/react-query": "^5.0.0",
    "axios": "^1.7.0"
  }
}
```

Se precisar instalar manualmente:

```bash
pnpm add -D @hey-api/openapi-ts @hey-api/client-axios @tanstack/react-query
pnpm add axios
```

#### Geração do SDK

O SDK é gerado em três etapas:

```bash
# 1. Gerar/atualizar o OpenAPI (usado como fonte do SDK)
pnpm run sdk:spec

# 2. Gerar SDK via Hey-API (gera hooks React Query em sdk/generated/)
pnpm run sdk:gen

# 3. Gerar OpenAPI + SDK em um único comando (recomendado)
pnpm run sdk:all
```

**Fluxo recomendado:**
1. Desenvolva/modifique endpoints na API
2. Execute `pnpm run sdk:all` para sincronizar o SDK
3. O frontend terá acesso imediato aos novos endpoints tipados

#### Estrutura do SDK

```
sdk/
├── generated/          # Código auto-gerado (NÃO EDITAR)
│   ├── services.ts     # Chamadas de API (funções puras)
│   ├── queries.ts      # Hooks do TanStack Query
│   ├── types.ts        # Interfaces e Enums TypeScript
│   └── client.ts       # Cliente Axios base
├── client.ts           # Configuração do Axios com interceptors de erro
└── index.ts            # Exportação pública do SDK
```

**Importante**: Nunca edite arquivos em `sdk/generated/` - eles são sobrescritos a cada geração. Customizações devem ser feitas em `sdk/client.ts` ou `sdk/index.ts`.

#### Configuração do openapi-ts.config.ts

O arquivo `openapi-ts.config.ts` configura como o SDK é gerado:

```typescript
import { defineConfig } from '@hey-api/openapi-ts';

export default defineConfig({
  input: './docs/openapi.json',        // Fonte: arquivo OpenAPI
  output: './sdk/generated',           // Destino: pasta de geração
  client: 'axios',                     // Cliente HTTP: Axios
  plugins: [
    '@hey-api/client-axios',           // Plugin do Axios
    {
      name: '@hey-api/typescript',
      enums: 'javascript',              // Enums como JavaScript (não TypeScript)
    },
    {
      name: '@tanstack/react-query',    // Plugin para hooks React Query
    },
  ],
});
```

**Personalizações comuns:**
- Alterar `input` para usar OpenAPI de outra fonte (URL, etc.)
- Adicionar plugins para outros frameworks (Vue, Svelte, etc.)
- Configurar formatação de código gerado

#### Uso no Frontend

Após gerar o SDK com `pnpm run sdk:all`, o frontend pode consumir a API usando hooks React Query gerados automaticamente:

```typescript
import { useMutation, useQuery } from '@tanstack/react-query';
import { registerUserMutation, getUserQuery } from './sdk';

// Exemplo: Mutation (POST, PUT, DELETE)
export const RegisterContainer = () => {
  const { mutate, isPending, isError, error } = useMutation(
    registerUserMutation()
  );
  
  const handleRegister = (data: RegisterUserRequestDto) => {
    mutate(
      { body: data },
      {
        onSuccess: (response) => {
          console.log('Usuário criado:', response.data);
        },
        onError: (error) => {
          console.error('Erro ao criar usuário:', error.message);
        },
      }
    );
  };
  
  return (
    <button onClick={() => handleRegister(formData)} disabled={isPending}>
      {isPending ? 'Registrando...' : 'Registrar'}
    </button>
  );
};

// Exemplo: Query (GET)
export const UserProfile = ({ userId }: { userId: string }) => {
  const { data, isLoading, error } = useQuery(
    getUserQuery({ params: { id: userId } })
  );
  
  if (isLoading) return <div>Carregando...</div>;
  if (error) return <div>Erro: {error.message}</div>;
  
  return <div>Nome: {data?.data.name}</div>;
};
```

#### Tratamento Automático de Erros

O SDK inclui tratamento automático de erros do NestJS através de interceptors configurados em `sdk/client.ts`:

```typescript
// sdk/client.ts
client.interceptors.response.use(
  (response) => response,
  (error: AxiosError<NestJsErrorResponse>) => {
    if (error.response?.data) {
      const errorData = error.response.data;
      
      // Extrai mensagem de erro (suporta array de mensagens)
      if (errorData.message) {
        const message = Array.isArray(errorData.message)
          ? errorData.message.join(', ')
          : errorData.message;
        error.message = message;
      }
      
      // Extrai código de erro customizado
      if (errorData.code) {
        error.code = errorData.code;
      }
    }
    
    return Promise.reject(error);
  }
);
```

Isso garante que:
- Mensagens de validação do NestJS sejam extraídas corretamente
- Códigos de erro customizados sejam preservados
- Erros sejam formatados de forma consistente

#### Publicação do SDK

Para publicar o SDK como pacote npm/pnpm:

1. **Configurar package.json do SDK:**

```json
{
  "name": "@seu-org/api-sdk",
  "version": "1.0.0",
  "main": "index.ts",
  "types": "index.ts",
  "dependencies": {
    "@tanstack/react-query": "^5.0.0",
    "axios": "^1.7.0"
  },
  "peerDependencies": {
    "react": ">=18.0.0"
  }
}
```

2. **Gerar o SDK:**

```bash
pnpm run sdk:all
```

3. **Publicar no npm:**

```bash
cd sdk
pnpm publish --access public
```

4. **No frontend, instalar:**

```bash
pnpm add @seu-org/api-sdk
```

#### Atualização do SDK

Sempre que a API mudar:

1. **Desenvolva/modifique endpoints** na API
2. **Execute `pnpm run sdk:all`** para regenerar o SDK
3. **Teste no frontend** - os tipos TypeScript serão atualizados automaticamente
4. **Se publicado**, incremente a versão e publique novamente

**Workflow recomendado:**
```bash
# 1. Modificar API
# 2. Regenerar SDK
pnpm run sdk:all

# 3. Testar no frontend
cd ../frontend
pnpm install

# 4. Se publicado, atualizar versão e publicar
cd ../sdk
# Editar package.json: incrementar version
pnpm publish
```

#### Configuração do Cliente Axios

Para configurar a URL base ou headers globais, edite `sdk/client.ts`:

```typescript
import { client } from './generated/client';

// Configurar URL base
client.defaults.baseURL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';

// Adicionar headers globais
client.defaults.headers.common['X-Custom-Header'] = 'value';

// Configurar timeout
client.defaults.timeout = 10000;

export { client };
```

#### Benefícios

1. **Type Safety**: Tipos TypeScript gerados automaticamente a partir do OpenAPI
2. **DX Superior**: Autocomplete e validação em tempo de desenvolvimento
3. **Sincronização Automática**: SDK sempre sincronizado com a API
4. **Hooks Prontos**: React Query hooks gerados automaticamente
5. **Tratamento de Erros**: Interceptors configurados para erros do NestJS
6. **Zero Lock-in**: Pode trocar de gerador (Hey-API) sem impacto na API

### Linting e Formatação

```bash
# Verificar e corrigir linting e formatação
pnpm run check:biome

# Apenas linting
pnpm run lint:biome

# Apenas formatação
pnpm run format:biome
```

## 🏛 Clean Architecture

Este boilerplate implementa **Clean Architecture** com separação clara de responsabilidades:

### Camadas

1. **Domain Layer** (`domain/`)
   - Entidades de domínio puras (sem dependências de framework)
   - Interfaces de repositório (contratos)
   - Domain Exceptions
   - Value Objects

2. **Application Layer** (`application/`)
   - UseCases (casos de uso isolados)
   - DTOs internos
   - Mappers (conversão entre camadas)
   - Depende apenas do Domain

3. **Infrastructure Layer** (`infrastructure/`)
   - Implementações de repositórios (Prisma, TypeORM, etc.)
   - Adapters externos
   - Implementa contratos do Domain

4. **Presentation Layer** (`presentation/`)
   - Controllers REST
   - DTOs com validação (class-validator)
   - Swagger decorators desacoplados
   - Depende apenas do Application

### Regras de Dependência

- ✅ `domain` → Sem dependências externas
- ✅ `application` → Apenas `domain`
- ✅ `infrastructure` → `domain` + frameworks (ORM, etc.)
- ✅ `presentation` → `application` + frameworks (NestJS)
- ❌ `domain` e `application` **NUNCA** dependem de `infrastructure` ou `presentation`

### Persistence Ignorance

O Domain não conhece implementações de persistência. O repositório é uma interface abstrata, permitindo trocar de ORM/banco sem alterar a lógica de negócio.

### Padrões Utilizados

| Padrão | Propósito |
| --- | --- |
| Data Mapper | Separa o objeto de negócio (UserEntity) do esquema do banco (UserOrmEntity). |
| Repository Pattern | Centraliza a lógica de acesso a dados e desacopla o ORM. |
| Dependency Inversion | O Use Case depende de uma abstração (UserRepository), não de uma implementação. |

---

## 💾 Repository e Banco de Dados

O boilerplate implementa **Persistence Ignorance** através do Repository Pattern, garantindo que a lógica de negócio seja completamente desacoplada do ORM e banco de dados utilizado.

### Repository Pattern

O Repository Pattern abstrai a persistência de dados, permitindo que:
- A lógica de negócio não conheça detalhes de implementação (TypeORM, Prisma, etc.)
- Seja possível trocar de ORM/banco sem alterar código de negócio
- Testes unitários usem repositórios em memória
- Múltiplas implementações coexistam (ex: TypeORM para produção, in-memory para testes)

### Arquitetura

```
src/modules/users/
├── domain/
│   └── repositories/
│       └── user.repository.interface.ts  # Interface (contrato)
├── infrastructure/
│   └── repositories/
│       ├── typeorm-user.repository.ts   # Implementação TypeORM
│       └── in-memory-user.repository.ts  # Implementação para testes
└── application/
    └── use-cases/
        └── register-user.use-case.ts     # Usa apenas a interface
```

### Como Criar um Novo Repository

#### 1. Definir a Interface (Domain Layer)

Crie a interface no módulo de domínio:

```typescript
// src/modules/users/domain/repositories/user.repository.interface.ts
import { UserEntity } from '../entities/user.entity';

export abstract class IUserRepository {
  abstract create(user: UserEntity): Promise<void>;
  abstract findByEmail(email: string): Promise<UserEntity | null>;
  abstract findById(id: string): Promise<UserEntity | null>;
  abstract update(user: UserEntity): Promise<void>;
  abstract delete(id: string): Promise<void>;
}
```

**Regras:**
- Use `abstract class` ao invés de `interface` para permitir injeção de dependência no NestJS
- Métodos devem trabalhar com entidades de domínio (`UserEntity`), não com ORM entities
- Defina apenas operações necessárias para o domínio

#### 2. Implementar com TypeORM (Infrastructure Layer)

Crie a implementação usando TypeORM:

```typescript
// src/modules/users/infrastructure/repositories/typeorm-user.repository.ts
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UserEntity } from '../../domain/entities/user.entity';
import { IUserRepository } from '../../domain/repositories/user.repository.interface';
import { UserOrmEntity } from '../persistence/user.orm-entity';

@Injectable()
export class TypeOrmUserRepository implements IUserRepository {
  constructor(
    @InjectRepository(UserOrmEntity)
    private readonly users: Repository<UserOrmEntity>,
  ) {}

  async create(user: UserEntity): Promise<void> {
    const ormEntity = this.toOrmEntity(user);
    await this.users.save(ormEntity);
  }

  async findByEmail(email: string): Promise<UserEntity | null> {
    const normalizedEmail = email.toLowerCase().trim();
    const found = await this.users.findOne({
      where: { email: normalizedEmail },
    });
    
    if (!found) {
      return null;
    }
    
    return this.toDomainEntity(found);
  }

  async findById(id: string): Promise<UserEntity | null> {
    const found = await this.users.findOne({ where: { id } });
    
    if (!found) {
      return null;
    }
    
    return this.toDomainEntity(found);
  }

  async update(user: UserEntity): Promise<void> {
    const ormEntity = this.toOrmEntity(user);
    await this.users.update({ id: user.id }, ormEntity);
  }

  async delete(id: string): Promise<void> {
    await this.users.delete({ id });
  }

  private toOrmEntity(user: UserEntity): UserOrmEntity {
    return this.users.create({
      id: user.id,
      email: user.email,
      name: user.name,
      passwordHash: user.passwordHash,
      role: user.role,
    });
  }

  private toDomainEntity(orm: UserOrmEntity): UserEntity {
    return UserEntity.create({
      id: orm.id,
      email: orm.email,
      name: orm.name,
      passwordHash: orm.passwordHash,
      role: orm.role,
      createdAt: orm.createdAt,
    });
  }
}
```

**Pontos importantes:**
- Use **Data Mapper** para converter entre `UserEntity` (domínio) e `UserOrmEntity` (ORM)
- Métodos `toOrmEntity` e `toDomainEntity` fazem a conversão
- A lógica de negócio nunca vê `UserOrmEntity`

#### 3. Registrar no Módulo

Registre o repository no módulo do NestJS:

```typescript
// src/modules/users/users.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { IUserRepository } from './domain/repositories/user.repository.interface';
import { TypeOrmUserRepository } from './infrastructure/repositories/typeorm-user.repository';
import { UserOrmEntity } from './infrastructure/persistence/user.orm-entity';

@Module({
  imports: [TypeOrmModule.forFeature([UserOrmEntity])],
  providers: [
    {
      provide: IUserRepository,
      useClass: TypeOrmUserRepository,
    },
  ],
  exports: [IUserRepository],
})
export class UsersModule {}
```

#### 4. Usar no Use Case

O Use Case depende apenas da interface:

```typescript
// src/modules/users/application/use-cases/register-user.use-case.ts
import { Injectable } from '@nestjs/common';
import { IUserRepository } from '../../domain/repositories/user.repository.interface';
import { UserEntity } from '../../domain/entities/user.entity';

@Injectable()
export class RegisterUserUseCase {
  constructor(private readonly userRepository: IUserRepository) {}

  async execute(dto: RegisterUserDto): Promise<UserResponseDto> {
    // Usa apenas a interface - não conhece TypeORM
    const existingUser = await this.userRepository.findByEmail(dto.email);
    
    if (existingUser) {
      throw new EmailAlreadyExistsException();
    }

    const user = UserEntity.create(/* ... */);
    await this.userRepository.create(user);
    
    return this.toResponseDto(user);
  }
}
```

### Estrutura de Interfaces vs Implementações

**Interface (Domain):**
- Define o **contrato** que o repositório deve seguir
- Trabalha com **entidades de domínio** (`UserEntity`)
- Não conhece ORM ou banco de dados
- Pode ter múltiplas implementações

**Implementação (Infrastructure):**
- Implementa o contrato usando um ORM específico
- Converte entre entidades de domínio e ORM entities
- Pode ser trocada sem impactar o domínio

### Configuração do TypeORM

O TypeORM é configurado no `DatabaseModule`:

```typescript
// src/infra/persistence/typeorm/database.module.ts
@Module({})
export class DatabaseModule {
  static forRoot(): DynamicModule {
    const databaseUrl = process.env.DATABASE_URL;

    if (!databaseUrl) {
      return { module: DatabaseModule };
    }

    return {
      module: DatabaseModule,
      imports: [
        TypeOrmModule.forRootAsync({
          inject: [EnvService],
          useFactory: (env: EnvService) => {
            const dbUrl = env.get('DATABASE_URL');
            return {
              type: 'postgres',
              url: dbUrl,
              autoLoadEntities: true,  // Carrega entidades automaticamente
              synchronize: false,        // NUNCA true em produção
            };
          },
        }),
      ],
    };
  }
}
```

**Configurações importantes:**
- `autoLoadEntities: true`: Carrega automaticamente todas as entidades TypeORM
- `synchronize: false`: **NUNCA** use `true` em produção - use migrations

### Migrations

Migrations são scripts SQL versionados que alteram o schema do banco de dados.

#### Executar Migrations

```bash
# Executar todas as migrations pendentes
pnpm run db:migration:run

# Reverter a última migration
pnpm run db:migration:revert
```

#### Criar Nova Migration

1. **Crie o arquivo de migration manualmente:**

```typescript
// src/infra/persistence/typeorm/migrations/20260117000000-AddUserPhone.ts
import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddUserPhone20260117000000 implements MigrationInterface {
  name = 'AddUserPhone20260117000000';

  async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "users"
      ADD COLUMN "phone" varchar(20) NULL
    `);

    await queryRunner.query(`
      CREATE INDEX "idx_users_phone" ON "users" ("phone")
    `);
  }

  async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP INDEX "idx_users_phone"`);
    await queryRunner.query(`ALTER TABLE "users" DROP COLUMN "phone"`);
  }
}
```

2. **Convenções de nomenclatura:**
- Formato: `YYYYMMDDHHMMSS-Description.ts`
- Exemplo: `20260117000000-AddUserPhone.ts`
- Sempre implemente `up()` e `down()`

3. **Execute a migration:**

```bash
pnpm run db:migration:run
```

#### Estrutura de Migration

```typescript
export class MigrationName implements MigrationInterface {
  name = 'MigrationName'; // Nome único da migration

  async up(queryRunner: QueryRunner): Promise<void> {
    // Aplicar mudanças
  }

  async down(queryRunner: QueryRunner): Promise<void> {
    // Reverter mudanças (rollback)
  }
}
```

**Boas práticas:**
- Sempre implemente `down()` para permitir rollback
- Use transações quando possível
- Teste migrations em ambiente de desenvolvimento antes de produção
- Nunca edite migrations já executadas em produção

### Persistence Ignorance em Prática

O domínio não conhece detalhes de persistência:

**✅ Correto:**

```typescript
// Domain Layer
export abstract class IUserRepository {
  abstract findByEmail(email: string): Promise<UserEntity | null>;
}

// Application Layer
export class RegisterUserUseCase {
  constructor(private repo: IUserRepository) {} // Depende da interface
}
```

**❌ Incorreto:**

```typescript
// Application Layer
export class RegisterUserUseCase {
  constructor(
    private repo: Repository<UserOrmEntity> // ❌ Conhece TypeORM
  ) {}
}
```

### Exemplo Completo de Implementação

Veja o exemplo completo em:
- **Interface**: `src/modules/users/domain/repositories/user.repository.interface.ts`
- **Implementação TypeORM**: `src/modules/users/infrastructure/repositories/typeorm-user.repository.ts`
- **ORM Entity**: `src/modules/users/infrastructure/persistence/user.orm-entity.ts`
- **Use Case**: `src/modules/users/application/use-cases/register-user.use-case.ts`
- **Migration**: `src/infra/persistence/typeorm/migrations/20260116000000-CreateUsersTable.ts`

### Benefícios do Repository Pattern

1. **Desacoplamento**: Lógica de negócio independente do ORM
2. **Testabilidade**: Fácil criar repositórios em memória para testes
3. **Flexibilidade**: Trocar de ORM/banco sem alterar código de negócio
4. **Clean Architecture**: Respeita as regras de dependência
5. **Manutenibilidade**: Código mais organizado e fácil de entender

### Troubleshooting

**Problema**: Erro "Repository not found"
- **Solução**: Verifique se o repository está registrado no módulo com `provide: IUserRepository`
- **Solução**: Verifique se o módulo está importado no `AppModule`

**Problema**: Migration não executa
- **Solução**: Verifique se `DATABASE_URL` está configurada
- **Solução**: Verifique se a migration está na pasta correta
- **Solução**: Verifique se o nome da migration segue o padrão

**Problema**: Erro de tipo ao converter entre Entity e ORM Entity
- **Solução**: Verifique se os campos existem em ambas as entidades
- **Solução**: Use métodos `toOrmEntity` e `toDomainEntity` consistentemente

---

## 🧪 Pilar de Testes

O boilerplate implementa uma estratégia de testes focada em **isolamento**, **velocidade** e **legibilidade**, utilizando Vitest como framework principal e seguindo padrões como GWT (Given-When-Then) e Factory Pattern.

### Estrutura de Testes

Os testes são organizados próximos ao código (unitários) ou em pastas dedicadas (integração):

```
src/modules/users/
├── application/
│   └── use-cases/
│       ├── register-user.use-case.ts
│       └── register-user.use-case.spec.ts  # Teste Unitário
└── tests/
    ├── factories/
    │   └── user.factory.ts                  # Factory com Faker
    └── integration/
        └── register-user.integration-spec.ts # Teste de Integração
```

### Framework: Vitest

O projeto utiliza **Vitest** como framework de testes, oferecendo:

- **Performance superior**: Execução em threads paralelas, ideal para CIs rápidos
- **Compatibilidade ESM nativa**: Suporte completo a módulos ES6
- **SWC Integration**: Compilação ultra-rápida via `unplugin-swc`
- **UI Interativa**: Interface visual para debug e análise de testes

### Padrão GWT (Given-When-Then)

Todos os testes unitários seguem o padrão **GWT** para máxima legibilidade:

```typescript
describe('RegisterUserUseCase', () => {
  it('should register a new user when data is valid (GWT)', async () => {
    // GIVEN (Arrange)
    const registerDto = UserFactory.createRegisterDto();
    const mockRepository = { findByEmail: vi.fn().mockResolvedValue(null) };
    const useCase = new RegisterUserUseCase(mockRepository);

    // WHEN (Act)
    const result = await useCase.execute(registerDto);

    // THEN (Assert)
    expect(result.email).toBe(registerDto.email.toLowerCase().trim());
    expect(mockRepository.findByEmail).toHaveBeenCalledTimes(1);
  });
});
```

### Factory Pattern com Faker

O uso de **Factories** desacopla a criação de objetos de teste, evitando "ruído" nos testes:

```typescript
import { faker } from '@faker-js/faker';

export class UserFactory {
  static createEntity(overrides = {}): UserEntity {
    return UserEntity.create(
      faker.string.uuid(),
      faker.internet.email().toLowerCase(),
      faker.person.fullName(),
      faker.internet.password({ length: 12 }),
    );
  }

  static createRegisterDto(overrides = {}): RegisterUserDto {
    return new RegisterUserDto(
      overrides.email ?? faker.internet.email().toLowerCase(),
      overrides.name ?? faker.person.fullName(),
      overrides.password ?? faker.internet.password({ length: 12 }),
    );
  }
}
```

### Testes de Integração

Os testes de integração garantem que a persistência e as regras de banco funcionam corretamente, utilizando repositórios em memória ou SQLite in-memory:

```typescript
describe('User Integration (In-Memory Repository)', () => {
  let module: TestingModule;
  let userRepository: IUserRepository;

  beforeAll(async () => {
    module = await Test.createTestingModule({
      providers: [
        RegisterUserUseCase,
        { provide: IUserRepository, useClass: UserRepository },
      ],
    }).compile();

    userRepository = module.get<IUserRepository>(IUserRepository);
  });

  it('should persist user in repository', async () => {
    const registerDto = UserFactory.createRegisterDto();
    const result = await registerUserUseCase.execute(registerDto);

    const savedUser = await userRepository.findByEmail(registerDto.email);
    expect(savedUser).toBeDefined();
    expect(savedUser?.email).toBe(registerDto.email.toLowerCase().trim());
  });
});
```

### Princípios de Teste

1. **Isolamento**: Cada teste é independente e não depende de estado externo
2. **Velocidade**: Testes unitários executam em milissegundos
3. **Legibilidade**: Padrão GWT torna os testes auto-documentados
4. **Resiliência**: Testes de integração não dependem de serviços externos
5. **SDD (Spec-Driven)**: O teste define o comportamento antes da implementação

### Comandos de Teste

```bash
# Executar todos os testes
pnpm run test

# Modo watch (desenvolvimento)
pnpm run test:watch

# Interface visual interativa
pnpm run test:ui

# Cobertura de código
pnpm run test:cov

# Apenas testes de integração
pnpm run test:integration
```

---

## 🧪 Testes Manuais (Postman)

O boilerplate gera automaticamente uma **Postman Collection** a partir do contrato OpenAPI, permitindo testes manuais rápidos e versionados da API sem necessidade de escrever código.

### Geração da Collection

A collection Postman é gerada automaticamente a partir do arquivo OpenAPI:

```bash
# Gerar apenas a collection Postman
pnpm run docs:postman

# Ou sincronizar toda a documentação (OpenAPI + Postman)
pnpm run docs:sync
```

O comando gera o arquivo `postman/boilerplate.collection.json` com todas as rotas da API, incluindo:
- Descrições das requisições
- Estrutura de payloads
- Headers necessários
- Variáveis de ambiente configuráveis

### Importação no Postman

#### Postman Desktop

1. Abra o Postman Desktop
2. Clique em **Import** (canto superior esquerdo)
3. Selecione **File** ou **Upload Files**
4. Navegue até `postman/boilerplate.collection.json`
5. Clique em **Import**

#### Postman Web

1. Acesse [postman.com](https://www.postman.com)
2. Clique em **Import** (canto superior esquerdo)
3. Selecione **File** ou cole o conteúdo do JSON
4. Navegue até `postman/boilerplate.collection.json`
5. Clique em **Import**

### Configuração de Variáveis de Ambiente

A collection utiliza variáveis de ambiente para facilitar testes em diferentes ambientes (dev, staging, prod).

#### Criar Environment no Postman

1. Clique no ícone de **engrenagem** (⚙️) no canto superior direito
2. Selecione **Add** para criar um novo environment
3. Configure as variáveis:

| Variável | Valor | Descrição |
|---------|-------|-----------|
| `baseUrl` | `http://localhost:3000` | URL base da API |
| `token` | (deixar vazio inicialmente) | Token JWT para autenticação |

#### Usar Environment nas Requisições

1. Selecione o environment criado no dropdown superior direito
2. Todas as requisições usarão automaticamente `{{baseUrl}}` nas URLs
3. Para autenticação, configure o token após fazer login:

```json
{
  "Authorization": "Bearer {{token}}"
}
```

### Executando Requisições

#### Requisição Individual

1. Abra a collection no Postman
2. Navegue até a requisição desejada (ex: `users > Registrar novo usuário`)
3. Preencha os campos do body se necessário
4. Clique em **Send**

#### Executar Collection Completa

1. Clique com botão direito na collection
2. Selecione **Run collection**
3. Configure as iterações e delays se necessário
4. Clique em **Run boilerplate**

### Estrutura da Collection

A collection é organizada por módulos da aplicação:

```
boilerplate
├── users
│   ├── Registrar novo usuário
│   ├── Buscar usuário por ID
│   └── Listar usuários
├── auth
│   ├── Login
│   └── Refresh Token
└── ...
```

Cada requisição inclui:
- **Description**: Explicação do endpoint
- **Method**: GET, POST, PUT, DELETE, etc.
- **URL**: Com variáveis de ambiente (`{{baseUrl}}/users`)
- **Headers**: Content-Type, Accept, etc.
- **Body**: Exemplo de payload (quando aplicável)

### Exemplos Práticos

#### Testar Registro de Usuário

1. Abra `users > Registrar novo usuário`
2. O body já vem com um template:
```json
{
  "email": "<string>",
  "password": "<string>",
  "name": "<string>"
}
```
3. Substitua pelos valores reais:
```json
{
  "email": "user@example.com",
  "password": "senhaSegura123",
  "name": "João Silva"
}
```
4. Clique em **Send**
5. Verifique a resposta (status 201) e copie o token se necessário

#### Testar Autenticação

1. Após registrar um usuário, abra `auth > Login`
2. Preencha o body com as credenciais:
```json
{
  "email": "user@example.com",
  "password": "senhaSegura123"
}
```
3. Clique em **Send**
4. Copie o `accessToken` da resposta
5. Vá em **Environments** e atualize a variável `token` com o valor copiado
6. Agora todas as requisições autenticadas usarão esse token automaticamente

### Atualização da Collection

Sempre que a API for modificada:

1. Execute `pnpm run docs:sync` para regenerar OpenAPI e Postman
2. No Postman, clique com botão direito na collection
3. Selecione **Edit**
4. Clique em **Import** e selecione o arquivo atualizado
5. Confirme a substituição

**Dica**: Mantenha a collection versionada no Git para que toda a equipe tenha acesso às mesmas requisições.

### Troubleshooting

**Problema**: Variáveis `{{baseUrl}}` não são substituídas
- **Solução**: Verifique se um environment está selecionado no dropdown superior direito

**Problema**: Erro 401 Unauthorized
- **Solução**: Verifique se o token está configurado na variável `token` do environment

**Problema**: Collection não atualiza após mudanças na API
- **Solução**: Execute `pnpm run docs:sync` e reimporte a collection no Postman

---

## 📊 Observabilidade Estruturada

O boilerplate implementa um sistema completo de observabilidade estruturada, garantindo que logs sejam tratáveis por máquinas (JSON) e que ações críticas sejam rastreáveis através de Correlation ID e auditoria automática.

### Arquitetura

O sistema de observabilidade é composto por:

1. **Logger Service (Singleton)**: Wrapper do Pino implementando `LoggerService` do NestJS
2. **Correlation ID Middleware**: Gera e propaga identificador único por request
3. **Logging Interceptor**: Captura performance e detalhes de requisições
4. **Audit Interceptor**: Registra automaticamente ações críticas (POST, PATCH, PUT, DELETE)

### Estrutura

```
src/
└── infrastructure/
    └── logger/
        ├── logger.module.ts       # Módulo global singleton
        ├── logger.service.ts      # Wrapper do Pino
        └── logger.config.ts      # Configuração de sinks (dev/prod)
└── common/
    ├── interceptors/
    │   ├── logging.interceptor.ts # Log de performance/request
    │   └── audit.interceptor.ts   # Log de auditoria
    └── middleware/
        └── correlation-id.middleware.ts # Correlation ID
```

### Logger Service

O `MyLogger` é um wrapper do Pino que implementa a interface `LoggerService` do NestJS, permitindo trocar a engine de logging sem impacto na aplicação:

```typescript
import { Injectable } from '@nestjs/common';
import { MyLogger } from './infrastructure/logger';

@Injectable()
export class UserService {
  constructor(private readonly logger: MyLogger) {}

  async createUser(data: CreateUserDto) {
    this.logger.log('Creating user', { email: data.email });
    // ...
  }
}
```

### Correlation ID

Cada requisição recebe automaticamente um Correlation ID único (UUID v4), que é:
- Gerado automaticamente se não fornecido via header `X-Correlation-ID`
- Adicionado ao header de resposta
- Incluído em todos os logs para rastreabilidade

**Uso no cliente:**
```bash
curl -H "X-Correlation-ID: meu-id-customizado" http://localhost:3000/users
```

### Logging Interceptor

Captura automaticamente informações de performance e requisições:

```json
{
  "level": "INFO",
  "time": "2024-01-15T10:30:00.000Z",
  "correlationId": "550e8400-e29b-41d4-a716-446655440000",
  "method": "POST",
  "url": "/users",
  "statusCode": 201,
  "duration": "45ms",
  "ip": "127.0.0.1",
  "msg": "Request completed: POST /users"
}
```

### Audit Interceptor

Registra automaticamente ações críticas com metadados completos:

```json
{
  "level": "INFO",
  "time": "2024-01-15T10:30:00.000Z",
  "correlationId": "550e8400-e29b-41d4-a716-446655440000",
  "userId": "user-123",
  "userEmail": "user@example.com",
  "action": "register",
  "method": "POST",
  "url": "/users",
  "ip": "127.0.0.1",
  "userAgent": "Mozilla/5.0...",
  "payload": {
    "email": "user@example.com",
    "name": "John Doe",
    "password": "[REDACTED]"
  },
  "timestamp": "2024-01-15T10:30:00.000Z",
  "msg": "Audit: POST /users"
}
```

**Aplicação no Controller:**
```typescript
import { UseInterceptors } from '@nestjs/common';
import { AuditInterceptor } from '../../../../common/interceptors';

@Controller('users')
@UseInterceptors(AuditInterceptor)
export class UserController {
  // Todas as rotas mutáveis serão auditadas automaticamente
}
```

### Configuração

#### Variáveis de Ambiente

```bash
# Nível de log (fatal, error, warn, info, debug, trace)
LOG_LEVEL=info

# Ambiente (dev, test, prod)
NODE_ENV=dev
```

#### Sinks (Destinos de Log)

**Desenvolvimento:**
- Usa `pino-pretty` para output legível e colorido no console

**Produção:**
- Usa `pino.destination(1)` (stdout) para coleta via:
  - **AWS**: CloudWatch Logs
  - **GCP**: Cloud Logging
  - **ELK Stack**: Logstash/Filebeat

**Exemplo de configuração para CloudWatch:**
```bash
# O log JSON no stdout é coletado automaticamente pelo CloudWatch Agent
LOG_LEVEL=info NODE_ENV=prod
```

### Sanitização Automática

O Audit Interceptor sanitiza automaticamente campos sensíveis nos logs:
- `password`
- `passwordHash`
- `token`
- `secret`

Campos sensíveis são substituídos por `[REDACTED]` nos logs de auditoria.

### Auditoria e Logs - Definições de Uso

#### Quando Usar Audit Interceptor

O `AuditInterceptor` deve ser aplicado em controllers que executam ações críticas que precisam ser rastreáveis:

- **Criação de recursos** (POST)
- **Modificação de recursos** (PUT, PATCH)
- **Exclusão de recursos** (DELETE)
- **Ações que alteram estado do sistema**

**Não aplicar em:**
- Endpoints de leitura (GET) - use apenas `LoggingInterceptor`
- Endpoints públicos sem autenticação (a menos que necessário para compliance)

#### Aplicação no Controller

O interceptor pode ser aplicado de três formas:

**1. Em um Controller específico:**

```typescript
import { Controller, UseInterceptors } from '@nestjs/common';
import { AuditInterceptor } from '../../../../common/interceptors';

@Controller('users')
@UseInterceptors(AuditInterceptor)
export class UserController {
  // Todas as rotas mutáveis serão auditadas automaticamente
  @Post()
  async register(@Body() dto: RegisterUserDto) {
    // Esta ação será auditada automaticamente
  }
}
```

**2. Em uma rota específica:**

```typescript
import { Controller, Post, UseInterceptors } from '@nestjs/common';
import { AuditInterceptor } from '../../../../common/interceptors';

@Controller('users')
export class UserController {
  @Post()
  @UseInterceptors(AuditInterceptor)
  async register(@Body() dto: RegisterUserDto) {
    // Apenas esta rota será auditada
  }

  @Get()
  async list() {
    // Esta rota NÃO será auditada
  }
}
```

**3. Globalmente (não recomendado):**

```typescript
// app.module.ts
import { APP_INTERCEPTOR } from '@nestjs/core';
import { AuditInterceptor } from './common/interceptors';

@Module({
  providers: [
    {
      provide: APP_INTERCEPTOR,
      useClass: AuditInterceptor,
    },
  ],
})
export class AppModule {}
```

**Recomendação**: Use a opção 1 ou 2 para ter controle granular sobre quais endpoints são auditados.

#### Campos Auditados Automaticamente

O `AuditInterceptor` captura automaticamente os seguintes campos:

| Campo | Descrição | Fonte |
|-------|-----------|-------|
| `correlationId` | ID único da requisição | Header `X-Correlation-ID` ou gerado |
| `userId` | ID do usuário autenticado | `request.user.id` |
| `userEmail` | Email do usuário autenticado | `request.user.email` |
| `action` | Nome do handler executado | `context.getHandler().name` |
| `method` | Método HTTP | `request.method` |
| `url` | URL da requisição | `request.url` |
| `ip` | IP do cliente | `request.ip` |
| `userAgent` | User-Agent do cliente | Header `User-Agent` |
| `payload` | Body da requisição (sanitizado) | `request.body` |
| `timestamp` | Timestamp ISO 8601 | Gerado automaticamente |

#### Estrutura dos Logs de Auditoria

Exemplo de log de auditoria gerado:

```json
{
  "level": "INFO",
  "time": "2024-01-15T10:30:00.000Z",
  "correlationId": "550e8400-e29b-41d4-a716-446655440000",
  "userId": "user-123",
  "userEmail": "user@example.com",
  "action": "register",
  "method": "POST",
  "url": "/users",
  "ip": "127.0.0.1",
  "userAgent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
  "payload": {
    "email": "newuser@example.com",
    "name": "John Doe",
    "password": "[REDACTED]"
  },
  "timestamp": "2024-01-15T10:30:00.000Z",
  "msg": "Audit: POST /users"
}
```

#### Consultar Logs em Produção

**AWS CloudWatch:**

```bash
# Filtrar logs de auditoria
aws logs filter-log-events \
  --log-group-name /aws/ecs/nestjs-boilerplate \
  --filter-pattern "Audit:"

# Filtrar por correlationId
aws logs filter-log-events \
  --log-group-name /aws/ecs/nestjs-boilerplate \
  --filter-pattern "550e8400-e29b-41d4-a716-446655440000"
```

**GCP Cloud Logging:**

```bash
# Filtrar logs de auditoria
gcloud logging read "jsonPayload.msg=~'Audit:'" --limit 50

# Filtrar por userId
gcloud logging read "jsonPayload.userId='user-123'" --limit 50
```

**ELK Stack (Kibana):**

1. Acesse Kibana
2. Vá em **Discover**
3. Use a query: `msg: "Audit:"`
4. Filtre por campos específicos: `correlationId`, `userId`, `action`, etc.

#### Configuração de Sinks (Destinos de Log)

**Desenvolvimento:**
- Usa `pino-pretty` para output legível e colorido no console
- Logs formatados para leitura humana

**Produção:**
- Usa `pino.destination(1)` (stdout) para coleta via:
  - **AWS CloudWatch**: CloudWatch Agent coleta logs do stdout automaticamente
  - **GCP Cloud Logging**: Stackdriver coleta logs do stdout automaticamente
  - **ELK Stack**: Filebeat/Logstash coleta logs do stdout

**Exemplo de configuração para CloudWatch:**

```bash
# .env
LOG_LEVEL=info
NODE_ENV=prod
```

O CloudWatch Agent (instalado no EC2/ECS) coleta automaticamente os logs JSON do stdout e os envia para CloudWatch Logs.

**Exemplo de configuração para GCP:**

```bash
# .env
LOG_LEVEL=info
NODE_ENV=prod
```

O Stackdriver Agent coleta automaticamente os logs JSON do stdout.

**Exemplo de configuração para ELK:**

```yaml
# filebeat.yml
filebeat.inputs:
  - type: container
    paths:
      - '/var/log/containers/*.log'
    json.keys_under_root: true
    json.add_error_key: true

output.logstash:
  hosts: ["logstash:5044"]
```

#### Boas Práticas

1. **Aplique apenas onde necessário**: Não audite endpoints de leitura (GET) - use apenas `LoggingInterceptor`
2. **Mantenha logs estruturados**: Sempre use JSON para facilitar parsing
3. **Sanitize dados sensíveis**: O interceptor já faz isso automaticamente, mas verifique campos customizados
4. **Use Correlation ID**: Sempre propague o Correlation ID em chamadas externas
5. **Configure retenção**: Configure políticas de retenção de logs conforme compliance (ex: 7 anos para dados financeiros)
6. **Monitore volume**: Monitore o volume de logs de auditoria para evitar custos excessivos

#### Troubleshooting

**Problema**: Logs de auditoria não aparecem
- **Solução**: Verifique se o `AuditInterceptor` está aplicado no controller/rota
- **Solução**: Verifique se o método HTTP é mutável (POST, PUT, PATCH, DELETE)

**Problema**: Campos sensíveis não são sanitizados
- **Solução**: Verifique se o campo está na lista `sensitiveFields` do interceptor
- **Solução**: Adicione campos customizados à lista se necessário

**Problema**: `userId` aparece como "anonymous"
- **Solução**: Verifique se a autenticação está funcionando e `request.user` está populado
- **Solução**: Verifique se o guard de autenticação está aplicado antes do interceptor

### Benefícios

1. **Rastreabilidade**: Correlation ID permite rastrear requisições em sistemas distribuídos
2. **Performance**: Pino é assíncrono e de alta performance (baixa latência de I/O)
3. **Auditoria**: Ações críticas são registradas automaticamente com metadados completos
4. **Machine-Readable**: Logs em JSON facilitam parsing e análise automatizada
5. **Extensibilidade**: Wrapper permite trocar Pino por Winston sem impacto na aplicação
6. **Compliance**: Logs de auditoria atendem requisitos de compliance (LGPD, SOX, etc.)

---

## 📊 Monitoramento e APM

O boilerplate implementa um sistema completo de monitoramento através de **OpenTelemetry** para traces distribuídos e **Sentry** para error tracking, garantindo observabilidade completa da aplicação em produção.

### Arquitetura

O sistema de monitoramento é composto por:

1. **OpenTelemetry SDK**: Auto-instrumentação de bibliotecas (HTTP, TypeORM, etc.)
2. **OtelInterceptor**: Traces customizados para Use Cases com métricas de performance
3. **SentryFilter**: Captura automática de erros 5xx com contexto completo
4. **SentryService**: Wrapper para logs manuais e contexto de usuário

### Estrutura

```
src/infra/monitoring/
├── opentelemetry/
│   ├── sdk.ts                # Configuração do NodeSDK
│   ├── otel.interceptor.ts   # Interceptor para Use Cases
│   └── index.ts
├── sentry/
│   ├── sentry.filter.ts      # Exception Filter global
│   ├── sentry.service.ts     # Wrapper para logs manuais
│   └── index.ts
├── monitoring.module.ts      # Módulo NestJS
└── index.ts
```

### OpenTelemetry (Traces)

O OpenTelemetry SDK é inicializado **antes** do NestJS para instrumentar automaticamente bibliotecas como TypeORM, HTTP, etc.

#### Auto-instrumentação

O SDK rastreia automaticamente:
- Requisições HTTP (entrada e saída)
- Queries de banco de dados (TypeORM)
- Operações assíncronas
- Chamadas de sistema

#### Traces Customizados para Use Cases

O `OtelInterceptor` cria spans customizados para cada Use Case executado:

```typescript
// Automaticamente aplicado em todos os Use Cases
@Injectable()
export class RegisterUserUseCase implements UseCase<RegisterUserDto, UserResponseDto> {
  async execute(input: RegisterUserDto): Promise<UserResponseDto> {
    // Span criado automaticamente: use-case.RegisterUserUseCase
    // Métricas capturadas:
    // - use-case.name
    // - use-case.duration_ms
    // - use-case.error (se houver)
  }
}
```

**Métricas capturadas:**
- Nome do Use Case
- Tempo de execução (ms)
- Erros (mensagem, tipo, stack trace)
- Status do span (OK ou ERROR)

#### Configuração

O OpenTelemetry é configurado através de variáveis de ambiente:

```bash
# Endpoint OTLP (Jaeger, Honeycomb, Datadog, etc.)
OTEL_EXPORTER_OTLP_ENDPOINT=https://your-otel-endpoint.com
```

**Exportadores suportados:**
- **Jaeger**: `http://jaeger:4317` (gRPC) ou `http://jaeger:4318` (HTTP)
- **Honeycomb**: `https://api.honeycomb.io` (com header `x-honeycomb-team`)
- **Datadog**: `https://trace-intake.datadoghq.com` (com API key)
- **New Relic**: `https://otlp.nr-data.net` (com API key)
- **Qualquer coletor OTLP**: Qualquer endpoint que aceite OTLP/gRPC

Para trocar de exportador, basta alterar a variável de ambiente - **zero lock-in**.

#### Configuração por Provedor

**Jaeger (Local/Docker):**

```bash
# docker-compose.yml
services:
  jaeger:
    image: jaegertracing/all-in-one:latest
    ports:
      - "16686:16686"  # UI
      - "4317:4317"    # OTLP gRPC
      - "4318:4318"    # OTLP HTTP

# .env
OTEL_EXPORTER_OTLP_ENDPOINT=http://localhost:4317
```

Acesse a UI em `http://localhost:16686`.

**Honeycomb:**

```bash
# .env
OTEL_EXPORTER_OTLP_ENDPOINT=https://api.honeycomb.io
OTEL_EXPORTER_OTLP_HEADERS=x-honeycomb-team=your-api-key
```

**Datadog:**

```bash
# .env
OTEL_EXPORTER_OTLP_ENDPOINT=https://trace-intake.datadoghq.com
OTEL_EXPORTER_OTLP_HEADERS=dd-api-key=your-api-key
```

**New Relic:**

```bash
# .env
OTEL_EXPORTER_OTLP_ENDPOINT=https://otlp.nr-data.net
OTEL_EXPORTER_OTLP_HEADERS=api-key=your-api-key
```

#### Visualizar Traces

**Jaeger UI:**
1. Acesse `http://localhost:16686`
2. Selecione o serviço `nestjs-boilerplate`
3. Clique em **Find Traces**
4. Visualize a árvore de spans

**Honeycomb:**
1. Acesse [ui.honeycomb.io](https://ui.honeycomb.io)
2. Selecione o dataset
3. Use queries para filtrar traces

**Datadog:**
1. Acesse [app.datadoghq.com](https://app.datadoghq.com)
2. Vá em **APM > Traces**
3. Filtre por serviço `nestjs-boilerplate`

### Sentry (Error Tracking)

O Sentry captura automaticamente erros não tratados e envia contexto completo para análise.

#### Captura Automática

O `SentryFilter` substitui o `HttpExceptionFilter` e captura apenas erros 5xx:

```typescript
// Erros 5xx são automaticamente enviados ao Sentry
if (status >= 500) {
  Sentry.captureException(exception, {
    tags: {
      statusCode: status,
      path: request.url,
      method: request.method,
    },
  });
}
```

**Erros capturados:**
- Exceções não tratadas (500)
- HttpExceptions com status >= 500
- Erros genéricos com stack trace completo

**Erros ignorados:**
- Erros 4xx (client errors) - não são enviados para evitar ruído

#### SentryService (Logs Manuais)

Para capturar erros ou mensagens manualmente:

```typescript
import { SentryService } from './infra/monitoring';

@Injectable()
export class PaymentService {
  constructor(private readonly sentry: SentryService) {}

  async processPayment(data: PaymentData) {
    try {
      // lógica de pagamento
    } catch (error) {
      this.sentry.captureException(error, {
        paymentId: data.id,
        amount: data.amount,
      });
      throw error;
    }
  }

  logImportantEvent(message: string) {
    this.sentry.captureMessage(message, 'warning');
  }

  setUserContext(userId: string, email: string) {
    this.sentry.setUser({ id: userId, email });
  }
}
```

**Métodos disponíveis:**
- `captureException(exception: Error, context?: Record<string, unknown>)`: Captura exceções com contexto
- `captureMessage(message: string, level: 'info' | 'warning' | 'error')`: Captura mensagens customizadas
- `setUser(user: { id: string; email?: string })`: Define contexto do usuário

#### Exemplo Completo de Uso do SentryService

```typescript
import { Injectable } from '@nestjs/common';
import { SentryService } from './infra/monitoring';

@Injectable()
export class PaymentService {
  constructor(private readonly sentry: SentryService) {}

  async processPayment(paymentId: string, amount: number) {
    // Definir contexto do usuário
    this.sentry.setUser({
      id: paymentId,
      email: 'user@example.com',
    });

    try {
      // Lógica de pagamento
      const result = await this.executePayment(paymentId, amount);
      
      // Log de evento importante
      this.sentry.captureMessage(
        `Payment processed successfully: ${paymentId}`,
        'info'
      );
      
      return result;
    } catch (error) {
      // Capturar exceção com contexto
      this.sentry.captureException(error as Error, {
        paymentId,
        amount,
        timestamp: new Date().toISOString(),
      });
      
      throw error;
    }
  }

  async validatePayment(paymentId: string) {
    try {
      // Validação
    } catch (error) {
      // Capturar apenas como warning (não é erro crítico)
      this.sentry.captureMessage(
        `Payment validation failed: ${paymentId}`,
        'warning'
      );
    }
  }
}
```

#### Configuração

O Sentry é configurado através de variáveis de ambiente:

```bash
# DSN do Sentry (obtido em https://sentry.io/settings/projects/)
SENTRY_DSN=https://your-sentry-dsn@sentry.io/project-id

# Taxa de amostragem de traces (0.0 a 1.0)
# 1.0 = 100% dos traces, 0.1 = 10% dos traces
SENTRY_TRACES_SAMPLE_RATE=1.0
```

#### Como Obter o DSN do Sentry

1. Acesse [sentry.io](https://sentry.io) e faça login
2. Crie um novo projeto ou selecione um existente
3. Vá em **Settings > Projects > [Seu Projeto] > Client Keys (DSN)**
4. Copie o DSN e configure no `.env`

#### Configuração de Sample Rates

A taxa de amostragem controla quantos traces são enviados ao Sentry:

- **1.0 (100%)**: Todos os traces são enviados (recomendado para desenvolvimento)
- **0.1 (10%)**: Apenas 10% dos traces são enviados (recomendado para produção com alto volume)
- **0.0 (0%)**: Nenhum trace é enviado (apenas erros são capturados)

**Recomendações:**
- **Desenvolvimento**: `1.0` para debug completo
- **Staging**: `0.5` para balancear visibilidade e custo
- **Produção**: `0.1` a `0.2` dependendo do volume de requisições

#### Configuração Avançada

Para configurações avançadas, edite `src/main.ts`:

```typescript
Sentry.init({
  dsn: sentryDsn,
  tracesSampleRate: env.get('SENTRY_TRACES_SAMPLE_RATE') ?? 1.0,
  environment: env.get('NODE_ENV'),
  release: process.env.npm_package_version,
  beforeSend(event, hint) {
    // Filtrar eventos antes de enviar
    if (event.exception) {
      const error = hint.originalException;
      // Ignorar erros específicos
      if (error instanceof SomeCustomError) {
        return null;
      }
    }
    return event;
  },
});
```

### Integração no main.ts

O OpenTelemetry é inicializado **antes** de qualquer import do NestJS para garantir instrumentação completa:

```typescript
// Inicialização do OpenTelemetry ANTES do NestJS
import { otelSDK } from './infra/monitoring/opentelemetry/sdk';

if (process.env.OTEL_EXPORTER_OTLP_ENDPOINT) {
  otelSDK.start();
}

// Agora importa o NestJS
import { NestFactory } from '@nestjs/core';
// ...
```

### OtelInterceptor Global

O interceptor é registrado globalmente no `AppModule`:

```typescript
@Module({
  providers: [
    {
      provide: APP_INTERCEPTOR,
      useClass: OtelInterceptor,
    },
  ],
})
export class AppModule {}
```

Todos os Use Cases são automaticamente rastreados sem necessidade de decorators adicionais.

### Shutdown Gracioso

O OpenTelemetry SDK implementa shutdown gracioso no `SIGTERM`:

```typescript
process.on('SIGTERM', () => {
  otelSDK
    .shutdown()
    .then(() => console.log('Tracing terminated'))
    .catch((error) => console.log('Error terminating tracing', error))
    .finally(() => process.exit(0));
});
```

Isso garante que todos os spans pendentes sejam enviados antes do encerramento da aplicação.

### Benefícios

1. **Observabilidade Completa**: Traces distribuídos permitem rastrear requisições através de múltiplos serviços
2. **Performance**: Métricas de tempo de execução de Use Cases para identificar gargalos
3. **Error Tracking**: Captura automática de erros com contexto completo (stack trace, tags, usuário)
4. **Zero Lock-in**: OpenTelemetry permite trocar de exportador sem alterar código
5. **Auto-instrumentação**: Rastreamento automático de bibliotecas sem código adicional
6. **Produção-Ready**: Configuração otimizada para ambientes de produção com batch processing

### Exemplo de Trace

Um trace completo de uma requisição pode incluir:

```
HTTP Request (POST /users)
  └── Use Case (RegisterUserUseCase) - 45ms
      ├── Database Query (findByEmail) - 12ms
      └── Database Query (create) - 28ms
```

Todos os spans são automaticamente correlacionados e enviados para o coletor configurado.

---

## 🎯 Template de Desenvolvimento de Features

Para garantir que todas as novas features sigam os **10 Pilares Arquiteturais** e mantenham a consistência do boilerplate, foi criado um template completo e estruturado de desenvolvimento.

### O Template

O template está disponível em [`docs/feature-development-template.md`](docs/feature-development-template.md) e cobre:

1. **Levantamento de Requisitos**: Contexto, requisitos funcionais/não-funcionais, regras de negócio
2. **Arquitetura e Estrutura**: Organização seguindo Clean Architecture
3. **Implementação por Camada**: Guias detalhados para Domain, Application, Infrastructure e Presentation
4. **Testes**: Padrão GWT, Factory Pattern com Faker, testes de integração
5. **Documentação**: Swagger desacoplado, README do módulo, arquivos .http
6. **Segurança**: Autenticação, autorização, sanitização
7. **Observabilidade**: Logging estruturado, Audit Interceptor, Correlation ID
8. **Monitoramento e APM**: OpenTelemetry, Sentry
9. **Configurações Tipadas**: Variáveis de ambiente, constantes de negócio
10. **Persistence Ignorance**: Repository Pattern, Data Mapper
11. **Client Generator**: Geração de SDK com Hey-API
12. **Style Guide**: TypeScript estrito, SOLID, qualidade de código
13. **Checklist Final**: Validação completa antes de finalizar

### Como Usar

1. Copie o template de `docs/feature-development-template.md`
2. Preencha todas as seções com os detalhes da sua feature
3. Siga a implementação camada por camada conforme o template
4. Valide com o checklist final
5. Execute os comandos de validação

### Exemplo de Referência

Para ver um exemplo completo de implementação seguindo o template, consulte:
- Módulo de referência: `src/modules/users/`
- Documentação: `src/modules/users/README.md`
- Testes: `src/modules/users/tests/`

---

## 📝 Style Guide

Este projeto segue rigorosamente padrões de código de alta qualidade, focando em **correção**, **clareza** e **manutenibilidade**. Todas as regras são aplicadas automaticamente via Biome e validadas em CI/CD.

### Formatação

* **Linha máxima:** 80 caracteres
* **Indentação:** 2 espaços (não tabs)
* **Aspas:** Simples (`'`) para strings
* **Trailing commas:** Sempre habilitadas
* **Line ending:** LF (Unix)

### TypeScript

#### Tipagem Estrita

**Nunca use `any` ou `unknown`.** Sempre forneça tipos corretos e específicos.

**Incorreto:**
```typescript
function handleData(data: any): any {
  return data.reduce((acc: any, val: any) => acc + val, 0);
}
```

**Correto:**
```typescript
function sumValues<T extends number[]>(values: T): number {
  return values.reduce((acc, val) => acc + val, 0);
}
```

#### Generics e Utilitários TypeScript

Use generics quando a flexibilidade for necessária. Aproveite utilitários nativos do TypeScript:

```typescript
type UserUpdate = Partial<Pick<User, 'name' | 'email'>>;
type ReadonlyConfig = Readonly<Config>;
type UserMap = Record<string, User>;
```

#### Anotações de Tipo

Não force tipos em casos triviais onde TypeScript pode inferir com segurança:

**Incorreto:**
```typescript
const name: string = 'John';
const count: number = 10;
```

**Correto:**
```typescript
const name = 'John';
const count = 10;
```

Anote explicitamente apenas quando melhora legibilidade, contratos de API ou segurança.

### Boas Práticas

#### SOLID e Arquitetura

* **S**ingle Responsibility: Cada classe/função tem uma única responsabilidade
* **O**pen/Closed: Aberto para extensão, fechado para modificação
* **L**iskov Substitution: Subtipos devem ser substituíveis por seus tipos base
* **I**nterface Segregation: Interfaces específicas ao invés de genéricas
* **D**ependency Inversion: Dependa de abstrações, não de implementações

#### Composição sobre Herança

**Incorreto:**
```typescript
class User extends BaseEntity {
  // ...
}
```

**Correto:**
```typescript
class User {
  constructor(private readonly entity: BaseEntity) {}
}
```

#### Imutabilidade e Funções Puras

Prefira funções puras e dados imutáveis:

```typescript
function calculateTotal(items: ReadonlyArray<Item>): number {
  return items.reduce((sum, item) => sum + item.price, 0);
}
```

### Magic Numbers

Proibição total de números mágicos. Use sempre constantes nomeadas:

**Incorreto:**
```typescript
if (user.age < 18) {
  throw new Error('Invalid age');
}
```

**Correto:**
```typescript
const MINIMUM_AGE = 18;

if (user.age < MINIMUM_AGE) {
  throw new Error('Invalid age');
}
```

### Comentários

Não adicione comentários inline explicando comportamento óbvio. Prefira nomes claros e auto-explicativos.

**Incorreto:**
```typescript
// sum the values
function sum(a: number, b: number): number {
  return a + b; // return the sum
}
```

**Correto:**
```typescript
function sum(a: number, b: number): number {
  return a + b;
}
```

Inclua comentários apenas para explicar racional de design ou decisões arquiteturais complexas.

### Linting e Formatação

O projeto utiliza [Biome](https://biomejs.dev/) para garantir consistência automática.

#### Comandos Disponíveis

```bash
# Verificar linting e formatação
pnpm run check:biome

# Apenas linting
pnpm run lint:biome

# Apenas formatação
pnpm run format:biome
```

#### Regras Principais

* `noMagicNumbers`: Erro para números mágicos
* `noExplicitAny`: Erro para uso de `any`
* `noUnusedVariables`: Erro para variáveis não utilizadas
* `useConst`: Erro para variáveis que deveriam ser `const`
* `useTemplate`: Erro para concatenação de strings ao invés de template literals

### Exemplos Completos

**Incorreto:**
```typescript
class UserService {
  // get user by id
  async getUser(id: any): Promise<any> {
    const user = await this.repo.findOne(id);
    if (user.age < 18) {
      return null;
    }
    return user;
  }
}
```

**Correto:**
```typescript
const MINIMUM_AGE = 18;

class UserService {
  async getUserById(id: string): Promise<User | null> {
    const user = await this.repository.findById(id);
    
    if (!user || user.age < MINIMUM_AGE) {
      return null;
    }
    
    return user;
  }
}
```

---

> "Qualidade não é um ato, é um hábito." — Este boilerplate é o reflexo desse princípio.
