const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");
const phongRoutes = require("./routes/phongRoutes");
const sinhVienRoutes = require("./routes/sinhVienRoutes");
const hopDongRoutes = require("./routes/hopDongRoutes");
const hoaDonRoutes = require("./routes/hoaDonRoutes");
const taiKhoanRoutes = require("./routes/taiKhoanRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Server Node.js đang chạy");
});

app.use("/api/auth", authRoutes);
app.use("/api/phong", phongRoutes);
app.use("/api/sinhvien", sinhVienRoutes);
app.use("/api/hopdong", hopDongRoutes);
app.use("/api/hoadon", hoaDonRoutes);
app.use("/api/taikhoan", taiKhoanRoutes);

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server chạy tại http://localhost:${PORT}`);
});
