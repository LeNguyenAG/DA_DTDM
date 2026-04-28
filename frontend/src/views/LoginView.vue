<template>
  <div class="login-page">
    <div class="container py-5">
      <div class="row justify-content-center align-items-center min-vh-100">
        <div class="col-lg-5 col-md-7">
          <div class="card border-0 shadow-lg login-card">
            <div class="card-body p-4 p-md-5">
              <div class="text-center mb-4">
                <h2 class="fw-bold mb-2">Đăng nhập hệ thống</h2>
                <p class="text-muted mb-0">
                  Admin và sinh viên đăng nhập để sử dụng chức năng phù hợp.
                </p>
              </div>

              <form @submit.prevent="handleLogin">
                <div class="mb-3">
                  <label class="form-label fw-semibold">Tên đăng nhập</label>
                  <input
                    v-model="form.ten_dang_nhap"
                    type="text"
                    class="form-control form-control-lg"
                    placeholder="Nhập tên đăng nhập"
                  />
                </div>

                <div class="mb-3">
                  <label class="form-label fw-semibold">Mật khẩu</label>
                  <div class="password-wrap">
                    <input
                      v-model="form.mat_khau"
                      :type="showPassword ? 'text' : 'password'"
                      class="form-control form-control-lg pe-5"
                      placeholder="Nhập mật khẩu"
                    />
                    <button
                      class="toggle-password"
                      type="button"
                      @click="showPassword = !showPassword"
                    >
                      <i
                        class="bi"
                        :class="showPassword ? 'bi-eye-slash' : 'bi-eye'"
                      ></i>
                    </button>
                  </div>
                </div>

                <div v-if="message" class="alert alert-warning">
                  {{ message }}
                </div>

                <button
                  type="submit"
                  class="btn btn-primary btn-lg w-100"
                  :disabled="loading"
                >
                  <span
                    v-if="loading"
                    class="spinner-border spinner-border-sm me-2"
                  ></span>
                  {{ loading ? "Đang đăng nhập..." : "Đăng nhập" }}
                </button>

                <router-link
                  to="/"
                  class="btn btn-outline-secondary w-100 mt-3"
                >
                  Quay về trang chủ
                </router-link>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import axios from "axios";

export default {
  name: "LoginView",
  data() {
    return {
      form: {
        ten_dang_nhap: "",
        mat_khau: "",
      },
      message: "",
      loading: false,
      showPassword: false,
    };
  },
  methods: {
    async handleLogin() {
      this.message = "";

      if (!this.form.ten_dang_nhap || !this.form.mat_khau) {
        this.message = "Vui lòng nhập đầy đủ tên đăng nhập và mật khẩu";
        return;
      }

      this.loading = true;

      try {
        const response = await axios.post(
          "http://localhost:3000/api/auth/login",
          {
            ten_dang_nhap: this.form.ten_dang_nhap,
            mat_khau: this.form.mat_khau,
          },
        );

        const user =
          response.data?.user ||
          response.data?.tai_khoan ||
          response.data?.data ||
          response.data;

        if (!user) {
          this.message = "Không đọc được dữ liệu tài khoản từ server";
          return;
        }

        localStorage.setItem("user", JSON.stringify(user));

        const role = String(user.vai_tro || "")
          .trim()
          .toLowerCase();

        if (role === "admin") {
          this.$router.push("/admin");
        } else if (role === "sinhvien" || role === "sinh_vien") {
          this.$router.push("/student");
        } else {
          this.message = "Vai trò tài khoản không hợp lệ";
        }
      } catch (error) {
        console.error("Lỗi đăng nhập:", error);

        if (error.response?.data?.message) {
          this.message = error.response.data.message;
        } else if (error.request) {
          this.message = "Không kết nối được đến server";
        } else {
          this.message = "Có lỗi xảy ra khi xử lý đăng nhập";
        }
      } finally {
        this.loading = false;
      }
    },
  },
};
</script>

<style scoped>
.login-page {
  min-height: 100vh;
  background:
    radial-gradient(
      circle at top left,
      rgba(13, 110, 253, 0.12),
      transparent 28%
    ),
    #f8fafc;
}

.login-card {
  border-radius: 22px;
}

.password-wrap {
  position: relative;
}

.toggle-password {
  position: absolute;
  top: 50%;
  right: 14px;
  transform: translateY(-50%);
  border: none;
  background: transparent;
  color: #64748b;
}
</style>
