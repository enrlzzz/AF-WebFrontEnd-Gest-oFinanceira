const mongoose = require('mongoose');

// Conecta ao MongoDB usando a string do arquivo .env
async function conectarBanco() {
  const uri = process.env.MONGODB_URI;

  if (!uri) {
    throw new Error('MONGODB_URI não definida no arquivo .env');
  }

  await mongoose.connect(uri);
  console.log('✅ Conectado ao MongoDB');
}

module.exports = conectarBanco;
