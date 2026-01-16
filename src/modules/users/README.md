# Módulo de Usuários

## Domínio

O módulo de **Users** é responsável pelo subdomínio de **Identidade e Gestão de Usuários**. Ele gerencia o ciclo de vida dos usuários do sistema, incluindo registro, validação e persistência de dados de autenticação.

Este módulo implementa os princípios de Clean Architecture, separando claramente as responsabilidades entre camadas de domínio, aplicação, infraestrutura e apresentação.

## Fluxos Principais

### 1. Registro de Usuário

**Endpoint:** `POST /users`

**Fluxo:**
1. Cliente envia dados de registro (email, nome, senha)
2. Sistema valida formato e regras de negócio
3. Sistema verifica se o e-mail já está cadastrado
4. Sistema normaliza o e-mail para lowercase
5. Sistema gera ID único (UUID) para o usuário
6. Sistema persiste o usuário no repositório
7. Sistema retorna dados do usuário criado (sem senha)

**Próximos passos planejados:**
- Confirmação de e-mail via token
- Hash de senha com bcrypt
- Login e autenticação JWT

## Regras de Ouro

### Validação de E-mail

- **Unicidade:** O e-mail deve ser único no sistema
- **Normalização:** O e-mail é automaticamente convertido para lowercase e removidos espaços (`email.toLowerCase().trim()`)
- **Formato:** Deve seguir o padrão RFC válido (`/^[^\s@]+@[^\s@]+\.[^\s@]+$/`)

### Validação de Senha

- **Tamanho mínimo:** 8 caracteres
- **Validação:** Obrigatória e deve ser uma string não vazia

### Validação de Nome

- **Obrigatoriedade:** Nome é obrigatório
- **Normalização:** Espaços em branco são removidos das extremidades (`name.trim()`)

### Validação de ID

- **Geração:** ID é gerado automaticamente via UUID v4
- **Obrigatoriedade:** ID não pode ser vazio ou apenas espaços

### Tratamento de Erros

- **400 BAD_REQUEST:** Dados inválidos (validação de formato)
- **409 CONFLICT:** E-mail já cadastrado
- **Domain Exceptions:** Todas as regras de negócio lançam `DomainException` com códigos específicos
- **Formato de Erro:** Todas as respostas de erro seguem o padrão `HttpErrorResponseDto` com `statusCode`, `message`, `code` (opcional) e `timestamp`

## Glossário

### UserEntity

Entidade de domínio que representa um usuário no sistema. Responsável por:
- Validar invariantes de negócio
- Normalizar dados (e-mail, nome)
- Garantir integridade dos dados através de construtores privados e factory methods

**Métodos principais:**
- `UserEntity.create()`: Factory method que valida e cria uma nova instância

### RegisterUserUseCase

Caso de uso da camada de aplicação responsável por orquestrar o fluxo de registro:
- Validação de existência de e-mail
- Geração de ID
- Mapeamento entre DTOs de aplicação e entidades de domínio
- Coordenação com o repositório

### IUserRepository

Interface do repositório que define o contrato de persistência:
- `create(user: UserEntity): Promise<void>`
- `findByEmail(email: string): Promise<UserEntity | null>`

Esta interface permite que diferentes implementações de infraestrutura (banco de dados, memória, etc.) sejam facilmente substituídas.

### DTOs

**Camada de Apresentação:**
- `RegisterUserRequestDto`: DTO de entrada da API REST (documentado explicitamente via `@ApiBody`)
- `RegisterUserResponseDto`: DTO de resposta da API REST para sucesso (201)
- `HttpErrorResponseDto`: DTO padronizado para todas as respostas de erro (400, 409, etc.)

**Camada de Aplicação:**
- `RegisterUserDto`: DTO interno usado no caso de uso
- `UserResponseDto`: DTO interno de resposta

Esta separação permite que a camada de apresentação evolua independentemente da camada de aplicação. A documentação Swagger utiliza explicitamente `@ApiBody` e tipos de resposta padronizados para garantir consistência na documentação da API.

## Estrutura do Módulo

```
users/
├── domain/              # Camada de Domínio (regras de negócio puras)
│   ├── entities/        # Entidades de domínio
│   └── repositories/    # Interfaces de repositório
├── application/         # Camada de Aplicação (casos de uso)
│   ├── dto/            # DTOs internos
│   ├── mappers/        # Mapeadores entre camadas
│   └── use-cases/      # Casos de uso
├── infrastructure/      # Camada de Infraestrutura (implementações)
│   └── repositories/   # Implementações de repositório
└── presentation/        # Camada de Apresentação (controllers, DTOs REST)
    ├── controllers/    # Controllers REST
    └── dto/           # DTOs de entrada/saída da API
```

## Documentação da API

A documentação técnica da API (Swagger/OpenAPI) está desacoplada das controllers através de arquivos `.doc.ts` que contêm os decorators compostos do Swagger. Isso mantém as controllers limpas e focadas apenas na lógica de orquestração.

**Características da documentação:**
- `@ApiBody` explícito para documentar o formato da requisição
- Tipos de resposta padronizados (`RegisterUserResponseDto` para sucesso, `HttpErrorResponseDto` para erros)
- Uso de `HttpStatus` enum para eliminar magic numbers
- Descrições detalhadas em cada `@ApiOperation` e `@ApiResponse`

Ver: `presentation/controllers/user.controller.doc.ts`
