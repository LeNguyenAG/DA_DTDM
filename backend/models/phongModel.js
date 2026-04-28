const db = require("../config/db");

// Lấy tất cả phòng
exports.getAllPhong = (callback) => {
  const sql = "SELECT * FROM phong";
  db.query(sql, callback);
};

// Lấy 1 phòng theo id
exports.getPhongById = (id, callback) => {
  const sql = "SELECT * FROM phong WHERE ma_phong = ?";
  db.query(sql, [id], callback);
};

// Thêm phòng
exports.createPhong = (data, callback) => {
  const sql = `
    INSERT INTO phong 
    (ten_phong, loai_phong, gia_phong, suc_chua, so_nguoi_hien_tai, tien_nuoc_co_dinh, trang_thai)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `;
  db.query(
    sql,
    [
      data.ten_phong,
      data.loai_phong,
      data.gia_phong,
      data.suc_chua,
      data.so_nguoi_hien_tai,
      data.tien_nuoc_co_dinh,
      data.trang_thai,
    ],
    callback,
  );
};

// Sửa phòng
exports.updatePhong = (id, data, callback) => {
  const sql = `
    UPDATE phong
    SET ten_phong = ?, loai_phong = ?, gia_phong = ?, suc_chua = ?, 
        so_nguoi_hien_tai = ?, tien_nuoc_co_dinh = ?, trang_thai = ?
    WHERE ma_phong = ?
  `;
  db.query(
    sql,
    [
      data.ten_phong,
      data.loai_phong,
      data.gia_phong,
      data.suc_chua,
      data.so_nguoi_hien_tai,
      data.tien_nuoc_co_dinh,
      data.trang_thai,
      id,
    ],
    callback,
  );
};

// Xóa phòng
exports.deletePhong = (id, callback) => {
  const sql = "DELETE FROM phong WHERE ma_phong = ?";
  db.query(sql, [id], callback);
};

// Cập nhật số người hiện tại và trạng thái phòng
exports.updateSoNguoiVaTrangThai = (
  id,
  soNguoiHienTai,
  trangThai,
  callback,
) => {
  const sql = `
    UPDATE phong
    SET so_nguoi_hien_tai = ?, trang_thai = ?
    WHERE ma_phong = ?
  `;
  db.query(sql, [soNguoiHienTai, trangThai, id], callback);
};
