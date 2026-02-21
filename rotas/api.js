import express from 'express';
const app = express();

app.post("/", (req, res) => {
    
});

app.get("/historicos", (req, res) => {
    // Aqui vou acessar o historicos!
});


app.listen(3000, () => {
    console.log('Servidor rodando!')
})