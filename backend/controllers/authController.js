const bcrypt = require("bcryptjs");
const taiKhoanModel = require("../models/taiKhoanModel");

function isBcryptHash(value) {
  return typeof value === "string" && value.startsWith("$2");
}

exports.login = (req, res) => {
  const { ten_dang_nhap, mat_khau } = req.body;

  if (!ten_dang_nhap || !mat_khau) {
    return res.status(400).json({
      message: "Vui lòng nhập tên đăng nhập và mật khẩu",
    });
  }

  taiKhoanModel.getByUsername(ten_dang_nhap, async (err, results) => {
    if (err) {
      return res.status(500).json({
        message: "Lỗi đăng nhập",
        error: err,
      });
    }

    if (!results || results.length === 0) {
      return res.status(401).json({
        message: "Tên đăng nhập hoặc mật khẩu không đúng",
      });
    }

    const user = results[0];
    const storedPassword = user.mat_khau || "";
    let isValid = false;

    if (isBcryptHash(storedPassword)) {
      isValid = await bcrypt.compare(mat_khau, storedPassword);
    } else {
      isValid = storedPassword === mat_khau;

      if (isValid) {
        const newHash = await bcrypt.hash(mat_khau, 10);
        taiKhoanModel.updatePassword(user.ma_tai_khoan, newHash, () => {});
      }
    }

    if (!isValid) {
      return res.status(401).json({
        message: "Tên đăng nhập hoặc mật khẩu không đúng",
      });
    }

    return res.status(200).json({
      message: "Đăng nhập thành công",
      user: {
        ma_tai_khoan: user.ma_tai_khoan,
        ten_dang_nhap: user.ten_dang_nhap,
        vai_tro: user.vai_tro,
      },
    });
  });
};

exports.changePassword = (req, res) => {
  const { ma_tai_khoan, mat_khau_hien_tai, mat_khau_moi } = req.body;

  if (!ma_tai_khoan || !mat_khau_hien_tai || !mat_khau_moi) {
    return res.status(400).json({
      message: "Vui lòng nhập đầy đủ thông tin đổi mật khẩu",
    });
  }

  if (String(mat_khau_moi).length < 6) {
    return res.status(400).json({
      message: "Mật khẩu mới phải có ít nhất 6 ký tự",
    });
  }

  taiKhoanModel.getById(ma_tai_khoan, async (err, results) => {
    if (err) {
      return res.status(500).json({
        message: "Lỗi kiểm tra tài khoản",
        error: err,
      });
    }

    if (!results || results.length === 0) {
      return res.status(404).json({
        message: "Không tìm thấy tài khoản",
      });
    }

    const user = results[0];
    const storedPassword = user.mat_khau || "";
    let isValid = false;

    if (isBcryptHash(storedPassword)) {
      isValid = await bcrypt.compare(mat_khau_hien_tai, storedPassword);
    } else {
      isValid = storedPassword === mat_khau_hien_tai;
    }

    if (!isValid) {
      return res.status(400).json({
        message: "Mật khẩu hiện tại không đúng",
      });
    }

    const hashedNewPassword = await bcrypt.hash(mat_khau_moi, 10);

    taiKhoanModel.updatePassword(
      ma_tai_khoan,
      hashedNewPassword,
      (updateErr) => {
        if (updateErr) {
          return res.status(500).json({
            message: "Không thể đổi mật khẩu",
            error: updateErr,
          });
        }

        return res.status(200).json({
          message: "Đổi mật khẩu thành công",
        });
      },
    );
  });
};
