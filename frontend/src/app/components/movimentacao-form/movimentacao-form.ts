import { Component, effect, inject, input, output } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CATEGORIAS, Movimentacao } from '../../models/movimentacao';

// Formulário usado tanto para cadastrar quanto para editar uma movimentação
@Component({
  selector: 'app-movimentacao-form',
  imports: [ReactiveFormsModule],
  templateUrl: './movimentacao-form.html',
  styleUrl: './movimentacao-form.css',
})
export class MovimentacaoForm {
  private fb = inject(FormBuilder);

  movimentacao = input<Movimentacao | null>(null); // preenchido quando estamos editando
  salvar = output<Movimentacao>();
  cancelar = output<void>();

  categorias = CATEGORIAS;

  form = this.fb.nonNullable.group({
    descricao: ['', Validators.required],
    valor: [0, [Validators.required, Validators.min(0.01)]],
    tipo: ['despesa' as 'receita' | 'despesa', Validators.required],
    categoria: ['', Validators.required],
    data: [this.hoje(), Validators.required],
  });

  constructor() {
    // Sempre que o "movimentacao" mudar, preenche (ou limpa) o formulário
    effect(() => {
      const mov = this.movimentacao();
      if (mov) {
        this.form.setValue({
          descricao: mov.descricao,
          valor: mov.valor,
          tipo: mov.tipo,
          categoria: mov.categoria,
          data: mov.data.substring(0, 10),
        });
      } else {
        this.limpar();
      }
    });
  }

  enviar(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.salvar.emit(this.form.getRawValue());
    if (!this.movimentacao()) this.limpar();
  }

  limpar(): void {
    this.form.reset({ descricao: '', valor: 0, tipo: 'despesa', categoria: '', data: this.hoje() });
  }

  private hoje(): string {
    // usa a data local (toISOString usaria UTC e mudaria o dia depois das 21h no Brasil)
    const d = new Date();
    const mes = String(d.getMonth() + 1).padStart(2, '0');
    const dia = String(d.getDate()).padStart(2, '0');
    return `${d.getFullYear()}-${mes}-${dia}`;
  }
}
