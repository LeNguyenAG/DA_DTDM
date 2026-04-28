<template>
  <div class="admin-topbar soft-card p-3 p-md-4">
    <div>
      <p class="topbar-label mb-1">Bảng điều khiển quản trị</p>
      <h2 class="fw-bold mb-0">{{ title }}</h2>
    </div>

    <div class="d-flex align-items-center gap-3">
      <div class="admin-user-box">
        <div class="user-avatar">
          <i class="bi bi-person-fill"></i>
        </div>
        <div>
          <p class="mb-0 fw-semibold">Quản trị viên</p>
          <small class="text-muted">Hệ thống thuê trọ</small>
        </div>
      </div>

      <button class="btn btn-danger rounded-pill px-4" @click="$emit('logout')">
        <i class="bi bi-box-arrow-right me-2"></i>
        Đăng xuất
      </button>
    </div>
  </div>
</template>

<script>
export default {
  name: "AdminTopbar",
  props: {
    title: {
      type: String,
      default: "Trang quản trị",
    },
  },
};
</script>

<style scoped>
.admin-topbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 18px;
  flex-wrap: wrap;
}

.topbar-label {
  color: #2563eb;
  font-weight: 600;
}

.admin-user-box {
  display: flex;
  align-items: center;
  gap: 12px;
  background: #f8fafc;
  border: 1px solid #e5e7eb;
  border-radius: 16px;
  padding: 8px 12px;
}

.user-avatar {
  width: 44px;
  height: 44px;
  border-radius: 14px;
  background: linear-gradient(135deg, #2563eb, #1d4ed8);
  color: white;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
</style>
