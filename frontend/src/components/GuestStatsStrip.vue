<template>
  <section class="stats-strip">
    <div class="stat-card">
      <div class="stat-icon">
        <i class="bi bi-grid-1x2-fill"></i>
      </div>
      <div>
        <p class="stat-label">Tổng số phòng trong hệ thống</p>
        <h3 class="stat-value">{{ tongPhong }}</h3>
      </div>
    </div>

    <div class="stat-card">
      <div class="stat-icon">
        <i class="bi bi-door-open-fill"></i>
      </div>
      <div>
        <p class="stat-label">Phòng trống có thể thuê ngay</p>
        <h3 class="stat-value">{{ phongTrong }}</h3>
      </div>
    </div>

    <div class="stat-card">
      <div class="stat-icon">
        <i class="bi bi-people-fill"></i>
      </div>
      <div>
        <p class="stat-label">Phòng còn chỗ</p>
        <h3 class="stat-value">{{ phongConCho }}</h3>
      </div>
    </div>

    <div class="stat-card">
      <div class="stat-icon">
        <i class="bi bi-house-heart-fill"></i>
      </div>
      <div>
        <p class="stat-label">Phong cách hiển thị</p>
        <h3 class="stat-value stat-text">Nhẹ, sáng, dễ nhìn</h3>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: "GuestStatsStrip",
  props: {
    tongPhong: {
      type: Number,
      default: 0,
    },
    phongTrong: {
      type: Number,
      default: 0,
    },
    phongConCho: {
      type: Number,
      default: 0,
    },
  },
};
</script>

<style scoped>
.stats-strip {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 18px;
}

.stat-card {
  display: flex;
  align-items: center;
  gap: 16px;
  min-height: 112px;
  padding: 20px 22px;
  border-radius: 24px;
  background: linear-gradient(135deg, #ffffff, #f8fbff);
  border: 1px solid #e5e7eb;
  box-shadow: 0 14px 32px rgba(15, 23, 42, 0.055);
  transition: all 0.25s ease;
}

.stat-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 18px 40px rgba(37, 99, 235, 0.11);
  border-color: #bfdbfe;
}

.stat-icon {
  width: 58px;
  height: 58px;
  border-radius: 18px;
  background: linear-gradient(135deg, #eff6ff, #dbeafe);
  color: #2563eb;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 1.35rem;
  flex-shrink: 0;
}

.stat-label {
  margin: 0 0 7px;
  color: #64748b;
  font-size: 0.92rem;
  line-height: 1.45;
}

.stat-value {
  margin: 0;
  color: #0f172a;
  font-weight: 850;
  font-size: 1.55rem;
  line-height: 1.2;
}

.stat-text {
  font-size: 1.1rem;
}

@media (max-width: 1199px) {
  .stats-strip {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 767px) {
  .stats-strip {
    grid-template-columns: 1fr;
  }
}
</style>
