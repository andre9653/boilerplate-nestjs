# Template de Prompt para Desenvolvimento de Features

Este template garante que todas as novas features sigam os **10 Pilares Arquiteturais** do boilerplate, mantendo consistência, qualidade e aderência aos padrões estabelecidos.

---

## Como Usar

Copie o template abaixo e preencha todas as seções com os detalhes da feature que deseja desenvolver. O template é estruturado para garantir cobertura completa de todos os pilares.

---

## Template de Prompt

```markdown
# Desenvolvimento de Feature: [NOME_DA_FEATURE]

## 1. Levantamento de Requisitos

### Contexto e Objetivo
[Descreva o problema que esta feature resolve e o valor de negócio que ela entrega]

### Requisitos Funcionais
- [RF1] [Descrição clara e específica]
- [RF2] [Descrição clara e específica]
- [RF3] [Descrição clara e específica]

### Requisitos Não-Funcionais
- [RNF1] Performance: [requisitos de latência/throughput]
- [RNF2] Segurança: [requisitos de autenticação/autorização]
- [RNF3] Escalabilidade: [requisitos de volume/usuários]

### Regras de Negócio
- [RN1] [Regra específica com validações]
- [RN2] [Regra específica com validações]
- [RN3] [Regra específica com validações]

### Restrições Técnicas
- [RT1] [Limitação técnica ou dependência]
- [RT2] [Limitação técnica ou dependência]

### Entidades e Relacionamentos
- **Entidade Principal:** [Nome]
  - Propriedades: [lista de propriedades com tipos]
  - Validações: [regras de validação específicas]
  - Relacionamentos: [outras entidades relacionadas]

### Endpoints da API
- **POST** `/[resource]` - [Descrição]
  - Request Body: [estrutura esperada]
  - Response 201: [estrutura de sucesso]
  - Response 400: [erros de validação]
  - Response 401/403: [erros de autenticação/autorização]
  - Response 409: [conflitos, se aplicável]
  - Response 500: [erros internos]

- **GET** `/[resource]` - [Descrição]
  - Query Params: [parâmetros opcionais]
  - Response 200: [estrutura de sucesso]
  - Response 404: [recurso não encontrado]

- **PATCH/PUT** `/[resource]/:id` - [Descrição]
  - Path Params: [parâmetros da URL]
  - Request Body: [estrutura esperada]
  - Response 200: [estrutura de sucesso]
  - Response 404: [recurso não encontrado]

- **DELETE** `/[resource]/:id` - [Descrição]
  - Path Params: [parâmetros da URL]
  - Response 204: [sucesso sem conteúdo]
  - Response 404: [recurso não encontrado]

---

## 2. Arquitetura e Estrutura

### Módulo
**Nome do Módulo:** `[module-name]`

**Localização:** `src/modules/[module-name]/`

### Estrutura de Pastas (Clean Architecture)

   ```text
src/modules/[module-name]/
├── domain/                          # Camada de Domínio
│   ├── entities/                    # Entidades de domínio puras
│   │   └── [entity-name].entity.ts
│   ├── repositories/                # Interfaces de repositório
│   │   └── [entity-name].repository.interface.ts
│   ├── exceptions/                  # Domain Exceptions
│   │   └── [exception-name].exception.ts
│   └── index.ts
├── application/                     # Camada de Aplicação
│   ├── dto/                         # DTOs internos
│   │   ├── [action]-[entity].dto.ts
│   │   └── [entity]-response.dto.ts
│   ├── mappers/                     # Mapeadores entre camadas
│   │   └── [entity].mapper.ts
│   ├── use-cases/                   # Casos de uso
│   │   ├── [action]-[entity].use-case.ts
│   │   └── [action]-[entity].use-case.spec.ts
│   └── index.ts
├── infrastructure/                  # Camada de Infraestrutura
│   ├── persistence/                 # ORM Entities
│   │   └── [entity-name].orm-entity.ts
│   ├── repositories/                # Implementações de repositório
│   │   └── typeorm-[entity-name].repository.ts
│   └── index.ts
├── presentation/                    # Camada de Apresentação
│   ├── controllers/                 # Controllers REST
│   │   ├── [entity].controller.ts
│   │   └── [entity].controller.doc.ts
│   ├── dto/                         # DTOs de entrada/saída da API
│   │   ├── [action]-[entity]-request.dto.ts
│   │   └── [action]-[entity]-response.dto.ts
│   └── index.ts
├── tests/                           # Testes
│   ├── factories/                   # Factories com Faker
│   │   └── [entity].factory.ts
│   └── integration/                 # Testes de integração
│       └── [action]-[entity].integration-spec.ts
├── [module-name].module.ts          # Módulo NestJS
├── index.ts                         # Exportações públicas
└── README.md                        # Documentação do módulo
   ```

### Dependências entre Camadas
- ✅ `domain` → Sem dependências externas
- ✅ `application` → Apenas `domain`
- ✅ `infrastructure` → `domain` + frameworks (ORM)
- ✅ `presentation` → `application` + frameworks (NestJS)
- ❌ `domain` e `application` **NUNCA** dependem de `infrastructure` ou `presentation`

---

## 3. Implementação por Camada

### 3.1 Domain Layer

#### Entidade de Domínio
**Arquivo:** `domain/entities/[entity-name].entity.ts`

**Responsabilidades:**
- Validar invariantes de negócio
- Normalizar dados (lowercase, trim, etc.)
- Garantir integridade através de construtores privados e factory methods
- **NUNCA** ter dependências de frameworks ou ORM

**Exemplo de estrutura:**
```typescript
export class [EntityName]Entity {
  private constructor(
    private readonly id: string,
    private readonly [property]: [Type],
    // ... outras propriedades
  ) {}

