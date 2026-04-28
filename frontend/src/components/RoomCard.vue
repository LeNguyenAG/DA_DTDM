<template>
  <div class="col-md-6 col-xl-4">
    <div class="room-card h-100">
      <div class="room-image-wrap">
        <img :src="previewImage" alt="Ảnh phòng" class="room-image" />
        <span
          class="badge rounded-pill px-3 py-2 room-badge"
          :class="badgeClass"
        >
          {{ trangThaiText }}
        </span>
      </div>

      <div class="room-content">
        <div class="room-head">
          <div>
            <h5 class="fw-bold mb-1">{{ phong.ten_phong }}</h5>
            <p class="text-muted mb-0">{{ phong.loai_phong }}</p>
          </div>
        </div>

        <div class="room-body mt-4">
          <div class="room-row">
            <span
              ><i class="bi bi-cash-stack me-2 text-primary"></i>Giá phòng</span
            >
            <strong>{{ formatCurrency(phong.gia_phong) }}</strong>
          </div>

          <div class="room-row">
            <span><i class="bi bi-people me-2 text-primary"></i>Sức chứa</span>
            <strong>{{ phong.suc_chua }} người</strong>
          </div>

          <div class="room-row">
            <span
              ><i class="bi bi-person-check me-2 text-primary"></i>Đang ở</span
            >
            <strong>{{ phong.so_nguoi_hien_tai }} người</strong>
          </div>

          <div class="room-row">
            <span
              ><i class="bi bi-droplet-half me-2 text-primary"></i>Tiền
              nước</span
            >
            <strong>{{ formatCurrency(phong.tien_nuoc_co_dinh) }}</strong>
          </div>
        </div>

        <div class="mt-4 pt-3 border-top">
          <router-link
            :to="`/phong/${phong.ma_phong}`"
            class="btn btn-outline-primary w-100 fw-semibold rounded-pill"
          >
            <i class="bi bi-eye me-2"></i>
            Xem chi tiết
          </router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { getRoomPreviewImage } from "../utils/roomImages";

export default {
  name: "RoomCard",
  props: {
    phong: {
      type: Object,
      required: true,
    },
  },
  computed: {
    badgeClass() {
      if (this.phong.trang_thai === "trong") return "text-bg-success";
      if (this.phong.trang_thai === "con_cho") return "text-bg-warning";
      return "text-bg-danger";
    },
    trangThaiText() {
      if (this.phong.trang_thai === "trong") return "Phòng trống";
      if (this.phong.trang_thai === "con_cho") return "Còn chỗ";
      return "Đã đầy";
    },
    previewImage() {
      return getRoomPreviewImage(this.phong);
    },
  },
  methods: {
    formatCurrency(value) {
      return Number(value).toLocaleString("vi-VN") + " VNĐ";
    },
  },
};
</script>

<style scoped>
.room-card {
  height: 100%;
  background: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 24px;
  overflow: hidden;
  box-shadow: 0 14px 34px rgba(15, 23, 42, 0.08);
  transition: all 0.25s ease;
}

.room-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 22px 46px rgba(15, 23, 42, 0.12);
}

.room-image-wrap {
  position: relative;
  height: 230px;
  overflow: hidden;
}

.room-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.room-badge {
  position: absolute;
  top: 14px;
  right: 14px;
}

.room-content {
  padding: 22px;
}

.room-head {
  display: flex;
  justify-content: space-between;
  gap: 14px;
  align-items: start;
}

.room-body {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.room-row {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  align-items: center;
  color: #475569;
}

.room-row strong {
  color: #111827;
}
</style>
