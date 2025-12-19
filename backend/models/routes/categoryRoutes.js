// QUESTION 1: CATEGORY CRUD APIs

const express = require("express");
const router = express.Router();
const Category = require("../models/Category");

// 1️⃣ POST /categories – Create category
router.post("/categories", async (req, res) => {
  const category = new Category(req.body);
  await category.save();
  res.json({ message: "Category created" });
});

// 2️⃣ GET /categories – Get all categories
router.get("/categories", async (req, res) => {
  const categories = await Category.find();
  res.json(categories);
});

// 3️⃣ GET /categories/:id – Get single category
router.get("/categories/:id", async (req, res) => {
  const category = await Category.findById(req.params.id);
  res.json(category);
});

// 4️⃣ PUT /categories/:id – Update category
router.put("/categories/:id", async (req, res) => {
  await Category.findByIdAndUpdate(req.params.id, req.body);
  res.json({ message: "Category updated" });
});

// 5️⃣ DELETE /categories/:id – Delete category
router.delete("/categories/:id", async (req, res) => {
  await Category.findByIdAndDelete(req.params.id);
  res.json({ message: "Category deleted" });
});

module.exports = router;
