import {sequelize} from "../../db/sequelize.js";
import {DataTypes} from 'sequelize';
import {Op} from 'sequelize';

const WatchedModel = sequelize.define('watched', {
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
            type: DataTypes.DATE,
        },
    },
    {
        // Критически важные опции для работы с существующей таблицей:
        tableName: 'watched',           // Явное указание имени таблицы
    }
);

export {WatchedModel};

// `sequelize.define` also returns the model
console.log(WatchedModel === sequelize.models.watched); // true
