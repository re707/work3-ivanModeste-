const express = require("express");
const auth = require("../middleware/auth");
const db = require("../db");

const router = express.Router();


router.get("/:id", auth, (req, res) => {
  const requestedId = parseInt(req.params.id);


  if (req.user.role !== "admin" && req.user.id !== requestedId) {
    return res.status(403).json({ message: "Not your data ❌" });
  }

  
  db.query(
    "SELECT id, username, role, department FROM users WHERE id = ?",
    [requestedId],
    (err, result) => {
      if (err) return res.status(500).json({ message: "Server error" });
      if (result.length === 0)
        return res.status(404).json({ message: "User not found" });

      res.json(result[0]);
    }
  );
});

module.exports = router;
