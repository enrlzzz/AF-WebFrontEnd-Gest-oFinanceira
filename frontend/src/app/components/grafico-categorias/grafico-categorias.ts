import { Component, ElementRef, OnDestroy, effect, input, output, viewChild } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { Chart, ArcElement, Legend, PieController, Tooltip } from 'chart.js';
import { CORES_CATEGORIAS, TotalPorCategoria } from '../../models/movimentacao';

// Registra apenas as partes do Chart.js usadas pelo gráfico de pizza
Chart.register(PieController, ArcElement, Tooltip, Legend);

// BÔNUS: gráfico de pizza com o total por categoria
@Component({
  selector: 'app-grafico-categorias',
  imports: [CurrencyPipe],
  templateUrl: './grafico-categorias.html',
  styleUrl: './grafico-categorias.css',
})
export class GraficoCategorias implements OnDestroy {
  dados = input.required<TotalPorCategoria[]>();
  tipo = input.required<'despesa' | 'receita'>();
  tipoChange = output<'despesa' | 'receita'>();

  canvas = viewChild<ElementRef<HTMLCanvasElement>>('canvas');
  private grafico?: Chart<'pie'>;

  constructor() {
    // Redesenha o gráfico sempre que os dados mudarem
    effect(() => this.desenhar(this.dados()));
  }

  total(): number {
    return this.dados().reduce((soma, d) => soma + d.total, 0);
  }

  private desenhar(dados: TotalPorCategoria[]): void {
    const el = this.canvas()?.nativeElement;
    if (!el) return;

    this.grafico?.destroy();
    this.grafico = new Chart(el, {
      type: 'pie',
      data: {
        labels: dados.map((d) => d.categoria),
        datasets: [
          {
            data: dados.map((d) => d.total),
            backgroundColor: dados.map((d) => CORES_CATEGORIAS[d.categoria] ?? '#64748b'),
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { position: 'right' },
          tooltip: {
            callbacks: {
              label: (ctx) =>
                `${ctx.label}: ${Number(ctx.raw).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}`,
            },
          },
        },
      },
    });
  }

  ngOnDestroy(): void {
    this.grafico?.destroy();
  }
}
