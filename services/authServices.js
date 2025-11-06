const User = require("../models/userModel");
const { hashPassword, comparePassword } = require("../utils/hashPassword");
const { generateOTP } = require("../utils/generateOtp");
const sendOTPEmail = require("./mailServices");
const jwt = require("jsonwebtoken");

const JWT_SECRET = process.env.JWT_SECRET || "your_jwt_secret";

/**
 * Register a new user
 */
async function registerUser(name, email, password) {
  console.log({
    name,
    email,
    passwordType: typeof password,
  });

  const existingUser = await User.findOne({ where: { email } });
  if (existingUser) throw new Error("User already exists");

  const hashedPassword = await hashPassword(password);
  const otp = generateOTP();
  const otpExpiresAt = new Date(Date.now() + 5 * 60 * 1000); // 5 min expiry

  const user = await User.create({
    name,
    email,
    password: hashedPassword,
    otp,
    otpExpiresAt,
    isVerified: false,
  });
  console.log("--------------- User created:", user.dataValues);
  await sendOTPEmail(email, otp);
  return user;
}

/**
 * Verify OTP
 */
async function verifyUserOTP(email, otp) {
  const user = await User.findOne({ where: { email } });
  if (!user) throw new Error("User not found");
  if (user.isVerified) throw new Error("User already verified");
  if (user.otp !== otp) throw new Error("Invalid OTP");
  if (new Date() > new Date(user.otpExpiresAt)) throw new Error("OTP expired");

  user.isVerified = true;
  user.otp = null;
  user.otpExpiresAt = null;
  await user.save();

  return user;
}

/**
 * Login user
 */
async function loginUser(email, password) {
  const user = await User.findOne({ where: { email } });
  if (!user) throw new Error("User not found");
  if (!user.isVerified) throw new Error("Email not verified,verify first");

  const isMatch = await comparePassword(password, user.password);
  if (!isMatch) throw new Error("Invalid password");

  const token = jwt.sign({ userId: user.id, email: user.email }, JWT_SECRET, {
    expiresIn: "1d",
  });

  return { token, user };
}

/**
 * Resend OTP
 */
async function resendOTP(email) {
  // Find the user
  const user = await User.findOne({ where: { email } });
  if (!user) {
    throw new Error("User not found");
  }

  // Check if the user is already verified
  if (user.isVerified) {
    return { success: false, message: "User already verified" };
  }

  let otpToSend = user.otp;
  let otpExpiresAt = user.otpExpiresAt;

  // Check if OTP exists and is still valid
  if (!otpToSend || !otpExpiresAt || new Date() > otpExpiresAt) {
    // OTP is missing or expired → generate a new one
    otpToSend = generateOTP();
    otpExpiresAt = new Date(Date.now() + 5 * 60 * 1000); // 5 min expiry

    // Update the user record with new OTP
    await user.update({ otp: otpToSend, otpExpiresAt });
  }

  // Send OTP via email
  await sendOTPEmail(email, otpToSend);

  return {
    success: true,
    message: "OTP sent successfully",
    otpExpiresAt,
  };
}
module.exports = {
  registerUser,
  verifyUserOTP,
  loginUser,
  resendOTP,
};
