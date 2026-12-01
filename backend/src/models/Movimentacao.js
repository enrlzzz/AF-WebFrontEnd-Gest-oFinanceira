const mongoose = require('mongoose');

// Categorias aceitas pelo sistema (o front usa a mesma lista)
const CATEGORIAS = [
  'Salário',
  'Freelance',
  'Investimentos',
  'Alimentação',
  'Moradia',
  'Transporte',
  'Saúde',
  'Educação',
  'Lazer',
  'Outros',
];

const movimentacaoSchema = new mongoose.Schema(
  {
    descricao: {
      type: String,
      required: [true, 'A descrição é obrigatória'],
      trim: true,
    },
    valor: {
      type: Number,
      required: [true, 'O valor é obrigatório'],
      min: [0.01, 'O valor deve ser maior que zero'],
    },
    // receita = entrada de dinheiro | despesa = saída de dinheiro
    tipo: {
      type: String,
      enum: ['receita', 'despesa'],
      required: [true, 'O tipo é obrigatório'],
    },
    categoria: {
      type: String,
      enum: CATEGORIAS,
      required: [true, 'A categoria é obrigatória'],
    },
    data: {
      type: Date,
      required: [true, 'A data é obrigatória'],
    },
  },
  { timestamps: true } // cria createdAt e updatedAt automaticamente
);

module.exports = mongoose.model('Movimentacao', movimentacaoSchema);
module.exports.CATEGORIAS = CATEGORIAS;
