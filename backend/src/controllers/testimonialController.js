const testimonialModel = require("../models/testimonialModel");

exports.getTestimonials = (req, res) => {
  testimonialModel.getAllTestimonials((err, results) => {
    if (err) {
      return res.status(500).json({
        success: false,
        message: "Gagal mengambil data testimonials",
        error: err.message,
      });
    }

    res.json({
      success: true,
      message: "Berhasil mengambil data testimonials",
      data: results,
    });
  });
};
