# Frontend - SPA de Tarefas em React

## 📋 Visão Geral

Aplicação **Single Page Application (SPA)** desenvolvida com **React** e **Tailwind CSS** para gerenciar tarefas. Interface moderna e responsiva que se conecta à API REST do backend.

## 🎨 Características

- ✅ **Lista de tarefas** em tempo real
- ✅ **Adicionar tarefas** via formulário
- ✅ **Marcar como concluída** com um clique
- ✅ **Excluir tarefas** individualmente
- ✅ **Design responsivo** (mobile-first)
- ✅ **Estilos com Tailwind CSS**

## ⚙️ Instalação

### 1. Instalar dependências
```bash
npm install
```

### 2. Configurar variáveis de ambiente
Crie/edite `.env.local` ou `.env`:

```env
VITE_API_URL=http://localhost:3000
```

## 🚀 Executar

### Desenvolvimento
```bash
npm run dev
```

A aplicação estará disponível em: **http://localhost:5173**

### Build para produção
```bash
npm run build
```

### Preview da build
```bash
npm run preview
```

## 📁 Estrutura de Pastas

```
frontend/
├── src/
│   ├── App.jsx          # Componente principal (lista de tarefas)
│   ├── App.css          # Estilos específicos da app
│   ├── index.css        # Estilos globais (Tailwind)
│   ├── main.jsx         # Ponto de entrada React
│   └── assets/          # Imagens e assets
├── public/              # Arquivos públicos
├── index.html           # HTML principal
├── vite.config.js       # Configuração Vite + Tailwind
├── package.json         # Dependências
├── .env                 # Variáveis de ambiente
└── eslint.config.js     # Configuração do linter
```

## 🔌 Integração com Backend

O componente `App.jsx` se conecta à API em `http://localhost:3000`:

```javascript
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

// Buscar tarefas
const response = await fetch(`${API_URL}/tarefas`);

// Criar tarefa
await fetch(`${API_URL}/tarefas`, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ descricao: "Minha tarefa" })
});
```

## 🎯 Componentes React

### App.jsx
Componente principal que:
- Gerencia estado das tarefas com `useState`
- Busca dados da API com `useEffect`
- Renderiza a lista de tarefas
- Trata formulário e ações (adicionar, marcar, excluir)

**Estados gerenciados:**
- `tarefas` - Lista de tarefas
- `descricao` - Input do formulário
- `error` - Mensagens de erro
- `loading` - Estado de carregamento

**Funções principais:**
- `fetchTarefas()` - Busca tarefas da API
- `handleSubmit()` - Submete nova tarefa
- `toggleConcluida()` - Marca como concluída
- `excluirTarefa()` - Remove uma tarefa

## 🎨 Estilos Tailwind CSS

### Cores utilizadas
- **Sky (azul)**: Principal
- **Slate (cinza)**: Neutro
- **Emerald (verde)**: Sucesso
- **Red (vermelho)**: Perigo

### Classes principais
- Containers: `rounded-3xl`, `p-8`, `shadow-xl`
- Botões: `rounded-2xl`, `px-4`, `py-3`, `transition`
- Texto: `text-lg`, `font-semibold`, `text-slate-900`

## ✅ Scripts npm

- `npm run dev` - Inicia servidor de desenvolvimento
- `npm run build` - Cria build para produção
- `npm run preview` - Visualiza build em produção
- `npm run lint` - Valida sintaxe com ESLint

## 🐛 Troubleshooting

### Erro "Failed to fetch from API"
```
Verifique se:
1. Backend está rodando em http://localhost:3000
2. VITE_API_URL está correto em .env
3. CORS está habilitado no backend
```

### Vite não está recarregando
```bash
# Limpe cache
npm run dev -- --force
```

### Porta 5173 já em uso
```bash
# Configure porta customizada
npm run dev -- --port 5174
```

## 📱 Responsividade

A aplicação é responsiva com breakpoints Tailwind:
- **sm**: 640px
- **md**: 768px
- **lg**: 1024px
- **xl**: 1280px

## 🔄 Fluxo de Dados

```
User → UI Form → handleSubmit() → POST /tarefas → Backend
                                                    ↓
Display Error ← fetchTarefas() ← GET /tarefas ← Backend
```

---

**Desenvolvido com React + Vite + Tailwind CSS**
