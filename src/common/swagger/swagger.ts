import type { INestApplication } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

export function buildSwaggerConfig() {
  return new DocumentBuilder()
    .setTitle('NestJS Boilerplate API')
    .setDescription(`
# Bem-vindo à Documentação da API

Esta é a documentação interativa completa da API do NestJS Boilerplate. Você pode explorar todos os endpoints disponíveis, testar requisições diretamente no navegador e visualizar exemplos de requisições e respostas.

## 🎯 Visão Geral

A API é construída seguindo os princípios de **Clean Architecture** e **SOLID**, garantindo código modular, testável e manutenível. A documentação é gerada automaticamente a partir do código TypeScript usando decorators do NestJS Swagger.

### Características Principais

- ✅ **Documentação Automática**: Gerada a partir do código TypeScript
- ✅ **Sempre Sincronizada**: Reflete automaticamente as mudanças na API
- ✅ **OpenAPI 3.0**: Padrão da indústria para descrição de APIs REST
- ✅ **Autenticação Bearer JWT**: Suporte completo para autenticação segura
- ✅ **Exemplos Inclusos**: Cada endpoint inclui exemplos de requisição e resposta
- ✅ **Testável**: Execute requisições diretamente no navegador

---

## 📖 Como Usar esta Documentação

### Navegação

1. **Explore os Endpoints**: Use o menu lateral para navegar entre diferentes módulos da API (Users, Auth, etc.)
2. **Expandir Detalhes**: Clique em qualquer endpoint para ver detalhes completos
3. **Testar Endpoints**: Use o botão **"Try it out"** para executar requisições diretamente
4. **Ver Schemas**: Role para baixo para ver a estrutura completa dos DTOs de requisição e resposta

### Executando Requisições

1. Clique no endpoint desejado para expandir
2. Clique em **"Try it out"** no topo da seção
3. Preencha os parâmetros necessários:
   - Para **GET**: Preencha parâmetros de query ou path
   - Para **POST/PUT/PATCH**: Preencha o body com JSON
4. Clique em **"Execute"** para enviar a requisição
5. Visualize a resposta no painel inferior

---

## 🔐 Autenticação

A API utiliza autenticação **Bearer Token (JWT)** para proteger endpoints que requerem autenticação.

### Como Obter um Token

1. Use o endpoint **POST /auth/login** para fazer login
2. Preencha as credenciais no body da requisição:
   \`\`\`json
   {
     "email": "seu@email.com",
     "password": "suaSenha"
   }
   \`\`\`
3. Execute a requisição e copie o \`accessToken\` da resposta

### Autorizar no Swagger UI

1. Clique no botão **"Authorize"** no topo da página (ícone de cadeado 🔒)
2. No campo \`Value\`, insira seu token JWT:
   - Formato: \`Bearer seu-token-aqui\`
   - Ou apenas: \`seu-token-aqui\` (o "Bearer" é adicionado automaticamente)
3. Clique em **"Authorize"** e depois em **"Close"**
4. Agora todas as requisições protegidas incluirão automaticamente o header de autenticação

### Validade do Token

- O token JWT possui tempo de expiração configurável (padrão: 1 dia)
- Após expirar, use o endpoint **POST /auth/refresh** para obter um novo token
- Endpoints protegidos são marcados com ícone de cadeado (🔒)

---

## 📋 Estrutura da API

A API é organizada em módulos que refletem diferentes domínios do sistema:

### Organização por Módulos

| Módulo | Tag | Descrição |
|--------|-----|-----------|
| **Users** | \`Users\` | Gerenciamento de usuários (registro, busca, etc.) |
| **Auth** | \`Auth\` | Autenticação e autorização (login, refresh token) |

### Convenções

- **Nomenclatura**: Endpoints seguem padrão RESTful (\`GET /users\`, \`POST /users\`, etc.)
- **Códigos de Status**: Sempre use os códigos HTTP apropriados
- **Responses Padronizadas**: Sucesso usa DTO específico, erros usam \`HttpErrorResponseDto\`
- **Validação**: Todos os DTOs são validados automaticamente usando \`class-validator\`

---

## 🛠 Recursos e Ferramentas

### OpenAPI Specification

A especificação completa OpenAPI 3.0 está disponível em:
- **Arquivo**: \`docs/openapi.json\`
- **Uso**: Geração de SDKs, validação de contratos, mock servers

### Postman Collection

Uma collection completa do Postman está disponível em:
- **Arquivo**: \`postman/boilerplate.collection.json\`
- **Como usar**: Importe no Postman para testes manuais e automação

### Geração de SDKs

O boilerplate suporta geração automática de SDKs tipados:
- **Comando**: \`pnpm run sdk:all\`
- **Output**: \`sdk/generated/\`
- **Framework**: TanStack Query hooks para React

### Gerando/Atualizando a Documentação

Para regenerar a documentação após mudanças:
\`\`\`bash
# Gerar OpenAPI
pnpm run docs:openapi

# Gerar Postman Collection
pnpm run docs:postman

# Sincronizar tudo
pnpm run docs:sync
\`\`\`

---

## 💡 Exemplos Rápidos

### Exemplo 1: Registrar um Novo Usuário

**Endpoint**: \`POST /users\`

**Request Body**:
\`\`\`json
{
  "email": "novo.usuario@example.com",
  "password": "SenhaSegura123",
  "name": "Novo Usuário"
}
\`\`\`

**Response** (201 Created):
\`\`\`json
{
  "id": "123e4567-e89b-12d3-a456-426614174000",
  "email": "novo.usuario@example.com",
  "name": "Novo Usuário",
  "createdAt": "2024-01-15T10:30:00.000Z"
}
\`\`\`

### Exemplo 2: Fluxo Completo de Autenticação

1. **Registrar Usuário**: \`POST /users\` (veja exemplo acima)
2. **Fazer Login**: \`POST /auth/login\`
   \`\`\`json
   {
     "email": "novo.usuario@example.com",
     "password": "SenhaSegura123"
   }
   \`\`\`
3. **Usar Token**: Inclua \`Authorization: Bearer <token>\` em requisições protegidas

---

## 📊 Códigos de Status HTTP

A API utiliza os seguintes códigos de status HTTP:

| Código | Status | Descrição | Quando Usar |
|--------|--------|-----------|-------------|
| \`200\` | OK | Requisição bem-sucedida | GET, PUT, PATCH bem-sucedidos |
| \`201\` | Created | Recurso criado com sucesso | POST que cria novo recurso |
| \`400\` | Bad Request | Dados inválidos | Validação falhou, formato inválido |
| \`401\` | Unauthorized | Não autenticado | Token ausente ou inválido |
| \`403\` | Forbidden | Sem permissão | Token válido mas sem permissão |
| \`404\` | Not Found | Recurso não encontrado | ID inexistente, rota inválida |
| \`409\` | Conflict | Conflito | Recurso já existe (ex: email duplicado) |
| \`422\` | Unprocessable Entity | Entidade não processável | Lógica de negócio inválida |
| \`500\` | Internal Server Error | Erro interno | Erro não tratado no servidor |

### Formato de Resposta de Erro

Todos os erros seguem o padrão \`HttpErrorResponseDto\`:
\`\`\`json
{
  "statusCode": 400,
  "message": "Dados inválidos",
  "code": "VALIDATION_ERROR",
  "timestamp": "2024-01-15T10:30:00.000Z"
}
\`\`\`

---

## 🆘 Suporte e Recursos

### Documentação Adicional

- **README Principal**: Consulte \`README.md\` na raiz do projeto
- **Template de Features**: \`docs/feature-development-template.md\`
- **Documentação Técnica**: \`docs/README.md\`

### Reportar Problemas

- **Issues**: Abra uma issue no repositório do projeto
- **Documentação Desatualizada**: Execute \`pnpm run docs:sync\` e commit as mudanças

### Links Úteis

- [NestJS Documentation](https://docs.nestjs.com/)
- [OpenAPI Specification](https://swagger.io/specification/)
- [Swagger UI Documentation](https://swagger.io/tools/swagger-ui/)
- [Postman Documentation](https://learning.postman.com/docs/)

---

## 📝 Notas Importantes

- **Ambiente**: Esta documentação reflete o ambiente atual da aplicação
- **Versão da API**: 1.0
- **Base URL**: Configurável via variável de ambiente \`PORT\` (padrão: \`http://localhost:3000\`)
- **Content-Type**: A API aceita e retorna \`application/json\`

---

> 💡 **Dica**: Use o botão **"Authorize"** antes de testar endpoints protegidos. O token será incluído automaticamente em todas as requisições subsequentes.
    `.trim())
    .setVersion('1.0')
    .addBearerAuth()
    .build();
}

export function createOpenApiDocument(app: INestApplication) {
  return SwaggerModule.createDocument(app, buildSwaggerConfig());
}