  static create([params]): [EntityName]Entity {
    // Validações de negócio
    // Normalizações
    // Retorna nova instância
  }

  // Getters públicos para acesso imutável
  get id(): string { return this.id; }
  // ... outros getters
}
```

#### Domain Exceptions
**Arquivo:** `domain/exceptions/[exception-name].exception.ts`

**Padrão:**
- Estender `DomainException` de `src/core/domain/exceptions/domain.exception.ts`
- Código de erro específico e descritivo
- Mensagem clara para o usuário

#### Repository Interface
**Arquivo:** `domain/repositories/[entity-name].repository.interface.ts`

**Contrato:**
- Métodos abstratos de persistência
- Tipos de retorno usando entidades de domínio
- **NUNCA** expor tipos de ORM ou infraestrutura

---

### 3.2 Application Layer

#### Use Cases
**Arquivo:** `application/use-cases/[action]-[entity].use-case.ts`

**Responsabilidades:**
- Implementar interface `UseCase<Input, Output>` de `src/core/use-cases/use-case.interface.ts`
- Orquestrar regras de negócio
- Coordenar com repositórios via interface (não implementação)
- Mapear entre DTOs e entidades de domínio
- Lançar Domain Exceptions quando apropriado

**Padrão:**
```typescript
@Injectable()
export class [Action][Entity]UseCase implements UseCase<[Input]Dto, [Output]Dto> {
  constructor(
    private readonly [entity]Repository: I[Entity]Repository,
  ) {}

  async execute(input: [Input]Dto): Promise<[Output]Dto> {
    // 1. Validações de negócio
    // 2. Verificações no repositório
    // 3. Criação/modificação de entidade
    // 4. Persistência
    // 5. Mapeamento para DTO de resposta
  }
}
```

#### DTOs Internos
**Arquivo:** `application/dto/[action]-[entity].dto.ts`

**Características:**
- Classes simples com propriedades tipadas
- Sem decorators de validação (validação na camada de apresentação)
- Foco em transferência de dados entre camadas

#### Mappers
**Arquivo:** `application/mappers/[entity].mapper.ts`

**Responsabilidades:**
- Converter entre entidades de domínio e DTOs
- Converter entre DTOs de aplicação e apresentação
- Manter lógica de conversão isolada e testável

---

### 3.3 Infrastructure Layer

#### ORM Entity
**Arquivo:** `infrastructure/persistence/[entity-name].orm-entity.ts`

**Características:**
- Decorators do TypeORM/Prisma
- Propriedades mapeadas para colunas do banco
- **Separada** da entidade de domínio (Persistence Ignorance)

#### Repository Implementation
**Arquivo:** `infrastructure/repositories/typeorm-[entity-name].repository.ts`

**Responsabilidades:**
- Implementar interface do repositório de domínio
- Converter entre ORM Entity e Domain Entity
- Usar Data Mapper pattern para desacoplamento

**Padrão:**
```typescript
@Injectable()
export class TypeOrm[Entity]Repository implements I[Entity]Repository {
  constructor(
    @InjectRepository([Entity]OrmEntity)
    private readonly repository: Repository<[Entity]OrmEntity>,
  ) {}

