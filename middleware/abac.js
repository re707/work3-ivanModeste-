module.exports = department => {
  return (req, res, next) => {
    if (req.user.department !== department)
      return res.status(403).json({ message: "Department mismatch" });
    next();
  };
};

app.get(
  "/finance",
  auth,
  departmentCheck("Finance"),
  (req, res) => res.send("Finance data")
);
