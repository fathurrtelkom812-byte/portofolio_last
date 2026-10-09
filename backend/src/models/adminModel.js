const db = require("../config/db");

const resources = {
  projects: {
    table: "projects",
    fields: ["title", "description", "image_url", "link"],
    listQuery: "SELECT * FROM projects ORDER BY created_at DESC",
  },
  skills: {
    table: "skills",
    fields: ["name", "level"],
    listQuery: `
      SELECT skills.id, skills.name, skills.level, skills.skill_group_id,
        skill_groups.name AS group_name, skills.created_at
      FROM skills
      LEFT JOIN skill_groups ON skills.skill_group_id = skill_groups.id
      ORDER BY skills.created_at DESC
    `,
  },
  certificates: {
    table: "certificates",
    fields: ["title", "issuer", "issue_date", "credential_url", "image_url"],
    listQuery: "SELECT * FROM certificates ORDER BY issue_date DESC, created_at DESC",
  },
  testimonials: {
    table: "testimonials",
    fields: ["name", "role", "message", "avatar_url", "rating"],
    listQuery: "SELECT * FROM testimonials ORDER BY created_at DESC",
  },
  messages: {
    table: "contacts",
    fields: [],
    listQuery: "SELECT * FROM contacts ORDER BY created_at DESC",
  },
};

exports.hasResource = (resource) => Boolean(resources[resource]);
exports.isWritable = (resource) => Boolean(resources[resource]?.fields.length);

exports.getAll = (resource, callback) => {
  db.query(resources[resource].listQuery, callback);
};

exports.getById = (resource, id, callback) => {
  const config = resources[resource];
  const query = resource === "skills"
    ? `SELECT skills.id, skills.name, skills.level, skills.skill_group_id,
        skill_groups.name AS group_name, skills.created_at
      FROM skills
      LEFT JOIN skill_groups ON skills.skill_group_id = skill_groups.id
      WHERE skills.id = ?`
    : `SELECT * FROM ${config.table} WHERE id = ?`;
  db.query(query, [id], callback);
};

function getOrCreateSkillGroup(name, callback) {
  const groupName = String(name || "").trim();
  if (!groupName) {
    return callback(null, null);
  }

  db.query("SELECT id FROM skill_groups WHERE name = ? LIMIT 1", [groupName], (err, rows) => {
    if (err) return callback(err);
    if (rows.length) return callback(null, rows[0].id);

    db.query("INSERT INTO skill_groups (name) VALUES (?)", [groupName], (insertError, result) => {
      callback(insertError, insertError ? null : result.insertId);
    });
  });
}

function saveSkill(id, data, callback) {
  getOrCreateSkillGroup(data.group_name, (groupError, groupId) => {
    if (groupError) return callback(groupError);

    const values = [data.name, data.level, groupId];
    const query = id
      ? "UPDATE skills SET name = ?, level = ?, skill_group_id = ? WHERE id = ?"
      : "INSERT INTO skills (name, level, skill_group_id) VALUES (?, ?, ?)";
    if (id) values.push(id);
    db.query(query, values, callback);
  });
}

exports.create = (resource, data, callback) => {
  if (resource === "skills") return saveSkill(null, data, callback);

  const config = resources[resource];
  const columns = config.fields;
  const query = `INSERT INTO ${config.table} (${columns.join(", ")}) VALUES (${columns.map(() => "?").join(", ")})`;
  db.query(query, columns.map((field) => data[field]), callback);
};

exports.update = (resource, id, data, callback) => {
  if (resource === "skills") return saveSkill(id, data, callback);

  const config = resources[resource];
  const assignments = config.fields.map((field) => `${field} = ?`).join(", ");
  const query = `UPDATE ${config.table} SET ${assignments} WHERE id = ?`;
  db.query(query, [...config.fields.map((field) => data[field]), id], callback);
};

exports.remove = (resource, id, callback) => {
  db.query(`DELETE FROM ${resources[resource].table} WHERE id = ?`, [id], callback);
};