  async create(entity: [Entity]Entity): Promise<void> {
    const ormEntity = this.toOrmEntity(entity);
    await this.repository.save(ormEntity);
  }

  private toOrmEntity(domain: [Entity]Entity): [Entity]OrmEntity {
    // Conversão de Domain Entity para ORM Entity
  }

  private toDomainEntity(orm: [Entity]OrmEntity): [Entity]Entity {
    // Conversão de ORM Entity para Domain Entity
  }
}
```

---

### 3.4 Presentation Layer

#### Controller
**Arquivo:** `presentation/controllers/[entity].controller.ts`

**Responsabilidades:**
- Definir rotas HTTP
- Validar DTOs de entrada (class-validator)
- Chamar Use Cases
- Retornar DTOs de resposta
- Aplicar interceptors (AuditInterceptor para ações mutáveis)

**Padrão:**
```typescript
@Controller('[resource]')
@ApiUsersTag() // Swagger tag desacoplada
export class [Entity]Controller {
  constructor(
    private readonly [action][Entity]UseCase: [Action][Entity]UseCase,
  ) {}

  @Post()
  @Api[Action][Entity]() // Decorator Swagger desacoplado
  @UseInterceptors(AuditInterceptor) // Para ações mutáveis
  async [action](@Body() dto: [Action][Entity]RequestDto): Promise<[Action][Entity]ResponseDto> {
    // Mapear DTO de apresentação para DTO de aplicação
    // Chamar Use Case
    // Mapear resposta e retornar
  }
}
```

#### Swagger Documentation (Desacoplada)
**Arquivo:** `presentation/controllers/[entity].controller.doc.ts`

**Responsabilidades:**
- Definir decorators compostos do Swagger
- Documentar request body, responses, status codes
- Usar tipos padronizados (`HttpErrorResponseDto` para erros)
- Usar `HttpStatus` enum (nunca magic numbers)

**Padrão:**
```typescript
export function Api[Action][Entity]() {
  return applyDecorators(
    ApiOperation({
      summary: '[Descrição curta]',
      description: '[Descrição detalhada]',
    }),
    ApiBody({ type: [Action][Entity]RequestDto }),
    ApiResponse({
      status: HttpStatus.CREATED,
      description: '[Descrição]',
      type: [Action][Entity]ResponseDto,
    }),
    ApiResponse({
      status: HttpStatus.BAD_REQUEST,
      description: '[Descrição]',
      type: HttpErrorResponseDto,
    }),
    // ... outros status codes
  );
}
```

#### DTOs de Apresentação
**Arquivo:** `presentation/dto/[action]-[entity]-request.dto.ts` e `response.dto.ts`

**Características:**
- Decorators `class-validator` para validação
- Decorators `@ApiProperty` do Swagger para documentação
- Tipos explícitos e específicos (nunca `any` ou `unknown`)

---

## 4. Testes (Pilar 3)

### 4.1 Testes Unitários (Use Cases)

**Arquivo:** `application/use-cases/[action]-[entity].use-case.spec.ts`

**Padrão GWT (Given-When-Then):**
```typescript
describe('[Action][Entity]UseCase', () => {
  it('should [comportamento esperado] when [condição] (GWT)', async () => {
    // GIVEN (Arrange)
    const dto = [Entity]Factory.create[Action]Dto();
    const mockRepository = {
      [method]: vi.fn().mockResolvedValue([value]),
    };
    const useCase = new [Action][Entity]UseCase(mockRepository);

    // WHEN (Act)
    const result = await useCase.execute(dto);

    // THEN (Assert)
    expect(result.[property]).toBe([expected]);
    expect(mockRepository.[method]).toHaveBeenCalledTimes(1);
  });
});
```

**Cenários obrigatórios:**
- ✅ Caso de sucesso
- ✅ Validações de negócio (ex: email duplicado)
- ✅ Tratamento de erros do repositório
- ✅ Edge cases (valores nulos, vazios, limites)

### 4.2 Factory Pattern com Faker

**Arquivo:** `tests/factories/[entity].factory.ts`

**Padrão:**
```typescript
import { faker } from '@faker-js/faker';

export class [Entity]Factory {
  static createEntity(overrides: Partial<[Entity]Entity> = {}): [Entity]Entity {
    const defaults = {
      id: faker.string.uuid(),
      [property]: faker.[type].[method](),
      // ... outros campos
    };
    return [Entity]Entity.create({ ...defaults, ...overrides });
  }

