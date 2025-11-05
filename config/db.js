require("dotenv").config();
const { Sequelize } = require("sequelize");

const sequelize = new Sequelize(process.env.DATABASE_URL, {
  dialect: "postgres",
  logging: false, // optional
});

sequelize
  .authenticate()
  .then(() => console.log(" Connected to PostgreSQL with Sequelize!"))
  .catch((err) => console.error(" Connection failed:", err));

module.exports = sequelize;
