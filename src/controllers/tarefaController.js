// CONTROLLER: recebe da rota, chama o service e devolve a resposta.
// Complete as lacunas ____ de cada historia.

const tarefaService = require("../services/tarefaService");

// H01 — Listar as tarefas
// Lacuna: o status de sucesso de um GET.
async function listar(req, res) {
  const tarefas = await tarefaService.listarTarefas();
  res.status(____).json(tarefas);
}

// H02 — Buscar uma tarefa pelo id
// Lacuna: o status de "nao encontrado".
async function buscarPorId(req, res) {
  const tarefa = await tarefaService.buscarTarefaPorId(req.params.id);
  if (!tarefa) {
    res.status(____).json({ erro: "Tarefa nao encontrada" });
    return;
  }
  res.status(200).json(tarefa);
}

// H03 — Cadastrar uma tarefa
// Lacuna: o status de "criado com sucesso".
async function criar(req, res) {
  // H05 — Validar o titulo: tire o // das 4 linhas abaixo e complete as lacunas.
  // Lacunas: o campo que e obrigatorio e o status de "pedido errado".
  // if (!req.body || !req.body.____) {
  //   res.status(____).json({ erro: "O titulo e obrigatorio" });
  //   return;
  // }

  const novaTarefa = await tarefaService.criarTarefa(req.body);
  res.status(____).json(novaTarefa);
}

// H04 — Apagar uma tarefa
// Lacuna: o status de "deu certo, sem nada para mostrar".
async function deletar(req, res) {
  const sucesso = await tarefaService.deletarTarefa(req.params.id);
  if (!sucesso) {
    res.status(404).json({ erro: "Tarefa nao encontrada" });
    return;
  }
  res.status(____).send();
}

module.exports = {
  listar,
  buscarPorId,
  criar,
  deletar,
};
