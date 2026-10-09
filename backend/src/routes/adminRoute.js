const express = require("express");
const adminController = require("../controllers/adminController");

const router = express.Router();

router.get("/:resource", adminController.getAll);
router.get("/:resource/:id", adminController.getById);
router.post("/:resource", adminController.create);
router.put("/:resource/:id", adminController.update);
router.delete("/:resource/:id", adminController.remove);

module.exports = router;