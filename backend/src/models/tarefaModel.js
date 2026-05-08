import { prisma } from "../config/prisma.js";

export async function obterTodasTarefas() {
  return prisma.task.findMany({
    include: { category: true },
    orderBy: { createdAt: "desc" }
  });
}

export async function obterTarefaPorId(id) {
  return prisma.task.findUnique({
    where: { id },
    include: { category: true }
  });
}

export async function criarNovaTarefa(titulo, descricao, categoriaId) {
  return prisma.task.create({
    data: {
      title: titulo.trim(),
      description: descricao?.trim() || null,
      completed: false,
      categoryId: categoriaId || null
    },
    include: { category: true }
  });
}

export async function atualizarTarefa(id, titulo, descricao, concluida, categoriaId) {
  const dados = {};

  if (titulo !== undefined) {
    dados.title = titulo.trim();
  }

  if (descricao !== undefined) {
    dados.description = descricao?.trim() || null;
  }

  if (concluida !== undefined) {
    dados.completed = concluida;
  }

  if (categoriaId !== undefined) {
    dados.categoryId = categoriaId || null;
  }

  return prisma.task.update({
    where: { id },
    data: dados,
    include: { category: true }
  });
}

export async function excluirTarefa(id) {
  return prisma.task.delete({
    where: { id },
    include: { category: true }
  });
}
