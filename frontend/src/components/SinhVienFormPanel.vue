<template>
  <div class="sv-form-card">
    <div class="form-top">
      <div>
        <span class="mini-mode">
          {{ isEdit ? "Update mode" : "Create mode" }}
        </span>
        <h4 class="fw-bold mt-2 mb-1">
          {{ isEdit ? "Cập nhật sinh viên" : "Tạo hồ sơ sinh viên mới" }}
        </h4>
        <p class="text-muted mb-0">
          {{
            isEdit
              ? "Chỉnh sửa trực tiếp hồ sơ đang được chọn."
              : "Nhập thông tin đầy đủ để thêm sinh viên vào hệ thống."
          }}
        </p>
      </div>

      <div class="form-top-icon">
        <i
          class="bi"
          :class="isEdit ? 'bi-pencil-square' : 'bi-person-plus-fill'"
        ></i>
      </div>
    </div>

    <div class="info-banner mt-4">
      <i class="bi bi-info-circle-fill me-2"></i>
      Chọn tài khoản sinh viên đã được tạo trước trong module quản lý tài khoản.
    </div>

    <div class="row g-3 mt-1">
      <div class="col-12">
        <label class="form-label fw-semibold">Họ tên</label>
        <input
          :value="form.ho_ten"
          @input="updateField('ho_ten', $event.target.value)"
          type="text"
          class="form-control form-control-lg custom-input"
          placeholder="Nhập họ tên sinh viên"
        />
      </div>

      <div class="col-md-6">
        <label class="form-label fw-semibold">Giới tính</label>
        <select
          :value="form.gioi_tinh"
          @change="updateField('gioi_tinh', $event.target.value)"
          class="form-select custom-input"
        >
          <option value="Nam">Nam</option>
          <option value="Nữ">Nữ</option>
        </select>
      </div>

      <div class="col-md-6">
        <label class="form-label fw-semibold">Ngày sinh</label>
        <input
          :value="form.ngay_sinh"
          @input="updateField('ngay_sinh', $event.target.value)"
          type="date"
          class="form-control custom-input"
        />
      </div>

      <div class="col-md-6">
        <label class="form-label fw-semibold">Số điện thoại</label>
        <input
          :value="form.so_dien_thoai"
          @input="updateField('so_dien_thoai', $event.target.value)"
          type="text"
          class="form-control custom-input"
          placeholder="Nhập số điện thoại"
        />
      </div>

      <div class="col-md-6">
        <label class="form-label fw-semibold">CCCD</label>
        <input
          :value="form.cccd"
          @input="updateField('cccd', $event.target.value)"
          type="text"
          class="form-control custom-input"
          placeholder="Nhập CCCD"
        />
      </div>

      <div class="col-12">
        <label class="form-label fw-semibold">Trường</label>
        <input
          :value="form.truong"
          @input="updateField('truong', $event.target.value)"
          type="text"
          class="form-control custom-input"
          placeholder="Ví dụ: Đại học An Giang"
        />
      </div>

      <div class="col-12">
        <label class="form-label fw-semibold">Chọn tài khoản sinh viên</label>
        <select
          :value="form.ma_tai_khoan"
          @change="updateField('ma_tai_khoan', $event.target.value)"
          class="form-select custom-input"
        >
          <option value="">-- Chọn tài khoản --</option>
          <option
            v-for="tk in taiKhoanOptions"
            :key="tk.ma_tai_khoan"
            :value="tk.ma_tai_khoan"
          >
            #{{ tk.ma_tai_khoan }} - {{ tk.ten_dang_nhap }}
          </option>
        </select>
      </div>
    </div>

    <div class="action-bar mt-4">
      <button class="btn btn-save" @click="$emit('save')">
        <i
          class="bi me-2"
          :class="isEdit ? 'bi-check2-circle' : 'bi-plus-circle'"
        ></i>
        {{ isEdit ? "Cập nhật sinh viên" : "Thêm sinh viên" }}
      </button>

      <button class="btn btn-reset" @click="$emit('reset')">Làm mới</button>
    </div>

    <div v-if="message" class="alert alert-info mt-4 mb-0">
      {{ message }}
    </div>
  </div>
</template>

<script>
export default {
  name: "SinhVienFormPanel",
  props: {
    form: { type: Object, required: true },
    isEdit: { type: Boolean, default: false },
    message: { type: String, default: "" },
    taiKhoanOptions: {
      type: Array,
      default: () => [],
    },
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
.sv-form-card {
  background:
    radial-gradient(
      circle at top right,
      rgba(37, 99, 235, 0.08),
      transparent 24%
    ),
    linear-gradient(180deg, #ffffff, #f8fbff);
  border: 1px solid #e5e7eb;
  border-radius: 28px;
  padding: 24px;
  box-shadow: 0 16px 36px rgba(15, 23, 42, 0.07);
}
.form-top {
  display: flex;
  justify-content: space-between;
  gap: 14px;
  align-items: flex-start;
}
.mini-mode {
  display: inline-block;
  padding: 7px 12px;
  border-radius: 999px;
  background: #eff6ff;
  color: #1d4ed8;
  font-weight: 700;
  font-size: 0.88rem;
}
.form-top-icon {
  width: 58px;
  height: 58px;
  border-radius: 18px;
  background: linear-gradient(135deg, #2563eb, #1d4ed8);
  color: white;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 1.35rem;
  box-shadow: 0 12px 24px rgba(37, 99, 235, 0.25);
}
.info-banner {
  border: 1px solid #dbeafe;
  background: #eff6ff;
  color: #1d4ed8;
  padding: 12px 14px;
  border-radius: 16px;
  font-weight: 500;
}
.custom-input {
  border-radius: 14px;
  border: 1px solid #dbe2ea;
  min-height: 48px;
}
.action-bar {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}
.btn-save {
  background: linear-gradient(135deg, #2563eb, #1d4ed8);
  color: white;
  border: none;
  border-radius: 999px;
  padding: 12px 18px;
  box-shadow: 0 10px 24px rgba(37, 99, 235, 0.25);
}
.btn-reset {
  border: 1px solid #cbd5e1;
  background: white;
  border-radius: 999px;
  padding: 12px 18px;
}
</style>