  static create[Action]Dto(overrides: Partial<[Action][Entity]Dto> = {}): [Action][Entity]Dto {
    return new [Action][Entity]Dto(
      overrides.[property] ?? faker.[type].[method](),
      // ... outros campos
    );
  }
}
```

### 4.3 Testes de Integração

**Arquivo:** `tests/integration/[action]-[entity].integration-spec.ts`

**Características:**
- Usar SQLite in-memory ou repositório em memória
- Testar fluxo completo: Controller → Use Case → Repository → Persistência
- Validar regras de banco de dados (constraints, índices)
- Garantir isolamento (cada teste limpa o estado)

**Padrão:**
```typescript
describe('[Entity] Integration', () => {
  let module: TestingModule;
  let repository: I[Entity]Repository;
  let useCase: [Action][Entity]UseCase;

  beforeAll(async () => {
    module = await Test.createTestingModule({
      providers: [
        [Action][Entity]UseCase,
        { provide: I[Entity]Repository, useClass: TypeOrm[Entity]Repository },
      ],
    }).compile();

    repository = module.get<I[Entity]Repository>(I[Entity]Repository);
    useCase = module.get<[Action][Entity]UseCase>([Action][Entity]UseCase);
  });

  it('should persist [entity] in repository', async () => {
    const dto = [Entity]Factory.create[Action]Dto();
    const result = await useCase.execute(dto);

    const saved = await repository.findById(result.id);
    expect(saved).toBeDefined();
    expect(saved?.[property]).toBe(dto.[property]);
  });
});
```

---

## 5. Documentação (Pilar 2)

### 5.1 Documentação Swagger

**Arquivo:** `presentation/controllers/[entity].controller.doc.ts`

**Checklist:**
- ✅ `@ApiOperation` com summary e description detalhada
- ✅ `@ApiBody` explícito para request
- ✅ `@ApiResponse` para todos os status codes possíveis
- ✅ Uso de `HttpStatus` enum (nunca números mágicos)
- ✅ Tipos padronizados (`HttpErrorResponseDto` para erros)
- ✅ Desacoplado da controller (arquivo separado)

### 5.2 Documentação Markdown do Módulo

**Arquivo:** `src/modules/[module-name]/README.md`

**Estrutura obrigatória:**
```markdown
# Módulo de [Nome]

## Domínio
[Descrição do subdomínio e responsabilidades]

## Fluxos Principais
### 1. [Nome do Fluxo]
**Endpoint:** `[METHOD] /[path]`
**Fluxo:**
1. [Passo 1]
2. [Passo 2]
...

## Regras de Ouro
### Validação de [Campo]
- [Regra 1]
- [Regra 2]

## Glossário
### [EntityName]Entity
[Descrição da entidade e responsabilidades]

### [Action][Entity]UseCase
[Descrição do caso de uso]

### I[Entity]Repository
[Descrição da interface e métodos]

## Estrutura do Módulo
[Diagrama ou descrição da estrutura]

## Documentação da API
[Referência aos arquivos de documentação Swagger]
```

### 5.3 Testes Manuais (DX) - Arquivos .http

**Arquivo:** `src/modules/[module-name]/tests/http/[entity].http`

**Padrão:**
```http
### [Descrição da requisição]
POST http://localhost:3000/[resource]
Content-Type: application/json
X-Correlation-ID: {{$uuid}}

{
  "[property]": "[value]"
}

