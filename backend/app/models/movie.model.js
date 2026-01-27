import {sequelize} from "../../db/sequelize.js";
import {DataTypes} from 'sequelize';
import {Op} from 'sequelize';

const MovieModel = sequelize.define('movies', {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
            allowNull: false,
        },
        title: {
            type: DataTypes.STRING(255), // character varying(255)
            allowNull: false,
            validate: {
                notEmpty: true,
            }
        },
        year: {
            type: DataTypes.INTEGER,
        },
        genre: {
            type: DataTypes.ARRAY(DataTypes.TEXT), // text[]
            allowNull: false,
            defaultValue: []  // По умолчанию пустой массив
        },
        rating: {
            type: DataTypes.DECIMAL(2, 1), // numeric(2,1) - максимум 9.9
            validate: {
                min: 0,
                max: 9.9  // Так как 2 цифры, 1 после запятой
            }
        },
        image: {
            type: DataTypes.TEXT,
        },
        description: {
            type: DataTypes.TEXT,
        },
        tmdb_id: {
            type: DataTypes.INTEGER,
        }
    },
    {
        // Критически важные опции для работы с существующей таблицей:
        tableName: 'movies',           // Явное указание имени таблицы
        timestamps: false,             // В таблице нет created_at/updated_at
        underscored: true,             // Для согласованности (хотя не обязательно)
        freezeTableName: true,         // Не менять имя таблицы

        // Опционально: если хотите автоматические timestamp
        // createdAt: 'created_at',    // Если добавите поле в БД
        // updatedAt: 'updated_at',

        // Параметры для запросов
        defaultScope: {
            attributes: {
                exclude: []  // Поля, которые исключать по умолчанию
            }
        },

        // Scopes для удобства
        scopes: {
            withHighRating: {
                where: {
                    rating: {
                        [Op.gte]: 7.0
                    }
                }
            },
            byGenre: (genre) => ({
                where: {
                    genre: {
                        [Op.contains]: [genre]
                    }
                }
            }),
            // Scope для поиска по массиву жанров
            byGenres: (genres) => ({
                where: {
                    genre: {
                        [Op.overlap]: genres
                    }
                }
            })
        }
    }
);

// Связи с другими таблицами (определите после всех моделей)
// Важно: сначала импортируйте все модели

export {MovieModel};

// `sequelize.define` also returns the model
console.log(MovieModel === sequelize.models.movies); // true