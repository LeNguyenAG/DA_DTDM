const db = require("../config/db");

function normalizeTrangThai(value) {
  const text = String(value || "")
    .trim()
    .toLowerCase();

  if (
    text === "con_hieu_luc" ||
    text === "còn hiệu lực" ||
    text === "con hieu luc" ||
    text === "dang_hieu_luc"
  ) {
    return "con_hieu_luc";
  }

  if (
    text === "het_hieu_luc" ||
    text === "hết hiệu lực" ||
    text === "het hieu luc" ||
    text === "khong_hieu_luc"
  ) {
    return "het_hieu_luc";
  }

  return text;
}

function isConHieuLuc(trangThai) {
  return normalizeTrangThai(trangThai) === "con_hieu_luc";
}

function getHopDongById(maHopDong, callback) {
  db.query(
    "SELECT * FROM hop_dong WHERE ma_hop_dong = ? LIMIT 1",
    [maHopDong],
    (err, results) => {
      if (err) return callback(err);
      callback(null, results && results.length ? results[0] : null);
    },
  );
}

function getPhongById(maPhong, callback) {
  db.query(
    "SELECT * FROM phong WHERE ma_phong = ? LIMIT 1",
    [maPhong],
    (err, results) => {
      if (err) return callback(err);
      callback(null, results && results.length ? results[0] : null);
    },
  );
}

function countActiveContractsForStudent(
  maSinhVien,
  excludeMaHopDong,
  callback,
) {
  db.query(
    "SELECT ma_hop_dong, trang_thai FROM hop_dong WHERE ma_sinh_vien = ?",
    [maSinhVien],
    (err, results) => {
      if (err) return callback(err);

      const total = (results || []).filter((item) => {
        if (
          excludeMaHopDong &&
          Number(item.ma_hop_dong) === Number(excludeMaHopDong)
        ) {
          return false;
        }
        return isConHieuLuc(item.trang_thai);
      }).length;

      callback(null, total);
    },
  );
}

function updateTrangThaiPhong(maPhong, callback) {
  getPhongById(maPhong, (err, phong) => {
    if (err) return callback(err);
    if (!phong) return callback(new Error("Không tìm thấy phòng"));

    const soNguoi = Number(phong.so_nguoi_hien_tai || 0);
    const sucChua = Number(phong.suc_chua || 0);

    let trangThaiMoi = "trong";
    if (soNguoi <= 0) {
      trangThaiMoi = "trong";
    } else if (soNguoi < sucChua) {
      trangThaiMoi = "con_cho";
    } else {
      trangThaiMoi = "day";
    }

    db.query(
      "UPDATE phong SET trang_thai = ? WHERE ma_phong = ?",
      [trangThaiMoi, maPhong],
      callback,
    );
  });
}

function roomHasSpace(maPhong, callback) {
  getPhongById(maPhong, (err, phong) => {
    if (err) return callback(err);
    if (!phong) return callback(new Error("Không tìm thấy phòng"));

    const soNguoi = Number(phong.so_nguoi_hien_tai || 0);
    const sucChua = Number(phong.suc_chua || 0);

    if (soNguoi >= sucChua) {
      return callback(new Error("Phòng đã đầy, không thể thêm sinh viên"));
    }

    callback(null, true);
  });
}

function tangNguoiTrongPhong(maPhong, callback) {
  getPhongById(maPhong, (err, phong) => {
    if (err) return callback(err);
    if (!phong) return callback(new Error("Không tìm thấy phòng"));

    const soNguoi = Number(phong.so_nguoi_hien_tai || 0);
    const sucChua = Number(phong.suc_chua || 0);

    if (soNguoi >= sucChua) {
      return callback(new Error("Phòng đã đầy, không thể thêm sinh viên"));
    }

    db.query(
      "UPDATE phong SET so_nguoi_hien_tai = so_nguoi_hien_tai + 1 WHERE ma_phong = ?",
      [maPhong],
      (updateErr) => {
        if (updateErr) return callback(updateErr);
        updateTrangThaiPhong(maPhong, callback);
      },
    );
  });
}

function giamNguoiTrongPhong(maPhong, callback) {
  getPhongById(maPhong, (err, phong) => {
    if (err) return callback(err);
    if (!phong) return callback(new Error("Không tìm thấy phòng"));

    const soNguoi = Number(phong.so_nguoi_hien_tai || 0);
    const soNguoiMoi = Math.max(soNguoi - 1, 0);

    db.query(
      "UPDATE phong SET so_nguoi_hien_tai = ? WHERE ma_phong = ?",
      [soNguoiMoi, maPhong],
      (updateErr) => {
        if (updateErr) return callback(updateErr);
        updateTrangThaiPhong(maPhong, callback);
      },
    );
  });
}

exports.getAllHopDong = (req, res) => {
  const sql = `
    SELECT *
    FROM hop_dong
    ORDER BY ma_hop_dong DESC
  `;

  db.query(sql, (err, results) => {
    if (err) {
      return res.status(500).json({
        message: "Lỗi lấy danh sách hợp đồng",
        error: err,
      });
    }

    res.status(200).json(results || []);
  });
};

