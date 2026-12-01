export type TipoMovimentacao = 'receita' | 'despesa';

// Formato de uma movimentação, igual ao que a API devolve
export interface Movimentacao {
  _id?: string;
  descricao: string;
  valor: number;
  tipo: TipoMovimentacao;
  categoria: string;
  data: string; // formato ISO (ex.: 2025-11-05)
}

export interface Resumo {
  receitas: number;
  despesas: number;
  saldo: number;
}

export interface TotalPorCategoria {
  categoria: string;
  total: number;
}

// Cada categoria tem uma cor fixa: usada na lista, nos filtros e no gráfico de pizza
export const CORES_CATEGORIAS: Record<string, string> = {
  'Salário': '#16a34a',
  'Freelance': '#0d9488',
  'Investimentos': '#2563eb',
  'Alimentação': '#ea580c',
  'Moradia': '#7c3aed',
  'Transporte': '#0891b2',
  'Saúde': '#dc2626',
  'Educação': '#ca8a04',
  'Lazer': '#db2777',
  'Outros': '#64748b',
};

export const CATEGORIAS = Object.keys(CORES_CATEGORIAS);
