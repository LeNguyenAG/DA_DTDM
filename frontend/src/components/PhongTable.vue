<template>
  <div class="soft-card p-4 h-100">
    <div
      class="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-4"
    >
      <div>
        <h4 class="fw-bold mb-1">Danh sách phòng</h4>
        <p class="text-muted mb-0">Dữ liệu phòng hiện có trong hệ thống.</p>
      </div>
    </div>

    <div class="row g-3 mb-4">
      <div class="col-md-6">
        <label class="form-label fw-semibold">Tìm theo tên phòng</label>
        <input
          :value="keyword"
          @input="$emit('update:keyword', $event.target.value)"
          type="text"
          class="form-control"
          placeholder="Ví dụ: P101"
        />
      </div>

      <div class="col-md-6">
        <label class="form-label fw-semibold">Lọc theo trạng thái</label>
        <select
          :value="filterTrangThai"
          @change="$emit('update:filterTrangThai', $event.target.value)"
          class="form-select"
        >
          <option value="tat_ca">Tất cả</option>
          <option value="trong">Phòng trống</option>
          <option value="con_cho">Còn chỗ</option>
          <option value="day">Đã đầy</option>
        </select>
      </div>
    </div>

    <div v-if="loading" class="empty-state">
      <div class="spinner-border text-primary" role="status"></div>
      <p class="mt-3 mb-0 text-muted">Đang tải danh sách phòng...</p>
    </div>

    <div v-else class="table-modern">
      <table class="table align-middle">
        <thead>
          <tr>
            <th>Mã</th>
            <th>Tên phòng</th>
            <th>Loại phòng</th>
            <th>Giá phòng</th>
            <th>Sức chứa</th>
            <th>Đang ở</th>
            <th>Tiền nước</th>
            <th>Trạng thái</th>
            <th>Thao tác</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="phong in items" :key="phong.ma_phong">
            <td>{{ phong.ma_phong }}</td>
            <td class="fw-semibold">{{ phong.ten_phong }}</td>
            <td>{{ phong.loai_phong }}</td>
            <td>{{ formatCurrency(phong.gia_phong) }}</td>
            <td>{{ phong.suc_chua }}</td>
            <td>{{ phong.so_nguoi_hien_tai }}</td>
            <td>{{ formatCurrency(phong.tien_nuoc_co_dinh) }}</td>
            <td>
              <span
                class="badge rounded-pill px-3 py-2"
                :class="getBadgeClass(phong.trang_thai)"
              >
                {{ getTrangThaiText(phong.trang_thai) }}
              </span>
            </td>
            <td>
              <div class="d-flex gap-2 flex-wrap">
                <button
                  class="btn btn-sm btn-outline-warning"
                  @click="$emit('edit', phong)"
                >
                  Sửa
                </button>
                <button
                  class="btn btn-sm btn-outline-danger"
                  @click="$emit('delete', phong.ma_phong)"
                >
                  Xóa
                </button>
              </div>
            </td>
          </tr>

          <tr v-if="items.length === 0">
            <td colspan="9" class="text-center py-4 text-muted">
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
  name: "PhongTable",
  props: {
    items: {
      type: Array,
      default: () => [],
    },
    loading: {
      type: Boolean,
      default: false,
    },
    keyword: {
      type: String,
      default: "",
    },
    filterTrangThai: {
      type: String,
      default: "tat_ca",
    },
  },
  methods: {
    formatCurrency(value) {
      return Number(value).toLocaleString("vi-VN") + " VNĐ";
    },
    getBadgeClass(trangThai) {
      if (trangThai === "trong") return "text-bg-success";
      if (trangThai === "con_cho") return "text-bg-warning";
      return "text-bg-danger";
    },
    getTrangThaiText(trangThai) {
      if (trangThai === "trong") return "Phòng trống";
      if (trangThai === "con_cho") return "Còn chỗ";
      return "Đã đầy";
    },
  },
};
</script>
