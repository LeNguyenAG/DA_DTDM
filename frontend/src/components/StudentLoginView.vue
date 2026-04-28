<template>
  <div class="student-login-page">
    <div class="container py-5">
      <div class="row align-items-center g-4 min-vh-100">
        <div class="col-lg-6">
          <div class="hero-side">
            <span class="hero-chip">
              <i class="bi bi-mortarboard-fill me-2"></i>
              Khu vực sinh viên
            </span>

            <h1 class="hero-title mt-3 mb-3">
              Không gian cá nhân dành cho
              <span class="gradient-text">sinh viên thuê trọ</span>
            </h1>

            <p class="hero-desc mb-4">
              Đăng nhập để xem thông tin cá nhân, phòng đang thuê, hóa đơn hàng
              tháng và mã QR thanh toán một cách nhanh chóng.
            </p>

            <div class="hero-feature-list">
              <div class="hero-feature">
                <i class="bi bi-stars"></i>
                <span>Giao diện trẻ trung, dễ dùng</span>
              </div>
              <div class="hero-feature">
                <i class="bi bi-house-door"></i>
                <span>Theo dõi phòng đang thuê</span>
              </div>
              <div class="hero-feature">
                <i class="bi bi-wallet2"></i>
                <span>Xem hóa đơn và thanh toán</span>
              </div>
            </div>
          </div>
        </div>

        <div class="col-lg-6">
          <StudentLoginPanel
            :form="form"
            :message="message"
            :showPassword="showPassword"
            :rememberMe="rememberMe"
            @update:form="form = $event"
            @toggle-password="showPassword = !showPassword"
            @toggle-remember="rememberMe = !rememberMe"
            @submit="loginStudent"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import axios from "axios";
import StudentLoginPanel from "../components/StudentLoginPanel.vue";

export default {
  name: "StudentLoginView",
  components: {
    StudentLoginPanel,
  },
  data() {
    return {
      form: {
        ten_dang_nhap: "",
        mat_khau: "",
      },
      showPassword: false,
      rememberMe: false,
      message: "",
    };
  },
  mounted() {
    const saved = localStorage.getItem("studentRemember");
    if (saved) {
      this.form = JSON.parse(saved);
      this.rememberMe = true;
    }
  },
  methods: {
    async loginStudent() {
      this.message = "";

      try {
        const response = await axios.post(
          "http://localhost:3000/api/auth/login",
          {
            ten_dang_nhap: this.form.ten_dang_nhap,
            mat_khau: this.form.mat_khau,
          },
        );

        const user = response.data?.user || response.data;

        if (user.vai_tro !== "sinhvien") {
          this.message = "Tài khoản này không thuộc khu vực sinh viên";
          return;
        }

        localStorage.setItem("user", JSON.stringify(user));

        if (this.rememberMe) {
          localStorage.setItem("studentRemember", JSON.stringify(this.form));
        } else {
          localStorage.removeItem("studentRemember");
        }

        this.$router.push("/student");
      } catch (error) {
        if (error.response?.data?.message) {
          this.message = error.response.data.message;
        } else {
          this.message = "Đăng nhập thất bại";
        }
      }
    },
  },
};
</script>

<style scoped>
.student-login-page {
  min-height: 100vh;
  background:
    radial-gradient(
      circle at top left,
      rgba(59, 130, 246, 0.12),
      transparent 22%
    ),
    radial-gradient(
      circle at bottom right,
      rgba(16, 185, 129, 0.1),
      transparent 18%
    ),
    linear-gradient(180deg, #f8fbff, #f8fafc);
}

.hero-side {
  padding-right: 12px;
}

.hero-chip {
  display: inline-block;
  padding: 8px 14px;
  border-radius: 999px;
  background: #eff6ff;
  color: #1d4ed8;
  font-weight: 700;
}

.hero-title {
  font-size: 2.5rem;
  line-height: 1.2;
  font-weight: 800;
  color: #0f172a;
}

.hero-desc {
  font-size: 1.05rem;
  color: #64748b;
  max-width: 640px;
}

.hero-feature-list {
  display: grid;
  gap: 12px;
}

.hero-feature {
  display: flex;
  align-items: center;
  gap: 12px;
  background: rgba(255, 255, 255, 0.7);
  border: 1px solid #e5e7eb;
  border-radius: 18px;
  padding: 14px 16px;
  color: #334155;
  font-weight: 600;
}
</style>
