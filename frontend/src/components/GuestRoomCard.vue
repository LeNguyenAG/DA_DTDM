<template>
  <article class="guest-room-card">
    <div class="card-image-wrap">
      <img :src="previewImage" alt="Phòng trọ" class="card-image" />
      <span class="card-badge" :class="statusClass">
        {{ statusText }}
      </span>
    </div>

    <div class="card-body">
      <div class="d-flex justify-content-between gap-3 align-items-start">
        <div>
          <h4 class="room-title mb-1">{{ room.ten_phong }}</h4>
          <p class="text-muted mb-0">{{ room.loai_phong }}</p>
        </div>
        <div class="price-tag">
          {{ formatCurrency(room.gia_phong) }}
        </div>
      </div>

      <div class="info-grid mt-4">
        <div class="info-item">
          <span>Sức chứa</span>
          <strong>{{ room.suc_chua || "--" }} người</strong>
        </div>

        <div class="info-item">
          <span>Đang ở</span>
          <strong>{{ room.so_nguoi_hien_tai || 0 }} người</strong>
        </div>

        <div class="info-item">
          <span>Tiền nước</span>
          <strong>{{ formatCurrency(room.tien_nuoc_co_dinh) }}</strong>
        </div>

        <div class="info-item">
          <span>Phù hợp</span>
          <strong>{{ genderText }}</strong>
        </div>
      </div>

      <div class="card-actions mt-4">
        <router-link
          :to="`/phong/${room.ma_phong}`"
          class="btn btn-primary rounded-pill px-4"
        >
          <i class="bi bi-eye-fill me-2"></i>
          Xem chi tiết
        </router-link>
      </div>
    </div>
  </article>
</template>

<script>
import { getRoomPreviewImage } from "../utils/roomImages";

export default {
  name: "GuestRoomCard",
  props: {
    room: {
      type: Object,
      required: true,
    },
  },
  computed: {
    previewImage() {
      return getRoomPreviewImage(this.room);
    },
    statusText() {
      if (this.room.trang_thai === "trong") return "Phòng trống";
      if (this.room.trang_thai === "con_cho") return "Còn chỗ";
      return "Đã đầy";
    },
    statusClass() {
      if (this.room.trang_thai === "trong") return "badge-green";
      if (this.room.trang_thai === "con_cho") return "badge-orange";
      return "badge-red";
    },
    genderText() {
      if (!this.room.gioi_tinh_phu_hop) return "Tất cả";
      if (this.room.gioi_tinh_phu_hop === "nam") return "Nam";
      if (this.room.gioi_tinh_phu_hop === "nu") return "Nữ";
      return "Tất cả";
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
.guest-room-card {
  background: linear-gradient(180deg, #ffffff, #f8fafc);
  border: 1px solid #e5e7eb;
  border-radius: 28px;
  overflow: hidden;
  box-shadow: 0 18px 42px rgba(15, 23, 42, 0.07);
  transition: all 0.25s ease;
  height: 100%;
}

.guest-room-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 24px 50px rgba(15, 23, 42, 0.1);
}

.card-image-wrap {
  position: relative;
  height: 240px;
  overflow: hidden;
}

.card-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.card-badge {
  position: absolute;
  top: 16px;
  right: 16px;
  padding: 8px 14px;
  border-radius: 999px;
  color: white;
  font-weight: 700;
  font-size: 0.9rem;
}

.badge-green {
  background: linear-gradient(135deg, #16a34a, #15803d);
}

.badge-orange {
  background: linear-gradient(135deg, #f59e0b, #d97706);
}

.badge-red {
  background: linear-gradient(135deg, #ef4444, #dc2626);
}

.card-body {
  padding: 22px;
}

.room-title {
  font-size: 1.35rem;
  font-weight: 800;
  color: #0f172a;
}

.price-tag {
  padding: 10px 14px;
  border-radius: 16px;
  background: #eff6ff;
  border: 1px solid #dbeafe;
  color: #1d4ed8;
  font-weight: 800;
  white-space: nowrap;
}

.info-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
}

.info-item {
  padding: 14px;
  border-radius: 16px;
  background: #f8fafc;
  border: 1px solid #e5e7eb;
}

.info-item span {
  display: block;
  color: #64748b;
  font-size: 0.9rem;
  margin-bottom: 6px;
}

.card-actions {
  display: flex;
  justify-content: flex-start;
}
</style>
