const projectModel = require("../models/projectModel");

// Controller: terima request dari route, panggil model,
// lalu kirim response ke browser lewat callback.

exports.getProjects = (req, res) => {
  projectModel.getAllProjects((err, results) => {
    if (err) {
      return res.status(500).json({
        success: false,
        message: "Gagal mengambil data project",
        error: err.message,
      });
    }

    res.json({
      success: true,
      message: "Berhasil mengambil data project",
      data: results,
    });
  });
};

exports.getProjectDetail = (req, res) => {
  const { id } = req.params;

  projectModel.getProjectById(id, (err, results) => {
    if (err) {
      return res.status(500).json({
        success: false,
        message: "Gagal mengambil detail project",
        error: err.message,
      });
    }

    if (results.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Project tidak ditemukan",
      });
    }

    res.json({
      success: true,
      message: "Berhasil mengambil detail project",
      data: results[0],
    });
  });
};
