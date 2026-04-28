const express = require("express");
const router = express.Router();
const sinhVienController = require("../controllers/sinhVienController");

router.get("/", sinhVienController.getAllSinhVien);
router.get("/:id", sinhVienController.getSinhVienById);
router.post("/", sinhVienController.createSinhVien);
router.put("/:id", sinhVienController.updateSinhVien);
router.delete("/:id", sinhVienController.deleteSinhVien);

module.exports = router;
