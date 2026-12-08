const express = require("express");
const app = express();
app.use(express.json());

let produtos = [
  { id: 1, nome: "Teclado Mecânico", preco: 250, estoque: 15 },
  { id: 2, nome: "Mouse Gamer", preco: 140, estoque: 30 },
  { id: 3, nome: "Monitor 24", preco: 890, estoque: 8 }
];

let proximoId = 4;

// Listar todos os produtos (GET)
app.get("/produtos", (req, res) => {
  res.status(200).json(produtos);
});

// Buscar produto por ID (GET)
app.get("/produtos/:id", (req, res) => {
  const idProcurado = Number(req.params.id);
  let produtoEncontrado = null;

  for (let i = 0; i < produtos.length; i++) {
    if (produtos[i].id === idProcurado) {
      produtoEncontrado = produtos[i];
      break;
    }
  }

  if (produtoEncontrado !== null) {
    return res.status(200).json(produtoEncontrado);
  }

  return res.status(404).json({ erro: "Produto não encontrado" });
});

// Cadastrar novo produto 
app.post("/produtos", (req, res) => {
  const novoProduto = {
    id: proximoId,
    nome: req.body.nome,
    preco: req.body.preco,
    estoque: req.body.estoque
  };

  proximoId++;
  produtos.push(novoProduto);

  return res.status(201).json(novoProduto);
});

// Atualizar produto existente por ID 
app.put("/produtos/:id", (req, res) => {
  const idProcurado = Number(req.params.id);
  let produtoEncontrado = null;

  for (let i = 0; i < produtos.length; i++) {
    if (produtos[i].id === idProcurado) {
      produtoEncontrado = produtos[i];
      break;
    }
  }

  if (produtoEncontrado === null) {
    return res.status(404).json({ erro: "Produto não encontrado" });
  } else {
    produtoEncontrado.nome = req.body.nome;
    produtoEncontrado.preco = req.body.preco;
    produtoEncontrado.estoque = req.body.estoque;
  }
  return res.status(200).json(produtoEncontrado);
});

// Remover produto por ID
app.delete("/produtos/:id", (req, res) => {
  const idProcurado = Number(req.params.id);
  let indiceEncontrado = -1;

  for (let i = 0; i < produtos.length; i++) {
    if (produtos[i].id === idProcurado) {
      indiceEncontrado = i;
      break;
    }
  }

  if (indiceEncontrado === -1) {
    return res.status(404).json({ erro: "Produto não encontrado" });
  }

  produtos.splice(indiceEncontrado, 1);
  return res.status(200).json({ mensagem: "Produto removido com sucesso" });
});

app.listen(3000, () => {
  console.log("Servidor rodando na porta 3000!");
});