# AV1 - Desenvolvimento Web Semestre 2 | Jhenifer Salatti

Sistema completo de **Gerenciamento de Tarefas** desenvolvido com **React (SPA)** no frontend, **Node.js + Express** no backend, **Prisma** como ORM e **MySQL** como banco de dados.

---

## 🎯 Objetivos Alcançados

✅ **Frontend em React (SPA)** com Tailwind CSS
✅ **Backend em Node.js** com Express
✅ **Banco de dados MySQL**
✅ **ORM Prisma** para modelagem de dados
✅ **API REST** com CRUD completo
✅ **Integração** front-end e back-end via HTTP

---

## 📂 Estrutura do Repositório

```
av1-dws-jhenifer-salatti-2bimestre/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── prisma.js           # Configuração do Prisma
│   │   ├── controllers/
│   │   │   └── tarefaController.js # Lógica de requisições HTTP
│   │   ├── models/
│   │   │   └── tarefaModel.js      # Operações com banco de dados
│   │   ├── routes/
│   │   │   └── tarefaRoutes.js     # Definição de endpoints
│   │   ├── app.js                  # Configuração da aplicação
│   │   └── server.js               # Inicialização do servidor
│   ├── prisma/
│   │   ├── schema.prisma           # Modelo de dados
│   │   └── migrations/             # Histórico de migrações
│   ├── package.json
│   ├── prisma.config.ts
│   └── .env                        # Variáveis de ambiente (MySQL)
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx                 # Componente principal (lista de tarefas)
│   │   ├── index.css               # Estilos Tailwind CSS
│   │   └── main.jsx                # Entrada da aplicação
│   ├── package.json
│   ├── vite.config.js              # Configuração do Vite + Tailwind
│   └── index.html
│
└── README.md                        # Este arquivo
```

---

## 🔧 Configuração Inicial

### 1. **Configurar o Banco de Dados MySQL**

Certifique-se de ter um servidor MySQL rodando e atualize o arquivo `.env` no diretório `backend/`:

```env
DATABASE_URL="mysql://root:@localhost:3306/db_DSW_jhenifer_rodrigues_salatti_3TIA"
```

Ajuste:
- `root` → seu usuário MySQL
- `` → sua senha MySQL (deixar vazio se não houver)
- `localhost:3306` → seu servidor e porta MySQL
- `db_DSW_jhenifer_rodrigues_salatti_3TIA` → seu nome de banco de dados

### 2. **Instalar Dependências do Backend**

```bash
cd backend
npm install
```

### 3. **Gerar Prisma Client**

```bash
npx prisma generate
```

### 4. **Criar Tabelas no Banco de Dados (Primeira Execução)**

```bash
npx prisma migrate dev --name init
```

### 5. **Instalar Dependências do Frontend**

```bash
cd ../frontend
npm install
```

---

## 🚀 Executar a Aplicação

### Backend (Porta 3000)

```bash
cd backend
npm run dev
```

Saída esperada:
```
Servidor rodando em http://localhost:3000
Conexão bem-sucedida com o banco de dados!
```

### Frontend (Porta 5173 padrão do Vite)

Em outro terminal:

```bash
cd frontend
npm run dev
```

Acesse em: **http://localhost:5173**

---

## 📡 Endpoints da API

### **GET /tarefas**
Lista todas as tarefas.

**Exemplo:**
```http
GET http://localhost:3000/tarefas
```

### **GET /tarefas/:id**
Obtém uma tarefa específica pelo ID.

**Exemplo:**
```http
GET http://localhost:3000/tarefas/1
```

---

### **POST /tarefas**
Cria uma nova tarefa.

**Exemplo:**
```http
POST http://localhost:3000/tarefas
Content-Type: application/json

{
  "descricao": "Completar projeto",
  "descricaoDetalhada": "Projeto de desenvolvimento web",
  "categoriaId": null
}
```

**Resposta:**
```json
{
  "mensagem": "Tarefa criada com sucesso!",
  "tarefa": {
    "id": 2,
    "descricao": "Completar projeto"
  }
}
```

---

### **PATCH /tarefas/:id**
Atualiza uma tarefa existente (parcialmente).

**Exemplo:**
```http
PATCH http://localhost:3000/tarefas/1
Content-Type: application/json

{
  "descricao": "Estudar React avançado",
  "concluida": true
}
```

---

### **DELETE /tarefas/:id**
Remove uma tarefa.

**Exemplo:**
```http
DELETE http://localhost:3000/tarefas/1
```

---

## 🎨 Características do Frontend

- **Design moderno** com Tailwind CSS
- **Interface responsiva** (desktop, tablet, mobile)
- **Lista de tarefas interativa**:
  - ✅ Adicionar tarefas
  - ✅ Marcar como concluída
  - ✅ Excluir tarefas
  - ✅ Listar todas as tarefas
- **Feedback visual** com mensagens de erro

---

## 🗄️ Modelo de Dados (Prisma)

### **Task** (Tarefas)
- `id` (Int) - ID único
- `title` (String) - Título da tarefa
- `description` (String?)- Descrição detalhada
- `completed` (Boolean) - Status de conclusão
- `createdAt` (DateTime) - Data de criação
- `categoryId` (Int?) - ID da categoria (opcional)
- `category` (Relation) - Relacionamento com Category

### **Category** (Categorias)
- `id` (Int) - ID único
- `name` (String) - Nome da categoria (único)
- `tasks` (Relation) - Array de tarefas

---

## 🔍 Testes (Postman/Insomnia)

Para testar os endpoints, importe as requisições abaixo em **Postman** ou **Insomnia**:

[Arquivo de exportação de requisições](./backend/requests.json) (se disponível)

---

## 📦 Dependências Principais

### Backend
- `express` - Framework web
- `@prisma/client` - ORM para banco de dados
- `cors` - Proteção de origem cruzada
- `dotenv` - Variáveis de ambiente

### Frontend
- `react` - Biblioteca UI
- `tailwindcss` - Framework CSS
- `vite` - Bundler rápido

---

## 🐛 Troubleshooting

### **Erro de conexão com MySQL**
- Verifique se o servidor MySQL está rodando
- Confirme as credenciais em `.env`
- Teste a conexão: `mysql -u root -p -h localhost`

### **Prisma Client não encontrado**
```bash
npx prisma generate
```

### **Porta 3000 ou 5173 já em uso**
```bash
# Mudar porta do backend em src/server.js
const PORT = 3001;

# Mudar porta do frontend em vite.config.js
server: {
  port: 5174
}
```

---

## 📝 Notas de Desenvolvimento

- A aplicação usa **async/await** para operações assíncronas
- O banco de dados está configurado para **MySQL**
- Estilo global com **Tailwind CSS**
- Rotas da API seguem padrão **REST**

---

## 📧 Contato

**Aluno:** Jhenifer Salatti  
**Turma:** 2º Bimestre | Desenvolvimento Web Semestre 2  
**Professor:** (Conforme especificado)

---

## 📄 Licença

Este projeto é fornecido como trabalho acadêmico.

---

**Última atualização:** 8 de maio de 2026
