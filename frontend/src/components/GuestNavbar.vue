<template>
  <nav class="navbar navbar-expand-lg navbar-dark navbar-custom sticky-top">
    <div class="container">
      <router-link
        class="navbar-brand fw-bold d-flex align-items-center gap-2"
        to="/"
      >
        <span class="brand-icon">
          <i class="bi bi-buildings-fill"></i>
        </span>
        <span>Nhà trọ sinh viên</span>
      </router-link>

      <button
        class="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#guestNavbar"
      >
        <span class="navbar-toggler-icon"></span>
      </button>

      <div class="collapse navbar-collapse" id="guestNavbar">
        <ul class="navbar-nav ms-auto align-items-lg-center gap-lg-2">
          <li class="nav-item">
            <router-link class="nav-link" to="/">Trang chủ</router-link>
          </li>
          <li class="nav-item">
            <a class="nav-link" href="#danh-sach-phong">Phòng hiện có</a>
          </li>
          <li class="nav-item ms-lg-2">
            <router-link
              class="btn btn-light fw-semibold px-4 rounded-pill"
              to="/login"
            >
              <i class="bi bi-box-arrow-in-right me-2"></i>
              Đăng nhập
            </router-link>
          </li>
        </ul>
      </div>
    </div>
  </nav>
</template>

<script>
export default {
  name: "GuestNavbar",
};
</script>

<style scoped>
.navbar-custom {
  background: rgba(15, 23, 42, 0.88);
  backdrop-filter: blur(14px);
  box-shadow: 0 12px 30px rgba(15, 23, 42, 0.18);
}

.brand-icon {
  width: 38px;
  height: 38px;
  border-radius: 12px;
  background: linear-gradient(135deg, #3b82f6, #2563eb);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 8px 18px rgba(37, 99, 235, 0.35);
}

.nav-link {
  color: rgba(255, 255, 255, 0.92) !important;
  font-weight: 500;
}

.nav-link:hover {
  color: #ffffff !important;
}
</style>
