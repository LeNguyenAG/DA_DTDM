<template>
  <div class="student-login-page">
    <div class="container-fluid px-0">
      <div class="row g-0 min-vh-100">
        <div class="col-lg-7 d-flex align-items-center">
          <div class="left-panel-wrap w-100 px-4 px-lg-5 py-5">
            <StudentPortalFeaturePanel />
          </div>
        </div>

        <div class="col-lg-5 d-flex align-items-center">
          <div class="right-panel-wrap w-100 px-4 px-lg-5 py-5">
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
  </div>
</template>

<script>
import axios from "axios";
import StudentLoginPanel from "../components/StudentLoginPanel.vue";
import StudentPortalFeaturePanel from "../components/StudentPortalFeaturePanel.vue";

export default {
  name: "StudentPortalLoginView",
  components: {
    StudentLoginPanel,
    StudentPortalFeaturePanel,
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

        const user =
          response.data?.user ||
          response.data?.tai_khoan ||
          response.data?.data ||
          response.data;

        if (!user) {
          this.message = "Không đọc được dữ liệu tài khoản từ server";
          return;
        }

        const role = String(user.vai_tro || "")
          .trim()
          .toLowerCase();

        if (role !== "sinhvien" && role !== "sinh_vien") {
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

.left-panel-wrap,
.right-panel-wrap {
  width: 100%;
}
</style>
