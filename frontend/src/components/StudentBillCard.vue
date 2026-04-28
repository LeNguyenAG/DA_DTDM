<template>
  <div class="student-card">
    <div class="card-top">
      <div class="big-icon icon-orange">
        <i class="bi bi-receipt-cutoff"></i>
      </div>
      <div>
        <h4 class="fw-bold mb-1">Hóa đơn gần nhất</h4>
        <p class="text-muted mb-0">Thông tin thanh toán mới nhất của bạn</p>
      </div>
    </div>

    <div v-if="bill" class="mt-4">
      <div class="bill-hero">
        <span class="bill-label">Tổng tiền cần theo dõi</span>
        <h2 class="bill-total mb-0">{{ formatCurrency(bill.tong_tien) }}</h2>
      </div>

      <div class="bill-grid mt-4">
        <div class="bill-item">
          <span>Mã phòng</span>
          <strong>{{ bill.ma_phong }}</strong>
        </div>
        <div class="bill-item">
          <span>Tháng / Năm</span>
          <strong>{{ bill.thang }}/{{ bill.nam }}</strong>
        </div>
        <div class="bill-item">
          <span>Trạng thái</span>
          <strong
            :class="
              bill.trang_thai_thanh_toan === 'da_thanh_toan'
                ? 'text-success'
                : 'text-warning'
            "
          >
            {{
              bill.trang_thai_thanh_toan === "da_thanh_toan"
                ? "Đã thanh toán"
                : "Chưa thanh toán"
            }}
          </strong>
        </div>
      </div>
    </div>

    <div v-else class="text-muted mt-4">Chưa có hóa đơn để hiển thị.</div>
  </div>
</template>

<script>
export default {
  name: "StudentBillCard",
  props: {
    bill: {
      type: Object,
      default: null,
    },
  },
  methods: {
    formatCurrency(value) {
      if (!value && value !== 0) return "--";
      return Number(value).toLocaleString("vi-VN") + " VNĐ";
    },
  },
};
</script>

<style scoped>
.student-card {
  background: linear-gradient(180deg, #ffffff, #f8fafc);
  border: 1px solid #e5e7eb;
  border-radius: 26px;
  padding: 26px;
  box-shadow: 0 16px 36px rgba(15, 23, 42, 0.06);
}

.card-top {
  display: flex;
  gap: 16px;
  align-items: center;
}

.big-icon {
  width: 64px;
  height: 64px;
  border-radius: 20px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 1.45rem;
  flex-shrink: 0;
}

.icon-orange {
  background: linear-gradient(135deg, #f59e0b, #d97706);
}

.bill-hero {
  padding: 20px;
  border-radius: 22px;
  background: linear-gradient(135deg, #eff6ff, #fff7ed);
  border: 1px solid #dbeafe;
}

.bill-label {
  display: block;
  color: #64748b;
  margin-bottom: 10px;
}

.bill-total {
  color: #0f172a;
  font-weight: 800;
  font-size: 2rem;
}

.bill-grid {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 16px;
}

.bill-item {
  padding: 16px;
  border-radius: 18px;
  background: #f8fafc;
  border: 1px solid #e5e7eb;
}

.bill-item span {
  display: block;
  color: #64748b;
  font-size: 0.92rem;
  margin-bottom: 8px;
}

@media (max-width: 991px) {
  .bill-grid {
    grid-template-columns: 1fr;
  }
}
</style>
