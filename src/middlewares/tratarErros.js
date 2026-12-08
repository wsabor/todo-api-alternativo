// Recebe qualquer erro que aconteceu numa rota e responde 500.
// O codigo do erro aparece no terminal: ajuda a achar o problema.

function tratarErros(err, req, res, next) {
  console.log("ERRO:", err.code, err.message);
  res.status(500).json({ erro: "Erro interno no servidor" });
}

module.exports = tratarErros;
