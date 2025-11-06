const {
  registerUser,
  verifyUserOTP,
  loginUser,
  resendOTP,
} = require("../services/authServices");

const { sendResponse } = require("../utils/response");

//Register Controller

const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return sendResponse(res, 400, false, "All fields are required");
    }

    const user = await registerUser(name, email, password);
    return sendResponse(
      res,
      201,
      true,
      "User registered successfully. OTP sent to email.",
      {
        userId: user.id,
      }
    );
  } catch (error) {
    console.error("Register Error:", error.message);
    return sendResponse(res, 400, false, error.message);
  }
};

/**
 * Verify OTP Controller
 */
const verifyOTP = async (req, res) => {
  try {
    const { email, otp } = req.body;

    if (!email || !otp)
      return sendResponse(res, 400, false, "Email and OTP are required");

    await verifyUserOTP(email, otp);
    return sendResponse(res, 200, true, "Email verified successfully");
  } catch (error) {
    console.error("Verify OTP Error:", error.message);
    return sendResponse(res, 400, false, error.message);
  }
};

/**
 * Login Controller
 */
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password)
      return sendResponse(res, 400, false, "Email and password are required");

    const { token } = await loginUser(email, password);
    return sendResponse(res, 200, true, "Login successful", { token });
  } catch (error) {
    console.error("Login Error:", error.message);
    return sendResponse(res, 400, false, error.message);
  }
};

//resend otp
const resendOTPController = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) return sendResponse(res, 400, false, "Email is required");

    await resendOTP(email);
    return sendResponse(res, 200, true, "New OTP sent successfully");
  } catch (error) {
    console.error("Resend OTP Error:", error.message);
    return sendResponse(res, 400, false, error.message);
  }
};

module.exports = {
  register,
  verifyOTP,
  login,
  resendOTP: resendOTPController,
};
