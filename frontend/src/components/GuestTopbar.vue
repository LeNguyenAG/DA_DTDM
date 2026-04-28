<template>
  <header class="guest-topbar">
    <div class="brand-wrap">
      <div class="brand-icon">
        <i class="bi bi-buildings-fill"></i>
      </div>
      <div>
        <h4 class="mb-0 fw-bold">AGU Stay</h4>
        <small>Không gian thuê trọ cho sinh viên</small>
      </div>
    </div>

    <nav class="nav-links d-none d-xl-flex">
      <a href="#trangchu">Trang chủ</a>
      <a href="#timphong">Tìm phòng</a>
      <a href="#danhsach">Danh sách</a>
      <a href="#loiich">Tiện ích</a>
      <a href="#lien-he-nhanh">Hỏi nhanh</a>
      <a href="#lienhe">Liên hệ</a>
    </nav>

    <div class="topbar-actions">
      <a href="#lien-he-nhanh" class="btn btn-light-blue rounded-pill px-4">
        <i class="bi bi-chat-dots-fill me-2"></i>
        Hỏi nhanh
      </a>

      <router-link
        to="/student-login"
        class="btn btn-outline-primary rounded-pill px-4"
      >
        Sinh viên
      </router-link>

      <router-link to="/login" class="btn btn-primary rounded-pill px-4">
        Admin
      </router-link>
    </div>
  </header>
</template>

<script>
export default {
  name: "GuestTopbar",
};
</script>

<style scoped>
.guest-topbar {
  position: sticky;
  top: 0;
  z-index: 50;
  width: 100%;
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid #e5e7eb;
  padding: 16px 28px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 18px;
  flex-wrap: wrap;
  box-shadow: 0 12px 28px rgba(15, 23, 42, 0.05);
}

.brand-wrap {
  display: flex;
  align-items: center;
  gap: 14px;
}

.brand-icon {
  width: 54px;
  height: 54px;
  border-radius: 18px;
  background: linear-gradient(135deg, #dbeafe, #bfdbfe);
  color: #1d4ed8;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 1.3rem;
  box-shadow: 0 12px 24px rgba(37, 99, 235, 0.12);
}

.brand-wrap small {
  color: #64748b;
}

.nav-links {
  gap: 22px;
  align-items: center;
}

.nav-links a {
  color: #334155;
  text-decoration: none;
  font-weight: 700;
  position: relative;
  transition: all 0.25s ease;
}

.nav-links a::after {
  content: "";
  position: absolute;
  left: 0;
  bottom: -7px;
  width: 0;
  height: 2px;
  border-radius: 999px;
  background: #60a5fa;
  transition: width 0.25s ease;
}

.nav-links a:hover {
  color: #2563eb;
}

.nav-links a:hover::after {
  width: 100%;
}

.topbar-actions {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.btn-light-blue {
  background: #eff6ff;
  border: 1px solid #dbeafe;
  color: #1d4ed8;
  font-weight: 600;
}

.btn-light-blue:hover {
  background: #dbeafe;
  color: #1d4ed8;
}
</style>
