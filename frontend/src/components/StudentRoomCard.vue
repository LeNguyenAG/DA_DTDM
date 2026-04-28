<template>
  <div class="student-card">
    <div class="card-top">
      <div class="big-icon icon-green">
        <i class="bi bi-house-door-fill"></i>
      </div>
      <div>
        <h4 class="fw-bold mb-1">Phòng đang thuê</h4>
        <p class="text-muted mb-0">Thông tin phòng hiện tại của bạn</p>
      </div>
    </div>

    <div class="room-banner mt-4">
      <div>
        <span class="banner-label">Tên phòng</span>
        <h3 class="banner-title mb-0">{{ room?.ten_phong || "--" }}</h3>
      </div>
      <span class="room-status">
        {{ room?.trang_thai || "--" }}
      </span>
    </div>

    <div class="room-grid mt-4">
      <div class="room-item">
        <span>Mã phòng</span>
        <strong>{{ room?.ma_phong || "--" }}</strong>
      </div>
      <div class="room-item">
        <span>Loại phòng</span>
        <strong>{{ room?.loai_phong || "--" }}</strong>
      </div>
      <div class="room-item">
        <span>Giá phòng</span>
        <strong>{{ formatCurrency(room?.gia_phong) }}</strong>
      </div>
      <div class="room-item">
        <span>Tiền nước cố định</span>
        <strong>{{ formatCurrency(room?.tien_nuoc_co_dinh) }}</strong>
      </div>
      <div class="room-item">
        <span>Sức chứa</span>
        <strong>{{ room?.suc_chua || "--" }}</strong>
      </div>
      <div class="room-item">
        <span>Số người hiện tại</span>
        <strong>{{ room?.so_nguoi_hien_tai || "--" }}</strong>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "StudentRoomCard",
  props: {
    room: {
      type: Object,
      default: null,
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
.student-card {
  background: linear-gradient(180deg, #ffffff, #f8fafc);
  border: 1px solid #e5e7eb;
  border-radius: 26px;
  padding: 26px;
  box-shadow: 0 16px 36px rgba(15, 23, 42, 0.06);
}

.card-top {
  display: flex;
  gap: 16px;
  align-items: center;
}

.big-icon {
  width: 64px;
  height: 64px;
  border-radius: 20px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 1.45rem;
  flex-shrink: 0;
}

.icon-green {
  background: linear-gradient(135deg, #16a34a, #15803d);
}

.room-banner {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  align-items: center;
  flex-wrap: wrap;
  padding: 18px 20px;
  border-radius: 22px;
  background: linear-gradient(135deg, #eff6ff, #ecfdf5);
  border: 1px solid #dbeafe;
}

.banner-label {
  display: block;
  color: #64748b;
  margin-bottom: 6px;
}

.banner-title {
  color: #0f172a;
  font-weight: 800;
}

.room-status {
  display: inline-flex;
  align-items: center;
  padding: 10px 16px;
  border-radius: 999px;
  background: white;
  border: 1px solid #dbeafe;
  font-weight: 700;
  color: #2563eb;
}

.room-grid {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 16px;
}

.room-item {
  padding: 16px;
  border-radius: 18px;
  background: #f8fafc;
  border: 1px solid #e5e7eb;
}

.room-item span {
  display: block;
  color: #64748b;
  font-size: 0.92rem;
  margin-bottom: 8px;
}

@media (max-width: 991px) {
  .room-grid {
    grid-template-columns: 1fr 1fr;
  }
}

@media (max-width: 575px) {
  .room-grid {
    grid-template-columns: 1fr;
  }
}
</style>
