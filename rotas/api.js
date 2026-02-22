import express from 'express';
const app = express();

const port = 3000

app.post("/", (req, res) => {

});

app.get("/historicos", (req, res) => {
    // Aqui vou acessar o historicos!
    res.send('Olá, tudo bem?');
});

app.get("/historicos/:data", () => {
    // Aqui vou acessar o historico através da data!
})


app.listen(port, () => {
    console.log('Servidor rodando!')
})
