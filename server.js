const express = require("express");
const app = express();
app.use(express.json());

let livros = [
    {id: 1, titulo: "O Agosto", autor: "Rubem Fonseca", ano: 1990},
    {id: 2, titulo: "Iracema", autor: "José de Alencar", ano: 1865},
    {id: 3, titulo: "O Cortiço", autor: "Aluísio Azevedo", ano: 1890},
    {id: 4, titulo: "Dom Casmurro", autor: "Machado de Assis", ano: 1899}
]

let proximoId = 5;

// lista todos os livros
app.get("/livros", (req, res) => {res.json(livros);});

// Busca de Livro
app.get('/livros/:id', (req, res) => {
    const idProcurado = Number(req.params.id);
    let livroEncontrado = null;

    for (let i = 0; i < livros.length; i++) {
        if (livros[i].id === idProcurado) {
            livroEncontrado = livros[i];
            break;
        }
    }

    if(livroEncontrado !== null){
        res.status(200).json(livroEncontrado)
    } else if (!livroEncontrado) {
        return res.status(404).json({ erro: "Livro não Encontrado"});
    }
});

// Cadastra
app.post('/livros', (req, res) => {
    let novoLivro = {
        id: proximoId,
        titulo: req.body.titulo,
        autor: req.body.autor,
        ano: req.body.ano,
    };

    proximoId++;
    
    livros.push(novoLivro)
    res.status(201).json(novoLivro);
});

// editar
app.put('/livros/:id', (req, res) => {
    let idProcurado = Number(req.params.id);
    let livroEncontrado = null;

    for (let i = 0; i < livros.length; i++) {
        if(livros[i].id === idProcurado) {
            livroEncontrado = livros[i];
            break;
        }
    }

    if(livroEncontrado !== null) {
        livroEncontrado.titulo = req.body.titulo;
        livroEncontrado.autor = req.body.autor;
        livroEncontrado.ano = req.body.ano;

        res.status(200).json(livroEncontrado);
    } else {
        res.status(404).json({erro: "Livro não encontrado"});
    }
});

// Delete
app.delete('/livros/:id', (req, res) => {
    let idProcurado = Number(req.params.id);
    let livroEncontrado = null;

    for (let i = 0; i < livros.length; i++) {
        if(livros[i].id === idProcurado) {
            livroEncontrado = i;
            break;
        }
    }

    if(livroEncontrado !== null) {
        livros.splice(livroEncontrado, 1);
        
        res.status(200).json({mensagem: "Livro Removido"});
    } else {
        res.status(404).json({erro: "Livro Não Encontrado"});
    }
}) 

app.listen(3000, () => {
    console.log("Servidor a funcionar na porta 3000!");
})