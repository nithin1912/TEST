// QUESTION 4 PART B: GLOBAL ERROR HANDLER

const errorHandler = (err, req, res, next) => {
  console.error(new Date(), err.message);
  res.status(500).json({ message: "Server error" });
};

// Apply after all routes
app.use(errorHandler);
