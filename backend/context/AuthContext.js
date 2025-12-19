// QUESTION 7 PART B: LOGOUT FUNCTION

const logout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
  setUser(null);
  navigate("/");
};
