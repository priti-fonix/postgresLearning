require("dotenv").config();
const { Client } = require("pg");

// Option 1: Use individual config keys
const client = new Client({
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  database: process.env.DB_NAME,
});

// Connect to database
async function connectDB() {
  try {
    await client.connect();
    console.log(" Connected to PostgreSQL!");
  } catch (err) {
    console.error(" Connection error:", err.message);
    process.exit(1);
  }
}

// Start the connection
connectDB();
