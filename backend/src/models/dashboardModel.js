const db = require("../config/db");

exports.getStats = (callback) => {
  const query = `
    SELECT
      (SELECT COUNT(*) FROM projects) AS projects,
      (SELECT COUNT(*) FROM skills) AS skills,
      (SELECT COUNT(*) FROM certificates) AS certificates,
      (SELECT COUNT(*) FROM testimonials) AS testimonials,
      (SELECT COUNT(*) FROM contacts) AS contacts
  `;
  db.query(query, callback);
};