### [Outra requisição]
GET http://localhost:3000/[resource]/{{id}}
X-Correlation-ID: {{$uuid}}
```

**Checklist:**
- ✅ Todas as rotas documentadas
- ✅ Exemplos de request body válidos
- ✅ Headers necessários (Content-Type, Authorization, etc.)
- ✅ Correlation ID para rastreabilidade
- ✅ Variáveis do REST Client para reutilização

---

## 6. Segurança (Pilar 5)

### 6.1 Autenticação e Autorização

**Checklist:**
- ✅ Rotas protegidas com `@UseGuards(JwtAuthGuard)`
- ✅ Controle de acesso com `@Roles()` decorator quando necessário
- ✅ Tipagem forte de Request com `@CurrentUser()` decorator
- ✅ Validação de permissões no Use Case quando aplicável

**Exemplo:**
```typescript
@Post()
@UseGuards(JwtAuthGuard)
@Roles(UserRole.ADMIN)
@Api[Action][Entity]()
async [action](
  @Body() dto: [Action][Entity]RequestDto,
  @CurrentUser() user: UserPayload,
): Promise<[Action][Entity]ResponseDto> {
  // Implementação
}
```

### 6.2 Sanitização de Dados

**Checklist:**
- ✅ Normalização de inputs (lowercase, trim)
- ✅ Validação rigorosa com class-validator
- ✅ Sanitização de campos sensíveis nos logs (AuditInterceptor)

---

## 7. Observabilidade (Pilar 7)

### 7.1 Logging Estruturado

**Checklist:**
- ✅ Uso de `MyLogger` (wrapper do Pino) em Use Cases
- ✅ Logs com contexto relevante (correlationId automático)
- ✅ Níveis apropriados (log, warn, error)

**Exemplo:**
```typescript
async execute(input: [Input]Dto): Promise<[Output]Dto> {
  this.logger.log('Starting [action]', { [property]: input.[property] });
  // ... lógica
  this.logger.log('[Action] completed', { id: result.id });
}
```

### 7.2 Audit Interceptor

**Checklist:**
- ✅ Aplicar `@UseInterceptors(AuditInterceptor)` em controllers com ações mutáveis (POST, PATCH, PUT, DELETE)
- ✅ Campos sensíveis são automaticamente sanitizados ([REDACTED])

**Exemplo:**
```typescript
@Controller('[resource]')
@UseInterceptors(AuditInterceptor)
export class [Entity]Controller {
  // Todas as rotas mutáveis serão auditadas automaticamente
}
```

### 7.3 Correlation ID

**Checklist:**
- ✅ Correlation ID é gerado automaticamente pelo middleware
- ✅ Incluído em todos os logs automaticamente
- ✅ Retornado no header de resposta

---

## 8. Monitoramento e APM (Pilar 8)

### 8.1 OpenTelemetry Traces

**Checklist:**
- ✅ Use Cases são automaticamente rastreados pelo `OtelInterceptor`
- ✅ Métricas capturadas: nome, duração, erros
- ✅ Zero configuração adicional necessária (interceptor global)

### 8.2 Sentry Error Tracking

**Checklist:**
- ✅ Erros 5xx são automaticamente capturados pelo `SentryFilter`
- ✅ Para erros manuais, usar `SentryService` quando necessário

**Exemplo:**
```typescript
try {
  // lógica
} catch (error) {
  this.sentry.captureException(error, { context: 'additional data' });
  throw error;
}
```

---

## 9. Configurações Tipadas (Pilar 9)

### 9.1 Variáveis de Ambiente

**Checklist:**
- ✅ Se a feature requer novas variáveis de ambiente:
  - Adicionar ao schema Zod em `src/infra/config/env/env.ts`
  - Documentar no `.env.example`
  - Usar `EnvService` para acesso tipado

**Exemplo:**
```typescript
// env.ts
export const envSchema = z.object({
  // ... existentes
  NEW_FEATURE_API_KEY: z.string().min(1),
});

