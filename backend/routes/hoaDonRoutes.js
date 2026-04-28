const express = require("express");
const router = express.Router();
const hoaDonController = require("../controllers/hoaDonController");

router.get("/", hoaDonController.getAllHoaDon);
router.get("/:id", hoaDonController.getHoaDonById);
router.post("/", hoaDonController.createHoaDon);
router.put("/:id", hoaDonController.updateHoaDon);
router.delete("/:id", hoaDonController.deleteHoaDon);

// Route xác nhận thanh toán
router.put("/thanhtoan/:id", hoaDonController.xacNhanThanhToan);

module.exports = router;
