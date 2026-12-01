import { Component, OnInit, inject, signal } from '@angular/core';
import { MovimentacaoService } from './services/movimentacao';
import { Movimentacao, Resumo, TotalPorCategoria } from './models/movimentacao';
import { ResumoSaldo } from './components/resumo-saldo/resumo-saldo';
import { MovimentacaoForm } from './components/movimentacao-form/movimentacao-form';
import { MovimentacaoLista } from './components/movimentacao-lista/movimentacao-lista';
import { GraficoCategorias } from './components/grafico-categorias/grafico-categorias';

// Componente principal: busca os dados no serviço e distribui para os componentes filhos
@Component({
  selector: 'app-root',
  imports: [ResumoSaldo, MovimentacaoForm, MovimentacaoLista, GraficoCategorias],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnInit {
  private service = inject(MovimentacaoService);

  movimentacoes = signal<Movimentacao[]>([]);
  resumo = signal<Resumo>({ receitas: 0, despesas: 0, saldo: 0 });
  dadosGrafico = signal<TotalPorCategoria[]>([]);
  emEdicao = signal<Movimentacao | null>(null);
  erro = signal('');

  // Filtros ativos
  filtroTipo = signal('');
  filtroCategoria = signal('');
  tipoGrafico = signal<'despesa' | 'receita'>('despesa');

  ngOnInit(): void {
    this.carregarTudo();
  }

  carregarTudo(): void {
    this.carregarLista();
    this.service.resumo().subscribe({
      next: (r) => this.resumo.set(r),
      error: () => this.erro.set('Não foi possível conectar à API. Ela está rodando na porta 3000?'),
    });
    this.carregarGrafico();
  }

  carregarLista(): void {
    this.service.listar(this.filtroTipo(), this.filtroCategoria()).subscribe({
      next: (lista) => {
        this.movimentacoes.set(lista);
        this.erro.set('');
      },
      error: () => this.erro.set('Não foi possível conectar à API. Ela está rodando na porta 3000?'),
    });
  }

  carregarGrafico(): void {
    this.service.porCategoria(this.tipoGrafico()).subscribe((d) => this.dadosGrafico.set(d));
  }

  // Recebe o evento "salvar" do formulário: cria (POST) ou atualiza (PUT)
  salvar(mov: Movimentacao): void {
    const editando = this.emEdicao();
    const requisicao = editando?._id
      ? this.service.atualizar(editando._id, mov)
      : this.service.criar(mov);

    requisicao.subscribe({
      next: () => {
        this.emEdicao.set(null);
        this.carregarTudo();
      },
      error: (e) => alert(e.error?.mensagem ?? 'Erro ao salvar'),
    });
  }

  editar(mov: Movimentacao): void {
    this.emEdicao.set(mov);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  cancelarEdicao(): void {
    this.emEdicao.set(null);
  }

  excluir(mov: Movimentacao): void {
    if (!mov._id || !confirm(`Excluir "${mov.descricao}"?`)) return;
    this.service.remover(mov._id).subscribe(() => this.carregarTudo());
  }

  filtrar(filtro: { tipo: string; categoria: string }): void {
    this.filtroTipo.set(filtro.tipo);
    this.filtroCategoria.set(filtro.categoria);
    this.carregarLista();
  }

  trocarTipoGrafico(tipo: 'despesa' | 'receita'): void {
    this.tipoGrafico.set(tipo);
    this.carregarGrafico();
  }
}
