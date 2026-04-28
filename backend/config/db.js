const mysql = require("mysql2");

const db = mysql.createPool({
  host: "127.0.0.1",
  user: "root",
  password: "Root123456a",
  database: "quanlytro",
  port: 3306,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

db.getConnection((err, connection) => {
  if (err) {
    console.log("Kết nối MySQL thất bại:");
    console.log("Mã lỗi:", err.code);
    console.log("Thông báo:", err.message);
  } else {
    console.log("Kết nối MySQL thành công");
    connection.release();
  }
});

module.exports = db;