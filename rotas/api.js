import cors from 'cors';
import express from 'express';
import Registros from '../database/historico.js';

const app = express();
app.use(express.json());
const port = 3000;

app.use(cors()); // Libera o site para falar com a API

app.get("/historicos", (req, res) => {
    // Aqui vou acessar o historicos!
    // res.send('Olá, tudo bem?');
});

app.post("/salvar", async (req, res) => {
    try {
        // O req.body é o pacote que o Fetch enviou!
        await Registros.create(req.body); 
        res.status(201).json({ mensagem: "Dados salvos no MySQL!" });
    } catch (erro) {
        console.error(">>> ERRO REAL NO SEQUELIZE:", erro); 
        res.status(500).json({ erro: "Falha ao salvar" });
    }
});

app.listen(port, () => {
    console.log('Servidor rodando na porta 3000!')
});