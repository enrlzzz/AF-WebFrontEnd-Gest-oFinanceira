const express = require('express');
const cors = require('cors');
const movimentacaoRoutes = require('./routes/movimentacaoRoutes');
const { listarCategorias } = require('./controllers/movimentacaoController');

const app = express();

app.use(cors());          // libera o Angular (localhost:4200) a chamar a API
app.use(express.json());  // permite ler JSON no corpo das requisições

app.get('/api', (req, res) => res.json({ mensagem: 'API Gestor Financeiro no ar 🚀' }));
app.get('/api/categorias', listarCategorias);
app.use('/api/movimentacoes', movimentacaoRoutes);

// Rota não encontrada
app.use((req, res) => res.status(404).json({ mensagem: 'Rota não encontrada' }));

module.exports = app;
