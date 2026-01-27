// sequelize.js
import { Sequelize } from 'sequelize';

const sequelize = new Sequelize('postgres://zybki:zybki@localhost:5432/zybki');

// Экспорт для ES модулей
export { sequelize };