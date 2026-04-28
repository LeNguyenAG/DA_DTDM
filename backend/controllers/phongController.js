const phongModel = require("../models/phongModel");

// Lấy tất cả phòng
exports.getAllPhong = (req, res) => {
  phongModel.getAllPhong((err, result) => {
    if (err) {
      return res.status(500).json({
        message: "Lỗi lấy danh sách phòng",
        error: err,
      });
    }

    res.status(200).json(result);
  });
};

// Lấy 1 phòng theo id
exports.getPhongById = (req, res) => {
  const { id } = req.params;

  phongModel.getPhongById(id, (err, result) => {
    if (err) {
      return res.status(500).json({
        message: "Lỗi lấy chi tiết phòng",
        error: err,
      });
    }

    if (result.length === 0) {
      return res.status(404).json({
        message: "Không tìm thấy phòng",
      });
    }

    res.status(200).json(result[0]);
  });
};

// Thêm phòng
exports.createPhong = (req, res) => {
  const {
    ten_phong,
    loai_phong,
    gia_phong,
    suc_chua,
    so_nguoi_hien_tai,
    tien_nuoc_co_dinh,
    trang_thai,
  } = req.body;

  if (
    !ten_phong ||
    !loai_phong ||
    gia_phong == null ||
    suc_chua == null ||
    so_nguoi_hien_tai == null ||
    tien_nuoc_co_dinh == null ||
    !trang_thai
  ) {
    return res.status(400).json({
      message: "Vui lòng nhập đầy đủ thông tin phòng",
    });
  }

  const data = {
    ten_phong,
    loai_phong,
    gia_phong,
    suc_chua,
    so_nguoi_hien_tai,
    tien_nuoc_co_dinh,
    trang_thai,
  };

  phongModel.createPhong(data, (err, result) => {
    if (err) {
      return res.status(500).json({
        message: "Lỗi thêm phòng",
        error: err,
      });
    }

    res.status(201).json({
      message: "Thêm phòng thành công",
      data: result,
    });
  });
};

// Sửa phòng
exports.updatePhong = (req, res) => {
  const { id } = req.params;

  const {
    ten_phong,
    loai_phong,
    gia_phong,
    suc_chua,
    so_nguoi_hien_tai,
    tien_nuoc_co_dinh,
    trang_thai,
  } = req.body;

  const data = {
    ten_phong,
    loai_phong,
    gia_phong,
    suc_chua,
    so_nguoi_hien_tai,
    tien_nuoc_co_dinh,
    trang_thai,
  };

  phongModel.updatePhong(id, data, (err, result) => {
    if (err) {
      return res.status(500).json({
        message: "Lỗi sửa phòng",
        error: err,
      });
    }

    res.status(200).json({
      message: "Sửa phòng thành công",
      data: result,
    });
  });
};

// Xóa phòng
exports.deletePhong = (req, res) => {
  const { id } = req.params;

  phongModel.deletePhong(id, (err, result) => {
    if (err) {
      return res.status(500).json({
        message: "Lỗi xóa phòng",
        error: err,
      });
    }

    res.status(200).json({
      message: "Xóa phòng thành công",
      data: result,
    });
  });
};
