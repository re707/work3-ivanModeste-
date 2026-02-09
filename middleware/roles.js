// middleware/roles.js
module.exports = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role))
      return res.status(403).json({ message: "Access denied " });
    next();
  };
};

app.get(
  "/admin",
  auth,
  roleCheck("admin"),
  (req, res) => res.send("Admin access granted ")
);

router.get(
  "/admin",
  auth,
  roleCheck("admin"),
  (req, res) => {
    res.json({ message: "Admin access " });
  }
);


router.get(
  "/secure",
  auth,
  workingHoursOnly(8, 17),
  (req, res) => {
    res.json({ message: "Access allowed " });
  }
);

