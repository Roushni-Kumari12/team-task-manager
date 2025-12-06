const { Sequelize } = require("sequelize");
const path = require("path");

// SQLite DB file path
const sequelize = new Sequelize({
  dialect: "sqlite",
  storage: path.join(__dirname, "../../database.sqlite"),
  logging: false,
});

module.exports = sequelize;
