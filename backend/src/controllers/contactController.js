const contactModel = require("../models/contactModel");

// Controller untuk pesan dari form Contact (tabel contacts).

exports.sendMessage = (req, res) => {
  const { name, email, subject, message } = req.body;

  // Validasi input wajib
  if (!name || !email || !message) {
    return res.status(400).json({
      success: false,
      message: "Nama, email, dan pesan wajib diisi",
    });
  }

  contactModel.createMessage({ name, email, subject, message }, (err, results) => {
    if (err) {
      return res.status(500).json({
        success: false,
        message: "Gagal menyimpan pesan",
        error: err.message,
      });
    }

    res.status(201).json({
      success: true,
      message: "Pesan berhasil dikirim dan disimpan!",
      data: {
        id: results.insertId,
        name,
        email,
        subject,
        message,
      },
    });
  });
};

exports.getMessages = (req, res) => {
  contactModel.getAllMessages((err, results) => {
    if (err) {
      return res.status(500).json({
        success: false,
        message: "Gagal mengambil data pesan",
        error: err.message,
      });
    }

    res.json({
      success: true,
      message: "Berhasil mengambil data pesan",
      data: results,
    });
  });
};
