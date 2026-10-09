const express = require("express");
const router = express.Router();
const db = require("../config/db");

// GET data hero (untuk section perkenalan di halaman Home)
router.get("/", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM hero LIMIT 1");
    res.json(rows[0] || null);
  } catch (err) {
    res
      .status(500)
      .json({ message: "Gagal mengambil data hero", error: err.message });
  }
});

module.exports = router;
