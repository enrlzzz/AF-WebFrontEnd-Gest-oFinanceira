import { Component, input, output, signal } from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { CATEGORIAS, CORES_CATEGORIAS, Movimentacao } from '../../models/movimentacao';

// Lista as movimentações com filtros e cor por categoria
@Component({
  selector: 'app-movimentacao-lista',
  imports: [CurrencyPipe, DatePipe],
  templateUrl: './movimentacao-lista.html',
  styleUrl: './movimentacao-lista.css',
})
export class MovimentacaoLista {
  movimentacoes = input.required<Movimentacao[]>();
  editar = output<Movimentacao>();
  excluir = output<Movimentacao>();
  filtrar = output<{ tipo: string; categoria: string }>();

  categorias = CATEGORIAS;
  tipo = signal('');
  categoria = signal('');

  corDa(categoria: string): string {
    return CORES_CATEGORIAS[categoria] ?? '#64748b';
  }

  mudarTipo(valor: string): void {
    this.tipo.set(valor);
    this.emitirFiltro();
  }

  mudarCategoria(valor: string): void {
    // clicar de novo na mesma categoria remove o filtro
    this.categoria.set(this.categoria() === valor ? '' : valor);
    this.emitirFiltro();
  }

  limparFiltros(): void {
    this.tipo.set('');
    this.categoria.set('');
    this.emitirFiltro();
  }

  private emitirFiltro(): void {
    this.filtrar.emit({ tipo: this.tipo(), categoria: this.categoria() });
  }
}
