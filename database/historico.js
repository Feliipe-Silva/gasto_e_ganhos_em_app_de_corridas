
import { Sequelize, DataTypes } from 'sequelize'; // Importe o DataTypes aqui
import { sequelize } from "./db.js"; // Importe a sua instância de conexão

const Registros = sequelize.define("registros", {
    valor_bruto: { 
        type: DataTypes.DOUBLE,
        allowNull: false
    },

    valor_liquido: { 
        type: DataTypes.DOUBLE,
        allowNull: false
    },

    valor_por_km: { 
        type: DataTypes.DOUBLE,
        allowNull: false
    },

    media_consumo: { 
        type: DataTypes.DOUBLE,
        allowNull: false
    },

    resultado: { 
        type: DataTypes.STRING,
        allowNull: false
    },

    data: { 
        type: DataTypes.DATEONLY, // Mudamos para DATEONLY para guardar apenas o dia
        allowNull: false,
        defaultValue: DataTypes.NOW // Preenche sozinho com a data de hoje se você esquecer
    }
});

await Registros.sync({ force: false }); 
export default Registros;