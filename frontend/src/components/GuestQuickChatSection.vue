<template>
  <section id="lien-he-nhanh" class="quick-action-section">
    <div class="section-head">
      <div>
        <h2 class="section-title">Hỏi nhanh trước khi xem phòng</h2>
        <p class="section-subtitle">
          Chọn cách liên hệ phù hợp để hỏi phòng, đặt lịch xem hoặc trao đổi
          nhanh.
        </p>
      </div>

      <div class="section-badge">
        <i class="bi bi-lightning-charge-fill me-2"></i>
        Hỗ trợ nhanh
      </div>
    </div>

    <div class="quick-action-grid">
      <a href="tel:0355423810" class="action-card">
        <div class="action-icon icon-blue">
          <i class="bi bi-telephone-fill"></i>
        </div>

        <div>
          <h3>Gọi/Zalo ngay</h3>
          <p>
            Phù hợp khi bạn muốn hỏi phòng trống hoặc đặt lịch xem phòng nhanh.
          </p>
          <span>0355423810</span>
        </div>
      </a>

      <a
        href="https://www.facebook.com/"
        target="_blank"
        rel="noopener noreferrer"
        class="action-card"
      >
        <div class="action-icon icon-purple">
          <i class="bi bi-facebook"></i>
        </div>

        <div>
          <h3>Nhắn Facebook</h3>
          <p>
            Tiện trao đổi hình ảnh, vị trí phòng và các thông tin cần hỏi thêm.
          </p>
          <span>Trần Lê Nguyên</span>
        </div>
      </a>

      <a href="mailto:nguyen_dpm225451@student.agu.edu.vn" class="action-card">
        <div class="action-icon icon-pink">
          <i class="bi bi-envelope-fill"></i>
        </div>

        <div>
          <h3>Gửi email</h3>
          <p>
            Phù hợp khi cần trao đổi chi tiết hoặc lưu lại thông tin lâu dài.
          </p>
          <span>nguyen_dpm225451@student.agu.edu.vn</span>
        </div>
      </a>
    </div>
  </section>
</template>

<script>
export default {
  name: "GuestQuickActionSection",
};
</script>

<style scoped>
.quick-action-section {
  width: 100%;
  padding: 32px;
  border-radius: 30px;
  background: linear-gradient(135deg, #ffffff 0%, #f8fbff 55%, #fff7fb 100%);
  border: 1px solid #e5e7eb;
  box-shadow: 0 18px 42px rgba(15, 23, 42, 0.055);
  scroll-margin-top: 110px;
}

.section-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 18px;
  flex-wrap: wrap;
  margin-bottom: 24px;
}

.section-title {
  margin: 0;
  color: #0f172a;
  font-size: 2rem;
  font-weight: 850;
}

.section-subtitle {
  margin: 8px 0 0;
  color: #64748b;
}

.section-badge {
  padding: 10px 16px;
  border-radius: 999px;
  background: #eff6ff;
  border: 1px solid #dbeafe;
  color: #2563eb;
  font-weight: 700;
  white-space: nowrap;
}

.quick-action-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 18px;
}

.action-card {
  min-height: 190px;
  display: flex;
  align-items: flex-start;
  gap: 16px;
  padding: 24px;
  border-radius: 24px;
  text-decoration: none;
  color: #0f172a;
  background: rgba(255, 255, 255, 0.78);
  border: 1px solid #e5e7eb;
  transition: all 0.25s ease;
}

.action-card:nth-child(1) {
  background: linear-gradient(135deg, #ffffff, #eef6ff);
}

.action-card:nth-child(2) {
  background: linear-gradient(135deg, #ffffff, #f5f3ff);
}

.action-card:nth-child(3) {
  background: linear-gradient(135deg, #ffffff, #fff1f7);
}

.action-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 18px 38px rgba(37, 99, 235, 0.12);
  border-color: #bfdbfe;
}

.action-icon {
  width: 62px;
  height: 62px;
  border-radius: 20px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  font-size: 1.35rem;
  box-shadow: 0 12px 26px rgba(15, 23, 42, 0.08);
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

.action-card h3 {
  margin: 0 0 8px;
  font-size: 1.15rem;
  font-weight: 850;
}

.action-card p {
  margin: 0 0 12px;
  color: #64748b;
  line-height: 1.65;
}

.action-card span {
  font-weight: 800;
  color: #1d4ed8;
  word-break: break-word;
}

@media (max-width: 991px) {
  .quick-action-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 575px) {
  .quick-action-section {
    padding: 22px;
  }

  .action-card {
    flex-direction: column;
  }

  .section-title {
    font-size: 1.55rem;
  }
}
</style>
