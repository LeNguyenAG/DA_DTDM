const db = require("../config/db");

// Lấy tất cả sinh viên
exports.getAllSinhVien = (callback) => {
  const sql = "SELECT * FROM sinh_vien";
  db.query(sql, callback);
};

// Lấy 1 sinh viên theo id
exports.getSinhVienById = (id, callback) => {
  const sql = "SELECT * FROM sinh_vien WHERE ma_sinh_vien = ?";
  db.query(sql, [id], callback);
};

// Thêm sinh viên
exports.createSinhVien = (data, callback) => {
  const sql = `
    INSERT INTO sinh_vien
    (ho_ten, gioi_tinh, ngay_sinh, so_dien_thoai, cccd, truong, ma_tai_khoan)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `;
  db.query(
    sql,
    [
      data.ho_ten,
      data.gioi_tinh,
      data.ngay_sinh,
      data.so_dien_thoai,
      data.cccd,
      data.truong,
      data.ma_tai_khoan,
    ],
    callback,
  );
};

// Sửa sinh viên
exports.updateSinhVien = (id, data, callback) => {
  const sql = `
    UPDATE sinh_vien
    SET ho_ten = ?, gioi_tinh = ?, ngay_sinh = ?, so_dien_thoai = ?, cccd = ?, truong = ?, ma_tai_khoan = ?
    WHERE ma_sinh_vien = ?
  `;
  db.query(
    sql,
    [
      data.ho_ten,
      data.gioi_tinh,
      data.ngay_sinh,
      data.so_dien_thoai,
      data.cccd,
      data.truong,
      data.ma_tai_khoan,
      id,
    ],
    callback,
  );
};

// Xóa sinh viên
exports.deleteSinhVien = (id, callback) => {
  const sql = "DELETE FROM sinh_vien WHERE ma_sinh_vien = ?";
  db.query(sql, [id], callback);
};
