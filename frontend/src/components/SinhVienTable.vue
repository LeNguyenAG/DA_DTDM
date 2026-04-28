<template>
  <div class="sv-table-card">
    <div class="table-head">
      <div>
        <h4 class="fw-bold mb-1">Danh sách sinh viên</h4>
        <p class="text-muted mb-0">
          Theo dõi và thao tác trực tiếp trên dữ liệu sinh viên.
        </p>
      </div>

      <div class="table-badge">
        <i class="bi bi-database-fill me-2"></i>
        {{ items.length }} bản ghi
      </div>
    </div>

    <div class="filter-panel mt-4">
      <div class="row g-3">
        <div class="col-md-6">
          <label class="form-label fw-semibold">Tìm theo họ tên</label>
          <div class="input-icon-wrap">
            <i class="bi bi-search input-icon"></i>
            <input
              :value="keyword"
              @input="$emit('update:keyword', $event.target.value)"
              type="text"
              class="form-control custom-input"
              placeholder="Ví dụ: Nguyễn Văn A"
            />
          </div>
        </div>

        <div class="col-md-6">
          <label class="form-label fw-semibold">Lọc theo giới tính</label>
          <select
            :value="filterGioiTinh"
            @change="$emit('update:filterGioiTinh', $event.target.value)"
            class="form-select custom-input"
          >
            <option value="tat_ca">Tất cả</option>
            <option value="Nam">Nam</option>
            <option value="Nữ">Nữ</option>
          </select>
        </div>
      </div>
    </div>

    <div v-if="loading" class="empty-block">
      <div class="spinner-border text-primary" role="status"></div>
      <p class="mt-3 text-muted mb-0">Đang tải dữ liệu sinh viên...</p>
    </div>

    <div v-else class="table-wrap mt-4">
      <table class="table align-middle modern-table mb-0">
        <thead>
          <tr>
            <th>Mã</th>
            <th>Họ tên</th>
            <th>Giới tính</th>
            <th>Ngày sinh</th>
            <th>Số điện thoại</th>
            <th>CCCD</th>
            <th>Trường</th>
            <th>Thao tác</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="sv in items" :key="sv.ma_sinh_vien">
            <td>{{ sv.ma_sinh_vien }}</td>
            <td>
              <div class="fw-semibold">{{ sv.ho_ten }}</div>
            </td>
            <td>
              <span
                class="gender-tag"
                :class="sv.gioi_tinh === 'Nam' ? 'male' : 'female'"
              >
                {{ sv.gioi_tinh }}
              </span>
            </td>
            <td>{{ formatDate(sv.ngay_sinh) }}</td>
            <td>{{ sv.so_dien_thoai }}</td>
            <td>{{ sv.cccd }}</td>
            <td>{{ sv.truong }}</td>
            <td>
              <div class="d-flex gap-2 flex-wrap">
                <button class="btn btn-sm btn-edit" @click="$emit('edit', sv)">
                  <i class="bi bi-pencil-square me-1"></i>
                  Sửa
                </button>
                <button
                  class="btn btn-sm btn-delete"
                  @click="$emit('delete', sv.ma_sinh_vien)"
                >
                  <i class="bi bi-trash me-1"></i>
                  Xóa
                </button>
              </div>
            </td>
          </tr>

          <tr v-if="items.length === 0">
            <td colspan="8" class="text-center py-5 text-muted">
              Không có dữ liệu phù hợp
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script>
export default {
  name: "SinhVienTable",
  props: {
    items: { type: Array, default: () => [] },
    loading: { type: Boolean, default: false },
    keyword: { type: String, default: "" },
    filterGioiTinh: { type: String, default: "tat_ca" },
  },
  methods: {
    formatDate(value) {
      if (!value) return "";
      return new Date(value).toLocaleDateString("vi-VN");
    },
  },
};
</script>

<style scoped>
.sv-table-card {
  background: linear-gradient(180deg, #ffffff, #f8fafc);
  border: 1px solid #e5e7eb;
  border-radius: 28px;
  padding: 24px;
  box-shadow: 0 16px 36px rgba(15, 23, 42, 0.07);
}

.table-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 14px;
  flex-wrap: wrap;
}

.table-badge {
  background: #eff6ff;
  color: #1d4ed8;
  border-radius: 999px;
  padding: 9px 14px;
  font-weight: 700;
}

.filter-panel {
  background: #f8fafc;
  border: 1px solid #e5e7eb;
  border-radius: 20px;
  padding: 18px;
}

.input-icon-wrap {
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
  border-radius: 14px;
  border: 1px solid #dbe2ea;
  min-height: 48px;
}

.input-icon-wrap .custom-input {
  padding-left: 40px;
}

.table-wrap {
  overflow: hidden;
  border-radius: 20px;
  border: 1px solid #e5e7eb;
  background: white;
}

.modern-table thead th {
  background: #eff6ff;
  color: #1e3a8a;
  border-bottom: none;
  font-weight: 700;
}

.modern-table tbody tr:hover {
  background: #f8fbff;
}

.gender-tag {
  display: inline-block;
  padding: 7px 12px;
  border-radius: 999px;
  font-weight: 700;
  font-size: 0.88rem;
}

.gender-tag.male {
  background: #dbeafe;
  color: #1d4ed8;
}

.gender-tag.female {
  background: #fce7f3;
  color: #be185d;
}

.btn-edit {
  background: #fff7ed;
  color: #c2410c;
  border: 1px solid #fdba74;
  border-radius: 999px;
  padding: 6px 12px;
}

.btn-edit:hover {
  background: #ffedd5;
}

.btn-delete {
  background: #fef2f2;
  color: #b91c1c;
  border: 1px solid #fca5a5;
  border-radius: 999px;
  padding: 6px 12px;
}

.btn-delete:hover {
  background: #fee2e2;
}

.empty-block {
  text-align: center;
  padding: 60px 20px;
}
</style>
