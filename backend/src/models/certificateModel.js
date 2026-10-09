const db = require("../config/db");

exports.getAllCertificates = (callback) => {
  const query = "SELECT * FROM certificates ORDER BY issue_date DESC";
  db.query(query, callback);
};
