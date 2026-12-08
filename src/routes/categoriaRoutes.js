// ROTA: recebe a requisicao HTTP e chama o controller.
//
// H06 e H07: use o tarefaRoutes.js como modelo.

const express = require("express");
const categoriaController = require("../controllers/categoriaController");
const validarId = require("../middlewares/validarId");

const router = express.Router();

// H06 — a rota GET / entra aqui.

// H07 — a rota GET /:id entra aqui.

module.exports = router;
