const mysql = require("mysql2");
require("dotenv").config();

// Gaya koneksi sesuai modul: createConnection + connect,
// query dikembalikan lewat callback (bukan async/await).
const db = mysql.createConnection({
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "portfolio_db",
});

db.connect((err) => {
  if (err) {
    console.error("Gagal terhubung ke database:", err.message);
    return;
  }
  console.log("Database berhasil terhubung");
});

module.exports = db;
