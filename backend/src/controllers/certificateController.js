const certificateModel = require("../models/certificateModel");

exports.getCertificates = (req, res) => {
  certificateModel.getAllCertificates((err, results) => {
    if (err) {
      return res.status(500).json({
        success: false,
        message: "Gagal mengambil data certificates",
        error: err.message,
      });
    }

    res.json({
      success: true,
      message: "Berhasil mengambil data certificates",
      data: results,
    });
  });
};
