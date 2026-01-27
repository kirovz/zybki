import {sequelize} from "../../db/sequelize.js";
import {DataTypes} from 'sequelize';
import {Op} from 'sequelize';

const UserRatingModel = sequelize.define('userRating', {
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
        rating: {
            type: DataTypes.INTEGER,
        },
        rated_at: {
            type: DataTypes.DATE,
        },
    },
    {
        // Критически важные опции для работы с существующей таблицей:
        tableName: 'userRating',           // Явное указание имени таблицы
    }
);

export {UserRatingModel};

// `sequelize.define` also returns the model
console.log(UserRatingModel === sequelize.models.userRating); // true
