<template>
  <aside class="admin-sidebar">
    <div class="sidebar-brand">
      <div class="brand-icon">
        <i class="bi bi-buildings-fill"></i>
      </div>
      <div>
        <h5 class="mb-0 fw-bold">Admin Panel</h5>
        <small>Quản lý thuê trọ</small>
      </div>
    </div>

    <nav class="sidebar-menu">
      <router-link to="/admin" class="menu-item" active-class="active">
        <i class="bi bi-grid-1x2-fill"></i>
        <span>Tổng quan</span>
      </router-link>

      <router-link to="/taikhoan" class="menu-item" active-class="active">
        <i class="bi bi-person-badge-fill"></i>
        <span>Quản lý tài khoản</span>
      </router-link>

      <router-link to="/sinhvien" class="menu-item" active-class="active">
        <i class="bi bi-mortarboard-fill"></i>
        <span>Quản lý sinh viên</span>
      </router-link>

      <router-link to="/phong" class="menu-item" active-class="active">
        <i class="bi bi-door-open-fill"></i>
        <span>Quản lý phòng</span>
      </router-link>

      <router-link to="/hopdong" class="menu-item" active-class="active">
        <i class="bi bi-file-earmark-text-fill"></i>
        <span>Quản lý hợp đồng</span>
      </router-link>

      <router-link to="/hoadon" class="menu-item" active-class="active">
        <i class="bi bi-receipt-cutoff"></i>
        <span>Quản lý hóa đơn</span>
      </router-link>
    </nav>

    <div class="sidebar-footer">
      <div class="footer-box">
        <i class="bi bi-shield-check me-2"></i>
        Hệ thống quản trị đang hoạt động
      </div>
    </div>
  </aside>
</template>

<script>
export default {
  name: "AdminSidebar",
};
</script>

<style scoped>
.admin-sidebar {
  width: 290px;
  min-width: 290px;
  height: 100vh;
  position: sticky;
  top: 0;
  align-self: flex-start;
  overflow-y: auto;
  background:
    radial-gradient(
      circle at top left,
      rgba(59, 130, 246, 0.14),
      transparent 24%
    ),
    linear-gradient(180deg, #0f172a, #111827 55%, #0b1220);
  color: white;
  padding: 24px 18px;
  display: flex;
  flex-direction: column;
  border-right: 1px solid rgba(255, 255, 255, 0.08);
  box-shadow: 18px 0 36px rgba(15, 23, 42, 0.18);
}

.admin-sidebar::-webkit-scrollbar {
  width: 6px;
}

.admin-sidebar::-webkit-scrollbar-thumb {
  background: rgba(255, 255, 255, 0.16);
  border-radius: 999px;
}

.sidebar-brand {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 10px 10px 22px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  margin-bottom: 20px;
}

.brand-icon {
  width: 50px;
  height: 50px;
  border-radius: 16px;
  background: linear-gradient(135deg, #3b82f6, #2563eb);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 1.3rem;
  box-shadow: 0 12px 24px rgba(37, 99, 235, 0.35);
}

.sidebar-brand small {
  color: rgba(255, 255, 255, 0.68);
}

.sidebar-menu {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.menu-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 15px;
  border-radius: 16px;
  color: rgba(255, 255, 255, 0.9);
  text-decoration: none;
  transition: all 0.22s ease;
  font-weight: 500;
  border: 1px solid transparent;
}

.menu-item i {
  font-size: 1.05rem;
}

.menu-item:hover {
  transform: translateX(4px);
  background: rgba(255, 255, 255, 0.08);
  color: white;
  border-color: rgba(255, 255, 255, 0.08);
}

.menu-item.active {
  background: linear-gradient(135deg, #2563eb, #1d4ed8);
  color: white;
  border-color: rgba(147, 197, 253, 0.35);
  box-shadow: 0 12px 28px rgba(37, 99, 235, 0.3);
}

.sidebar-footer {
  margin-top: auto;
  padding-top: 18px;
}

.footer-box {
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.08);
  padding: 14px 16px;
  color: #cbd5e1;
  font-size: 0.95rem;
}

@media (max-width: 991px) {
  .admin-sidebar {
    position: static;
    width: 100%;
    min-width: 100%;
    height: auto;
  }
}
</style>
