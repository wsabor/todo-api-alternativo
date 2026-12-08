const express = require("express");
const tarefaRoutes = require("./tarefaRoutes");
const categoriaRoutes = require("./categoriaRoutes");

const router = express.Router();

router.use("/tarefas", tarefaRoutes);
// H06 — tire o // da linha abaixo:
// router.use("/categorias", categoriaRoutes);

module.exports = router;
