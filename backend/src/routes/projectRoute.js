const express = require("express");
const router = express.Router();
const projectController = require("../controllers/projectController");

// Route sekarang cuma mengarahkan ke controller — semua logika
// query & response sudah dipindahkan ke controller/model.

router.get("/", projectController.getProjects);
router.get("/:id", projectController.getProjectDetail);

module.exports = router;
