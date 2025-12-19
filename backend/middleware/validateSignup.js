// QUESTION 4 PART A: SIGNUP VALIDATION

const validateSignup = (req, res, next) => {
  const { username, email, password } = req.body;

  if (!/^[a-zA-Z0-9]{3,}$/.test(username))
    return res.status(400).json({ message: "Invalid username" });

  if (!/^\S+@\S+\.\S+$/.test(email))
    return res.status(400).json({ message: "Invalid email" });

  if (!/^(?=.*\d).{8,}$/.test(password))
    return res.status(400).json({ message: "Weak password" });

  next();
};

module.exports = validateSignup;
