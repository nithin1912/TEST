// QUESTION 2 PART B: JWT AUTHENTICATION MIDDLEWARE

const jwt = require("jsonwebtoken");

const authenticateToken = (req, res, next) => {
  // Extract token from Authorization header
  const token = req.headers.authorization?.split(" ")[1];

  // If token missing
  if (!token) return res.sendStatus(401);

  // Verify token
  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) return res.sendStatus(401);

    // Attach user data to request
    req.user = user;
    next();
  });
};

module.exports = authenticateToken;
