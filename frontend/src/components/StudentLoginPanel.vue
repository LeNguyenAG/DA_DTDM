<template>
  <div class="student-login-card">
    <div class="login-badge">
      <i class="bi bi-stars me-2"></i>
      Student Access
    </div>

    <h2 class="fw-bold mt-3 mb-2">Đăng nhập sinh viên</h2>
    <p class="text-muted mb-4">
      Truy cập không gian cá nhân để xem thông tin thuê trọ, hóa đơn và thanh
      toán.
    </p>

    <div class="mb-3">
      <label class="form-label fw-semibold">Tên đăng nhập</label>
      <div class="input-wrap">
        <i class="bi bi-person-circle input-icon"></i>
        <input
          :value="form.ten_dang_nhap"
          @input="updateField('ten_dang_nhap', $event.target.value)"
          type="text"
          class="form-control custom-input"
          placeholder="Nhập tên đăng nhập"
        />
      </div>
    </div>

    <div class="mb-3">
      <label class="form-label fw-semibold">Mật khẩu</label>
      <div class="input-wrap">
        <i class="bi bi-shield-lock input-icon"></i>
        <input
          :value="form.mat_khau"
          @input="updateField('mat_khau', $event.target.value)"
          :type="showPassword ? 'text' : 'password'"
          class="form-control custom-input pe-5"
          placeholder="Nhập mật khẩu"
        />
        <button
          class="toggle-password"
          type="button"
          @click="$emit('toggle-password')"
        >
          <i class="bi" :class="showPassword ? 'bi-eye-slash' : 'bi-eye'"></i>
        </button>
      </div>
    </div>

    <div
      class="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-4"
    >
      <div class="form-check">
        <input
          class="form-check-input"
          type="checkbox"
          :checked="rememberMe"
          @change="$emit('toggle-remember')"
          id="rememberStudent"
        />
        <label class="form-check-label" for="rememberStudent">
          Ghi nhớ đăng nhập
        </label>
      </div>

      <span class="mini-text">Ưu tiên trải nghiệm cho sinh viên</span>
    </div>

    <button class="btn-login w-100" @click="$emit('submit')">
      <i class="bi bi-box-arrow-in-right me-2"></i>
      Đăng nhập ngay
    </button>

    <router-link to="/" class="btn-home w-100 mt-3">
      <i class="bi bi-house-door-fill me-2"></i>
      Về trang chủ
    </router-link>

    <div v-if="message" class="alert alert-info mt-4 mb-0">
      {{ message }}
    </div>

    <div class="login-extra mt-4">
      <div class="extra-item">
        <i class="bi bi-house-heart"></i>
        <span>Xem phòng đang thuê</span>
      </div>
      <div class="extra-item">
        <i class="bi bi-receipt"></i>
        <span>Theo dõi hóa đơn</span>
      </div>
      <div class="extra-item">
        <i class="bi bi-qr-code"></i>
        <span>Xem QR thanh toán</span>
      </div>
      <div class="extra-item">
        <i class="bi bi-stars"></i>
        <span>Một vài tiện ích nhỏ thú vị</span>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "StudentLoginPanel",
  props: {
    form: { type: Object, required: true },
    message: { type: String, default: "" },
    showPassword: { type: Boolean, default: false },
    rememberMe: { type: Boolean, default: false },
  },
  methods: {
    updateField(field, value) {
      this.$emit("update:form", {
        ...this.form,
        [field]: value,
      });
    },
  },
};
</script>

<style scoped>
.student-login-card {
  background:
    radial-gradient(
      circle at top right,
      rgba(59, 130, 246, 0.12),
      transparent 22%
    ),
    linear-gradient(180deg, #ffffff, #f8fbff);
  border: 1px solid #e5e7eb;
  border-radius: 30px;
  padding: 30px;
  box-shadow: 0 24px 60px rgba(15, 23, 42, 0.1);
}

.login-badge {
  display: inline-block;
  padding: 8px 14px;
  border-radius: 999px;
  background: #eff6ff;
  color: #1d4ed8;
  font-weight: 700;
}

.input-wrap {
  position: relative;
}

.input-icon {
  position: absolute;
  left: 14px;
  top: 50%;
  transform: translateY(-50%);
  color: #94a3b8;
}

.custom-input {
  min-height: 52px;
  border-radius: 16px;
  padding-left: 42px;
  border: 1px solid #dbe2ea;
}

.toggle-password {
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  border: none;
  background: transparent;
  color: #64748b;
}

.btn-login {
  min-height: 52px;
  border: none;
  border-radius: 999px;
  background: linear-gradient(135deg, #2563eb, #1d4ed8);
  color: white;
  font-weight: 700;
  box-shadow: 0 14px 28px rgba(37, 99, 235, 0.28);
  transition: all 0.2s ease;
}

.btn-login:hover {
  transform: translateY(-1px);
  opacity: 0.97;
}

.btn-home {
  min-height: 52px;
  border-radius: 999px;
  border: 1px solid #dbeafe;
  background: #ffffff;
  color: #1d4ed8;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  text-decoration: none;
  transition: all 0.2s ease;
}

.btn-home:hover {
  background: #eff6ff;
  color: #1d4ed8;
}

.mini-text {
  font-size: 0.92rem;
  color: #64748b;
}

.login-extra {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}

.extra-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 14px;
  border-radius: 16px;
  background: #f8fafc;
  border: 1px solid #e5e7eb;
  color: #475569;
  font-weight: 500;
}

@media (max-width: 575px) {
  .login-extra {
    grid-template-columns: 1fr;
  }
}
</style>
