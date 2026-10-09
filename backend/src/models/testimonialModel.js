const db = require("../config/db");

exports.getAllTestimonials = (callback) => {
  const query = "SELECT * FROM testimonials ORDER BY created_at DESC";
  db.query(query, callback);
};
