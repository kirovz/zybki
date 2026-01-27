import {sequelize} from "../../db/sequelize.js";
import {DataTypes} from 'sequelize';
import {Op} from 'sequelize';

const PlannedModel = sequelize.define('planned', {
        user_id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
            allowNull: false,
        },
        movie_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        watched_at: {
            type: DataTypes.INTEGER,
        },
    },
    {
        // Критически важные опции для работы с существующей таблицей:
        tableName: 'planned',           // Явное указание имени таблицы
    }
);

export {PlannedModel};

// `sequelize.define` also returns the model
console.log(PlannedModel === sequelize.models.planned); // true
