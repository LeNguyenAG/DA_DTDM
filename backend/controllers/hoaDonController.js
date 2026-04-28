const hoaDonModel = require("../models/hoaDonModel");
const phongModel = require("../models/phongModel");

// Lấy tất cả hóa đơn
exports.getAllHoaDon = (req, res) => {
  hoaDonModel.getAllHoaDon((err, result) => {
    if (err) {
      return res.status(500).json({
        message: "Lỗi lấy danh sách hóa đơn",
        error: err,
      });
    }

    res.status(200).json(result);
  });
};

// Lấy 1 hóa đơn theo id
exports.getHoaDonById = (req, res) => {
  const { id } = req.params;

  hoaDonModel.getHoaDonById(id, (err, result) => {
    if (err) {
      return res.status(500).json({
        message: "Lỗi lấy chi tiết hóa đơn",
        error: err,
      });
    }

    if (result.length === 0) {
      return res.status(404).json({
        message: "Không tìm thấy hóa đơn",
      });
    }

    res.status(200).json(result[0]);
  });
};

// Thêm hóa đơn - tự tính tiền
exports.createHoaDon = (req, res) => {
  const { ma_phong, thang, nam, so_dien_tieu_thu, don_gia_dien } = req.body;

  if (
    !ma_phong ||
    !thang ||
    !nam ||
    so_dien_tieu_thu == null ||
    don_gia_dien == null
  ) {
    return res.status(400).json({
      message: "Vui lòng nhập đầy đủ thông tin tạo hóa đơn",
    });
  }

  // Kiểm tra phòng tồn tại
  phongModel.getPhongById(ma_phong, (err, phongResult) => {
    if (err) {
      return res.status(500).json({
        message: "Lỗi kiểm tra phòng",
        error: err,
      });
    }

    if (phongResult.length === 0) {
      return res.status(404).json({
        message: "Không tìm thấy phòng",
      });
    }

    const phong = phongResult[0];

    const tien_phong = Number(phong.gia_phong);
    const tien_nuoc = Number(phong.tien_nuoc_co_dinh);
    const tien_dien = Number(so_dien_tieu_thu) * Number(don_gia_dien);
    const tong_tien = tien_phong + tien_dien + tien_nuoc;

    const data = {
      ma_phong,
      thang,
      nam,
      tien_phong,
      so_dien_tieu_thu,
      don_gia_dien,
      tien_dien,
      tien_nuoc,
      tong_tien,
      trang_thai_thanh_toan: "chua_thanh_toan",
    };

    hoaDonModel.createHoaDon(data, (err2, result) => {
      if (err2) {
        return res.status(500).json({
          message: "Lỗi thêm hóa đơn",
          error: err2,
        });
      }

      res.status(201).json({
        message: "Thêm hóa đơn thành công",
        hoa_don: data,
        ket_qua_sql: result,
      });
    });
  });
};

// Sửa hóa đơn
exports.updateHoaDon = (req, res) => {
  const { id } = req.params;

  const {
    ma_phong,
    thang,
    nam,
    tien_phong,
    so_dien_tieu_thu,
    don_gia_dien,
    tien_dien,
    tien_nuoc,
    tong_tien,
    trang_thai_thanh_toan,
  } = req.body;

  const data = {
    ma_phong,
    thang,
    nam,
    tien_phong,
    so_dien_tieu_thu,
    don_gia_dien,
    tien_dien,
    tien_nuoc,
    tong_tien,
    trang_thai_thanh_toan,
  };

  hoaDonModel.updateHoaDon(id, data, (err, result) => {
    if (err) {
      return res.status(500).json({
        message: "Lỗi sửa hóa đơn",
        error: err,
      });
    }

    res.status(200).json({
      message: "Sửa hóa đơn thành công",
      data: result,
    });
  });
};

// Xóa hóa đơn
exports.deleteHoaDon = (req, res) => {
  const { id } = req.params;

  hoaDonModel.deleteHoaDon(id, (err, result) => {
    if (err) {
      return res.status(500).json({
        message: "Lỗi xóa hóa đơn",
        error: err,
      });
    }

    res.status(200).json({
      message: "Xóa hóa đơn thành công",
      data: result,
    });
  });
};

// Xác nhận thanh toán
exports.xacNhanThanhToan = (req, res) => {
  const { id } = req.params;

  hoaDonModel.updateTrangThaiThanhToan(id, "da_thanh_toan", (err, result) => {
    if (err) {
      return res.status(500).json({
        message: "Lỗi xác nhận thanh toán",
        error: err,
      });
    }

    res.status(200).json({
      message: "Xác nhận thanh toán thành công",
      data: result,
    });
  });
};
