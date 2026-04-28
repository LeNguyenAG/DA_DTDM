<template>
  <div class="bill-table-card">
    <div class="table-head">
      <div>
        <h4 class="fw-bold mb-1">Danh sách hóa đơn</h4>
        <p class="text-muted mb-0">
          Theo dõi và thao tác trực tiếp trên dữ liệu hóa đơn thuê trọ.
        </p>
      </div>

      <div class="table-badge">
        <i class="bi bi-wallet2 me-2"></i>
        {{ items.length }} bản ghi
      </div>
    </div>

    <div class="filter-panel mt-4">
      <div class="row g-3">
        <div class="col-md-4">
          <label class="form-label fw-semibold">Tìm theo mã phòng</label>
          <div class="input-icon-wrap">
            <i class="bi bi-search input-icon"></i>
            <input
              :value="keyword"
              @input="$emit('update:keyword', $event.target.value)"
              type="text"
              class="form-control custom-input"
              placeholder="Ví dụ: 1"
            />
          </div>
        </div>

        <div class="col-md-4">
          <label class="form-label fw-semibold">Lọc theo trạng thái</label>
          <select
            :value="filterTrangThai"
            @change="$emit('update:filterTrangThai', $event.target.value)"
            class="form-select custom-input"
          >
            <option value="tat_ca">Tất cả</option>
            <option value="chua_thanh_toan">Chưa thanh toán</option>
            <option value="da_thanh_toan">Đã thanh toán</option>
          </select>
        </div>

        <div class="col-md-4">
          <label class="form-label fw-semibold">Lọc theo năm</label>
          <input
            :value="filterNam"
            @input="$emit('update:filterNam', $event.target.value)"
            type="number"
            class="form-control custom-input"
            placeholder="Ví dụ: 2026"
          />
        </div>
      </div>
    </div>

    <div v-if="loading" class="empty-block">
      <div class="spinner-border text-primary" role="status"></div>
      <p class="mt-3 text-muted mb-0">Đang tải dữ liệu hóa đơn...</p>
    </div>

    <div v-else class="table-wrap mt-4">
      <table class="table align-middle modern-table mb-0">
        <thead>
          <tr>
            <th>Mã HĐ</th>
            <th>Mã phòng</th>
            <th>Tháng/Năm</th>
            <th>Tiền phòng</th>
            <th>Tiền điện</th>
            <th>Tiền nước</th>
            <th>Tổng tiền</th>
            <th>Trạng thái</th>
            <th>Thao tác</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="bill in items" :key="bill.ma_hoa_don">
            <td class="fw-semibold">#{{ bill.ma_hoa_don }}</td>
            <td>{{ bill.ma_phong }}</td>
            <td>{{ bill.thang }}/{{ bill.nam }}</td>
            <td>{{ formatCurrency(bill.tien_phong) }}</td>
            <td>{{ formatCurrency(bill.tien_dien) }}</td>
            <td>{{ formatCurrency(bill.tien_nuoc) }}</td>
            <td class="fw-bold">{{ formatCurrency(bill.tong_tien) }}</td>
            <td>
              <span
                class="status-tag"
                :class="getStatusClass(bill.trang_thai_thanh_toan)"
              >
                {{ getStatusText(bill.trang_thai_thanh_toan) }}
              </span>
            </td>
            <td>
              <div class="d-flex gap-2 flex-wrap">
                <button
                  v-if="bill.trang_thai_thanh_toan === 'chua_thanh_toan'"
                  class="btn btn-sm btn-pay"
                  @click="$emit('pay', bill.ma_hoa_don)"
                >
                  <i class="bi bi-check-circle me-1"></i>
                  Xác nhận
                </button>

                <button
                  class="btn btn-sm btn-delete"
                  @click="$emit('delete', bill.ma_hoa_don)"
                >
                  <i class="bi bi-trash me-1"></i>
                  Xóa
                </button>
              </div>
            </td>
          </tr>

          <tr v-if="items.length === 0">
            <td colspan="9" class="text-center py-5 text-muted">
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
  name: "HoaDonTable",
  props: {
    items: { type: Array, default: () => [] },
    loading: { type: Boolean, default: false },
    keyword: { type: String, default: "" },
    filterTrangThai: { type: String, default: "tat_ca" },
    filterNam: { type: [String, Number], default: "" },
  },
  methods: {
    formatCurrency(value) {
      return Number(value).toLocaleString("vi-VN") + " VNĐ";
    },
    getStatusClass(status) {
      if (status === "da_thanh_toan") return "status-paid";
      return "status-unpaid";
    },
    getStatusText(status) {
      if (status === "da_thanh_toan") return "Đã thanh toán";
      return "Chưa thanh toán";
    },
  },
};
</script>

<style scoped>
.bill-table-card {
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

.status-tag {
  display: inline-block;
  padding: 7px 12px;
  border-radius: 999px;
  font-weight: 700;
  font-size: 0.88rem;
}

.status-tag.status-paid {
  background: #dcfce7;
  color: #166534;
}

.status-tag.status-unpaid {
  background: #fef3c7;
  color: #92400e;
}

.btn-pay {
  background: #ecfdf5;
  color: #047857;
  border: 1px solid #86efac;
  border-radius: 999px;
  padding: 6px 12px;
}

.btn-pay:hover {
  background: #d1fae5;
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
