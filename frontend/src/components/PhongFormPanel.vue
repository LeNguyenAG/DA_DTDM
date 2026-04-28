<template>
  <div class="phong-form-panel soft-card h-100">
    <div class="panel-header">
      <div>
        <span class="mini-label">
          {{ isEdit ? "Chế độ cập nhật" : "Chế độ tạo mới" }}
        </span>
        <h4 class="fw-bold mb-1 mt-2">
          {{ isEdit ? "Cập nhật thông tin phòng" : "Thêm phòng mới" }}
        </h4>
        <p class="text-muted mb-0">
          {{
            isEdit
              ? "Chỉnh sửa trực tiếp thông tin của phòng đang chọn."
              : "Nhập đầy đủ thông tin để thêm phòng mới vào hệ thống."
          }}
        </p>
      </div>

      <div class="panel-icon">
        <i
          class="bi"
          :class="isEdit ? 'bi-pencil-square' : 'bi-plus-square-fill'"
        ></i>
      </div>
    </div>

    <div class="panel-body">
      <div class="row g-3">
        <div class="col-12">
          <label class="form-label fw-semibold">Tên phòng</label>
          <input
            :value="form.ten_phong"
            @input="updateField('ten_phong', $event.target.value)"
            type="text"
            class="form-control form-control-lg"
            placeholder="Ví dụ: P101"
          />
        </div>

        <div class="col-12">
          <label class="form-label fw-semibold">Loại phòng</label>
          <select
            :value="form.loai_phong"
            @change="updateField('loai_phong', $event.target.value)"
            class="form-select form-select-lg"
          >
            <option value="Phòng thường">Phòng thường</option>
            <option value="Phòng VIP">Phòng VIP</option>
          </select>
        </div>

        <div class="col-md-6">
          <label class="form-label fw-semibold">Giá phòng</label>
          <input
            :value="form.gia_phong"
            @input="updateField('gia_phong', $event.target.value)"
            type="number"
            class="form-control"
          />
        </div>

        <div class="col-md-6">
          <label class="form-label fw-semibold">Sức chứa</label>
          <input
            :value="form.suc_chua"
            @input="updateField('suc_chua', $event.target.value)"
            type="number"
            class="form-control"
          />
        </div>

        <div class="col-md-6">
          <label class="form-label fw-semibold">Số người hiện tại</label>
          <input
            :value="form.so_nguoi_hien_tai"
            @input="updateField('so_nguoi_hien_tai', $event.target.value)"
            type="number"
            class="form-control"
          />
        </div>

        <div class="col-md-6">
          <label class="form-label fw-semibold">Tiền nước cố định</label>
          <input
            :value="form.tien_nuoc_co_dinh"
            @input="updateField('tien_nuoc_co_dinh', $event.target.value)"
            type="number"
            class="form-control"
          />
        </div>

        <div class="col-12">
          <label class="form-label fw-semibold">Trạng thái</label>
          <select
            :value="form.trang_thai"
            @change="updateField('trang_thai', $event.target.value)"
            class="form-select"
          >
            <option value="trong">trong</option>
            <option value="con_cho">con_cho</option>
            <option value="day">day</option>
          </select>
        </div>
      </div>

      <div class="panel-actions mt-4">
        <button
          class="btn btn-primary btn-lg rounded-pill px-4"
          @click="$emit('save')"
        >
          <i
            class="bi me-2"
            :class="isEdit ? 'bi-check2-circle' : 'bi-plus-circle'"
          ></i>
          {{ isEdit ? "Cập nhật phòng" : "Thêm phòng" }}
        </button>

        <button
          class="btn btn-outline-secondary rounded-pill px-4"
          @click="$emit('reset')"
        >
          Làm mới
        </button>
      </div>

      <div v-if="message" class="alert alert-info mt-4 mb-0">
        {{ message }}
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "PhongFormPanel",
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
.phong-form-panel {
  padding: 24px;
  border-radius: 24px;
}

.panel-header {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  align-items: flex-start;
  padding-bottom: 18px;
  border-bottom: 1px solid #eef2f7;
  margin-bottom: 22px;
}

.mini-label {
  display: inline-block;
  background: #eff6ff;
  color: #1d4ed8;
  padding: 7px 12px;
  border-radius: 999px;
  font-weight: 600;
  font-size: 0.9rem;
}

.panel-icon {
  width: 56px;
  height: 56px;
  border-radius: 18px;
  background: linear-gradient(135deg, #2563eb, #1d4ed8);
  color: white;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 1.35rem;
  box-shadow: 0 12px 24px rgba(37, 99, 235, 0.25);
}

.panel-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}
</style>