exports.getHopDongById = (req, res) => {
  const { id } = req.params;

  getHopDongById(id, (err, hopDong) => {
    if (err) {
      return res.status(500).json({
        message: "Lỗi lấy hợp đồng",
        error: err,
      });
    }

    if (!hopDong) {
      return res.status(404).json({
        message: "Không tìm thấy hợp đồng",
      });
    }

    res.status(200).json(hopDong);
  });
};

exports.createHopDong = (req, res) => {
  const {
    ma_sinh_vien,
    ma_phong,
    ngay_bat_dau,
    ngay_ket_thuc,
    tien_coc,
    trang_thai,
  } = req.body;

  const trangThaiMoi = normalizeTrangThai(trang_thai || "con_hieu_luc");

  if (!ma_sinh_vien || !ma_phong || !ngay_bat_dau || !ngay_ket_thuc) {
    return res.status(400).json({
      message: "Vui lòng nhập đầy đủ thông tin hợp đồng",
    });
  }

  if (new Date(ngay_ket_thuc) < new Date(ngay_bat_dau)) {
    return res.status(400).json({
      message: "Ngày kết thúc không được nhỏ hơn ngày bắt đầu",
    });
  }

  const insertContract = () => {
    const sql = `
      INSERT INTO hop_dong (
        ma_sinh_vien,
        ma_phong,
        ngay_bat_dau,
        ngay_ket_thuc,
        tien_coc,
        trang_thai
      )
      VALUES (?, ?, ?, ?, ?, ?)
    `;

    db.query(
      sql,
      [
        ma_sinh_vien,
        ma_phong,
        ngay_bat_dau,
        ngay_ket_thuc,
        tien_coc || 0,
        trangThaiMoi,
      ],
      (insertErr, result) => {
        if (insertErr) {
          return res.status(500).json({
            message: "Lỗi thêm hợp đồng",
            error: insertErr,
          });
        }

        if (!isConHieuLuc(trangThaiMoi)) {
          return res.status(201).json({
            message: "Thêm hợp đồng thành công",
            data: result,
          });
        }

        tangNguoiTrongPhong(ma_phong, (incErr) => {
          if (incErr) {
            return res.status(500).json({
              message: "Đã thêm hợp đồng nhưng lỗi cập nhật phòng",
              error: incErr.message || incErr,
            });
          }

          return res.status(201).json({
            message: "Thêm hợp đồng thành công",
            data: result,
          });
        });
      },
    );
  };

  if (!isConHieuLuc(trangThaiMoi)) {
    return insertContract();
  }

  countActiveContractsForStudent(ma_sinh_vien, null, (countErr, total) => {
    if (countErr) {
      return res.status(500).json({
        message: "Lỗi kiểm tra hợp đồng hiện tại của sinh viên",
        error: countErr,
      });
    }

    if (total > 0) {
      return res.status(400).json({
        message: "Sinh viên này đã có hợp đồng còn hiệu lực",
      });
    }

    roomHasSpace(ma_phong, (roomErr) => {
      if (roomErr) {
        return res.status(400).json({
          message: roomErr.message || "Phòng không còn chỗ",
        });
      }

      insertContract();
    });
  });
};

