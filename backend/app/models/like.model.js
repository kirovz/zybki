import {sequelize} from "../../db/sequelize.js";
import {DataTypes} from 'sequelize';
import {Op} from 'sequelize';

const LikeModel = sequelize.define('like', {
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
    tableName: 'like',           // Явное указание имени таблицы
}
);

export {LikeModel};

// `sequelize.define` also returns the model
console.log(LikeModel === sequelize.models.like); // true
