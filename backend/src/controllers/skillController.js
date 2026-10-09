const db = require("../config/db");

// Menggunakan nama getSkills dan handler (req, res) sesuai modul
exports.getSkills = (req, res) => {
  const query = "SELECT * FROM skills ORDER BY created_at DESC";

  db.query(query, (err, results) => {
    if (err) {
      return res.status(500).json({ 
        message: "Gagal mengambil data skills", 
        error: err 
      });
    }
    
    res.status(200).json({
      message: "Berhasil mengambil data skills",
      data: results
    });
  });
};