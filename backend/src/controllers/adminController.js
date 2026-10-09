const adminModel = require("../models/adminModel");

const schemas = {
  projects: { fields: ["title", "description", "image_url", "link"], required: ["title"] },
  skills: { fields: ["name", "level", "group_name"], required: ["name", "level"] },
  certificates: {
    fields: ["title", "issuer", "issue_date", "credential_url", "image_url"],
    required: ["title"],
  },
  testimonials: {
    fields: ["name", "role", "message", "avatar_url", "rating"],
    required: ["name", "message"],
  },
};

function validId(value) {
  return /^\d+$/.test(value) && Number(value) > 0;
}

function respondWithError(res, message, err) {
  return res.status(500).json({ success: false, message, error: err.message });
}

function getSchema(req, res, writable = false) {
  const { resource } = req.params;
  if (!adminModel.hasResource(resource)) {
    res.status(404).json({ success: false, message: "Resource tidak ditemukan" });
    return null;
  }
  if (writable && !adminModel.isWritable(resource)) {
    res.status(405).json({ success: false, message: "Resource hanya dapat dibaca dan dihapus" });
    return null;
  }
  return schemas[resource] || { fields: [], required: [] };
}

function getPayload(req, res, schema) {
  const missing = schema.required.filter((field) => {
    const value = req.body[field];
    return value === undefined || value === null || String(value).trim() === "";
  });
  if (missing.length) {
    res.status(400).json({
      success: false,
      message: `Field wajib diisi: ${missing.join(", ")}`,
    });
    return null;
  }

  const payload = {};
  schema.fields.forEach((field) => {
    const value = req.body[field];
    payload[field] = value === undefined || value === "" ? null : value;
  });

  if (schema === schemas.skills || schema === schemas.testimonials) {
    const numberField = schema === schemas.skills ? "level" : "rating";
    const numberValue = Number(payload[numberField]);
    const max = numberField === "rating" ? 5 : 100;
    if (!Number.isInteger(numberValue) || numberValue < 0 || numberValue > max) {
      res.status(400).json({
        success: false,
        message: `${numberField} harus berupa angka antara 0 dan ${max}`,
      });
      return null;
    }
    payload[numberField] = numberValue;
  }

  return payload;
}

exports.getAll = (req, res) => {
  if (!getSchema(req, res)) return;
  adminModel.getAll(req.params.resource, (err, rows) => {
    if (err) return respondWithError(res, "Gagal mengambil data", err);
    res.json({ success: true, data: rows });
  });
};

exports.getById = (req, res) => {
  if (!getSchema(req, res)) return;
  if (!validId(req.params.id)) {
    return res.status(400).json({ success: false, message: "ID tidak valid" });
  }
  adminModel.getById(req.params.resource, req.params.id, (err, rows) => {
    if (err) return respondWithError(res, "Gagal mengambil data", err);
    if (!rows.length) return res.status(404).json({ success: false, message: "Data tidak ditemukan" });
    res.json({ success: true, data: rows[0] });
  });
};

exports.create = (req, res) => {
  const schema = getSchema(req, res, true);
  if (!schema) return;
  const payload = getPayload(req, res, schema);
  if (!payload) return;
  adminModel.create(req.params.resource, payload, (err, result) => {
    if (err) return respondWithError(res, "Gagal menambahkan data", err);
    res.status(201).json({ success: true, message: "Data berhasil ditambahkan", id: result.insertId });
  });
};

exports.update = (req, res) => {
  const schema = getSchema(req, res, true);
  if (!schema) return;
  if (!validId(req.params.id)) {
    return res.status(400).json({ success: false, message: "ID tidak valid" });
  }
  const payload = getPayload(req, res, schema);
  if (!payload) return;
  adminModel.update(req.params.resource, req.params.id, payload, (err, result) => {
    if (err) return respondWithError(res, "Gagal memperbarui data", err);
    if (!result.affectedRows) {
      return adminModel.getById(req.params.resource, req.params.id, (lookupError, rows) => {
        if (lookupError) return respondWithError(res, "Gagal memperbarui data", lookupError);
        if (!rows.length) return res.status(404).json({ success: false, message: "Data tidak ditemukan" });
        res.json({ success: true, message: "Data berhasil diperbarui" });
      });
    }
    res.json({ success: true, message: "Data berhasil diperbarui" });
  });
};

exports.remove = (req, res) => {
  if (!getSchema(req, res)) return;
  if (!validId(req.params.id)) {
    return res.status(400).json({ success: false, message: "ID tidak valid" });
  }
  adminModel.remove(req.params.resource, req.params.id, (err, result) => {
    if (err) return respondWithError(res, "Gagal menghapus data", err);
    if (!result.affectedRows) {
      return res.status(404).json({ success: false, message: "Data tidak ditemukan" });
    }
    res.json({ success: true, message: "Data berhasil dihapus" });
  });
};