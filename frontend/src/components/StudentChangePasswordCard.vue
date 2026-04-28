<template>
  <div class="student-card">
    <div class="card-top">
      <div class="big-icon icon-blue">
        <i class="bi bi-shield-lock-fill"></i>
      </div>
      <div>
        <h4 class="fw-bold mb-1">Đổi mật khẩu</h4>
        <p class="text-muted mb-0">
          Cập nhật mật khẩu đăng nhập để bảo mật tài khoản
        </p>
      </div>
    </div>

    <div class="form-grid mt-4">
      <div>
        <label class="form-label fw-semibold">Mật khẩu hiện tại</label>
        <div class="input-wrap">
          <input
            v-model="form.mat_khau_hien_tai"
            :type="showCurrent ? 'text' : 'password'"
            class="form-control custom-input pe-5"
            placeholder="Nhập mật khẩu hiện tại"
          />
          <button
            class="toggle-btn"
            type="button"
            @click="showCurrent = !showCurrent"
          >
            <i class="bi" :class="showCurrent ? 'bi-eye-slash' : 'bi-eye'"></i>
          </button>
        </div>
      </div>

      <div>
        <label class="form-label fw-semibold">Mật khẩu mới</label>
        <div class="input-wrap">
          <input
            v-model="form.mat_khau_moi"
            :type="showNew ? 'text' : 'password'"
            class="form-control custom-input pe-5"
            placeholder="Nhập mật khẩu mới"
          />
          <button class="toggle-btn" type="button" @click="showNew = !showNew">
            <i class="bi" :class="showNew ? 'bi-eye-slash' : 'bi-eye'"></i>
          </button>
        </div>
      </div>

      <div>
        <label class="form-label fw-semibold">Nhập lại mật khẩu mới</label>
        <div class="input-wrap">
          <input
            v-model="form.xac_nhan_mat_khau"
            :type="showConfirm ? 'text' : 'password'"
            class="form-control custom-input pe-5"
            placeholder="Nhập lại mật khẩu mới"
          />
          <button
            class="toggle-btn"
            type="button"
            @click="showConfirm = !showConfirm"
          >
            <i class="bi" :class="showConfirm ? 'bi-eye-slash' : 'bi-eye'"></i>
          </button>
        </div>
      </div>
    </div>

    <div class="tips-box mt-4">
      <strong>Gợi ý:</strong> nên dùng mật khẩu từ 6 ký tự trở lên và dễ nhớ với
      bạn nhưng khó đoán với người khác.
    </div>

    <div class="d-flex gap-3 flex-wrap mt-4">
      <button
        class="btn btn-primary rounded-pill px-4 py-2"
        @click="submitChangePassword"
      >
        <i class="bi bi-check2-circle me-2"></i>
        Cập nhật mật khẩu
      </button>

      <button
        class="btn btn-outline-secondary rounded-pill px-4 py-2"
        @click="resetForm"
      >
        Làm mới
      </button>
    </div>

    <div v-if="message" class="alert alert-info mt-4 mb-0">
      {{ message }}
    </div>
  </div>
</template>

<script>
import axios from "axios";

export default {
  name: "StudentChangePasswordCard",
  props: {
    user: {
      type: Object,
      default: null,
    },
  },
  data() {
    return {
      showCurrent: false,
      showNew: false,
      showConfirm: false,
      message: "",
      form: {
        mat_khau_hien_tai: "",
        mat_khau_moi: "",
        xac_nhan_mat_khau: "",
      },
    };
  },
  methods: {
    resetForm() {
      this.form = {
        mat_khau_hien_tai: "",
        mat_khau_moi: "",
        xac_nhan_mat_khau: "",
      };
      this.message = "";
    },
    async submitChangePassword() {
      this.message = "";

      if (!this.user?.ma_tai_khoan) {
        this.message = "Không xác định được tài khoản hiện tại";
        return;
      }

      if (
        !this.form.mat_khau_hien_tai ||
        !this.form.mat_khau_moi ||
        !this.form.xac_nhan_mat_khau
      ) {
        this.message = "Vui lòng nhập đầy đủ thông tin";
        return;
      }

      if (this.form.mat_khau_moi.length < 6) {
        this.message = "Mật khẩu mới phải có ít nhất 6 ký tự";
        return;
      }

      if (this.form.mat_khau_moi !== this.form.xac_nhan_mat_khau) {
        this.message = "Mật khẩu xác nhận không khớp";
        return;
      }

      try {
        const response = await axios.post(
          "http://localhost:3000/api/auth/change-password",
          {
            ma_tai_khoan: this.user.ma_tai_khoan,
            mat_khau_hien_tai: this.form.mat_khau_hien_tai,
            mat_khau_moi: this.form.mat_khau_moi,
          },
        );

        this.message = response.data?.message || "Đổi mật khẩu thành công";
        this.resetForm();
      } catch (error) {
        this.message =
          error.response?.data?.message || "Không thể đổi mật khẩu";
      }
    },
  },
};
</script>

<style scoped>
.student-card {
  background: linear-gradient(180deg, #ffffff, #f8fafc);
  border: 1px solid #e5e7eb;
  border-radius: 26px;
  padding: 26px;
  box-shadow: 0 16px 36px rgba(15, 23, 42, 0.06);
}

.card-top {
  display: flex;
  gap: 16px;
  align-items: center;
}

.big-icon {
  width: 64px;
  height: 64px;
  border-radius: 20px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 1.45rem;
  flex-shrink: 0;
}

.icon-blue {
  background: linear-gradient(135deg, #2563eb, #1d4ed8);
}

.form-grid {
  display: grid;
  gap: 18px;
}

.input-wrap {
  position: relative;
}

.custom-input {
  min-height: 52px;
  border-radius: 16px;
  border: 1px solid #dbe2ea;
}

.toggle-btn {
  position: absolute;
  top: 50%;
  right: 12px;
  transform: translateY(-50%);
  border: none;
  background: transparent;
  color: #64748b;
}

.tips-box {
  padding: 16px 18px;
  border-radius: 18px;
  background: #eff6ff;
  border: 1px solid #dbeafe;
  color: #1d4ed8;
}
</style>
