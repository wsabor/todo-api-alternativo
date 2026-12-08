// SERVICE: a logica de Tarefa e o SQL que vai para o banco.
// Complete as lacunas ____ de cada historia.

const { db } = require("../config/db");

// H01 — Listar as tarefas
// Lacuna: o nome da tabela.
async function listarTarefas() {
  const [linhas] = await db.query("SELECT * FROM ____");
  return linhas;
}

// H02 — Buscar uma tarefa pelo id
// Lacuna: a coluna que identifica cada tarefa.
async function buscarTarefaPorId(id) {
  const [linhas] = await db.query("SELECT * FROM tarefas WHERE ____ = ?", [id]);
  return linhas[0];
}

// H03 — Cadastrar uma tarefa
// Lacuna: o campo do titulo que veio no corpo da requisicao (dados).
async function criarTarefa(dados) {
  const [resultado] = await db.query(
    "INSERT INTO tarefas (titulo, status) VALUES (?, ?)",
    [dados.____, dados.status || "a_fazer"],
  );
  return await buscarTarefaPorId(resultado.insertId);
}

// H04 — Apagar uma tarefa
// Lacuna: o nome da tabela.
async function deletarTarefa(id) {
  const [resultado] = await db.query("DELETE FROM ____ WHERE id = ?", [id]);
  return resultado.affectedRows > 0;
}

module.exports = {
  listarTarefas,
  buscarTarefaPorId,
  criarTarefa,
  deletarTarefa,
};
