require('dotenv').config(); // carrega as variáveis do arquivo .env

const app = require('./app');
const conectarBanco = require('./config/database');

const PORT = process.env.PORT || 3000;

conectarBanco()
  .then(() => {
    app.listen(PORT, () => console.log(`🚀 API rodando em http://localhost:${PORT}/api`));
  })
  .catch((erro) => {
    console.error('❌ Falha ao conectar no MongoDB:', erro.message);
    process.exit(1);
  });
