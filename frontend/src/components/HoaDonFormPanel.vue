<template>
  <div class="bill-form-card">
    <div class="form-top">
      <div>
        <span class="mini-mode">Create mode</span>
        <h4 class="fw-bold mt-2 mb-1">Tạo hóa đơn mới</h4>
        <p class="text-muted mb-0">
          Nhập dữ liệu đầu vào để hệ thống tính tiền điện, tiền nước và tổng
          tiền.
        </p>
      </div>

      <div class="form-top-icon">
        <i class="bi bi-receipt-cutoff"></i>
      </div>
    </div>

    <div class="info-banner mt-4">
      <i class="bi bi-info-circle-fill me-2"></i>
      Hóa đơn sẽ được tạo theo mã phòng, tháng, năm và trạng thái mặc định là
      chưa thanh toán.
    </div>

    <div class="row g-3 mt-1">
      <div class="col-md-6">
        <label class="form-label fw-semibold">Mã phòng</label>
        <input
          :value="form.ma_phong"
          @input="updateField('ma_phong', $event.target.value)"
          type="number"
          class="form-control custom-input"
          placeholder="Ví dụ: 1"
        />
      </div>

      <div class="col-md-3">
        <label class="form-label fw-semibold">Tháng</label>
        <input
          :value="form.thang"
          @input="updateField('thang', $event.target.value)"
          type="number"
          class="form-control custom-input"
          placeholder="4"
        />
      </div>

      <div class="col-md-3">
        <label class="form-label fw-semibold">Năm</label>
        <input
          :value="form.nam"
          @input="updateField('nam', $event.target.value)"
          type="number"
          class="form-control custom-input"
          placeholder="2026"
        />
      </div>

      <div class="col-md-6">
        <label class="form-label fw-semibold">Số điện tiêu thụ</label>
        <input
          :value="form.so_dien_tieu_thu"
          @input="updateField('so_dien_tieu_thu', $event.target.value)"
          type="number"
          class="form-control custom-input"
          placeholder="Ví dụ: 80"
        />
      </div>

      <div class="col-md-6">
        <label class="form-label fw-semibold">Đơn giá điện</label>
        <input
          :value="form.don_gia_dien"
          @input="updateField('don_gia_dien', $event.target.value)"
          type="number"
          class="form-control custom-input"
          placeholder="Ví dụ: 3500"
        />
      </div>
    </div>

    <div class="action-bar mt-4">
      <button class="btn btn-save" @click="$emit('save')">
        <i class="bi bi-plus-circle me-2"></i>
        Tạo hóa đơn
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
  name: "HoaDonFormPanel",
  props: {
    form: { type: Object, required: true },
    message: { type: String, default: "" },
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
.bill-form-card {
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

.btn-save:hover {
  color: white;
  opacity: 0.95;
}

.btn-reset {
  border: 1px solid #cbd5e1;
  background: white;
  border-radius: 999px;
  padding: 12px 18px;
}
</style>
