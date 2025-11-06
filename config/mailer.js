const nodemailer = require("nodemailer");
require("dotenv").config();

// Create and configure the transporter
const transporter = nodemailer.createTransport({
  service: "gmail",
  secure: true,
  auth: {
    user: process.env.EMAIL_USER, // your Gmail address
    pass: process.env.EMAIL_PASS, // your Gmail App Password (not normal password)
  },
});

// Verify transporter connection
transporter.verify((error, success) => {
  if (error) {
    console.error("Error with email transporter:", error.message);
  } else {
    console.log("Email transporter is ready to send messages.");
  }
});

module.exports = transporter;
