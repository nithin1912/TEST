// QUESTION 2 PART A: USER SCHEMA WITH OTP

const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  email: String,
  password: String,
  otp: String // temporary OTP storage
});

module.exports = mongoose.model("users", userSchema);
