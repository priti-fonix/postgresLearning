const express = require("express");
const router = express.Router();
const authcontroller = require("../controllers/userController");

router.post("/register", authcontroller.register);
router.post("/verify-otp", authcontroller.verifyOTP);
router.post("/login", authcontroller.login);
router.post("/resend-OTP", authcontroller.resendOTP);

module.exports = router;
