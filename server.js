const express = require("express");
require("dotenv").config();
const sequelize = require("./config/db");
const authroute = require("./routes/authRoutes");
const errorhandler = require("./middlewares/errorHandler");
const logging = require("./middlewares/logging");

const app = express();

// Middleware
app.use(express.json());

// Routes
app.use("/api/auth", logging, authroute);

// Centralized error handler — must come *after* all routes
app.use(errorhandler);

const PORT = process.env.PORT || 3000;

// Start the server *after* verifying DB connection
app.listen(PORT, async () => {
  console.log(` Server running on port ${PORT}`);
});
