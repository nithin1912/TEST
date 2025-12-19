// QUESTION 2 PART A: FORGOT & RESET PASSWORD APIs

const express = require("express");
const bcrypt = require("bcrypt");
const nodemailer = require("nodemailer");
const User = require("../models/User");
const router = express.Router();

// 1️⃣ POST /forgot-password
router.post("/forgot-password", async (req, res) => {
  const { email } = req.body;

  // Find user by email
  const user = await User.findOne({ email });
  if (!user) return res.status(404).json({ message: "User not found" });

  // Generate 6-digit OTP
  const otp = Math.floor(100000 + Math.random() * 900000).toString();
  user.otp = otp;
  await user.save();

  // Send OTP via email
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL,
      pass: process.env.PASSWORD
    }
  });

  await transporter.sendMail({
    to: email,
    subject: "Password Reset OTP",
    text: `Your OTP is ${otp}`
  });

  res.json({ message: "OTP sent to email" });
});

// 2️⃣ POST /reset-password
router.post("/reset-password", async (req, res) => {
  const { email, otp, newPassword } = req.body;

  // Verify user and OTP
  const user = await User.findOne({ email });
  if (!user || user.otp !== otp)
    return res.status(400).json({ message: "Invalid OTP" });

  // Hash new password
  user.password = await bcrypt.hash(newPassword, 10);

  // Clear OTP
  user.otp = null;
  await user.save();

  res.json({ message: "Password reset successful" });
});

module.exports = router;
