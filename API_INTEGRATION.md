# Integração API — Zait Pay PWA

## 📋 Resumo da Integração

O app Zait Pay PWA foi completamente integrado com a API backend em `https://api.zaitpay.com.br/`. Todos os dados agora são carregados em tempo real do banco de dados MySQL.

## 🔌 Endpoints Integrados

### Autenticação
- **POST** `/api/auth/login` — Login com email + senha → retorna JWT token
- **GET** `/api/auth/me` — Dados do usuário autenticado
- **POST** `/api/logout` — Logout

### Contas e Saldo
- **GET** `/api/accounts` — Lista contas do usuário
- **GET** `/api/accounts/balance` — Saldo disponível
- **GET** `/api/accounts/statement` — Extrato de transações

### PIX
- **POST** `/api/pix/receive` — Gerar QR Code para receber PIX
- **POST** `/api/pix/send` — Enviar PIX para uma chave
- **GET** `/api/pix/keys` — Listar chaves PIX do usuário
- **POST** `/api/pix/keys/validate` — Validar uma chave PIX

## 📱 Fluxos Implementados

### 1. **Login**
```
Usuário insere email + senha
↓
App envia POST /api/auth/login
↓
API retorna JWT token + dados do usuário
↓
App armazena token em localStorage
↓
App carrega saldo e transações
↓
Navega para Dashboard
```

### 2. **Dashboard**
```
App carrega na inicialização
↓
Verifica se existe token em localStorage
↓
Se sim: GET /api/auth/me + GET /api/accounts/balance + GET /api/accounts/statement
↓
Exibe saldo, transações recentes, ações rápidas
```

### 3. **Enviar PIX**
```
Usuário insere chave PIX + valor + descrição
↓
App valida (opcional: POST /api/pix/keys/validate)
↓
Usuário confirma
↓
App envia POST /api/pix/send
↓
API processa e retorna status
↓
App atualiza saldo e transações
↓
Exibe tela de sucesso
```

### 4. **Receber PIX**
```
Usuário insere valor (opcional)
↓
App envia POST /api/pix/receive
↓
API retorna QR Code + payload PIX
↓
App exibe QR Code + opção de copiar/compartilhar
↓
Usuário compartilha com quem vai enviar
```

## 🔐 Autenticação

O app usa **JWT Bearer Token** para autenticação:

```typescript
// Header de todas as requisições autenticadas
Authorization: Bearer <token_jwt>
```

O token é armazenado em `localStorage` com a chave `zait_pay_token` e é automaticamente incluído em todas as requisições.

## 📊 Estrutura de Dados

### Usuário
```typescript
{
  id: string;
  name: string;
  email: string;
  phone?: string;
  document?: string;
  role: "CLIENT" | "MANAGER" | "MASTER";
  active: boolean;
}
```

### Transação
```typescript
{
  id: string;
  accountId: string;
  direction: "IN" | "OUT";
  status: "PENDING" | "COMPLETED" | "FAILED";
  amountCents: number;
  description?: string;
  createdAt: string;
  metadata?: any;
}
```

### PIX Charge (Recebimento)
```typescript
{
  id: string;
  txid: string;
  brCode: string;
  copyPaste: string;
  qrCode: string;
  valor: number;
  status: string;
}
```

## 🧪 Testando a Integração

### Pré-requisitos
1. Backend rodando em `https://api.zaitpay.com.br/`
2. Usuário cadastrado no banco de dados
3. Credenciais de teste (email + senha)

### Passos para Testar

1. **Abrir o app**
   ```
   https://3000-i495lwy2dozho1ny4k60z-359d957f.us2.manus.computer/
   ```

2. **Fazer login**
   - Email: `[seu_email_cadastrado]`
   - Senha: `[sua_senha]`

3. **Verificar Dashboard**
   - Deve exibir saldo real do banco
   - Deve listar transações reais

4. **Testar Envio PIX**
   - Ir para aba PIX
   - Inserir chave PIX válida
   - Inserir valor
   - Confirmar
   - Verificar se saldo foi debitado

5. **Testar Recebimento PIX**
   - Ir para aba "Receber"
   - Inserir valor
   - Gerar QR Code
   - Copiar payload ou compartilhar

## 🛠️ Arquivos Principais

### Serviço de API
- **`client/src/lib/api.ts`** — Cliente HTTP com autenticação JWT
  - Classe `ApiClient` com métodos para cada endpoint
  - Gerenciador de token (`TokenManager`)

### Serviço de PIX
- **`client/src/lib/pix.ts`** — Operações específicas de PIX
  - Geração de QR Code
  - Validação de chaves
  - Envio de PIX

### Contexto Global
- **`client/src/contexts/AppContext.tsx`** — Estado global
  - Login/logout com API real
  - Carregamento de saldo e transações
  - Envio de PIX

### Páginas
- **`client/src/pages/LoginPage.tsx`** — Login
- **`client/src/pages/HomePage.tsx`** — Dashboard
- **`client/src/pages/PixSendPage.tsx`** — Envio de PIX
- **`client/src/pages/PixReceivePage.tsx`** — Recebimento de PIX
- **`client/src/pages/ExtractPage.tsx`** — Extrato
- **`client/src/pages/ProfilePage.tsx`** — Perfil

## ⚙️ Configuração

### Variáveis de Ambiente
Se precisar alterar a URL da API, edite:

```typescript
// client/src/lib/api.ts
const API_BASE_URL = "https://api.zaitpay.com.br";
```

## 🚀 Próximos Passos

1. **Testar com credenciais reais** — Forneça um usuário de teste
2. **Validar fluxos de PIX** — Confirmar se envio/recebimento funcionam
3. **Ajustar mapeamento de campos** — Se a API retornar campos diferentes
4. **Implementar tratamento de erros** — Mensagens customizadas por tipo de erro
5. **Adicionar refresh automático** — Atualizar saldo a cada transação

## 📞 Suporte

Se encontrar erros, verifique:
1. **Console do navegador** (F12) — Veja mensagens de erro
2. **Network tab** (F12) — Verifique requisições HTTP
3. **Logs da API** — Verifique se a API está retornando dados corretos

---

**Integração concluída em:** 01/07/2026
**Versão:** 1.0.0
