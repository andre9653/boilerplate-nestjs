# Documentação da API

Bem-vindo à documentação completa da API do NestJS Boilerplate. Este documento fornece todas as informações necessárias para entender, explorar e trabalhar com a documentação interativa da API através do **Swagger UI** e das **Collections do Postman**.

## 📑 Sumário

- [Visão Geral](#-visão-geral)
- [Swagger UI](#-swagger-ui)
- [OpenAPI Specification](#-openapi-specification)
- [Postman Collection](#-postman-collection)
- [Autenticação](#-autenticação)
- [Gerando e Atualizando a Documentação](#-gerando-e-atualizando-a-documentação)
- [Estrutura da Documentação](#-estrutura-da-documentação)
- [Exemplos Práticos](#-exemplos-práticos)
- [Troubleshooting](#-troubleshooting)

---

## 🎯 Visão Geral

A documentação da API é gerada automaticamente a partir do código fonte seguindo o padrão **OpenAPI 3.0** e está disponível em três formatos:

1. **Swagger UI**: Interface web interativa disponível quando a aplicação está rodando
2. **OpenAPI Specification**: Arquivo JSON (`docs/openapi.json`) que descreve toda a API de forma estruturada
3. **Postman Collection**: Collection completa (`postman/boilerplate.collection.json`) para testes manuais e integração com Postman

### Características Principais

- ✅ **Documentação Automática**: Gerada a partir do código TypeScript usando decorators do NestJS Swagger
- ✅ **Sempre Sincronizada**: A documentação reflete automaticamente as mudanças na API
- ✅ **Swagger Desacoplado**: Documentação separada das controllers através de arquivos `.doc.ts`
- ✅ **OpenAPI 3.0**: Padrão da indústria para descrição de APIs REST
- ✅ **Autenticação Bearer**: Suporte completo para autenticação JWT
- ✅ **Exemplos Inclusos**: Cada endpoint inclui exemplos de requisição e resposta
- ✅ **Códigos de Status**: Todas as respostas possíveis estão documentadas

---

## 🖥 Swagger UI

O Swagger UI é uma interface web interativa que permite explorar e testar a API diretamente no navegador.

### Acessando o Swagger UI

Quando a aplicação estiver rodando, acesse:

```
http://localhost:3000/api
```

**Nota**: A porta padrão é `3000`, mas pode ser configurada através da variável de ambiente `PORT`.

### Recursos do Swagger UI

#### 1. Visualização Interativa

- **Lista de Endpoints**: Todos os endpoints agrupados por tags (ex: Users, Auth)
- **Métodos HTTP**: Visualização clara de GET, POST, PUT, DELETE, etc.
- **Documentação Completa**: Descrição, parâmetros, exemplos e códigos de resposta

#### 2. Testar Requisições

O Swagger UI permite executar requisições diretamente:

1. **Selecionar um Endpoint**: Clique em qualquer endpoint para expandir os detalhes
2. **Preencher Parâmetros**: 
   - Para requisições GET: preencha os parâmetros de query ou path
   - Para requisições POST/PUT: preencha o body com os dados
3. **Autenticar**: Se necessário, clique em **Authorize** e insira o token Bearer
4. **Executar**: Clique em **Try it out** e depois em **Execute**
5. **Ver Resposta**: Visualize o código de status, headers e body da resposta

#### 3. Autenticação no Swagger UI

Para testar endpoints protegidos:

1. Clique no botão **Authorize** no topo da página
2. No campo `Value`, insira seu token JWT no formato: `Bearer seu-token-aqui`
   - **Ou apenas**: `seu-token-aqui` (o "Bearer" é adicionado automaticamente)
3. Clique em **Authorize** e depois em **Close**
4. Agora todas as requisições incluirão o header `Authorization: Bearer <token>`

#### 4. Schema de Dados

Cada endpoint exibe:
- **Request Body Schema**: Estrutura esperada dos dados de entrada
- **Response Schema**: Estrutura dos dados de resposta
- **Exemplos**: Valores de exemplo para facilitar testes

#### 5. Download do OpenAPI

No topo da página, há um link para download do arquivo OpenAPI em formato JSON ou YAML.

---

## 📄 OpenAPI Specification

A especificação OpenAPI é um arquivo JSON que descreve toda a API de forma estruturada e padronizada.

### Localização

```
docs/openapi.json
```

### Estrutura do Arquivo

O arquivo OpenAPI segue a especificação 3.0 e contém:

```json
{
  "openapi": "3.0.0",
  "info": {
    "title": "NestJS Boilerplate API",
    "description": "API documentation for NestJS Boilerplate",
    "version": "1.0"
  },
  "paths": {
    // Todos os endpoints da API
  },
  "components": {
    "schemas": {
      // Definições de DTOs e modelos
    },
    "securitySchemes": {
      // Esquemas de autenticação
    }
  }
}
```

### Usos do OpenAPI

#### 1. Geração de SDKs

O arquivo OpenAPI é usado para gerar SDKs tipados automaticamente para diferentes linguagens:

```bash
pnpm run sdk:all
```

Isso gera um SDK TypeScript completo em `sdk/generated/` com hooks React Query.

#### 2. Validação de Contratos

O OpenAPI pode ser usado para validar que as respostas da API estão de acordo com o contrato documentado.

#### 3. Integração com Ferramentas

O arquivo pode ser importado em:
- **Postman**: Para gerar collections automaticamente
- **Insomnia**: Para testar a API
- **Stoplight**: Para documentação visual avançada
- **Redoc**: Para documentação HTML alternativa ao Swagger

#### 4. Mock de Servidores

Ferramentas como Prism ou WireMock podem usar o OpenAPI para criar servidores mock para desenvolvimento frontend.

### Gerando o OpenAPI

```bash
pnpm run docs:openapi
```

O comando:
1. Inicializa a aplicação NestJS
2. Coleta todos os decorators Swagger das controllers
3. Gera o arquivo `docs/openapi.json` completo

---

## 📮 Postman Collection

A collection do Postman é gerada automaticamente a partir do arquivo OpenAPI e fornece uma maneira conveniente de testar a API através do Postman.

### Localização

```
postman/boilerplate.collection.json
```

### Importando no Postman

#### Postman Desktop

1. Abra o Postman Desktop
2. Clique em **Import** (canto superior esquerdo)
3. Selecione **File** ou arraste o arquivo
4. Navegue até `postman/boilerplate.collection.json`
5. Clique em **Import**

#### Postman Web

1. Acesse [postman.com](https://www.postman.com)
2. Clique em **Import** (canto superior esquerdo)
3. Selecione **File** ou cole o conteúdo JSON
4. Navegue até `postman/boilerplate.collection.json`
5. Clique em **Import**

### Estrutura da Collection

A collection é organizada seguindo a estrutura dos módulos da aplicação:

```
boilerplate
├── Users
│   ├── Registrar novo usuário (POST /users)
│   ├── Buscar usuário por ID (GET /users/:id)
│   └── Listar usuários (GET /users)
├── Auth
│   ├── Login (POST /auth/login)
│   └── Refresh Token (POST /auth/refresh)
└── ...
```

Cada requisição inclui:
- **Method**: Método HTTP (GET, POST, PUT, DELETE)
- **URL**: Com variáveis de ambiente (`{{baseUrl}}`)
- **Headers**: Content-Type, Accept, etc.
- **Body**: Schema e exemplos de payload
- **Description**: Descrição do endpoint

### Configurando Variáveis de Ambiente

#### Criar Environment no Postman

1. Clique no ícone de **engrenagem** (⚙️) no canto superior direito
2. Selecione **Add** para criar um novo environment
3. Configure as variáveis:

| Variável | Valor | Descrição |
|---------|-------|-----------|
| `baseUrl` | `http://localhost:3000` | URL base da API |
| `token` | (deixar vazio inicialmente) | Token JWT para autenticação |

4. Clique em **Save**

#### Usar Environment nas Requisições

1. Selecione o environment criado no dropdown superior direito
2. Todas as requisições usarão automaticamente `{{baseUrl}}` nas URLs
3. Para autenticação:
   - Após fazer login, copie o `accessToken` da resposta
   - Vá em **Environments** e atualize a variável `token`
   - Configure o header `Authorization: Bearer {{token}}` nas requisições protegidas

### Executando Requisições

#### Requisição Individual

1. Abra a collection no Postman
2. Navegue até a requisição desejada (ex: `Users > Registrar novo usuário`)
3. Preencha os campos do body se necessário
4. Clique em **Send**

#### Executar Collection Completa

1. Clique com botão direito na collection
2. Selecione **Run collection**
3. Configure:
   - **Iterations**: Número de execuções
   - **Delay**: Atraso entre requisições
4. Clique em **Run boilerplate**

### Fluxo de Autenticação no Postman

1. **Registrar Usuário**:
   - Abra `Users > Registrar novo usuário`
   - Preencha email, password e name
   - Execute e anote o `id` do usuário criado

2. **Fazer Login**:
   - Abra `Auth > Login`
   - Preencha email e password
   - Execute e copie o `accessToken` da resposta

3. **Configurar Token**:
   - Vá em **Environments**
   - Atualize a variável `token` com o `accessToken` copiado
   - Salve o environment

4. **Testar Endpoints Protegidos**:
   - Todas as requisições que requerem autenticação agora usarão o token automaticamente
   - Certifique-se de que o header `Authorization: Bearer {{token}}` está configurado

### Gerando a Collection

```bash
pnpm run docs:postman
```

O comando:
1. Lê o arquivo `docs/openapi.json`
2. Converte para formato Postman Collection v2.1
3. Gera o arquivo `postman/boilerplate.collection.json`

---

## 🔐 Autenticação

A API utiliza autenticação **Bearer Token** (JWT) para proteger endpoints que requerem autenticação.

### Tipo de Autenticação

**Bearer Authentication (JWT)**

O token JWT é obtido através do endpoint de login e deve ser incluído em todas as requisições protegidas no header `Authorization`.

### Como Obter um Token

#### 1. Através do Swagger UI

1. Acesse o endpoint `POST /auth/login`
2. Preencha as credenciais:
   ```json
   {
     "email": "user@example.com",
     "password": "Senha@123"
   }
   ```
3. Execute a requisição
4. Copie o `accessToken` da resposta
5. Clique em **Authorize** no topo da página
6. Cole o token e clique em **Authorize**

#### 2. Através do Postman

1. Execute a requisição `POST /auth/login`
2. Copie o `accessToken` da resposta
3. Atualize a variável `token` do environment
4. Configure o header `Authorization: Bearer {{token}}` nas requisições

#### 3. Através de cURL

```bash
# Login
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"Senha@123"}'

# Usar o token
curl -X GET http://localhost:3000/users/me \
  -H "Authorization: Bearer seu-token-aqui"
```

### Usando o Token

#### Swagger UI

1. Clique em **Authorize** no topo da página
2. Cole o token no formato: `Bearer seu-token-aqui` ou apenas `seu-token-aqui`
3. Clique em **Authorize** e **Close**
4. Todas as requisições agora incluirão o header de autenticação

#### Postman

1. Configure o header `Authorization` com o valor `Bearer {{token}}`
2. Ou use a aba **Authorization** e selecione **Bearer Token**
3. Cole o token na variável `token` do environment

#### cURL / HTTP Client

```bash
Authorization: Bearer seu-token-aqui
```

### Validade do Token

- O token JWT possui um tempo de expiração configurável (padrão: `1d`)
- Após expirar, use o endpoint `POST /auth/refresh` para obter um novo token
- O refresh token também possui expiração e deve ser armazenado de forma segura

### Endpoints Protegidos

Endpoints que requerem autenticação são marcados com o ícone de cadeado (🔒) no Swagger UI e possuem o header `Authorization: Bearer <token>` no Postman.

---

## 🔄 Gerando e Atualizando a Documentação

A documentação é gerada automaticamente a partir do código fonte. Sempre que você modificar controllers, DTOs ou adicionar novos endpoints, é necessário regenerar a documentação.

### Comandos Disponíveis

#### Gerar apenas OpenAPI

```bash
pnpm run docs:openapi
```

Gera o arquivo `docs/openapi.json` a partir dos decorators Swagger no código.

#### Gerar apenas Postman Collection

```bash
pnpm run docs:postman
```

Gera o arquivo `postman/boilerplate.collection.json` a partir do OpenAPI.

#### Sincronizar Toda a Documentação

```bash
pnpm run docs:sync
```

Executa ambos os comandos acima em sequência (recomendado).

### Quando Regenerar

Regenere a documentação sempre que:

- ✅ Adicionar novos endpoints
- ✅ Modificar DTOs de requisição ou resposta
- ✅ Alterar códigos de status HTTP
- ✅ Adicionar ou remover parâmetros
- ✅ Atualizar descrições ou exemplos
- ✅ Modificar esquemas de autenticação

### Workflow Recomendado

1. **Desenvolver a Feature**:
   - Criar/modificar controllers
   - Adicionar decorators Swagger nos arquivos `.doc.ts`
   - Definir DTOs de requisição e resposta

2. **Testar Localmente**:
   - Iniciar a aplicação: `pnpm run start:dev`
   - Acessar Swagger UI: `http://localhost:3000/api`
   - Testar os endpoints diretamente no Swagger

3. **Gerar Documentação**:
   - Executar: `pnpm run docs:sync`
   - Verificar se os arquivos foram atualizados corretamente

4. **Atualizar Postman** (se necessário):
   - Reimportar a collection no Postman
   - Ou sincronizar via Postman CLI (se configurado)

5. **Commit**:
   - Adicionar `docs/openapi.json` e `postman/boilerplate.collection.json` ao commit
   - Manter a documentação versionada junto com o código

### Integração com CI/CD

A documentação pode ser gerada automaticamente em pipelines de CI/CD:

```yaml
# Exemplo: GitHub Actions
- name: Generate API Documentation
  run: pnpm run docs:sync

- name: Commit Documentation
  run: |
    git config --local user.email "ci@example.com"
    git config --local user.name "CI"
    git add docs/openapi.json postman/boilerplate.collection.json
    git commit -m "docs: update API documentation" || exit 0
    git push
```

---

## 📂 Estrutura da Documentação

A documentação segue uma estrutura organizada e desacoplada das controllers.

### Arquitetura Desacoplada

A documentação Swagger é separada da lógica das controllers através de arquivos `.doc.ts`:

```
src/modules/users/presentation/
├── controllers/
│   ├── user.controller.ts          # Controller com lógica
│   └── user.controller.doc.ts      # Documentação Swagger
└── dto/
    ├── register-user-request.dto.ts
    └── register-user-response.dto.ts
```

**Vantagens**:
- ✅ Controllers limpos e focados na lógica
- ✅ Documentação centralizada e fácil de manter
- ✅ Reutilização de decorators através de funções compostas

### Exemplo de Documentação Desacoplada

```typescript
// user.controller.doc.ts
export function ApiRegisterUser() {
  return applyDecorators(
    ApiOperation({
      summary: 'Registrar novo usuário',
      description: 'Cria um novo usuário no sistema...',
    }),
    ApiBody({ type: RegisterUserRequestDto }),
    ApiResponse({
      status: HttpStatus.CREATED,
      description: 'Usuário criado com sucesso',
      type: RegisterUserResponseDto,
    }),
    ApiResponse({
      status: HttpStatus.BAD_REQUEST,
      description: 'Dados inválidos',
      type: HttpErrorResponseDto,
    }),
  );
}

// user.controller.ts
@Controller('users')
export class UserController {
  @Post()
  @ApiRegisterUser()
  async register(@Body() dto: RegisterUserRequestDto) {
    // Lógica do controller
  }
}
```

### Tags e Organização

Os endpoints são organizados por **tags** que geralmente correspondem aos módulos:

- `Users`: Endpoints relacionados a usuários
- `Auth`: Endpoints de autenticação e autorização
- `Products`: Endpoints de produtos (exemplo)
- etc.

As tags são definidas através do decorator `@ApiTags()`:

```typescript
@ApiTags('Users')
@Controller('users')
export class UserController {
  // ...
}
```

### DTOs e Schemas

Todos os DTOs são automaticamente documentados no OpenAPI através dos decorators `class-validator` e `@nestjs/swagger`:

```typescript
export class RegisterUserRequestDto {
  @ApiProperty({ example: 'user@example.com' })
  @IsEmail()
  email: string;

  @ApiProperty({ example: 'Senha@123', minLength: 8 })
  @MinLength(8)
  password: string;

  @ApiProperty({ example: 'John Doe' })
  @IsString()
  name: string;
}
```

### Códigos de Status Padronizados

Todas as respostas de erro usam o DTO padrão `HttpErrorResponseDto`:

```typescript
{
  "statusCode": 400,
  "message": "Validation failed",
  "error": "Bad Request"
}
```

Isso garante consistência em toda a API.

---

## 💡 Exemplos Práticos

### Exemplo 1: Registrar um Novo Usuário

#### Swagger UI

1. Acesse `http://localhost:3000/api`
2. Expanda `POST /users`
3. Clique em **Try it out**
4. Preencha o body:
   ```json
   {
     "email": "novo.usuario@example.com",
     "password": "SenhaSegura123",
     "name": "Novo Usuário"
   }
   ```
5. Clique em **Execute**
6. Verifique a resposta (201 Created) com os dados do usuário criado

#### Postman

1. Abra a requisição `Users > Registrar novo usuário`
2. Configure o body como JSON:
   ```json
   {
     "email": "novo.usuario@example.com",
     "password": "SenhaSegura123",
     "name": "Novo Usuário"
   }
   ```
3. Clique em **Send**
4. Verifique a resposta no painel inferior

#### cURL

```bash
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{
    "email": "novo.usuario@example.com",
    "password": "SenhaSegura123",
    "name": "Novo Usuário"
  }'
```

### Exemplo 2: Fluxo Completo de Autenticação

#### 1. Registrar Usuário

```bash
POST /users
{
  "email": "usuario@example.com",
  "password": "SenhaSegura123",
  "name": "Usuário Teste"
}
```

**Resposta** (201):
```json
{
  "id": "123e4567-e89b-12d3-a456-426614174000",
  "email": "usuario@example.com",
  "name": "Usuário Teste",
  "role": "USER",
  "createdAt": "2024-01-15T10:30:00.000Z"
}
```

#### 2. Fazer Login

```bash
POST /auth/login
{
  "email": "usuario@example.com",
  "password": "SenhaSegura123"
}
```

**Resposta** (200):
```json
{
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "expiresIn": 86400
}
```

#### 3. Usar Token em Requisição Protegida

```bash
GET /users/me
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Resposta** (200):
```json
{
  "id": "123e4567-e89b-12d3-a456-426614174000",
  "email": "usuario@example.com",
  "name": "Usuário Teste",
  "role": "USER"
}
```

### Exemplo 3: Tratamento de Erros

#### Erro de Validação (400)

**Requisição Inválida**:
```json
{
  "email": "email-invalido",
  "password": "123",
  "name": ""
}
```

**Resposta** (400):
```json
{
  "statusCode": 400,
  "message": [
    "email must be an email",
    "password must be longer than or equal to 8 characters",
    "name should not be empty"
  ],
  "error": "Bad Request"
}
```

#### Erro de Conflito (409)

**E-mail Já Cadastrado**:
```json
{
  "email": "usuario@example.com",
  "password": "SenhaSegura123",
  "name": "Outro Usuário"
}
```

**Resposta** (409):
```json
{
  "statusCode": 409,
  "message": "Email already exists",
  "error": "Conflict"
}
```

#### Erro de Autenticação (401)

**Token Inválido ou Ausente**:
```bash
GET /users/me
( sem header Authorization )
```

**Resposta** (401):
```json
{
  "statusCode": 401,
  "message": "Unauthorized",
  "error": "Unauthorized"
}
```

---

## 🔧 Troubleshooting

### Problema: Swagger UI não está acessível

**Sintomas**: Erro ao acessar `http://localhost:3000/api`

**Soluções**:
1. Verifique se a aplicação está rodando: `pnpm run start:dev`
2. Verifique a porta configurada: confira a variável `PORT` no `.env`
3. Verifique os logs da aplicação para erros de inicialização
4. Certifique-se de que o Swagger está configurado no `main.ts`

### Problema: Documentação não reflete mudanças recentes

**Sintomas**: Swagger UI mostra endpoints antigos ou não mostra novos endpoints

**Soluções**:
1. Regenere a documentação: `pnpm run docs:sync`
2. Reinicie a aplicação: pare e inicie novamente `pnpm run start:dev`
3. Limpe o cache do navegador (Ctrl+Shift+R ou Cmd+Shift+R)
4. Verifique se os decorators Swagger estão corretos nos arquivos `.doc.ts`

### Problema: Autenticação não funciona no Swagger UI

**Sintomas**: Endpoints protegidos retornam 401 mesmo após autenticar

**Soluções**:
1. Verifique se o token foi inserido corretamente no **Authorize**
2. O formato deve ser: `Bearer seu-token-aqui` ou apenas `seu-token-aqui`
3. Certifique-se de clicar em **Authorize** e depois **Close**
4. Verifique se o token não expirou (faça login novamente)
5. Confirme que o endpoint realmente requer autenticação (ícone de cadeado)

### Problema: Postman Collection não atualiza

**Sintomas**: Postman mostra endpoints antigos após regenerar

**Soluções**:
1. Regenere a collection: `pnpm run docs:postman`
2. Reimporte a collection no Postman (substitua a existente)
3. Ou sincronize via Postman CLI se configurado
4. Verifique se o arquivo `postman/boilerplate.collection.json` foi atualizado

### Problema: Variáveis do Postman não funcionam

**Sintomas**: `{{baseUrl}}` não é substituído nas URLs

**Soluções**:
1. Certifique-se de que um environment está selecionado no dropdown superior direito
2. Verifique se a variável `baseUrl` existe no environment
3. Verifique a sintaxe: use `{{baseUrl}}` com chaves duplas
4. Reinicie o Postman se necessário

### Problema: OpenAPI não gera corretamente

**Sintomas**: Erro ao executar `pnpm run docs:openapi`

**Soluções**:
1. Verifique se há erros de compilação TypeScript: `pnpm run build`
2. Verifique se todos os decorators Swagger estão corretos
3. Confirme que os DTOs estão exportados corretamente
4. Verifique os logs do erro para identificar o problema específico

### Problema: Documentação está incompleta

**Sintomas**: Endpoints aparecem sem descrições ou exemplos

**Soluções**:
1. Adicione decorators `@ApiOperation()` com `summary` e `description`
2. Adicione `@ApiProperty()` nos DTOs com `example` e `description`
3. Documente todas as respostas possíveis com `@ApiResponse()`
4. Certifique-se de que os arquivos `.doc.ts` estão sendo importados corretamente

### Problema: Erro ao converter OpenAPI para Postman

**Sintomas**: Erro ao executar `pnpm run docs:postman`

**Soluções**:
1. Verifique se o arquivo `docs/openapi.json` existe e está válido
2. Valide o JSON do OpenAPI: `cat docs/openapi.json | jq`
3. Verifique se a biblioteca `openapi-to-postmanv2` está instalada
4. Verifique os logs do erro para detalhes específicos

### Problema: Schema não aparece no Swagger

**Sintomas**: DTOs não são exibidos corretamente no Swagger UI

**Soluções**:
1. Certifique-se de que os DTOs têm decorators `@ApiProperty()`
2. Verifique se os tipos são exportados e importados corretamente
3. Use `@ApiPropertyOptional()` para campos opcionais
4. Para arrays, use `@ApiProperty({ type: [Type] })`
5. Para enums, certifique-se de que o enum está definido corretamente

---

## 📚 Recursos Adicionais

### Documentação Oficial

- [NestJS Swagger](https://docs.nestjs.com/openapi/introduction)
- [OpenAPI Specification](https://swagger.io/specification/)
- [Postman Documentation](https://learning.postman.com/docs/)

### Ferramentas Úteis

- [Swagger Editor](https://editor.swagger.io/): Editor online para OpenAPI
- [Postman CLI](https://learning.postman.com/docs/integrations/using-newman-cli/command-line-integration-with-newman/): CLI do Postman para automação
- [Redoc](https://github.com/Redocly/redoc): Gerador de documentação HTML alternativo

### Boas Práticas

1. **Mantenha a Documentação Atualizada**: Sempre regenere após mudanças
2. **Use Descrições Claras**: Documente o propósito de cada endpoint
3. **Inclua Exemplos**: Facilite o uso da API com exemplos realistas
4. **Documente Erros**: Liste todos os códigos de status possíveis
5. **Versionamento**: Mantenha a documentação versionada no Git
6. **Validação**: Use validação de dados para garantir conformidade com o schema

---

## 📝 Notas Finais

Este documento fornece uma visão completa da documentação da API. Para dúvidas específicas sobre:

- **Desenvolvimento de Novos Endpoints**: Consulte [`feature-development-template.md`](./feature-development-template.md)
- **Arquitetura do Projeto**: Consulte [`../README.md`](../README.md)
- **Configuração da Aplicação**: Consulte o `.env.example`

A documentação é gerada automaticamente, mas é responsabilidade do desenvolvedor garantir que os decorators Swagger estejam corretos e completos para uma documentação de qualidade.

---

**Última atualização**: Gerada automaticamente a cada execução de `pnpm run docs:sync`
