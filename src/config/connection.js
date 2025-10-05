
const { Sequelize } = require('sequelize');

process.loadEnvFile();

const {DB_HOST, DB_USER, DB_PASS, DB_NAME} = process.env;

const sequelize = new Sequelize(DB_NAME, DB_USER, DB_PASS, {
  host: DB_HOST,
  dialect: 'mysql'
});

module.exports = sequelize;