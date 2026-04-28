<template>
  <section id="trangchu" class="guest-hero-section">
    <div class="hero-bg-dot dot-one"></div>
    <div class="hero-bg-dot dot-two"></div>

    <div class="hero-layout">
      <div class="hero-left">
        <div class="hero-chip">
          <i class="bi bi-stars me-2"></i>
          Nơi ở phù hợp cho sinh viên
        </div>

        <h1>Tìm phòng trọ dễ hơn, xem thông tin rõ hơn và chọn nhanh hơn</h1>

        <p class="hero-desc">
          Trang khách được thiết kế để sinh viên xem nhanh giá phòng, sức chứa,
          trạng thái còn chỗ và hình ảnh minh họa trước khi quyết định xem chi
          tiết.
        </p>

        <div class="hero-actions">
          <a href="#timphong" class="btn-primary-hero">
            <i class="bi bi-search-heart-fill me-2"></i>
            Bắt đầu tìm phòng
          </a>

          <a href="#lien-he-nhanh" class="btn-outline-hero">
            <i class="bi bi-chat-dots-fill me-2"></i>
            Liên hệ ngay
          </a>
        </div>

        <div class="hero-points">
          <div class="point-item">
            <i class="bi bi-check-circle-fill"></i>
            <span>Giá rõ ràng</span>
          </div>

          <div class="point-item">
            <i class="bi bi-check-circle-fill"></i>
            <span>Dễ lọc thông tin</span>
          </div>

          <div class="point-item">
            <i class="bi bi-check-circle-fill"></i>
            <span>Ảnh phòng trực quan</span>
          </div>
        </div>
      </div>

      <div class="hero-right">
        <div class="hero-dashboard-card">
          <div class="dashboard-head">
            <div class="dashboard-icon">
              <i class="bi bi-house-heart-fill"></i>
            </div>

            <div>
              <h3>Không gian xem phòng</h3>
              <p>Rõ ràng, gọn gàng và thân thiện hơn</p>
            </div>
          </div>

          <div class="dashboard-grid">
            <div class="dashboard-item">
              <span>Thông tin</span>
              <strong>Rõ và dễ đọc</strong>
            </div>

            <div class="dashboard-item">
              <span>Bộ lọc</span>
              <strong>Thiết thực, không rối</strong>
            </div>

            <div class="dashboard-item">
              <span>Liên hệ</span>
              <strong>Hiển thị trực tiếp</strong>
            </div>
          </div>
        </div>

        <div class="hero-mini-cards">
          <div class="mini-card">
            <div class="mini-icon">
              <i class="bi bi-door-open-fill"></i>
            </div>

            <div>
              <span>Phòng còn chỗ</span>
              <strong>Dễ xem, dễ chọn</strong>
            </div>
          </div>

          <div class="mini-card">
            <div class="mini-icon icon-pink">
              <i class="bi bi-receipt-cutoff"></i>
            </div>

            <div>
              <span>Thông tin minh bạch</span>
              <strong>Giá, sức chứa, trạng thái</strong>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="hero-bottom-strip">
      <div class="strip-item">
        <div class="strip-icon">
          <i class="bi bi-cash-stack"></i>
        </div>

        <div>
          <span>Mức giá</span>
          <strong>Dưới 2 triệu / trên 2 triệu</strong>
        </div>
      </div>

      <div class="strip-item">
        <div class="strip-icon">
          <i class="bi bi-people-fill"></i>
        </div>

        <div>
          <span>Sức chứa</span>
          <strong>Phù hợp cá nhân hoặc ở ghép</strong>
        </div>
      </div>

      <div class="strip-item">
        <div class="strip-icon">
          <i class="bi bi-image-fill"></i>
        </div>

        <div>
          <span>Hình ảnh</span>
          <strong>Có ảnh minh họa trước khi xem</strong>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: "GuestHeroSection",
};
</script>

