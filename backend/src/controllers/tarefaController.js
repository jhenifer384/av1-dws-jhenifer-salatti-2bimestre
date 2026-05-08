import * as TarefaModel from "../models/tarefaModel.js";

function formatarTarefa(tarefa) {
  return {
    id: tarefa.id,
    descricao: tarefa.title,
    descricaoDetalhada: tarefa.description,
    concluida: tarefa.completed,
    criadoEm: tarefa.createdAt,
    categoria: tarefa.category
      ? { id: tarefa.category.id, nome: tarefa.category.name }
      : null
  };
}

export async function listarTarefas(req, res) {
  const tarefas = await TarefaModel.obterTodasTarefas();
  res.json(tarefas.map(formatarTarefa));
}

export async function obterTarefa(req, res) {
  const idNumero = Number(req.params.id);
  if (Number.isNaN(idNumero)) {
    return res.status(400).json({ erro: "ID inválido" });
  }

  const tarefa = await TarefaModel.obterTarefaPorId(idNumero);
  if (!tarefa) {
    return res.status(404).json({ erro: "Tarefa não encontrada" });
  }

  res.json(formatarTarefa(tarefa));
}

export async function criarTarefa(req, res) {
  const { descricao, descricaoDetalhada, categoriaId } = req.body;

  if (typeof descricao !== "string" || descricao.trim() === "") {
    return res.status(400).json({ erro: "Descrição é obrigatória" });
  }

  const tarefaCriada = await TarefaModel.criarNovaTarefa(
    descricao,
    descricaoDetalhada,
    categoriaId
  );

  res.status(201).json({
    mensagem: "Tarefa criada com sucesso!",
    tarefa: formatarTarefa(tarefaCriada)
  });
}

export async function atualizarTarefa(req, res) {
  const idNumero = Number(req.params.id);
  const { descricao, descricaoDetalhada, concluida, categoriaId } = req.body;

  if (Number.isNaN(idNumero)) {
    return res.status(400).json({ erro: "ID inválido" });
  }

  if (
    descricao !== undefined &&
    (typeof descricao !== "string" || descricao.trim() === "")
  ) {
    return res.status(400).json({ erro: "Descrição inválida" });
  }

  if (concluida !== undefined && typeof concluida !== "boolean") {
    return res.status(400).json({ erro: "concluida deve ser boolean" });
  }

  try {
    const tarefaAtualizada = await TarefaModel.atualizarTarefa(
      idNumero,
      descricao,
      descricaoDetalhada,
      concluida,
      categoriaId
    );

    res.json({
      mensagem: "Tarefa atualizada com sucesso!",
      tarefa: formatarTarefa(tarefaAtualizada)
    });
  } catch (error) {
    res.status(404).json({ erro: "Tarefa não encontrada" });
  }
}

export async function excluirTarefa(req, res) {
  const idNumero = Number(req.params.id);
  if (Number.isNaN(idNumero)) {
    return res.status(400).json({ erro: "ID inválido" });
  }

  try {
    const tarefaRemovida = await TarefaModel.excluirTarefa(idNumero);
    res.json({
      mensagem: "Tarefa excluída com sucesso!",
      tarefa: formatarTarefa(tarefaRemovida)
    });
  } catch (error) {
    res.status(404).json({ erro: "Tarefa não encontrada" });
  }
}
