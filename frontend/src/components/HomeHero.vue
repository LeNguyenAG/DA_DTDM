<template>
  <section class="hero-wrap">
    <div class="container py-5">
      <div class="row align-items-center g-4">
        <div class="col-lg-7">
          <span class="badge-soft">
            <i class="bi bi-stars me-2"></i>
            Nền tảng quản lý thuê trọ cho sinh viên
          </span>

          <h1 class="hero-title mt-4 mb-3">
            Tìm phòng nhanh,
            <span class="gradient-text">quản lý gọn</span>, theo dõi hóa đơn dễ
            dàng
          </h1>

          <p class="hero-desc mb-4">
            Hệ thống hỗ trợ khách xem phòng đang trống hoặc còn chỗ, đồng thời
            giúp admin và sinh viên quản lý thông tin thuê trọ, hợp đồng và
            thanh toán một cách thuận tiện.
          </p>

          <div class="d-flex flex-wrap gap-3">
            <a
              href="#danh-sach-phong"
              class="btn btn-primary btn-lg px-4 rounded-pill"
            >
              <i class="bi bi-search me-2"></i>
              Xem phòng hiện có
            </a>

            <router-link
              to="/login"
              class="btn btn-outline-primary btn-lg px-4 rounded-pill"
            >
              <i class="bi bi-person-circle me-2"></i>
              Đăng nhập hệ thống
            </router-link>
          </div>
        </div>

        <div class="col-lg-5">
          <div class="glass-card p-4 p-lg-4">
            <div class="row g-3">
              <div class="col-6">
                <div class="dashboard-stat h-100">
                  <div class="icon icon-blue">
                    <i class="bi bi-grid-1x2-fill"></i>
                  </div>
                  <p class="text-muted mb-1">Tổng số phòng</p>
                  <h3 class="fw-bold mb-0">{{ tongPhong }}</h3>
                </div>
              </div>

              <div class="col-6">
                <div class="dashboard-stat h-100">
                  <div class="icon icon-green">
                    <i class="bi bi-door-open-fill"></i>
                  </div>
                  <p class="text-muted mb-1">Phòng trống</p>
                  <h3 class="fw-bold mb-0">{{ phongTrong }}</h3>
                </div>
              </div>

              <div class="col-12">
                <div class="dashboard-stat">
                  <div class="icon icon-orange">
                    <i class="bi bi-people-fill"></i>
                  </div>
                  <p class="text-muted mb-1">Phòng hiển thị cho khách</p>
                  <h3 class="fw-bold mb-2">{{ phongHienThi }}</h3>
                  <small class="text-muted">
                    Bao gồm các phòng đang trống hoặc còn chỗ.
                  </small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: "HomeHero",
  props: {
    tongPhong: Number,
    phongTrong: Number,
    phongHienThi: Number,
  },
};
</script>

<style scoped>
.hero-wrap {
  padding-top: 28px;
  padding-bottom: 28px;
}

.hero-title {
  font-size: 3rem;
  line-height: 1.18;
  font-weight: 800;
  color: #0f172a;
}

.hero-desc {
  max-width: 680px;
  font-size: 1.08rem;
  color: #64748b;
}

@media (max-width: 768px) {
  .hero-title {
    font-size: 2rem;
  }
}
</style>