<style scoped>
.guest-hero-section {
  position: relative;
  overflow: hidden;
  width: 100%;
  padding: 74px 34px 34px;
  border-radius: 34px;
  background:
    radial-gradient(
      circle at top right,
      rgba(37, 99, 235, 0.13),
      transparent 30%
    ),
    radial-gradient(
      circle at bottom left,
      rgba(236, 72, 153, 0.1),
      transparent 32%
    ),
    linear-gradient(135deg, #ffffff 0%, #f8fbff 52%, #fff7fb 100%);
  border: 1px solid #e5e7eb;
  box-shadow: 0 22px 48px rgba(15, 23, 42, 0.055);
}

.hero-bg-dot {
  position: absolute;
  border-radius: 999px;
  filter: blur(2px);
  opacity: 0.45;
  pointer-events: none;
}

.dot-one {
  width: 180px;
  height: 180px;
  background: #dbeafe;
  right: 12%;
  top: 12%;
}

.dot-two {
  width: 140px;
  height: 140px;
  background: #fce7f3;
  left: 23%;
  bottom: 8%;
}

.hero-layout {
  position: relative;
  z-index: 2;
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(420px, 0.95fr);
  gap: 48px;
  align-items: center;
}

.hero-chip {
  display: inline-flex;
  align-items: center;
  padding: 10px 16px;
  border-radius: 999px;
  background: #eff6ff;
  border: 1px solid #dbeafe;
  color: #2563eb;
  font-weight: 850;
  margin-bottom: 24px;
}

.hero-left h1 {
  max-width: 850px;
  margin: 0;
  font-size: clamp(2.4rem, 4.4vw, 4.6rem);
  line-height: 1.08;
  font-weight: 950;
  letter-spacing: -1.2px;
  background: linear-gradient(
    90deg,
    #0f172a 0%,
    #0f172a 45%,
    #2563eb 68%,
    #0ea5e9 100%
  );
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.hero-desc {
  max-width: 760px;
  margin: 28px 0 0;
  color: #64748b;
  font-size: 1.08rem;
  line-height: 1.85;
}

.hero-actions {
  display: flex;
  gap: 14px;
  flex-wrap: wrap;
  margin-top: 28px;
}

.btn-primary-hero,
.btn-outline-hero {
  min-height: 58px;
  padding: 0 26px;
  border-radius: 999px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  text-decoration: none;
  font-weight: 850;
  transition: all 0.22s ease;
}

.btn-primary-hero {
  color: #ffffff;
  background: linear-gradient(135deg, #2563eb, #1d4ed8);
  box-shadow: 0 16px 30px rgba(37, 99, 235, 0.25);
}

.btn-primary-hero:hover {
  color: #ffffff;
  transform: translateY(-3px);
  box-shadow: 0 20px 38px rgba(37, 99, 235, 0.32);
}

.btn-outline-hero {
  color: #2563eb;
  background: #ffffff;
  border: 1px solid #bfdbfe;
}

.btn-outline-hero:hover {
  background: #eff6ff;
  transform: translateY(-3px);
}

.hero-points {
  display: flex;
  flex-wrap: wrap;
  gap: 18px;
  margin-top: 26px;
}

.point-item {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: #334155;
  font-weight: 800;
}

.point-item i {
  color: #2563eb;
}

/* RIGHT SIDE */
.hero-right {
  position: relative;
  display: grid;
  gap: 18px;
  min-height: auto;
}

.hero-dashboard-card {
  position: relative;
  z-index: 2;
  width: 100%;
  padding: 28px;
  border-radius: 32px;
  background: rgba(255, 255, 255, 0.88);
  border: 1px solid #e5e7eb;
  box-shadow: 0 26px 52px rgba(15, 23, 42, 0.08);
  backdrop-filter: blur(14px);
}

.dashboard-head {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 24px;
}

.dashboard-icon {
  width: 64px;
  height: 64px;
  border-radius: 20px;
  background: linear-gradient(135deg, #eff6ff, #dbeafe);
  color: #2563eb;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 1.45rem;
  flex-shrink: 0;
}

.dashboard-head h3 {
  margin: 0 0 6px;
  color: #0f172a;
  font-size: 1.35rem;
  font-weight: 900;
}

.dashboard-head p {
  margin: 0;
  color: #64748b;
}

.dashboard-grid {
  display: grid;
  gap: 14px;
}

.dashboard-item {
  padding: 18px;
  border-radius: 18px;
  background: #f8fafc;
  border: 1px solid #e5e7eb;
  transition: all 0.22s ease;
}

.dashboard-item:hover {
  transform: translateX(4px);
  background: #ffffff;
  box-shadow: 0 12px 26px rgba(37, 99, 235, 0.08);
}

.dashboard-item span {
  display: block;
  margin-bottom: 8px;
  color: #64748b;
}

.dashboard-item strong {
  color: #0f172a;
}

/* MINI CARDS - thay cho floating card cũ */
.hero-mini-cards {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}

.mini-card {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 18px;
  border-radius: 22px;
  background: rgba(255, 255, 255, 0.86);
  border: 1px solid #e5e7eb;
  box-shadow: 0 14px 30px rgba(15, 23, 42, 0.055);
  transition: all 0.22s ease;
}

.mini-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 18px 36px rgba(37, 99, 235, 0.11);
  border-color: #bfdbfe;
}

.mini-icon {
  width: 52px;
  height: 52px;
  border-radius: 18px;
  background: #eff6ff;
  color: #2563eb;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 1.2rem;
  flex-shrink: 0;
}

.mini-icon.icon-pink {
  background: #fdf2f8;
  color: #db2777;
}

.mini-card span {
  display: block;
  color: #64748b;
  font-size: 0.9rem;
  margin-bottom: 5px;
}

.mini-card strong {
  color: #0f172a;
  font-size: 0.95rem;
  font-weight: 850;
}

/* BOTTOM STRIP */
.hero-bottom-strip {
  position: relative;
  z-index: 2;
  margin-top: 34px;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 18px;
}

.strip-item {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 20px;
  border-radius: 22px;
  background: rgba(255, 255, 255, 0.82);
  border: 1px solid #e5e7eb;
  box-shadow: 0 14px 30px rgba(15, 23, 42, 0.045);
  transition: all 0.22s ease;
}

.strip-item:hover {
  transform: translateY(-4px);
  box-shadow: 0 18px 36px rgba(37, 99, 235, 0.1);
}

.strip-icon {
  width: 52px;
  height: 52px;
  border-radius: 17px;
  background: #eff6ff;
  color: #2563eb;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.strip-item span {
  display: block;
  color: #64748b;
  margin-bottom: 5px;
}

.strip-item strong {
  color: #0f172a;
}

/* RESPONSIVE */
@media (max-width: 1199px) {
  .hero-layout {
    grid-template-columns: 1fr;
  }

  .hero-bottom-strip {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 767px) {
  .guest-hero-section {
    padding: 48px 20px 24px;
    border-radius: 26px;
  }

  .hero-left h1 {
    font-size: 2.25rem;
  }

  .hero-actions {
    flex-direction: column;
  }

  .btn-primary-hero,
  .btn-outline-hero {
    width: 100%;
  }

  .hero-points {
    flex-direction: column;
  }

  .hero-dashboard-card {
    padding: 22px;
  }

  .hero-mini-cards {
    grid-template-columns: 1fr;
  }
}
</style>
