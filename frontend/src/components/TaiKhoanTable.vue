<template>
  <div class="tk-table-card">
    <div class="table-head">
      <div>
        <h4 class="fw-bold mb-1">Danh sách tài khoản</h4>
        <p class="text-muted mb-0">
          Theo dõi và quản lý các tài khoản trong hệ thống.
        </p>
      </div>

      <div class="table-badge">
        <i class="bi bi-person-lines-fill me-2"></i>
        {{ items.length }} bản ghi
      </div>
    </div>

    <div class="filter-panel mt-4">
      <div class="row g-3">
        <div class="col-md-6">
          <label class="form-label fw-semibold">Tìm theo tên đăng nhập</label>
          <input
            :value="keyword"
            @input="$emit('update:keyword', $event.target.value)"
            type="text"
            class="form-control custom-input"
            placeholder="Ví dụ: sv001"
          />
        </div>

        <div class="col-md-6">
          <label class="form-label fw-semibold">Lọc theo vai trò</label>
          <select
            :value="filterVaiTro"
            @change="$emit('update:filterVaiTro', $event.target.value)"
            class="form-select custom-input"
          >
            <option value="tat_ca">Tất cả</option>
            <option value="admin">admin</option>
            <option value="sinhvien">sinhvien</option>
          </select>
        </div>
      </div>
    </div>

    <div v-if="loading" class="empty-block">
      <div class="spinner-border text-primary" role="status"></div>
      <p class="mt-3 text-muted mb-0">Đang tải dữ liệu tài khoản...</p>
    </div>

    <div v-else class="table-wrap mt-4">
      <table class="table align-middle modern-table mb-0">
        <thead>
          <tr>
            <th>Mã</th>
            <th>Tên đăng nhập</th>
            <th>Mật khẩu</th>
            <th>Vai trò</th>
            <th>Thao tác</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="tk in items" :key="tk.ma_tai_khoan">
            <td class="fw-semibold">#{{ tk.ma_tai_khoan }}</td>
            <td>{{ tk.ten_dang_nhap }}</td>
            <td>
              <span class="hash-pill">
                {{ previewHash(tk.mat_khau) }}
              </span>
            </td>
            <td>
              <span
                class="role-tag"
                :class="tk.vai_tro === 'admin' ? 'role-admin' : 'role-student'"
              >
                {{ tk.vai_tro }}
              </span>
            </td>
            <td>
              <div class="d-flex gap-2 flex-wrap">
                <button class="btn btn-sm btn-edit" @click="$emit('edit', tk)">
                  <i class="bi bi-pencil-square me-1"></i>
                  Sửa
                </button>

                <button
                  class="btn btn-sm btn-reset"
                  @click="$emit('reset-password', tk.ma_tai_khoan)"
                >
                  <i class="bi bi-arrow-counterclockwise me-1"></i>
                  Reset mật khẩu
                </button>

                <button
                  class="btn btn-sm btn-delete"
                  @click="$emit('delete', tk.ma_tai_khoan)"
                >
                  <i class="bi bi-trash me-1"></i>
                  Xóa
                </button>
              </div>
            </td>
          </tr>

          <tr v-if="items.length === 0">
            <td colspan="5" class="text-center py-5 text-muted">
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
  name: "TaiKhoanTable",
  props: {
    items: { type: Array, default: () => [] },
    loading: { type: Boolean, default: false },
    keyword: { type: String, default: "" },
    filterVaiTro: { type: String, default: "tat_ca" },
  },
  methods: {
    previewHash(value) {
      if (!value) return "--";
      if (String(value).startsWith("$2")) {
        return String(value).slice(0, 20) + "...";
      }
      return "Bản cũ chưa mã hóa";
    },
  },
};
</script>

<style scoped>
.tk-table-card {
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

.custom-input {
  border-radius: 14px;
  border: 1px solid #dbe2ea;
  min-height: 48px;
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

.hash-pill {
  display: inline-block;
  padding: 7px 12px;
  border-radius: 999px;
  background: #f8fafc;
  border: 1px solid #e5e7eb;
  color: #475569;
  font-family: monospace;
  font-size: 0.82rem;
}

.role-tag {
  display: inline-block;
  padding: 7px 12px;
  border-radius: 999px;
  font-weight: 700;
  font-size: 0.88rem;
}

.role-admin {
  background: #fee2e2;
  color: #b91c1c;
}

.role-student {
  background: #dcfce7;
  color: #166534;
}

.btn-edit {
  background: #fff7ed;
  color: #c2410c;
  border: 1px solid #fdba74;
  border-radius: 999px;
  padding: 6px 12px;
}

.btn-reset {
  background: #eff6ff;
  color: #1d4ed8;
  border: 1px solid #bfdbfe;
  border-radius: 999px;
  padding: 6px 12px;
}

.btn-delete {
  background: #fef2f2;
  color: #b91c1c;
  border: 1px solid #fca5a5;
  border-radius: 999px;
  padding: 6px 12px;
}

.empty-block {
  text-align: center;
  padding: 60px 20px;
}
</style>
