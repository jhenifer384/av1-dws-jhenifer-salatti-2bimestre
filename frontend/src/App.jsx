import { useEffect, useState } from "react";
import "./App.css";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

function App() {
  const [tarefas, setTarefas] = useState([]);
  const [descricao, setDescricao] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchTarefas();
  }, []);

  async function fetchTarefas() {
    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/tarefas`);
      const data = await response.json();
      setTarefas(data);
    } catch (err) {
      console.error(err);
      setError("Não foi possível carregar as tarefas.");
    } finally {
      setLoading(false);
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    if (!descricao.trim()) {
      setError("Digite a descrição da tarefa.");
      return;
    }

    try {
      const response = await fetch(`${API_URL}/tarefas`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ descricao: descricao.trim() })
      });

      if (!response.ok) {
        const result = await response.json();
        throw new Error(result.erro || "Erro ao criar tarefa.");
      }

      setDescricao("");
      fetchTarefas();
    } catch (err) {
      setError(err.message);
    }
  }

  async function toggleConcluida(tarefa) {
    try {
      await fetch(`${API_URL}/tarefas/${tarefa.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ concluida: !tarefa.concluida })
      });
      fetchTarefas();
    } catch (err) {
      console.error(err);
      setError("Não foi possível atualizar a tarefa.");
    }
  }

  async function excluirTarefa(id) {
    try {
      await fetch(`${API_URL}/tarefas/${id}`, {
        method: "DELETE"
      });
      fetchTarefas();
    } catch (err) {
      console.error(err);
      setError("Não foi possível excluir a tarefa.");
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 py-10">
      <div className="mx-auto w-full max-w-4xl rounded-3xl border border-slate-200 bg-white/90 p-8 shadow-xl shadow-slate-200/80 backdrop-blur-sm">
        <header className="mb-8 flex flex-col gap-4 text-center">
          <div className="mx-auto inline-flex rounded-full bg-sky-100 px-4 py-2 text-sm font-semibold text-sky-700">
            Projeto AV1 DSW - Lista de Tarefas
          </div>
          <h1 className="text-4xl font-semibold text-slate-950">Meu painel de tarefas</h1>
          <p className="max-w-2xl text-slate-600">
            Cadastre, liste, marque como concluída e remova tarefas. A aplicação usa
            React no front-end e Node/Express + Prisma no back-end.
          </p>
        </header>

        <section className="mb-8 rounded-3xl bg-slate-50 p-6 shadow-sm ring-1 ring-slate-200">
          <form onSubmit={handleSubmit} className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <label className="sr-only" htmlFor="descricao">
              Descrição da tarefa
            </label>
            <input
              id="descricao"
              type="text"
              value={descricao}
              onChange={(e) => setDescricao(e.target.value)}
              placeholder="Nova tarefa..."
              className="min-w-0 flex-1 rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-900 shadow-sm outline-none transition focus:border-sky-400 focus:ring-4 focus:ring-sky-100"
            />
            <button
              type="submit"
              className="rounded-2xl bg-sky-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-sky-700"
            >
              Adicionar
            </button>
          </form>

          {error && <p className="mt-4 text-sm text-red-600">{error}</p>}
        </section>

        <section className="space-y-4">
          <div className="flex flex-col gap-2 rounded-3xl border border-slate-200 bg-slate-50 p-6">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.25em] text-slate-500">Tarefas</p>
                <h2 className="text-2xl font-semibold text-slate-950">Lista atual</h2>
              </div>
              <p className="text-sm text-slate-500">{tarefas.length} tarefas cadastradas</p>
            </div>
            {loading ? (
              <div className="rounded-3xl bg-white p-8 text-center text-slate-500 shadow-sm">
                Carregando tarefas...
              </div>
            ) : tarefas.length === 0 ? (
              <div className="rounded-3xl bg-white p-8 text-center text-slate-500 shadow-sm">
                Nenhuma tarefa encontrada. Adicione a primeira tarefa acima.
              </div>
            ) : (
              <div className="space-y-3">
                {tarefas.map((tarefa) => (
                  <article
                    key={tarefa.id}
                    className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md"
                  >
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <p className="text-lg font-semibold text-slate-900">{tarefa.descricao}</p>
                        <p className="text-sm text-slate-500">Criada em: {new Date(tarefa.criadoEm).toLocaleString()}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => toggleConcluida(tarefa)}
                          className={`rounded-full px-4 py-2 text-sm font-semibold transition ${tarefa.concluida ? "bg-emerald-600 text-white hover:bg-emerald-700" : "bg-slate-100 text-slate-700 hover:bg-slate-200"}`}
                        >
                          {tarefa.concluida ? "Concluída" : "Marcar"}
                        </button>
                        <button
                          onClick={() => excluirTarefa(tarefa.id)}
                          className="rounded-full bg-red-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-700"
                        >
                          Excluir
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}

export default App;