// Uso
constructor(private readonly env: EnvService) {
  const apiKey = env.get('NEW_FEATURE_API_KEY');
}
```

### 9.2 Constantes de Negócio

**Checklist:**
- ✅ Valores imutáveis de negócio em `src/infra/config/constants/business.ts`
- ✅ Nunca usar magic numbers no código

---

## 10. Persistence Ignorance (Pilar 10)

### 10.1 Repository Pattern

**Checklist:**
- ✅ Domain define apenas interface do repositório
- ✅ Infrastructure implementa a interface
- ✅ Use Cases dependem apenas da interface (não da implementação)
- ✅ Data Mapper pattern para conversão entre Domain Entity e ORM Entity

### 10.2 Desacoplamento

**Checklist:**
- ✅ Domain Entity **NUNCA** tem decorators de ORM
- ✅ ORM Entity é separada da Domain Entity
- ✅ Conversão explícita nos métodos do repositório

---

## 11. Client Generator (Pilar 6)

### 11.1 Geração de SDK

**Checklist:**
- ✅ Após implementação, executar `pnpm run docs:openapi` para gerar OpenAPI
- ✅ Executar `pnpm run sdk:all` para gerar SDK com hooks React Query
- ✅ Verificar que tipos estão corretos em `sdk/generated/types.ts`

---

## 12. Style Guide e Qualidade

### 12.1 TypeScript

**Checklist:**
- ✅ **NUNCA** usar `any` ou `unknown`
- ✅ Tipos explícitos apenas quando necessário (TypeScript infere quando seguro)
- ✅ Uso de generics quando flexibilidade é necessária
- ✅ Utilitários TypeScript (`Partial`, `Pick`, `Record`, `Readonly`)

### 12.2 SOLID e Arquitetura

**Checklist:**
- ✅ Single Responsibility: cada classe/função tem uma responsabilidade
- ✅ Dependency Inversion: dependências via interfaces
- ✅ Open/Closed: extensível sem modificar código existente
- ✅ Composição sobre herança

### 12.3 Magic Numbers

**Checklist:**
- ✅ **NUNCA** usar números mágicos
- ✅ Sempre usar constantes nomeadas

### 12.4 Comentários

**Checklist:**
- ✅ **NÃO** adicionar comentários inline explicando código óbvio
- ✅ Código auto-explicativo com nomes claros
- ✅ Comentários apenas para decisões arquiteturais complexas

---

## 13. Checklist Final de Implementação

### Antes de Finalizar

- [ ] **Domain Layer:**
  - [ ] Entidade de domínio criada com factory method
  - [ ] Domain Exceptions criadas
  - [ ] Interface de repositório definida

- [ ] **Application Layer:**
  - [ ] Use Case implementado com interface `UseCase`
  - [ ] DTOs internos criados
  - [ ] Mappers implementados
  - [ ] Testes unitários com padrão GWT

- [ ] **Infrastructure Layer:**
  - [ ] ORM Entity criada (separada da Domain Entity)
  - [ ] Repository implementado com Data Mapper
  - [ ] Registrado no módulo NestJS

- [ ] **Presentation Layer:**
  - [ ] Controller criado
  - [ ] DTOs de apresentação com validação (class-validator)
  - [ ] Swagger documentation desacoplada (arquivo .doc.ts)
  - [ ] Interceptors aplicados (AuditInterceptor para mutações)

- [ ] **Testes:**
  - [ ] Factory com Faker criada
  - [ ] Testes unitários do Use Case (GWT)
  - [ ] Testes de integração
  - [ ] Arquivos .http para testes manuais

- [ ] **Documentação:**
  - [ ] README.md do módulo criado
  - [ ] Swagger documentado completamente
  - [ ] Arquivos .http versionados

- [ ] **Segurança:**
  - [ ] Guards aplicados quando necessário
  - [ ] Roles verificados
  - [ ] Tipagem forte de Request

- [ ] **Observabilidade:**
  - [ ] Logs estruturados no Use Case
  - [ ] Audit Interceptor aplicado

- [ ] **Configuração:**
  - [ ] Variáveis de ambiente adicionadas ao schema Zod (se necessário)
  - [ ] Constantes de negócio em `business.ts` (se necessário)

- [ ] **Qualidade:**
  - [ ] Sem uso de `any` ou `unknown`
  - [ ] Sem magic numbers
  - [ ] Sem comentários desnecessários
  - [ ] Código segue SOLID

- [ ] **SDK:**
  - [ ] OpenAPI gerado (`pnpm run docs:openapi`)
  - [ ] SDK gerado (`pnpm run sdk:all`)

---

## 14. Comandos de Validação

Após implementação, execute:

```shell
# Testes
pnpm run test
pnpm run test:integration

# Linting (não corrigir automaticamente)
pnpm run lint:biome

# Documentação
pnpm run docs:sync

# SDK
pnpm run sdk:all
```

---

## Exemplo de Uso Completo

Para ver um exemplo completo de implementação seguindo este template, consulte:
- Módulo de referência: `src/modules/users/`
- Documentação: `src/modules/users/README.md`
- Testes: `src/modules/users/tests/`

---

## Notas Finais

Este template garante que todas as features sigam os **10 Pilares Arquiteturais** do boilerplate:

1. ✅ **Levantamento de Requisitos** - Seção 1
2. ✅ **Documentação Robusta** - Seção 5
3. ✅ **Suíte de Testes Resiliente** - Seção 4
4. ✅ **Testes Manuais (DX)** - Seção 5.3
5. ✅ **Segurança (Secure-by-Design)** - Seção 6
6. ✅ **Client Generator** - Seção 11
7. ✅ **Observabilidade Estruturada** - Seção 7
8. ✅ **Monitoramento e APM** - Seção 8
9. ✅ **Configurações Tipadas** - Seção 9
10. ✅ **Persistence Ignorance** - Seção 10

**Mantenha este template atualizado conforme o boilerplate evolui!**
