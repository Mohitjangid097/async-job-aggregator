const { Sequelize } = require('sequelize');
const path = require('path');
require('dotenv').config();

const databaseFile = process.env.DATABASE_FILE || path.join(__dirname, '..', 'data', 'jobs.sqlite');

const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: databaseFile,
  logging: false,
});

module.exports = sequelize;