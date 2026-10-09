const db = require("../config/db");

// Query SQL murni untuk tabel projects, gaya callback.
// File ini tidak tahu apa-apa soal request/response HTTP —
// tugasnya cuma bicara dengan database.

exports.getAllProjects = (callback) => {
  const query = "SELECT * FROM projects ORDER BY created_at DESC";
  db.query(query, callback);
};

exports.getProjectById = (id, callback) => {
  const query = "SELECT * FROM projects WHERE id = ?";
  db.query(query, [id], callback);
};
