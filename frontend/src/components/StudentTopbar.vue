<template>
  <div class="student-topbar-card">
    <div>
      <h3 class="fw-bold mb-1">{{ title }}</h3>
      <p class="text-muted mb-0">
        Không gian cá nhân dành cho sinh viên thuê trọ
      </p>
    </div>

    <div class="topbar-actions">
      <span class="status-badge">
        <i class="bi bi-lightning-charge-fill me-1"></i>
        Online
      </span>

      <button
        class="btn btn-outline-danger rounded-pill px-4"
        @click="$emit('logout')"
      >
        <i class="bi bi-box-arrow-right me-2"></i>
        Đăng xuất
      </button>
    </div>
  </div>
</template>

<script>
export default {
  name: "StudentTopbar",
  props: {
    title: {
      type: String,
      default: "Student Portal",
    },
  },
};
</script>

<style scoped>
.student-topbar-card {
  background: rgba(255, 255, 255, 0.86);
  backdrop-filter: blur(10px);
  border: 1px solid #e5e7eb;
  border-radius: 22px;
  padding: 18px 22px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 14px;
  flex-wrap: wrap;
  box-shadow: 0 14px 30px rgba(15, 23, 42, 0.06);
}

.topbar-actions {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
}

.status-badge {
  display: inline-flex;
  align-items: center;
  padding: 8px 14px;
  border-radius: 999px;
  background: #ecfdf5;
  color: #047857;
  font-weight: 700;
}
</style>
