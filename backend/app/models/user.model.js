import {sequelize} from "../../db/sequelize.js";
import {DataTypes} from 'sequelize';
import {Op} from 'sequelize';

const UserModel = sequelize.define('user', {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
            allowNull: false,
        },
        username: {
            type: DataTypes.STRING(255), // character varying(255)
            allowNull: false,
            validate: {
                notEmpty: true,
            }
        },
        telegramid: {
            type: DataTypes.BIGINT, // BIGINT в PostgreSQL
        },
        avatar: {
            type: DataTypes.STRING(255), // character varying(255)
        },
        join_date: {
            type: DataTypes.DATE, // timestamp without time zone
            defaultValue: DataTypes.NOW, // now() по умолчанию
        },
        auth_date: {
            type: DataTypes.DATE, // timestamp without time zone
            defaultValue: DataTypes.NOW, // now() по умолчанию
        },
    },
    {
        // Критически важные опции для работы с существующей таблицей:
        tableName: 'users',           // Исправлено: 'users' вместо 'movies'
        timestamps: false,            // В таблице нет created_at/updated_at
        underscored: true,            // Для согласованности с snake_case в БД
        freezeTableName: true,        // Не менять имя таблицы

        // Параметры для запросов
        defaultScope: {
            attributes: {
                exclude: []  // Поля, которые исключать по умолчанию
            }
        },

        // Scopes для удобства (настраивайте под ваши нужды)
        scopes: {
            // Пример: пользователи, зарегистрированные за последние N дней
            recent: (days = 7) => ({
                where: {
                    join_date: {
                        [Op.gte]: new Date(Date.now() - days * 24 * 60 * 60 * 1000)
                    }
                }
            }),
            // Пример: пользователи с аватаром
            withAvatar: {
                where: {
                    avatar: {
                        [Op.ne]: null
                    }
                }
            },
            // Пример: поиск по имени пользователя
            byUsername: (username) => ({
                where: {
                    username: {
                        [Op.iLike]: `%${username}%` // регистронезависимый поиск
                    }
                }
            }),
            // Пример: пользователи по telegram ID
            byTelegramId: (telegramId) => ({
                where: {
                    telegramid: telegramId
                }
            })
        }
    }
);

// Hooks (хуки) для дополнительной логики
UserModel.beforeCreate(async (user, options) => {
    // Можно добавить логику перед созданием
    if (!user.join_date) {
        user.join_date = new Date();
    }
    if (!user.auth_date) {
        user.auth_date = new Date();
    }
});

UserModel.beforeUpdate(async (user, options) => {
    // Обновляем auth_date при каждом логине/аутентификации
    if (user.changed('telegramid') || user.changed('avatar')) {
        user.auth_date = new Date();
    }
});

// Методы экземпляра
UserModel.prototype.getPublicProfile = function() {
    return {
        id: this.id,
        username: this.username,
        avatar: this.avatar,
        join_date: this.join_date,
        // Можно исключить telegramid из публичного профиля
    };
};

UserModel.prototype.updateAuth = async function(authData) {
    this.auth_date = new Date();
    if (authData.telegramid) this.telegramid = authData.telegramid;
    if (authData.avatar) this.avatar = authData.avatar;
    if (authData.username) this.username = authData.username;
    return this.save();
};

export {UserModel};

// Проверка
console.log(UserModel === sequelize.models.user); // true