const db = require("../config/db");

// Lấy tất cả hợp đồng
exports.getAllHopDong = (callback) => {
  const sql = "SELECT * FROM hop_dong";
  db.query(sql, callback);
};

// Lấy 1 hợp đồng theo id
exports.getHopDongById = (id, callback) => {
  const sql = "SELECT * FROM hop_dong WHERE ma_hop_dong = ?";
  db.query(sql, [id], callback);
};

// Thêm hợp đồng
exports.createHopDong = (data, callback) => {
  const sql = `
    INSERT INTO hop_dong
    (ma_sinh_vien, ma_phong, ngay_bat_dau, ngay_ket_thuc, tien_coc, trang_thai)
    VALUES (?, ?, ?, ?, ?, ?)
  `;
  db.query(
    sql,
    [
      data.ma_sinh_vien,
      data.ma_phong,
      data.ngay_bat_dau,
      data.ngay_ket_thuc,
      data.tien_coc,
      data.trang_thai,
    ],
    callback,
  );
};

// Sửa hợp đồng
exports.updateHopDong = (id, data, callback) => {
  const sql = `
    UPDATE hop_dong
    SET ma_sinh_vien = ?, ma_phong = ?, ngay_bat_dau = ?, ngay_ket_thuc = ?, tien_coc = ?, trang_thai = ?
    WHERE ma_hop_dong = ?
  `;
  db.query(
    sql,
    [
      data.ma_sinh_vien,
      data.ma_phong,
      data.ngay_bat_dau,
      data.ngay_ket_thuc,
      data.tien_coc,
      data.trang_thai,
      id,
    ],
    callback,
  );
};

// Xóa hợp đồng
exports.deleteHopDong = (id, callback) => {
  const sql = "DELETE FROM hop_dong WHERE ma_hop_dong = ?";
  db.query(sql, [id], callback);
};
