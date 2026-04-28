const sinhVienModel = require("../models/sinhVienModel");

// Lấy tất cả sinh viên
exports.getAllSinhVien = (req, res) => {
  sinhVienModel.getAllSinhVien((err, result) => {
    if (err) {
      return res.status(500).json({
        message: "Lỗi lấy danh sách sinh viên",
        error: err,
      });
    }

    res.status(200).json(result);
  });
};

// Lấy 1 sinh viên theo id
exports.getSinhVienById = (req, res) => {
  const { id } = req.params;

  sinhVienModel.getSinhVienById(id, (err, result) => {
    if (err) {
      return res.status(500).json({
        message: "Lỗi lấy chi tiết sinh viên",
        error: err,
      });
    }

    if (result.length === 0) {
      return res.status(404).json({
        message: "Không tìm thấy sinh viên",
      });
    }

    res.status(200).json(result[0]);
  });
};

// Thêm sinh viên
exports.createSinhVien = (req, res) => {
  const {
    ho_ten,
    gioi_tinh,
    ngay_sinh,
    so_dien_thoai,
    cccd,
    truong,
    ma_tai_khoan,
  } = req.body;

  if (
    !ho_ten ||
    !gioi_tinh ||
    !ngay_sinh ||
    !so_dien_thoai ||
    !cccd ||
    !truong ||
    !ma_tai_khoan
  ) {
    return res.status(400).json({
      message: "Vui lòng nhập đầy đủ thông tin sinh viên",
    });
  }

  const data = {
    ho_ten,
    gioi_tinh,
    ngay_sinh,
    so_dien_thoai,
    cccd,
    truong,
    ma_tai_khoan,
  };

  sinhVienModel.createSinhVien(data, (err, result) => {
    if (err) {
      return res.status(500).json({
        message: "Lỗi thêm sinh viên",
        error: err,
      });
    }

    res.status(201).json({
      message: "Thêm sinh viên thành công",
      data: result,
    });
  });
};

// Sửa sinh viên
exports.updateSinhVien = (req, res) => {
  const { id } = req.params;

  const {
    ho_ten,
    gioi_tinh,
    ngay_sinh,
    so_dien_thoai,
    cccd,
    truong,
    ma_tai_khoan,
  } = req.body;

  const data = {
    ho_ten,
    gioi_tinh,
    ngay_sinh,
    so_dien_thoai,
    cccd,
    truong,
    ma_tai_khoan,
  };

  sinhVienModel.updateSinhVien(id, data, (err, result) => {
    if (err) {
      return res.status(500).json({
        message: "Lỗi sửa sinh viên",
        error: err,
      });
    }

    res.status(200).json({
      message: "Sửa sinh viên thành công",
      data: result,
    });
  });
};

// Xóa sinh viên
exports.deleteSinhVien = (req, res) => {
  const { id } = req.params;

  sinhVienModel.deleteSinhVien(id, (err, result) => {
    if (err) {
      return res.status(500).json({
        message: "Lỗi xóa sinh viên",
        error: err,
      });
    }

    res.status(200).json({
      message: "Xóa sinh viên thành công",
      data: result,
    });
  });
};
