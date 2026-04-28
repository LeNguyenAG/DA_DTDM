const express = require("express");
const router = express.Router();
const taiKhoanController = require("../controllers/taiKhoanController");

router.get("/", taiKhoanController.getAllTaiKhoan);
router.get("/:id", taiKhoanController.getTaiKhoanById);
router.post("/", taiKhoanController.createTaiKhoan);
router.put("/:id/reset-password", taiKhoanController.resetPassword);
router.put("/:id", taiKhoanController.updateTaiKhoan);
router.delete("/:id", taiKhoanController.deleteTaiKhoan);

module.exports = router;
