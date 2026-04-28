<template>
  <section class="room-detail-hero">
    <div class="hero-left">
      <span class="hero-chip">
        <i class="bi bi-house-heart-fill me-2"></i>
        Chi tiết phòng
      </span>

      <h1 class="hero-title mt-3 mb-2">
        {{ room?.ten_phong || "Phòng trọ" }}
      </h1>

      <p class="hero-desc mb-4">
        {{ room?.loai_phong || "Phòng tiêu chuẩn" }} · Trạng thái:
        <strong>{{ statusText }}</strong>
      </p>

      <div class="hero-pills">
        <span class="hero-pill">
          <i class="bi bi-cash-stack me-2"></i>
          {{ formatCurrency(room?.gia_phong) }}
        </span>

        <span class="hero-pill">
          <i class="bi bi-people-fill me-2"></i>
          Sức chứa {{ room?.suc_chua || "--" }} người
        </span>

        <span class="hero-pill">
          <i class="bi bi-droplet-fill me-2"></i>
          Nước {{ formatCurrency(room?.tien_nuoc_co_dinh) }}
        </span>
      </div>
    </div>

    <div class="hero-right">
      <div class="hero-box">
        <div class="hero-box-icon">
          <i class="bi bi-stars"></i>
        </div>
        <h5 class="fw-bold mt-3 mb-2">Không gian xem phòng</h5>
        <p class="text-muted mb-0">
          Xem ảnh, kiểm tra giá, tình trạng phòng và liên hệ nhanh nếu thấy phù
          hợp.
        </p>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: "RoomDetailHero",
  props: {
    room: {
      type: Object,
      default: null,
    },
  },
  computed: {
    statusText() {
      if (!this.room) return "--";
      if (this.room.trang_thai === "trong") return "Phòng trống";
      if (this.room.trang_thai === "con_cho") return "Còn chỗ";
      return "Đã đầy";
    },
  },
  methods: {
    formatCurrency(value) {
      if (!value && value !== 0) return "--";
      return Number(value).toLocaleString("vi-VN") + " VNĐ";
    },
  },
};
</script>

<style scoped>
.room-detail-hero {
  width: 100%;
  background: linear-gradient(135deg, #ffffff, #f8fbff, #fdf2f8);
  border: 1px solid #e5e7eb;
  border-radius: 32px;
  padding: 32px;
  box-shadow: 0 18px 42px rgba(15, 23, 42, 0.06);
  display: grid;
  grid-template-columns: 1.2fr 0.8fr;
  gap: 28px;
  align-items: center;
}

.hero-chip {
  display: inline-block;
  padding: 9px 14px;
  border-radius: 999px;
  background: #eff6ff;
  border: 1px solid #dbeafe;
  color: #1d4ed8;
  font-weight: 800;
}

.hero-title {
  font-size: 2.4rem;
  font-weight: 900;
  color: #0f172a;
}

.hero-desc {
  color: #64748b;
  font-size: 1.02rem;
}

.hero-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.hero-pill {
  display: inline-flex;
  align-items: center;
  padding: 11px 16px;
  border-radius: 999px;
  background: #ffffff;
  border: 1px solid #e5e7eb;
  color: #334155;
  font-weight: 700;
}

.hero-box {
  background: rgba(255, 255, 255, 0.92);
  border: 1px solid #e5e7eb;
  border-radius: 26px;
  padding: 24px;
}

.hero-box-icon {
  width: 60px;
  height: 60px;
  border-radius: 20px;
  background: linear-gradient(135deg, #eff6ff, #dbeafe);
  color: #2563eb;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 1.35rem;
}

@media (max-width: 991px) {
  .room-detail-hero {
    grid-template-columns: 1fr;
    padding: 24px;
  }

  .hero-title {
    font-size: 1.9rem;
  }
}
</style>
