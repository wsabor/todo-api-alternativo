// CONFERIR: testa a sua API do mesmo jeito que o professor vai testar.
//
// Como usar:
//   1. Num terminal, deixe a API rodando: npm run dev
//   2. Em OUTRO terminal: npm run conferir
//
// NAO mude este arquivo.

require("dotenv").config({ quiet: true });

const GRUPOS = {
  1: "Sprint 1 — Tarefas (H01 a H03)",
  2: "Sprint 2 — Apagar, validar e categorias (H04 a H07)",
};

// ----- Ajudantes -----

function criarCliente(base) {
  return async function pedir(metodo, caminho, corpo) {
    const opcoes = { method: metodo, headers: {} };
    if (corpo !== undefined) {
      opcoes.headers["Content-Type"] = "application/json";
      opcoes.body = JSON.stringify(corpo);
    }
    const resposta = await fetch(base + caminho, {
      ...opcoes,
      signal: AbortSignal.timeout(5000),
    });
    const texto = await resposta.text();
    let json = null;
    try {
      json = JSON.parse(texto);
    } catch {
      // resposta sem JSON (ex.: 204)
    }
    return { status: resposta.status, json };
  };
}

// 404 "Rota nao encontrada" quer dizer que a rota ainda nao foi criada.
function rotaNaoExiste(r) {
  return r.status === 404 && r.json && r.json.erro === "Rota nao encontrada";
}

function veio(r) {
  if (rotaNaoExiste(r)) return "veio 404 de rota que nao existe: confira o arquivo de rotas";
  if (r.status === 500) return "veio 500: olhe o ERRO no terminal da API";
  return "veio " + r.status;
}

// ----- Os testes -----

async function rodarTestes(base) {
  const pedir = criarCliente(base);
  const resultados = [];
  const ctx = {};

  async function teste(grupo, nome, fn) {
    let ok = false;
    let detalhe = "";
    try {
      const r = await fn();
      ok = r === true;
      if (!ok) detalhe = r || "falhou";
    } catch (erro) {
      detalhe = "erro: " + erro.message;
    }
    resultados.push({ grupo, nome, ok, detalhe });
  }

  // ===== SPRINT 1 =====

  await teste(1, "H01 — GET /tarefas responde 200 com a lista", async () => {
    const r = await pedir("GET", "/tarefas");
    if (r.status !== 200) return "esperava 200, " + veio(r);
    if (!Array.isArray(r.json)) return "a resposta nao e uma lista [ ]";
    return true;
  });

  await teste(1, "H03 — POST /tarefas cadastra e responde 201", async () => {
    const r = await pedir("POST", "/tarefas", { titulo: "Tarefa do conferir", status: "fazendo" });
    if (r.status !== 201) return "esperava 201, " + veio(r);
    if (!r.json || typeof r.json.id !== "number") return "a resposta nao tem o id da tarefa nova";
    ctx.id = r.json.id;
    if (r.json.titulo !== "Tarefa do conferir") return "o titulo voltou diferente do enviado";
    return true;
  });

  await teste(1, "H02 — GET /tarefas/:id responde 200 com a tarefa", async () => {
    const id = ctx.id || 1;
    const r = await pedir("GET", "/tarefas/" + id);
    if (r.status !== 200) return "esperava 200, " + veio(r);
    if (!r.json || r.json.id !== id) return "veio outra tarefa (ou nenhuma)";
    return true;
  });

  await teste(1, "H02 — GET /tarefas/99999 responde 404", async () => {
    const r = await pedir("GET", "/tarefas/99999");
    if (r.status !== 404 || rotaNaoExiste(r)) return "esperava 404 de tarefa nao encontrada, " + veio(r);
    return true;
  });

  // ===== SPRINT 2 =====

  await teste(2, "H04 — DELETE /tarefas/:id responde 204 e a tarefa some", async () => {
    const nova = await pedir("POST", "/tarefas", { titulo: "Tarefa para apagar", status: "a_fazer" });
    if (nova.status !== 201 || !nova.json) return "nao deu para testar: o POST (H03) falhou";
    const r = await pedir("DELETE", "/tarefas/" + nova.json.id);
    if (r.status !== 204) return "esperava 204, " + veio(r);
    const depois = await pedir("GET", "/tarefas/" + nova.json.id);
    if (depois.status !== 404) return "respondeu 204, mas a tarefa continua la";
    return true;
  });

  await teste(2, "H04 — DELETE /tarefas/99999 responde 404", async () => {
    const r = await pedir("DELETE", "/tarefas/99999");
    if (r.status !== 404 || rotaNaoExiste(r)) return "esperava 404 de tarefa nao encontrada, " + veio(r);
    return true;
  });

  await teste(2, "H05 — POST /tarefas sem titulo responde 400", async () => {
    const r = await pedir("POST", "/tarefas", { status: "a_fazer" });
    if (r.status === 201 && r.json && r.json.id) await pedir("DELETE", "/tarefas/" + r.json.id);
    if (r.status !== 400) return "esperava 400, " + veio(r);
    if (!r.json || typeof r.json.erro !== "string") return "faltou a mensagem { erro: ... }";
    return true;
  });

  await teste(2, "H06 — GET /categorias responde 200 com a lista", async () => {
    const r = await pedir("GET", "/categorias");
    if (r.status !== 200) return "esperava 200, " + veio(r);
    if (!Array.isArray(r.json)) return "a resposta nao e uma lista [ ]";
    if (r.json.length < 3) return "a lista veio com menos de 3 categorias: rodou o todo.sql?";
    return true;
  });

  await teste(2, "H07 — GET /categorias/:id responde 200, e /99999 responde 404", async () => {
    const r = await pedir("GET", "/categorias/1");
    if (r.status !== 200) return "GET /categorias/1: esperava 200, " + veio(r);
    if (!r.json || r.json.id !== 1 || !r.json.nome) return "GET /categorias/1 nao trouxe a categoria 1";
    const r2 = await pedir("GET", "/categorias/99999");
    if (r2.status !== 404 || rotaNaoExiste(r2)) return "GET /categorias/99999: esperava 404, " + veio(r2);
    return true;
  });

  if (ctx.id) await pedir("DELETE", "/tarefas/" + ctx.id);

  return resultados;
}

// ----- Mostrar o placar -----

function mostrar(resultados) {
  for (const grupo of Object.keys(GRUPOS)) {
    const lista = resultados.filter((r) => String(r.grupo) === grupo);
    console.log("\n" + GRUPOS[grupo]);
    for (const r of lista) {
      if (r.ok) console.log("  ✅ " + r.nome);
      else console.log("  ❌ " + r.nome + "  →  " + r.detalhe);
    }
  }
  console.log("\n================ PLACAR ================");
  for (const grupo of Object.keys(GRUPOS)) {
    const lista = resultados.filter((r) => String(r.grupo) === grupo);
    const passou = lista.filter((r) => r.ok).length;
    console.log(`  ${GRUPOS[grupo]}: ${passou} de ${lista.length}`);
  }
  console.log("========================================\n");
}

async function principal() {
  const base = "http://localhost:" + (process.env.PORT || 3000);
  try {
    await fetch(base + "/", { signal: AbortSignal.timeout(3000) });
  } catch {
    console.log("\n❌ A API nao respondeu em " + base);
    console.log("   Deixe a API rodando (npm run dev) num terminal e rode o conferir em OUTRO terminal.\n");
    process.exit(1);
  }
  mostrar(await rodarTestes(base));
}

if (require.main === module) principal();

module.exports = { rodarTestes };
