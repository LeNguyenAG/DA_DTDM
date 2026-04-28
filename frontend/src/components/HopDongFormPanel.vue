<template>
  <div class="form-panel-card">
    <div class="panel-header">
      <div class="panel-icon">
        <i
          class="bi"
          :class="isEdit ? 'bi-pencil-square' : 'bi-file-earmark-plus-fill'"
        ></i>
      </div>

      <div>
        <h4 class="fw-bold mb-1">
          {{ isEdit ? "Cập nhật hợp đồng" : "Thêm hợp đồng mới" }}
        </h4>
        <p class="text-muted mb-0">
          Nhập đúng mã sinh viên, mã phòng và trạng thái hợp đồng.
        </p>
      </div>
    </div>

    <div class="form-body mt-4">
      <div class="mb-3">
        <label class="form-label fw-semibold">Mã sinh viên</label>
        <input
          :value="form.ma_sinh_vien"
          @input="updateField('ma_sinh_vien', $event.target.value)"
          type="number"
          class="form-control custom-input"
          placeholder="Nhập mã sinh viên"
        />
      </div>

      <div class="mb-3">
        <label class="form-label fw-semibold">Mã phòng</label>
        <input
          :value="form.ma_phong"
          @input="updateField('ma_phong', $event.target.value)"
          type="number"
          class="form-control custom-input"
          placeholder="Nhập mã phòng"
        />
      </div>

      <div class="mb-3">
        <label class="form-label fw-semibold">Ngày bắt đầu</label>
        <input
          :value="form.ngay_bat_dau"
          @input="updateField('ngay_bat_dau', $event.target.value)"
          type="date"
          class="form-control custom-input"
        />
      </div>

      <div class="mb-3">
        <label class="form-label fw-semibold">Ngày kết thúc</label>
        <input
          :value="form.ngay_ket_thuc"
          @input="updateField('ngay_ket_thuc', $event.target.value)"
          type="date"
          class="form-control custom-input"
        />
      </div>

      <div class="mb-3">
        <label class="form-label fw-semibold">Tiền cọc</label>
        <input
          :value="form.tien_coc"
          @input="updateField('tien_coc', $event.target.value)"
          type="number"
          class="form-control custom-input"
          placeholder="Nhập tiền cọc"
        />
      </div>

      <div class="mb-4">
        <label class="form-label fw-semibold">Trạng thái hợp đồng</label>
        <select
          :value="form.trang_thai"
          @change="updateField('trang_thai', $event.target.value)"
          class="form-select custom-input"
        >
          <option value="con_hieu_luc">Còn hiệu lực</option>
          <option value="het_hieu_luc">Hết hiệu lực</option>
        </select>
      </div>

      <div class="tips-box">
        <div class="tips-icon">
          <i class="bi bi-info-circle-fill"></i>
        </div>
        <div>
          <h6 class="fw-bold mb-1">Lưu ý nghiệp vụ</h6>
          <p class="mb-0 text-muted">
            Nếu hợp đồng đang còn hiệu lực, sinh viên sẽ chiếm một chỗ trong
            phòng. Nếu chuyển sang hết hiệu lực, hệ thống sẽ tự trừ sinh viên
            khỏi phòng.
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
          <span>{{ isEdit ? "Lưu cập nhật" : "Thêm hợp đồng" }}</span>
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
  name: "HopDongFormPanel",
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

.custom-input {
  min-height: 52px;
  border-radius: 16px;
  border: 1px solid #dbe2ea;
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
