const dashboardModel = require("../models/dashboardModel");

exports.getStats = (req, res) => {
  dashboardModel.getStats((err, results) => {
    if (err) {
      return res.status(500).json({
        success: false,
        message: "Gagal mengambil statistik dashboard",
        error: err.message,
      });
    }

    const stats = results[0];
    res.json({
      success: true,
      data: {
        projects: Number(stats.projects),
        skills: Number(stats.skills),
        certificates: Number(stats.certificates),
        testimonials: Number(stats.testimonials),
        contacts: Number(stats.contacts),
      },
    });
  });
};