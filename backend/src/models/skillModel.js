const db = require("../config/db");

// Ambil semua skill sekaligus nama kategorinya (skill_groups)
// pakai JOIN, supaya tidak perlu query dua kali.

exports.getAllSkills = (callback) => {
  const query = `
    SELECT
      skills.id,
      skills.name,
      skills.level,
      skill_groups.id AS group_id,
      skill_groups.name AS group_name
    FROM skills
    JOIN skill_groups ON skills.skill_group_id = skill_groups.id
    ORDER BY skill_groups.name, skills.name
  `;
  db.query(query, callback);
};
