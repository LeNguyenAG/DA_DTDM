const bcrypt = require("bcryptjs");
const TaiKhoanModel = require("../models/taiKhoanModel");

const DEFAULT_RESET_PASSWORD = "123456";

const getAllTaiKhoan = (req, res) => {
  TaiKhoanModel.getAll((err, results) => {
    if (err) {
      return res.status(500).json({
        message: "Lỗi lấy danh sách tài khoản",
        error: err,
      });
    }

    res.status(200).json(results);
  });
};

const getTaiKhoanById = (req, res) => {
  const { id } = req.params;

  TaiKhoanModel.getById(id, (err, results) => {
    if (err) {
      return res.status(500).json({
        message: "Lỗi lấy tài khoản",
        error: err,
      });
    }

    if (!results || results.length === 0) {
      return res.status(404).json({ message: "Không tìm thấy tài khoản" });
    }

    res.status(200).json(results[0]);
  });
};

const createTaiKhoan = async (req, res) => {
  const { ten_dang_nhap, mat_khau, vai_tro } = req.body;

  if (!ten_dang_nhap || !mat_khau || !vai_tro) {
    return res.status(400).json({
      message: "Vui lòng nhập đầy đủ thông tin tài khoản",
    });
  }

  try {
    const hashedPassword = await bcrypt.hash(mat_khau, 10);

    TaiKhoanModel.create(
      {
        ten_dang_nhap,
        mat_khau: hashedPassword,
        vai_tro,
      },
      (err, result) => {
        if (err) {
          return res.status(500).json({
            message: "Lỗi thêm tài khoản",
            error: err,
          });
        }

        res.status(201).json({
          message: "Thêm tài khoản thành công",
          data: result,
        });
      },
    );
  } catch (error) {
    return res.status(500).json({
      message: "Lỗi băm mật khẩu",
      error,
    });
  }
};

const updateTaiKhoan = (req, res) => {
  const { id } = req.params;
  const { ten_dang_nhap, mat_khau, vai_tro } = req.body;

  if (!ten_dang_nhap || !vai_tro) {
    return res.status(400).json({
      message: "Vui lòng nhập tên đăng nhập và vai trò",
    });
  }

  TaiKhoanModel.getById(id, async (findErr, results) => {
    if (findErr) {
      return res.status(500).json({
        message: "Lỗi lấy tài khoản hiện tại",
        error: findErr,
      });
    }

    if (!results || results.length === 0) {
      return res.status(404).json({
        message: "Không tìm thấy tài khoản",
      });
    }

    try {
      let finalPassword = results[0].mat_khau;

      if (mat_khau && String(mat_khau).trim() !== "") {
        finalPassword = await bcrypt.hash(mat_khau, 10);
      }

      TaiKhoanModel.update(
        id,
        {
          ten_dang_nhap,
          mat_khau: finalPassword,
          vai_tro,
        },
        (err, result) => {
          if (err) {
            return res.status(500).json({
              message: "Lỗi cập nhật tài khoản",
              error: err,
            });
          }

          res.status(200).json({
            message: "Cập nhật tài khoản thành công",
            data: result,
          });
        },
      );
    } catch (error) {
      return res.status(500).json({
        message: "Lỗi xử lý mật khẩu",
        error,
      });
    }
  });
};

const resetPassword = async (req, res) => {
  const { id } = req.params;

  try {
    const hashedPassword = await bcrypt.hash(DEFAULT_RESET_PASSWORD, 10);

    TaiKhoanModel.updatePassword(id, hashedPassword, (err, result) => {
      if (err) {
        return res.status(500).json({
          message: "Không thể reset mật khẩu",
          error: err,
        });
      }

      return res.status(200).json({
        message: `Đã reset mật khẩu về mặc định: ${DEFAULT_RESET_PASSWORD}`,
        data: result,
      });
    });
  } catch (error) {
    return res.status(500).json({
      message: "Lỗi reset mật khẩu",
      error,
    });
  }
};

const deleteTaiKhoan = (req, res) => {
  const { id } = req.params;

  TaiKhoanModel.delete(id, (err, result) => {
    if (err) {
      return res.status(500).json({
        message:
          "Không thể xóa tài khoản. Có thể tài khoản này đang được liên kết với sinh viên.",
        error: err,
      });
    }

    res.status(200).json({
      message: "Xóa tài khoản thành công",
      data: result,
    });
  });
};

module.exports = {
  getAllTaiKhoan,
  getTaiKhoanById,
  createTaiKhoan,
  updateTaiKhoan,
  resetPassword,
  deleteTaiKhoan,
};
