<template>
  <div class="student-page">
    <div class="container py-5">
      <div class="top-box mb-4">
        <div>
          <h1 class="fw-bold mb-1">Trang sinh viên</h1>
          <p class="text-muted mb-0">
            Chào mừng sinh viên vào hệ thống thuê trọ.
          </p>
        </div>

        <button class="btn btn-danger" @click="logout">Đăng xuất</button>
      </div>

      <div class="row g-4">
        <div class="col-md-6">
          <div class="card student-card border-0 shadow-sm h-100">
            <div class="card-body">
              <h5 class="fw-bold">Thông tin cá nhân</h5>
              <p class="text-muted">
                Xem thông tin tài khoản và dữ liệu cá nhân của bạn.
              </p>
              <button class="btn btn-primary" disabled>Làm tiếp sau</button>
            </div>
          </div>
        </div>

        <div class="col-md-6">
          <div class="card student-card border-0 shadow-sm h-100">
            <div class="card-body">
              <h5 class="fw-bold">Phòng đang thuê</h5>
              <p class="text-muted">
                Xem thông tin phòng hiện tại mà bạn đang thuê.
              </p>
              <button class="btn btn-primary" disabled>Làm tiếp sau</button>
            </div>
          </div>
        </div>

        <div class="col-md-6">
          <div class="card student-card border-0 shadow-sm h-100">
            <div class="card-body">
              <h5 class="fw-bold">Hóa đơn</h5>
              <p class="text-muted">
                Xem các hóa đơn chưa thanh toán hoặc đã thanh toán.
              </p>
              <button class="btn btn-primary" disabled>Làm tiếp sau</button>
            </div>
          </div>
        </div>

        <div class="col-md-6">
          <div class="card student-card border-0 shadow-sm h-100">
            <div class="card-body">
              <h5 class="fw-bold">Mã QR thanh toán</h5>
              <p class="text-muted">
                Xem mã QR để thực hiện thanh toán tiền phòng.
              </p>
              <button class="btn btn-primary" disabled>Làm tiếp sau</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "StudentDashboardView",
  methods: {
    logout() {
      localStorage.removeItem("user");
      this.$router.push("/login");
    },
  },
};
</script>

<style scoped>
.student-page {
  min-height: 100vh;
  background: #f8fafc;
}

.top-box {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  background: #ffffff;
  padding: 20px 24px;
  border-radius: 18px;
  box-shadow: 0 10px 30px rgba(15, 23, 42, 0.06);
}

.student-card {
  border-radius: 18px;
}
</style>
