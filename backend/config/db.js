const mysql = require("mysql2");

console.log("DB FILE ĐANG CHẠY NÈ");

const db = mysql.createConnection({
  host: "34.136.96.112",
  user: "adminqltro",
  password: "Quanlytro@2026",
  database: "quanlytro",
  port: 3306,
  ssl: {
    rejectUnauthorized: false,
  },
});

db.connect((err) => {
  if (err) {
    console.log("Kết nối Cloud SQL thất bại:", err);
  } else {
    console.log("Kết nối Cloud SQL thành công");
  }
});

module.exports = db;
