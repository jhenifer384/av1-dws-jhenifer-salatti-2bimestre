# 📖 Guia de Configuração Completo

Este guia passo-a-passo vai ajudá-lo a configurar e executar a aplicação completa.

---

## ✅ Pré-requisitos

- **Node.js** (v18+) - [Baixar](https://nodejs.org/)
- **MySQL** (v5.7+) - [Baixar](https://www.mysql.com/)
- **Git** - [Baixar](https://git-scm.com/)
- Editor: **VS Code** recomendado

---

## 🔨 Passo 1: Preparar o Banco de Dados

### 1.1 Inicie o MySQL

**Windows:**
```bash
# Se instalado como serviço
net start MySQL80

# Ou via prompt de comando
mysqld
```

**Mac/Linux:**
```bash
brew services start mysql
# ou
sudo service mysql start
```

### 1.2 Conecte ao MySQL e crie o banco

```bash
mysql -u root -p
```

**Digite sua senha MySQL (pressione Enter se não houver)**

Dentro do MySQL:
```sql
CREATE DATABASE IF NOT EXISTS db_DSW_jhenifer_rodrigues_salatti_3TIA;
SHOW DATABASES;
EXIT;
```

---

## 🖥️ Passo 2: Configurar Backend

### 2.1 Navegue para a pasta backend

```bash
cd av1-dws-jhenifer-salatti-2bimestre/backend
```

### 2.2 Configure o arquivo `.env`

Abra `backend/.env` e confirme:

```env
DATABASE_URL="mysql://root:@localhost:3306/db_DSW_jhenifer_rodrigues_salatti_3TIA"
PORT=3000
```

**Ajuste se necessário:**
- `root` → seu usuário MySQL
- `` → sua senha (vazio se não houver)
- `localhost:3306` → seu servidor MySQL
- `db_DSW...` → nome do banco criado

### 2.3 Instale dependências

```bash
npm install
```

Aguarde até ver: ✓ `up to date`

### 2.4 Gere Prisma Client

```bash
npx prisma generate
```

Saída esperada:
```
✔ Generated Prisma Client (v7.7.0) to .\node_modules\@prisma\client
```

### 2.5 Crie as tabelas no banco

```bash
npx prisma migrate dev --name init
```

Aceite as opções padrão (pressione Enter).

**Saída esperada:**
```
✔ Your database has been successfully initialized!
✔ Generated migration file `./prisma/migrations/20260508_init/migration.sql`
✔ Prisma Client has been generated
```

---

## 🎨 Passo 3: Configurar Frontend

### 3.1 Abra novo terminal e navegue

```bash
cd av1-dws-jhenifer-salatti-2bimestre/frontend
```

### 3.2 Confirme `.env`

Verifique se `frontend/.env` contém:

```env
VITE_API_URL=http://localhost:3000
```

### 3.3 Instale dependências

```bash
npm install
```

Aguarde até ver: ✓ `up to date, audited XXX packages`

---

## 🚀 Passo 4: Executar a Aplicação

### **Terminal 1 - Backend:**

```bash
cd av1-dws-jhenifer-salatti-2bimestre/backend
npm run dev
```

**Saída esperada:**
```
> av1-dsw-jhenifer-salatti-2bimestre-backend@1.0.0 dev
> nodemon src/server.js

[nodemon] 3.1.14
[nodemon] to restart at any time, type `rs`
[nodemon] watching path(s): src/**/* .env
[nodemon] watching extensions: js,json
Servidor rodando em http://localhost:3000
Conexão bem-sucedida com o banco de dados!
```

### **Terminal 2 - Frontend:**

```bash
cd av1-dws-jhenifer-salatti-2bimestre/frontend
npm run dev
```

**Saída esperada:**
```
> frontend@0.0.0 dev
> vite

  ➜  Local:   http://localhost:5173/
```

### 🌐 Acesse a Aplicação

Abra seu navegador em: **http://localhost:5173**

---

## ✨ Testando a Funcionalidade

### 1. **Adicionar Tarefa**
- Digite "Minha primeira tarefa" no campo
- Clique em "Adicionar"
- Veja a tarefa aparecer na lista

### 2. **Marcar como Concluída**
- Clique no botão "Marcar" (ou "Concluída" se já feita)
- Observe a mudança de cor

### 3. **Excluir Tarefa**
- Clique no botão "Excluir" em vermelho
- A tarefa será removida

---

## 🧪 Testar API com Postman/Insomnia

### Criar Tarefa (POST)
```
POST http://localhost:3000/tarefas
Content-Type: application/json

{
  "descricao": "Aprender Prisma"
}
```

### Listar Tarefas (GET)
```
GET http://localhost:3000/tarefas
```

### Atualizar Tarefa (PATCH)
```
PATCH http://localhost:3000/tarefas/1
Content-Type: application/json

{
  "concluida": true
}
```

### Deletar Tarefa (DELETE)
```
DELETE http://localhost:3000/tarefas/1
```

---

## 🛑 Parando a Aplicação

- **Terminal 1 (Backend):** Pressione `Ctrl + C`
- **Terminal 2 (Frontend):** Pressione `Ctrl + C`
- **MySQL:** 
  - Windows: `net stop MySQL80`
  - Mac/Linux: `brew services stop mysql`

---

## 🐛 Problemas Comuns

### ❌ "Port 3000 already in use"
```bash
# Encontre o processo na porta 3000
netstat -ano | findstr :3000

# Encerre o processo (Windows)
taskkill /PID <PID> /F

# Ou mude a porta em backend/src/server.js
const PORT = 3001;
```

### ❌ "Cannot find module @prisma/client"
```bash
cd backend
npm install @prisma/client
npx prisma generate
```

### ❌ "connection ECONNREFUSED"
- Verifique se MySQL está rodando
- Confirme `DATABASE_URL` em `.env`
- Teste: `mysql -u root -p`

### ❌ "Unexpected token export"
```bash
# Backend precisa usar ES Modules
# Verifique se package.json tem: "type": "module"

# Regenere o client
npx prisma generate
```

### ❌ "CORS error" no frontend
- Backend já tem CORS configurado
- Se persistir, edite `backend/src/app.js`:
```javascript
app.use(cors({
  origin: "http://localhost:5173"
}));
```

---

## 📊 Verificar Status

### Backend rodando?
```bash
curl http://localhost:3000
```

Deve retornar:
```json
{
  "mensagem": "API de tarefas funcionando!",
  "versao": "2.0",
  "arquitetura": "MVC"
}
```

### Frontend rodando?
Acesse: `http://localhost:5173`

Deve ver: Painel de tarefas com interface colorida

---

## 📁 Arquivos Importantes

- `backend/.env` - Credenciais MySQL
- `backend/prisma/schema.prisma` - Modelo de dados
- `backend/src/app.js` - Configuração Express
- `frontend/.env` - URL da API
- `frontend/src/App.jsx` - Componente principal

---

## 🎓 Próximas Etapas (Opcional)

1. **Adicionar autenticação** - JWT, bcrypt
2. **Validações** - Yup, Joi
3. **Testes** - Jest, Vitest
4. **Deploy** - Vercel (frontend), Render/Railway (backend)
5. **Mais modelos** - Usuários, Projetos, etc.

---

## 📞 Suporte

Se encontrar problemas:

1. Verifique a console (F12 no navegador)
2. Veja os logs do terminal backend
3. Confirme MySQL está rodando
4. Limpe cache: `npm cache clean --force`
5. Reinstale: `rm -rf node_modules package-lock.json && npm install`

---

**Tudo pronto! Sua aplicação está funcionando. 🎉**

Boa sorte com o projeto!
