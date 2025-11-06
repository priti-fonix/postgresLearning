const bcrypt = require("bcryptjs");

require("dotenv").config();

async function hashPassword(password) {
  if (typeof password !== "string") {
    throw new Error("Password must be a string");
  }
  const salt = await bcrypt.genSalt(10);
  return await bcrypt.hash(password, salt);
}

async function comparePassword(password, hashedPassword) {
  return await bcrypt.compare(password, hashedPassword);
}

module.exports = { comparePassword, hashPassword };
