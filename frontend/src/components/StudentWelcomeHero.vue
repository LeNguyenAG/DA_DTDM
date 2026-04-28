<template>
  <div class="student-hero-card">
    <div class="hero-bg-shape hero-shape-1"></div>
    <div class="hero-bg-shape hero-shape-2"></div>

    <div class="row align-items-center g-4 position-relative">
      <div class="col-lg-8">
        <span class="hero-badge">
          <i class="bi bi-sun-fill me-2"></i>
          {{ greeting }}
        </span>

        <h2 class="hero-title mt-3 mb-3">
          Chào {{ studentName || "bạn" }},
          <span class="gradient-text"
            >sẵn sàng kiểm tra thông tin thuê trọ hôm nay chưa?</span
          >
        </h2>

        <p class="hero-desc mb-4">
          Đây là không gian cá nhân dành cho sinh viên. Bạn có thể theo dõi
          thông tin thuê trọ, hóa đơn, thanh toán QR và một vài tiện ích nhỏ
          ngay bên dưới.
        </p>

        <div class="hero-pills">
          <span class="hero-pill">
            <i class="bi bi-house-heart me-2"></i>
            Phòng đang thuê
          </span>
          <span class="hero-pill">
            <i class="bi bi-receipt me-2"></i>
            Hóa đơn gần nhất
          </span>
          <span class="hero-pill">
            <i class="bi bi-qr-code-scan me-2"></i>
            Thanh toán nhanh
          </span>
        </div>
      </div>

      <div class="col-lg-4">
        <div class="hero-side-card">
          <div class="side-icon">
            <i class="bi bi-stars"></i>
          </div>
          <h5 class="fw-bold mt-3 mb-2">Student Experience</h5>
          <p class="text-muted mb-0">
            Giao diện được thiết kế theo hướng sáng, trẻ, rõ và thuận tiện cho
            sinh viên.
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "StudentWelcomeHero",
  props: {
    studentName: {
      type: String,
      default: "",
    },
  },
  computed: {
    greeting() {
      const hour = new Date().getHours();
      if (hour < 12) return "Chào buổi sáng";
      if (hour < 18) return "Chào buổi chiều";
      return "Chào buổi tối";
    },
  },
};
</script>

<style scoped>
.student-hero-card {
  position: relative;
  overflow: hidden;
  background:
    radial-gradient(
      circle at top right,
      rgba(59, 130, 246, 0.12),
      transparent 22%
    ),
    linear-gradient(180deg, #ffffff, #f8fbff);
  border: 1px solid #e5e7eb;
  border-radius: 30px;
  padding: 32px;
  box-shadow: 0 20px 50px rgba(15, 23, 42, 0.08);
}

.hero-bg-shape {
  position: absolute;
  border-radius: 999px;
  filter: blur(20px);
  opacity: 0.35;
}

.hero-shape-1 {
  width: 180px;
  height: 180px;
  background: #93c5fd;
  right: -40px;
  top: -30px;
}

.hero-shape-2 {
  width: 140px;
  height: 140px;
  background: #86efac;
  bottom: -30px;
  left: 30%;
}

.hero-badge {
  display: inline-block;
  padding: 8px 14px;
  border-radius: 999px;
  background: #eff6ff;
  color: #1d4ed8;
  font-weight: 700;
}

.hero-title {
  font-size: 2rem;
  line-height: 1.28;
  font-weight: 800;
  color: #0f172a;
}

.hero-desc {
  font-size: 1.03rem;
  color: #64748b;
  max-width: 760px;
}

.hero-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.hero-pill {
  display: inline-flex;
  align-items: center;
  padding: 10px 16px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.84);
  border: 1px solid #e5e7eb;
  font-weight: 600;
  color: #334155;
}

.hero-side-card {
  background: rgba(255, 255, 255, 0.9);
  border: 1px solid #e5e7eb;
  border-radius: 24px;
  padding: 22px;
}

.side-icon {
  width: 58px;
  height: 58px;
  border-radius: 18px;
  background: linear-gradient(135deg, #2563eb, #22c55e);
  color: white;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 1.35rem;
}

@media (max-width: 991px) {
  .student-hero-card {
    padding: 24px;
  }

  .hero-title {
    font-size: 1.55rem;
  }
}
</style>
