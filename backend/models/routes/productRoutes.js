// Protected route using JWT middleware
router.delete("/deleteproduct", authenticateToken, deleteProduct);
// QUESTION 3 PART A: PAGINATION

router.get("/products", async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;

  const totalProducts = await Product.countDocuments();
  const products = await Product.find()
    .skip((page - 1) * limit)
    .limit(limit);

  res.json({
    products,
    currentPage: page,
    totalPages: Math.ceil(totalProducts / limit),
    totalProducts
  });
});

// QUESTION 3 PART B: SEARCH & FILTER

router.get("/products/search", async (req, res) => {
  const { query, minPrice, maxPrice } = req.query;

  const products = await Product.find({
    title: { $regex: query, $options: "i" },
    price: { $gte: minPrice, $lte: maxPrice }
  });

  res.json(products);
});
