const transporter = require("../config/mailer");

/**
 * Send an OTP email to the user
 * @param {string} to - Recipient email address
 * @param {string} otp - The OTP code to send
 * @returns {Promise<void>}
 */
async function sendOTPEmail(to, otp) {
  try {
    const mailOptions = {
      from: process.env.EMAIL_USER, // set in your .env file
      to,
      subject: "Your OTP Code",
      text: `Your One-Time Password (OTP) is ${otp}. It will expire in 5 minutes.`,
      html: `<p>Your One-Time Password (OTP) is <b>${otp}</b>. It will expire in <b>5 minutes</b>.</p>`,
    };

    await transporter.sendMail(mailOptions);
    console.log(`OTP email sent successfully to ${to}`);
  } catch (error) {
    console.error("Error sending OTP email:", error);
    throw new Error("Failed to send OTP email");
  }
}

module.exports = sendOTPEmail;
