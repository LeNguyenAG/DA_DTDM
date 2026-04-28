const db = require("../config/db");

const TaiKhoanModel = {
  getAll: (callback) => {
    const sql = `
      SELECT ma_tai_khoan, ten_dang_nhap, mat_khau, vai_tro
      FROM tai_khoan
      ORDER BY ma_tai_khoan DESC
    `;
    db.query(sql, callback);
  },

  getById: (id, callback) => {
    const sql = `
      SELECT ma_tai_khoan, ten_dang_nhap, mat_khau, vai_tro
      FROM tai_khoan
      WHERE ma_tai_khoan = ?
      LIMIT 1
    `;
    db.query(sql, [id], callback);
  },

  getByUsername: (ten_dang_nhap, callback) => {
    const sql = `
      SELECT ma_tai_khoan, ten_dang_nhap, mat_khau, vai_tro
      FROM tai_khoan
      WHERE ten_dang_nhap = ?
      LIMIT 1
    `;
    db.query(sql, [ten_dang_nhap], callback);
  },

  create: (data, callback) => {
    const sql = `
      INSERT INTO tai_khoan (ten_dang_nhap, mat_khau, vai_tro)
      VALUES (?, ?, ?)
    `;
    db.query(sql, [data.ten_dang_nhap, data.mat_khau, data.vai_tro], callback);
  },

  update: (id, data, callback) => {
    const sql = `
      UPDATE tai_khoan
      SET ten_dang_nhap = ?, mat_khau = ?, vai_tro = ?
      WHERE ma_tai_khoan = ?
    `;
    db.query(
      sql,
      [data.ten_dang_nhap, data.mat_khau, data.vai_tro, id],
      callback,
    );
  },

  updatePassword: (id, hashedPassword, callback) => {
    const sql = `
      UPDATE tai_khoan
      SET mat_khau = ?
      WHERE ma_tai_khoan = ?
    `;
    db.query(sql, [hashedPassword, id], callback);
  },

  delete: (id, callback) => {
    const sql = `DELETE FROM tai_khoan WHERE ma_tai_khoan = ?`;
    db.query(sql, [id], callback);
  },
};

module.exports = TaiKhoanModel;
