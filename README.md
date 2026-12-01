# 💰 Gestor Financeiro Pessoal

Aplicação para controle financeiro pessoal: cadastro de **receitas e despesas**, com **categoria, data e valor**, listagem com **filtros e cores por categoria**, **saldo** atualizado e **gráfico de pizza** por categoria.

- **Frontend:** Angular (criado com Angular CLI) — componentes + serviço para consumir a API
- **Backend:** Node.js + Express — API REST
- **Banco:** MongoDB com Mongoose

```
Angular (localhost:4200)  ──HTTP/JSON──▶  API Node.js (localhost:3000)  ──Mongoose──▶  MongoDB
```

## 📁 Estrutura

```
gestor-financeiro/
├── backend/
│   ├── .env.example            # modelo das variáveis de ambiente
│   ├── requests.http           # testes rápidos da API
│   └── src/
│       ├── server.js           # carrega o .env, conecta no banco e sobe a API
│       ├── app.js              # configuração do Express (cors, json, rotas)
│       ├── config/database.js  # conexão com o MongoDB
│       ├── models/Movimentacao.js
│       ├── controllers/movimentacaoController.js
│       └── routes/movimentacaoRoutes.js
└── frontend/
    └── src/app/
        ├── models/movimentacao.ts          # interfaces + categorias e cores
        ├── services/movimentacao.ts        # serviço que consome a API
        ├── components/
        │   ├── resumo-saldo/               # receitas, despesas e saldo
        │   ├── movimentacao-form/          # cadastrar / editar
        │   ├── movimentacao-lista/         # lista, filtros e cores
        │   └── grafico-categorias/         # gráfico de pizza (bônus)
        └── app.ts / app.html               # componente principal
```

## ▶️ Como rodar

**Pré-requisitos:** Node.js 20+ e MongoDB (local ou Atlas).

### 1. Backend

```bash
cd backend
npm install
cp .env.example .env     # no Windows: copy .env.example .env
# edite o .env com a sua string do MongoDB, se necessário
npm run dev
```

A API sobe em `http://localhost:3000/api`.

### 2. Frontend

Em outro terminal:

```bash
cd frontend
npm install
npm start
```

Abra `http://localhost:4200`.

## 🔐 Variáveis de ambiente (`backend/.env`)

| Variável      | Exemplo                                         |
|---------------|-------------------------------------------------|
| `MONGODB_URI` | `mongodb://localhost:27017/gestor-financeiro`   |
| `PORT`        | `3000`                                          |

O `.env` está no `.gitignore` e **não vai para o GitHub**; o `.env.example` serve de modelo.

## 🔌 Endpoints da API

| Verbo  | Rota                                   | Descrição                        | Resposta |
|--------|----------------------------------------|----------------------------------|----------|
| GET    | `/api/movimentacoes`                   | Lista (filtros `?tipo=&categoria=`) | 200 |
| GET    | `/api/movimentacoes/:id`               | Busca uma movimentação           | 200 / 404 |
| POST   | `/api/movimentacoes`                   | Cria                             | 201 / 400 |
| PUT    | `/api/movimentacoes/:id`               | Atualiza                         | 200 / 400 / 404 |
| DELETE | `/api/movimentacoes/:id`               | Remove                           | 200 / 404 |
| GET    | `/api/movimentacoes/resumo`            | Receitas, despesas e saldo       | 200 |
| GET    | `/api/movimentacoes/por-categoria?tipo=despesa` | Totais para o gráfico de pizza | 200 |
| GET    | `/api/categorias`                      | Lista de categorias              | 200 |

Exemplo de corpo (POST/PUT):

```json
{
  "descricao": "Salário de novembro",
  "valor": 2500,
  "tipo": "receita",
  "categoria": "Salário",
  "data": "2025-11-05"
}
```

## ✅ Funcionalidades

- [x] Cadastrar, listar, editar e excluir movimentações (CRUD completo)
- [x] Classificação por tipo (receita/despesa), categoria, data e valor
- [x] Filtro por tipo e por categoria
- [x] Cor diferente para cada categoria (lista, filtros e gráfico)
- [x] Saldo, total de receitas e total de despesas
- [x] **Bônus:** gráfico de pizza por categoria (despesas ou receitas)
- [x] Validação no backend (Mongoose) e no frontend (Reactive Forms)
