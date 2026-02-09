const express = require("express");
const router = express.Router();
const db = require("../db");


// ✅ CREATE student
router.post("/", (req, res) => {
  const { name, email, course } = req.body;

  const sql = "INSERT INTO students (name, email, course) VALUES (?, ?, ?)";
  db.query(sql, [name, email, course], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Student added", id: result.insertId });
  });
});


// ✅ READ all students
router.get("/", (req, res) => {
  db.query("SELECT * FROM students", (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
});


// ✅ UPDATE student
router.put("/:id", (req, res) => {
  const { name, email, course } = req.body;
  const sql = "UPDATE students SET name=?, email=?, course=? WHERE id=?";
  db.query(sql, [name, email, course, req.params.id], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Student updated" });
  });
});


// ✅ DELETE student
router.delete("/:id", (req, res) => {
  db.query("DELETE FROM students WHERE id=?", [req.params.id], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Student deleted" });
  });
});

router.get("/", (req, res) => {
  res.json("Students data");
});

const authMiddleware = require("../middleware/authMiddleware");

router.get("/", authMiddleware, (req, res) => {
  res.json({
    message: "Protected students data",
    user: req.user
  });
});

module.exports = router;
