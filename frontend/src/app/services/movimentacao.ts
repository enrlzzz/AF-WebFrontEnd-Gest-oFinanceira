import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { Movimentacao, Resumo, TotalPorCategoria } from '../models/movimentacao';

// Serviço único responsável por conversar com a API REST
@Injectable({ providedIn: 'root' })
export class MovimentacaoService {
  private http = inject(HttpClient);
  private readonly apiUrl = 'http://localhost:3000/api/movimentacoes';

  listar(tipo?: string, categoria?: string): Observable<Movimentacao[]> {
    let params = new HttpParams();
    if (tipo) params = params.set('tipo', tipo);
    if (categoria) params = params.set('categoria', categoria);
    return this.http.get<Movimentacao[]>(this.apiUrl, { params });
  }

  buscarPorId(id: string): Observable<Movimentacao> {
    return this.http.get<Movimentacao>(`${this.apiUrl}/${id}`);
  }

  criar(movimentacao: Movimentacao): Observable<Movimentacao> {
    return this.http.post<Movimentacao>(this.apiUrl, movimentacao);
  }

  atualizar(id: string, movimentacao: Movimentacao): Observable<Movimentacao> {
    return this.http.put<Movimentacao>(`${this.apiUrl}/${id}`, movimentacao);
  }

  remover(id: string): Observable<{ mensagem: string }> {
    return this.http.delete<{ mensagem: string }>(`${this.apiUrl}/${id}`);
  }

  resumo(): Observable<Resumo> {
    return this.http.get<Resumo>(`${this.apiUrl}/resumo`);
  }

  porCategoria(tipo: string): Observable<TotalPorCategoria[]> {
    return this.http.get<TotalPorCategoria[]>(`${this.apiUrl}/por-categoria`, {
      params: { tipo },
    });
  }
}
