const db = require("../config/db");

// Query SQL murni untuk tabel contacts, gaya callback.

exports.createMessage = (data, callback) => {
  const query =
    "INSERT INTO contacts (name, email, subject, message) VALUES (?, ?, ?, ?)";
  db.query(
    query,
    [data.name, data.email, data.subject, data.message],
    callback
  );
};

exports.getAllMessages = (callback) => {
  const query = "SELECT * FROM contacts ORDER BY created_at DESC";
  db.query(query, callback);
};