exports.updateHopDong = (req, res) => {
  const { id } = req.params;
  const {
    ma_sinh_vien,
    ma_phong,
    ngay_bat_dau,
    ngay_ket_thuc,
    tien_coc,
    trang_thai,
  } = req.body;

  const trangThaiMoi = normalizeTrangThai(trang_thai);

  if (
    !ma_sinh_vien ||
    !ma_phong ||
    !ngay_bat_dau ||
    !ngay_ket_thuc ||
    !trangThaiMoi
  ) {
    return res.status(400).json({
      message: "Vui lòng nhập đầy đủ thông tin hợp đồng",
    });
  }

  if (new Date(ngay_ket_thuc) < new Date(ngay_bat_dau)) {
    return res.status(400).json({
      message: "Ngày kết thúc không được nhỏ hơn ngày bắt đầu",
    });
  }

  getHopDongById(id, (findErr, hopDongCu) => {
    if (findErr) {
      return res.status(500).json({
        message: "Lỗi lấy hợp đồng hiện tại",
        error: findErr,
      });
    }

    if (!hopDongCu) {
      return res.status(404).json({
        message: "Không tìm thấy hợp đồng",
      });
    }

    const trangThaiCu = normalizeTrangThai(hopDongCu.trang_thai);
    const oldActive = isConHieuLuc(trangThaiCu);
    const newActive = isConHieuLuc(trangThaiMoi);

    const oldRoomId = Number(hopDongCu.ma_phong);
    const newRoomId = Number(ma_phong);
    const oldStudentId = Number(hopDongCu.ma_sinh_vien);
    const newStudentId = Number(ma_sinh_vien);

    const doUpdate = (callback) => {
      const sql = `
        UPDATE hop_dong
        SET ma_sinh_vien = ?,
            ma_phong = ?,
            ngay_bat_dau = ?,
            ngay_ket_thuc = ?,
            tien_coc = ?,
            trang_thai = ?
        WHERE ma_hop_dong = ?
      `;

      db.query(
        sql,
        [
          ma_sinh_vien,
          ma_phong,
          ngay_bat_dau,
          ngay_ket_thuc,
          tien_coc || 0,
          trangThaiMoi,
          id,
        ],
        callback,
      );
    };

    const finishSuccess = (result) => {
      return res.status(200).json({
        message: "Cập nhật hợp đồng thành công",
        data: result,
      });
    };

    const finishError = (message, errorObj) => {
      return res.status(500).json({
        message,
        error: errorObj?.message || errorObj,
      });
    };

    countActiveContractsForStudent(newStudentId, id, (countErr, total) => {
      if (countErr) {
        return res.status(500).json({
          message: "Lỗi kiểm tra hợp đồng còn hiệu lực",
          error: countErr,
        });
      }

      if (newActive && total > 0) {
        return res.status(400).json({
          message: "Sinh viên này đã có hợp đồng còn hiệu lực khác",
        });
      }

      if (!oldActive && !newActive) {
        return doUpdate((updateErr, result) => {
          if (updateErr) return finishError("Lỗi cập nhật hợp đồng", updateErr);
          finishSuccess(result);
        });
      }

      if (oldActive && !newActive) {
        return doUpdate((updateErr, result) => {
          if (updateErr) return finishError("Lỗi cập nhật hợp đồng", updateErr);

          giamNguoiTrongPhong(oldRoomId, (decErr) => {
            if (decErr) {
              return finishError(
                "Đã cập nhật hợp đồng nhưng lỗi cập nhật phòng",
                decErr,
              );
            }
            finishSuccess(result);
          });
        });
      }

      if (!oldActive && newActive) {
        return roomHasSpace(newRoomId, (roomErr) => {
          if (roomErr) {
            return res.status(400).json({
              message: roomErr.message || "Phòng không còn chỗ",
            });
          }

          doUpdate((updateErr, result) => {
            if (updateErr)
              return finishError("Lỗi cập nhật hợp đồng", updateErr);

            tangNguoiTrongPhong(newRoomId, (incErr) => {
              if (incErr) {
                return finishError(
                  "Đã cập nhật hợp đồng nhưng lỗi cập nhật phòng",
                  incErr,
                );
              }
              finishSuccess(result);
            });
          });
        });
      }

      // oldActive && newActive
      if (oldRoomId === newRoomId) {
        return doUpdate((updateErr, result) => {
          if (updateErr) return finishError("Lỗi cập nhật hợp đồng", updateErr);
          finishSuccess(result);
        });
      }

      roomHasSpace(newRoomId, (roomErr) => {
        if (roomErr) {
          return res.status(400).json({
            message: roomErr.message || "Phòng mới không còn chỗ",
          });
        }

        doUpdate((updateErr, result) => {
          if (updateErr) return finishError("Lỗi cập nhật hợp đồng", updateErr);

          giamNguoiTrongPhong(oldRoomId, (decErr) => {
            if (decErr) {
              return finishError(
                "Đã cập nhật hợp đồng nhưng lỗi giảm người phòng cũ",
                decErr,
              );
            }

            tangNguoiTrongPhong(newRoomId, (incErr) => {
              if (incErr) {
                return finishError(
                  "Đã cập nhật hợp đồng nhưng lỗi tăng người phòng mới",
                  incErr,
                );
              }

              finishSuccess(result);
            });
          });
        });
      });
    });
  });
};

exports.deleteHopDong = (req, res) => {
  const { id } = req.params;

  getHopDongById(id, (findErr, hopDong) => {
    if (findErr) {
      return res.status(500).json({
        message: "Lỗi lấy hợp đồng",
        error: findErr,
      });
    }

    if (!hopDong) {
      return res.status(404).json({
        message: "Không tìm thấy hợp đồng",
      });
    }

    const oldActive = isConHieuLuc(hopDong.trang_thai);
    const oldRoomId = Number(hopDong.ma_phong);

    db.query(
      "DELETE FROM hop_dong WHERE ma_hop_dong = ?",
      [id],
      (deleteErr, result) => {
        if (deleteErr) {
          return res.status(500).json({
            message: "Lỗi xóa hợp đồng",
            error: deleteErr,
          });
        }

        if (!oldActive) {
          return res.status(200).json({
            message: "Xóa hợp đồng thành công",
            data: result,
          });
        }

        giamNguoiTrongPhong(oldRoomId, (decErr) => {
          if (decErr) {
            return res.status(500).json({
              message: "Đã xóa hợp đồng nhưng lỗi cập nhật phòng",
              error: decErr.message || decErr,
            });
          }

          return res.status(200).json({
            message: "Xóa hợp đồng thành công",
            data: result,
          });
        });
      },
    );
  });
};
