<template>
  <aside class="student-sidebar">
    <div class="sidebar-brand">
      <div class="brand-icon">
        <i class="bi bi-mortarboard-fill"></i>
      </div>
      <div>
        <h5 class="mb-0 fw-bold">Student Space</h5>
        <small>Khu vực sinh viên</small>
      </div>
    </div>

    <nav class="sidebar-menu">
      <a href="#tongquan" class="menu-item active">
        <i class="bi bi-grid-1x2-fill"></i>
        <span>Tổng quan</span>
      </a>

      <a href="#canhan" class="menu-item">
        <i class="bi bi-person-vcard-fill"></i>
        <span>Thông tin cá nhân</span>
      </a>

      <a href="#phong" class="menu-item">
        <i class="bi bi-house-door-fill"></i>
        <span>Phòng đang thuê</span>
      </a>

      <a href="#hoadon" class="menu-item">
        <i class="bi bi-receipt-cutoff"></i>
        <span>Hóa đơn</span>
      </a>

      <a href="#thanhtoan" class="menu-item">
        <i class="bi bi-qr-code-scan"></i>
        <span>Thanh toán QR</span>
      </a>

      <a href="#giaitri" class="menu-item">
        <i class="bi bi-stars"></i>
        <span>Tiện ích & thư giãn</span>
      </a>
      <a href="#doimatkhau" class="menu-item">
        <i class="bi bi-shield-lock-fill"></i>
        <span>Đổi mật khẩu</span>
      </a>

      <a href="#timeline" class="menu-item">
        <i class="bi bi-calendar-range-fill"></i>
        <span>Timeline thuê trọ</span>
      </a>
    </nav>

    <div class="sidebar-footer">
      <div class="footer-card">
        <i class="bi bi-heart-pulse-fill me-2"></i>
        Chúc bạn có một ngày học tập thật hiệu quả
      </div>
    </div>
  </aside>
</template>

<script>
export default {
  name: "StudentSidebar",
};
</script>

<style scoped>
.student-sidebar {
  width: 280px;
  min-width: 280px;
  height: 100vh;
  position: sticky;
  top: 0;
  align-self: flex-start;
  overflow-y: auto;
  background:
    radial-gradient(
      circle at top left,
      rgba(59, 130, 246, 0.16),
      transparent 24%
    ),
    linear-gradient(180deg, #0f172a, #111827 45%, #172554);
  color: white;
  padding: 24px 18px;
  display: flex;
  flex-direction: column;
  border-right: 1px solid rgba(255, 255, 255, 0.08);
  box-shadow: 18px 0 36px rgba(15, 23, 42, 0.18);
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
  background: linear-gradient(135deg, #3b82f6, #22c55e);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 1.3rem;
  box-shadow: 0 12px 24px rgba(37, 99, 235, 0.35);
}

.sidebar-brand small {
  color: rgba(255, 255, 255, 0.7);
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
}

.menu-item:hover {
  transform: translateX(4px);
  background: rgba(255, 255, 255, 0.08);
  color: white;
}

.menu-item.active {
  background: linear-gradient(135deg, #2563eb, #22c55e);
  color: white;
  box-shadow: 0 12px 28px rgba(37, 99, 235, 0.25);
}

.sidebar-footer {
  margin-top: auto;
  padding-top: 18px;
}

.footer-card {
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.08);
  padding: 14px 16px;
  color: #dbeafe;
  font-size: 0.95rem;
}

@media (max-width: 991px) {
  .student-sidebar {
    position: static;
    width: 100%;
    min-width: 100%;
    height: auto;
  }
}
</style>
