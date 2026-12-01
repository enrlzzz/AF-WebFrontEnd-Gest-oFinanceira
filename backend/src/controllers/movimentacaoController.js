const mongoose = require('mongoose');
const Movimentacao = require('../models/Movimentacao');
const { CATEGORIAS } = require('../models/Movimentacao');

// Verifica se o id recebido na URL é um ObjectId válido do MongoDB
const idValido = (id) => mongoose.Types.ObjectId.isValid(id);

// GET /api/movimentacoes?tipo=despesa&categoria=Lazer
async function listar(req, res) {
  try {
    const filtro = {};
    if (req.query.tipo) filtro.tipo = req.query.tipo;
    if (req.query.categoria) filtro.categoria = req.query.categoria;

    const movimentacoes = await Movimentacao.find(filtro).sort({ data: -1 });
    return res.status(200).json(movimentacoes);
  } catch (erro) {
    return res.status(500).json({ mensagem: 'Erro ao listar movimentações', erro: erro.message });
  }
}

// GET /api/movimentacoes/:id
async function buscarPorId(req, res) {
  const { id } = req.params;
  if (!idValido(id)) return res.status(400).json({ mensagem: 'ID inválido' });

  try {
    const movimentacao = await Movimentacao.findById(id);
    if (!movimentacao) return res.status(404).json({ mensagem: 'Movimentação não encontrada' });
    return res.status(200).json(movimentacao);
  } catch (erro) {
    return res.status(500).json({ mensagem: 'Erro ao buscar movimentação', erro: erro.message });
  }
}

// POST /api/movimentacoes
async function criar(req, res) {
  try {
    const nova = await Movimentacao.create(req.body);
    return res.status(201).json(nova);
  } catch (erro) {
    if (erro.name === 'ValidationError') {
      return res.status(400).json({ mensagem: 'Dados inválidos', erro: erro.message });
    }
    return res.status(500).json({ mensagem: 'Erro ao criar movimentação', erro: erro.message });
  }
}

// PUT /api/movimentacoes/:id
async function atualizar(req, res) {
  const { id } = req.params;
  if (!idValido(id)) return res.status(400).json({ mensagem: 'ID inválido' });

  try {
    const atualizada = await Movimentacao.findByIdAndUpdate(id, req.body, {
      returnDocument: 'after', // devolve o documento já atualizado
      runValidators: true, // aplica as validações do schema também no update
    });
    if (!atualizada) return res.status(404).json({ mensagem: 'Movimentação não encontrada' });
    return res.status(200).json(atualizada);
  } catch (erro) {
    if (erro.name === 'ValidationError') {
      return res.status(400).json({ mensagem: 'Dados inválidos', erro: erro.message });
    }
    return res.status(500).json({ mensagem: 'Erro ao atualizar movimentação', erro: erro.message });
  }
}

// DELETE /api/movimentacoes/:id
async function remover(req, res) {
  const { id } = req.params;
  if (!idValido(id)) return res.status(400).json({ mensagem: 'ID inválido' });

  try {
    const removida = await Movimentacao.findByIdAndDelete(id);
    if (!removida) return res.status(404).json({ mensagem: 'Movimentação não encontrada' });
    return res.status(200).json({ mensagem: 'Movimentação removida com sucesso' });
  } catch (erro) {
    return res.status(500).json({ mensagem: 'Erro ao remover movimentação', erro: erro.message });
  }
}

// GET /api/movimentacoes/resumo -> total de receitas, despesas e saldo
async function resumo(req, res) {
  try {
    const totais = await Movimentacao.aggregate([
      { $group: { _id: '$tipo', total: { $sum: '$valor' } } },
    ]);

    const receitas = totais.find((t) => t._id === 'receita')?.total || 0;
    const despesas = totais.find((t) => t._id === 'despesa')?.total || 0;

    return res.status(200).json({ receitas, despesas, saldo: receitas - despesas });
  } catch (erro) {
    return res.status(500).json({ mensagem: 'Erro ao calcular resumo', erro: erro.message });
  }
}

// GET /api/movimentacoes/por-categoria?tipo=despesa -> dados do gráfico de pizza
async function porCategoria(req, res) {
  try {
    const filtro = req.query.tipo ? { tipo: req.query.tipo } : {};
    const dados = await Movimentacao.aggregate([
      { $match: filtro },
      { $group: { _id: '$categoria', total: { $sum: '$valor' } } },
      { $project: { _id: 0, categoria: '$_id', total: 1 } },
      { $sort: { total: -1 } },
    ]);
    return res.status(200).json(dados);
  } catch (erro) {
    return res.status(500).json({ mensagem: 'Erro ao agrupar por categoria', erro: erro.message });
  }
}

// GET /api/categorias
function listarCategorias(req, res) {
  return res.status(200).json(CATEGORIAS);
}

module.exports = { listar, buscarPorId, criar, atualizar, remover, resumo, porCategoria, listarCategorias };
