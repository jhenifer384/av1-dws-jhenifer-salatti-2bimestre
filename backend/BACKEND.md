# Backend - API REST de Tarefas

## 📋 Visão Geral

API REST desenvolvida com **Node.js + Express** para gerenciar tarefas. Utiliza **Prisma** como ORM e **MySQL** como banco de dados.

## 🏗️ Arquitetura

A aplicação segue o padrão **MVC (Model-View-Controller)**:

- **Model** (`models/`) - Camada de dados e lógica de negócio
- **Controller** (`controllers/`) - Processa requisições HTTP
- **Routes** (`routes/`) - Define os endpoints
- **Config** (`config/`) - Configurações (Prisma, etc.)

## ⚙️ Instalação

### 1. Instalar dependências
```bash
npm install
```

### 2. Configurar variáveis de ambiente
Edite o arquivo `.env` com suas credenciais MySQL:

```env
DATABASE_URL="mysql://usuario:senha@localhost:3306/database_name"
PORT=3000
```

### 3. Gerar Prisma Client
```bash
npx prisma generate
```

### 4. Criar tabelas (primeira execução)
```bash
npx prisma migrate dev --name init
```

## 🚀 Executar

```bash
npm run dev
```

O servidor estará disponível em: **http://localhost:3000**

## 📡 Endpoints

### GET /tarefas
Lista todas as tarefas.

### GET /tarefas/:id
Obtém uma tarefa específica.

### POST /tarefas
Cria uma nova tarefa.

**Body:**
```json
{
  "descricao": "Título da tarefa",
  "descricaoDetalhada": "Descrição mais longa (opcional)"
}
```

### PATCH /tarefas/:id
Atualiza uma tarefa existente.

**Body:**
```json
{
  "descricao": "Novo título",
  "concluida": true
}
```

### DELETE /tarefas/:id
Remove uma tarefa.

## 🗄️ Prisma CLI

```bash
# Gerar client
npx prisma generate

# Criar migração
npx prisma migrate dev --name meu_nome

# Executar migração
npx prisma migrate deploy

# Abrir Prisma Studio (UI do banco)
npx prisma studio
```

## ✅ Scripts npm

- `npm run dev` - Inicia com nodemon (recarrega automático)
- `npm start` - Inicia em produção
- `npm run generate` - Gera Prisma Client
- `npm run migrate` - Executa migrações

## 📝 Estrutura de Pastas

```
backend/
├── src/
│   ├── config/          # Configurações do Prisma
│   ├── controllers/     # Lógica de requisições
│   ├── models/          # Operações de banco de dados
│   ├── routes/          # Definição de endpoints
│   ├── app.js           # Configuração Express
│   └── server.js        # Inicialização
├── prisma/
│   ├── schema.prisma    # Modelo de dados
│   └── migrations/      # Histórico de mudanças
├── .env                 # Variáveis secretas
├── package.json         # Dependências
└── prisma.config.ts     # Config do Prisma
```

## 🐛 Troubleshooting

### Erro de conexão com MySQL
```bash
# Verifique se MySQL está rodando
mysql -u root -p

# Confirme as credenciais em .env
```

### Porta já em uso
```javascript
// Altere em src/server.js
const PORT = 3001;
```

### Prisma Client não encontrado
```bash
npx prisma generate
npm install @prisma/client
```

## 🔗 Relacionamento de Dados

### Task (Tarefa)
- Pode ter uma Category (opcionalmente)
- Armazena título, descrição, status e data de criação

### Category (Categoria)
- Pode ter múltiplas Tasks
- Nome único

---

**Desenvolvido com Node.js + Express + Prisma + MySQL**
