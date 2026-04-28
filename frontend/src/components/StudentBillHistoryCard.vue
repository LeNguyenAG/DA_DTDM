<template>
  <div class="student-card">
    <div class="card-top">
      <div class="big-icon icon-indigo">
        <i class="bi bi-clock-history"></i>
      </div>
      <div>
        <h4 class="fw-bold mb-1">Lịch sử hóa đơn</h4>
        <p class="text-muted mb-0">Theo dõi các hóa đơn gần đây của bạn</p>
      </div>
    </div>

    <div v-if="bills.length" class="history-list mt-4">
      <div v-for="bill in bills" :key="bill.ma_hoa_don" class="history-item">
        <div class="history-left">
          <div class="history-month">{{ bill.thang }}/{{ bill.nam }}</div>
          <div class="history-meta">
            <div>
              Mã phòng: <strong>{{ bill.ma_phong }}</strong>
            </div>
            <div>
              Trạng thái:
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

        <div class="history-right">
          {{ formatCurrency(bill.tong_tien) }}
        </div>
      </div>
    </div>

    <div v-else class="text-muted mt-4">
      Chưa có lịch sử hóa đơn để hiển thị.
    </div>
  </div>
</template>

<script>
export default {
  name: "StudentBillHistoryCard",
  props: {
    bills: {
      type: Array,
      default: () => [],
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

.icon-indigo {
  background: linear-gradient(135deg, #4f46e5, #4338ca);
}

.history-list {
  display: grid;
  gap: 16px;
}

.history-item {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  align-items: center;
  padding: 18px;
  border-radius: 18px;
  background: #f8fafc;
  border: 1px solid #e5e7eb;
}

.history-left {
  display: flex;
  gap: 16px;
  align-items: center;
}

.history-month {
  min-width: 90px;
  padding: 12px 14px;
  border-radius: 14px;
  background: #eef2ff;
  color: #3730a3;
  font-weight: 800;
  text-align: center;
}

.history-meta {
  color: #475569;
  line-height: 1.7;
}

.history-right {
  font-weight: 800;
  color: #0f172a;
  white-space: nowrap;
}

@media (max-width: 575px) {
  .history-item {
    flex-direction: column;
    align-items: flex-start;
  }

  .history-left {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>
