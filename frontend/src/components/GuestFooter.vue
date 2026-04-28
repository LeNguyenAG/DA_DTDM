<template>
  <footer id="lienhe" class="guest-footer">
    <div class="footer-top">
      <div class="footer-brand">
        <div class="brand-row">
          <div class="brand-icon">
            <i class="bi bi-buildings-fill"></i>
          </div>

          <div>
            <h3>AGU Stay</h3>
            <p>Không gian thuê trọ cho sinh viên</p>
          </div>
        </div>

        <p class="brand-desc">
          Trang hỗ trợ sinh viên xem phòng trọ theo cách rõ ràng hơn: có hình
          ảnh minh họa, giá phòng, sức chứa, trạng thái còn chỗ và nút liên hệ
          nhanh khi cần hỏi thêm.
        </p>

        <a href="#lien-he-nhanh" class="footer-cta">
          <i class="bi bi-chat-dots-fill me-2"></i>
          Tới phần hỏi nhanh
        </a>
      </div>

      <div class="footer-card">
        <div class="card-icon icon-blue">
          <i class="bi bi-search-heart-fill"></i>
        </div>

        <h4>Xem phòng dễ hơn</h4>
        <p>
          Người xem có thể lọc phòng theo giá, trạng thái và sức chứa trước khi
          bấm vào chi tiết.
        </p>
      </div>

      <div class="footer-card">
        <div class="card-icon icon-purple">
          <i class="bi bi-card-checklist"></i>
        </div>

        <h4>Thông tin rõ ràng</h4>
        <p>
          Mỗi phòng đều hiển thị các thông tin cần thiết như giá, số người đang
          ở, tiền nước và trạng thái.
        </p>
      </div>

      <div class="footer-card">
        <div class="card-icon icon-pink">
          <i class="bi bi-stars"></i>
        </div>

        <h4>Giao diện sinh viên</h4>
        <p>
          Màu sắc nhẹ, bố cục thoáng, dễ nhìn và phù hợp với nhu cầu tìm phòng
          nhanh của sinh viên.
        </p>
      </div>
    </div>

    <div class="footer-middle">
      <div class="footer-column">
        <h4>Điều hướng nhanh</h4>

        <div class="quick-links">
          <a href="#trangchu">
            <i class="bi bi-house-door-fill"></i>
            Trang chủ
          </a>

          <a href="#timphong">
            <i class="bi bi-search"></i>
            Tìm phòng
          </a>

          <a href="#danhsach">
            <i class="bi bi-grid-fill"></i>
            Danh sách phòng
          </a>

          <a href="#loiich">
            <i class="bi bi-gem"></i>
            Tiện ích
          </a>

          <a href="#lien-he-nhanh">
            <i class="bi bi-chat-dots-fill"></i>
            Hỏi nhanh
          </a>
        </div>
      </div>

      <div class="footer-column">
        <h4>Ghi chú cho người xem</h4>

        <div class="note-list">
          <div class="note-item">
            <i class="bi bi-info-circle-fill"></i>
            <span
              >Thông tin phòng chỉ mang tính tham khảo trước khi liên hệ.</span
            >
          </div>

          <div class="note-item">
            <i class="bi bi-image-fill"></i>
            <span
              >Ảnh phòng dùng để minh họa theo loại phòng trong hệ thống.</span
            >
          </div>

          <div class="note-item">
            <i class="bi bi-clock-fill"></i>
            <span
              >Nên hỏi trước tình trạng phòng trước khi đến xem trực tiếp.</span
            >
          </div>
        </div>
      </div>
    </div>

    <div class="footer-bottom">
      <span>© 2026 AGU Stay - Hệ thống quản lý sinh viên thuê trọ.</span>
      <span>Thiết kế hiện đại, nhẹ nhàng và dễ sử dụng.</span>
    </div>
  </footer>
</template>

<script>
export default {
  name: "GuestFooter",
};
</script>

