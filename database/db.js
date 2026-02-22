// ------------- CONFIG. DA DATABASE
import Sequelize from 'sequelize';

const sequelize = new Sequelize(
    "historico", 
    "root",
    "2580047",
    {
        host: "localhost",
        dialect: "mysql"
    }
);

sequelize.authenticate().then( () => {
    console.log("Bando de dados conectado com sucesso!")
}).catch( (erro) => {
    console.log("ERRO ao conectar: " + erro)
});

export {sequelize, Sequelize}