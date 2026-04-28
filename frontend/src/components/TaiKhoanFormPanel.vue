<template>
  <div class="form-panel-card">
    <div class="panel-header">
      <div class="panel-icon">
        <i
          class="bi"
          :class="isEdit ? 'bi-pencil-square' : 'bi-person-plus-fill'"
        ></i>
      </div>

      <div>
        <h4 class="fw-bold mb-1">
          {{ isEdit ? "Cập nhật tài khoản" : "Thêm tài khoản mới" }}
        </h4>
        <p class="text-muted mb-0">
          {{
            isEdit
              ? "Chỉnh sửa tài khoản. Để trống mật khẩu nếu muốn giữ nguyên."
              : "Tạo tài khoản mới cho admin hoặc sinh viên."
          }}
        </p>
      </div>
    </div>

    <div class="form-body mt-4">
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
        <label class="form-label fw-semibold">
          {{ isEdit ? "Mật khẩu mới (để trống nếu giữ nguyên)" : "Mật khẩu" }}
        </label>

        <div class="input-wrap">
          <i class="bi bi-shield-lock input-icon"></i>
          <input
            :value="form.mat_khau"
            @input="updateField('mat_khau', $event.target.value)"
            :type="showPassword ? 'text' : 'password'"
            class="form-control custom-input pe-5"
            :placeholder="
              isEdit ? 'Nhập mật khẩu mới nếu muốn thay đổi' : 'Nhập mật khẩu'
            "
          />
          <button
            class="toggle-password"
            type="button"
            @click="showPassword = !showPassword"
          >
            <i class="bi" :class="showPassword ? 'bi-eye-slash' : 'bi-eye'"></i>
          </button>
        </div>

        <div class="helper-text mt-2">
          <span v-if="isEdit">
            Hệ thống sẽ giữ nguyên mật khẩu hiện tại nếu ô này để trống.
          </span>
          <span v-else>
            Mật khẩu nên có ít nhất 6 ký tự để dễ bảo mật hơn.
          </span>
        </div>
      </div>

      <div class="mb-4">
        <label class="form-label fw-semibold">Vai trò</label>
        <div class="input-wrap">
          <i class="bi bi-person-badge input-icon"></i>
          <select
            :value="form.vai_tro"
            @change="updateField('vai_tro', $event.target.value)"
            class="form-select custom-input"
          >
            <option value="admin">admin</option>
            <option value="sinhvien">sinhvien</option>
          </select>
        </div>
      </div>

      <div class="tips-box">
        <div class="tips-icon">
          <i class="bi bi-info-circle-fill"></i>
        </div>
        <div>
          <h6 class="fw-bold mb-1">Lưu ý bảo mật</h6>
          <p class="mb-0 text-muted">
            Mật khẩu sẽ được lưu dưới dạng mã hóa. Admin không xem lại được mật
            khẩu gốc, nhưng có thể reset về mật khẩu mặc định khi cần.
          </p>
        </div>
      </div>

      <div v-if="message" class="alert alert-info mt-4 mb-0">
        {{ message }}
      </div>

      <div class="action-row mt-4">
        <button class="btn-save" @click="$emit('save')">
          <i
            class="bi"
            :class="isEdit ? 'bi-check2-circle' : 'bi-plus-circle'"
          ></i>
          <span>{{ isEdit ? "Lưu cập nhật" : "Thêm tài khoản" }}</span>
        </button>

        <button class="btn-reset" @click="$emit('reset')">
          <i class="bi bi-arrow-counterclockwise"></i>
          <span>Làm mới</span>
        </button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "TaiKhoanFormPanel",
  props: {
    form: {
      type: Object,
      required: true,
    },
    isEdit: {
      type: Boolean,
      default: false,
    },
    message: {
      type: String,
      default: "",
    },
  },
  emits: ["update:form", "save", "reset"],
  data() {
    return {
      showPassword: false,
    };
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
.form-panel-card {
  background: linear-gradient(180deg, #ffffff, #f8fafc);
  border: 1px solid #e5e7eb;
  border-radius: 28px;
  padding: 24px;
  box-shadow: 0 16px 36px rgba(15, 23, 42, 0.07);
}

.panel-header {
  display: flex;
  align-items: center;
  gap: 16px;
}

.panel-icon {
  width: 64px;
  height: 64px;
  border-radius: 20px;
  background: linear-gradient(135deg, #eff6ff, #dbeafe);
  color: #2563eb;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 1.45rem;
  flex-shrink: 0;
}

.form-body {
  display: block;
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
  z-index: 2;
}

.custom-input {
  min-height: 52px;
  border-radius: 16px;
  border: 1px solid #dbe2ea;
  padding-left: 42px;
  transition: all 0.2s ease;
}

.custom-input:focus {
  border-color: #93c5fd;
  box-shadow: 0 0 0 0.2rem rgba(59, 130, 246, 0.12);
}

.toggle-password {
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  border: none;
  background: transparent;
  color: #64748b;
  z-index: 2;
}

.helper-text {
  font-size: 0.92rem;
  color: #64748b;
}

.tips-box {
  display: flex;
  gap: 14px;
  align-items: flex-start;
  padding: 16px;
  border-radius: 20px;
  background: #eff6ff;
  border: 1px solid #dbeafe;
}

.tips-icon {
  width: 44px;
  height: 44px;
  border-radius: 14px;
  background: linear-gradient(135deg, #2563eb, #1d4ed8);
  color: white;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.action-row {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}

.btn-save,
.btn-reset {
  min-height: 48px;
  border-radius: 999px;
  padding: 0 20px;
  border: none;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-weight: 700;
  transition: all 0.2s ease;
}

.btn-save {
  background: linear-gradient(135deg, #2563eb, #1d4ed8);
  color: white;
  box-shadow: 0 12px 24px rgba(37, 99, 235, 0.2);
}

.btn-save:hover {
  transform: translateY(-1px);
}

.btn-reset {
  background: #f8fafc;
  color: #334155;
  border: 1px solid #e5e7eb;
}

.btn-reset:hover {
  background: #f1f5f9;
}

@media (max-width: 575px) {
  .action-row {
    flex-direction: column;
  }

  .btn-save,
  .btn-reset {
    width: 100%;
    justify-content: center;
  }
}
</style>
