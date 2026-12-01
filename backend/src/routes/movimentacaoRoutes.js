const express = require('express');
const controller = require('../controllers/movimentacaoController');

const router = express.Router();

// Rotas fixas vêm ANTES de "/:id" para o Express não confundir "resumo" com um id
router.get('/resumo', controller.resumo);
router.get('/por-categoria', controller.porCategoria);

router.get('/', controller.listar);          // Read (todos)
router.get('/:id', controller.buscarPorId);  // Read (um)
router.post('/', controller.criar);          // Create
router.put('/:id', controller.atualizar);    // Update
router.delete('/:id', controller.remover);   // Delete

module.exports = router;
