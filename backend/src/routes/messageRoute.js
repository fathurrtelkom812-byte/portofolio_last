const express = require("express");
const router = express.Router();
const contactController = require("../controllers/contactController");

// Endpoint tetap /api/messages (supaya frontend Contact yang sudah
// jalan tidak perlu diubah lagi), tapi di belakang layar sekarang
// datanya disimpan ke tabel "contacts" lewat controller & model.

router.post("/", contactController.sendMessage);
router.get("/", contactController.getMessages);

module.exports = router;
