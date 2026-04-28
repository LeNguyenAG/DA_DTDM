const db = require("../config/db");

// Lấy tất cả hóa đơn
exports.getAllHoaDon = (callback) => {
  const sql = "SELECT * FROM hoa_don";
  db.query(sql, callback);
};

// Lấy 1 hóa đơn theo id
exports.getHoaDonById = (id, callback) => {
  const sql = "SELECT * FROM hoa_don WHERE ma_hoa_don = ?";
  db.query(sql, [id], callback);
};

// Thêm hóa đơn
exports.createHoaDon = (data, callback) => {
  const sql = `
    INSERT INTO hoa_don
    (ma_phong, thang, nam, tien_phong, so_dien_tieu_thu, don_gia_dien, tien_dien, tien_nuoc, tong_tien, trang_thai_thanh_toan)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;
  db.query(
    sql,
    [
      data.ma_phong,
      data.thang,
      data.nam,
      data.tien_phong,
      data.so_dien_tieu_thu,
      data.don_gia_dien,
      data.tien_dien,
      data.tien_nuoc,
      data.tong_tien,
      data.trang_thai_thanh_toan,
    ],
    callback,
  );
};

// Sửa hóa đơn
exports.updateHoaDon = (id, data, callback) => {
  const sql = `
    UPDATE hoa_don
    SET ma_phong = ?, thang = ?, nam = ?, tien_phong = ?, so_dien_tieu_thu = ?, don_gia_dien = ?, tien_dien = ?, tien_nuoc = ?, tong_tien = ?, trang_thai_thanh_toan = ?
    WHERE ma_hoa_don = ?
  `;
  db.query(
    sql,
    [
      data.ma_phong,
      data.thang,
      data.nam,
      data.tien_phong,
      data.so_dien_tieu_thu,
      data.don_gia_dien,
      data.tien_dien,
      data.tien_nuoc,
      data.tong_tien,
      data.trang_thai_thanh_toan,
      id,
    ],
    callback,
  );
};

// Xóa hóa đơn
exports.deleteHoaDon = (id, callback) => {
  const sql = "DELETE FROM hoa_don WHERE ma_hoa_don = ?";
  db.query(sql, [id], callback);
};

// Cập nhật trạng thái thanh toán
exports.updateTrangThaiThanhToan = (id, trangThai, callback) => {
  const sql = `
    UPDATE hoa_don
    SET trang_thai_thanh_toan = ?
    WHERE ma_hoa_don = ?
  `;
  db.query(sql, [trangThai, id], callback);
};