<style scoped>
.guest-footer {
  width: 100%;
  margin-top: 36px;
  padding: 36px 32px 22px;
  background:
    radial-gradient(
      circle at top left,
      rgba(37, 99, 235, 0.08),
      transparent 28%
    ),
    linear-gradient(135deg, #edf5ff 0%, #f8fbff 55%, #fff7fb 100%);
  border-top: 1px solid #dbeafe;
  box-shadow: 0 -12px 32px rgba(15, 23, 42, 0.04);
}

.footer-top {
  display: grid;
  grid-template-columns: 1.25fr 1fr 1fr 1fr;
  gap: 22px;
  align-items: stretch;
}

.footer-brand {
  padding: 24px;
  border-radius: 28px;
  background: rgba(255, 255, 255, 0.78);
  border: 1px solid #e5e7eb;
  box-shadow: 0 14px 30px rgba(15, 23, 42, 0.045);
}

.brand-row {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 14px;
}

.brand-icon {
  width: 60px;
  height: 60px;
  border-radius: 20px;
  background: linear-gradient(135deg, #dbeafe, #eff6ff);
  color: #2563eb;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 1.45rem;
  box-shadow: 0 12px 26px rgba(37, 99, 235, 0.12);
}

.footer-brand h3 {
  margin: 0;
  font-size: 1.7rem;
  font-weight: 900;
  color: #0f172a;
}

.footer-brand p {
  margin: 4px 0 0;
  color: #64748b;
}

.brand-desc {
  margin-top: 14px;
  line-height: 1.75;
  color: #475569;
}

.footer-cta {
  margin-top: 18px;
  min-height: 46px;
  padding: 0 18px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 999px;
  text-decoration: none;
  font-weight: 800;
  color: #ffffff;
  background: linear-gradient(135deg, #2563eb, #1d4ed8);
  box-shadow: 0 14px 28px rgba(37, 99, 235, 0.2);
  transition: all 0.22s ease;
}

.footer-cta:hover {
  color: #ffffff;
  transform: translateY(-2px);
  box-shadow: 0 18px 34px rgba(37, 99, 235, 0.28);
}

.footer-card {
  padding: 24px;
  border-radius: 28px;
  background: rgba(255, 255, 255, 0.78);
  border: 1px solid #e5e7eb;
  box-shadow: 0 14px 30px rgba(15, 23, 42, 0.045);
  transition: all 0.22s ease;
}

.footer-card:hover {
  transform: translateY(-5px);
  border-color: #bfdbfe;
  box-shadow: 0 20px 40px rgba(37, 99, 235, 0.11);
}

.card-icon {
  width: 58px;
  height: 58px;
  border-radius: 18px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 1.35rem;
  margin-bottom: 18px;
}

.icon-blue {
  background: #eff6ff;
  color: #2563eb;
}

.icon-purple {
  background: #f5f3ff;
  color: #7c3aed;
}

.icon-pink {
  background: #fdf2f8;
  color: #db2777;
}

.footer-card h4 {
  margin: 0 0 10px;
  color: #0f172a;
  font-size: 1.12rem;
  font-weight: 900;
}

.footer-card p {
  margin: 0;
  color: #64748b;
  line-height: 1.7;
}

.footer-middle {
  margin-top: 22px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 22px;
}

.footer-column {
  padding: 22px;
  border-radius: 26px;
  background: rgba(255, 255, 255, 0.72);
  border: 1px solid #e5e7eb;
}

.footer-column h4 {
  margin: 0 0 16px;
  color: #0f172a;
  font-size: 1.12rem;
  font-weight: 900;
}

.quick-links {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.quick-links a {
  min-height: 42px;
  padding: 0 15px;
  border-radius: 999px;
  background: #ffffff;
  border: 1px solid #dbeafe;
  color: #2563eb;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  gap: 9px;
  font-weight: 800;
  transition: all 0.2s ease;
}

.quick-links a:hover {
  background: #eff6ff;
  transform: translateY(-2px);
}

.note-list {
  display: grid;
  gap: 12px;
}

.note-item {
  display: flex;
  align-items: flex-start;
  gap: 11px;
  color: #475569;
  line-height: 1.6;
}

.note-item i {
  color: #2563eb;
  margin-top: 3px;
}

.footer-bottom {
  margin-top: 24px;
  padding-top: 18px;
  border-top: 1px solid #dbeafe;
  display: flex;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
  color: #64748b;
  font-size: 0.95rem;
}

@media (max-width: 1199px) {
  .footer-top {
    grid-template-columns: 1fr 1fr;
  }

  .footer-middle {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 767px) {
  .guest-footer {
    padding: 28px 20px 18px;
  }

  .footer-top {
    grid-template-columns: 1fr;
  }

  .footer-bottom {
    flex-direction: column;
  }
}
</style>
