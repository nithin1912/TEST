// QUESTION 1: CATEGORY SCHEMA

const mongoose = require("mongoose");

// Creating category schema
let categorySchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true
  },
  description: String,
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Creating category model
let categoryModel = mongoose.model("categories", categorySchema);

module.exports = categoryModel;
