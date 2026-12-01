import { Component, input } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { Resumo } from '../../models/movimentacao';

// Mostra os totais de receitas, despesas e o saldo atual
@Component({
  selector: 'app-resumo-saldo',
  imports: [CurrencyPipe],
  templateUrl: './resumo-saldo.html',
  styleUrl: './resumo-saldo.css',
})
export class ResumoSaldo {
  resumo = input.required<Resumo>();
}
