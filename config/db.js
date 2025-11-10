const { Sequelize } = require('sequelize');
const path = require('path');

const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: path.join(__dirname, '..', 'database.sqlite'),
  logging: false
});

const connectDB = async () => {
  await sequelize.authenticate();
  console.log('SQLite connected');
  await sequelize.sync();
};

module.exports = { connectDB, sequelize };
